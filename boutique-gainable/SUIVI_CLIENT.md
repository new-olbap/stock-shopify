# Boutique de gainables : la suite, étape par étape

Tout ce qu'il faut pour mener le projet avec le client : quoi faire, dans quel ordre, et les e-mails à lui envoyer.
Dans les e-mails, remplacer ce qui est entre [crochets]. Ils sont au vouvoiement : passer au « tu » si c'est l'usage avec lui.

| # | Étape | Qui | Durée | Bloquée tant que |
|---|---|---|---|---|
| 1 | Montrer la démo, poser les questions | moi → client | 15 min | la démo n'est pas en ligne |
| 2 | Faire valider le calcul et les tutoriels | client | sa réponse | il n'a pas vu la démo |
| 3 | Ouvrir la boutique Shopify | client, puis moi | 1 h | il n'a pas dit oui à Shopify |
| 4 | Mettre le vrai catalogue | moi | 1 à 2 h | il n'a pas renvoyé le tableau |
| 5 | Lui faire tester la boutique | client | sa réponse | l'étape 4 n'est pas finie |
| 6 | Ouvrir au public | moi + client | 15 min | il reste un point de la liste |

---

## Étape 1 — Montrer la démo et poser les questions

**À faire**

1. Fusionner la PR sur GitHub : la démo se met en ligne toute seule, à l'adresse https://stockshopify-phi.vercel.app/gainable
2. L'ouvrir sur le téléphone et vérifier trois choses : le sélecteur propose un modèle, « Voir la fiche et commander » ouvre la fiche, la page « Tutoriels de pose » s'affiche.
3. Envoyer l'e-mail 1, avec `catalogue_a_remplir.csv` en pièce jointe (il s'ouvre dans Excel).

**E-mail 1**

> **Objet : Votre boutique en ligne de gainables : une première version à regarder**
>
> Bonjour [Prénom],
>
> J'ai préparé une première version de la boutique pour que vous puissiez juger sur pièce :
> https://stockshopify-phi.vercel.app/gainable
>
> Vous y trouverez :
> - un questionnaire qui indique à votre client le gainable adapté à son logement, et pourquoi ;
> - le catalogue et une fiche par modèle ;
> - six tutoriels de pose, dans l'ordre du chantier.
>
> Les modèles et les prix affichés sont des exemples : je les ai inventés pour que la démonstration fonctionne.
>
> Un point important avant d'aller plus loin. Un gainable contient un fluide frigorigène, et la réglementation réserve le raccordement du circuit et la mise en service à un professionnel habilité. Votre client peut donc tout poser lui-même (appareil, gaines, bouches, évacuation, unité extérieure), mais pas démarrer l'installation seul. La boutique est construite autour de cette règle : à la commande, il choisit soit un forfait de mise en service, soit son propre frigoriste.
>
> Pour passer à la vraie boutique, j'ai besoin de vos réponses à cinq questions :
>
> 1. **Votre catalogue.** Pouvez-vous remplir le tableau joint, une ligne par modèle ? Les lignes déjà remplies sont des exemples : remplacez-les par vos modèles.
> 2. **Les options.** Vendez-vous les gaines et les bouches avec l'appareil ? Le réglage pièce par pièce (zonage) ? À quels prix ?
> 3. **La mise en service.** Avez-vous un frigoriste partenaire pour proposer un forfait, et à quel prix ? Sinon, vos clients devront trouver le leur.
> 4. **La livraison.** Par quel transporteur, dans quelles zones, à quel tarif ?
> 5. **Le paiement.** Je vous recommande Shopify pour le panier, le paiement par carte et les factures. C'est un abonnement à votre nom : 36 € par mois (27 € si vous payez à l'année), plus 1,5 % + 0,25 € sur chaque paiement par carte, soit environ 45 € sur une commande de 3 000 €. Il faut votre SIRET et un RIB. Êtes-vous d'accord ?
>
> Dites-moi aussi ce qui vous plaît et ce qui vous gêne dans la démonstration.
>
> Bien à vous,
> [Votre prénom]

Tarifs Shopify relevés sur shopify.com/fr/tarifs le 20/12/2026 (forfait Basic) : les revérifier avant d'envoyer.

**Attendre** : son avis, le tableau rempli, ses réponses aux questions 2 à 5.

---

## Étape 2 — Faire valider le calcul et les tutoriels

C'est sa boutique qui conseille ses clients : il doit être d'accord avec la règle, et avec les consignes de pose.

**À faire** : envoyer l'e-mail 2 avec `tutoriels.html` en pièce jointe (il s'ouvre dans un navigateur), ou le lien de la page des tutoriels.

**E-mail 2**

> **Objet : Deux points à valider : le calcul de puissance et les tutoriels**
>
> Bonjour [Prénom],
>
> Avant de construire la boutique, j'ai besoin de votre accord de professionnel sur deux choses.
>
> **1. La règle qui choisit le gainable**
>
> - Volume à traiter = surface × hauteur sous plafond.
> - Besoin = volume × 30 W par m³ si l'isolation est bonne, 40 si elle est moyenne, 50 si elle est faible.
> - Majorations : + 15 % dans le Sud ; si le gainable sert de chauffage principal, + 10 % en climat tempéré et + 30 % en montagne.
> - Le site conseille le plus petit modèle dont la puissance en froid couvre ce besoin, qui tient dans la hauteur disponible (hauteur de l'unité + 2 cm) et qui alimente le nombre de pièces demandé.
> - Sans combles ni faux plafond, ou au-delà du plus gros modèle, il ne conseille rien et invite à vous contacter.
>
> Exemple : 100 m², 2,50 m sous plafond, isolation moyenne, climat tempéré → 10 kW.
>
> Ces chiffres vous paraissent-ils justes ? Lesquels changeriez-vous ?
>
> **2. Les tutoriels de pose**
>
> Ils sont en pièce jointe. C'est une trame générale que j'ai rédigée : merci de la relire comme si un client allait la suivre à la lettre, et de me signaler tout ce qui est faux, incomplet ou différent sur vos modèles (cotes, fixations, évacuation, distances).
>
> Si vous avez des photos ou des vidéos de pose, je les ajoute.
>
> Bien à vous,
> [Votre prénom]

**Ensuite** : me transmettre ses corrections, je modifie le calcul et les textes.

---

## Étape 3 — Ouvrir la boutique Shopify

La boutique doit être à son nom : c'est lui le propriétaire, lui qui paie, et l'argent des ventes arrive sur son compte.

**À faire**

1. Envoyer l'e-mail 3.
2. Une fois invité, suivre `README.md` (dans ce dossier), étapes 1 à 5 : réglages, import de `produits.csv`, sélecteur, bloc des fiches produits, tutoriels, menu.
3. Laisser le mot de passe de la boutique activé jusqu'à l'étape 6.
4. Si l'import ou le sélecteur affiche une erreur : m'envoyer le message ou une capture, je corrige.

**E-mail 3**

> **Objet : Création de votre boutique : 10 minutes de votre côté**
>
> Bonjour [Prénom],
>
> Merci pour vos réponses. Pour que la boutique soit bien à votre nom, il y a trois choses que vous seul pouvez faire :
>
> 1. **Créer le compte** sur shopify.com, avec votre adresse e-mail. Vous pouvez laisser le nom de la boutique provisoire.
> 2. **M'inviter** : Paramètres › Utilisateurs › Ajouter un membre du personnel, avec mon adresse [votre e-mail]. Je m'occupe ensuite de tout le montage.
> 3. **Activer le paiement** : Paramètres › Paiements › Shopify Payments. Shopify vous demandera votre SIRET, une pièce d'identité et votre RIB.
>
> La boutique reste invisible du public (protégée par un mot de passe) jusqu'à ce que vous me donniez le feu vert.
>
> Bien à vous,
> [Votre prénom]

---

## Étape 4 — Mettre le vrai catalogue

**À faire**, à partir du tableau qu'il a renvoyé :

1. Fabriquer le fichier d'import avec ses prix (enlever `--zonage` ou `--service` s'il ne les propose pas) :

   ```
   python boutique-gainable/catalogue_vers_shopify.py son_tableau.xlsx --kit 120 --zonage 250 --service 390
   ```

   Les lignes illisibles sont affichées avec la raison : les lui faire corriger, relancer.
2. Dans Shopify, supprimer les produits d'exemple s'ils ont été importés pour un essai, puis **Produits › Importer** le nouveau `produits.csv`.
3. Ajouter les photos et compléter les descriptions.
4. Rouvrir la page du sélecteur et faire trois essais dont on connaît la réponse (petit logement, grand logement, faux plafond de 25 cm).

---

## Étape 5 — Lui faire tester la boutique

**À faire**

1. Activer le mode test des paiements : Paramètres › Paiements › Shopify Payments › Gérer › mode test.
2. Passer soi-même deux commandes d'essai, une par le sélecteur et une depuis la fiche d'un gainable, puis ouvrir chaque commande : la ligne du gainable doit porter la mention « Mise en service ».
3. Envoyer l'e-mail 4.

**E-mail 4**

> **Objet : Votre boutique est prête à être testée**
>
> Bonjour [Prénom],
>
> La boutique est montée avec votre catalogue. Elle n'est pas encore ouverte au public :
>
> Adresse : [adresse].myshopify.com
> Mot de passe visiteur : [mot de passe]
>
> Pouvez-vous faire ce parcours, comme un client ?
>
> 1. Page « Quel gainable choisir ? » : répondez pour deux ou trois logements que vous connaissez. Le modèle conseillé est-il celui que vous auriez vendu ?
> 2. Ajoutez au panier et allez jusqu'au paiement. Le paiement est en mode test : utilisez la carte 4242 4242 4242 4242, une date future, trois chiffres au hasard. Rien n'est débité.
> 3. Vérifiez les prix, les photos, les frais de livraison et les textes de chaque fiche.
> 4. Relisez les pages légales (conditions de vente, retours) : elles vous engagent.
>
> Dites-moi tout ce qui doit changer, même les détails.
>
> Bien à vous,
> [Votre prénom]

---

## Étape 6 — Ouvrir au public

**Vérifier avant** (liste complète à la fin de `README.md`)

- [ ] Plus aucun produit ni prix d'exemple
- [ ] Le client a validé le calcul, les tutoriels et les pages légales
- [ ] Une commande d'essai est allée jusqu'au bout
- [ ] Le mode test des paiements est désactivé

**À faire** : retirer le mot de passe (Boutique en ligne › Préférences), puis envoyer l'e-mail 5. La règle qu'il contient est la plus importante du projet : c'est elle qui le met en conformité.

**E-mail 5**

> **Objet : Votre boutique est en ligne — la règle à suivre pour chaque commande**
>
> Bonjour [Prénom],
>
> Votre boutique est ouverte : [adresse]
>
> À chaque commande, vous recevez un e-mail de Shopify et vous la retrouvez dans Commandes.
>
> **Une règle à suivre pour chaque gainable commandé, sans exception.** N'expédiez l'appareil que si l'une de ces trois conditions est remplie :
>
> 1. le forfait de mise en service figure dans la commande ;
> 2. ou le client vous a renvoyé le contrat de mise en service signé avec son frigoriste (Cerfa n° 15498*02) ;
> 3. ou c'est un professionnel et il vous a envoyé son attestation de capacité.
>
> Le choix du client est écrit dans la commande, sur la ligne du gainable, à « Mise en service ». Si la mention est « Non précisée », ou « Forfait » sans forfait dans la commande, écrivez-lui avant d'expédier.
>
> Conservez ces documents, commande par commande : c'est l'article R. 543-84 du code de l'environnement qui vous impose de vérifier ce point à chaque vente, et vous devez pouvoir en justifier. Je vous conseille de faire confirmer cette organisation par votre frigoriste ou votre syndicat professionnel.
>
> Pour ajouter un modèle plus tard : dupliquez un gainable existant, puis changez le nom, le prix, la photo et les étiquettes de puissance, de hauteur et de nombre de pièces.
>
> Je reste disponible si quelque chose ne fonctionne pas comme prévu.
>
> Bien à vous,
> [Votre prénom]

**Ensuite** : supprimer la démo du site (me le demander), elle ne sert plus.
