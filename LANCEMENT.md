# Lancer le produit, étape par étape

Cocher au fur et à mesure. Les temps sont indicatifs.
But des 2 premières semaines : **savoir si des boutiques ont vraiment le problème**, pas encore vendre.

---

## Étape 1 — Mettre le site en ligne (15 min, gratuit)

1. Aller sur **vercel.com** › **Sign Up**.
2. Choisir **Hobby** (gratuit), puis **Continue with GitHub** et accepter.
3. Sur le tableau de bord : **Add New…** › **Project**.
4. Dans « Import Git Repository », trouver **stock-shopify** › **Import**.
   - S'il n'apparaît pas : cliquer **Adjust GitHub App Permissions** (ou « Configure GitHub App »), cocher le dépôt `stock-shopify`, enregistrer, revenir.
5. Écran « Configure Project » :
   - **Framework Preset** : Next.js (rempli tout seul).
   - **Root Directory** : cliquer **Edit**, choisir le dossier **`web`**, **Continue**. ⚠️ C'est l'étape importante.
   - Ne rien toucher d'autre.
6. **Deploy**. Attendre 1 à 2 minutes : des confettis, puis **Continue to Dashboard**.
7. L'adresse du site est affichée (du type `stock-shopify-xxxx.vercel.app`).
   - Pour une adresse plus jolie : **Settings** › **Domains** › modifier le `….vercel.app` (ex. `reassort.vercel.app` s'il est libre).
8. Vérifier sur le **téléphone** : ouvrir l'adresse, **Essayer avec des fichiers de démo**, télécharger le fichier.

Ensuite, chaque PR validée sur GitHub met le site à jour toute seule.

> ⚠️ L'offre gratuite de Vercel (Hobby) est réservée à un usage **non commercial**. Pour les tests et les retours, c'est bon.
> Au premier client payant : passer à un hébergeur gratuit qui autorise l'usage commercial (le site est 100 % statique,
> Cloudflare Pages convient) ou payer Vercel Pro. Je m'en occupe le moment venu.

- [ ] Site en ligne, adresse notée : ______________________

---

## Étape 2 — Préparer l'outil de prospection sur ton PC (20 min, une seule fois)

**Installer Python** (si `python` ne marche pas déjà) :
1. Aller sur **python.org** › **Downloads** › bouton jaune « Download Python ».
2. Lancer l'installateur. ⚠️ **Cocher « Add python.exe to PATH »** en bas de la première fenêtre, puis **Install Now**.

**Récupérer les fichiers** :
1. Sur github.com/new-olbap/stock-shopify : bouton vert **Code** › **Download ZIP**.
2. Clic droit sur le ZIP › **Extraire tout**. Ouvrir le dossier, puis le dossier **`prospection`**.

**Régler le message** :
1. Clic droit sur `prospecter.py` › **Ouvrir avec** › **Bloc-notes**.
2. En haut, remplacer :
   - `LIEN` : déjà rempli avec l'adresse du site (`https://stockshopify-phi.vercel.app`), à changer si tu prends un nom de domaine ;
   - `SIGNATURE = 'Votre prénom, Bordeaux'` par ton prénom (et ton numéro si tu veux).
3. Enregistrer (Ctrl + S).

**Tester sur 3 sites** :
1. Dans le dossier `prospection`, clic droit › **Nouveau** › **Document texte**, le nommer **`sites.txt`**.
2. L'ouvrir et coller, un par ligne :
   ```
   beluga-boutique.com
   coutume.store
   mixtape-shop.com
   ```
3. Cliquer dans la **barre d'adresse** de l'explorateur (en haut), taper `cmd`, **Entrée** : une fenêtre noire s'ouvre dans le bon dossier.
4. Taper (si `python` n'est pas reconnu, remplacer par `py`) :
   ```bash
   python prospecter.py sites.txt
   ```
5. Il affiche « 3 sites, … sur Shopify, … avec un e-mail ». Ouvrir **`prospects.csv`** avec Excel.

- [ ] L'outil marche sur les 3 sites de test

---

## Étape 3 — Faire la première liste de 50 boutiques (1 h)

**Où chercher** : Google Maps (ordinateur), une recherche par ligne :

| Secteur (ils reçoivent des fichiers de fournisseurs) | Exemple de recherche |
|---|---|
| Concept stores, déco, cadeaux | `concept store Toulouse` |
| Épiceries fines, cavistes | `épicerie fine Nantes` |
| Vêtements, chaussures | `boutique vêtements femme Lyon` |
| Jouets, puériculture | `magasin de jouets Lille` |
| Cosmétiques naturels, bien-être | `boutique cosmétiques bio Montpellier` |
| Vélos, sport, outdoor | `magasin vélo Rennes` |

**Méthode** :
1. Cliquer sur chaque boutique de la liste, puis sur le bouton **Site Web**.
2. Copier seulement le nom du site (ex. `maboutique.fr`) dans `sites.txt`.
3. Sauter : les chaînes (Nature & Découvertes…), les boutiques sans site, les sites Facebook/Instagram.
4. Viser 50 sites, puis lancer l'outil comme à l'étape 2.

En général une partie seulement sera sur Shopify : c'est normal, l'outil fait le tri.
Pour aller plus vite, **je peux te faire cette liste** par secteur et par ville.

- [ ] 50 sites dans `sites.txt`, `prospects.csv` généré

---

## Étape 4 — Envoyer les e-mails (30 min par jour)

**Semaine 1 : à la main, 20 par jour.** C'est le plus sûr, et ça permet d'ajuster le message.
1. Ouvrir `prospects.csv`. Garder les lignes avec `shopify = oui` et un e-mail, en commençant par le haut.
2. Dans Gmail : **Nouveau message**, copier l'e-mail, l'**objet** et le **message** de la ligne.
3. Ajouter **une phrase personnelle** au début (« J'ai vu vos tasses en grès… ») : ça change tout au taux de réponse.
4. Envoyer, puis noter la date dans une colonne `envoyé le`.

**Après, si le message marche : envoi automatique** (50 par jour) :
1. Google Sheets › **Fichier** › **Importer** › **Importer** › choisir `prospects.csv` ›
   type de séparateur : **Personnalisé**, taper **`;`** › **Importer les données**.
2. Ajouter une colonne nommée **`Email Address`** avec la première adresse : en face de la ligne 2, `=INDEX(SPLIT(F2;" ");1)`
   (F = la colonne `emails`), puis tirer vers le bas.
3. **Extensions** › **Modules complémentaires** › **Télécharger des modules complémentaires** › chercher **Yet Another Mail Merge** › Installer.
4. Dans Gmail, créer un **brouillon** : objet `{{objet}}`, texte `{{message}}`.
5. Dans Sheets : **Extensions** › **Yet Another Mail Merge** › **Start Mail Merge**, choisir le brouillon,
   **d'abord « Send test email »** pour se l'envoyer à soi, vérifier, puis envoyer.
   La version gratuite est limitée à quelques dizaines d'e-mails par jour.

**Les règles** :
- Une seule relance, une semaine après (« Je me permets de relancer une fois… »).
- Quelqu'un répond « stop » : le retirer de la liste **le jour même**, pour toujours.
- Pas plus de 50 par jour depuis Gmail, sinon tes messages partent en spam.

- [ ] 100 e-mails envoyés (semaines 1 et 2)

---

## Étape 5 — LinkedIn (20 min par jour)

**Préparer le profil (une fois)** :
1. Une photo nette de toi, souriant.
2. Titre : « J'aide les boutiques Shopify à mettre leur stock à jour en 2 minutes | Bordeaux ».
3. Dans « Infos » : 3 lignes sur le problème et l'outil, avec le lien du site.

**Publier le post** (texte dans `demo/LINKEDIN.md`) :
1. **Commencer un post** › icône **Vidéo** › choisir `demo_stock.mp4` (la vidéo s'importe directement, pas en lien).
2. Coller le texte, mettre le lien du site en **premier commentaire** (LinkedIn montre moins les posts avec un lien).
3. Publier un mardi, mercredi ou jeudi matin. Répondre à **tous** les commentaires dans la journée.

**Contacter** :
1. Recherche `freelance Shopify` › filtre **Personnes** › **Lieux : France**.
2. **Se connecter** sans note. 15 à 20 invitations par jour, pas plus.
3. Quand c'est accepté : le message 1 de `demo/LINKEDIN.md`, avec le prénom et un détail de son profil.

- [ ] Post publié
- [ ] 50 freelances contactés

---

## Étape 6 — En parallèle

- **Micro-entreprise** (avant le premier paiement) : formalites.entreprises.gouv.fr › Créer mon entreprise ›
  entrepreneur individuel, micro-entreprise. Gratuit. Activité : « édition de logiciels » / prestations informatiques.
- **2 ou 3 fournisseurs** : regarder les marques vendues dans les boutiques contactées, trouver le contact « revendeurs »
  ou « commercial » sur leur site, et leur proposer l'outil pour leurs revendeurs.
- **Une boutique près de chez toi** : la démo en vrai (`demo/SCRIPT.md`).

---

## Étape 7 — Le bilan, dans 2 semaines

Compter dans le tableau : réponses, « oui j'ai ce problème », essais demandés.

| Résultat | Décision |
|---|---|
| **5 « oui » ou plus**, ou 2 boutiques qui veulent l'utiliser | On continue : nom de domaine (étape 8), puis je code comptes + paiement + mentions légales |
| Des réponses, mais « pas concerné » | On écoute pourquoi, on change de secteur ou de message, encore 2 semaines |
| Presque aucune réponse | Le message ou la cible ne va pas : on revoit ensemble avant d'en envoyer plus |

---

## Étape 8 — Le nom de domaine (quand ça marche un peu, ~10 €/an)

1. **Choisir le nom** : court, facile à dire au téléphone, sans tiret. Vérifier qu'il est libre :
   - le domaine (étape 2 ci-dessous) ;
   - la marque sur **data.inpi.fr** (chercher le nom, classe 42 = logiciels) ;
   - le compte Instagram/TikTok du même nom.
2. **Acheter** chez **OVHcloud** (français, en français) : ovhcloud.com › Noms de domaine › taper le nom ›
   prendre le **.fr** (environ 7 à 10 €/an) et, si possible, le **.com**. Refuser les options payantes proposées.
3. **Le relier au site** :
   1. Dans Vercel : ton projet › **Settings** › **Domains** › **Add** › taper le domaine › **Add**.
   2. Vercel affiche les enregistrements DNS à créer (une ligne **A** et une ligne **CNAME** pour `www`). Garder la page ouverte.
   3. Dans OVH : **Web Cloud** › **Noms de domaine** › ton domaine › onglet **Zone DNS** › **Ajouter une entrée** :
      recopier exactement la ligne A, puis la ligne CNAME. Supprimer les anciennes lignes A ou CNAME du même nom si OVH en a mis.
   4. Attendre (de quelques minutes à quelques heures) : Vercel affiche « Valid Configuration ».
4. **Une adresse e-mail pro** (`bonjour@tondomaine.fr`) : l'offre e-mail incluse chez OVH avec le domaine si elle est proposée,
   sinon Zoho Mail (offre gratuite) ou Google Workspace (payant, quelques €/mois).
   Ensuite, me demander de mettre cette adresse et le nouveau lien sur le site et dans les messages.

---

## Comment le faire connaître

Classé du plus rentable au moins rentable **au début** :

1. **Les e-mails et LinkedIn** (étapes 4 et 5). C'est toi qui vas chercher les clients : lent mais sûr.
2. **Les partenaires** : chacun amène plusieurs boutiques.
   - **Freelances Shopify** : 30 % de commission tant que le client paie. Ils l'installent chez leurs clients.
   - **Fournisseurs et grossistes** : « proposez l'outil à vos revendeurs, vos fichiers seront enfin utilisés ».
3. **Le bouche-à-oreille** : chaque client qui en amène un autre gagne 1 mois offert. À dire dans le mail de bienvenue.
4. **Des vidéos courtes** (TikTok, Reels, Shorts) sur un **compte à part** de tes edits : « Votre fournisseur vous envoie
   un Excel ? Voilà comment mettre Shopify à jour en 2 minutes. » Écran du site filmé + ta voix. Peu de contenu en français
   sur ce sujet : un bon tuto peut tourner longtemps.
5. **Google** : des pages qui répondent aux recherches des commerçants (« importer le stock d'un fournisseur dans Shopify »,
   « mettre à jour le stock Shopify avec un fichier Excel »). Je peux les écrire et les ajouter au site. Effet lent (plusieurs mois)
   mais gratuit et durable. Inscrire le site sur Google Search Console (comme pour FLO).
6. **Les groupes d'e-commerçants** (Facebook « Shopify France », groupes e-commerce, Discord) : **aider d'abord**,
   répondre aux questions sur le stock, et parler de l'outil seulement quand c'est la réponse. Jamais de pub directe.
7. **Plus tard, l'App Store de Shopify** : les commerçants y cherchent eux-mêmes ce genre d'outil. C'est le plus gros canal,
   mais il faut transformer le site en appli Shopify. À faire quand on aura des clients qui paient.

---

## Le planning

| Quand | Quoi | Temps |
|---|---|---|
| Jour 1 | Étapes 1 et 2 (site en ligne, outil prêt) | 1 h |
| Jour 2 | Étape 3 (50 sites), profil LinkedIn, post | 2 h |
| Jours 3 à 14 | 20 e-mails + 15 invitations LinkedIn par jour, réponses | 45 min/jour |
| Jour 14 | Étape 7 (bilan) | 30 min |
| Si ça marche | Étape 8 (domaine), micro-entreprise ; je code comptes + paiement | — |
