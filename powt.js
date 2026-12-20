/* Powtórki dział po dziale. Teoria pisana ręcznie; przykłady i zadania sprawdzające liczą generatory. */
const PW=[
{id:"liczby",t:"Liczby i procenty",lv:"pr",tp:"liczby",
 def:["Procent to setna część całości: p% = p/100. Np. 15% = 0,15.","Liczby wymierne to ułamki całkowitych (np. 3/4, −2). Liczby niewymierne, np. √2 i π, nie mają takiego zapisu.","Wartość bezwzględna |x| to odległość liczby x od zera na osi liczbowej."],
 wz:["p% z a = a·p/100","zwiększenie o p%: a·(1 + p/100); zmniejszenie o p%: a·(1 − p/100)","procent składany: K = K₀·(1 + r)ⁿ (r – oprocentowanie za jeden okres, n – liczba okresów)","punkty procentowe to różnica dwóch wartości wyrażonych w procentach"],
 bl:["Podwyżka o p% i obniżka o p% nie znoszą się, bo liczysz je od różnych kwot.","Mylenie procentów z punktami procentowymi.","Zapis 5% jako 0,5 zamiast 0,05."],
 ws:["Najpierw ustal, co jest 100% (liczba bazowa).","Zamiast liczyć odsetki osobno, mnóż przez gotowy mnożnik, np. 1,15.","W zadaniach o lokatach sprawdź, ile razy odsetki są dopisywane."]},
{id:"potegi",t:"Potęgi i pierwiastki",lv:"p",tp:"potegi",
 def:["aⁿ to a pomnożone przez siebie n razy; a⁰ = 1 (dla a ≠ 0); a⁻ⁿ = 1/aⁿ.","Pierwiastek kwadratowy √a (dla a ≥ 0) to nieujemna liczba, której kwadrat jest równy a.","Pierwiastek stopnia n: ⁿ√a = a^(1/n)."],
 wz:["aᵐ·aⁿ = aᵐ⁺ⁿ,  aᵐ/aⁿ = aᵐ⁻ⁿ,  (aᵐ)ⁿ = aᵐⁿ","(ab)ⁿ = aⁿbⁿ,  (a/b)ⁿ = aⁿ/bⁿ","√(ab) = √a·√b dla a, b ≥ 0,  √(a/b) = √a/√b dla a ≥ 0, b > 0","usuwanie niewymierności z mianownika: 1/√a = √a/a"],
 bl:["(a + b)² to nie a² + b², a √(a + b) to nie √a + √b.","−2² = −4, ale (−2)² = 4.","Dodawanie wykładników przy dodawaniu potęg (dodajemy je tylko przy mnożeniu)."],
 ws:["Sprowadzaj potęgi do wspólnej podstawy (np. 8 = 2³, 9 = 3²).","Wyłączaj czynnik przed pierwiastek: √72 = √(36·2) = 6√2.","Przy upraszczaniu wyrażeń zapisuj każdy krok osobno."]},
{id:"alg",t:"Wyrażenia algebraiczne",lv:"pr",tp:"alg",
 def:["Wyrażenie algebraiczne to liczby i litery połączone działaniami. Upraszczamy je, redukując wyrazy podobne.","Rozkład na czynniki zamienia sumę na iloczyn i pozwala skracać ułamki.","W dowodach liczbę parzystą zapisujemy jako 2k, a nieparzystą jako 2k + 1 (k całkowite)."],
 wz:["(a ± b)² = a² ± 2ab + b²","a² − b² = (a − b)(a + b)","(a ± b)³ = a³ ± 3a²b + 3ab² ± b³","a³ − b³ = (a − b)(a² + ab + b²),  aⁿ − bⁿ = (a − b)(aⁿ⁻¹ + aⁿ⁻²b + … + bⁿ⁻¹)"],
 bl:["Pominięty wyraz 2ab przy kwadracie sumy lub różnicy.","Zły znak po opuszczeniu nawiasu poprzedzonego minusem.","Skracanie wyrazów zamiast czynników."],
 ws:["Przy ułamkach zawsze zapisz założenie, że mianownik ≠ 0.","Zadanie „udowodnij” zaczynaj od zapisu ogólnego liczb i kończ jasnym wnioskiem.","Wzór skróconego mnożenia często ukrywa się w treści jako różnica kwadratów."],
 r:["a³ + b³ = (a + b)(a² − ab + b²) oraz wzór dwumianowy Newtona (a ± b)ⁿ (wymagane dopiero na rozszerzeniu).","Dowody nierówności: przenieś wszystko na jedną stronę i pokaż kwadrat (np. (a − b)² ≥ 0).","Dowody podzielności: rozkładaj na iloczyn kolejnych liczb całkowitych."]},
{id:"rown",t:"Równania i nierówności",lv:"pr",tp:"rown",
 def:["Rozwiązać równanie znaczy znaleźć wszystkie liczby, które po podstawieniu dają prawdę.","Równanie wymierne rozwiązujemy z założeniem o mianowniku; wynik sprawdzamy z dziedziną.","|x − a| = d (d ≥ 0) oznacza, że x leży w odległości d od a: x = a − d lub x = a + d."],
 wz:["równanie kwadratowe ax² + bx + c = 0: Δ = b² − 4ac","x₁,₂ = (−b ± √Δ)/(2a)","|x − a| < d ⇔ a − d < x < a + d;  |x − a| > d ⇔ x < a − d lub x > a + d","układ równań: metoda podstawiania lub przeciwnych współczynników"],
 bl:["Nie zmieniony znak nierówności po pomnożeniu lub podzieleniu przez liczbę ujemną.","Zapomniana dziedzina w równaniach z ułamkami.","Podanie jednego pierwiastka, gdy są dwa."],
 ws:["Po rozwiązaniu zawsze sprawdź wynik podstawieniem.","Nierówność kwadratową rozwiązuj szkicem paraboli.","W zadaniach tekstowych zacznij od wyraźnego zdefiniowania niewiadomych."],
 r:["Nierówności i równania z parametrem: warunek na Δ lub na iloczyn i sumę pierwiastków.","Równania z kilkoma wartościami bezwzględnymi: rozbijaj na przedziały według punktów zmiany znaku."]},
{id:"fun",t:"Funkcje",lv:"pr",tp:"fun",
 def:["Funkcja przyporządkowuje każdemu x z dziedziny dokładnie jedno y.","Dziedzina to zbiór dozwolonych x, zbiór wartości to zbiór uzyskiwanych y, miejsce zerowe to x, dla którego f(x) = 0.","Funkcja rosnąca: większe x daje większe y; malejąca: odwrotnie."],
 wz:["Dziedzina: mianownik ≠ 0, wyrażenie pod √ jest ≥ 0, argument logarytmu > 0.","wykres f(x − a) + b to wykres f przesunięty o wektor [a, b]","wykres −f(x) to odbicie względem osi OX, a f(−x) względem osi OY"],
 bl:["f(x − 2) przesuwa wykres w prawo, a nie w lewo.","Mylenie dziedziny ze zbiorem wartości.","Odczyt z wykresu bez sprawdzenia, czy punkty końcowe należą do dziedziny."],
 ws:["Przy odczycie z wykresu zapisuj przedziały i zwracaj uwagę na nawiasy okrągłe i domknięte.","Wartość funkcji w punkcie to podstawienie do wzoru, obliczaj w nawiasach."]},
{id:"lin",t:"Funkcja liniowa",lv:"p",tp:"lin",
 def:["Funkcja liniowa ma wzór y = ax + b. Współczynnik a to nachylenie, b to punkt przecięcia z osią OY.","a > 0: funkcja rosnąca; a < 0: malejąca; a = 0: stała."],
 wz:["miejsce zerowe: x = −b/a","prosta przez A(x₁,y₁), B(x₂,y₂): a = (y₂ − y₁)/(x₂ − x₁)","równoległe: a₁ = a₂;  prostopadłe: a₁·a₂ = −1"],
 bl:["Zły znak współczynnika a przy obliczaniu różnic.","Zapomniane b po wyznaczeniu a.","Mylenie prostych równoległych z prostopadłymi."],
 ws:["Po wyznaczeniu wzoru sprawdź go na drugim punkcie.","W zadaniach z kontekstem b to wartość początkowa, a a to zmiana na jednostkę."]},
{id:"kw",t:"Funkcja kwadratowa",lv:"pr",tp:"kw",
 def:["Funkcja kwadratowa: f(x) = ax² + bx + c (a ≠ 0). Wykres to parabola.","Dla a > 0 ramiona idą w górę (jest minimum), dla a < 0 w dół (jest maksimum).","Postacie: ogólna, kanoniczna a(x − p)² + q i iloczynowa a(x − x₁)(x − x₂)."],
 wz:["Δ = b² − 4ac: dwa miejsca zerowe gdy Δ > 0, jedno gdy Δ = 0, brak gdy Δ < 0","wierzchołek: p = −b/(2a), q = −Δ/(4a)","(rozszerzenie) x₁ + x₂ = −b/a,  x₁·x₂ = c/a (wzory Viète’a)"],
 bl:["Zły znak przy −b w obliczaniu pierwiastków.","Wartość najmniejsza/największa to q, a nie p.","Brak sprawdzenia kierunku ramion."],
 ws:["Rysuj szkic paraboli przy nierównościach.","W zadaniach z parametrem zapisz osobno wszystkie warunki.","Na rozszerzeniu wzory Viète’a skracają rachunki, np. x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂."],
 r:["Wzory Viète’a i warunki dla pierwiastków (dodatnie, o różnych znakach) z parametrem."]},
{id:"wiel",t:"Wielomiany",lv:"pr",tp:"wiel",
 def:["Wielomian to suma jednomianów, np. W(x) = x³ − 2x² − 5x + 6. Wielomiany dodajemy, odejmujemy i mnożymy; rozkładamy je na czynniki przez wyłączanie wspólnego czynnika i grupowanie.","Na podstawie: znajdujesz pierwiastki całkowite wielomianu o współczynnikach całkowitych, dzielisz wielomian przez dwumian (x − a), rozwiązujesz równania W(x) = 0 w postaci iloczynowej oraz dwukwadratowe (t = x²).","Liczba a jest pierwiastkiem, gdy W(a) = 0, wtedy W(x) = (x − a)·Q(x). Twierdzenie Bézouta: reszta z dzielenia W(x) przez (x − a) jest równa W(a)."],
 wz:["Pierwiastki całkowite szukamy wśród dzielników wyrazu wolnego.","Schemat Hornera: współczynniki b₁ = a₁, bₖ = aₖ + p·bₖ₋₁; ostatnia liczba to reszta.","W(x) = (x − x₁)(x − x₂)(x − x₃) jeśli x₁, x₂, x₃ są pierwiastkami"],
 bl:["Pominięcie współczynnika 0 w schemacie Hornera.","Mylenie pierwiastka a z dwumianem (x − a): dla (x + 2) bierzemy a = −2.","Odrzucenie pierwiastka ujemnego."],
 ws:["Zacznij od sprawdzenia W(1), W(−1), W(2), W(−2).","Po podzieleniu dokończ równaniem kwadratowym."],
 r:["Rozszerzenie: nierówności wielomianowe W(x) > 0, W(x) ≥ 0 itd. (szkic wykresu przez pierwiastki, pierwiastek wielokrotny nie zmienia znaku), pierwiastki wymierne wielomianu o współczynnikach całkowitych, nierówności wymierne."]},
{id:"wyk",t:"Funkcja wykładnicza i logarytmy",lv:"pr",tp:"wyk",
 def:["Funkcja wykładnicza: f(x) = aˣ (a > 0, a ≠ 1). Rosnąca dla a > 1, malejąca dla 0 < a < 1.","Logarytm: logₐ b = c ⇔ aᶜ = b, przy a > 0, a ≠ 1, b > 0.","Wzrost wykładniczy: N(t) = N₀·qᵗ."],
 wz:["logₐ(xy) = logₐ x + logₐ y,  logₐ(x/y) = logₐ x − logₐ y","logₐ xⁿ = n·logₐ x,  logₐ a = 1,  logₐ 1 = 0","aˣ = aʸ ⇔ x = y;  zmiana podstawy: logₐ b = log_c b / log_c a"],
 bl:["log(a + b) nie jest równe log a + log b.","Zapomnienie o dziedzinie (argument logarytmu > 0).","Przy podstawie 0 < a < 1 nierówność zmienia zwrot."],
 ws:["Sprowadzaj do wspólnej podstawy.","Przy równaniach logarytmicznych sprawdzaj rozwiązania z dziedziną."],
 r:["Podstawienie t = 2ˣ zamienia równanie wykładnicze w kwadratowe (pamiętaj, że t > 0).","Nierówności logarytmiczne i wykładnicze z uwzględnieniem monotoniczności."]},
{id:"ciagi",t:"Ciągi",lv:"pr",tp:"ciagi",
 def:["Ciąg arytmetyczny: każdy wyraz większy o stałe r. Ciąg geometryczny: każdy wyraz to poprzedni razy stałe q.","Trzy liczby a, b, c są kolejnymi wyrazami ciągu arytmetycznego, gdy 2b = a + c, a geometrycznego gdy b² = ac."],
 wz:["arytmetyczny: aₙ = a₁ + (n − 1)r,  Sₙ = (a₁ + aₙ)/2 · n","geometryczny: aₙ = a₁·qⁿ⁻¹,  Sₙ = a₁(1 − qⁿ)/(1 − q)","szereg nieskończony (|q| < 1): S = a₁/(1 − q)"],
 bl:["Potęga to n − 1, a nie n.","Pomylenie r z q.","Użycie wzoru na szereg nieskończony, gdy |q| ≥ 1."],
 ws:["Jeśli znasz dwa wyrazy, wyznacz najpierw r lub q.","Wzór aₙ = Sₙ − Sₙ₋₁ obowiązuje dla n ≥ 2, a a₁ = S₁."],
 r:["Szeregi geometryczne i warunek zbieżności |q| < 1.","Wyznaczanie wzoru ogólnego z sumy Sₙ."]},
{id:"tryg",t:"Trygonometria",lv:"pr",tp:"tryg",
 def:["W trójkącie prostokątnym: sin α = przeciwległa/przeciwprostokątna, cos α = przyległa/przeciwprostokątna, tg α = przeciwległa/przyległa.","Dla kątów 30°, 45°, 60° znamy dokładne wartości."],
 wz:["sin²α + cos²α = 1,  tg α = sin α / cos α","30°: sin ½, cos √3/2, tg √3/3;  45°: √2/2, √2/2, 1;  60°: √3/2, ½, √3","dla kątów 0°–180°: sin(180° − α) = sin α, cos(180° − α) = −cos α (wzory redukcyjne w pełnej postaci to rozszerzenie)","twierdzenie cosinusów: c² = a² + b² − 2ab·cos γ;  twierdzenie sinusów: a/sin α = 2R"],
 bl:["Pomylenie sinusa z cosinusem.","Zły znak w II, III i IV ćwiartce.","Zapomniany warunek, że kąt jest ostry, przy obliczaniu cos z jedynki."],
 ws:["Rysuj trójkąt i opisz boki.","Przy trójkątach dowolnych wybierz: znasz dwa boki i kąt między nimi (cosinusów) lub bok i kąt naprzeciw (sinusów)."],
 r:["Wzory sin(α ± β), cos(α ± β), sin 2α, cos 2α.","Równania trygonometryczne: podstawienie t = sin x lub t = cos x, odczyt rozwiązań w zadanym przedziale."]},
{id:"plan",t:"Planimetria",lv:"pr",tp:"plan",
 def:["Podstawowe figury: trójkąt, czworokąty (kwadrat, prostokąt, romb, równoległobok, trapez), koło.","Suma kątów trójkąta to 180°, a czworokąta 360°.","Figury podobne mają stałą skalę k: długości rosną k razy, pola k² razy."],
 wz:["Pitagoras: a² + b² = c²","pole trójkąta ½ah, trapezu (a + b)/2·h, równoległoboku ah, rombu ½ef, koła πr²","kąt wpisany to połowa kąta środkowego opartego na tym samym łuku","twierdzenie Talesa: proste równoległe odcinają proporcjonalne odcinki","twierdzenie o dwusiecznej: |AD|/|DB| = |AC|/|BC|;  kąt między styczną a cięciwą = kąt wpisany oparty na tym łuku","punkty szczególne trójkąta: środek okręgu wpisanego (dwusieczne), opisanego (symetralne), ortocentrum (wysokości), środek ciężkości (środkowe, dzieli je w stosunku 2:1)"],
 bl:["Pomylenie skali podobieństwa dla pól (k²).","Kąt wpisany równy środkowemu.","Zła wysokość w polu trójkąta lub trapezu."],
 ws:["Zrób dokładny rysunek i zaznacz dane.","W trójkątach prostokątnych szukaj trójek pitagorejskich: (3,4,5), (5,12,13), (8,15,17)."],
 r:["Czworokąty wpisane w okrąg (α + γ = 180°) i opisane na okręgu (a + c = b + d). Twierdzenia sinusów i cosinusów oraz pole ½ab·sin γ są już wymagane na podstawie."]},
{id:"ga",t:"Geometria analityczna",lv:"pr",tp:"ga",
 def:["Punkt to para (x, y), a odcinek ma długość i środek.","Prosta ma równanie kierunkowe y = ax + b lub ogólne Ax + By + C = 0.","Okrąg o środku (a, b) i promieniu r: (x − a)² + (y − b)² = r²."],
 wz:["|AB| = √((x₂ − x₁)² + (y₂ − y₁)²)","środek odcinka: ((x₁ + x₂)/2, (y₁ + y₂)/2)","odległość punktu od prostej Ax + By + C = 0: |Ax₀ + By₀ + C|/√(A² + B²)"],
 bl:["Pomylenie znaków współrzędnych środka okręgu: (x − a)² oznacza a, a nie −a.","Pominięcie pierwiastka w długości odcinka.","Złe nachylenie przy prostych prostopadłych."],
 ws:["Zawsze rób szkic w układzie współrzędnych.","Przy okręgu z równania ogólnego dopełnij do kwadratów."],
 r:["Równanie okręgu w postaci ogólnej x² + y² − 2ax − 2by + c = 0, punkty wspólne dwóch okręgów (układ równań), wektory: współrzędne, długość, dodawanie i mnożenie przez liczbę. Odległość punktu od prostej, styczna do okręgu i punkty wspólne prostej z okręgiem lub parabolą oraz symetrie osiowe i środkowa względem początku układu są wymagane już na podstawie."]},
{id:"ster",t:"Stereometria",lv:"pr",tp:"ster",
 def:["Bryły: prostopadłościan, sześcian, graniastosłup, ostrosłup, walec, stożek, kula.","Objętość to ile mieści bryła, pole powierzchni to suma pól jej ścian.","Kąt nachylenia ściany do podstawy mierzymy w przekroju prostopadłym do krawędzi podstawy."],
 wz:["prostopadłościan: V = abc,  P = 2(ab + bc + ca),  przekątna d = √(a² + b² + c²)","graniastosłup i walec: V = P_p·H;  ostrosłup i stożek: V = ⅓P_p·H","walec: P_b = 2πrH;  stożek: P_b = πrl,  l² = r² + H²","kula: V = 4/3·πr³,  P = 4πr²"],
 bl:["Zapomniane ⅓ w objętości ostrosłupa i stożka.","Mylenie wysokości bryły z wysokością ściany bocznej.","Błędne zapisanie kąta (trzeba odnaleźć trójkąt prostokątny w bryle)."],
 ws:["Wyodrębnij z bryły trójkąt prostokątny i licz w nim.","Sprawdzaj jednostki (m, m², m³)."],
 r:["Twierdzenie o prostej prostopadłej do płaszczyzny i o trzech prostych prostopadłych, przekroje sześcianu i ostrosłupów prawidłowych (i ich pola). Na podstawie: kąty między prostą a płaszczyzną, kąt dwuścienny, przekroje prostopadłościanu, objętości brył podobnych (skala k³)."]},
{id:"stat",t:"Statystyka",lv:"pr",tp:"stat",
 def:["Średnia arytmetyczna to suma wartości podzielona przez ich liczbę.","Mediana to środkowa wartość po uporządkowaniu danych (dla parzystej liczby: średnia dwóch środkowych). Dominanta to najczęstsza wartość.","Wariancja σ² to średnia kwadratów odchyleń od średniej, a odchylenie standardowe σ = √σ² (miara rozproszenia); oba parametry są wymagane już na podstawie, także dla danych pogrupowanych.","Wartość oczekiwana to suma iloczynów wartości i prawdopodobieństw, np. średnia wygrana w prostej grze lub loterii (podstawa).","Skala centylowa: wynik na p-tym centylu oznacza, że p% grupy uzyskało wynik niższy lub równy (podstawa)."],
 wz:["x̄ = (x₁ + … + xₙ)/n;  średnia ważona = (w₁x₁ + … + wₙxₙ)/(w₁ + … + wₙ)","σ² = ((x₁ − x̄)² + … + (xₙ − x̄)²)/n,  σ = √σ²","E(X) = x₁p₁ + x₂p₂ + … + xₙpₙ (wartość oczekiwana)"],
 bl:["Liczenie mediany bez uporządkowania danych.","Zapomnienie, że przy tabelach częstości liczymy średnią ważoną.","Pomylenie wariancji z odchyleniem standardowym."],
 ws:["Dla tabel częstości mnóż wartość przez liczność.","Odchylenie standardowe: najpierw średnia, potem odchylenia, ich kwadraty i średnia kwadratów."]},
{id:"kombi",t:"Kombinatoryka i prawdopodobieństwo",lv:"pr",tp:"kombi",
 def:["Prawdopodobieństwo klasyczne: P(A) = |A|/|Ω| przy jednakowo prawdopodobnych wynikach.","Zdarzenie przeciwne: P(A′) = 1 − P(A). Reguła mnożenia: kolejne wybory mnożymy.","Na podstawie liczymy za pomocą reguł mnożenia i dodawania (też łącznie), np. liczby czterocyfrowe z zadanymi cyframi. Wzory na permutacje, wariacje i kombinacje to rozszerzenie."],
 wz:["reguła mnożenia: jeśli pierwszy wybór ma m sposobów, a drugi n, to razem m·n","reguła dodawania: wykluczające się przypadki dodajemy","P(A ∪ B) = P(A) + P(B) − P(A ∩ B)","(rozszerzenie) permutacje n!, wariacje bez powtórzeń n!/(n − k)!, z powtórzeniami nᵏ, kombinacje C(n,k) = n!/(k!(n − k)!)"],
 bl:["Pomylenie wariacji z kombinacjami (rozszerzenie).","Dodawanie zamiast mnożenia wyborów.","Liczenie wyników bez narysowania drzewa lub tabeli."],
 ws:["Zapisz Ω i zdarzenie sprzyjające, zanim obliczysz ułamek.","W zadaniach „co najmniej jeden” użyj zdarzenia przeciwnego."],
 r:["Schemat Bernoulliego: P = C(n,k)pᵏ(1 − p)ⁿ⁻ᵏ.","Prawdopodobieństwo warunkowe P(A|B) = P(A ∩ B)/P(B), twierdzenie o prawdopodobieństwie całkowitym i wzór Bayesa.","Dwumian Newtona: (a + b)ⁿ = Σ C(n,k)aⁿ⁻ᵏbᵏ."]},
{id:"poch",t:"Rachunek różniczkowy",lv:"r",tp:"poch",
 def:["Pochodna f′(x) mierzy tempo zmian funkcji; geometrycznie to współczynnik kierunkowy stycznej.","f′ > 0 oznacza funkcję rosnącą, f′ < 0 malejącą. Ekstremum lokalne: f′(x₀) = 0 i zmiana znaku pochodnej."],
 wz:["(xⁿ)′ = n·xⁿ⁻¹,  (f + g)′ = f′ + g′,  (cf)′ = c·f′","(fg)′ = f′g + fg′,  (f/g)′ = (f′g − fg′)/g²","styczna w x₀: y − f(x₀) = f′(x₀)(x − x₀)","(sin x)′ = cos x,  (cos x)′ = −sin x,  (eˣ)′ = eˣ,  (ln x)′ = 1/x"],
 bl:["Zapomnienie o sprawdzeniu zmiany znaku pochodnej.","Mylenie f′(x₀) z f(x₀).","Pochodna iloczynu to nie iloczyn pochodnych."],
 ws:["W zadaniach optymalizacyjnych zapisz funkcję jednej zmiennej i jej dziedzinę.","Po znalezieniu punktu krytycznego uzasadnij, że to maksimum lub minimum (znak pochodnej)."]},
{id:"gran",t:"Granice",lv:"r",tp:"gran",
 def:["Granica ciągu lim aₙ to liczba, do której zbliżają się wyrazy ciągu dla coraz większego n.","Granica funkcji lim f(x) przy x → a to wartość, do której zbliża się f(x), gdy x zbliża się do a.","Symbol typu 0/0 oznacza, że trzeba przekształcić wyrażenie (skrócić, rozłożyć na czynniki)."],
 wz:["lim 1/n = 0,  lim c = c","granica ilorazu wielomianów (stopnie równe): iloraz współczynników przy najwyższych potęgach","lim (√(n² + kn) − n) = k/2 (mnożenie przez sprzężenie)","suma szeregu geometrycznego |q| < 1: a₁/(1 − q)"],
 bl:["Wstawianie ∞ do wyrażeń jak do zwykłej liczby.","Pominięcie skracania przy 0/0.","Pomylenie granicy z wartością w punkcie."],
 ws:["Dziel licznik i mianownik przez najwyższą potęgę.","Przy różnicy pierwiastków mnóż przez sprzężenie."]}
];

/* nowe działy: wartość bezwzględna i przekształcenia wykresów, dowody geometryczne, przekroje brył */
{const at=PW.findIndex(s=>s.id==="ster")+1;
PW.splice(at,0,
{id:"abs",t:TOP.abs,lv:"pr",tp:"abs",
 def:["Wykres y = |f(x)|: część wykresu nad osią OX zostaje, część pod osią odbijamy symetrycznie względem osi OX. Wartości są zawsze ≥ 0.","Wykres y = f(|x|): część dla x ≥ 0 zostaje, a jej odbicie względem osi OY zastępuje część dla x < 0 (wykres jest symetryczny względem OY).","Wykres y = −f(x) to odbicie względem osi OX, y = f(−x) – względem osi OY, y = f(x − a) + b – przesunięcie o wektor [a, b].","|x − a| to odległość liczby x od a na osi liczbowej; |x − a| = c ma dwa rozwiązania a ± c (dla c > 0)."],
 wz:["|x| = x dla x ≥ 0, |x| = −x dla x < 0","|x − a| < c ⇔ a − c < x < a + c,  |x − a| > c ⇔ x < a − c lub x > a + c","liczba rozwiązań |f(x)| = m: odczytaj, ile razy prosta y = m przecina wykres y = |f(x)|","y = |x − a| + b ma wierzchołek (a, b) i ramiona o nachyleniu ±1"],
 bl:["Odbicie całego wykresu zamiast tylko części pod osią OX.","Przy |x − a| = c pomijanie jednego z dwóch rozwiązań albo brak sprawdzenia warunku c ≥ 0 (dla c < 0 brak rozwiązań).","Przesunięcie w złym kierunku: wykres f(x − 3) jest przesunięty w prawo, nie w lewo."],
 ws:["Zawsze zrób szkic wykresu: liczba rozwiązań równania z parametrem to liczba punktów przecięcia z poziomą prostą y = m.","Równanie z wartością bezwzględną możesz rozwiązać na dwa sposoby: wykresem i algebraicznie (przedziałami) – sprawdź wynik drugą metodą.","Przy nierównościach zapisz odpowiedź w postaci przedziału."],
 r:["Przekształcenia złożone: ||x − a| − b|, |f(x)| − c, |x − a| + |x − b| (funkcja kawałkami liniowa, minimum na odcinku [a, b]).","|f(x)| = m dla funkcji kwadratowej, wykładniczej i homograficznej: policz rozwiązania w zależności od m na szkicu.","Nierówność |f(x)| ≤ g(x) ⇔ −g(x) ≤ f(x) ≤ g(x)."]},
{id:"dow",t:TOP.dow,lv:"pr",tp:"dow",
 def:["Dowód geometryczny to ciąg uzasadnień: zaczynamy od założeń, korzystamy z twierdzeń i dochodzimy do tezy. Każdy krok musi mieć uzasadnienie.","Najczęstsze narzędzia: suma kątów w trójkącie (180°), kąty wierzchołkowe i naprzemianległe, kąt środkowy i wpisany, styczna ⟂ promień, przystawanie i podobieństwo trójkątów.","Rysunek pomaga zauważyć zależności, ale nie jest dowodem – nie wolno czytać własności z rysunku."],
 wz:["kąt wpisany = ½·kąt środkowy oparty na tym samym łuku","czworokąt wpisany w okrąg: suma kątów przeciwległych = 180°","czworokąt opisany na okręgu: a + c = b + d","twierdzenie o odcinkach stycznych: |PA| = |PB|","twierdzenie o dwusiecznej: |AD|/|DB| = |AC|/|CB|"],
 bl:["Wnioskowanie z rysunku (np. „bo wygląda na prostopadłe”).","Brak oznaczeń kątów i odcinków – dowód staje się nieczytelny.","Pominięcie uzasadnienia przejścia, np. brak powołania się na twierdzenie."],
 ws:["Wypisz założenia i tezę jako pierwsze, potem oznacz kąty literami (α, β).","Punkty w arkuszu CKE przyznawane są za kolejne poprawne uzasadnione kroki – zapisuj każdy z nich.","Jeśli nie umiesz skończyć dowodu, napisz część rozumowania: dostaniesz punkty cząstkowe."],
 r:["Czworokąt wpisany i opisany, kąt między styczną a cięciwą, potęga punktu względem okręgu, twierdzenie o dwusiecznej, wzory P = abc/4R, r = P/p."]},
{id:"prz",t:TOP.prz,lv:"pr",tp:"prz",
 def:["Przekrój bryły płaszczyzną to część wspólna bryły i płaszczyzny. Dla wielościanu jest to wielokąt, którego boki leżą na ścianach.","Przekrój osiowy walca to prostokąt, stożka – trójkąt równoramienny, kuli – koło (każdy przekrój kuli jest kołem).","Kąt nachylenia płaszczyzny przekroju do podstawy mierzymy między dwiema prostymi prostopadłymi do krawędzi wspólnej, leżącymi w obu płaszczyznach."],
 wz:["przekątna sześcianu: a√3, przekątna ściany: a√2","przekątna prostopadłościanu: √(a² + b² + c²)","przekrój kuli odległy o d od środka: ρ = √(R² − d²)","przekrój równoległy do podstawy ostrosłupa jest podobny do podstawy; stosunek pól = k²","twierdzenie o trzech prostych prostopadłych"],
 bl:["Nierozpoznanie kształtu przekroju (np. trójkąt zamiast czworokąta).","Błędnie wskazany kąt nachylenia (np. kąt między krawędziami zamiast między wysokościami do krawędzi wspólnej).","Pole przekroju liczone z długości przekątnej bryły zamiast przekątnej przekroju."],
 ws:["Wyznacz, które ściany przecina płaszczyzna, i połącz punkty leżące w tej samej ścianie.","Wprowadź układ współrzędnych albo wypisz trójkąty prostokątne – prawie zawsze wystarcza twierdzenie Pitagorasa.","Przy kącie nachylenia narysuj trójkąt prostokątny z wysokością bryły."],
 r:["Sześcian: przekrój będący sześciokątem foremnym, rombem, trójkątem równobocznym. Walec przecięty płaszczyzną skośną – pole przekroju P = pole rzutu/cos α. Kula wpisana w stożek i ostrosłup – okrąg wpisany w przekrój."]}
);
const add=(id,t)=>PW.find(s=>s.id===id).ws.push(t);
add("fun","Wykresy z wartością bezwzględną i przekształcenia wykresów mają osobny dział: „"+TOP.abs+"”.");
add("plan","Dowody geometryczne – osobny dział „"+TOP.dow+"” z zadaniami w stylu CKE.");
add("ster","Przekroje brył (sześcian, graniastosłupy, ostrosłupy, walec, stożek, kula) – osobny dział „"+TOP.prz+"”.");
}

/* Wzory Viète’a: osobny podrozdział z wyprowadzeniem (wstawiony po „Funkcja kwadratowa”; TOP.viete ustawia viete.js) */
{const at=PW.findIndex(s=>s.id==="kw")+1;
PW.splice(at,0,
{id:"viete",t:TOP.viete,lv:"pr",tp:"viete",
 def:["Wzory Viète’a łączą pierwiastki x₁, x₂ równania kwadratowego ze współczynnikami, bez wyznaczania pierwiastków. Działają, gdy Δ ≥ 0 (pierwiastki rzeczywiste).","Suma pierwiastków to −b/a, iloczyn to c/a. Wyrażenia symetryczne (niezmienne przy zamianie x₁ z x₂) wyrażamy przez S = x₁ + x₂ i P = x₁x₂.","Układanie równania: jeśli znasz pierwiastki, równanie ma postać x² − Sx + P = 0 (po pomnożeniu przez a, jeśli trzeba)."],
 wz:["x₁ + x₂ = −b/a,   x₁ · x₂ = c/a","ax² + bx + c = a(x − x₁)(x − x₂)","x² − (x₁ + x₂)x + x₁x₂ = 0 – równanie o danych pierwiastkach (a = 1)","x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂,   x₁³ + x₂³ = (x₁ + x₂)³ − 3x₁x₂(x₁ + x₂)","1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) = −b/c","(x₁ − x₂)² = (x₁ + x₂)² − 4x₁x₂ = Δ/a²,   |x₁ − x₂| = √Δ/|a|"],
 dv:["Niech x₁, x₂ będą pierwiastkami równania ax² + bx + c = 0 (a ≠ 0). Wtedy ax² + bx + c = a(x − x₁)(x − x₂).","Wymnóżmy nawiasy: a(x − x₁)(x − x₂) = a·x² − a(x₁ + x₂)·x + a·x₁x₂.","Porównujemy współczynniki przy tych samych potęgach x: −a(x₁ + x₂) = b oraz a·x₁x₂ = c.","Stąd x₁ + x₂ = −b/a oraz x₁·x₂ = c/a.","Drugi sposób, z jawnych wzorów x₁,₂ = (−b ± √Δ)/(2a): suma to (−b − √Δ + (−b + √Δ))/(2a) = −b/a, a iloczyn to (b² − Δ)/(4a²) = 4ac/(4a²) = c/a."],
 bl:["Zapomnienie o minusie: suma pierwiastków to −b/a, a nie b/a.","Mylenie wzoru na iloczyn: x₁·x₂ = c/a, nie −c/a.","Liczenie x₁² + x₂² jako S² albo S² + 2P zamiast S² − 2P.","Stosowanie wzorów bez sprawdzenia Δ ≥ 0 (dla Δ < 0 pierwiastków rzeczywistych nie ma).","Przy równaniu bez postaci ogólnej (np. x² = 3x − 1) najpierw przenieś wszystko na jedną stronę."],
 ws:["Najpierw zapisz równanie w postaci ogólnej ax² + bx + c = 0 i odczytaj a, b, c.","Gdy pytanie dotyczy wyrażenia symetrycznego, nie wyznaczaj pierwiastków: policz S i P, a potem podstaw.","Przy zadaniach z parametrem najpierw sprawdź Δ > 0 (dwa różne pierwiastki), dopiero potem warunki na znaki."],
 r:["Warunki na znaki pierwiastków z parametrem m: oba dodatnie ⇔ Δ > 0, x₁ + x₂ > 0, x₁x₂ > 0; oba ujemne ⇔ Δ > 0, x₁ + x₂ < 0, x₁x₂ > 0; różne znaki ⇔ x₁x₂ < 0.","Warunki x₁² + x₂² = k oraz 1/x₁ + 1/x₂ = k prowadzą do równania w m (S i P zależą od m); rozwiązujemy je i sprawdzamy Δ > 0.","Pierwiastki przekształcone (np. x₁ + 3, 1/x₁): najpierw policz nową sumę S′ i iloczyn P′, potem zapisz równanie x² − S′x + P′ = 0."]}
);}
function pwGen(topic,n,seedBase){
 const tps=[...CT.p.filter(t=>t.t===topic).map(t=>({t,l:"p"})),...CT.r.filter(t=>t.t===topic).map(t=>({t,l:"r"}))];
 const seen=new Set(),out=[];
 for(let sd=0;out.length<n&&sd<60;sd++)for(let k=0;k<tps.length&&out.length<n;k++){seedR(seedBase+sd*131+k*17);let it;try{it=tps[k].t.f()}catch(e){continue}if(seen.has(it.q))continue;seen.add(it.q);out.push({q:it.q,a:fm(it.a),s:it.s,l:tps[k].l})}
 return out}
function pwExamples(topic,n,seedBase){
 const o=[...OT.p.filter(t=>t.t===topic).map(t=>({t,l:"p"})),...OT.r.filter(t=>t.t===topic).map(t=>({t,l:"r"}))];const out=[],seen=new Set();
 for(let sd=0;out.length<n&&sd<30&&o.length;sd++)for(let k=0;k<o.length&&out.length<n;k++){seedR(seedBase+sd*71+k*13);let it;try{it=o[k].t.f()}catch(e){continue}if(seen.has(it.q))continue;seen.add(it.q);out.push({q:it.q,a:it.a,s:it.s,l:o[k].l})}
 if(out.length<n){const g=pwGen(topic,n-out.length+6,seedBase+9999).filter(x=>!seen.has(x.q)).slice(0,n-out.length);g.forEach(x=>out.push({q:x.q+" Podaj wynik.",a:x.a,s:x.s,l:x.l}))}
 return out}
let PWcur=null;
function pwInit(){document.getElementById("pwnav").innerHTML=PW.map(s=>`<button data-id="${s.id}" onclick="pwShow('${s.id}')">${s.t}${s.lv==="r"?' <span class="rbadge">R</span>':""}</button>`).join("");pwShow(PW[0].id)}
const pwUl=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
function pwShow(id){const s=PW.find(x=>x.id===id);PWcur=id;
 document.querySelectorAll("#pwnav button").forEach(b=>b.classList.toggle("on",b.dataset.id===id));
 const ex=pwExamples(s.t,3,123000+PW.indexOf(s)*1000),tk=(g=>g.length?g:pwExamples(s.t,6,456000+PW.indexOf(s)*1000))(pwGen(s.t,7,456000+PW.indexOf(s)*1000));
 const lvTxt={pr:"Podstawa i rozszerzenie",p:"Podstawa",r:"Tylko rozszerzenie"}[s.lv];
 document.getElementById("pwbody").innerHTML=`<div class="card"><h2>${s.t} <span class="tag ${s.lv==="r"?"rtag":""}">${lvTxt}</span></h2>
 <h3>Co trzeba wiedzieć</h3>${pwUl(s.def)}
 <h3>Kluczowe wzory</h3>${pwUl(s.wz.map(x=>`<span class="f">${x}</span>`))}
 ${s.dv?`<h3>Wyprowadzenie</h3>${pwUl(s.dv)}`:""}
 <h3>Typowe błędy</h3>${pwUl(s.bl)}
 <h3>Wskazówki do arkuszy</h3>${pwUl(s.ws)}
 ${s.r?`<div class="rbox"><h3>Rozszerzenie</h3>${pwUl(s.r)}</div>`:""}</div>
 <div class="card"><h2>Przykłady krok po kroku</h2>${ex.map((e,i)=>`<div class="ex1"><h3>Przykład ${i+1} ${e.l==="r"?'<span class="tag rtag">R</span>':""}</h3><p>${e.q}</p><ol class="steps">${e.s.map(x=>`<li>${x}</li>`).join("")}</ol><div class="fin"><b>Odpowiedź:</b> ${e.a}</div></div>`).join("")}</div>
 <div class="card"><h2>Sprawdź siebie</h2><p class="mut">Rozwiąż na kartce, potem odsłoń odpowiedź i rozwiązanie.</p>${tk.map((e,i)=>`<div class="ex1"><h3>Zadanie ${i+1} ${e.l==="r"?'<span class="tag rtag">R</span>':""}</h3><p>${e.q}</p><button class="act" onclick="this.nextElementSibling.classList.toggle('show')">Pokaż odpowiedź i rozwiązanie</button><div class="sol"><ol class="steps">${e.s.map(x=>`<li>${x}</li>`).join("")}</ol><div class="fin"><b>Odpowiedź:</b> ${e.a}</div></div></div>`).join("")}</div>`;
 window.scrollTo(0,0)}
