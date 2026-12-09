import csv
from openpyxl import load_workbook
from demo_perso import fabriquer, voisin


def produit(h, vendor, *skus):
    return {'handle': h, 'title': h, 'vendor': vendor, 'options': [{'name': 'Title'}],
            'variants': [{'sku': s, 'available': True, 'options': ['Default Title']} for s in skus]}


def test_voisin():
    assert voisin('PP4346', 7) == 'PP4353'
    assert voisin('LUMJIE0007', 13) == 'LUMJIE0020'
    assert voisin('ABC', 7) == 'ABC-7'


def test_fabriquer(tmp_path):
    produits = [produit('a', 'Marque', 'M1', 'M2', 'M3', 'M4', 'M5'), produit('b', 'Autre', 'X1', None, 'M1')]
    export, fournisseur, bilan = fabriquer(produits, marque='marque', dossier=tmp_path)
    lignes = list(csv.DictReader(open(export, encoding='utf-8')))
    assert [l['SKU'] for l in lignes] == ['M1', 'M2', 'M3', 'M4', 'M5', 'X1']  # sans SKU vide ni doublon
    ws = load_workbook(fournisseur).active
    assert 'FICTIFS' in ws['A1'].value and ws['A3'].value == 'Référence'
    assert ws.max_row == 3 + 5 + 3  # titre, vide, en-tête, 5 produits, 3 nouveautés
    assert bilan['ruptures'] == 2 and bilan['retours'] == 1


def test_nouveautes_jamais_deja_vendues(tmp_path):
    # même numérotation pour toutes les marques : R107 appartient à une autre marque
    produits = [produit('a', 'Marque', 'R100', 'R101', 'R102'), produit('b', 'Autre', 'R107')]
    _, fournisseur, _ = fabriquer(produits, marque='Marque', dossier=tmp_path)
    refs = [r[0].value for r in load_workbook(fournisseur).active.iter_rows(min_row=4)]
    assert 'R107' not in refs and len(refs) == 6
