"""Vérifie la prospection sur une fausse boutique Shopify servie en local.  Lancer avec :  python -m pytest -q"""
import csv
import json
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from prospecter import analyser, cfemail, courriels, principal

PAGES = {
    '/products.json?limit=250': json.dumps({'products': [
        {'variants': [{'sku': 'MN-1'}, {'sku': 'MN-2'}]}, {'variants': [{'sku': ''}]}, {'variants': [{'sku': 'MN-3'}]}]}),
    '/': '<meta property="og:site_name" content="Maison Test"><a href="mailto:Contact@maison-test.fr">écrire</a> <img src="logo@2x.png">',
    '/policies/legal-notice': 'Éditeur : contact@maison-test.fr, hébergeur : support@shopify.com',
}
PAGES['/pages/contact'] = '<span data-cfemail="' + '42' + ''.join(f'{ord(c) ^ 0x42:02x}' for c in 'boutique@maison-test.fr') + '">'


class Faux(BaseHTTPRequestHandler):
    def do_GET(self):
        corps = PAGES.get(self.path)
        self.send_response(200 if corps is not None else 404)
        self.end_headers()
        self.wfile.write((corps or 'introuvable').encode())

    def log_message(self, *args):
        pass


def serveur():
    s = ThreadingHTTPServer(('127.0.0.1', 0), Faux)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s, f'http://127.0.0.1:{s.server_port}'


def test_courriels_nettoyes():
    assert courriels('a@b.fr x@2x.png <a href="mailto:A@B.fr">') == ['a@b.fr']
    assert cfemail('42' + ''.join(f'{ord(c) ^ 0x42:02x}' for c in 'x@y.fr')) == 'x@y.fr'


def test_boutique_shopify_analysee(monkeypatch):
    monkeypatch.setattr('prospecter.time.sleep', lambda s: None)
    s, base = serveur()
    p = analyser(base)
    s.shutdown()
    assert (p['shopify'], p['nom'], p['produits'], p['part_sku']) == ('oui', 'Maison Test', 3, 75)
    assert p['emails'] == 'contact@maison-test.fr boutique@maison-test.fr'  # sans l'adresse de Shopify
    assert "vos 3 produits ont des références" in p['message'] and '« stop »' in p['message']


def test_site_pas_shopify_et_fichier_final(tmp_path, monkeypatch):
    monkeypatch.setattr('prospecter.time.sleep', lambda s: None)
    s, base = serveur()
    PAGES['/products.json?limit=250'], avant = 'pas du json', PAGES['/products.json?limit=250']
    assert analyser(base)['shopify'] == 'non'
    PAGES['/products.json?limit=250'] = avant
    (tmp_path / 'sites.txt').write_text(f'# mes sites\n{base}\nhttp://127.0.0.1:1\n{base}\n', encoding='utf-8')
    principal(str(tmp_path / 'sites.txt'), str(tmp_path / 'prospects.csv'))
    s.shutdown()
    lignes = list(csv.DictReader(open(tmp_path / 'prospects.csv', encoding='utf-8-sig'), delimiter=';'))
    assert [l['shopify'] for l in lignes] == ['oui', 'non']  # doublon retiré, la boutique Shopify en premier
