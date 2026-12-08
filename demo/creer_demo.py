"""Fabrique les fichiers de la démo « Maison Nordique » (fournisseur fictif) et « Boutique Démo » (boutique fictive).

    python demo/creer_demo.py
"""
import csv
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font

ICI = Path(__file__).parent
EN_TETE = ['Handle', 'Title', 'Option1 Name', 'Option1 Value', 'Option2 Name', 'Option2 Value', 'Option3 Name', 'Option3 Value',
           'SKU', 'HS Code', 'COO', 'Location', 'Bin name', 'Incoming (not editable)', 'Unavailable (not editable)',
           'Committed (not editable)', 'Available (not editable)', 'On hand (current)', 'On hand (new)',
           'Variant Packed Length', 'Variant Packed Width', 'Variant Packed Height', 'Variant Packed Dimension Unit']

# Boutique : (handle, titre, option, valeur, SKU, stock actuel)
BOUTIQUE = [
    ('tasse-ewan', 'Tasse Ewan en grès', 'Couleur', 'Bleu', 'MN-8206-BL', 14),
    ('tasse-ewan', 'Tasse Ewan en grès', 'Couleur', 'Rose', 'MN-8206-RO', 6),
    ('tasse-ewan', 'Tasse Ewan en grès', 'Couleur', 'Vert', 'MN-8206-VE', 0),
    ('vase-lin', 'Vase effet lin', 'Title', 'Default Title', 'MN-5510', 9),
    ('bougie-cedre', 'Bougie cèdre & ambre', 'Taille', 'S', 'MN-3301-S', 20),
    ('bougie-cedre', 'Bougie cèdre & ambre', 'Taille', 'L', 'MN-3301-L', 11),
    ('plaid-laine', 'Plaid en laine', 'Couleur', 'Écru', 'MN-7720-EC', 3),
    ('plaid-laine', 'Plaid en laine', 'Couleur', 'Gris', 'MN-7720-GR', 5),
    ('coussin-velours', 'Coussin velours', 'Couleur', 'Terracotta', 'MN-6402-TE', 8),
    ('coussin-velours', 'Coussin velours', 'Couleur', 'Sauge', 'MN-6402-SA', 4),
    ('panier-jonc', 'Panier en jonc de mer', 'Title', 'Default Title', 'MN-9001', 120),
    ('encens', 'Bâtonnets d’encens (boîte)', 'Title', 'Default Title', 'MN-1102', 900),
    ('miroir-rond', 'Miroir rond laiton', 'Title', 'Default Title', 'MN-2207', 5),
    ('nappe-lin', 'Nappe en lin lavé', 'Title', 'Default Title', '00318', 7),
    ('bol-gres', 'Bol en grès émaillé', 'Title', 'Default Title', 'MN-8210', 10),
    # produits d'autres fournisseurs : absents du fichier Maison Nordique, leur stock ne doit pas bouger
    ('carnet-artisan', 'Carnet relié main', 'Title', 'Default Title', 'CAR-01', 12),
    ('savon-olive', 'Savon à l’huile d’olive', 'Title', 'Default Title', 'SAV-02', 30),
    ('affiche-bordeaux', 'Affiche Bordeaux 30x40', 'Title', 'Default Title', 'AFF-03', 6),
]

# Fichier du fournisseur : (code article, désignation, coloris, stock dispo, prix HT)
FOURNISSEUR = [
    ('MN-8206-BL', 'Tasse Ewan grès', 'Bleu', '14', 6.2),        # inchangé
    ('MN-8206-RO', 'Tasse Ewan grès', 'Rose', '0', 6.2),         # rupture
    ('MN-8206-VE', 'Tasse Ewan grès', 'Vert', '12', 6.2),        # retour en stock
    ('MN-5510', 'Vase lin', '', '4', 14.9),                      # changement
    ('MN-3301-S', 'Bougie cèdre ambre S', '', '18', 7.5),
    ('MN-3301-L', 'Bougie cèdre ambre L', '', '11', 11.0),       # inchangé
    ('MN-7720-EC', 'Plaid laine', 'Écru', '35', 39.0),           # forte hausse
    ('MN-7720-GR', 'Plaid laine', 'Gris', '5', 39.0),            # inchangé
    ('MN-6402-TE', 'Coussin velours', 'Terracotta', 'sur commande', 12.0),  # quantité invalide
    ('MN-6402-SA', 'Coussin velours', 'Sauge', '7', 12.0),       # doublon...
    ('MN-9001', 'Panier jonc de mer', '', '12', 18.0),           # forte baisse
    ('MN-1102', 'Encens boîte', '', '1 200', 2.1),               # séparateur de milliers
    ('00318', 'Nappe lin lavé', '', '6,0', 21.0),                # zéro en tête + format français
    ('mn-8210 ', 'Bol grès', '', '3', 4.8),                      # minuscules + espace
    ('MN-6402-SA', 'Coussin velours', 'Sauge', '9', 12.0),       # ...doublon
    # catalogue du fournisseur que la boutique ne vend pas
    ('MN-1200', 'Plateau rotin', '', '40', 16.0), ('MN-1201', 'Corbeille rotin', '', '25', 13.0),
    ('MN-4450', 'Lampe céramique', '', '8', 32.0), ('MN-4451', 'Abat-jour lin', '', '15', 19.0),
    ('MN-8211', 'Assiette grès', '', '60', 5.5), ('MN-8212', 'Saladier grès', '', '9', 12.5),
]

with open(ICI / 'export_shopify_boutique_demo.csv', 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f)
    w.writerow(EN_TETE)
    for h, t, on, ov, sku, stock in BOUTIQUE:
        w.writerow([h, t, on, ov, '', '', '', '', sku, '', '', 'Boutique', '', 0, 0, 0, stock, stock, '', '', '', '', ''])

wb = Workbook()
infos = wb.active
infos.title = 'Infos'
for ligne in (['Maison Nordique — espace professionnel'], ['Fichier de stock envoyé chaque lundi.'], [],
              ['Les quantités sont données à titre indicatif.']):
    infos.append(ligne)
stock = wb.create_sheet('Stock')
stock.append(['Stock disponible au 08/12/2026'])
stock['A1'].font = Font(bold=True, size=14)
stock.append([])
stock.append(['Code article', 'Désignation', 'Coloris', 'Stock dispo', 'Prix HT'])
for c in stock[3]:
    c.font = Font(bold=True)
for ligne in FOURNISSEUR:
    stock.append(list(ligne))
for cellule in stock['A'][3:] + stock['D'][3:]:
    cellule.number_format = '@'  # texte : garde « 00318 » et « 1 200 » tels quels
stock.column_dimensions['A'].width = 14
stock.column_dimensions['B'].width = 26
wb.save(ICI / 'fournisseur_maison_nordique.xlsx')
print('ok')
