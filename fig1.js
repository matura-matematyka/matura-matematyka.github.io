/* fig1.js: rysunki do zadań zapisanych na stałe (Pewniaki, Prawda/Fałsz, zadania klasyczne w zamkniętych i otwartych). */
(function(){
const C=D.C,n=D.num,co=FG.co,PI=Math.PI;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const pif=v=>{const k=Math.round(v/(PI/6));if(k===0)return"0";const g=gcd(k,6),a=k/g,d=6/g;return(a===1?"":a)+"π"+(d===1?"":"/"+d)};
const INF=Infinity;
const cv=(f,xr,yr,o)=>FG.curve(f,xr,yr,o);
/* wykres pojedynczej funkcji z opcjonalnymi punktami [x,y,etykieta] */
function G(f,xr,yr,pts,alt,o){const P=cv(f,xr,yr,o);(pts||[]).forEach(p=>P.pt(p[0],p[1],p[2]===undefined?co(p[0],p[1]):p[2],p[3]||{}));return P.out(alt)}
function plane(pts,o){o=o||{};const P=FG.pl(pts,Object.assign({m:1,eq:1},o.pl||{}));P.grid().axes();return P}
function pts2(P,list){list.forEach(p=>P.pt(p[0],p[1],p[2],p[3]))}
function coin(depth){const mk=(d,pre)=>{if(d===depth)return{};const k=["O","R"].map(c=>{const t=mk(d+1,pre+c);t.e="1/2";t.l=d+1===depth?pre+c:c;return t});return{k}};const r=mk(0,"");r.l="";return D.tree(r,{alt:`Drzewo ${depth}-krotnego rzutu monetą: w każdym rzucie orzeł (O) lub reszka (R), każdy z prawdopodobieństwem 1/2`,gap:depth>=3?28:40})}
const wallRect=FG.rectWall;
function cubeDiag(){const P=D.box(1,1,1,{a:"a",b:"a",c:"a"},{});const V=[D.pr(0,0,0),D.pr(1,1,0),D.pr(1,1,1)];P.seg(...V[0],...V[2],{c:C.g,w:2});P.seg(...V[0],...V[1],{c:C.g,w:2,dash:1});P.ang(...V[0],...V[1],...V[2],"α",{r:30,lr:12});return P.out("Sześcian o krawędzi a z zaznaczoną przekątną sześcianu, przekątną podstawy i kątem α między nimi")}
function pyrAlpha(){const P=D.pyr(4,Math.sqrt(8),{a:"4",al:"α"},{});return P.out("Ostrosłup prawidłowy czworokątny o wszystkich krawędziach długości 4; α to kąt nachylenia krawędzi bocznej do płaszczyzny podstawy")}
function net(){const x=2.4,L=12,P=D.geo([[0,0],[L,L]],{w:330,h:330,pad:30}),c=[[x,0],[L-x,0],[L-x,x],[L,x],[L,L-x],[L-x,L-x],[L-x,L],[x,L],[x,L-x],[0,L-x],[0,x],[x,x]];
 P.poly(c,{fill:"rgba(110,168,255,.12)"});[[0,0],[L-x,0],[L-x,L-x],[0,L-x]].forEach(p=>P.poly([[p[0],p[1]],[p[0]+x,p[1]],[p[0]+x,p[1]+x],[p[0],p[1]+x]],{c:C.ax,dash:1,w:1.3}));
 P.px(P.X(x/2),P.Y(x/2)+4,"x",{c:C.g,b:1});P.px(P.X(L/2),P.Y(0)+18,"12",{c:C.g,b:1});P.px(P.X(0)-10,P.Y(L/2)+4,"12",{c:C.g,b:1,a:"end"});
 return P.out("Kwadratowy karton o boku 12; w rogach zaznaczono wycinane kwadraty o boku x (linie przerywane)")}
function circleXY(R,pt,tan,alt){const e=Math.ceil(R)+1,P=D.plot({x0:-e,x1:e,y0:-e,y1:e,eq:1,w:320,h:320,tx:FG.stp(2*e),ty:FG.stp(2*e)});P.grid().axes().circ(0,0,R,{});
 if(pt){P.seg(0,0,pt[0],pt[1],{c:C.ax,dash:1});P.pt(0,0,"O",{dx:-6,dy:14,a:"end",r:3}).pt(pt[0],pt[1],"P"+co(pt[0],pt[1]),{dx:8,dy:-8})}
 if(tan)P.line(-3/4,25/4,{c:C.g});return P.out(alt)}
function isoTri(){const P=FG.shape([[0,0],[10,0],[5,12]],{names:["A","B","C"],sides:["10","13","13"]});P.seg(5,0,5,12,{c:C.g,dash:1,w:1.6});P.rang(5,0,10,0,5,12);P.px(P.X(5)+10,P.Y(6)+4,"h",{c:C.g,b:1,a:"start"});return P.out("Trójkąt równoramienny o podstawie 10 i ramionach 13 z wysokością h poprowadzoną na podstawę")}
function ladder(){const P=FG.shape([[0,0],[3,0],[0,4]],{sides:["3","5","h"]});P.rang(0,0,3,0,0,4);P.ang(3,0,0,0,0,4,"α",{r:24,lr:14});P.seg(0,0,0,4.7,{c:C.ax,w:4});return P.out("Drabina o długości 5 oparta o pionową ścianę; dolny koniec stoi 3 od ściany")}
function trigTri(){const P=FG.shape([[0,0],[4,0],[4,3]],{names:["A","C","B"],sides:["4","3","5"]});P.rang(4,0,0,0,4,3);P.ang(0,0,4,0,4,3,"α",{r:26,lr:14});return P.out("Trójkąt prostokątny o bokach 3, 4 i 5; kąt α leży naprzeciw boku długości 3")}
function thales(){const t=26*PI/180,u=[Math.cos(t),Math.sin(t)],O=[0,0],A=[4,0],B=[10,0],Cc=[6*u[0],6*u[1]],Dd=[15*u[0],15*u[1]];
 const P=D.geo([O,B,Dd,[15,0]],{w:420,h:220,pad:30});P.seg(0,0,15,0,{c:C.f});P.seg(0,0,...Dd,{c:C.f});P.seg(...A,...Cc,{c:C.g,w:2});P.seg(...B,...Dd,{c:C.g,w:2});
 [["O",O,[-9,16]],["A",A,[0,18]],["B",B,[0,18]],["C",Cc,[-12,-4]],["D",Dd,[-4,-10]]].forEach(([s,p,d])=>P.pt(p[0],p[1],s,{dx:d[0],dy:d[1],a:"middle",c:C.f,r:3}));
 P.side(...O,...A,"4",{k:-12,c:C.ink});P.side(...A,...B,"6",{k:-12,c:C.mut});P.side(...O,...Cc,"6",{k:12});P.side(...Cc,...Dd,"?",{k:12,c:C.g});
 return P.out("Kąt o wierzchołku O przecięty prostymi równoległymi AC i BD. Na jednym ramieniu |OA| = 4, |OB| = 10, na drugim |OC| = 6; szukane |OD|")}
function polyline(pts,xr,yr,alt,extra){const P=FG.pl(pts,{m:1,eq:1});P.grid().axes().poly(pts,{open:1,c:C.f,w:2.4});pts.forEach(p=>P.pt(p[0],p[1],co(p[0],p[1]),{dx:7,dy:-9}));return P.out(alt)}
const bact=()=>{const P=D.plot({x0:0,x1:4.8,y0:0,y1:9000,tx:1,ty:2000,w:380,h:270,xn:"t",yn:"N",L:42});P.grid().axes().fn(t=>500*Math.pow(2,t),{c:C.f});[0,1,2,3].forEach(t=>P.pt(t,500*Math.pow(2,t),String(500*Math.pow(2,t)),{dx:6,dy:-8}));P.pt(4,8000,"?",{hollow:1,dx:-8,dy:-8,a:"end"});return P.out("Wykres liczby bakterii N po t godzinach: 500, 1000, 2000, 4000, a dla t = 4 szukana wartość")};
const sums=()=>{const P=D.plot({x0:0,x1:9,y0:0,y1:2.4,tx:1,ty:0.5,w:380,h:260,xn:"n",yn:"Sₙ"});P.grid().axes().hl(2,{c:C.ok});for(let k=1;k<=8;k++)P.pt(k,2-Math.pow(2,1-k),"",{r:3.4});P.txt(8.8,2,"y = 2",{dy:-8,a:"end",c:C.ok});return P.out("Sumy częściowe Sₙ szeregu 1 + 1/2 + 1/4 + … dla n = 1, …, 8: rosną i zbliżają się do prostej y = 2")};
const trig=(fs,pts,hl,alt)=>{const P=D.plot({x0:0,x1:6.6,y0:-1.4,y1:1.4,w:420,h:240,tx:PI/2,ty:0.5,xt:[PI/2,PI,3*PI/2,2*PI],yt:[-1,-0.5,0.5,1],xf:pif,L:34});P.grid().axes();fs.forEach((f,i)=>P.fn(f,{c:[C.f,C.g][i]}));(hl||[]).forEach(h=>P.hl(h,{c:C.ok}));pts.forEach(p=>P.pt(p[0],p[1],p[2],p[3]));return P.out(alt)};
const A2=(a,b,c)=>[a,b,c];
const F={};
const sol=(a)=>a;
/* ===== PEWNIAKI: podstawa ===== */
F.p={
"Procenty: obniżka, potem podwyżka":{s:()=>D.bars([200,160,192],["cena początkowa","po obniżce","po podwyżce"],{fmt:v=>v+" zł",step:50,alt:"Diagram słupkowy cen: 200 zł, po obniżce 160 zł, po podwyżce 192 zł"})},
"Równanie kwadratowe":{s:()=>G(x=>x*x-5*x+6,[-1,6],[-2,8],[[2,0],[3,0]],"Parabola y = x² − 5x + 6 przecinająca oś OX w punktach (2, 0) i (3, 0)")},
"Parabola: wierzchołek i miejsca zerowe":{s:()=>G(x=>x*x-4*x+3,[-1,5],[-2,6],[[1,0],[3,0],[2,-1,"W(2, −1)",{dx:8,dy:16}]],"Parabola y = x² − 4x + 3 z miejscami zerowymi 1 i 3 oraz wierzchołkiem W(2, −1)")},
"Wzór funkcji liniowej":{q:()=>FG.lineThrough(1,3,2,5)},
"Prosta prostopadła":{q:()=>{const P=plane([[-1,-1],[6,9]]);P.line(2,1,{c:C.f});P.pt(4,3,"(4, 3)");return P.out("Prosta y = 2x + 1 i punkt (4, 3) w układzie współrzędnych")},s:()=>{const P=plane([[-1,-1],[8,9]]);P.line(2,1,{c:C.f}).line(-0.5,5,{c:C.g});P.pt(4,3,"(4, 3)");return P.out("Prosta y = 2x + 1 (niebieska) i prostopadła do niej prosta y = −x/2 + 5 (żółta) przechodząca przez punkt (4, 3)")}},
"Układ równań":{s:()=>{const P=plane([[-1,-3],[8,8]]);P.line(-1,7,{c:C.f}).line(1,-1,{c:C.g}).pt(4,3,"(4, 3)");return P.out("Proste x + y = 7 i x − y = 1 przecinają się w punkcie (4, 3)")}},
"Nierówność liniowa":{s:()=>D.nl(-2,8,[{x:4,t:"o",l:"4"}],[[-INF,4]],{alt:"Oś liczbowa: zaznaczone x < 4, punkt 4 niezamalowany"})},
"Wartość bezwzględna":{s:()=>D.nl(-4,10,[{x:-2,l:"−2"},{x:3,l:"3"},{x:8,l:"8"}],[[-2,8]],{alt:"Oś liczbowa: liczby −2 i 8 leżą w odległości 5 od liczby 3"})},
"Dziedzina funkcji":{s:()=>D.nl(0,8,[{x:2,t:"c",l:"2"},{x:5,t:"o",l:"5"}],[[2,5],[5,INF]],{alt:"Oś liczbowa: dziedzina to przedział od 2 (włącznie) do nieskończoności bez liczby 5"})},
"Prawdopodobieństwo: dwie kostki":{s:()=>D.dice((i,j)=>i+j===8,{alt:"Tabela 36 wyników rzutu dwiema kostkami; zaznaczone 5 par o sumie 8: (2,6), (3,5), (4,4), (5,3), (6,2)"})},
"Średnia, mediana, dominanta":{q:()=>D.bars([1,2,1,1],["2","3","5","7"],{xt:"wartość",yt:"liczebność",step:1,alt:"Diagram liczebności danych 2, 3, 3, 5, 7: wartość 3 występuje dwa razy, pozostałe raz"})},
"Twierdzenie Pitagorasa":{q:()=>FG.rightTri(6,8,{lc:"c"}).out("Trójkąt prostokątny o przyprostokątnych 6 i 8 oraz przeciwprostokątnej c")},
"Pole trójkąta równoramiennego":{q:isoTri},
"Odległość i środek odcinka":{q:()=>{const P=plane([[1,2],[4,6]]);P.seg(1,2,4,6,{c:C.f,w:2.2}).seg(1,2,4,2,{dash:1}).seg(4,2,4,6,{dash:1});pts2(P,[[1,2,"A(1, 2)"],[4,6,"B(4, 6)"]]);return P.out("Odcinek AB o końcach A(1, 2) i B(4, 6) w układzie współrzędnych")}},
"Trygonometria":{s:trigTri},
"Kąty w okręgu":{q:()=>FG.inscribed(80)},
"Sześcian":{q:()=>FG.solid.cube(4)},
"Odczyt własności funkcji z wykresu":{q:()=>polyline([[-3,2],[0,-1],[2,3],[5,3]],0,0,"Wykres funkcji f będący łamaną o wierzchołkach (−3, 2), (0, −1), (2, 3) i (5, 3)")},
"Przesunięcie wykresu":{q:()=>{const P=D.plot({x0:-4,x1:6,y0:-2,y1:10,tx:1,ty:1,w:380,h:300});P.grid().axes().fn(x=>x*x,{c:C.f}).fn(x=>(x-2)*(x-2)+3,{c:C.g,dash:1}).seg(0,0,2,3,{c:C.ok,w:2});P.pt(2,3,"",{c:C.ok});P.txt(-2.6,5.5,"f",{c:C.f,b:1}).txt(5.2,8,"g",{c:C.g,b:1}).txt(1,1.4,"[2, 3]",{c:C.ok,dx:8});return P.out("Parabola f(x) = x² i przesunięta o wektor [2, 3] parabola g (linia przerywana)")}},
"Drabina oparta o ścianę":{q:ladder},
"Twierdzenie Talesa":{q:thales},
"Podobieństwo trójkątów":{q:()=>FG.similar(3,8)},
"Ostrosłup prawidłowy czworokątny":{q:()=>FG.solid.pyr(6,4)},
"Walec":{q:()=>FG.solid.cyl(3,5)},
"Stożek":{q:()=>FG.solid.cone(3,4,5,"Stożek o promieniu podstawy 3 i tworzącej 5","H")},
"Kula":{q:()=>FG.solid.sphere(3,"r")},
"Średnia i mediana z tabeli":{q:()=>D.bars([3,5,8,4],["2","3","4","5"],{xt:"ocena",yt:"liczba osób",step:2,alt:"Diagram słupkowy: ocenę 2 uzyskały 3 osoby, 3 – 5 osób, 4 – 8 osób, 5 – 4 osoby"})},
"Losowanie bez zwracania":{s:()=>D.tree({l:"",k:[{e:"5/8",l:"B",k:[{e:"4/7",l:"B"},{e:"3/7",l:"C"}]},{e:"3/8",l:"C",k:[{e:"5/7",l:"B"},{e:"2/7",l:"C"}]}]},{alt:"Drzewo losowania bez zwracania z urny z 5 kulami białymi i 3 czarnymi: 5/8 i 3/8, potem 4/7 i 3/7 po białej oraz 5/7 i 2/7 po czarnej"})},
"Losowanie ze zwracaniem":{s:()=>D.tree({l:"",k:[{e:"5/8",l:"B",k:[{e:"5/8",l:"B"},{e:"3/8",l:"C"}]},{e:"3/8",l:"C",k:[{e:"5/8",l:"B"},{e:"3/8",l:"C"}]}]},{alt:"Drzewo losowania ze zwracaniem: w każdym losowaniu biała z prawdopodobieństwem 5/8, czarna 3/8"})},
"Układ nierówności":{s:()=>D.nl(-1,8,[{x:2,t:"o",l:"2"},{x:6,t:"c",l:"6"}],[[2,6]],{alt:"Oś liczbowa: zaznaczony przedział (2, 6⟩"})},
"Pole trójkąta w układzie współrzędnych":{q:()=>{const P=plane([[0,0],[6,0],[2,4]]);P.poly([[0,0],[6,0],[2,4]],{fill:"rgba(110,168,255,.14)"}).seg(2,4,2,0,{dash:1,c:C.g});pts2(P,[[0,0,"A(0, 0)",{dx:-8,dy:16,a:"end"}],[6,0,"B(6, 0)",{dy:16,dx:-4}],[2,4,"C(2, 4)",{dy:-10}]]);return P.out("Trójkąt o wierzchołkach A(0, 0), B(6, 0) i C(2, 4) w układzie współrzędnych")}},
"Równanie okręgu":{q:()=>{const P=plane([[1,-2],[4,2],[-4,-6],[6,6]],{pl:{m:0}});P.seg(1,-2,4,2,{c:C.g,dash:1,w:1.8});pts2(P,[[1,-2,"S(1, −2)",{dx:-8,dy:16,a:"end"}],[4,2,"A(4, 2)"]]);return P.out("Punkty S(1, −2) (środek okręgu) i A(4, 2) leżący na okręgu oraz odcinek SA")}},
"Punkt przecięcia prostych":{q:()=>{const P=plane([[-2,-5],[6,7]]);P.line(2,-1,{c:C.f}).line(-1,5,{c:C.g}).txt(3.4,6,"y = 2x − 1",{c:C.f,a:"start"}).txt(-1.9,6.6,"y = −x + 5",{c:C.g,a:"start"});return P.out("Proste y = 2x − 1 i y = −x + 5 w układzie współrzędnych")}},
"Taksówka: funkcja liniowa":{q:()=>{const P=D.plot({x0:0,x1:16,y0:0,y1:60,tx:2,ty:10,w:380,h:270,xn:"km",yn:"zł"});P.grid().axes().fn(x=>3*x+6,{c:C.f}).pt(0,6,"6 zł",{dx:8,dy:-8});return P.out("Wykres kosztu kursu taksówką y = 3x + 6: opłata początkowa 6 zł i 3 zł za każdy kilometr")}},
"Funkcja wykładnicza: bakterie":{q:bact}
};
/* ===== PEWNIAKI: rozszerzenie ===== */
F.r={
"Rozkład wielomianu":{s:()=>G(x=>x*x*x-2*x*x-5*x+6,[-3,4],[-10,10],[[-2,0],[1,0],[3,0]],"Wykres wielomianu x³ − 2x² − 5x + 6 z miejscami zerowymi −2, 1 i 3")},
"Nierówność wymierna":{s:()=>D.nl(-4,5,[{x:-1,t:"o",l:"−1"},{x:2,t:"o",l:"2"}],[[-INF,-1],[2,INF]],{alt:"Oś liczbowa: zbiór (−∞, −1) ∪ (2, ∞)"})},
"Szereg geometryczny":{q:sums},
"Styczna do wykresu":{q:()=>G(x=>x*x,[-3,4],[-2,10],[[2,4]],"Parabola y = x² i punkt (2, 4) leżący na wykresie"),s:()=>{const P=cv(x=>x*x,[-3,4],[-2,10]);P.line(4,-4,{c:C.g}).pt(2,4,"(2, 4)");return P.out("Parabola y = x² i styczna y = 4x − 4 w punkcie (2, 4)")}},
"Ekstrema funkcji":{s:()=>G(x=>x*x*x-3*x,[-3,3],[-4,4],[[-1,2,"max (−1, 2)",{dx:-8,dy:-8,a:"end"}],[1,-2,"min (1, −2)",{dx:8,dy:16}]],"Wykres funkcji x³ − 3x z maksimum w (−1, 2) i minimum w (1, −2)")},
"Optymalizacja":{s:()=>{const P=D.plot({x0:0,x1:10,y0:0,y1:110,tx:1,ty:20,w:380,h:270,xn:"x",yn:"S"});P.grid().axes().fn(x=>2*x*x-20*x+100,{c:C.f}).pt(5,50,"(5, 50)",{dx:8,dy:-10});return P.out("Wykres S(x) = 2x² − 20x + 100 z najmniejszą wartością 50 dla x = 5")}},
"Równanie trygonometryczne":{s:()=>trig([Math.sin],[[PI/6,0.5,pif(PI/6),{dx:-4,dy:-9,a:"end"}],[5*PI/6,0.5,pif(5*PI/6),{dx:6,dy:-9}]],[0.5],"Wykres y = sin x w przedziale ⟨0, 2π⟩ i prosta y = 1/2; punkty przecięcia dla x = π/6 i x = 5π/6")},
"Równanie z kątem podwojonym":{s:()=>trig([x=>Math.sin(2*x),Math.cos],[[PI/6,Math.cos(PI/6),"",{}],[PI/2,0,"",{}],[5*PI/6,Math.cos(5*PI/6),"",{}],[3*PI/2,0,"",{}]],[],"Wykresy y = sin 2x (niebieski) i y = cos x (żółty) w przedziale ⟨0, 2π⟩; cztery punkty wspólne dla x = π/6, π/2, 5π/6, 3π/2")},
"Twierdzenie cosinusów":{q:()=>FG.sas(5,7,60,["A","B","C"],{lc:"c"})},
"Okrąg":{s:()=>{const P=D.plot({x0:-4,x1:10,y0:-8,y1:6,eq:1,w:360,h:300,tx:2,ty:2});P.grid().axes().circ(3,-2,5,{}).seg(3,-2,8,-2,{c:C.g,w:2});P.pt(3,-2,"S(3, −2)",{dx:-6,dy:-10,a:"end"});P.txt(5.5,-2,"r = 5",{dy:-8,c:C.g});return P.out("Okrąg o środku S(3, −2) i promieniu 5")}},
"Prawdopodobieństwo warunkowe":{q:()=>FG.venn("A","B","4, 6","5","2","1, 3","A","B")},
"Schemat Bernoulliego":{s:()=>coin(3)},
"Twierdzenie sinusów":{q:()=>FG.circum(6,30)},
"Twierdzenie cosinusów: kąt":{q:()=>{const T=D.tri(5,6,7),P=FG.shape(T,{names:["A","B","C"],sides:["7","5","6"]});P.ang(...T[2],...T[0],...T[1],"γ",{r:22,lr:14});return P.out("Trójkąt o bokach 5, 6 i 7; kąt γ leży naprzeciw boku długości 7")}},
"Pole trójkąta ze wzoru z sinusem":{q:()=>FG.sas(8,5,30,["A","B","C"],{lc:"c"})},
"Kąt nachylenia krawędzi bocznej":{q:pyrAlpha},
"Graniastosłup prawidłowy trójkątny":{q:()=>D.prism3(4,5,{a:"4",H:"5"}).out("Graniastosłup prawidłowy trójkątny: podstawa to trójkąt równoboczny o boku 4, wysokość graniastosłupa 5")},
"Kąt przekątnej sześcianu":{q:cubeDiag},
"Optymalizacja: pudełko":{q:net},
"Optymalizacja: ogrodzenie":{q:()=>FG.rectWall(40,{x:"x",b:"40 − 2x"})},
"Monotoniczność i ekstrema":{s:()=>G(x=>x*x*x-6*x*x+9*x,[-1,5],[-2,6],[[1,4,"max (1, 4)",{dx:-8,dy:-8,a:"end"}],[3,0,"min (3, 0)",{dx:8,dy:16}]],"Wykres funkcji x³ − 6x² + 9x z maksimum (1, 4) i minimum (3, 0)")},
"Pochodna ilorazu":{s:()=>{const P=D.plot({x0:-5,x1:5,y0:-1.2,y1:1.2,tx:1,ty:0.5,w:380,h:240});P.grid().axes().fn(x=>x/(x*x+1),{c:C.f}).line(1,0,{c:C.g,dash:1}).pt(0,0,"",{r:3});return P.out("Wykres funkcji f(x) = x/(x² + 1) i styczna y = x w punkcie (0, 0), której współczynnik kierunkowy to f′(0) = 1")}},
"Granica funkcji":{q:()=>{const P=cv(x=>x+2,[-3,5],[-2,8]);P.pt(2,4,"(2, 4)",{hollow:1,dx:8,dy:-9});return P.out("Wykres funkcji (x² − 4)/(x − 2), czyli prosta y = x + 2 bez punktu (2, 4) (puste kółko)")}},
"Nierówność z wartością bezwzględną":{s:()=>D.nl(-4,5,[{x:-2,t:"o",l:"−2"},{x:3,t:"o",l:"3"}],[[-2,3]],{alt:"Oś liczbowa: przedział (−2, 3)"})},
"Równanie z dwiema wartościami bezwzględnymi":{s:()=>{const P=cv(x=>Math.abs(x-1)+Math.abs(x+2),[-5,5],[-1,8]);P.hl(5,{c:C.g,dash:0,w:1.6}).pt(-3,5,"(−3, 5)",{dx:-8,dy:-9,a:"end"}).pt(2,5,"(2, 5)",{dx:8,dy:-9});return P.out("Wykres funkcji |x − 1| + |x + 2| i prosta y = 5 przecinają się dla x = −3 i x = 2")}},
"Równanie wykładnicze":{s:()=>G(x=>Math.pow(4,x)-3*Math.pow(2,x)-4,[-2,3],[-8,12],[[2,0]],"Wykres funkcji 4ˣ − 3·2ˣ − 4 z jedynym miejscem zerowym x = 2")},
"Nierówność wykładnicza":{s:()=>{const P=cv([x=>Math.pow(0.5,x)],[-5,3],[-1,10]);P.hl(8,{c:C.g,dash:0,w:1.6}).pt(-3,8,"(−3, 8)",{dx:8,dy:-9});return P.out("Wykres y = (1/2)ˣ i prosta y = 8 przecinają się w punkcie (−3, 8); (1/2)ˣ > 8 dla x < −3")}},
"Nierówność logarytmiczna":{s:()=>{const P=cv(x=>Math.log(x-1)/Math.log(3),[0,12],[-3,4]);P.vl(1,{c:C.ax}).hl(2,{c:C.g,dash:0,w:1.6}).pt(10,2,"(10, 2)",{dx:-8,dy:-9,a:"end"});return P.out("Wykres y = log₃(x − 1) z asymptotą x = 1 oraz prosta y = 2; wykres leży poniżej prostej dla 1 < x < 10")}},
"Dwumian Newtona":{s:()=>D.rows([[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1],[1,5,10,10,5,1]],{hl:5,alt:"Trójkąt Pascala do wiersza piątego: 1, 5, 10, 10, 5, 1"})},
"Styczna do okręgu":{q:()=>circleXY(5,[3,4],false,"Okrąg x² + y² = 25 i punkt P(3, 4) na okręgu"),s:()=>circleXY(5,[3,4],true,"Okrąg x² + y² = 25, promień OP i styczna 3x + 4y = 25 w punkcie P(3, 4)")},
"Odległość punktu od prostej":{q:()=>FIG.html("Odległość punktu P = (1, 2) od prostej 3x + 4y − 5 = 0 jest równa")},
"Okrąg i prosta":{q:()=>FIG.html("Wyznacz wszystkie punkty wspólne okręgu x² + y² = 10 i prostej y = x + 2.")},
"Prawdopodobieństwo całkowite i Bayes":{q:()=>FG.urnTree(3,2,1,4)}
};
/* wstawienie rysunków do PEW: do treści (q) albo przed ostatnim krokiem rozwiązania (s) */
const cnt={p:0,r:0};
["p","r"].forEach(L=>PEW[L].forEach(p=>{const f=F[L][p[0]];if(!f)return;
 if(f.q){p[1]+=f.q();cnt[L]++}
 if(f.s){const st=p[2].split("<br>"),last=st.pop();p[2]=st.concat([f.s(),last]).join("<br>");if(!f.q)cnt[L]++}
}));
window.__PEWFIG=cnt;
renderPew();
/* ===== PRAWDA/FAŁSZ ===== */
const TFF={
p:{
"Dana jest funkcja liniowa f(x) = 2x − 6.":()=>G(x=>2*x-6,[-2,6],[-8,6],[],"Prosta y = 2x − 6"),
"Dana jest funkcja kwadratowa f(x) = x² − 6x + 5.":()=>G(x=>x*x-6*x+5,[-1,7],[-5,8],[],"Parabola y = x² − 6x + 5"),
"Dany jest zestaw danych: 1, 2, 2, 3, 7.":()=>D.bars([1,2,1,1],["1","2","3","7"],{xt:"wartość",yt:"liczebność",step:1,alt:"Diagram liczebności danych 1, 2, 2, 3, 7"}),
"Boki trójkąta mają długości 5, 12 i 13.":()=>FG.rightTri(5,12,{lc:"13"}).out("Trójkąt o bokach 5, 12 i 13 (prostokątny, kąt prosty przy wierzchołku C)"),
"Dany jest sześcian o krawędzi długości 2.":()=>FG.solid.cube(2),
"Walec ma promień podstawy 2 i wysokość 3.":()=>FG.solid.cyl(2,3),
"Dany jest układ równań: x + y = 5 oraz x − y = 1.":()=>{const P=plane([[-1,-3],[7,7]]);P.line(-1,5,{c:C.f}).line(1,-1,{c:C.g});return P.out("Proste x + y = 5 i x − y = 1 w układzie współrzędnych")},
"W układzie współrzędnych dane są punkty A(1, 1) i B(4, 5).":()=>{const P=plane([[1,1],[4,5]]);P.seg(1,1,4,5,{c:C.f,w:2.2});pts2(P,[[1,1,"A(1, 1)"],[4,5,"B(4, 5)"]]);return P.out("Odcinek AB o końcach A(1, 1) i B(4, 5)")},
"Dane są proste k: y = 2x + 1 oraz l: y = −½x + 3.":()=>{const P=plane([[-3,-3],[5,7]]);P.line(2,1,{c:C.f}).line(-0.5,3,{c:C.g}).txt(2.1,5.4,"k",{c:C.f,b:1,dx:8}).txt(-2.6,4.3,"l",{c:C.g,b:1,dx:8});return P.out("Proste k: y = 2x + 1 (niebieska) i l: y = −x/2 + 3 (żółta)")},
"Okrąg opisany jest równaniem (x − 2)² + (y + 1)² = 9.":()=>{const P=D.plot({x0:-3,x1:7,y0:-5,y1:5,eq:1,w:340,h:300,tx:1,ty:1});P.grid().axes().circ(2,-1,3,{});return P.out("Okrąg (x − 2)² + (y + 1)² = 9 w układzie współrzędnych")},
"W trójkącie dwa kąty mają miary 50° i 60°.":()=>FG.anglesTri(50,60),
"Kąt środkowy oparty na pewnym łuku okręgu ma miarę 100°.":()=>FG.inscribed(100),
"Trójkąty ABC i DEF są podobne w skali 2.":()=>FG.similar(2,"x"),
"Dana jest funkcja f(x) = 1/(x − 3).":()=>{const P=cv(x=>1/(x-3),[-2,8],[-4,4]);P.vl(3,{c:C.ax});return P.out("Hiperbola y = 1/(x − 3) z asymptotą pionową x = 3")},
"Dana jest funkcja f(x) = −x + 4.":()=>G(x=>-x+4,[-2,7],[-3,6],[],"Prosta y = −x + 4"),
"Rzucamy dwa razy symetryczną monetą.":()=>coin(2),
"Dany jest zestaw danych: 2, 4, 6, 8.":()=>D.bars([2,4,6,8],["1","2","3","4"],{xt:"numer liczby w zestawie",alt:"Diagram słupkowy liczb 2, 4, 6, 8"})
},
r:{
"Dana jest funkcja f(x) = x³ − 3x.":()=>G(x=>x*x*x-3*x,[-3,3],[-4,4],[],"Wykres funkcji x³ − 3x"),
"Dany jest wielomian W(x) = x³ − 2x² − 5x + 6.":()=>G(x=>x*x*x-2*x*x-5*x+6,[-3,4],[-10,10],[],"Wykres wielomianu x³ − 2x² − 5x + 6"),
"W trójkącie dwa boki mają długości 3 i 4, a kąt między nimi ma miarę 60°. Trzeci bok ma długość c.":()=>FG.sas(3,4,60,["A","B","C"],{lc:"c"}),
"Rzucamy raz kostką. Zdarzenie A: wypadło co najmniej 5 oczek. Zdarzenie B: wypadła liczba nieparzysta.":()=>FG.venn("A","B","5","6","1, 3","2, 4","A","B"),
"Rzucamy 3 razy symetryczną monetą.":()=>coin(3),
"Rozważmy rozwinięcie dwumianu (x + 1)⁴.":()=>D.rows([[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]],{hl:4,alt:"Trójkąt Pascala do wiersza czwartego: 1, 4, 6, 4, 1"}),
"Dana jest funkcja f(x) = x·ln x dla x &gt; 0.":()=>G(x=>x*Math.log(x),[0,4],[-1,5],[],"Wykres funkcji x·ln x dla x > 0"),
"Rozważmy styczną do wykresu funkcji f(x) = x² w punkcie o odciętej 1.":()=>{const P=cv(x=>x*x,[-3,3],[-2,8]);P.line(2,-1,{c:C.g,dash:1}).pt(1,1,"(1, 1)",{dx:8,dy:-9});return P.out("Parabola y = x² i styczna y = 2x − 1 w punkcie (1, 1)")},
"Dana jest funkcja f(x) = −x² + 4x.":()=>G(x=>-x*x+4*x,[-1,5],[-3,6],[],"Parabola y = −x² + 4x"),
"Rozważmy nierówność log₂(x − 1) &lt; 3.":()=>{const P=cv(x=>Math.log(x-1)/Math.LN2,[0,11],[-3,5]);P.vl(1,{c:C.ax}).hl(3,{c:C.g,dash:0,w:1.6});return P.out("Wykres y = log₂(x − 1) z asymptotą x = 1 i prosta y = 3")},
"Rozważmy równanie |x − 3| = m z parametrem m.":()=>{const P=cv(x=>Math.abs(x-3),[-2,8],[-1,6]);P.hl(2,{c:C.g,dash:1}).txt(7.9,2,"y = m",{dy:-8,a:"end",c:C.g});return P.out("Wykres y = |x − 3| i przykładowa pozioma prosta y = m")},
"Dana jest prosta k: 3x + 4y − 10 = 0.":()=>G(x=>(10-3*x)/4,[-4,6],[-3,5],[],"Prosta 3x + 4y − 10 = 0"),
"Stożek ma promień podstawy 3 i wysokość 4.":()=>FG.solid.cone(3,4,null,"Stożek o promieniu podstawy 3 i wysokości 4"),
"Kula ma promień 3.":()=>FG.solid.sphere(3),
"Krawędź sześcianu ma długość a.":cubeDiag,
"Dany jest okrąg o środku O.":()=>FG.inscribed(120),
"Dany jest wielomian W(x) = x³ + x − 2.":()=>G(x=>x*x*x+x-2,[-3,3],[-8,8],[],"Wykres wielomianu x³ + x − 2"),
"Rozważmy nierówność x² − 4x + 3 &lt; 0.":()=>G(x=>x*x-4*x+3,[-1,5],[-2,6],[],"Parabola y = x² − 4x + 3"),
"Urna I zawiera 2 kule białe i 2 czarne, a urna II zawiera 3 białe i 1 czarną. Rzucamy monetą: orzeł oznacza losowanie z urny I, reszka z urny II. Zdarzenie B: wylosowano kulę białą.":()=>FG.urnTree(2,2,3,1)
}};
window.__TFFIG={p:0,r:0};
["p","r"].forEach(L=>TF[L].forEach(t=>{const f=TFF[L][t.c];if(f){t.fig=f();__TFFIG[L]++}}));
renderTF();
/* ===== klasyczne zadania zamknięte i otwarte ===== */
const zq=(arr,pre,fn)=>{const z=arr.find(x=>x.q.startsWith(pre));if(z){z.q+=fn();return 1}return 0};
window.__OLDFIG=[
 zq(ZP,"Pole koła o promieniu 3",()=>{const P=D.geo([[-3,-3],[3,3]],{w:260,h:260});P.circ(0,0,3,{fill:"rgba(110,168,255,.14)"});P.seg(0,0,3,0,{c:C.g,w:2});P.pt(0,0,"O",{dy:-9,dx:-4,a:"end",r:3});P.px(P.X(1.5),P.Y(0)+16,"r = 3",{c:C.g,b:1});return P.out("Koło o promieniu 3")}),
 zq(ZP,"Dwa kąty trójkąta mają 50° i 60°",()=>FG.anglesTri(50,60)),
 zq(ZP,"Objętość sześcianu o krawędzi 3",()=>FG.solid.cube(3)),
 zq(ZP,"Rzucamy dwa razy monetą",()=>coin(2)),
 zq(ZP,"Dla f(x) = x² − 1",()=>G(x=>x*x-1,[-4,4],[-3,9],[],"Parabola y = x² − 1"))
];
const oq=(arr,pre,key,fn)=>{const z=arr.find(x=>x.q.startsWith(pre));if(z){if(key==="q")z.q+=fn();else z.s.push(fn());return 1}return 0};
window.__OLDFIG.push(
 oq(OP,"Rozwiąż równanie x² − 4x − 5 = 0","s",()=>G(x=>x*x-4*x-5,[-3,7],[-10,6],[[-1,0],[5,0]],"Parabola y = x² − 4x − 5 przecina oś OX w punktach −1 i 5")),
 oq(OP,"Rozwiąż nierówność x² − 9 ≤ 0","s",()=>{const P=cv(x=>x*x-9,[-5,5],[-10,8]);P.seg(-3,0,3,0,{c:C.g,w:5}).pt(-3,0,"−3").pt(3,0,"3");return P.out("Parabola y = x² − 9; wartości ≤ 0 dla x z przedziału ⟨−3, 3⟩ (zaznaczony na osi OX)")}),
 oq(OP,"Obwód prostokąta wynosi 28","q",()=>{const P=FG.shape([[0,0],[8,0],[8,6],[0,6]],{sides:["a","b","a","b"]});return P.out("Prostokąt o bokach a i b i obwodzie 28")}),
 oq(OP,"Rzucamy dwa razy symetryczną kostką. Oblicz prawdopodobieństwo, że iloczyn","s",()=>D.dice((i,j)=>i%2===1&&j%2===1,{alt:"Tabela 36 wyników; zaznaczone 9 par, w których obie liczby oczek są nieparzyste"}))
);
})();
