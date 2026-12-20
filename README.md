# Matura z matematyki

**Otwórz stronę: [https://matura-matematyka.github.io/](https://matura-matematyka.github.io/)**

Interaktywna strona do nauki do matury z matematyki — poziom podstawowy i rozszerzony.

## Co jest w środku

- karta wzorów,
- pewniaki — zadania, które najczęściej wracają na maturze,
- rozwiązania krok po kroku,
- zadania zamknięte, otwarte oraz prawda/fałsz,
- „Sprawdź wiedzę" — szybkie testy (29 wersji, w tym wersja tematyczna o wzorach Viète’a),
- wzory Viète’a: odczyt sumy i iloczynu pierwiastków, układanie równania, wyrażenia symetryczne, równanie z parametrem m (podstawa i rozszerzenie; zadania z rysunkami paraboli),
- Powtórki (w tym „Wzory Viète’a” z wyprowadzeniem),
- ciemny motyw.

## Skład wzorów

Cały zapis matematyczny (ułamki piętrowe, pierwiastki z kreską, potęgi i indeksy, wartość bezwzględna, przedziały, granice, logarytmy, trygonometria, symbole geometrii, symbol Newtona) jest składany jak w arkuszu CKE przez **KaTeX 0.16.22** dołączony lokalnie (`katex/`: JS, CSS i fonty woff2; bez CDN, działa offline po załadowaniu). Teksty w `data*.js`, generatorach, `powt.js` itd. nie zostały zmienione: zapis liniowy konwertuje w przeglądarce `math.js` (leksykon + parser z priorytetami, nie regex) przez `mathdom.js` (obserwator DOM, renderowanie leniwe, etykiety SVG). Gdy parser nie ma pewności, tekst zostaje bez zmian. Test: `node tests/mathtest.js` (patrz nagłówek pliku).
