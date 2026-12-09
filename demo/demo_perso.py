"""Démo personnalisée : montre à un commerçant l'outil avec SES produits.

À partir du catalogue public d'une boutique Shopify (https://boutique.fr/products.json),
fabrique deux fichiers d'exemple :
  - un export d'inventaire Shopify (lieu « Boutique », stocks actuels inventés) ;
  - un fichier de stock fournisseur pour une de ses marques (quantités inventées,
    marqué « CHIFFRES FICTIFS »), avec ruptures, retours en stock et nouveautés.

    python demo/demo_perso.py https://boutique.fr --marque Bloomingville
    python demo/demo_perso.py produits.json --prefixe PP --nom "Plus Plus"

Les fichiers sont à glisser dans la page /outil du site. Rien n'est envoyé à la boutique.
"""
import argparse
import csv
import json
import random
import re
import unicodedata
import urllib.request
from collections import Counter
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Font

EN_TETE = ['Handle', 'Title', 'Option1 Name', 'Option1 Value', 'Option2 Name', 'Option2 Value', 'Option3 Name', 'Option3 Value',
           'SKU', 'HS Code', 'COO', 'Location', 'Bin name', 'Incoming (not editable)', 'Unavailable (not editable)',
           'Committed (not editable)', 'Available (not editable)', 'On hand (current)', 'On hand (new)',
           'Variant Packed Length', 'Variant Packed Width', 'Variant Packed Height', 'Variant Packed Dimension Unit']


def charger(source):
    if Path(source).exists():
        return json.loads(Path(source).read_text(encoding='utf-8'))['products']
    url = source if source.startswith('http') else 'https://' + source
    req = urllib.request.Request(url.rstrip('/') + '/products.json?limit=250', headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.load(r)['products']


def variantes(produits):
    """Une ligne par variante avec un SKU (premier SKU gardé en cas de doublon)."""
    vues, lignes = set(), []
    for p in produits:
        noms = [o['name'] for o in p['options']]
        for v in p['variants']:
            sku = (v.get('sku') or '').strip()
            if not sku or sku in vues:
                continue
            vues.add(sku)
            lignes.append({'handle': p['handle'], 'titre': p['title'], 'marque': p.get('vendor', ''),
                           'options': list(zip(noms, v['options'])), 'sku': sku, 'dispo': v.get('available', True)})
    return lignes


def voisin(sku, n):
    """Référence plausible du même fournisseur que la boutique ne vend pas (ex. PP4346 -> PP4353)."""
    m = re.search(r'(\d+)(\D*)$', sku)
    if not m:
        return f'{sku}-{n}'
    chiffres = str(int(m.group(1)) + n).zfill(len(m.group(1)))
    return sku[:m.start(1)] + chiffres + m.group(2)


def fabriquer(produits, marque=None, prefixe=None, nom=None, dossier='.', graine=1):
    rnd = random.Random(graine)
    lignes = variantes(produits)
    if not lignes:
        raise SystemExit('Aucun produit avec SKU : proposez la mise en place (ajout des références).')
    if not marque and not prefixe:
        marque = Counter(l['marque'] for l in lignes).most_common(1)[0][0]
    choisi = (lambda l: l['sku'].upper().startswith(prefixe.upper())) if prefixe else \
             (lambda l: l['marque'].lower() == marque.lower())
    nom = nom or marque or prefixe
    for l in lignes:
        l['stock'] = 0 if not l['dispo'] else rnd.choice([2, 3, 4, 5, 6, 8, 10, 12, 15])
    chez_fournisseur = [l for l in lignes if choisi(l)]
    if not chez_fournisseur:
        raise SystemExit(f'Aucun produit pour « {nom} ».')

    # Scénario lisible : 2 ruptures, 1 retour en stock (si un produit est à 0), quelques changements, le reste inchangé.
    for i, l in enumerate(chez_fournisseur):
        if l['stock'] == 0:
            l['nouveau'] = rnd.choice([6, 10, 12])
        elif i in (1, 4):
            l['nouveau'] = 0
        elif i % 3 == 0:
            l['nouveau'] = max(1, l['stock'] + rnd.choice([-3, -2, 4, 9]))
        else:
            l['nouveau'] = l['stock']
    if not any(l['stock'] == 0 for l in chez_fournisseur):  # montre aussi un retour en stock
        k = 2 if len(chez_fournisseur) > 2 else -1  # pas sur les ruptures (rangs 1 et 4)
        chez_fournisseur[k]['stock'], chez_fournisseur[k]['nouveau'] = 0, 8

    dossier = Path(dossier)
    dossier.mkdir(parents=True, exist_ok=True)
    sans_accents = unicodedata.normalize('NFKD', nom).encode('ascii', 'ignore').decode()
    slug = re.sub(r'[^a-z0-9]+', '_', sans_accents.lower()).strip('_')
    export = dossier / 'export_shopify.csv'
    with open(export, 'w', newline='', encoding='utf-8') as f:
        w = csv.writer(f)
        w.writerow(EN_TETE)
        for l in lignes:
            opts = (l['options'] + [('', '')] * 3)[:3]
            w.writerow([l['handle'], l['titre'], *[x for o in opts for x in o], l['sku'], '', '', 'Boutique', '',
                        0, 0, 0, l['stock'], l['stock'], '', '', '', '', ''])

    wb = Workbook()
    ws = wb.active
    ws.title = 'Stock'
    ws.append([f'Stock {nom} — CHIFFRES FICTIFS (démonstration)'])
    ws['A1'].font = Font(bold=True, size=13)
    ws.append([])
    ws.append(['Référence', 'Désignation', 'Quantité'])
    for c in ws[3]:
        c.font = Font(bold=True)
    for l in chez_fournisseur:
        detail = ' / '.join(v for n, v in l['options'] if v != 'Default Title')
        ws.append([l['sku'], l['titre'] + (f' — {detail}' if detail else ''), str(l['nouveau'])])
    connus = {l['sku'] for l in lignes}
    nouveautes = [r for r in (voisin(chez_fournisseur[0]['sku'], n) for n in range(7, 200, 7)) if r not in connus][:3]
    for ref in nouveautes:  # nouveautés du fournisseur, jamais une référence déjà vendue par la boutique
        ws.append([ref, f'Nouveauté {nom}', str(rnd.choice([12, 24, 30]))])
    for cellule in ws['A'][3:] + ws['C'][3:]:
        cellule.number_format = '@'
    ws.column_dimensions['A'].width = 22
    ws.column_dimensions['B'].width = 50
    fournisseur = dossier / f'fournisseur_{slug}.xlsx'
    wb.save(fournisseur)

    bilan = {'variantes': len(lignes), 'chez_fournisseur': len(chez_fournisseur),
             'ruptures': sum(l['stock'] > 0 and l['nouveau'] == 0 for l in chez_fournisseur),
             'retours': sum(l['stock'] == 0 and l['nouveau'] > 0 for l in chez_fournisseur),
             'changements': sum(l['stock'] != l['nouveau'] for l in chez_fournisseur)}
    return export, fournisseur, bilan


if __name__ == '__main__':
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument('source', help='adresse de la boutique ou fichier products.json')
    a.add_argument('--marque', help='marque (champ vendor) jouée par le fournisseur')
    a.add_argument('--prefixe', help='ou : début des SKU de ce fournisseur (ex. PP)')
    a.add_argument('--nom', help='nom du fournisseur affiché')
    a.add_argument('--dossier', default='demo_perso', help='dossier de sortie')
    x = a.parse_args()
    export, fournisseur, bilan = fabriquer(charger(x.source), x.marque, x.prefixe, x.nom, x.dossier)
    print(f'{export}\n{fournisseur}\n{bilan}')
