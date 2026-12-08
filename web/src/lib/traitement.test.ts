// Mêmes vérifications que test_traitement.py (prototype Python), sur les mêmes fichiers.  Lancer avec :  npm test
import { readFileSync } from "node:fs";
import Papa from "papaparse";
import readExcelFile from "read-excel-file/universal-single-thread";
import writeExcelFile from "write-excel-file/universal-single-thread";
import { describe, expect, it } from "vitest";
import { alerte, comparer, deviner, fichierCsv, lignesRapport, lireCsv, lireExcel, quantite, rapportExcel, texteDe, type Tableau } from "./traitement";

const DOSSIER = new URL("../../../", import.meta.url);
const fichier = (chemin: string) => readFileSync(new URL(chemin, DOSSIER));
const export_ = () => lireCsv(fichier("exemples/export_shopify.csv").toString("utf8"), "export.csv");
const tableau = (colonnes: Record<string, string[]>): Tableau => {
  const noms = Object.keys(colonnes);
  return { colonnes: noms, lignes: colonnes[noms[0]].map((_, i) => Object.fromEntries(noms.map((n) => [n, colonnes[n][i]]))) };
};
const csv = (texte: string) => Papa.parse<Record<string, string>>(texte, { header: true, skipEmptyLines: true }).data;
const xlsx = async (feuilles: { sheet: string; data: (string | number | null)[][] }[]) => (await writeExcelFile(feuilles).toBlob()).arrayBuffer();

async function demo() {
  const [onglet] = await lireExcel(fichier("exemples/fournisseur.xlsx"), "fournisseur.xlsx");
  return comparer(onglet.tableau!, export_());
}

describe("traitement", () => {
  it("n'exporte que les mises à jour valides, en gardant le stock actuel", async () => {
    const sortie = csv(fichierCsv(await demo()));
    expect(Object.fromEntries(sortie.map((l) => [l.SKU, l["On hand (new)"]]))).toEqual({ "PED-102": "4", "SEL-210": "0", "00451": "18", "PNEU-28": "12", "RUS-01": "1200" });
    // « On hand (current) » reste celui de l'export : Shopify s'en sert pour refuser un import périmé
    expect(Object.fromEntries(sortie.map((l) => [l.SKU, l["On hand (current)"]]))).toEqual({ "PED-102": "12", "SEL-210": "7", "00451": "20", "PNEU-28": "120", "RUS-01": "900" });
  });

  it("retire un changement refusé par le commerçant", async () => {
    const r = await demo();
    const sortie = csv(fichierCsv(r, new Set(["PNEU-28"])));
    expect(sortie.map((l) => l.SKU)).not.toContain("PNEU-28");
    expect(sortie).toHaveLength(4);
    expect(lignesRapport(r, new Set(["PNEU-28"])).find((l) => l[0] === "PNEU-28")![2]).toBe("Refusé par le commerçant");
  });

  it("garde les colonnes de l'export, dans le même ordre", async () => {
    expect(fichierCsv(await demo()).split("\n")[0]).toBe(fichier("exemples/export_shopify.csv").toString("utf8").replace(/^﻿/, "").split(/\r?\n/)[0]);
  });

  it("signale les cas particuliers", async () => {
    const r = await demo();
    expect(Object.fromEntries(r.exclus.map((e) => [e.reference, e.raison.split(" (")[0].split(" «")[0]]))).toEqual({
      "GAN-M": "Référence en double dans le fichier fournisseur", "LAM-01": "Quantité invalide" });
    expect(r.absents).toEqual(["CHA-700-28"]); // signalée, et surtout PAS mise à zéro
    expect(r.inconnus).toEqual(["CAS-900"]);
    expect(r.inchanges).toBe(1);
    expect(`${r.changements[0].sku} | ${r.changements[0].actuel} → ${r.changements[0].nouveau}`).toBe("PED-102 | 12 → 4");
    expect(r.changements.filter((c) => c.alerte).map((c) => [c.sku, c.alerte])).toEqual([["PNEU-28", "Forte baisse"]]);
  });

  it("lit les quantités au format français", () => {
    expect(["4", "4,0", "4.0", "1 200", "1 200", " 7 "].map(quantite)).toEqual([4, 4, 4, 1200, 1200, 7]);
    expect(["4,5", "-3", "trois", "", "1.2.3"].map(quantite)).toEqual([null, null, null, null, null]);
  });

  it("alerte sur les grosses variations seulement", () => {
    expect(alerte("120", 12)).toBe("Forte baisse");
    expect(alerte("3", 40)).toBe("Forte hausse");
    expect(alerte("7", 0)).toBe(""); // écart < 10
    expect(alerte("12", 4)).toBe(""); // divisé par 3 seulement
    expect(alerte("Not stocked", 50)).toBe("");
    expect(alerte("0", 12)).toBe(""); // retour en stock
  });

  it("met tout dans le rapport", async () => {
    expect(Object.fromEntries(lignesRapport(await demo()).slice(1).map((l) => [l[0], l[2]]))).toEqual({
      "PED-102": "Mise à jour", "SEL-210": "Mise à jour", "00451": "Mise à jour", "PNEU-28": "Mise à jour", "RUS-01": "Mise à jour",
      "GAN-M": "Exclu", "LAM-01": "Exclu", "CHA-700-28": "Absent du fichier fournisseur", "CAS-900": "Inconnu de la boutique" });
  });

  it("lit un CSV fournisseur avec « ; » et un zéro en tête", () => {
    const r = comparer(lireCsv("Référence;Quantité\n00451;3\n", "f.csv"), export_());
    expect(r.changements.map((c) => [c.sku, c.nouveau])).toEqual([["00451", 3]]);
  });

  it("lit un CSV enregistré par un Excel français (Windows-1252)", () => {
    const octets = new Uint8Array([...Buffer.from("R"), 0xe9, ...Buffer.from("f;Quantit"), 0xe9, ...Buffer.from("\nPED-102;4\n")]);
    expect(lireCsv(texteDe(octets), "f.csv").colonnes).toEqual(["Réf", "Quantité"]);
    expect(texteDe(Buffer.from("Référence"))).toBe("Référence");
  });

  it("comprend l'apostrophe que Shopify met devant le SKU", () => {
    const shopify = export_();
    shopify.lignes.find((l) => l.SKU === "00451")!.SKU = "'00451"; // comme dans les exports « CSV pour Excel »
    const r = comparer(tableau({ Référence: ["00451"], Quantité: ["18"] }), shopify);
    expect(r.changements.map((c) => [c.sku, c.nouveau])).toEqual([["00451", 18]]);
    expect(csv(fichierCsv(r)).map((l) => l.SKU)).toEqual(["'00451"]); // renvoyé à Shopify tel qu'il l'a écrit
  });

  it("explique quand on donne l'export des produits", () => {
    const produits = tableau({ Handle: ["bidon-test"], "Variant SKU": ["'00451"], "Variant Inventory Qty": ["20"] });
    expect(() => comparer(tableau({ Référence: ["00451"], Quantité: ["18"] }), produits)).toThrow("export des PRODUITS");
  });

  it("demande l'emplacement quand il y en a plusieurs", () => {
    const shopify = export_();
    shopify.lignes.push({ ...shopify.lignes.find((l) => l.SKU === "PED-102")!, Location: "Boutique" });
    const f = tableau({ Référence: ["PED-102"], Quantité: ["4"] });
    expect(() => comparer(f, shopify)).toThrow("plusieurs emplacements");
    const r = comparer(f, shopify, "Référence", "Quantité", "Entrepôt");
    expect(csv(fichierCsv(r)).map((l) => l.Location)).toEqual(["Entrepôt"]); // la ligne « Boutique » ne part pas
  });

  it("devine les colonnes et accepte celles choisies", () => {
    const f = tableau({ "Code article": ["PED-102"], Libellé: ["Pédale"], "Stock dispo": ["4"] });
    expect(deviner(f)).toEqual(["Code article", "Stock dispo"]);
    expect(comparer(f, export_(), "Code article", "Stock dispo").changements.map((c) => [c.sku, c.nouveau])).toEqual([["PED-102", 4]]);
  });

  it("ignore les lignes de titre et les lignes vides", async () => {
    const b = await xlsx([{ sheet: "Feuil1", data: [["Stock au 07/12"], [], ["Référence", "Quantité"], ["PED-102", 4], [], ["SEL-210", 0]] }]);
    const [{ tableau: t }] = await lireExcel(b, "f.xlsx");
    expect(t!.colonnes).toEqual(["Référence", "Quantité"]);
    expect(t!.lignes.map((l) => [l.Référence, l.Quantité])).toEqual([["PED-102", "4"], ["SEL-210", "0"]]);
  });

  it("n'écrit jamais de formule dans le rapport", async () => {
    const f = tableau({ Référence: ['=HYPERLINK("http://exemple.com","clic")'], Quantité: ["abc"] });
    const b = await (await rapportExcel(comparer(f, export_()))).arrayBuffer();
    expect(new TextDecoder().decode(new Uint8Array(b))).not.toContain("<f>"); // pas de balise formule…
    const [{ data }] = await readExcelFile(b);
    expect(data[1][0]).toBe('=HYPERLINK("http://exemple.com","clic")'); // …le texte est bien là
  });

  it("explique la colonne manquante", () => {
    expect(() => comparer(tableau({ Référence: ["PED-102"], Stock: ["4"] }), export_())).toThrow("Quantité");
  });

  it("propose en premier l'onglet qui ressemble à un stock", async () => {
    const b = await xlsx([
      { sheet: "Sommaire", data: [["Mise à jour du stock", "voir onglet Stock"]] },
      { sheet: "Stock", data: [["Référence", "Quantité"], ["PED-102", 4]] },
    ]);
    const onglets = await lireExcel(b, "f.xlsx");
    expect(onglets.map((o) => o.nom)).toEqual(["Stock", "Sommaire"]);
    expect(onglets[0].tableau!.lignes).toEqual([{ Référence: "PED-102", Quantité: "4" }]);
  });

  it("repère les ruptures et les retours en stock", async () => {
    expect((await demo()).changements.filter((c) => c.nature).map((c) => [c.sku, c.nature])).toEqual([["SEL-210", "Rupture"]]);
    const shopify = export_();
    shopify.lignes.find((l) => l.SKU === "PED-102")!["On hand (current)"] = "0";
    const r = comparer(tableau({ Référence: ["PED-102"], Quantité: ["5"] }), shopify);
    expect(r.changements[0].nature).toBe("Retour en stock");
    expect(lignesRapport(r).map((l) => l[3])).toContain("0 → 5 (Retour en stock)");
  });

  it("donne le même résultat que le prototype sur la démo Maison Nordique", async () => {
    const [onglet] = await lireExcel(fichier("demo/fournisseur_maison_nordique.xlsx"), "f.xlsx");
    expect(onglet.nom).toBe("Stock");
    const shopify = lireCsv(fichier("demo/export_shopify_boutique_demo.csv").toString("utf8"), "export.csv");
    const [ref, qte] = deviner(onglet.tableau!);
    const r = comparer(onglet.tableau!, shopify, ref!, qte!);
    expect(r.changements.map((c) => `${c.sku} ${c.actuel}→${c.nouveau} ${c.nature}${c.alerte}`.trim())).toEqual([
      "MN-8206-RO 6→0 Rupture", "MN-8206-VE 0→12 Retour en stock", "MN-5510 9→4", "MN-3301-S 20→18", "MN-7720-EC 3→35 Forte hausse",
      "MN-9001 120→12 Forte baisse", "MN-1102 900→1200", "00318 7→6", "MN-8210 10→3"]);
    expect([r.inchanges, r.exclus.map((e) => e.reference), r.absents, r.inconnus]).toEqual([
      3, ["MN-6402-TE", "MN-6402-SA"], ["MN-2207", "CAR-01", "SAV-02", "AFF-03"], ["MN-1200", "MN-1201", "MN-4450", "MN-4451", "MN-8211", "MN-8212"]]);
  });
});
