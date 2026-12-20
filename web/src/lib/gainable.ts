// Boutique de gainables (démo pour un client) : catalogue, options et calcul du modèle conseillé. Tout ce qui se règle est ici.
import { CONTACT } from "./site";

export const BOUTIQUE = {
  nom: "Gainable en kit", // nom provisoire
  contact: CONTACT, // à remplacer par l'adresse du client : les demandes de commande y arrivent
};

export type Modele = {
  id: string;
  nom: string;
  gamme: "Extra-plat" | "Moyenne pression";
  froidKw: number;
  chaudKw: number;
  hauteurMm: number; // hauteur de l'unité intérieure
  piecesMax: number; // nombre de bouches que le ventilateur alimente correctement
  prix: number; // TTC
};

// Catalogue d'exemple : modèles et prix fictifs, à remplacer par ceux du client.
export const CATALOGUE: Modele[] = [
  { id: "g25", nom: "Gainable extra-plat 2,5 kW", gamme: "Extra-plat", froidKw: 2.5, chaudKw: 3.2, hauteurMm: 200, piecesMax: 2, prix: 1190 },
  { id: "g35", nom: "Gainable extra-plat 3,5 kW", gamme: "Extra-plat", froidKw: 3.5, chaudKw: 4, hauteurMm: 200, piecesMax: 3, prix: 1390 },
  { id: "g50", nom: "Gainable extra-plat 5 kW", gamme: "Extra-plat", froidKw: 5, chaudKw: 5.8, hauteurMm: 200, piecesMax: 4, prix: 1690 },
  { id: "g71", nom: "Gainable 7,1 kW", gamme: "Moyenne pression", froidKw: 7.1, chaudKw: 8, hauteurMm: 245, piecesMax: 6, prix: 2190 },
  { id: "g100", nom: "Gainable 10 kW", gamme: "Moyenne pression", froidKw: 10, chaudKw: 11.2, hauteurMm: 245, piecesMax: 8, prix: 2890 },
  { id: "g125", nom: "Gainable 12,5 kW", gamme: "Moyenne pression", froidKw: 12.5, chaudKw: 14, hauteurMm: 280, piecesMax: 10, prix: 3490 },
  { id: "g140", nom: "Gainable 14 kW", gamme: "Moyenne pression", froidKw: 14, chaudKw: 16, hauteurMm: 280, piecesMax: 12, prix: 3990 },
];

// Prix d'exemple (TTC), eux aussi à remplacer.
export const OPTIONS = { kitParPiece: 120, zonageParPiece: 250, miseEnService: 390 };

export const ISOLATION = { bonne: "Bonne (maison récente ou rénovée)", moyenne: "Moyenne", faible: "Faible (ancien, peu isolé)" } as const;
export const CLIMAT = { tempere: "Tempéré", sud: "Sud, étés très chauds", froid: "Montagne ou hivers froids" } as const;
export const USAGE = { clim: "Surtout la climatisation", chauffage: "Climatisation et chauffage principal" } as const;
// Hauteur libre au-dessus du plafond, en mm. 0 = nulle part où cacher l'unité.
export const ESPACE = { "9999": "Combles au-dessus des pièces", "300": "Faux plafond de 30 cm ou plus", "250": "Faux plafond de 25 cm", "0": "Ni combles ni faux plafond" } as const;

export type Reponses = {
  surface: number; // m² à traiter
  hauteur: number; // hauteur sous plafond, m
  pieces: number;
  isolation: keyof typeof ISOLATION;
  climat: keyof typeof CLIMAT;
  usage: keyof typeof USAGE;
  espaceMm: number;
  zonage: boolean; // régler la température pièce par pièce
};

export type Conseil = { besoinKw: number; modele: Modele | null; raison: string; lignes: [string, number][]; total: number };

// shortcut: règle de pouce en W/m³, pas une étude thermique ; passer à un bilan pièce par pièce si le client veut s'engager sur le résultat
const W_PAR_M3 = { bonne: 30, moyenne: 40, faible: 50 };
const COEF_FROID = { tempere: 1, sud: 1.15, froid: 1 };
const COEF_CHAUD = { tempere: 1.1, sud: 1, froid: 1.3 };
const MARGE_MM = 20; // jeu au-dessus de l'unité pour la suspendre et la régler de niveau

const fr = (n: number) => n.toLocaleString("fr-FR");
const entre = (n: number, min: number, max: number) => Number.isFinite(n) && n >= min && n <= max;

export function conseiller(r: Reponses, catalogue: Modele[] = CATALOGUE): Conseil {
  const rien = (raison: string, besoinKw = 0): Conseil => ({ besoinKw, modele: null, raison, lignes: [], total: 0 });
  if (!entre(r.surface, 10, 400)) return rien("Indiquez une surface entre 10 et 400 m².");
  if (!entre(r.hauteur, 2, 4)) return rien("Indiquez une hauteur sous plafond entre 2 et 4 m.");
  if (!Number.isInteger(r.pieces) || !entre(r.pieces, 1, 12)) return rien("Indiquez entre 1 et 12 pièces.");

  const coef = Math.max(COEF_FROID[r.climat], r.usage === "chauffage" ? COEF_CHAUD[r.climat] : 0);
  // Arrondi d'abord, pour que le chiffre affiché soit celui qui sert à choisir
  const besoinKw = Math.round((r.surface * r.hauteur * W_PAR_M3[r.isolation] * coef) / 100) / 10;

  if (r.espaceMm <= 0) return rien("Un gainable se cache dans des combles ou un faux plafond : sans cet espace, il vaut mieux des unités murales. Écrivez-nous, on regarde avec vous.", besoinKw);
  const puissants = catalogue.filter((m) => m.froidKw >= besoinKw);
  if (!puissants.length) return rien(`Besoin estimé : ${fr(besoinKw)} kW. À cette puissance, deux gainables (un par étage ou par aile) marchent mieux qu'un seul : écrivez-nous pour une étude.`, besoinKw);
  // Le plus petit modèle qui suffit : un gainable trop puissant s'arrête et redémarre sans cesse, fait plus de bruit et coûte plus cher.
  const [modele] = puissants.filter((m) => m.hauteurMm + MARGE_MM <= r.espaceMm && r.pieces <= m.piecesMax).sort((a, b) => a.froidKw - b.froidKw || a.prix - b.prix);
  if (!modele) return rien(`Besoin estimé : ${fr(besoinKw)} kW. Aucun modèle de cette puissance ne tient dans votre faux plafond ou n'alimente ${r.pieces} pièces : écrivez-nous, il y a souvent une solution en deux appareils.`, besoinKw);

  const lignes: [string, number][] = [
    [modele.nom, modele.prix],
    [`Kit de gaines isolées, plénum et ${r.pieces} bouche${r.pieces > 1 ? "s" : ""}`, r.pieces * OPTIONS.kitParPiece],
  ];
  if (r.zonage && r.pieces > 1) lignes.push([`Zonage : ${r.pieces} registres motorisés et thermostats`, r.pieces * OPTIONS.zonageParPiece]);
  return {
    besoinKw,
    modele,
    raison: `Besoin estimé : ${fr(besoinKw)} kW. C'est le plus petit modèle qui le couvre, qui tient dans votre plafond et qui alimente ${r.pieces} pièce${r.pieces > 1 ? "s" : ""} : plus gros, il consommerait et ferait du bruit pour rien.`,
    lignes,
    total: lignes.reduce((s, [, p]) => s + p, 0),
  };
}
