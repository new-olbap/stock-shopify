# Contacter des boutiques sans passer par l'email

Les commerçants ouvrent peu leurs emails de prospection. Ils répondent bien plus souvent en boutique, au téléphone et en DM Instagram.
Ordre conseillé : **visite** (si la boutique est proche) › **appel** › **DM Instagram** › formulaire ou email en dernier.

L'arme principale, c'est la **démo personnalisée** : leur montrer leurs propres produits dans l'outil, pas un exemple inventé.

## Tout faire en DM Instagram

**Avant le premier DM (une seule fois)**

- Passez en compte professionnel (Paramètres › Type de compte et outils), avec une vraie photo de vous et votre prénom.
- Bio : « J'aide les boutiques Shopify à mettre leur stock à jour depuis les fichiers fournisseurs · Bordeaux », avec le lien du site.
- Publiez 3 posts avant d'écrire : la vidéo `demo_stock.mp4` en Reel, un post « qui je suis et pourquoi cet outil », et une capture de l'outil.
  Un compte vide ressemble à du spam.

**Pour chaque boutique (sur 2 jours)**

1. **La veille** : abonnez-vous, aimez 2 ou 3 posts récents, répondez à une story si elle en a une (un vrai compliment, pas de pub).
   Votre message arrivera moins dans les « Demandes » et votre nom leur dira déjà quelque chose.
2. **Le jour J** : envoyez d'abord l'image (la démo avec leurs produits) ou la vidéo, puis le message (section 4).
   **Pas de lien dans le premier message** : Instagram les filtre, et ça fait publicité.
3. **3 ou 4 jours après** : une seule relance, en message vocal de 20 secondes.
4. S'ils répondent oui : proposez 15 min en visio ou au téléphone avec leur vrai fichier, puis envoyez le lien du site.

**Rythme**

- Première semaine : 10 DM par jour au maximum. Ensuite, 20 au maximum. Au-delà, Instagram peut bloquer l'envoi.
- Envoyez du mardi au jeudi, vers 10 h ou après la fermeture (19 h–21 h) : c'est là que les commerçants regardent leur téléphone.
- Les boutiques ne répondent souvent qu'au bout de 2 à 5 jours : regardez aussi le dossier « Demandes » de votre compte.

## 1. Préparer la démo personnalisée (5 min par boutique)

```bash
python demo/demo_perso.py boutique.fr --marque "Nom de la marque"
```

- `--marque` : une marque que la boutique revend (le champ « vendor » de ses produits, visible sur sa fiche produit).
- Si les produits d'une marque sont rangés sous le nom de la boutique, utilisez `--prefixe` avec le début de leurs SKU (ex. `--prefixe PP --nom "Plus-Plus"`).
- Ça crée `demo_perso/export_shopify.csv` et `demo_perso/fournisseur_<marque>.xlsx`, avec des stocks **inventés**.
- Glissez les deux fichiers dans la page `/outil` du site, puis faites une capture d'écran (Windows : `Win + Maj + S`).

La capture montre leurs vrais produits, avec des ruptures et un retour en stock : c'est elle que vous envoyez ou montrez.
Dites toujours que **les chiffres sont fictifs** : vous n'avez pas accès à leur stock.

## 2. En boutique (le plus efficace)

Venez en semaine, en milieu de matinée ou d'après-midi, jamais le samedi ni à l'heure du déjeuner. Si quelqu'un est servi, attendez ou revenez.

> Bonjour ! Je suis [prénom], j'habite à [ville]. J'ai fait un petit outil pour les boutiques sur Shopify, et j'ai vu que vous revendez [marque].
> Quand [marque] vous envoie son fichier de stock, vous le recopiez à la main sur le site ?
>
> *(écouter la réponse)*
>
> Regardez, j'ai pris quelques-uns de vos produits pour vous montrer *(montrer la capture sur le téléphone)* : on dépose le fichier du fournisseur, et l'outil dit ce qui est en rupture, ce qui revient, et prépare le fichier pour Shopify. Les chiffres sont inventés, bien sûr.
>
> Je cherche 5 boutiques pour l'essayer gratuitement et me dire ce qui manque. Ça vous dirait de tester avec votre vrai fichier ?

- Si c'est oui : prenez un numéro ou un Instagram, et proposez un rendez-vous de 20 min pour le faire ensemble.
- Laissez une petite carte ou un papier avec le lien du site et votre numéro.

## 3. Au téléphone

Appelez entre 10 h et 11 h 30 ou entre 14 h 30 et 16 h 30, du mardi au jeudi.

> Bonjour, je suis [prénom], je fais un outil pour les boutiques sur Shopify. Est-ce que je peux vous prendre 30 secondes ?
> J'ai vu que vous revendez [marque] et [marque]. Quand vos fournisseurs vous envoient leur fichier de stock, c'est vous qui mettez à jour le site à la main ?
>
> - **Oui** : « J'ai préparé un exemple avec vos produits, avec des chiffres inventés. Je peux vous l'envoyer par Instagram ou par SMS ? Si ça vous parle, on l'essaie ensemble avec votre vrai fichier, c'est gratuit. »
> - **Non / pas le temps** : « Pas de souci, merci de m'avoir répondu. Bonne journée ! » (rayez-le, ne relancez pas)

Notez tout de suite le résultat dans votre tableau.

## 4. DM Instagram

Envoyez-le depuis un compte avec une photo, un nom réel et une bio claire (ex. « Outil de stock pour boutiques Shopify · Bordeaux »).
Commencez par aimer 2 ou 3 de leurs posts. Envoyez la capture **en premier**, puis le texte :

> Bonjour ! Je suis [prénom], de [ville]. J'adore votre sélection [marque] 🙂
> J'ai fait un petit outil pour les boutiques Shopify : on dépose le fichier de stock du fournisseur, et il met le site à jour (ruptures, retours en stock).
> Je l'ai essayé avec quelques-uns de vos produits (chiffres inventés) : c'est la capture ci-dessus.
> Je cherche quelques boutiques pour le tester gratuitement. Ça vous intéresse ? Si non, répondez juste « non », je ne vous relancerai pas.

**Message vocal** (30 secondes maximum, souvent plus écouté que lu) :

> Bonjour, c'est [prénom], de [ville]. Je vous ai envoyé une capture avec vos produits [marque]. En gros, l'outil lit le fichier de stock du fournisseur et prépare la mise à jour de votre site Shopify en deux minutes. Si ça vous dit, je vous le montre en vrai, c'est gratuit. Bonne journée !

Pas plus de 15 à 20 DM par jour, sinon Instagram peut bloquer le compte.

## 5. Formulaire de contact ou email (en dernier)

Objet court et concret : « Vos produits [marque] » ou « Fichier de stock [marque] ».
Reprenez le texte du DM, mettez la capture en pièce jointe, et ajoutez :

> J'ai trouvé votre adresse sur votre site. Si vous ne voulez plus de messages de ma part, répondez simplement « stop ».

## 6. Relancer

- Une seule relance, 3 à 4 jours après, sur un **autre canal** si possible (pas de réponse au DM : appel ; pas de réponse à l'appel : DM).
- Texte : « Je me permets de revenir vers vous pour la capture avec vos produits [marque]. Je fais les essais gratuits cette semaine, ça vous dit ? »
- Pas de réponse après la relance : on passe à la suivante. Un « non » : on ne recontacte jamais.

## 7. Objections fréquentes

| Ils disent | Vous répondez |
|---|---|
| « On n'a pas le temps. » | « Justement, ça prend 2 minutes au lieu de recopier le fichier. On peut le faire ensemble 20 minutes, je m'occupe de tout. » |
| « Mon fournisseur ne m'envoie pas de fichier. » | « Et sur son espace pro, il y a un export de stock ? » Sinon, la boutique n'est pas une cible : remerciez et passez. |
| « Je n'ai pas de références (SKU) sur mes produits. » | « Je peux les ajouter pour vous, c'est la mise en place à 49 €, une seule fois. » |
| « Vous allez voir mes données ? » | « Non : les fichiers restent sur votre ordinateur, rien n'est envoyé. Et je ne vous demande jamais votre mot de passe Shopify. » |
| « Ça coûte combien ? » | « 9 € par mois, sans engagement, et 14 jours d'essai gratuit. Pour les premières boutiques qui testent, c'est gratuit. » |
| « Il y a déjà des applis pour ça. » | « Oui, mais il faut souvent les configurer en anglais. Ici, on dépose le fichier tel qu'il arrive, et je vous aide en français. » |

## 8. Suivi

Gardez un tableau avec : boutique, canal, date, réponse, relance, prochaine action. Objectifs pour une semaine :

- 10 boutiques par jour (visites, appels et DM confondus) ;
- 5 « oui pour essayer » au bout de 2 semaines : l'idée vaut le coup, on continue.

Ne mettez pas ce tableau dans le dépôt GitHub : il est public. Les fichiers `prospects*` et `demo_perso/` sont déjà ignorés par git.
