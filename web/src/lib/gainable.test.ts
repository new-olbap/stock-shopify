import { describe, expect, it } from "vitest";
import { conseiller, type Reponses } from "./gainable";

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
});
