const WZ=[
["Potęgi i pierwiastki",[
["aᵐ·aⁿ = aᵐ⁺ⁿ","Mnożysz potęgi o tej samej podstawie: wykładniki dodajesz. Np. 2³·2⁴=2⁷."],
["aᵐ/aⁿ = aᵐ⁻ⁿ","Dzielisz potęgi o tej samej podstawie: wykładniki odejmujesz."],
["(aᵐ)ⁿ = aᵐⁿ","Potęga potęgi: wykładniki mnożysz."],
["a⁻ⁿ = 1/aⁿ","Ujemny wykładnik oznacza odwrotność, a nie liczbę ujemną. 2⁻³=1/8."],
["a^(1/n) = ⁿ√a","Wykładnik ułamkowy to pierwiastek. a^(1/2)=√a."],
["√(ab)=√a·√b  (dla a,b≥0)","Zakładamy a≥0 i b≥0. Pierwiastek z iloczynu rozbijasz na iloczyn. Służy do wyłączania przed pierwiastek: √50=√25·√2=5√2. Dla sumy takiego wzoru nie ma."]]],
["Wzory skróconego mnożenia",[
["(a+b)² = a²+2ab+b²","Kwadrat sumy. Częsty błąd to pominięcie środkowego wyrazu 2ab."],
["(a−b)² = a²−2ab+b²","Kwadrat różnicy. Taki sam wzór, tylko środkowy wyraz ma minus."],
["a²−b² = (a−b)(a+b)","Różnica kwadratów. Rozkłada wyrażenie na czynniki, np. x²−9=(x−3)(x+3)."],
["(a+b)³ = a³+3a²b+3ab²+b³","Sześcian sumy. Współczynniki 1,3,3,1 to wiersz trójkąta Pascala."],
["a³+b³ = (a+b)(a²−ab+b²)","Suma sześcianów. Używasz przy rozkładzie wielomianów."],["(a−b)³ = a³−3a²b+3ab²−b³","Sześcian różnicy. Znaki naprzemiennie: plus, minus, plus, minus."],["a³−b³ = (a−b)(a²+ab+b²)","Różnica sześcianów. Używasz przy rozkładzie wielomianów."]]],
["Wartość bezwzględna i procenty",[
["|x| = x dla x≥0, −x dla x<0","To odległość liczby od zera na osi, więc nigdy nie jest ujemna. |−5|=5."],
["|x−a| = d  (dla d≥0)","Zakładamy d≥0, bo odległość nie jest ujemna. Oznacza, że x jest oddalone od a o d, czyli x=a−d lub x=a+d."],
["p% z a = a·p/100","Procent z liczby. 20% z 150 to 150·0,2=30."],
["a·(1±p/100)","Zwiększasz lub zmniejszasz liczbę o p%. Podwyżka o 20% to mnożenie przez 1,2, obniżka o 20% przez 0,8."],
["K = K₀·(1+r)ⁿ","Procent składany. Po n okresach kapitał K₀ rośnie o r za każdym razem, a odsetki liczysz od już powiększonej kwoty."]]],
["Logarytmy",[
["logₐb = c ⇔ aᶜ = b","Logarytm to wykładnik, do którego podnosisz a, żeby dostać b. log₂8=3, bo 2³=8. Zakładamy a>0, a≠1, b>0."],
["log(xy) = log x + log y","Logarytm iloczynu to suma logarytmów (przy tej samej podstawie)."],
["log(x/y) = log x − log y","Logarytm ilorazu to różnica logarytmów."],
["log xⁿ = n·log x","Wykładnik potęgi wychodzi przed logarytm."],
["logₐb = log_c b / log_c a","Zmiana podstawy. Przydaje się, gdy podstawy są różne."]]],
["Funkcja liniowa",[
["y = ax + b","Prosta. a to współczynnik kierunkowy (nachylenie), b to punkt przecięcia z osią OY."],
["a = (y₂−y₁)/(x₂−x₁)","Nachylenie prostej przez dwa punkty: o ile rośnie y, gdy x rośnie o 1."],
["kierunkowa: y = ax+b;  ogólna: Ax+By+C = 0","Postać kierunkowa pokazuje nachylenie a i wyraz wolny b. Postać ogólna opisuje każdą prostą, także pionową (x = c). Przejście: y = −(A/B)x − C/B dla B≠0."],["przez dwa punkty: (y−y₁)(x₂−x₁) = (y₂−y₁)(x−x₁)","Równanie prostej przez A(x₁,y₁) i B(x₂,y₂). Działa także dla prostej pionowej, gdy x₁=x₂."],["równoległe: a₁=a₂; prostopadłe: a₁·a₂=−1","Proste równoległe mają to samo nachylenie. Proste prostopadłe mają nachylenia, których iloczyn to −1."]]],
["Funkcja kwadratowa",[
["f(x) = ax²+bx+c","Parabola. Dla a>0 ramiona idą w górę, dla a<0 w dół."],
["Δ = b²−4ac","Delta mówi, ile jest miejsc zerowych: Δ>0 dwa, Δ=0 jedno, Δ<0 żadnego."],
["x₁,₂ = (−b ± √Δ)/(2a)","Wzory na miejsca zerowe, czyli rozwiązania równania ax²+bx+c=0."],
["p = −b/(2a), q = −Δ/(4a)","Wierzchołek paraboli W(p,q). To miejsce największej lub najmniejszej wartości funkcji."],
["f(x) = a(x−x₁)(x−x₂)","Postać iloczynowa. Od razu widać miejsca zerowe."],
["x₁+x₂ = −b/a, x₁·x₂ = c/a","Wzory Viète’a. Pozwalają obliczać wyrażenia z pierwiastków bez ich liczenia, np. x₁²+x₂²=(x₁+x₂)²−2x₁x₂."]]],
["Ciągi",[
["aₙ = a₁+(n−1)r","Ciąg arytmetyczny: każdy wyraz większy od poprzedniego o stałe r. Znasz pierwszy wyraz i różnicę, więc możesz policzyć dowolny."],
["Sₙ = (a₁+aₙ)/2 · n","Suma n pierwszych wyrazów ciągu arytmetycznego: średnia z pierwszego i ostatniego razy liczba wyrazów."],
["aₙ = a₁·qⁿ⁻¹","Ciąg geometryczny: każdy wyraz to poprzedni razy stałe q. Potęga to n−1, a nie n."],
["Sₙ = a₁(1−qⁿ)/(1−q)","Suma n pierwszych wyrazów ciągu geometrycznego (dla q≠1)."],
["S = a₁/(1−q), |q|<1","Suma nieskończonego szeregu geometrycznego. Działa tylko wtedy, gdy |q|<1 (rozszerzenie)."],
["środkowy wyraz: 2b = a+c","Trzy liczby a,b,c są kolejnymi wyrazami ciągu arytmetycznego, gdy b jest średnią z a i c. W geometrycznym jest b²=a·c."]]],
["Trygonometria",[
["sinα = przeciwległa/przeciwprostokątna","W trójkącie prostokątnym: sinus to bok naprzeciw kąta podzielony przez najdłuższy bok."],
["cosα = przyległa/przeciwprostokątna","Cosinus to bok przy kącie podzielony przez najdłuższy bok."],
["tgα = przeciwległa/przyległa = sinα/cosα","Tangens to stosunek boku naprzeciw do boku przy kącie."],
["sin²α+cos²α = 1","Jedynka trygonometryczna. Znając sinus, policzysz cosinus (i odwrotnie)."],
["sin(α±β) = sinα·cosβ ± cosα·sinβ","Sinus sumy i różnicy kątów. Pozwala policzyć np. sin75° jako sin(45°+30°)."],["cos(α±β) = cosα·cosβ ∓ sinα·sinβ","Cosinus sumy i różnicy kątów. Uwaga: znak pośrodku jest przeciwny do znaku w kącie."],["sin2α = 2sinα·cosα","Sinus kąta podwojonego (rozszerzenie)."],
["cos2α = cos²α−sin²α","Cosinus kąta podwojonego (rozszerzenie)."],
["Tabela: 30°, 45°, 60°","sin: ½, √2/2, √3/2. cos: √3/2, √2/2, ½. tg: √3/3, 1, √3. Warto znać na pamięć."]]],
["Geometria płaska",[
["a²+b²=c²","Twierdzenie Pitagorasa. Dotyczy tylko trójkąta prostokątnego, gdzie c to przeciwprostokątna."],
["P = ½·a·h","Pole trójkąta: połowa podstawy razy wysokość opuszczona na tę podstawę."],
["P = ½·a·b·sinγ","Pole trójkąta z dwóch boków i kąta między nimi."],
["P = (a+b)/2·h","Pole trapezu: średnia z podstaw razy wysokość."],["P = a·h, P = a·b·sinγ","Pole równoległoboku: bok razy wysokość na ten bok albo dwa sąsiednie boki razy sinus kąta między nimi."],["P = a·h, P = ½·e·f","Pole rombu: bok razy wysokość albo połowa iloczynu przekątnych e i f (przekątne rombu są prostopadłe)."],
["P = πr², L = 2πr","Pole koła i obwód okręgu."],
["c² = a²+b²−2ab·cosγ","Twierdzenie cosinusów. Uogólnia Pitagorasa na dowolny trójkąt; używasz, gdy znasz dwa boki i kąt między nimi albo trzy boki."],
["a/sinα = 2R","Twierdzenie sinusów. Bok podzielony przez sinus kąta naprzeciw to średnica okręgu opisanego."],
["kąt wpisany = ½ kąta środkowego","Oba oparte na tym samym łuku. Kąt środkowy 80° to kąt wpisany 40°."]]],
["Geometria analityczna",[
["|AB| = √((x₂−x₁)²+(y₂−y₁)²)","Odległość dwóch punktów. To Pitagoras na układzie współrzędnych."],
["S = ((x₁+x₂)/2, (y₁+y₂)/2)","Środek odcinka to średnia współrzędnych końców."],
["(x−a)²+(y−b)² = r²","Okrąg o środku (a,b) i promieniu r."],
["|Ax₀+By₀+C|/√(A²+B²)","Odległość punktu (x₀,y₀) od prostej Ax+By+C=0."]]],
["Stereometria",[
["V = a·b·c","Objętość prostopadłościanu (sześcian: a³)."],
["V = P_p·H","Objętość graniastosłupa i walca: pole podstawy razy wysokość."],
["V = ⅓·P_p·H","Objętość ostrosłupa i stożka: jedna trzecia pola podstawy razy wysokość."],
["V = 4/3·πr³, P = 4πr²","Kula: objętość i pole powierzchni."],
["P_b = 2πrH (walec), P_b = πrl (stożek)","Pole boczne walca to prostokąt o bokach 2πr i H. Pole boczne stożka to wycinek koła: π razy promień podstawy r razy tworząca l (l²=r²+H²)."],["P_c = 2P_p + P_b","Pole całkowite graniastosłupa: dwie podstawy plus pole boczne."]]],
["Statystyka i prawdopodobieństwo",[
["x̄ = (x₁+…+xₙ)/n","Średnia arytmetyczna: suma wszystkich wartości podzielona przez ich liczbę."],
["σ² = ((x₁−x̄)²+…+(xₙ−x̄)²)/n,  σ = √σ²","Wariancja to średnia kwadratów odchyleń od średniej. Odchylenie standardowe σ to jej pierwiastek i mówi, jak bardzo dane są rozrzucone wokół średniej."],["mediana","Środkowa wartość po uporządkowaniu danych. Przy parzystej liczbie danych to średnia dwóch środkowych."],
["P(A) = |A|/|Ω|","Prawdopodobieństwo klasyczne: ilu wyników sprzyja zdarzeniu do wszystkich możliwych. Działa, gdy wyniki są jednakowo prawdopodobne."],
["P(A′) = 1−P(A)","Zdarzenie przeciwne. Często łatwiej policzyć „że nie” niż „że tak”."],
["P(A∪B) = P(A)+P(B)−P(A∩B)","Alternatywa zdarzeń. Odejmujemy część wspólną, bo została policzona dwa razy."],
["P(A|B) = P(A∩B)/P(B)","Prawdopodobieństwo warunkowe: szansa A, gdy wiemy, że zaszło B (rozszerzenie)."],
["C(n,k) = n!/(k!(n−k)!)","Kombinacje: na ile sposobów wybrać k elementów z n, gdy kolejność nie gra roli."],
["n!/(n−k)!","Wariacje bez powtórzeń: wybór k z n, gdy kolejność ma znaczenie."],["nᵏ","Wariacje z powtórzeniami: k miejsc, każde można zapełnić na n sposobów (elementy mogą się powtarzać). Np. kody 3-cyfrowe: 10³."],["Pₙ = n!","Permutacje: liczba sposobów ustawienia n różnych elementów w rzędzie. n! = 1·2·…·n, przy czym 0! = 1."],["(a+b)ⁿ = Σ C(n,k)·aⁿ⁻ᵏ·bᵏ","Dwumian Newtona. Współczynniki C(n,k) to wiersz trójkąta Pascala. Wyraz ogólny: C(n,k)·aⁿ⁻ᵏ·bᵏ."],
["P = C(n,k)·pᵏ·(1−p)ⁿ⁻ᵏ","Schemat Bernoulliego: szansa na dokładnie k sukcesów w n próbach, gdy szansa sukcesu to p (rozszerzenie)."]]],
["Pochodne (rozszerzenie)",[
["(xⁿ)′ = n·xⁿ⁻¹","Pochodna potęgi: wykładnik schodzi na przód, a nowy wykładnik jest o 1 mniejszy."],
["(f+g)′ = f′+g′","Pochodna sumy to suma pochodnych."],
["(f·g)′ = f′g+fg′","Pochodna iloczynu."],
["(f/g)′ = (f′g−fg′)/g²","Pochodna ilorazu."],
["(sin x)′ = cos x,  (cos x)′ = −sin x","Pochodne funkcji trygonometrycznych (x w radianach). Zwróć uwagę na minus przy cosinusie."],["(eˣ)′ = eˣ,  (aˣ)′ = aˣ·ln a","Pochodna funkcji wykładniczej. Funkcja eˣ jest równa własnej pochodnej."],["(ln x)′ = 1/x,  (logₐx)′ = 1/(x·ln a)","Pochodna funkcji logarytmicznej, dla x>0."],["f′>0 rosnąca, f′<0 malejąca","Znak pochodnej mówi, czy funkcja rośnie, czy maleje."],
["f′(x₀)=0 i zmiana znaku","Warunek ekstremum: pochodna zeruje się i zmienia znak (z + na − to maksimum, z − na + to minimum)."],
["y − f(x₀) = f′(x₀)(x − x₀)","Równanie stycznej do wykresu w punkcie x₀."]]]
];

const PEW={
p:[
["Procenty: obniżka, potem podwyżka","Towar kosztował 200 zł. Cenę obniżono o 20%, a potem podniesiono o 20%. Ile kosztuje teraz?","Obniżka o 20% to mnożenie przez 0,8: 200·0,8 = 160 zł.<br>Podwyżka o 20% to mnożenie przez 1,2, ale z nowej ceny: 160·1,2 = 192 zł.<br><b>Odp. 192 zł.</b> Cena nie wraca do 200 zł, bo drugie 20% liczymy od mniejszej kwoty."],
["Procent składany","Wpłacasz 1000 zł na lokatę 5% rocznie. Ile będzie na koncie po 2 latach (odsetki dopisywane co rok)?","Co rok kwotę mnożymy przez 1,05. Po dwóch latach: 1000·1,05² = 1000·1,1025 = 1102,50 zł.<br><b>Odp. 1102,50 zł.</b>"],
["Równanie kwadratowe","Rozwiąż x² − 5x + 6 = 0.","Δ = b² − 4ac = 25 − 24 = 1, więc √Δ = 1.<br>x₁ = (5−1)/2 = 2, x₂ = (5+1)/2 = 3.<br><b>Odp. x = 2 lub x = 3.</b> Sprawdzenie: 2·3=6=c i 2+3=5=−b."],
["Parabola: wierzchołek i miejsca zerowe","Dla f(x) = x² − 4x + 3 podaj miejsca zerowe i najmniejszą wartość funkcji.","Δ = 16 − 12 = 4, więc x = (4±2)/2, czyli x = 1 lub x = 3.<br>Wierzchołek: p = −b/(2a) = 2, q = f(2) = 4 − 8 + 3 = −1.<br>Ramiona w górę (a>0), więc minimum to −1.<br><b>Odp. miejsca zerowe 1 i 3, wartość najmniejsza −1.</b>"],
["Wzór funkcji liniowej","Wykres funkcji liniowej przechodzi przez punkty (1, 3) i (2, 5). Podaj jej wzór.","a = (5−3)/(2−1) = 2.<br>Podstawiamy (1,3) do y = 2x + b: 3 = 2 + b, więc b = 1.<br><b>Odp. y = 2x + 1.</b>"],
["Prosta prostopadła","Wyznacz równanie prostej prostopadłej do y = 2x + 1 i przechodzącej przez punkt (4, 3).","Dla prostopadłych a₁·a₂ = −1, więc a = −1/2.<br>Podstawiamy punkt: 3 = −½·4 + b, czyli 3 = −2 + b, b = 5.<br><b>Odp. y = −½x + 5.</b>"],
["Układ równań","Rozwiąż układ: x + y = 7 oraz x − y = 1.","Dodajemy równania stronami: 2x = 8, więc x = 4.<br>Z pierwszego: y = 7 − 4 = 3.<br><b>Odp. x = 4, y = 3.</b>"],
["Nierówność liniowa","Rozwiąż 3x − 5 < 7.","3x < 12, więc x < 4.<br><b>Odp. x ∈ (−∞, 4).</b> Znak nierówności zmieniasz tylko wtedy, gdy mnożysz lub dzielisz przez liczbę ujemną."],
["Wartość bezwzględna","Rozwiąż |x − 3| = 5.","Odległość x od 3 ma wynosić 5, więc x − 3 = 5 lub x − 3 = −5.<br><b>Odp. x = 8 lub x = −2.</b>"],
["Dziedzina funkcji","Podaj dziedzinę funkcji f(x) = √(x − 2)/(x − 5).","Pod pierwiastkiem nie może być liczby ujemnej: x − 2 ≥ 0, czyli x ≥ 2.<br>Mianownik nie może być zerem: x ≠ 5.<br><b>Odp. D = ⟨2, ∞) \\ {5}.</b>"],
["Potęgi","Oblicz 3⁵ · 3⁻² / 3².","Przy mnożeniu wykładniki dodajemy, przy dzieleniu odejmujemy: 5 + (−2) − 2 = 1.<br><b>Odp. 3¹ = 3.</b>"],
["Pierwiastki","Oblicz √72 − √18.","√72 = √36·√2 = 6√2, √18 = √9·√2 = 3√2.<br>6√2 − 3√2 = 3√2.<br><b>Odp. 3√2.</b>"],
["Wzory skróconego mnożenia","Uprość (x + 3)² − (x − 3)².","(x+3)² = x²+6x+9, (x−3)² = x²−6x+9.<br>Różnica: 12x.<br><b>Odp. 12x.</b>"],
["Logarytmy","Oblicz log₂8 + log₂4.","log₂8 = 3, bo 2³=8. log₂4 = 2, bo 2²=4.<br><b>Odp. 5.</b> Można też: log₂(8·4)=log₂32=5."],
["Ciąg arytmetyczny","W ciągu arytmetycznym a₁ = 3, r = 4. Oblicz a₁₀ i sumę 10 pierwszych wyrazów.","a₁₀ = a₁ + 9r = 3 + 36 = 39.<br>S₁₀ = (3+39)/2 · 10 = 210.<br><b>Odp. a₁₀ = 39, S₁₀ = 210.</b>"],
["Ciąg geometryczny","W ciągu geometrycznym a₁ = 2 i q = 3. Oblicz a₄.","a₄ = 2·3³ = 2·27 = 54.<br><b>Odp. 54.</b> Pamiętaj: potęga to n−1."],
["Prawdopodobieństwo: dwie kostki","Rzucamy dwa razy kostką. Jakie jest prawdopodobieństwo, że suma oczek wynosi 8?","Wszystkich wyników 6·6 = 36.<br>Suma 8: (2,6), (3,5), (4,4), (5,3), (6,2), czyli 5 par.<br><b>Odp. 5/36.</b>"],
["Kombinatoryka","Ile jest liczb dwucyfrowych o różnych cyfrach?","Pierwsza cyfra: 9 sposobów (1–9). Druga: dowolna z 10 oprócz użytej, czyli 9 sposobów.<br>9·9 = 81.<br><b>Odp. 81.</b>"],
["Średnia, mediana, dominanta","Dla danych 2, 3, 3, 5, 7 oblicz średnią, medianę i dominantę.","Średnia: 20/5 = 4.<br>Mediana: środkowa z pięciu, czyli 3.<br>Dominanta: najczęstsza, czyli 3.<br><b>Odp. 4, 3, 3.</b>"],
["Twierdzenie Pitagorasa","Przyprostokątne trójkąta prostokątnego mają 6 i 8. Oblicz przeciwprostokątną.","c² = 36 + 64 = 100, więc c = 10.<br><b>Odp. 10.</b>"],
["Pole trójkąta równoramiennego","Trójkąt równoramienny ma ramiona 13 i podstawę 10. Oblicz jego pole.","Wysokość na podstawę dzieli ją na dwie części po 5. Z Pitagorasa h² = 13² − 5² = 169 − 25 = 144, więc h = 12.<br>P = ½·10·12 = 60.<br><b>Odp. 60.</b>"],
["Odległość i środek odcinka","Dla A(1,2) i B(4,6) oblicz długość odcinka AB i jego środek.","|AB| = √((4−1)²+(6−2)²) = √(9+16) = 5.<br>Środek: ((1+4)/2, (2+6)/2) = (2,5; 4).<br><b>Odp. |AB| = 5, S = (2,5; 4).</b>"],
["Trygonometria","W trójkącie prostokątnym sinα = 3/5. Oblicz cosα.","cos²α = 1 − 9/25 = 16/25. Kąt ostry, więc cosα > 0.<br><b>Odp. cosα = 4/5.</b>"],
["Kąty w okręgu","Kąt środkowy oparty na łuku ma 80°. Ile ma kąt wpisany oparty na tym samym łuku?","Kąt wpisany to połowa kąta środkowego opartego na tym samym łuku.<br><b>Odp. 40°.</b>"],
["Sześcian","Krawędź sześcianu ma 4. Oblicz objętość i pole powierzchni całkowitej.","V = 4³ = 64.<br>Sześcian ma 6 ścian po 16: P = 6·16 = 96.<br><b>Odp. V = 64, P = 96.</b>"]
],
r:[
["Równanie z parametrem","Dla jakich m równanie x² − 2mx + m + 2 = 0 ma dwa różne pierwiastki rzeczywiste?","Dwa różne pierwiastki, gdy Δ > 0.<br>Δ = 4m² − 4(m+2) = 4(m² − m − 2) = 4(m−2)(m+1).<br>Rozwiązujemy (m−2)(m+1) > 0: parabola ramionami w górę, więc poza miejscami zerowymi.<br><b>Odp. m ∈ (−∞, −1) ∪ (2, ∞).</b>"],
["Wzory Viète’a","Równanie x² − 5x + 3 = 0 ma pierwiastki x₁, x₂. Oblicz x₁² + x₂².","Viète: x₁ + x₂ = 5, x₁·x₂ = 3. Δ = 25 − 12 > 0, więc pierwiastki istnieją.<br>x₁² + x₂² = (x₁+x₂)² − 2x₁x₂ = 25 − 6 = 19.<br><b>Odp. 19.</b>"],
["Rozkład wielomianu","Rozwiąż x³ − 2x² − 5x + 6 = 0.","Szukamy pierwiastka wśród dzielników wyrazu wolnego (±1, ±2, ±3, ±6). W(1) = 1 − 2 − 5 + 6 = 0.<br>Dzielimy przez (x−1): x³−2x²−5x+6 = (x−1)(x² − x − 6) = (x−1)(x−3)(x+2).<br><b>Odp. x = 1, x = 3 lub x = −2.</b>"],
["Nierówność wymierna","Rozwiąż (x + 1)/(x − 2) > 0.","Iloraz jest dodatni, gdy licznik i mianownik mają ten sam znak, czyli (x+1)(x−2) > 0 przy x ≠ 2.<br>Parabola ramionami w górę, więc poza miejscami zerowymi −1 i 2.<br><b>Odp. x ∈ (−∞, −1) ∪ (2, ∞).</b>"],
["Równanie logarytmiczne","Rozwiąż log₂(x+1) + log₂(x−1) = 3.","Dziedzina: x+1>0 i x−1>0, czyli x>1.<br>Łączymy: log₂((x+1)(x−1)) = 3, więc x² − 1 = 2³ = 8, x² = 9.<br>x = 3 lub x = −3, ale −3 nie należy do dziedziny.<br><b>Odp. x = 3.</b>"],
["Granica ciągu","Oblicz lim (3n² + n)/(2n² − 1) przy n→∞.","Dzielimy licznik i mianownik przez n²: (3 + 1/n)/(2 − 1/n²).<br>Gdy n→∞, 1/n→0 i 1/n²→0, więc zostaje 3/2.<br><b>Odp. 3/2.</b>"],
["Szereg geometryczny","Oblicz sumę 1 + 1/2 + 1/4 + 1/8 + …","To ciąg geometryczny z a₁ = 1 i q = ½. Ponieważ |q| < 1, suma istnieje.<br>S = a₁/(1−q) = 1/(1−½) = 2.<br><b>Odp. 2.</b>"],
["Styczna do wykresu","Wyznacz równanie stycznej do wykresu f(x) = x² w punkcie o x₀ = 2.","f′(x) = 2x, więc f′(2) = 4 to współczynnik kierunkowy. f(2) = 4.<br>y − 4 = 4(x − 2), czyli y = 4x − 4.<br><b>Odp. y = 4x − 4.</b>"],
["Ekstrema funkcji","Wyznacz ekstrema f(x) = x³ − 3x.","f′(x) = 3x² − 3 = 3(x−1)(x+1), zeruje się w x = ±1.<br>Dla x<−1: f′>0; dla −1<x<1: f′<0; dla x>1: f′>0.<br>W x=−1 zmiana + na −: maksimum f(−1)=2. W x=1 zmiana − na +: minimum f(1)=−2.<br><b>Odp. max 2, min −2.</b>"],
["Optymalizacja","Suma dwóch liczb wynosi 10. Dla jakich liczb suma ich kwadratów jest najmniejsza?","Liczby x i 10 − x. S(x) = x² + (10−x)² = 2x² − 20x + 100.<br>To parabola ramionami w górę, minimum w wierzchołku: x = 20/4 = 5. S(5) = 50.<br><b>Odp. 5 i 5, suma kwadratów 50.</b>"],
["Równanie trygonometryczne","Rozwiąż sin x = ½.","sin x = ½ dla x = π/6 oraz x = π − π/6 = 5π/6 w jednym okresie.<br><b>Odp. x = π/6 + 2kπ lub x = 5π/6 + 2kπ, k ∈ ℤ.</b>"],
["Równanie z kątem podwojonym","Rozwiąż sin2x = cosx dla x ∈ ⟨0, 2π⟩.","sin2x = 2sinx·cosx, więc 2sinx·cosx − cosx = 0, czyli cosx(2sinx − 1) = 0.<br>cosx = 0: x = π/2 lub 3π/2. sinx = ½: x = π/6 lub 5π/6.<br><b>Odp. x ∈ {π/6, π/2, 5π/6, 3π/2}.</b>"],
["Twierdzenie cosinusów","W trójkącie boki a = 5, b = 7, kąt między nimi 60°. Oblicz trzeci bok.","c² = 25 + 49 − 2·5·7·cos60° = 74 − 70·½ = 39.<br><b>Odp. c = √39.</b>"],
["Okrąg","Podaj środek i promień okręgu x² + y² − 6x + 4y − 12 = 0.","Dopełniamy do kwadratów: (x²−6x+9) + (y²+4y+4) = 12 + 9 + 4 = 25.<br>(x−3)² + (y+2)² = 25.<br><b>Odp. S(3, −2), r = 5.</b>"],
["Prawdopodobieństwo warunkowe","Rzucamy kostką. A: wypadło więcej niż 3 oczka. B: wypadła liczba parzysta. Oblicz P(A|B).","P(B) = 3/6 (2,4,6). A∩B = {4,6}, więc P(A∩B) = 2/6.<br>P(A|B) = (2/6)/(3/6) = 2/3.<br><b>Odp. 2/3.</b>"],
["Schemat Bernoulliego","Rzucamy 3 razy monetą. Jakie jest prawdopodobieństwo dokładnie dwóch orłów?","C(3,2)·(½)²·(½)¹ = 3·⅛.<br><b>Odp. 3/8.</b>"],
["Kombinacje","Na ile sposobów można wybrać 3-osobową delegację z 8 osób?","Kolejność nie ma znaczenia, więc C(8,3) = 8!/(3!·5!) = (8·7·6)/(3·2·1) = 56.<br><b>Odp. 56.</b>"],
["Dowód nierówności","Udowodnij, że dla dowolnych liczb rzeczywistych a, b zachodzi a² + b² ≥ 2ab.","Przenosimy wszystko na lewą stronę: a² − 2ab + b² ≥ 0.<br>To (a − b)² ≥ 0, a kwadrat liczby rzeczywistej nie jest ujemny. Nierówność prawdziwa. ∎"]
]};

document.getElementById("wz").innerHTML=WZ.map(g=>`<div class="card"><h3>${g[0]}</h3>`+g[1].map(w=>`<div class="wzr"><span class="f">${w[0]}</span><div class="ex">${w[1]}</div></div>`).join("")+`</div>`).join("");

let lvl="p";
function renderPew(){
  document.getElementById("pew").innerHTML=PEW[lvl].map((p,i)=>`<div class="card"><h3>${i+1}. ${p[0]}</h3><p>${p[1]}</p><button class="act" onclick="this.nextElementSibling.classList.toggle('show')">Pokaż rozwiązanie</button><div class="sol">${p[2]}</div></div>`).join("");
  document.getElementById("lp").classList.toggle("on",lvl==="p");
  document.getElementById("lr").classList.toggle("on",lvl==="r");
}
function setLvl(l){lvl=l;renderPew()}
renderPew();
