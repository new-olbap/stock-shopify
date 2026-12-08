// Nom, contact et prix du service : tout ce qui change d'un coup se règle ici.
export const NOM = "Réassort"; // provisoire : vérifier le nom de domaine et l'INPI avant de lancer
export const CONTACT = "ddmpalexandre@gmail.com";

// Abonnement mensuel sans engagement (en euros). Micro-entreprise : TVA non applicable.
// Lancement : prix gardé à vie par les premières boutiques, mise en place offerte.
export const TARIF = { mois: 19, lancement: 10, places: 10, miseEnPlace: 49 };
export const eur = (n: number) => `${n.toLocaleString("fr-FR")} €`;
