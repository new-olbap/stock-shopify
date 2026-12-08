"use client";
// L'outil, mode complet : fichier fournisseur + export Shopify -> CSV à importer. Tout se passe dans le navigateur.
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { NOM } from "@/lib/site";
import { comparer, deviner, emplacements, fichierCsv, lireCsv, lireExcel, rapportExcel, texteDe, type Onglet, type Tableau } from "@/lib/traitement";
import { ghostBtn, inputCls, primaryBtn } from "@/lib/ui";

type Fournisseur = { nom: string; onglets: Onglet[] };
type Memo = { ref: string; qte: string; onglet?: string };

// shortcut: réglages gardés dans ce navigateur seulement, à passer dans le compte quand il y aura des comptes (étape 3)
const MEMO = "reglages-fournisseurs";
const signature = (t: Tableau) => t.colonnes.join("|");
const lireMemo = (): Record<string, Memo> => { try { return JSON.parse(localStorage.getItem(MEMO) ?? "{}"); } catch { return {}; } };
const ecrireMemo = (cle: string, m: Memo) => { try { localStorage.setItem(MEMO, JSON.stringify({ ...lireMemo(), [cle]: m })); } catch {} };

async function lireFournisseur(nom: string, octets: ArrayBuffer): Promise<Fournisseur> {
  if (nom.toLowerCase().endsWith(".xlsx")) return { nom, onglets: await lireExcel(octets, nom) };
  return { nom, onglets: [{ nom: "", tableau: lireCsv(texteDe(octets), nom) }] };
}

function telecharger(contenu: Blob | string, nom: string, type = "text/csv") {
  const url = URL.createObjectURL(contenu instanceof Blob ? contenu : new Blob([contenu], { type }));
  const a = Object.assign(document.createElement("a"), { href: url, download: nom });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Outil() {
  const [fournisseur, setFournisseur] = useState<Fournisseur | null>(null);
  const [shopify, setShopify] = useState<{ nom: string; tableau: Tableau } | null>(null);
  const [erreurLecture, setErreurLecture] = useState("");
  const [onglet, setOnglet] = useState(0);
  const [colRef, setColRef] = useState("");
  const [colQte, setColQte] = useState("");
  const [lieu, setLieu] = useState("");
  const [refuses, setRefuses] = useState<Set<string>>(new Set());
  const [urgents, setUrgents] = useState(false);

  const tableau = fournisseur?.onglets[onglet]?.tableau ?? null;

  async function charger(quoi: "fournisseur" | "shopify", nom: string, octets: ArrayBuffer) {
    setErreurLecture("");
    try {
      if (quoi === "fournisseur") {
        const f = await lireFournisseur(nom, octets);
        const memo = f.onglets[0]?.tableau && lireMemo()[signature(f.onglets[0].tableau)];
        const i = memo?.onglet ? f.onglets.findIndex((o) => o.nom === memo.onglet) : 0;
        setFournisseur(f);
        setOnglet(Math.max(i, 0));
      } else setShopify({ nom, tableau: lireCsv(texteDe(octets), nom) });
    } catch (e) {
      setErreurLecture(`${nom} : fichier illisible (${e instanceof Error ? e.message : e}).`);
    }
  }

  // Fichiers de démo : /outil?demo=1
  useEffect(() => {
    if (!new URLSearchParams(location.search).has("demo")) return;
    (async () => {
      const lire = async (f: string) => (await fetch(`/demo/${f}`)).arrayBuffer();
      await charger("fournisseur", "fournisseur_maison_nordique.xlsx", await lire("fournisseur_maison_nordique.xlsx"));
      await charger("shopify", "export_shopify_boutique_demo.csv", await lire("export_shopify_boutique_demo.csv"));
    })();
  }, []);

  // Colonnes : celles retenues la dernière fois pour ce fichier, sinon devinées d'après leur nom
  useEffect(() => {
    if (!tableau) return;
    const memo = lireMemo()[signature(tableau)];
    const [ref, qte] = memo && tableau.colonnes.includes(memo.ref) ? [memo.ref, memo.qte] : deviner(tableau);
    setColRef(ref ?? tableau.colonnes[0]);
    setColQte(qte ?? tableau.colonnes[Math.min(1, tableau.colonnes.length - 1)]);
  }, [tableau]);

  const lieux = useMemo(() => (shopify ? emplacements(shopify.tableau) : []), [shopify]);
  useEffect(() => setLieu(lieux.length > 1 ? lieux[0] : ""), [lieux]);

  const calcul = useMemo(() => {
    if (!tableau || !shopify || !colRef || !colQte) return null;
    try {
      return { r: comparer(tableau, shopify.tableau, colRef, colQte, lieu || undefined) };
    } catch (e) {
      return { erreur: e instanceof Error ? e.message : String(e) };
    }
  }, [tableau, shopify, colRef, colQte, lieu]);
  const r = calcul?.r;

  useEffect(() => { setRefuses(new Set()); setUrgents(false); }, [r]);
  useEffect(() => {
    if (r && tableau) ecrireMemo(signature(tableau), { ref: colRef, qte: colQte, onglet: fournisseur?.onglets[onglet]?.nom || undefined });
  }, [r]); // eslint-disable-line react-hooks/exhaustive-deps -- on retient les réglages qui ont donné un résultat

  function seulementUrgents(oui: boolean) {
    setUrgents(oui);
    setRefuses(new Set(oui && r ? r.changements.filter((c) => !c.nature).map((c) => c.sku) : []));
  }
  const basculer = (sku: string) => setRefuses((s) => { const n = new Set(s); if (!n.delete(sku)) n.add(sku); return n; });

  const alertes = r?.changements.filter((c) => c.alerte).length ?? 0;
  const nbUrgents = r?.changements.filter((c) => c.nature).length ?? 0;
  const gardes = r ? r.changements.length - refuses.size : 0;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <Link href="/" className="text-sm text-muted hover:underline">← {NOM}</Link>
      <h1 className="mt-2 text-3xl font-black">Mettre à jour le stock</h1>
      <p className="mt-1 text-sm text-muted">Vos fichiers restent sur votre ordinateur : rien n’est envoyé.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Depot titre="1. Fichier du fournisseur" aide="Excel (.xlsx) ou CSV, tel qu’il arrive" accept=".xlsx,.csv" nom={fournisseur?.nom}
          surFichier={(n, o) => charger("fournisseur", n, o)} />
        <Depot titre="2. Export d’inventaire Shopify" aide="Produits › Inventaire › Exporter, « Tous les états », CSV simple" accept=".csv" nom={shopify?.nom}
          surFichier={(n, o) => charger("shopify", n, o)} />
      </div>
      {erreurLecture && <p role="alert" className="mt-4 border border-danger p-3 text-sm text-danger">{erreurLecture}</p>}

      {tableau && fournisseur && (
        <details open className="mt-6 border border-line p-4">
          <summary className="cursor-pointer font-semibold">⚙️ Réglages du fournisseur</summary>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {fournisseur.onglets.length > 1 && (
              <Choix label="Onglet du classeur Excel" valeur={String(onglet)} surChoix={(v) => setOnglet(+v)}
                options={fournisseur.onglets.map((o, i) => [String(i), o.nom])} />
            )}
            {lieux.length > 1 && <Choix label="Emplacement Shopify alimenté par ce fournisseur" valeur={lieu} surChoix={setLieu} options={lieux.map((l) => [l, l])} />}
            <Choix label="Colonne des références" valeur={colRef} surChoix={setColRef} options={tableau.colonnes.map((c) => [c, c])} />
            <Choix label="Colonne des quantités" valeur={colQte} surChoix={setColQte} options={tableau.colonnes.map((c) => [c, c])} />
          </div>
          <p className="mt-3 text-xs text-muted">Ces réglages sont retenus pour la prochaine fois que vous déposerez un fichier de ce fournisseur.</p>
        </details>
      )}
      {fournisseur && !tableau && <p role="alert" className="mt-4 border border-danger p-3 text-sm text-danger">Aucun tableau trouvé dans cet onglet.</p>}
      {calcul?.erreur && <p role="alert" className="mt-6 border border-danger p-3 text-sm text-danger">{calcul.erreur}</p>}

      {r && (
        <>
          <div className="mt-6 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
            {([["Mises à jour", r.changements.length], ["Inchangés", r.inchanges], ["Exclus", r.exclus.length], ["Absents chez le fournisseur", r.absents.length]] as const).map(([t, n]) => (
              <div key={t} className="bg-bg p-4"><p className="text-xs text-muted">{t}</p><p className="text-3xl font-black">{n}</p></div>
            ))}
          </div>

          <h2 className="mt-8 text-xl font-bold">Changements proposés</h2>
          {r.changements.length ? (
            <>
              {alertes > 0 && <p className="mt-3 border border-warn p-3 text-sm text-warn">{alertes} changement(s) très important(s) : vérifiez qu’il ne s’agit pas d’une erreur du fournisseur.</p>}
              <label className="mt-3 flex items-center gap-2 text-sm">
                <input type="checkbox" checked={urgents} onChange={(e) => seulementUrgents(e.target.checked)} className="size-4 accent-[var(--accent)]" />
                Seulement les ruptures et les retours en stock ({nbUrgents})
              </label>
              <p className="mt-1 text-xs text-muted">Décochez une ligne pour ne pas l’inclure dans le fichier.</p>
              <div className="mt-3 overflow-x-auto border border-line">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface text-xs text-muted">
                    <tr>{["Appliquer", "Référence", "Produit", "Changement", "Type", "Alerte"].map((t) => <th key={t} className="px-3 py-2 font-medium">{t}</th>)}</tr>
                  </thead>
                  <tbody>
                    {r.changements.map((c) => (
                      <tr key={c.sku} className={`border-t border-line ${refuses.has(c.sku) ? "opacity-40" : ""}`}>
                        <td className="px-3 py-2"><input type="checkbox" checked={!refuses.has(c.sku)} onChange={() => basculer(c.sku)} aria-label={`Appliquer ${c.sku}`} className="size-4 accent-[var(--accent)]" /></td>
                        <td className="px-3 py-2 font-mono text-xs">{c.sku}</td>
                        <td className="px-3 py-2">{c.produit}</td>
                        <td className="whitespace-nowrap px-3 py-2 font-semibold">{c.actuel} → {c.nouveau}</td>
                        <td className={`whitespace-nowrap px-3 py-2 ${c.nature === "Rupture" ? "text-danger" : "text-accent"}`}>{c.nature}</td>
                        <td className="whitespace-nowrap px-3 py-2 text-warn">{c.alerte && `⚠️ ${c.alerte}`}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : <p className="mt-3 text-sm text-muted">Aucun stock à mettre à jour.</p>}

          {r.exclus.length > 0 && (
            <>
              <h2 className="mt-8 text-xl font-bold">⚠️ Lignes mises de côté</h2>
              <ul className="mt-3 space-y-1 text-sm">{r.exclus.map((e) => <li key={e.reference}><span className="font-mono text-xs">{e.reference}</span> — <span className="text-muted">{e.raison}</span></li>)}</ul>
            </>
          )}
          {r.absents.length > 0 && <Liste titre="Absentes du fichier fournisseur (stock laissé tel quel)" refs={r.absents} />}
          {r.inconnus.length > 0 && <Liste titre="Références du fournisseur inconnues de la boutique (ignorées)" refs={r.inconnus} />}

          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" className={primaryBtn} disabled={!gardes} onClick={() => telecharger(fichierCsv(r, refuses), "inventaire_a_importer.csv")}>
              ⬇️ Télécharger le fichier pour Shopify ({gardes})
            </button>
            <button type="button" className={ghostBtn} onClick={async () => telecharger(await rapportExcel(r, refuses), "rapport_stock.xlsx")}>
              📄 Rapport Excel
            </button>
          </div>
          <p className="mt-3 text-xs text-muted">
            Puis dans Shopify : Produits › Inventaire › Importer. Si le stock a bougé depuis l’export, Shopify refuse les lignes concernées : refaites un export.
          </p>
        </>
      )}
    </main>
  );
}

function Depot({ titre, aide, accept, nom, surFichier }: { titre: string; aide: string; accept: string; nom?: string; surFichier: (nom: string, octets: ArrayBuffer) => void }) {
  const [survol, setSurvol] = useState(false);
  const prendre = async (f?: File) => f && surFichier(f.name, await f.arrayBuffer());
  return (
    <label
      onDragOver={(e) => { e.preventDefault(); setSurvol(true); }}
      onDragLeave={() => setSurvol(false)}
      onDrop={(e) => { e.preventDefault(); setSurvol(false); prendre(e.dataTransfer.files[0]); }}
      className={`block cursor-pointer border border-dashed p-5 transition ${survol ? "border-accent bg-surface" : "border-line hover:bg-surface"}`}
    >
      <p className="font-semibold">{titre}</p>
      <p className="mt-1 text-xs text-muted">{aide}</p>
      <p className={`mt-3 text-sm ${nom ? "text-accent" : "text-muted"}`}>{nom ? `✓ ${nom}` : "Glissez le fichier ici ou cliquez"}</p>
      <input type="file" accept={accept} className="sr-only" onChange={(e) => { prendre(e.target.files?.[0]); e.target.value = ""; }} />
    </label>
  );
}

function Choix({ label, valeur, options, surChoix }: { label: string; valeur: string; options: (readonly [string, string])[]; surChoix: (v: string) => void }) {
  return (
    <label className="block text-sm">
      <span className="text-muted">{label}</span>
      <select value={valeur} onChange={(e) => surChoix(e.target.value)} className={`${inputCls} mt-1`}>
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </label>
  );
}

function Liste({ titre, refs }: { titre: string; refs: string[] }) {
  return (
    <>
      <h2 className="mt-8 text-lg font-bold">{titre}</h2>
      <p className="mt-2 font-mono text-xs text-muted">{refs.join(", ")}</p>
    </>
  );
}
