import csv
import io
from pathlib import Path

import pandas as pd

from catalogue_vers_shopify import ENTETE, adresse, convertir, nombre
from traitement import lire_tableau

ICI = Path(__file__).parent
TITRES = ['Nom du modèle', 'Prix de vente TTC (€)', 'Puissance froid (kW)', 'Hauteur unité intérieure (mm)', 'Nombre de pièces alimentées (max)']


def tableau(*lignes):
    return pd.DataFrame(lignes, columns=TITRES, dtype=str)


def test_nombre_et_adresse():
    assert nombre('7,1') == 7.1 and nombre('2 190 €') == 2190 and nombre('245 mm') == 245
    assert nombre('') is None and nombre('env. 7') is None
    assert adresse('Gainable extra-plat 2,5 kW') == 'gainable-extra-plat-2-5-kw'


def test_produits_csv_est_le_catalogue_d_exemple_converti():
    """Le fichier d'import fourni vient du tableau d'exemple : si l'un change, régénérer l'autre."""
    with open(ICI / 'catalogue_a_remplir.csv', 'rb') as f:
        lignes, exclus = convertir(lire_tableau(f, 'catalogue_a_remplir.csv'), {'kit': 120, 'zonage': 250, 'service': 390})
    assert not exclus and len(lignes) == 10
    sortie = io.StringIO(newline='')
    csv.writer(sortie).writerows([ENTETE, *lignes])
    assert sortie.getvalue() == (ICI / 'produits.csv').read_bytes().decode('utf-8')
    par_adresse = {l[1]: dict(zip(ENTETE, l)) for l in lignes}
    assert par_adresse['gainable-7-1-kw']['Tags'] == 'gainable, froid-7100, hauteur-245, pieces-6'
    assert par_adresse['gainable-7-1-kw']['Price'] == '2190.00'
    assert par_adresse['mise-en-service']['Requires shipping'] == 'false'


def test_lignes_illisibles_mises_de_cote_avec_la_raison():
    lignes, exclus = convertir(tableau(
        ['Bon', '2 190', '7,1', '245', '6'],
        ['En watts', '2190', '7100', '245', '6'],
        ['Sans prix', '', '5', '200', '4'],
        ['Bon', '1000', '5', '200', '4'],
        ['Demi-pièce', '1000', '5', '200', '2,5'],
        ['', '1000', '5', '200', '4'],
    ))
    assert [l[0] for l in lignes] == ['Bon']
    raisons = dict(exclus)
    assert 'hors de 1–60 kW' in raisons['En watts']
    assert 'illisible' in raisons['Sans prix']
    assert 'déjà utilisé' in raisons['Bon']
    assert 'entier' in raisons['Demi-pièce']
    assert 'nom du modèle vide' in raisons['ligne 7']


def test_sans_prix_d_accessoire_pas_de_produit_accessoire():
    lignes, _ = convertir(tableau(['Bon', '2190', '7,1', '245', '6']), {'kit': 120, 'zonage': None, 'service': None})
    assert [l[1] for l in lignes] == ['bon', 'kit-gaines']


def test_colonne_obligatoire_absente():
    try:
        convertir(pd.DataFrame([['a', '1']], columns=['Nom', 'Prix'], dtype=str))
        assert False
    except ValueError as e:
        assert 'froid' in str(e)
