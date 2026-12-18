/* gluk5.js: pewniaki (po 4 na kategorię i poziom) z nowych kategorii: złożenia, monotoniczność, prosta i parabola, układy kwadratowe */
(()=>{
const defs={p:[["moc","Monotoniczność ciągu",[0,4,6,10]],["par","Prosta i parabola",[0,2,4,8]]],
 r:[["cmp","Złożenie funkcji",[0,2,3,6]],["mof","Monotoniczność funkcji",[0,1,3,9]],["moc","Monotoniczność ciągu",[0,1,2,7]],["par","Prosta i parabola",[0,1,3,7]],["ukl","Układ równań",[0,1,2,7]]]};
TOPICS.unshift(...[["moc","Monotoniczność ciągu"],["par","Prosta i parabola"],["cmp","Złożenie funkcji"],["mof","Monotoniczność funkcji"],["ukl","Układ równań"]].map(d=>[TOP[d[0]],new RegExp("^"+d[1])]));
["p","r"].forEach(L=>defs[L].forEach(([k,pre,idx])=>{
 const tp=OT[L].filter(t=>t.t===TOP[k]);
 idx.forEach((i,n)=>{const tpl=tp[i%tp.length];if(!tpl)return;seedR(9001+n*137+(L==="r"?19:5));
  let it;try{it=tpl.f()}catch(e){console.error("gluk5",e.message);return}
  const title=`${pre}: ${String(it.q).replace(/<[^>]*>/g,"").replace(/&[a-z]+;/g," ").split(/[.?]/)[0].slice(0,52).trim()}…`;
  PEW[L].push([title,it.q,it.s.join("<br>")+`<br><b>Odp. ${it.a}</b>`]);
 });
}));
})();

/* Powtórki: nowe działy */
{const ins=(after,...s)=>{PW.splice(PW.findIndex(x=>x.id===after)+1,0,...s)};
ins("fun",
{id:"cmp",t:TOP.cmp,lv:"r",tp:"cmp",
 def:["Złożenie funkcji f∘g to funkcja (f∘g)(x) = f(g(x)): najpierw działa g (funkcja wewnętrzna), potem f (zewnętrzna).","Dziedzina f∘g: wszystkie x z dziedziny g, dla których g(x) należy do dziedziny f.","Złożenie nie jest przemienne: na ogół f∘g ≠ g∘f. Jest łączne: (f∘g)∘h = f∘(g∘h)."],
 wz:["(f∘g)(x) = f(g(x)),  (g∘f)(x) = g(f(x))","D(f∘g) = {x ∈ D(g): g(x) ∈ D(f)}","f(x) = ax + b, g(x) = cx + d ⇒ (f∘g)(x) = acx + ad + b","(f∘f)(x) = f(f(x))"],
 bl:["Odwrócona kolejność: f∘g oznacza „najpierw g”, nie „najpierw f”.","Wyznaczanie dziedziny dopiero ze wzoru po uproszczeniu (np. √(x²) = |x|, a nie x; skrócenie mianownika gubi punkt).","Podstawianie g(x) do f w miejsce złej zmiennej: f(g(x)), a nie f(x)·g(x)."],
 ws:["Wzór złożenia zapisz w jednym kroku: w f(x) w miejsce x wpisz cały nawias z g(x).","Dziedzinę ustalaj zawsze przed uproszczeniem wzoru.","Sprawdź wynik w jednym punkcie: policz g(x₀), a potem f(g(x₀)), i porównaj ze wzorem."],
 r:["Wyznaczanie g, gdy znane są f i f∘g (oraz f, gdy znane g i f∘g).","Liczba rozwiązań równań typu |x − a| = f(g(x)) odczytana z wykresu złożenia.","Równanie f∘g = g∘f dla funkcji liniowych i kwadratowych."]},
{id:"mof",t:TOP.mof,lv:"r",tp:"mof",
 def:["Funkcja f jest rosnąca w zbiorze A, gdy dla dowolnych x₁ < x₂ z A zachodzi f(x₁) < f(x₂). Malejąca: f(x₁) > f(x₂).","Dowód z definicji: bierzemy dowolne x₁ < x₂ z danego zbioru, obliczamy różnicę f(x₂) − f(x₁), przekształcamy do postaci iloczynu i badamy jej znak.","Aby wykazać, że funkcja nie jest monotoniczna, wystarczy jeden kontrprzykład (dwie pary argumentów)."],
 wz:["f(x₂) − f(x₁) > 0 dla x₁ < x₂ ⇒ f rosnąca","x₂² − x₁² = (x₂ − x₁)(x₂ + x₁)","x₂³ − x₁³ = (x₂ − x₁)(x₂² + x₁x₂ + x₁²)","1/x₂ − 1/x₁ = (x₁ − x₂)/(x₁x₂)","√x₂ − √x₁ = (x₂ − x₁)/(√x₂ + √x₁)"],
 bl:["Sprawdzenie dwóch liczbowych przykładów zamiast dowodu dla dowolnych x₁ < x₂.","Pominięcie założenia x₁ < x₂ przy ocenie znaku (x₂ − x₁) > 0.","Zła ocena znaku czynnika, np. x₁ + x₂ w przedziale, który zawiera liczby obu znaków."],
 ws:["Zawsze napisz: „Niech x₁, x₂ ∈ A i x₁ < x₂”, a na końcu wniosek słowny.","Czynnik x₂ − x₁ jest dodatni; resztę zbadaj na całym zbiorze A.","Funkcję kwadratową badaj osobno na każdym z przedziałów wyznaczonych wierzchołkiem."],
 r:["Funkcje z parametrem: dla jakich m funkcja jest rosnąca (warunek na współczynniki lub na przedział).","Funkcje x + k/x i x|x|: monotoniczność w przedziałach."]}
);
ins("ciagi",
{id:"moc",t:TOP.moc,lv:"pr",tp:"moc",
 def:["Ciąg (aₙ) jest rosnący, gdy aₙ₊₁ − aₙ > 0 dla każdego n; malejący, gdy aₙ₊₁ − aₙ < 0; stały, gdy aₙ₊₁ − aₙ = 0; niemalejący (≥ 0) i nierosnący (≤ 0).","Badanie z definicji: zapisujemy aₙ₊₁ (podstawiamy n + 1 w miejsce n), obliczamy różnicę aₙ₊₁ − aₙ i oceniamy jej znak dla wszystkich n ∈ ℕ₊.","Dla ciągu o wyrazach dodatnich można porównać iloraz aₙ₊₁/aₙ z 1."],
 wz:["aₙ₊₁ − aₙ > 0 ⇒ ciąg rosnący","dla ciągu arytmetycznego: aₙ₊₁ − aₙ = r","dla ciągu geometrycznego (a₁ > 0): rośnie, gdy q > 1; maleje, gdy 0 < q < 1","aₙ = n² − kn: aₙ₊₁ − aₙ = 2n + 1 − k"],
 bl:["Obliczenie kilku pierwszych wyrazów i uogólnienie wniosku na wszystkie n.","Błędne podstawienie: aₙ₊₁ to nie aₙ + 1.","Brak uwzględnienia, że n ≥ 1 (ocena znaku dla wszystkich n, a nie tylko dużych)."],
 ws:["Przy ułamkach sprowadź aₙ₊₁ − aₙ do wspólnego mianownika.","Ciąg o zmieniających się znakach (−1)ⁿ nie jest monotoniczny – podaj dwa kolejne wyrazy jako kontrprzykład.","Przy parametrze ustal, dla którego n różnica jest najmniejsza (zwykle n = 1)."],
 r:["Ciągi z silnią i potęgą: iloraz aₙ₊₁/aₙ i porównanie z 1.","Ciągi rosnące od pewnego miejsca; ciąg ograniczony i monotoniczny ma granicę."]}
);
ins("ga",
{id:"par",t:TOP.par,lv:"pr",tp:"par",
 def:["Punkty wspólne prostej y = mx + n i paraboli y = ax² + bx + c to rozwiązania układu równań. Podstawiamy y z równania prostej do równania paraboli.","Otrzymujemy równanie kwadratowe: ax² + (b − m)x + (c − n) = 0. Liczba jego rozwiązań (Δ) to liczba punktów wspólnych.","Δ > 0 – prosta jest sieczna (dwa punkty), Δ = 0 – styczna (jeden punkt), Δ < 0 – prosta omija parabolę."],
 wz:["ax² + (b − m)x + (c − n) = 0,  Δ = (b − m)² − 4a(c − n)","x₁ + x₂ = −(b − m)/a,  x₁·x₂ = (c − n)/a","długość cięciwy: |AB| = √(1 + m²)·|x₂ − x₁|","środek cięciwy: x_S = (x₁ + x₂)/2, y_S = m·x_S + n"],
 bl:["Odejmowanie równań w złej kolejności i błąd znaku w (b − m).","Przyjęcie, że prosta pionowa x = k jest postaci y = mx + n (ma zawsze dokładnie jeden punkt wspólny z parabolą).","Podanie tylko odciętych punktów wspólnych bez obliczenia drugiej współrzędnej."],
 ws:["Zrób szkic: prosta i parabola pokażą, ile punktów wspólnych można się spodziewać.","Prosta pozioma y = n ma z parabolą punkt styczności tylko w wierzchołku.","Zadania z parametrem: zapisz Δ jako wyrażenie z parametrem i rozwiąż nierówność."],
 r:["Styczna do paraboli przez punkt: warunek Δ = 0 względem współczynnika kierunkowego (lub pochodna).","Pole trójkąta z wierzchołkiem paraboli i punktami przecięcia z prostą; najbliższy punkt paraboli od prostej (styczna równoległa)."]},
{id:"ukl",t:TOP.ukl,lv:"r",tp:"ukl",
 def:["Układ równań z równaniem drugiego stopnia (okrąg, parabola, hiperbola) rozwiązujemy metodą podstawiania: z równania liniowego wyznaczamy jedną niewiadomą i wstawiamy do drugiego.","Dla dwóch okręgów: odejmujemy równania stronami – kwadraty się redukują i dostajemy równanie prostej (oś potęgowa), a potem podstawiamy.","Układy symetryczne rozwiązujemy przez sumę i iloczyn: x, y są pierwiastkami równania t² − (x + y)t + xy = 0."],
 wz:["(x − a)² + (y − b)² = r² – okrąg o środku (a, b) i promieniu r","x² + y² = (x + y)² − 2xy,  x² − y² = (x − y)(x + y)","dwa okręgi mają punkt wspólny, gdy |r₁ − r₂| ≤ d ≤ r₁ + r₂ (d – odległość środków)","prosta kx − y + m = 0 jest styczna do okręgu x² + y² = r², gdy |m|/√(k² + 1) = r"],
 bl:["Zgubienie jednej z par rozwiązań (po znalezieniu x zapomina się o drugim znaku).","Podstawienie bez sprawdzenia dziedziny (np. x ≠ 0 dla xy = p).","Pomylenie rozwiązań układu (pary liczb) z rozwiązaniami równania kwadratowego (liczby)."],
 ws:["Szkic okręgu i prostej pokazuje, ile rozwiązań masz znaleźć.","Podaj rozwiązania jako pary uporządkowane (x, y) i sprawdź każdą w obu równaniach.","W zadaniach z parametrem zapisz warunek na Δ równania po podstawieniu."]}
);
const add=(id,t)=>PW.find(s=>s.id===id).ws.push(t);
add("fun","Złożenia funkcji i dowód monotoniczności z definicji mają osobne działy: „"+TOP.cmp+"” i „"+TOP.mof+"” (rozszerzenie).");
add("ciagi","Badanie monotoniczności ciągu z różnicy aₙ₊₁ − aₙ – dział „"+TOP.moc+"”.");
add("ga","Punkty wspólne prostej i paraboli oraz układy równań z okręgiem – działy „"+TOP.par+"” i „"+TOP.ukl+"”.");
}
