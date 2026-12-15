# -*- coding: utf-8 -*-
"""Przygotowanie publicznej wersji makiety A „Biblioteka” do repozytorium GitHub (GitHub Pages).

Kopiuje z koncepcja-portalu do folderu repozytorium tylko to, co potrzebne makiecie A:
  a-biblioteka/, karta/, assets/ (dane, ikony, fonty, zdjęcia, rysunki, znaki, karty PDF), _narzedzia/ (bez tego skryptu nie zmienia się nic)
Pomija: opracowanie (index.html, PDF), koncepcje B i C, zrzuty ekranów.
W a-biblioteka/index.html włącza tryb SPP_SOLO (pasek prezentera bez linków do opracowania i koncepcji B/C).

Użycie:  python 9_publikacja_github.py  [folder_repo]
Domyślny folder repo: assets/siec.js → publikacja.klon (względem folderu portalu). Potem: git add -A, commit, push.
Skrypt silnika (wspólny dla sieci, 01.12.2026): języki, repozytorium i README biorą się z assets/siec.js.
"""
import os, sys, io, re, shutil

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import siec as _siec
S = _siec.wczytaj(SRC)
OBCE = _siec.jezyki_obce(S)                              # en, ro … — katalogi generowane z v2/ (19_wersje_jezykowe.py)
DOMYSLNY = "en" if "en" in OBCE else "pl"                # język dla przeglądarek spoza listy
DST = sys.argv[1] if len(sys.argv) > 1 else os.path.normpath(os.path.join(SRC, S["publikacja"]["klon"]))

DIRS = [d for d in ["v2"] + OBCE + ["a-biblioteka", "karta", "assets/fonts", "assets/img", "assets/znaki", "assets/karty", "assets/dokumenty", "assets/akademia", "assets/cad", "_narzedzia"]
        if os.path.isdir(os.path.join(SRC, d))]
FILES = sorted("assets/" + f for f in os.listdir(os.path.join(SRC, "assets")) if os.path.isfile(os.path.join(SRC, "assets", f)))   # wszystkie pliki z assets/ (m.in. siec.js)
SKIP = ("__pycache__", ".tmp", "Thumbs.db", "_audyt_odplyw")   # arkusze audytu tylko lokalnie

README = """# {tytul}

Portal Schedpol dla architektów i projektantów sieci {nazwa}: wyszukiwarka po kluczu produktu sieci, katalog z filtrami,
karta produktu z plikami do pobrania (packshoty, rysunki, modele 3D, karty produktów PDF, instrukcje, karty gwarancyjne),
Centrum plików z paczkami serii oraz Akademia (filmy i materiały).

**Adres:** {url}

> Ceny i dostępność produktów: w systemie sklepu sieci. Zdjęcia aranżacyjne są wizualizacjami poglądowymi.

## Struktura

| Folder | Zawartość |
|---|---|
| (katalog główny) | portal PL: `index.html` (Start), `podstrony.html` (Katalog, Pliki, Akademia, karta produktu) |
| {obce} | wersje językowe generowane z PL (`_narzedzia/19_wersje_jezykowe.py`) |
| `a-biblioteka/` | silnik portalu: `a.js`, `a.css` (wspólne dla sieci) |
| `karta/` | szablon karty produktu A4 — podgląd: `karta/index.html?ref=<klucz produktu>` |
| `assets/siec.js` | ustawienia sieci: nazwa, kolory, logo, klucz produktu, teksty, reguły asortymentu |
| `assets/data.js` i pozostałe `assets/*.js` | dane produktów, zdjęcia, rysunki, dokumenty, filmy, modele 3D |
| `_narzedzia/` | skrypty Pythona do odświeżania danych, kart PDF, wersji językowych i publikacji |

## Uruchomienie lokalne

```
python -m http.server {port}
```
i otwórz http://localhost:{port}/

© SCHEDPOL Sp. z o.o. Materiały produktowe (zdjęcia, rysunki, opisy) są własnością Schedpol i nie podlegają licencji open source.
Znaki towarowe sieci i marek należą do ich właścicieli.
"""


def lang_detect():
    """pierwsze wejście na stronę PL: język przeglądarki → katalog języka (zapamiętany wybór ma pierwszeństwo); bez języków obcych — nic"""
    inne = [j for j in OBCE if j != DOMYSLNY]
    if not OBCE:
        return ""
    opis = "pl → ta strona, " + "".join("%s → %s/, " % (j, j) for j in inne) + "pozostałe → %s/" % DOMYSLNY
    cel = "".join("(l.indexOf('%s')===0?'%s':" % (j, j) for j in inne) + "'%s'" % DOMYSLNY + ")" * len(inne)
    return ("<script>/* pierwsze wejście: język przeglądarki (%s); zapamiętany wybór ma pierwszeństwo */\n"
            "(function(){try{if(localStorage.getItem('sp-lang'))return;}catch(e){return;}var l=(navigator.language||'pl').toLowerCase();\n"
            "if(l.indexOf('pl')===0)return;location.replace(%s+'/index.html'+location.hash);})();</script>") % (opis, cel)


STUB = """<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<title>Strefa projektanta Schedpol</title>
<script>location.replace('../%s'+location.search+location.hash);</script>
<noscript><meta http-equiv="refresh" content="0; url=../%s"></noscript></head>
<body><p><a href="../%s">Strefa projektanta Schedpol</a></p></body></html>
"""


def root_pl():
    """26.11.2026: wersja PL w katalogu głównym (adres bez „v2/”) — kopia v2/*.html z poprawionymi ścieżkami;
    v2/*.html w repozytorium = przekierowania (stare linki działają), v2/hero.jpg zostaje (używają go też en/, ro/)."""
    for f in ("index.html", "podstrony.html"):
        t = io.open(os.path.join(SRC, "v2", f), encoding="utf-8").read()
        t = t.replace("../assets/", "assets/").replace("../a-biblioteka/", "a-biblioteka/")
        t = t.replace("url(hero.jpg)", "url(v2/hero.jpg)").replace('src="hero.jpg"', 'src="v2/hero.jpg"')
        t = t.replace('<script src="assets/data.js', '<script>window.SP_UP = "";</script>\n<script src="assets/data.js', 1)
        if f == "index.html":
            if lang_detect():
                t = t.replace("</title>", "</title>\n" + lang_detect(), 1)
        io.open(os.path.join(DST, f), "w", encoding="utf-8", newline="").write(t)
    a = os.path.join(DST, "a-biblioteka", "index.html")      # przekierowanie V1 → V2 (tylko portal LM)
    if not os.path.exists(a):
        return
    t = io.open(a, encoding="utf-8").read().replace("../v2/podstrony.html", "../podstrony.html").replace("../v2/index.html", "../index.html")
    io.open(a, "w", encoding="utf-8", newline="").write(t)


def ign(d, names):
    return [n for n in names if n in SKIP or n.endswith(SKIP)]


def main():
    os.makedirs(DST, exist_ok=True)
    for d in DIRS + ["assets"]:                          # wyczyść tylko to, czym zarządza skrypt (zostaje .git)
        p = os.path.join(DST, d)
        if d != "assets" and os.path.isdir(p):
            shutil.rmtree(p)
    for d in DIRS:
        shutil.copytree(os.path.join(SRC, d), os.path.join(DST, d), ignore=ign)
    for f in FILES:
        os.makedirs(os.path.dirname(os.path.join(DST, f)), exist_ok=True)
        shutil.copy2(os.path.join(SRC, f), os.path.join(DST, f))
    a = os.path.join(DST, "a-biblioteka", "v1.html")   # V1 (tylko portal LM); a-biblioteka/index.html = przekierowanie na V2 (24.11.2026)
    s = io.open(a, encoding="utf-8").read() if os.path.exists(a) else "SPP_SOLO"
    if "SPP_SOLO" not in s:
        s = re.sub(r'(<script src="\.\./assets/proto\.js[^"]*"></script>)', r'<script>window.SPP_SOLO = 1;</script>\n\1', s, count=1)
        if "SPP_SOLO" not in s:                         # odnośnik może mieć ?v=… — bez trybu SOLO nie publikujemy
            sys.exit("BŁĄD: nie znaleziono odnośnika do proto.js — tryb SOLO nie został włączony")
    if os.path.exists(a):
        io.open(a, "w", encoding="utf-8", newline="").write(s)
    root_pl()                                           # 26.11.2026: PL w katalogu głównym (bez v2/ w adresie)
    shutil.rmtree(os.path.join(DST, "v2"), ignore_errors=True)   # 15.12.2026: bez v2/ na serwerze — PL w katalogu głównym, zdjęcia hero w assets/img
    io.open(os.path.join(DST, "README.md"), "w", encoding="utf-8", newline="\n").write(README.format(tytul=S["publikacja"]["tytul"], nazwa=S["nazwa"], url=S["publikacja"]["url"], port=S["podglad"]["port"],
                                                                                   obce=", ".join("`%s/`" % j for j in OBCE) or "—"))
    cname = os.path.join(DST, "CNAME")                  # 14.12.2026: własna domena z siec.js → publikacja.domena (pusta = adres github.io)
    if S["publikacja"].get("domena"):
        io.open(cname, "w", encoding="utf-8", newline="\n").write(S["publikacja"]["domena"] + "\n")
    elif os.path.exists(cname):
        os.remove(cname)
    io.open(os.path.join(DST, ".nojekyll"), "w").write("")
    io.open(os.path.join(DST, ".gitignore"), "w", encoding="utf-8").write("__pycache__/\n*.tmp\nThumbs.db\n")
    size = sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(DST) if ".git" not in r for f in fs)
    print("Gotowe: %s  (%.1f MB)" % (DST, size / 1e6))


if __name__ == "__main__":
    main()
