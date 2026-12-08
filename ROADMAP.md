# De l'outil au SaaS

**Promesse** : « Déposez le fichier de votre fournisseur, récupérez un fichier qui met votre boutique Shopify à jour.
Sans rien installer sur votre boutique. »

**Pour qui** : petites boutiques Shopify (déco, mode, épicerie fine, artisans revendeurs) qui reçoivent un fichier
de stock par mail et mettent leur site à jour à la main, ou pas du tout.

**Face aux concurrents** (Stock Sync, Mixtable, Matrixify) : eux sont des applis installées dans Shopify, en anglais,
pensées pour des synchronisations automatiques et compliquées à régler. Nous : en français, zéro installation,
on dépose un fichier et on vérifie avant d'importer. Plus simple et plus rassurant, pas plus puissant.

## Les deux modes

| | Mode complet | Mode rapide |
|---|---|---|
| Fichiers à déposer | fournisseur + export Shopify | fournisseur seul |
| Stock actuel affiché, alertes « 120 → 12 » | oui | non |
| Sécurité Shopify si le stock a bougé entre-temps | oui | non |
| Nouveaux produits pris en compte | toujours | après un nouvel export |
| Pour qui | première fois, gros changements | mise à jour de routine |

Le mode rapide garde en mémoire un **dictionnaire** de la boutique (SKU → Handle, variante, emplacement),
rempli au dernier export. **À tester avant de le promettre** : que Shopify accepte un import d'inventaire
sans la colonne `On hand (current)` (la doc dit que seuls Handle, Location et les options sont obligatoires).

## Les étapes

| # | Étape | Contenu | Statut |
|---|---|---|---|
| 0 | Prototype | Python/Streamlit, 17 tests, validé sur une vraie boutique Shopify | ✅ fait |
| 1 | Cœur en TypeScript + page mode complet | Next.js 15 + TypeScript comme FLO ; `traitement.py` porté en TS, mêmes tests (vitest) sur les fichiers de démo ; lecture des fichiers **dans le navigateur** (rien n'est envoyé au serveur) | à faire |
| 2 | Mode rapide | Test d'import sans `On hand (current)` sur la boutique d'essai, puis dictionnaire enregistré | à faire |
| 3 | Comptes | Supabase repris de FLO (inscription, connexion, mot de passe oublié) ; réglages par fournisseur et dictionnaire enregistrés par compte ; historique | à faire |
| 4 | Vitrine | Page d'accueil, démo en ligne avec les fichiers fictifs, tarifs, CGU, mentions légales, confidentialité (RGPD) | à faire |
| 5 | Mise en ligne | Vercel, nom de domaine, projet Supabase | à faire |
| 6 | Paiement | D'abord à la main (virement, comme FLO), puis Stripe : abonnement + 14 jours d'essai | à faire |
| 7 | Plus tard | WooCommerce, plusieurs fichiers d'un coup, alertes de prix d'achat, envoi du fichier par mail | idées |

Bibliothèques prévues pour l'étape 1 : `papaparse` (CSV, devine `,` ou `;`), `read-excel-file` (Excel, en texte pour garder « 00451 »),
`write-excel-file` (rapport). Pas de librairie maison : tout le reste est du TypeScript simple.

## Ce que tu dois créer (le moment venu)

| Quoi | Quand | Coût |
|---|---|---|
| Micro-entreprise (SIRET) sur formalites.entreprises.gouv.fr | avant le premier client payant | gratuit |
| Compte Vercel (hébergement) | étape 5 | gratuit au début |
| Projet Supabase (comptes, données) | étape 3 | gratuit au début |
| Nom de domaine | étape 5 | ~10 €/an |
| Compte Stripe | étape 6 | % par paiement |

## Prix (proposition)

| Formule | Prix | Contenu |
|---|---|---|
| Mise en place | 49 € une fois | réglage de leurs fournisseurs, première mise à jour faite ensemble |
| Essentiel | 19 €/mois | 1 fournisseur, mode complet |
| Pro | 39 €/mois | fournisseurs illimités, mode rapide, historique |

Repère : 5 000 € de revenu mensuel ≈ 170 boutiques en Pro. Objectif réaliste d'abord : 10 boutiques à Bordeaux,
démarchées en personne avec `demo/SCRIPT.md`, pour valider le prix et le besoin.

## Noms possibles

Stockélo, Réassort, Fil de stock, Stock Facile, Rafraîchi.
(Vérifier le nom de domaine et l'INPI avant de choisir.)
