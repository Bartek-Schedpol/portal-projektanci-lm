/* Ustawienia sieci handlowej — portal Schedpol dla projektantów: LEROY MERLIN.
   Silnik portalu (a-biblioteka/a.js, karta/karta.js, v2/podstrony.html, assets/i18n.js, assets/staty.js, _narzedzia/*.py)
   jest wspólny dla wszystkich sieci; wszystko, co zależy od sieci, jest w tym pliku (skill portal-projektanta-sieci, 01.12.2026).
   Część między znacznikami JSON czytają też skrypty Pythona (_narzedzia/siec.py) — musi zostać poprawnym JSON-em:
   cudzysłowy podwójne, bez komentarzy i bez przecinka po ostatnim elemencie. Reguły asortymentu (funkcje) — na dole, SIEC.reguly.
   Teksty PL są tutaj, ich tłumaczenia EN/RO — w _narzedzia/slownik_siec.txt (18_slownik.py dokleja je do słownika). */
window.SIEC = /*JSON*/{
  "id": "lm",
  "nazwa": "Leroy Merlin",
  "skrot": "LM",
  "odmiana": { "d": "Leroy Merlin", "ms": "Leroy Merlin", "n": "Leroy Merlin" },
  "marki": ["Schedpol", "Sensea"],
  "jezyki": ["pl", "en", "ro"],
  "kolor": { "glowny": "#78BE20", "hover": "#6AAA1B", "ciemny": "#4E8A12", "jasny": "#EEF6E4", "naCiemnym": "#B9DD8E" },
  "logo": { "plik": "assets/znaki/leroy-merlin.svg", "szer": 79, "wys": 48 },
  "klucz": { "typ": "ref", "cyfry": 8, "przyklad": "89189406" },
  "pliki": { "kartaPrefiks": "Karta-produktu_LM", "wersjaKart": "20261203b", "wersjaCad": "20261203a" },
  "gama": {
    "etykieta": "Gama LM",
    "flaga": "Gama Leroy Merlin wg eksportu referencji z 26.11.2026",
    "filtrOpis": "Gama wg eksportu referencji LM z 26.11.2026.",
    "brakFiltr": "nie podano",
    "brak": "brak w eksporcie LM",
    "kody": ["A", "B", "C", "L", "M", "X"]
  },
  "teksty": {
    "kluczChip": "LM",
    "kluczKopiuj": "Kopiuj nr ref. LM",
    "kluczPelny": "Numer referencyjny Leroy Merlin",
    "kluczTabela": "Ref LM",
    "tabelaGama": "Gama",
    "kartaPdfOpis": "Karta produktu PDF, A4 — parametry, nr ref., EAN, rysunek techniczny, gwarancja",
    "szukajPole": "Nr ref. LM, EAN, seria, wymiar, kolor…",
    "szukajBrak": "Numer ref. LM ma 8 cyfr. Możesz też wpisać serię i wymiar, np. Balans 80×100.",
    "filtrPole": "Filtruj: nr ref., EAN, seria, wymiar, kolor…",
    "katalogNadtytul": "Katalog · oferta w Leroy Merlin",
    "katalogOpis": "{produkty} produktów w {serie} seriach. Każda pozycja ma numer ref. LM, wymiary i komplet plików do projektu. Gama wg eksportu referencji LM z 26.11.2026.",
    "katalogBrak": "Usuń część filtrów albo zmień frazę. Numer ref. LM ma 8 cyfr — wpisz go w całości, np. 89189406.",
    "cenaDostepnosc": "Cena i dostępność: w systemie sklepu Leroy Merlin.",
    "zestawOpis": "Produkty z oferty w Leroy Merlin, które można dobrać do tej serii w projekcie.",
    "dokWszystkie": "Wszystkie indeksy w ofercie LM",
    "dokNieDotyczy": "Nie dotyczy indeksów LM",
    "dokStopka": "instrukcje montażu przypisane do serii, karta gwarancyjna Stabilsafe v15.25 do wszystkich indeksów LM",
    "akademiaOpis": "Materiały szkoleniowe Schedpol dla projektantów i zespołów Leroy Merlin: {filmy} z kanału YouTube Schedpol, prezentacje i katalog produktów.",
    "akademiaNota": "Filmy są osadzone z serwisu YouTube (tryb bez plików cookie do chwili odtworzenia) oraz z odtwarzacza Leroy Merlin.",
    "filmSieci": "film Leroy Merlin",
    "mailOferta": "w ofercie Leroy Merlin",
    "mailTemat": "Pliki produktów Schedpol — Leroy Merlin",
    "szybkieSzukaj": "Szukaj po nr. ref. LM, serii, wymiarze, kolorze i kształcie",
    "zOferty": "z oferty Leroy Merlin",
    "wspolpracaNaglowek": "30 lat współpracy z Leroy Merlin",
    "wspolpracaTytul": "Razem od 1997 roku",
    "noweSerieNadtytul": "Nowości 2026",
    "noweSerie": "Nowe serie w ofercie Leroy Merlin",
    "ofertaW": "Oferta w Leroy Merlin",
    "cadKrok": "Wstaw model do projektu i potwierdź nr ref. LM na karcie produktu w portalu."
  },
  "wspolpraca": [
    { "l": "Kompletność dostaw w 2025 r.", "v": "99,53%", "i": "box-check" },
    { "l": "Średni czas realizacji zamówień w 2025 r.", "v": "6,31", "u": "dnia", "i": "clock" },
    { "l": "Dropshipping od 1 produktu · realizacja do 4 dni", "v": "+45 zł", "u": "netto dopłaty", "i": "truck" }
  ],
  "katalog": {
    "domyslnyRef": "89189409",
    "cadDecor": { "name": "Schedpol & Sensea", "date": "04.2026", "mb": 55.2 },
    "podpowiedzi": ["89189406", "Balans 80×100", "czarny kamień", "odpływ 80"],
    "kategorieMiniatury": {
      "brodzik": "p-balans-ws", "wanna": "p-torres-w", "odpływ liniowy": "p-harmony", "panel ścienny": "p-wall6-sw",
      "nośnik": "p-nosnik-wanna", "obudowa": "p-obudowa", "akcesoria": "p-maskownica-zlota"
    },
    "kategorieKafle": {
      "brodzik": { "img": "integral-ws", "z": 1.5, "f": [0.6, 0.8] },
      "wanna": { "img": "torres-b", "pos": "50% 62%" },
      "odpływ liniowy": { "img": "odplyw-black", "pos": "50% 100%", "z": 1.8, "f": [0.66, 0.7] },
      "panel ścienny": { "img": "wc-po", "z": 1.8, "f": [0.36, 0.52] },
      "nośnik": { "img": "nosnik", "z": 1.6, "f": [0.42, 0.66] },
      "obudowa": { "img": "obudowa-pol", "pos": "50% 68%" },
      "akcesoria": { "noCols": 1, "col": [["p-maskownica-zlota", "maskownica"], ["pk-packshot-panel-do-brodzika-dante-2500x25-08d42a", "panel do brodzika"], ["p-nogi", "nogi do brodzika"], ["p-najazd", "najazd"]] }
    },
    "tytulyRodzin": {
      "Nośnik": "Nośnik uniwersalny do wanien",
      "Obudowa uniwersalna": "Obudowa uniwersalna do wanien",
      "Maskownica Balans/Integral": "Maskownica do brodzików Balans / Integral",
      "Najazd": "Najazd do brodzików",
      "Nogi Ipsilon": "Nogi do brodzików Ipsilon"
    },
    "paczkaStart": "Balans",
    "nowosciV1": [["Balans", "balans-cas", 30, 75, "Balans"], ["Harmony", "odplyw-black", 55, 60], ["Consist", "consist", 50, 60], ["Tebe", "tebe", 50, 60], ["Najazd", "najazd-a", 50, 60, "Najazd do brodzików"]],
    "wysokoscScal": { "5/3": "5" },
    "scenyDodatkowe": { "Balans": ["balans-bs-b", "balans-zoom-bs"] },
    "scenyKolor": { "balans-cut": "w", "balans-zoom-ws": "w", "balans-zoom-bs": "b", "najazd-a": "", "najazd-b": "" },
    "scenyZastepowane": { "balans-zoom-ws": 1, "balans-zoom-bs": 1, "balans-cut": 1 }
  },
  "karta": {
    "tytul": "Karta produktu LM",
    "naglowek": "dla projektantów Leroy Merlin",
    "klucz": "Nr ref. Leroy Merlin",
    "scenyDodatkowe": { "Balans": ["balans-bs-b"] },
    "scenyPomijane": { "balans-zoom-ws": 1, "balans-zoom-bs": 1, "balans-cut": 1, "wc-przed": 1 },
    "scenyKolor": { "najazd-a": "", "najazd-b": "" },
    "kadry": {
      "balans-ws-a": [27, 84, 2.1], "balans-bs-a": [27, 84, 2.1], "balans-cas": [22, 96, 2.0], "balans-gs": [22, 96, 2.0],
      "balans-ws-b": [22, 96, 2.0], "balans-bs-b": [22, 96, 2.0],
      "ipsilon-sw": [36, 74, 1.5], "ipsilon-bs": [36, 74, 1.5], "frigo-sw": [38, 82, 1.8], "frigo-bs": [30, 80, 1.8],
      "integral-bs": [62, 74, 1.6], "integral-ws": [72, 80, 1.6], "consist": [52, 78, 1.7], "consist-rect": [60, 78, 1.6],
      "tebe": [48, 82, 1.8], "corrina": [34, 80, 1.4], "comfo": [42, 46, 1.5], "grawello": [30, 80, 1.6], "dante": [42, 76, 1.6],
      "gobaby": [55, 78, 1.6], "dafne": [46, 80, 1.6], "torres-w": [40, 56, 1.25], "torres-b": [40, 56, 1.25],
      "odplyw-scena": [62, 88, 2.4], "odplyw-detal": [58, 86, 2.0], "odplyw-black": [70, 80, 1.9], "odplyw-prime": [72, 82, 2.2],
      "wc-po": [28, 62, 1.35], "nosnik": [50, 72, 1.3], "obudowa-led": [50, 72, 1.3], "obudowa-pol": [50, 72, 1.3],
      "najazd-a": [50, 55, 1], "najazd-b": [50, 55, 1],
      "unity-aranzacja-steel": [44, 72, 1.7], "unity-aranzacja-black": [44, 72, 1.7], "unity-aranzacja-gold": [44, 72, 1.7], "unity-aranzacja-copper": [44, 72, 1.7], "unity-aranzacja-graphite": [44, 72, 1.7]
    }
  },
  "podmianyHtml": [],
  "publikacja": {
    "repo": "Bartek-Schedpol/portal-projektanci-lm",
    "url": "https://projektanci.schedpol.pl/leroy-merlin/",
    "domena": "",
    "klon": "../github-portal-lm",
    "tytul": "Strefa projektanta Schedpol × Leroy Merlin"
  },
  "statystyki": { "umami": "df4ffe92-0510-43c8-8db9-a02e0fff826a", "host": "bartek-schedpol.github.io|projektanci.schedpol.pl", "prefiks": "/leroy-merlin", "portal": "leroy-merlin" },
  "podglad": { "nazwa": "portal-lm-makiety", "port": 8766 }
}/*/JSON*/;

/* kolory i logo sieci jako zmienne CSS — ustawiane w <head>, przed pierwszym malowaniem strony */
(function (S) {
  var r = document.documentElement.style, k = S.kolor;
  r.setProperty('--siec', k.glowny); r.setProperty('--siec-hover', k.hover); r.setProperty('--siec-ciemny', k.ciemny);
  r.setProperty('--siec-jasny', k.jasny); r.setProperty('--siec-na-ciemnym', k.naCiemnym);
  var me = document.currentScript && document.currentScript.src;
  if (me) r.setProperty('--siec-logo', 'url("' + new URL('../' + S.logo.plik, me).href + '")');   // siec.js leży w assets/
})(window.SIEC);

/* 15.12.2026: nazwa sieci na końcu tytułu karty przeglądarki (zakładki, skróty na pulpicie), np. „… - Leroy Merlin”.
   Tytuł ustawiają strona i silnik (a.js, karta.js); i18n.js tłumaczy część przed dopiskiem. */
(function (S) {
  var SUF = ' - ' + S.nazwa;
  window.SIEC_SUF = SUF;
  function fix() { var t = document.title; if (t && t.slice(-SUF.length) !== SUF) document.title = t + SUF; }
  fix();
  var el = document.querySelector('title');
  if (el && window.MutationObserver) new MutationObserver(fix).observe(el, { childList: true, characterData: true, subtree: true });
})(window.SIEC);

/* reguły asortymentu sieci — logika zależna od serii (wywołuje ją silnik: a.js i karta.js). Funkcje zwracają wartość „pustą”,
   gdy reguła nie dotyczy produktu — silnik używa wtedy zachowania domyślnego. */
window.SIEC.reguly = {
  /* nazwa produktu, gdy inna niż „typ marka seria” */
  tytul: function (p) {
    if (p.fam === 'Panele do brodzików') return 'Panel do brodzika ' + p.s.replace(/^Panel\s+/, '');
    if (p.fam === 'Obudowa uniwersalna') return 'Obudowa podpłytkowa do wanien ' + (p.shape === 'półokrągły' ? 'półokrągłych' : 'prostokątnych');
    return window.SIEC.katalog.tytulyRodzin[p.fam] || '';
  },
  /* nadtytuł produktu = sama nazwa serii (bez typu) */
  nadtytulSeria: function (p) { return p.fam === 'Panele do brodzików'; },
  /* rysunek z wymiarami, gdy indeks nie ma własnego w rysunki.js (klucz obrazu z SP.img) */
  rysunekZastepczy: function (p) { return p.fam === 'Balans' ? (p.shape === 'prostokątny' ? 'draw-balans-rect' : 'draw-balans-sq') : ''; },
  /* infografika „cechy serii” zamiast listy tekstowej (podgląd pliku _cechy) */
  infografikaCech: function (p) { return p.fam === 'Balans' ? 'info-balans' : ''; },
  /* dodatkowe grafiki do galerii produktu, po rysunku technicznym */
  galeriaDokumenty: function (p) {
    const d = [];
    /* przekrój z paczki e-commerce — bez podpisów (oryginał: „Antibac”, „ochrona przed pleśnią” — twierdzenia biobójcze, EmpCo/BPR) */
    if (p.fam === 'Balans' && /biały/.test(p.c || '')) d.push({ k: 'balans-przekroj', kind: 'doc', cap: 'Przekrój — budowa warstwowa brodzika · wizualizacja poglądowa' });
    if (p.fam === 'Balans') d.push({ k: 'info-balans', kind: 'doc', cap: 'Infografika · cechy serii' });
    /* info-frigo / info-ipsilon celowo pominięte: grafiki zawierają „Ponad 45 lat doświadczenia” i goły badge gwarancji — do korekty przed publikacją */
    return d;
  },
  /* aranżacje serii zawężone do wariantu produktu (obudowy: kształt + podcięcie) */
  scenyFiltr: function (p, all) {
    if (p.fam !== 'Obudowa uniwersalna') return all;
    const ob = (p.shape === 'półokrągły' ? 'pol' : 'pr') + (/LED/.test(p.ver || '') ? '-led' : '');
    return all.filter(function (k) { return k === { 'pr-led': 'obudowa-led', 'pol-led': 'obudowa-pol', 'pr': 'obudowa-pr', 'pol': 'obudowa-pol-bez' }[ob]; });
  },
  /* produkty możliwe do dobrania: [{ fam, why, q }] — q zawęża serię do produktów o tej nazwie */
  zestaw: function (p) {
    const r = [];
    if (p.fam === 'Balans' || p.fam === 'Integral') r.push({ fam: 'Maskownica Balans/Integral', why: 'Maskownica odpływu' });
    if (['Grawello', 'Dante', 'Go Baby', 'Dafne'].indexOf(p.fam) !== -1) r.push({ fam: 'Panele do brodzików', why: 'Panel do brodzika', q: p.fam });
    if (p.fam === 'Ipsilon') r.push({ fam: 'Nogi Ipsilon', why: 'Zestaw nóg' });
    if (p.fam === 'Torres') {
      r.push({ fam: 'Nośnik', why: 'Podparcie wanny' });
      r.push({ fam: 'Obudowa uniwersalna', why: 'Zabudowa wanny' });
    }
    if (['Balans', 'Frigo', 'Integral'].indexOf(p.fam) !== -1) r.push({ fam: 'Wall Comfort', why: 'Strefa prysznica' });
    return r;
  },
  /* gwarancja serii spoza technologii Stabilsafe / Standard Plus (te zna silnik) */
  gwarancja: function (p) {
    if (p.fam === 'Nośnik') return { badge: 'gw-31', lines: ['31 lat — trwałość materiału nośnika EPS'] };
    if (p.fam === 'Harmony') return { badge: '', lines: ['5 lat — wg PN-EN 1253-1'] };
    return null;
  },
  /* dopisek przy wymiarze na karcie produktu */
  wymiarUwaga: function (p) {
    return p.fam === 'Obudowa uniwersalna' ? (p.shape === 'półokrągły' ? 'rozwinięcie panelu × wysokość' : 'front + bok × wysokość') : '';
  }
};
