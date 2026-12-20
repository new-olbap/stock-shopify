import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CATALOGUE, conseiller, type Reponses } from "./gainable";

const base: Reponses = { surface: 100, hauteur: 2.5, pieces: 5, isolation: "moyenne", climat: "tempere", usage: "clim", espaceMm: 9999, zonage: false };
const id = (r: Partial<Reponses>) => conseiller({ ...base, ...r }).modele?.id ?? null;

describe("conseiller", () => {
  it("prend le plus petit modèle qui couvre le besoin", () => {
    const c = conseiller(base); // 100 m² × 2,5 m × 40 W/m³ = 10 kW
    expect(c.besoinKw).toBe(10);
    expect(c.modele?.id).toBe("g100");
    expect(id({ surface: 60, pieces: 3, isolation: "bonne" })).toBe("g50"); // 4,5 kW
    expect(id({ surface: 101 })).toBe("g125"); // 10,1 kW : le 10 kW ne suffit plus
  });

  it("monte en puissance dans le sud, en chauffage principal et quand l'isolation est faible", () => {
    expect(conseiller({ ...base, climat: "sud" }).besoinKw).toBe(11.5);
    expect(conseiller({ ...base, climat: "froid", usage: "chauffage" }).besoinKw).toBe(13);
    expect(conseiller({ ...base, isolation: "faible" }).besoinKw).toBe(12.5);
  });

  it("respecte la hauteur du faux plafond et le nombre de pièces", () => {
    expect(id({ surface: 40, pieces: 2, espaceMm: 250 })).toBe("g50"); // 4 kW, extra-plat de 200 mm
    expect(id({ espaceMm: 250 })).toBeNull(); // 10 kW : aucun modèle de 245 mm ne passe dans 25 cm
    expect(id({ surface: 30, pieces: 5 })).toBe("g71"); // 3 kW, mais les extra-plats n'alimentent pas 5 pièces
  });

  it("ne conseille rien sans combles ni faux plafond, ni au-delà du catalogue", () => {
    expect(conseiller({ ...base, espaceMm: 0 }).raison).toMatch(/murales/);
    expect(conseiller({ ...base, surface: 200 }).raison).toMatch(/deux gainables/);
  });

  it("refuse les valeurs impossibles", () => {
    for (const r of [{ surface: NaN }, { surface: 5 }, { hauteur: 9 }, { pieces: 0 }, { pieces: 2.5 }]) expect(id(r)).toBeNull();
  });

  it("chiffre l'ensemble, zonage compris seulement s'il y a plusieurs pièces", () => {
    expect(conseiller(base).total).toBe(2890 + 5 * 120);
    expect(conseiller({ ...base, zonage: true }).total).toBe(2890 + 5 * 120 + 5 * 250);
    expect(conseiller({ ...base, surface: 20, pieces: 1, zonage: true }).lignes).toHaveLength(2);
  });

  // Le sélecteur de la boutique Shopify recopie le calcul en JavaScript : les deux doivent toujours donner le même conseil.
  it("donne le même conseil que le sélecteur Shopify (boutique-gainable/selecteur.liquid)", () => {
    const liquid = readFileSync(new URL("../../../boutique-gainable/selecteur.liquid", import.meta.url), "utf8");
    const code = liquid.split("// --- calcul")[1].split("// --- fin du calcul")[0].replace(/^.*\n/, "");
    const shopify = new Function(`${code}; return conseiller;`)() as (r: Reponses, modeles: typeof CATALOGUE) => { besoinKw: number; modele: { id: string } | null; raison: string };
    let cas = 0;
    for (const surface of [5, 20, 45, 80, 101, 140, 200, NaN])
      for (const hauteur of [2.5, 3, 9])
        for (const pieces of [0, 1, 3, 5, 9, 2.5])
          for (const isolation of ["bonne", "moyenne", "faible"] as const)
            for (const climat of ["tempere", "sud", "froid"] as const)
              for (const usage of ["clim", "chauffage"] as const)
                for (const espaceMm of [9999, 300, 250, 0]) {
                  const r = { ...base, surface, hauteur, pieces, isolation, climat, usage, espaceMm };
                  const [a, b] = [conseiller(r), shopify(r, CATALOGUE)];
                  expect([b.besoinKw, b.modele?.id ?? null, !!b.raison], JSON.stringify(r)).toEqual([a.besoinKw, a.modele?.id ?? null, true]);
                  cas++;
                }
    expect(cas).toBe(8 * 3 * 6 * 3 * 3 * 2 * 4);
  });
});
