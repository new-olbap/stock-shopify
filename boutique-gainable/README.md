# Boutique de gainables sur Shopify

Ce dossier contient ce qu'il faut pour monter la boutique du client sur Shopify :

| Fichier | À quoi il sert |
|---|---|
| `produits.csv` | Les produits à importer : 7 gainables et 3 accessoires. **Modèles et prix d'exemple.** |
| `selecteur.liquid` | Le bloc « Quel gainable pour mon logement ? », à coller dans une page. |
| `tutoriels.html` | Le texte de la page « Tutoriels de pose ». |

Shopify s'occupe du reste : panier, paiement, factures, e-mails de commande, pages légales.

> ⚠️ Le sélecteur a été testé dans un navigateur avec une fausse boutique, pas sur une vraie boutique Shopify.
> Suivre les étapes ci-dessous sur une boutique à l'essai, mot de passe activé, avant d'ouvrir au public.

---

## Étape 1 — Créer la boutique (30 min)

1. Sur **shopify.com**, créer la boutique avec l'adresse e-mail **du client** (c'est lui le propriétaire et lui qui paie l'abonnement).
2. **Paramètres › Taxes et droits de douane** : cocher « Tous les prix incluent les taxes » (les prix du fichier sont TTC).
3. **Paramètres › Paiements** : activer Shopify Payments (il faut le SIRET et le RIB du client).
4. **Paramètres › Expédition et livraison** : un tarif pour la livraison par transporteur (un gainable part sur palette), et 0 € pour le forfait mise en service (il est déjà marqué « sans expédition »).
5. **Paramètres › Politiques** : CGV, retours, mentions légales. Shopify propose des modèles à adapter.

- [ ] Boutique créée, mot de passe laissé activé (Boutique en ligne › Préférences)

## Étape 2 — Importer les produits (10 min)

1. **Produits › Importer**, choisir `produits.csv`, vérifier l'aperçu, importer.
2. Résultat : 10 produits, et une collection **Gainables** créée toute seule avec les 7 appareils.
3. Remplacer ensuite les exemples par le vrai catalogue (photos, prix, descriptions), directement dans Shopify.

**Ce que le sélecteur lit sur chaque gainable** — à respecter pour tout nouveau produit :

| Tag | Exemple | Signification |
|---|---|---|
| `gainable` | `gainable` | Ce produit peut être conseillé |
| `froid-…` | `froid-7100` | Puissance en froid, en **watts** (7,1 kW = 7100) |
| `hauteur-…` | `hauteur-245` | Hauteur de l'unité intérieure, en mm |
| `pieces-…` | `pieces-6` | Nombre de pièces qu'il peut alimenter |

Un gainable sans ces quatre tags reste en vente, mais le sélecteur ne le conseille jamais.

**Les trois accessoires** sont reconnus à leur adresse (la fin de l'URL du produit, modifiable dans la partie « Référencement » en bas de sa fiche) : `kit-gaines`, `zonage`, `mise-en-service`.
On peut changer leur nom et leur prix, pas leur adresse. Si le client ne propose pas le zonage ou le forfait, supprimer le produit : l'option disparaît du sélecteur.

- [ ] Produits importés

## Étape 3 — Ajouter le sélecteur (15 min)

1. **Boutique en ligne › Pages › Ajouter une page** : titre « Quel gainable choisir ? », enregistrer.
2. **Boutique en ligne › Thèmes › Personnaliser**. En haut, ouvrir le menu des modèles › **Pages › Créer un modèle**, le nommer `selecteur`.
3. Dans ce modèle : **Ajouter une section › Liquid personnalisé**. Coller tout le contenu de `selecteur.liquid`. Enregistrer.
4. Revenir à la page créée en 1 : à droite, **Modèle de thème › selecteur**. Enregistrer.
5. Ouvrir la page : le sélecteur doit proposer un modèle et son prix. Cliquer **Ajouter au panier** : le panier doit contenir le gainable, les kits de gaines (un par pièce) et, selon les choix, le zonage et le forfait.

- [ ] Sélecteur visible et panier correct

## Étape 4 — Ajouter les tutoriels (5 min)

1. **Pages › Ajouter une page** : titre « Tutoriels de pose ».
2. Dans l'éditeur, cliquer sur **`<>`** (afficher le HTML), coller le contenu de `tutoriels.html`, enregistrer.
3. Faire relire le texte par le client : c'est une trame générale, à ajuster à ses modèles. Les vidéos s'ajoutent ensuite dans la même page (bouton « Insérer une vidéo », lien YouTube).

- [ ] Tutoriels relus par le client

## Étape 5 — Menu

**Boutique en ligne › Navigation › Menu principal** : ajouter « Quel gainable choisir ? », « Gainables » (la collection) et « Tutoriels de pose ».

## Étape 6 — La mise en service : la règle à tenir

Un gainable contient du fluide frigorigène. La réglementation (décret n° 2015-1790) demande au vendeur de s'assurer qu'un professionnel habilité fera la mise en service avant de remettre l'appareil à un particulier.

- Dans le sélecteur, le client choisit : le forfait, son propre frigoriste, ou son attestation s'il est professionnel. Ce choix apparaît dans la commande, sur la ligne du gainable, à « Mise en service ».
- **Un client peut aussi acheter depuis la fiche produit, sans passer par le sélecteur : sa commande n'aura alors pas cette mention.**
- Règle pour le client, sur **chaque** commande de gainable : ne rien expédier tant qu'il n'y a ni forfait dans la commande, ni Cerfa n° 15498*02 signé, ni attestation de capacité reçue. Sinon, écrire à l'acheteur.

## Avant d'ouvrir

- [ ] Plus aucun produit d'exemple, vrais prix partout
- [ ] Une commande d'essai passée de bout en bout (Paramètres › Paiements › mode test)
- [ ] Le client a relu les tutoriels et les textes légaux
- [ ] Mot de passe de la boutique retiré

## Et le stock ?

Chaque produit a une référence (SKU). Quand le fournisseur envoie son fichier de stock, MajStock (le reste de ce dépôt) met la boutique à jour.

## Changer la règle de calcul

Le calcul est dans `selecteur.liquid`, entre `// --- calcul` et `// --- fin du calcul`. La même règle existe dans la démo du site
(`web/src/lib/gainable.ts`) ; un test vérifie que les deux donnent le même conseil (`cd web && npm test`) : modifier les deux.
C'est une règle de pouce (volume × isolation × climat), pas une étude thermique.
