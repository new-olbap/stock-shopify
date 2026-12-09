// Nom, contact et prix du service : tout ce qui change d'un coup se règle ici.
export const NOM = "Réassort"; // provisoire : vérifier le nom de domaine et l'INPI avant de lancer
export const CONTACT = "ddmpalexandre@gmail.com";

// Abonnement mensuel sans engagement (en euros). Micro-entreprise : TVA non applicable.
// Prix bas pour viser beaucoup de boutiques : le commerçant se débrouille seul, l'aide à la mise en place est en option.
export const TARIF = { mois: 9, essaiJours: 14, miseEnPlace: 49 };
export const eur = (n: number) => `${n.toLocaleString("fr-FR")} €`;
