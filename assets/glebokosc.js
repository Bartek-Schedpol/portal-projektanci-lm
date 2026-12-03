/* Głębokość brodzików i wann (pole p.gl, wiersz „Głębokość” w tabeli danych i na karcie PDF) — 03.12.2026.
   Źródło: rysunki techniczne z paczki e-commerce (assets/img/rys) — wymiar od górnej krawędzi do dna przy odpływie.
   Brodziki bezrantowe (płaskie, bez wanienki): spadek dna w % zamiast głębokości.
   Wartość dla serii (fam); wyjątek dla pojedynczego indeksu: REF[nr ref.] = "…". */
(function (SP) {
  var FAM = {
    "Balans": "2% spadu",      // bezrantowy
    "Integral": "2% spadu",    // bezrantowy
    "Consist": "2% spadu",     // bezrantowy
    "Ipsilon": "3 cm",
    "Frigo": "2,5 cm",
    "Magnetic": "1,8 cm",
    "Tebe": "2,5 cm",
    "Comfo": "5 cm",
    "Sinergid": "6 cm",
    "Grawello": "12 cm",
    "Dafne": "23 cm",
    "Go Baby": "26,5 cm",
    "Dante": "28 cm",
    "Torres": "40,5 cm"         // wanna
  };
  var REF = {};
  SP.products.forEach(function (p) {
    if (p.cat !== 'brodzik' && p.cat !== 'wanna') return;
    var v = REF[p.ref] || FAM[p.fam];
    if (v) p.gl = v;
  });
})(window.SP);
