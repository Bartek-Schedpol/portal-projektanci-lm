# -*- coding: utf-8 -*-
"""Ustawienia sieci dla skryptów Pythona: czyta część JSON z assets/siec.js (między /*JSON*/ a /*/JSON*/).

Silnik portalu (skill portal-projektanta-sieci, 01.12.2026) jest wspólny dla wszystkich sieci; nazwa sieci, kolory,
klucz produktu, przedrostek kart PDF, języki, adres repozytorium i port podglądu są w assets/siec.js.

    import siec; S = siec.wczytaj()            # słownik z ustawieniami
    python siec.py                             # wypisuje najważniejsze ustawienia (kontrola, czy plik jest poprawnym JSON-em)
"""
import io, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)


def wczytaj(root=None):
    p = os.path.join(root or ROOT, 'assets', 'siec.js')
    s = io.open(p, encoding='utf-8').read()
    m = re.search(r'/\*JSON\*/(.*?)/\*/JSON\*/', s, re.S)
    if not m:
        raise SystemExit('assets/siec.js: brak znaczników /*JSON*/ … /*/JSON*/')
    try:
        return json.loads(m.group(1))
    except ValueError as e:
        raise SystemExit('assets/siec.js: część JSON jest niepoprawna — %s' % e)


def jezyki_obce(S):
    """języki poza polskim (każdy ma własny katalog en/, ro/ … generowany z v2/)"""
    return [j for j in S.get('jezyki', ['pl']) if j != 'pl']


if __name__ == '__main__':
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    S = wczytaj(sys.argv[1] if len(sys.argv) > 1 else None)
    print('Sieć: %s (%s) · klucz: %s · języki: %s' % (S['nazwa'], S['id'], S['klucz']['typ'], ', '.join(S['jezyki'])))
    print('Kolor: %s · logo: %s · karty PDF: %s<klucz>.pdf' % (S['kolor']['glowny'], S['logo']['plik'], S['pliki']['kartaPrefiks']))
    print('Repozytorium: %s → %s · podgląd: port %s' % (S['publikacja']['repo'], S['publikacja']['url'], S['podglad']['port']))
