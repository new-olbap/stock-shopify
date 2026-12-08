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
| 1 | Cœur en TypeScript + page mode complet (dossier `web/`) | Next.js 15 + TypeScript comme FLO ; `traitement.py` porté en TS, mêmes tests (vitest) sur les fichiers de démo ; lecture des fichiers **dans le navigateur** (rien n'est envoyé au serveur) | ✅ fait |
| 2 | Mode rapide | Test d'import sans `On hand (current)` sur la boutique d'essai, puis dictionnaire enregistré | à faire |
| 3 | Comptes | Supabase repris de FLO (inscription, connexion, mot de passe oublié) ; réglages par fournisseur et dictionnaire enregistrés par compte ; historique | à faire |
| 4 | Vitrine | Page d'accueil, démo en ligne avec les fichiers fictifs et tarif ✅ ; reste CGU, mentions légales (il faut le SIRET), confidentialité | en cours |
| 5 | Mise en ligne | Vercel (voir ci-dessous), nom de domaine, projet Supabase | à faire |
| 6 | Paiement | D'abord à la main (virement, comme FLO), puis Stripe : abonnement + 14 jours d'essai | à faire |
| 7 | Plus tard | WooCommerce, plusieurs fichiers d'un coup, alertes de prix d'achat, envoi du fichier par mail | idées |

Bibliothèques de l'étape 1 : `papaparse` (CSV), `read-excel-file` (Excel), `write-excel-file` (rapport).
Le fichier produit par le site est identique, octet pour octet, à celui du prototype validé sur Shopify (19 tests, `npm test`).

## Mettre le site en ligne (10 minutes, gratuit)

1. Créer un compte sur vercel.com avec GitHub.
2. « Add New… › Project », choisir le dépôt `stock-shopify`.
3. **Root Directory : `web`** (important), puis « Deploy ».
4. Vercel donne une adresse en `….vercel.app` : c'est le lien à envoyer sur LinkedIn. Le nom de domaine viendra plus tard.

## Ce que tu dois créer (le moment venu)

| Quoi | Quand | Coût |
|---|---|---|
| Micro-entreprise (SIRET) sur formalites.entreprises.gouv.fr | avant le premier client payant | gratuit |
| Compte Vercel (hébergement) | étape 5 | gratuit au début |
| Projet Supabase (comptes, données) | étape 3 | gratuit au début |
| Nom de domaine | étape 5 | ~10 €/an |
| Compte Stripe | étape 6 | % par paiement |

## Prix

| | Prix |
|---|---|
| **Lancement** (10 premières boutiques) | **10 €/mois à vie**, mise en place offerte, en échange de leurs retours |
| Ensuite | **19 €/mois** sans engagement + **49 €** de mise en place (une fois) |

Pourquoi ce prix : les applis Shopify concurrentes (Stock Sync, syncX) démarrent à 7–10 $/mois, mais il faut les installer,
les régler en anglais et leur donner accès à la boutique. Notre valeur : le français, zéro installation, la mise en place faite
avec le commerçant. Plus cher que 19 €, on perd face à elles ; moins cher, la mise en place à la main n'est pas rentable.
Les montants se changent dans `web/src/lib/site.ts`.

Repère honnête : 5 000 €/mois à 19 € = environ 260 boutiques. Ce produit seul n'y arrivera pas vite ;
il sert à apprendre à vendre, à faire rentrer les premiers revenus, et peut s'ajouter à FLO et à la création de sites.
Piste pour aller plus vite : les **freelances Shopify** comme revendeurs (ex. 30 % de commission tant que le client paie).

## Noms possibles

Stockélo, Réassort, Fil de stock, Stock Facile, Rafraîchi.
(Vérifier le nom de domaine et l'INPI avant de choisir.)
