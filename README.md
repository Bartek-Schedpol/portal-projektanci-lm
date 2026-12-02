# Strefa projektanta Schedpol × Leroy Merlin

Portal Schedpol dla architektów i projektantów sieci Leroy Merlin: wyszukiwarka po kluczu produktu sieci, katalog z filtrami,
karta produktu z plikami do pobrania (packshoty, rysunki, modele 3D, karty produktów PDF, instrukcje, karty gwarancyjne),
Centrum plików z paczkami serii oraz Akademia (filmy i materiały).

**Adres:** https://bartek-schedpol.github.io/portal-projektanci-lm/

> Ceny i dostępność produktów: w systemie sklepu sieci. Zdjęcia aranżacyjne są wizualizacjami poglądowymi.

## Struktura

| Folder | Zawartość |
|---|---|
| (katalog główny) | portal PL: `index.html` (Start), `podstrony.html` (Katalog, Pliki, Akademia, karta produktu) |
| `en/`, `ro/` | wersje językowe generowane z PL (`_narzedzia/19_wersje_jezykowe.py`) |
| `a-biblioteka/` | silnik portalu: `a.js`, `a.css` (wspólne dla sieci) |
| `karta/` | szablon karty produktu A4 — podgląd: `karta/index.html?ref=<klucz produktu>` |
| `assets/siec.js` | ustawienia sieci: nazwa, kolory, logo, klucz produktu, teksty, reguły asortymentu |
| `assets/data.js` i pozostałe `assets/*.js` | dane produktów, zdjęcia, rysunki, dokumenty, filmy, modele 3D |
| `_narzedzia/` | skrypty Pythona do odświeżania danych, kart PDF, wersji językowych i publikacji |

## Uruchomienie lokalne

```
python -m http.server 8766
```
i otwórz http://localhost:8766/

© SCHEDPOL Sp. z o.o. Materiały produktowe (zdjęcia, rysunki, opisy) są własnością Schedpol i nie podlegają licencji open source.
Znaki towarowe sieci i marek należą do ich właścicieli.
