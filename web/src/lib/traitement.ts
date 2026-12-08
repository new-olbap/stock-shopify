// Rapproche le fichier de stock d'un fournisseur et l'export d'inventaire Shopify, puis prépare le CSV à importer.
// Logique seule (aucune interface), traduite de traitement.py. Tout tourne dans le navigateur : les fichiers ne quittent pas l'ordinateur.
import Papa from "papaparse";
import readExcelFile from "read-excel-file/universal-single-thread";
import writeExcelFile from "write-excel-file/universal-single-thread";

// Colonnes de l'export Shopify « All states » (doc : Exporting and importing inventory with a CSV file)
export const COL = {
  sku: "SKU",
  emplacement: "Location",
  actuel: "On hand (current)", // stock au moment de l'export : Shopify s'en sert pour refuser un import périmé
  nouveau: "On hand (new)", //    vide = ne pas toucher ; c'est la seule colonne que l'outil remplit
};

// Alerte « grosse variation » : stock divisé ou multiplié par au moins 5, avec au moins 10 unités d'écart
const ALERTE_RAPPORT = 5, ALERTE_ECART = 10;

export type Tableau = { colonnes: string[]; lignes: Record<string, string>[] };
export type Changement = { sku: string; produit: string; actuel: string; nouveau: number; alerte: string; nature: string; ligne: number };
export type Exclu = { reference: string; raison: string };
export type Resultat = { changements: Changement[]; exclus: Exclu[]; absents: string[]; inconnus: string[]; inchanges: number; export: Tableau };
export type Onglet = { nom: string; tableau: Tableau | null };

// ---------- Lecture des fichiers : TOUT en texte (sinon « 00451 » deviendrait 451) ----------

const enTexte = (v: unknown) => (v == null ? "" : v instanceof Date ? v.toLocaleDateString("fr-FR") : String(v));

/** La ligne des titres est la première qui a au moins 2 cases remplies : les lignes « Stock au 07/12 » au-dessus sont ignorées. */
export function versTableau(brut: unknown[][], nom: string): Tableau {
  const rangs = brut.map((r) => r.map(enTexte));
  const entete = rangs.findIndex((r) => r.filter((c) => c.trim()).length >= 2);
  if (entete < 0) throw new Error(`${nom} : aucun tableau trouvé (il faut au moins deux colonnes).`);
  const largeur = Math.max(...rangs.map((r) => r.length));
  const colonnes = Array.from({ length: largeur }, (_, j) => rangs[entete][j]?.trim() || `Colonne ${j + 1}`);
  const lignes = rangs
    .slice(entete + 1)
    .filter((r) => r.some((c) => c.trim())) // sans lignes vides
    .map((r) => Object.fromEntries(colonnes.map((c, j) => [c, r[j] ?? ""])));
  return { colonnes, lignes };
}

/** Texte d'un CSV : UTF-8, sinon Windows-1252 (CSV enregistrés par un Excel français). */
export function texteDe(octets: ArrayBuffer | Uint8Array) {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(octets);
  } catch {
    return new TextDecoder("windows-1252").decode(octets);
  }
}

/** CSV avec « , » ou « ; » (Papa devine le séparateur selon le logiciel qui a créé le fichier). */
export function lireCsv(texte: string, nom: string): Tableau {
  const { data } = Papa.parse<string[]>(texte.replace(/^\uFEFF/, ""), { skipEmptyLines: "greedy" }); // sans lignes vides, sinon « ; » n'est pas deviné
  return versTableau(data, nom);
}

/** Onglets d'un classeur Excel, celui qui ressemble à un tableau de stock en premier (sinon l'ordre du classeur est gardé). */
export async function lireExcel(fichier: Blob | ArrayBuffer | Uint8Array, nom: string): Promise<Onglet[]> {
  const onglets: Onglet[] = (await readExcelFile(fichier)).map(({ sheet, data }) => {
    try {
      return { nom: sheet, tableau: versTableau(data as unknown[][], nom) };
    } catch {
      return { nom: sheet, tableau: null };
    }
  });
  const estUnStock = (o: Onglet) => !!o.tableau && deviner(o.tableau).every(Boolean);
  return [...onglets.filter(estUnStock), ...onglets.filter((o) => !estUnStock(o))];
}

export const emplacements = (t: Tableau) => [...new Set(t.lignes.map((l) => (l[COL.emplacement] ?? "").trim()).filter(Boolean))].sort();

const MOTS_REF = ["référence", "reference", "réf", "ref", "sku", "code", "article", "ean"];
const MOTS_QTE = ["quantité", "quantite", "qté", "qte", "stock", "qty", "dispo"];

/** Propose la colonne référence et la colonne quantité d'après leur nom (le commerçant peut corriger). */
export function deviner(t: Tableau): [string | null, string | null] {
  const trouver = (mots: string[]) => mots.flatMap((m) => t.colonnes.filter((c) => c.toLowerCase().includes(m)))[0] ?? null;
  return [trouver(MOTS_REF), trouver(MOTS_QTE)];
}

// ---------- Règles ----------

/** Référence affichée. Shopify écrit « '00451 » (apostrophe) pour qu'Excel garde les zéros. */
const propre = (s: string) => s.trim().replace(/^'/, "");
/** Référence pour comparer : sans espaces et en majuscules, donc « ped-102 » = « PED-102 » = « PED -102 ». */
const cle = (s: string) => propre(s).replace(/\s+/g, "").toUpperCase();
const entier = /^-?\d+$/;

/** « 4 », « 4,0 », « 4.0 », « 1 200 » -> nombre entier ; tout le reste (texte, décimale, négatif) -> null. */
export function quantite(texte: string): number | null {
  const m = texte.replace(/[\s  ]/g, "").replaceAll(",", ".").match(/^(\d+)(\.0*)?$/);
  return m ? parseInt(m[1], 10) : null;
}

/** « Rupture » (passe à 0) ou « Retour en stock » (était à 0 ou moins) : les changements les plus urgents. */
export function nature(actuel: string, nouveau: number) {
  if (nouveau === 0) return "Rupture";
  if (actuel === "Not stocked" || parseInt(actuel, 10) <= 0) return "Retour en stock";
  return "";
}

export function alerte(actuel: string, nouveau: number) {
  if (!entier.test(actuel)) return "";
  const a = parseInt(actuel, 10);
  if (a <= 0 || Math.abs(a - nouveau) < ALERTE_ECART) return ""; // repartir de 0, c'est un retour en stock, pas une anomalie
  if (nouveau * ALERTE_RAPPORT <= a) return "Forte baisse";
  if (nouveau >= Math.max(a, 1) * ALERTE_RAPPORT) return "Forte hausse";
  return "";
}

function verifierColonnes(t: Tableau, colonnes: string[], quelFichier: string) {
  const manquantes = colonnes.filter((c) => !t.colonnes.includes(c));
  if (manquantes.length)
    throw new Error(`${quelFichier} : colonne(s) introuvable(s) : ${manquantes.join(", ")}. Colonnes présentes : ${t.colonnes.join(", ")}.`);
}

/** Cœur de l'outil : décide, SKU par SKU, ce qui part dans le CSV et ce qui est écarté (avec la raison). */
export function comparer(fournisseur: Tableau, shopify: Tableau, colRef = "Référence", colQte = "Quantité", emplacement?: string): Resultat {
  verifierColonnes(fournisseur, [colRef, colQte], "Fichier fournisseur");
  if (colRef === colQte) throw new Error("Fichier fournisseur : la colonne référence et la colonne quantité doivent être différentes.");
  if (shopify.colonnes.includes("Variant SKU") && !shopify.colonnes.includes(COL.sku))
    throw new Error("Ce fichier est l’export des PRODUITS Shopify. Il faut l’export de l’INVENTAIRE : Produits › Inventaire › Exporter (option « All states »).");
  verifierColonnes(shopify, [COL.sku, COL.emplacement, COL.actuel, COL.nouveau], "Export Shopify (exportez avec l’option « All states »)");
  const lieux = emplacements(shopify);
  if (emplacement !== undefined && !lieux.includes(emplacement))
    throw new Error(`Emplacement « ${emplacement} » absent de l’export Shopify (${lieux.join(", ")}).`);
  if (emplacement === undefined && lieux.length > 1)
    throw new Error(`Export Shopify : plusieurs emplacements (${lieux.join(", ")}). Choisissez celui que ce fournisseur alimente.`);

  const r: Resultat = { changements: [], exclus: [], absents: [], inconnus: [], inchanges: 0, export: shopify };

  // 1. Fichier fournisseur : une référence -> une quantité, sinon la ligne est exclue
  const stock = new Map<string, [number, string]>();
  const refs = fournisseur.lignes.map((l) => cle(l[colRef]));
  const nombre = new Map<string, number>();
  refs.forEach((x) => nombre.set(x, (nombre.get(x) ?? 0) + 1));
  const ecartees = new Set<string>();
  fournisseur.lignes.forEach((l, i) => {
    const ref = refs[i], nom = propre(l[colRef]), qte = l[colQte].trim();
    const ligne = i + 2; // +1 pour l'en-tête, +1 car les tableurs comptent à partir de 1
    if (!ref) r.exclus.push({ reference: `(ligne ${ligne})`, raison: "Référence vide dans le fichier fournisseur" });
    else if (nombre.get(ref)! > 1) {
      const lignes = refs.flatMap((x, j) => (x === ref ? [j + 2] : []));
      if (ligne === lignes[0]) // un seul message par référence en double
        r.exclus.push({ reference: nom, raison: `Référence en double dans le fichier fournisseur (lignes ${lignes.join(", ")})` });
      ecartees.add(ref);
    } else if (quantite(qte) === null) {
      r.exclus.push({ reference: nom, raison: `Quantité invalide « ${qte} » (nombre entier positif attendu)` });
      ecartees.add(ref);
    } else stock.set(ref, [quantite(qte)!, nom]);
  });

  // 2. Export Shopify : on parcourt chaque variante de l'emplacement choisi (les autres emplacements ne bougent pas)
  const ici = shopify.lignes.flatMap((l, idx) => (emplacement === undefined || l[COL.emplacement].trim() === emplacement ? [idx] : []));
  const skus = new Map<string, number>();
  ici.forEach((idx) => { const s = cle(shopify.lignes[idx][COL.sku]); skus.set(s, (skus.get(s) ?? 0) + 1); });
  for (const idx of ici) {
    const l = shopify.lignes[idx];
    const sku = cle(l[COL.sku]), nom = propre(l[COL.sku]);
    if (!sku || ecartees.has(sku)) continue;
    if (skus.get(sku)! > 1) {
      if (!r.exclus.some((e) => e.reference === nom)) r.exclus.push({ reference: nom, raison: "SKU présent plusieurs fois dans l’export Shopify" });
      continue;
    }
    const s = stock.get(sku);
    if (!s) { r.absents.push(nom); continue; } // on ne met PAS le stock à zéro : on le signale seulement
    const actuel = l[COL.actuel].trim(), nouveau = s[0];
    if (actuel !== "Not stocked" && !entier.test(actuel)) {
      r.exclus.push({ reference: nom, raison: `Stock actuel illisible dans l’export Shopify « ${actuel} »` });
      continue;
    }
    if (actuel === String(nouveau)) { r.inchanges++; continue; }
    r.changements.push({ sku: nom, produit: l.Title ?? "", actuel, nouveau, alerte: alerte(actuel, nouveau), nature: nature(actuel, nouveau), ligne: idx });
  }
  r.inconnus = [...stock].filter(([ref]) => !skus.has(ref)).map(([, [, nom]]) => nom);
  return r;
}

// ---------- Fichiers produits ----------

/** CSV final : mêmes colonnes que l'export, seulement les changements gardés, « On hand (new) » rempli. */
export function fichierCsv(r: Resultat, refuses: Set<string> = new Set()) {
  const { colonnes, lignes } = r.export;
  const data = r.changements
    .filter((c) => !refuses.has(c.sku))
    .map((c) => colonnes.map((col) => (col === COL.nouveau ? String(c.nouveau) : lignes[c.ligne][col])));
  return Papa.unparse({ fields: colonnes, data }, { newline: "\n" }) + "\n";
}

/** Tout le résultat, ligne par ligne, pour le rapport Excel (lisible par le commerçant, à renvoyer au fournisseur). */
export function lignesRapport(r: Resultat, refuses: Set<string> = new Set()): string[][] {
  const detail = (c: Changement) => {
    const notes = [c.nature, c.alerte && `⚠️ ${c.alerte}`].filter(Boolean);
    return `${c.actuel} → ${c.nouveau}` + (notes.length ? ` (${notes.join(", ")})` : "");
  };
  return [
    ["Référence", "Produit", "Résultat", "Détail"],
    ...r.changements.map((c) => [c.sku, c.produit, refuses.has(c.sku) ? "Refusé par le commerçant" : "Mise à jour", detail(c)]),
    ...r.exclus.map((e) => [e.reference, "", "Exclu", e.raison]),
    ...r.absents.map((s) => [s, "", "Absent du fichier fournisseur", "Stock laissé tel quel"]),
    ...r.inconnus.map((s) => [s, "", "Inconnu de la boutique", "Ignoré"]),
  ];
}

/** Rapport Excel. Chaque case est écrite comme du texte : un « =... » venu d'un fichier ne devient jamais une formule. */
export function rapportExcel(r: Resultat, refuses?: Set<string>): Promise<Blob> {
  const data = lignesRapport(r, refuses).map((l) => l.map((value) => ({ type: String, value })));
  return writeExcelFile(data, { sheet: "Rapport", columns: [16, 28, 30, 70].map((width) => ({ width })) }).toBlob();
}
