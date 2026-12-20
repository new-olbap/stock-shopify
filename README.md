# Stock fournisseur → Shopify (prototype)

Transforme le fichier de stock d'un fournisseur en CSV prêt à importer dans Shopify.
Le commerçant vérifie les changements proposés, télécharge le CSV et l'importe lui-même.

## Lancer la démo

```
pip install -r requirements.txt
streamlit run app.py
```

La page s'ouvre dans le navigateur. Ajoutez `exemples/fournisseur.xlsx` puis `exemples/export_shopify.csv`.

Vérifier le traitement : `python -m pytest -q`

Démo plus réaliste (fournisseur fictif « Maison Nordique », boutique fictive) : dossier `demo/`, avec la vidéo
`demo_stock.mp4` et le déroulé de la démo en boutique `demo/SCRIPT.md`. Le plan pour en faire un SaaS : `ROADMAP.md`. Demander des avis sur LinkedIn : `demo/LINKEDIN.md`. Contacter des boutiques (visite, appel, DM Instagram) avec une démo faite de leurs propres produits : `demo/CONTACTER.md` et `demo/demo_perso.py`.
Trouver et contacter des boutiques en nombre : `prospection/README.md`. Le lancement pas à pas : `LANCEMENT.md`.

## Le site (Next.js + TypeScript)

Dans `web/` : page d'accueil, tarif et l'outil, qui tourne entièrement dans le navigateur.

```
cd web
npm install
npm run dev      # http://localhost:3000, démo : /outil?demo=1
npm test
```

### Démo « boutique de gainables » (pour un client)

Même site, adresse `/gainable` : sélecteur « quel gainable pour mon logement ? », catalogue, fiches produits et tutoriels de pose.
Modèles, prix, nom et adresse de contact sont des exemples, réglés dans `web/src/lib/gainable.ts` (le calcul du modèle conseillé aussi).
Les tutoriels sont dans `web/src/app/gainable/tutoriels/page.tsx`. La commande part par e-mail : pas encore de paiement en ligne.
La page n'est pas liée depuis l'accueil de MajStock et demande aux moteurs de recherche de ne pas l'indexer.
La vraie boutique se monte sur Shopify : tout le nécessaire et le pas-à-pas sont dans `boutique-gainable/`. Une fois la boutique en ligne, cette démo peut être supprimée.

## Les deux fichiers

**Fichier fournisseur** (Excel `.xlsx` ou CSV, première feuille) : une colonne `Référence` et une colonne `Quantité`.
Les autres colonnes sont ignorées. Les noms des colonnes se changent en haut de `traitement.py` (c'est la
« configuration » propre à chaque fournisseur).

**Export Shopify** : Produits › Inventaire › Exporter, option **Tous les états** (All states), **Fichier CSV simple**.
L'outil lit `SKU`, `Location`, `On hand (current)` et ne remplit que `On hand (new)`.

## Réglages dans la page

- **Fournisseur** : choisir un fournisseur déjà enregistré, ou « Nouveau fournisseur ».
- **Colonnes** : l'outil devine la colonne des références et celle des quantités d'après leur nom
  (référence, code, SKU… / quantité, stock, qté…). On corrige si besoin, puis **Enregistrer ces réglages** :
  la prochaine fois, il suffit de choisir le fournisseur. (Fichier `reglages_fournisseurs.json`.)
- **Onglet** : si le fichier Excel a plusieurs onglets, celui qui ressemble à un tableau de stock est proposé en premier.
- **Emplacement** : si la boutique a plusieurs emplacements, on choisit celui que ce fournisseur alimente ;
  les autres emplacements ne sont pas touchés.
- **Historique** : chaque CSV téléchargé est copié, avec son rapport, dans `historique/date_fournisseur/`.

Les lignes de titre au-dessus du tableau du fournisseur (ex. « Stock au 07/12 ») et les lignes vides sont ignorées.

## Ce que fait le traitement

Pour chaque référence (SKU) de la boutique :

| Cas | Résultat |
|---|---|
| quantité fournisseur différente | ajoutée au CSV, ex. `PED-102 | 12 → 4` |
| `0` écrit dans le fichier fournisseur | ajoutée au CSV (`7 → 0`) |
| même quantité | rien à faire |
| référence absente du fichier fournisseur | signalée, **stock laissé tel quel** (jamais mis à 0) |
| référence en double, quantité invalide (texte, décimale, négative) | **exclue**, avec la raison |
| référence fournisseur inconnue de la boutique | signalée, ignorée |
| passage à 0, ou retour depuis 0 | marqué **Rupture** / **Retour en stock** ; l'option « Seulement les ruptures et les retours en stock » décoche le reste |
| variation très forte (stock ÷5 ou ×5, et au moins 10 unités d'écart) | proposée avec une **alerte ⚠️** |

Les références sont comparées sans tenir compte des majuscules ni des espaces (`ped-102 ` = `PED-102`).
Les quantités au format français sont acceptées (`4,0`, `1 200`). Le commerçant peut **décocher** un changement
pour le retirer du CSV, et **exporter un rapport Excel** de tout le traitement.

Le CSV final garde exactement les colonnes de l'export Shopify, avec seulement les lignes à modifier.
`On hand (current)` est conservé : Shopify s'en sert pour refuser une ligne si le stock a changé depuis l'export.

Les références restent du texte de bout en bout (`00451` ne devient pas `451`). Attention : si le fournisseur
tape `00451` dans une cellule Excel au format « Nombre », Excel a déjà supprimé les zéros dans le fichier.

## Tester avec une vraie boutique Shopify

1. Créer une boutique de test (« dev store », gratuite) : compte gratuit sur dev.shopify.com/dashboard, puis créer un dev store depuis le Dev Dashboard.
2. Créer 3 ou 4 produits avec un **SKU** chacun, **« Suivre la quantité » activé**, et un stock de départ.
3. Produits › Inventaire › **Exporter** : un emplacement, **All states**, tous les produits, format **CSV**.
4. Écrire un petit Excel fournisseur (`Référence`, `Quantité`) avec quelques-uns de ces SKU et d'autres quantités.
5. Lancer l'outil, ajouter les deux fichiers, télécharger le CSV.
6. Produits › Inventaire › **Importer** ce CSV, vérifier le résumé, lancer l'import.
7. Contrôler dans Shopify que seuls les stocks prévus ont changé, et que les autres sont intacts.

## Limites volontaires de la version 1

Un emplacement par traitement, uniquement les quantités. Pas de connexion à Shopify, pas de mise à jour
automatique, pas de prix, pas de comptes.

Format vérifié sur la doc Shopify « Exporting and importing inventory with a CSV file » et sur un vrai export « Exporter le stock › Tous les états › Fichier CSV simple » (décembre 2026). Import testé sur une vraie boutique : les 3 stocks prévus ont changé, rien d’autre.
