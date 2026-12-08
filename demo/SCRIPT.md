# Démo en boutique (2 minutes)

Matériel : un ordinateur avec l'outil lancé (`streamlit run app.py`), ou à défaut la vidéo `demo_stock.mp4` sur le téléphone.
Fichiers : `fournisseur_maison_nordique.xlsx` (fournisseur fictif) et `export_shopify_boutique_demo.csv` (boutique fictive).
Les refaire : `python demo/creer_demo.py`.

## Avant d'entrer

- Vérifier sur `nom-du-site.com/products.json?limit=1` que la boutique est sur Shopify (une page de texte = oui).
- Repérer une marque de fournisseur dans la boutique : elle servira d'exemple dans la conversation.

## 1. La question (15 s)

> « Bonjour, vous avez aussi la boutique en ligne ? Quand votre fournisseur vous envoie son fichier de stock,
> vous mettez le site à jour comment ? »

On écoute. La réponse habituelle : « à la main, produit par produit » ou « je ne le fais pas, on vend parfois des articles en rupture ».
Si le site est rarement à jour, c'est le bon client.

## 2. Montrer (1 min), avec les fichiers de démo

1. **Le fichier du fournisseur** : « Voilà un fichier comme celui de votre fournisseur : deux onglets, une ligne de titre,
   des colonnes à lui. Je le dépose tel quel. »
2. **L'export Shopify** : « Ça, c'est l'export du stock de votre boutique : un bouton dans Shopify, une minute. »
3. **Le résultat** : « 9 produits à mettre à jour, 3 déjà bons. Ici une rupture, ici un retour en stock. »
4. **La sécurité** : « 120 → 12 : c'est peut-être une faute du fournisseur, l'outil le signale, je décoche si je veux.
   "Sur commande", un code en double : mis de côté avec la raison. Et un produit que le fournisseur n'a pas listé
   ne passe jamais à 0. »
5. **Le fichier** : « Je télécharge, je l'importe dans Shopify, c'est fini. »

## 3. La proposition (30 s)

> « C'est 9 € par mois, et vous l'essayez gratuitement 14 jours avec vos fichiers à vous.
> Si vous voulez, je fais la première mise à jour avec vous. Ensuite c'est 2 minutes à chaque fichier du fournisseur. »

- Rien n'est installé sur la boutique, aucun accès à leur compte n'est demandé.
- Si besoin d'aide dans Shopify : une invitation « collaborateur » avec seulement les droits Produits et Stock. **Jamais leur mot de passe.**
- Laisser son contact, et demander : « Vous pouvez m'envoyer un fichier de votre fournisseur ? Je vous montre le résultat avec vos vrais produits. »

## Questions fréquentes

| Question | Réponse |
|---|---|
| « Je peux importer directement le fichier du fournisseur dans Shopify ? » | Non : Shopify n'accepte que son propre format (référence de la variante, emplacement…). L'outil fait la traduction. |
| « Pourquoi l'export de ma boutique ? » | Pour savoir quels produits sont les vôtres, sous quel nom Shopify les connaît, et le stock actuel (alertes, sécurité). |
| « Et si le stock a bougé entre-temps ? » | Shopify refuse les lignes concernées au lieu d'écraser : on refait l'export. |
| « J'ai plusieurs fournisseurs ? » | Chacun a ses réglages enregistrés ; on choisit le fournisseur dans la liste. |
| « Ça coûte combien ? » | 9 €/mois sans engagement, 14 jours d'essai gratuit. Mise en place avec vous en option : 49 €. |
