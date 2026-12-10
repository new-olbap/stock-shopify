"""Transforme une liste de sites en liste de prospects : boutiques Shopify, références produits, e-mail de contact, message prêt.

    python prospection/prospecter.py sites.txt            -> prospects.csv (à ouvrir dans Excel ou Google Sheets)

sites.txt : un site par ligne (ex. « beluga-boutique.com »), ou un CSV avec une colonne « site ».
Uniquement la bibliothèque standard de Python : rien à installer.

Ne lit que des pages publiques (catalogue public Shopify, page contact, mentions légales), lentement.
Le résultat contient des coordonnées : il reste sur votre ordinateur (dossier ignoré par git).
"""
import csv
import html
import json
import re
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

# À remplir avant d'envoyer les messages
LIEN = 'https://stockshopify-phi.vercel.app'
SIGNATURE = 'Votre prénom, Bordeaux'

ENTETE = {'User-Agent': 'Mozilla/5.0 (compatible; prospection-boutiques/1.0)'}
PAGES_CONTACT = ['', '/pages/contact', '/pages/nous-contacter', '/policies/legal-notice', '/pages/mentions-legales']
COURRIEL = re.compile(r'[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}')
FAUX = ('.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', 'example.', 'exemple.', 'sentry', 'shopify.com', 'wixpress', 'domain.com', 'email.com')


def lire(url, json_attendu=False):
    try:
        with urlopen(Request(url, headers=ENTETE), timeout=15) as reponse:
            texte = reponse.read(3_000_000).decode('utf-8', 'replace')
        return json.loads(texte) if json_attendu else texte
    except (HTTPError, URLError, TimeoutError, ValueError, OSError):
        return None


def cfemail(code):
    """Adresse cachée par Cloudflare (data-cfemail) : chaque octet est masqué par le premier."""
    cle = int(code[:2], 16)
    return ''.join(chr(int(code[i:i + 2], 16) ^ cle) for i in range(2, len(code), 2))


def courriels(page):
    page = html.unescape(page)
    trouves = COURRIEL.findall(page) + [cfemail(c) for c in re.findall(r'data-cfemail="([0-9a-f]+)"', page)]
    propres = []
    for c in trouves:
        c = c.strip('.').lower()
        if not any(f in c for f in FAUX) and c not in propres:
            propres.append(c)
    return propres


def nom_boutique(page, site):
    m = re.search(r'property="og:site_name"\s+content="([^"]+)"', page or '') or re.search(r'<title>([^<|–-]+)', page or '')
    return html.unescape(m.group(1)).strip() if m else site


def message(p):
    if p['produits'] and p['part_sku'] >= 50:
        accroche = f"J'ai vu que vos {p['produits']} produits ont des références : c'est exactement ce qu'il faut pour"
    else:
        accroche = "Je travaille sur un outil pour"
    return (f"Bonjour,\n\n{accroche} mettre à jour le stock de {p['nom']} à partir du fichier de votre fournisseur, "
            "sans le recopier produit par produit dans Shopify.\n\n"
            "On dépose le fichier du fournisseur tel qu'il arrive (Excel ou CSV), et on récupère un fichier que Shopify importe. "
            "Les ruptures et les chiffres suspects sont signalés, rien n'est installé sur la boutique.\n\n"
            f"Démo d'une minute : {LIEN}\n\n"
            "Est-ce que c'est un problème chez vous ? Votre avis m'aiderait beaucoup, même en une ligne.\n\n"
            f"Bonne journée,\n{SIGNATURE}\n\n"
            "J'ai trouvé votre adresse sur votre site. Pour ne plus recevoir de message de ma part, répondez simplement « stop ».")


def analyser(site):
    m = re.match(r'(https?://)?([^/\s]+)', site.strip().lower())
    site, base = m.group(2), (m.group(1) or 'https://') + m.group(2)
    p = {'site': site, 'shopify': 'non', 'nom': site, 'produits': '', 'part_sku': '', 'emails': '', 'objet': '', 'message': ''}
    catalogue = lire(f'{base}/products.json?limit=250', json_attendu=True)
    if not isinstance(catalogue, dict) or 'products' not in catalogue:
        return p  # pas une boutique Shopify (ou catalogue fermé)
    variantes = [v for prod in catalogue['products'] for v in prod.get('variants', [])]
    avec_sku = sum(1 for v in variantes if (v.get('sku') or '').strip())
    p.update(shopify='oui', produits=len(catalogue['products']), part_sku=round(100 * avec_sku / len(variantes)) if variantes else 0)
    trouves, accueil = [], None
    for chemin in PAGES_CONTACT:
        page = lire(base + chemin)
        if page is None: continue
        if chemin == '': accueil = page
        trouves += [c for c in courriels(page) if c not in trouves]
        time.sleep(0.5)  # lentement : on ne charge pas le site
    p.update(nom=nom_boutique(accueil, site), emails=' '.join(trouves[:3]))
    p.update(objet=f"Stock fournisseur → Shopify pour {p['nom']}", message=message(p))
    return p


def lire_sites(chemin):
    texte = Path(chemin).read_text(encoding='utf-8-sig')
    if 'site' in texte.splitlines()[0].lower().split(',') or 'site' in texte.splitlines()[0].lower().split(';'):
        return [l['site'] for l in csv.DictReader(texte.splitlines(), delimiter=';' if ';' in texte.splitlines()[0] else ',') if l.get('site')]
    return [l.strip() for l in texte.splitlines() if l.strip() and not l.startswith('#')]


def principal(entree, sortie='prospects.csv'):
    sites = list(dict.fromkeys(lire_sites(entree)))  # sans doublons
    with ThreadPoolExecutor(4) as pool:  # 4 sites à la fois, pas plus
        resultats = list(pool.map(analyser, sites))
    # Les meilleurs prospects d'abord : Shopify, avec un e-mail, avec des références
    resultats.sort(key=lambda p: (p['shopify'] != 'oui', not p['emails'], -(p['part_sku'] or 0)))
    with open(sortie, 'w', newline='', encoding='utf-8-sig') as f:  # utf-8-sig : Excel affiche bien les accents
        w = csv.DictWriter(f, fieldnames=list(resultats[0]) if resultats else ['site'], delimiter=';')
        w.writeheader()
        w.writerows(resultats)
    shop = [p for p in resultats if p['shopify'] == 'oui']
    print(f'{len(sites)} sites, {len(shop)} sur Shopify, {sum(1 for p in shop if p["emails"])} avec un e-mail -> {sortie}')


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    principal(*sys.argv[1:3])
