"""Transforme le tableau de catalogue rempli par le client en fichier d'import de produits Shopify.

    python boutique-gainable/catalogue_vers_shopify.py catalogue.xlsx --kit 120 --zonage 250 --service 390

Écrit `produits.csv` à côté du tableau. Les étiquettes (tags) que lit le sélecteur sont calculées ici : personne ne les tape à la main.
--kit, --zonage, --service : prix TTC des accessoires. Sans l'option, le produit n'est pas créé (et l'option disparaît du sélecteur).
Une ligne illisible est mise de côté avec la raison ; les autres sont gardées.
"""
import argparse
import csv
import html
import re
import sys
import unicodedata
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from traitement import lire_tableau  # noqa: E402  même lecture Excel/CSV que l'outil de stock

# Colonne du tableau -> mots qui la désignent dans son titre (le client peut renommer un peu ses colonnes)
COLONNES = {'nom': ('nom', 'modèle', 'modele'), 'ref': ('référence', 'reference', 'réf', 'sku'), 'prix': ('prix',), 'froid': ('froid',),
            'chaud': ('chaud',), 'hauteur': ('hauteur',), 'pieces': ('pièces', 'pieces'), 'poids': ('poids',),
            'garantie': ('garantie',), 'photo': ('photo', 'image')}
OBLIGATOIRES = ('nom', 'prix', 'froid', 'hauteur', 'pieces')
# Bornes de bon sens : attrapent les watts tapés à la place des kW, les cm à la place des mm…
BORNES = {'prix': (1, 100000, '€'), 'froid': (1, 60, 'kW'), 'chaud': (1, 80, 'kW'), 'hauteur': (100, 600, 'mm'), 'pieces': (1, 20, 'pièces'), 'poids': (1, 500, 'kg')}
ENTETE = ['Title', 'URL handle', 'Description', 'Type', 'Tags', 'Collection', 'Published on online store', 'Status', 'SKU',
          'Option1 name', 'Option1 value', 'Price', 'Requires shipping', 'Weight value (grams)', 'Product image URL']
LOI = ('<p>Cet appareil contient un fluide frigorigène : son raccordement et sa mise en service doivent être faits par un professionnel '
       'habilité (article R. 543-84 du code de l’environnement). Vous choisissez à la commande : notre forfait, ou votre frigoriste.</p>')
ACCESSOIRES = {  # option -> (nom, adresse lue par le sélecteur, description, type, expédié ?)
    'kit': ('Kit de gaines, plénum et bouche (par pièce)', 'kit-gaines', 'Pour chaque pièce à alimenter : gaine isolée, piquage sur le plénum, bouche de soufflage, colliers et adhésif aluminium. Commandez-en un par pièce.', 'Accessoire', 'true'),
    'zonage': ('Zonage (par pièce)', 'zonage', 'Pour régler la température pièce par pièce : un registre motorisé et un thermostat par pièce. Commandez-en un par pièce.', 'Accessoire', 'true'),
    'service': ('Forfait mise en service', 'mise-en-service', 'Un frigoriste habilité vient chez vous raccorder le circuit, faire le tirage au vide et démarrer l’installation, puis vous remet l’attestation de mise en service.', 'Service', 'false'),
}


def nombre(texte):
    """« 7,1 », « 2 190 € », « 245 mm » -> nombre ; vide ou illisible -> None."""
    m = re.match(r'\d+(\.\d+)?', re.sub(r'[\s\u00a0\u202f]', '', texte).replace(',', '.'))
    return float(m.group()) if m else None


def adresse(nom):
    """« Gainable extra-plat 2,5 kW » -> « gainable-extra-plat-2-5-kw » (fin de l'URL du produit)."""
    sans_accent = unicodedata.normalize('NFKD', nom).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', sans_accent.lower()).strip('-')


def fr(n):
    return f'{n:g}'.replace('.', ',')


def convertir(tableau, prix_accessoires=None):
    """-> (lignes du CSV Shopify, lignes mises de côté sous la forme (nom ou n° de ligne, raison))."""
    col = {cle: next((c for mot in mots for c in tableau.columns if mot in c.lower()), None) for cle, mots in COLONNES.items()}
    manquantes = [cle for cle in OBLIGATOIRES if not col[cle]]
    if manquantes:
        raise ValueError(f'Colonne(s) introuvable(s) : {", ".join(manquantes)}. Colonnes présentes : {", ".join(tableau.columns)}.')

    lignes, exclus, vues = [], [], set()
    for i, ligne in tableau.iterrows():
        lu = {cle: ligne[c].strip() if c else '' for cle, c in col.items()}
        qui = lu['nom'] or f'ligne {i + 2}'
        v, raisons = {}, []
        for cle, (mini, maxi, unite) in BORNES.items():
            v[cle] = nombre(lu[cle])
            if v[cle] is None and (cle in OBLIGATOIRES or lu[cle]):
                raisons.append(f'{col[cle]} illisible (« {lu[cle]} »)')
            elif v[cle] is not None and not mini <= v[cle] <= maxi:
                raisons.append(f'{col[cle]} : {fr(v[cle])} est hors de {mini}–{maxi} {unite}')
        if not lu['nom']:
            raisons.append('nom du modèle vide')
        elif adresse(lu['nom']) in vues:
            raisons.append('nom déjà utilisé plus haut')
        if v['pieces'] is not None and v['pieces'] != int(v['pieces']):
            raisons.append(f'{col["pieces"]} : nombre entier attendu')
        if raisons:
            exclus.append((qui, ' ; '.join(raisons)))
            continue
        vues.add(adresse(lu['nom']))

        points = [f'Puissance froid : {fr(v["froid"])} kW']
        if v['chaud']:
            points.append(f'Puissance chaud : {fr(v["chaud"])} kW')
        points += [f'Hauteur de l’unité intérieure : {fr(v["hauteur"])} mm', f'Alimente jusqu’à {int(v["pieces"])} pièces']
        if lu['garantie']:
            points.append(f'Garantie : {html.escape(lu["garantie"])}')
        description = ('<p>Climatisation gainable réversible, à poser soi-même avec nos tutoriels.</p><ul>'
                       + ''.join(f'<li>{p}</li>' for p in points) + '</ul>' + LOI)
        tags = f'gainable, froid-{round(v["froid"] * 1000)}, hauteur-{round(v["hauteur"])}, pieces-{int(v["pieces"])}'
        lignes.append([lu['nom'], adresse(lu['nom']), description, 'Gainable', tags, 'Gainables', 'true', 'active', lu['ref'], 'Title', 'Default Title',
                       f'{v["prix"]:.2f}', 'true', round(v['poids'] * 1000) if v['poids'] else '', lu['photo'] if lu['photo'].startswith('http') else ''])

    for cle, prix in (prix_accessoires or {}).items():
        if prix is not None:
            nom, url, texte, genre, expedie = ACCESSOIRES[cle]
            lignes.append([nom, url, f'<p>{texte}</p>', genre, '', '', 'true', 'active', url.upper(), 'Title', 'Default Title', f'{prix:.2f}', expedie, '', ''])
    return lignes, exclus


def main():
    p = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    p.add_argument('catalogue', type=Path, help='tableau rempli par le client (.xlsx ou .csv)')
    for cle in ACCESSOIRES:
        p.add_argument(f'--{cle}', type=float, help='prix TTC ; sans cette option, le produit n\'est pas créé')
    a = p.parse_args()
    try:
        with open(a.catalogue, 'rb') as f:
            lignes, exclus = convertir(lire_tableau(f, a.catalogue.name), {cle: getattr(a, cle) for cle in ACCESSOIRES})
    except (OSError, ValueError) as e:
        sys.exit(f'{a.catalogue.name} : {e}')
    sortie = a.catalogue.with_name('produits.csv')
    with open(sortie, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows([ENTETE, *lignes])
    print(f'{len(lignes)} produit(s) écrit(s) dans {sortie}')
    for qui, raison in exclus:
        print(f'⚠️  Mis de côté — {qui} : {raison}')
    if exclus:
        sys.exit(1)


if __name__ == '__main__':
    main()
