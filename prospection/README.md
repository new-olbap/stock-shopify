# Contacter beaucoup de boutiques

À 9 €/mois, il faut du volume : des centaines de boutiques contactées, pas des dizaines.
Le principe : **une liste de sites → l'outil garde les boutiques Shopify, trouve leur e-mail et prépare le message → envoi par lots.**

## 1. Trouver des sites (le plus long)

| Source | Volume | Coût |
|---|---|---|
| **Google Maps** : « concept store », « boutique déco », « épicerie fine », « caviste », « boutique vêtements » + une ville. Copier le site de chaque fiche. | ~100 sites par heure | gratuit |
| **Instagram** : le lien en bio des boutiques (hashtags #conceptstore, #boutiquedeco, #madeinfrance…) | moyen | gratuit |
| **Annuaires de boutiques Shopify** (Store Leads, BuiltWith) : filtre « Shopify + France », des milliers de sites d'un coup | énorme | payant, voir leur site |
| **Me demander** : je peux chercher des boutiques par secteur et par ville et te faire la liste | moyen | crédits de recherche |

Toutes les villes de France marchent, pas seulement Bordeaux : l'outil ne demande pas de se déplacer.

**Le raccourci** : les **fournisseurs et grossistes**. Un fournisseur envoie son fichier de stock à des dizaines de boutiques.
Le convaincre de recommander l'outil à ses revendeurs vaut des dizaines de messages.

## 2. Lancer l'outil

Sur ton ordinateur (Python suffit, rien à installer) :

1. Mettre les sites dans `sites.txt`, un par ligne (`beluga-boutique.com`, `https://…`, peu importe).
2. Ouvrir `prospecter.py` et remplir `LIEN` (l'adresse du site) et `SIGNATURE` en haut du fichier.
3. Lancer :

```bash
python prospection/prospecter.py sites.txt
```

Résultat : `prospects.csv`, à ouvrir dans Excel ou Google Sheets. Une ligne par site :
Shopify oui/non, nombre de produits, % des produits avec une référence (SKU), e-mails trouvés, objet et message prêts.
Les meilleurs prospects sont en haut : Shopify, avec un e-mail, avec des références.

Les boutiques **sans références** (% SKU bas) sont moins prêtes : il faudra d'abord ajouter les SKU. À garder pour plus tard.

## 3. Envoyer

- **Google Sheets + une extension de publipostage** (Yet Another Mail Merge, GMass…) : chaque ligne devient un e-mail
  personnalisé, envoyé depuis ton adresse. Les versions gratuites sont limitées à quelques dizaines d'e-mails par jour.
- **Monter doucement** : 20 par jour la première semaine, puis 50. Au-delà, ou avec des messages tous identiques,
  les e-mails finissent en spam et l'adresse est bloquée.
- Dès que tu as le nom de domaine, envoie depuis une adresse à ce nom (`bonjour@…`) plutôt que depuis Gmail.
- **Une seule relance**, une semaine après.

## Ce que dit la loi (prospection B2B en France)

- On peut écrire à une entreprise sans son accord **si le message concerne son activité** (c'est le cas).
- Il faut dire **qui on est**, **où on a trouvé l'adresse**, et donner un moyen simple de **refuser** : le message
  le fait (« répondez stop »). Un « stop » se retire de la liste **tout de suite**, et pour toujours.
- Ne jamais acheter de fichiers d'e-mails douteux, ni écrire sur une adresse personnelle trouvée ailleurs que sur le site de la boutique.

## Les chiffres à suivre

Tenir dans le tableau : envoyé le, réponse, intéressé, essai, client.
Ordre de grandeur d'une prospection à froid : quelques % de réponses. Pour 100 clients, il faut donc compter
**plusieurs milliers d'e-mails**. D'où l'intérêt des fournisseurs, et, plus tard, de l'App Store de Shopify,
où ce sont les commerçants qui viennent chercher l'outil.
