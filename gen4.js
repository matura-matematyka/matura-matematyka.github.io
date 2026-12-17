/* gen4.js: uzupełnienia zgodności z podstawą programową (PP 2018) i Informatorem CKE od 2023:
   odchylenie standardowe, wartość oczekiwana, skala centylowa, wielomiany na poziomie podstawowym,
   reguła mnożenia, symetrie, równanie okręgu, proste równoległe/prostopadłe, styczna i cięciwa, dwusieczna,
   trygonometria 0–180°, twierdzenia sinusów i cosinusów, przekształcenia wykresów, proporcjonalność odwrotna,
   układ z równaniem kwadratowym, kąt nachylenia ściany. Wszystkie wyniki liczy kod i sprawdza check(). */
const sqs=n=>{let r=Math.round(Math.sqrt(n));return r*r===n?r:null};
const dr=n=>n===1?"droga":n<5?"drogi":"dróg",jd=n=>n===1?"jednostkę":n<5?"jednostki":"jednostek";const sh=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const xp=(a,v)=>a===0?v:`(${v} ${a>0?"−":"+"} ${Math.abs(a)})`;

/* ---- statystyka (podstawa): odchylenie standardowe ---- */
const SDT=[[1,7,5],[7,1,5],[2,14,10],[3,3,3],[4,4,4],[1,1,1],[5,5,5],[7,17,13],[2,2,2]];
function sdData(){const [a,b,s]=pk(SDT),m=ri(20,40);const d=sh([m-a,m+a,m-b,m+b]);
 const mean=d.reduce((x,y)=>x+y,0)/4,v=d.reduce((x,y)=>x+(y-mean)*(y-mean),0)/4;
 check(mean===m&&v===s*s&&sqs(v)===s,"sd");return{d,m,v,s}}
add("p","stat",()=>{const o=sdData();return{q:`Dane są cztery liczby: ${o.d.join(", ")}. Odchylenie standardowe tego zestawu danych jest równe`,a:o.s,
 w:[o.v,o.s*2,o.s+1,Math.round(o.v/2)||o.s+2],s:[`Średnia: (${o.d.join(" + ")})/4 = ${o.m}.`,`Odchylenia od średniej: ${o.d.map(x=>x-o.m).map(N).join(", ")}; ich kwadraty: ${o.d.map(x=>(x-o.m)**2).join(", ")}.`,`Wariancja: ${o.d.map(x=>(x-o.m)**2).join(" + ")} = ${o.v*4}, podzielone przez 4 daje ${o.v}.`,`Odchylenie standardowe: σ = √${o.v} = ${o.s}.`]}});
addO("p","stat",()=>{const o=sdData();const dev=o.d.map(x=>x-o.m);return{q:`Cztery rzuty lotką dały w pewnym zawodzie wyniki: ${o.d.join(", ")} punktów. Oblicz średnią, wariancję i odchylenie standardowe tych wyników.`,
 s:[`Średnia: (${o.d.join(" + ")})/4 = ${o.m}.`,`Odchylenia od średniej: ${dev.map(N).join(", ")}.`,`Kwadraty odchyleń: ${dev.map(x=>x*x).join(", ")}; ich suma wynosi ${dev.reduce((x,y)=>x+y*y,0)}.`,`Wariancja: σ² = ${dev.reduce((x,y)=>x+y*y,0)}/4 = ${o.v}.`,`Odchylenie standardowe: σ = √${o.v} = ${o.s}.`],a:`średnia ${o.m}, wariancja ${o.v}, odchylenie standardowe ${o.s}`,sc:mkSc([["Obliczenie średniej.",1],["Obliczenie wariancji.",1],["Obliczenie odchylenia standardowego.",1]])}});

/* ---- wartość oczekiwana ---- */
add("p","stat",()=>{const N0=pk([10,20,25,50,100]),k1=ri(1,3),k2=ri(1,3),w1=pk([20,50,100,200]),w2=pk([5,10,20,40]);const S=k1*w1+k2*w2;
 return{q:`W loterii jest ${N0} losów. ${k1===1?"Jeden los wygrywa":k1+" losy wygrywają"} po ${w1} zł, ${k2===1?"jeden los wygrywa":k2+" losy wygrywają"} po ${w2} zł, a pozostałe losy nie wygrywają. Wartość oczekiwana wygranej na jednym losie jest równa`.replace("2 losy wygrywają","2 losy wygrywają"),a:S/N0,
 w:[Math.round(S/(N0-k1-k2)*100)/100,(w1+w2)/2,S/N0*10,Math.round((w1+w2)/N0*100)/100],s:[`Wartość oczekiwana to suma iloczynów wygranej i prawdopodobieństwa: E = ${w1}·${k1}/${N0} + ${w2}·${k2}/${N0} + 0·${N0-k1-k2}/${N0}.`,`E = ${k1*w1+k2*w2}/${N0} = ${N(S/N0)} zł.`]}});
addO("p","kombi",()=>{const w=pk([[6,12],[6,18],[6,24],[5,10]]),[face,A]=w,B=pk([2,3,4]),c=pk([2,3,4,5]);const E=(A+B*2-6*c)/6,Ef=fr(A+B*2-6*c,6),Wf=fr(A+2*B,6);
 return{q:`W grze rzucamy raz symetryczną sześcienną kostką. Za wyrzucenie ${face===6?"szóstki":"piątki"} gracz dostaje ${A} zł, za wyrzucenie jedynki lub dwójki dostaje ${B} zł, a w pozostałych przypadkach nic nie dostaje. Udział w grze kosztuje ${c} zł. Oblicz wartość oczekiwaną zysku gracza i rozstrzygnij, czy gra jest opłacalna.`,
 s:[`Prawdopodobieństwa: P(${face===6?"6":"5"}) = 1/6, P(1 lub 2) = 2/6, P(brak wygranej) = 3/6.`,`Wartość oczekiwana wygranej: ${A}·1/6 + ${B}·2/6 = ${A+2*B}/6 = ${Wf} zł.`,`Zysk = wygrana − koszt udziału, więc E = ${Wf} − ${c} = ${Ef} zł.`,E>=0?`Wartość oczekiwana zysku jest nieujemna, więc gra jest opłacalna.`:`Wartość oczekiwana zysku jest ujemna, więc średnio gracz traci i gra jest nieopłacalna.`],
 a:`E = ${Ef} zł; gra ${E>=0?"jest":"nie jest"} opłacalna`,sc:mkSc([["Wyznaczenie prawdopodobieństw wygranych.",1],["Obliczenie wartości oczekiwanej wygranej.",1],["Uwzględnienie kosztu i wniosek.",1]])}});

/* ---- skala centylowa ---- */
add("p","stat",()=>{const c=pk([60,70,75,80,85,90,95]);return{q:`Wynik uczennicy z egzaminu próbnego odpowiada ${c}. centylowi w skali centylowej. Oznacza to, że`,a:`co najmniej ${c}% zdających miało wynik nie wyższy od jej wyniku`,
 w:[`uczennica poprawnie rozwiązała ${c}% zadań`,`uczennica uzyskała ${c} punktów`,`${c}% zdających miało wynik wyższy od jej wyniku`],s:[`Centyl p oznacza, że p% osób w badanej grupie uzyskało wynik niższy lub równy danemu wynikowi.`,`Zatem co najmniej ${c}% zdających miało wynik nie wyższy od wyniku uczennicy.`]}});

/* ---- wielomiany na poziomie podstawowym ---- */
add("p","wiel",()=>{let p,q,k;do{p=ri(-4,4);q=ri(-5,5);k=nz(-3,3)}while(p===0&&q===0);const c3=1,c2=p-k,c1=q-k*p,c0=-k*q;
 const Q=qd(1,p,q);check(((x)=>x*x*x+c2*x*x+c1*x+c0)(k)===0,"w1");
 return{q:`Wielomian W(x) = ${cub(1,c2,c1,c0)} dzielimy przez dwumian (x ${k>0?"−":"+"} ${Math.abs(k)}). Iloraz z tego dzielenia jest równy`,a:Q,
 w:[qd(1,-p,q),qd(1,p,-q),qd(1,p+k,q),qd(1,p,q+1),qd(1,-p,-q)],s:[`Wielomian jest podzielny przez (x ${k>0?"−":"+"} ${Math.abs(k)}), bo W(${k}) = 0.`,`Dzielimy: W(x) = (x ${k>0?"−":"+"} ${Math.abs(k)})(${Q}).`,`Sprawdzenie: (x ${k>0?"−":"+"} ${Math.abs(k)})(${Q}) daje x³ ${c2>=0?"+":"−"} ${Math.abs(c2)}x² ${c1>=0?"+":"−"} ${Math.abs(c1)}x ${c0>=0?"+":"−"} ${Math.abs(c0)}.`]}});
add("p","wiel",()=>{const t=pk([[1,2],[1,3],[2,3],[1,4],[2,4],[3,4],[1,5],[2,5]]),[u,v]=t,S=u*u+v*v,P=u*u*v*v;
 return{q:`Liczba rozwiązań rzeczywistych równania x⁴ − ${S}x² + ${P} = 0 jest równa`,a:4,w:[2,3,1,0],s:[`Podstawiamy t = x², t ≥ 0: t² − ${S}t + ${P} = 0.`,`Δ = ${S*S} − ${4*P} = ${S*S-4*P} = ${(u*u-v*v)**2}, więc t = ${u*u} lub t = ${v*v}.`,`Obie wartości są dodatnie, więc x = ±${u} lub x = ±${v}: razem 4 rozwiązania.`]}});
add("p","wiel",()=>{let a,b;do{a=nz(-5,5);b=ri(2,5)}while(Math.abs(a)===b);const S=-a;
 check(((x)=>x*x*x+a*x*x-b*b*x-a*b*b)(b)===0&&((x)=>x*x*x+a*x*x-b*b*x-a*b*b)(-b)===0&&((x)=>x*x*x+a*x*x-b*b*x-a*b*b)(-a)===0,"w3");
 return{q:`Suma wszystkich rozwiązań równania x³ ${a>0?"+":"−"} ${Math.abs(a)}x² − ${b*b}x ${a*b*b<0?"+":"−"} ${Math.abs(a*b*b)} = 0 jest równa`,a:S,w:[a,0,b,-S+b],s:[`Grupujemy: x²(x ${a>0?"+":"−"} ${Math.abs(a)}) − ${b*b}(x ${a>0?"+":"−"} ${Math.abs(a)}) = (x ${a>0?"+":"−"} ${Math.abs(a)})(x² − ${b*b}) = 0.`,`Rozwiązania: x = ${N(-a)}, x = ${b}, x = ${N(-b)}.`,`Suma: ${N(-a)} + ${b} + (${N(-b)}) = ${N(S)}.`]}});
addO("p","wiel",()=>{let a,b;do{a=nz(-5,5);b=ri(2,5)}while(Math.abs(a)===b);
 return{q:`Rozwiąż równanie x³ ${a>0?"+":"−"} ${Math.abs(a)}x² − ${b*b}x ${a*b*b<0?"+":"−"} ${Math.abs(a*b*b)} = 0 metodą grupowania wyrazów, a następnie rozwiąż równanie x⁴ − ${b*b+1}x² + ${b*b} = 0.`,
 s:[`Grupujemy: x²(x ${a>0?"+":"−"} ${Math.abs(a)}) − ${b*b}(x ${a>0?"+":"−"} ${Math.abs(a)}) = (x ${a>0?"+":"−"} ${Math.abs(a)})(x² − ${b*b}) = 0.`,`Rozwiązania pierwszego równania: x = ${N(-a)}, x = ${b}, x = ${N(-b)}.`,`Drugie równanie jest dwukwadratowe: podstawiamy t = x², t ≥ 0: t² − ${b*b+1}t + ${b*b} = 0.`,`Δ = ${(b*b+1)**2} − ${4*b*b} = ${(b*b-1)**2}, więc t = 1 lub t = ${b*b}.`,`Zatem x = ±1 lub x = ±${b}.`],
 a:`x ∈ {${N(-a)}, ${b}, ${N(-b)}}; x ∈ {−${b}, −1, 1, ${b}}`,sc:mkSc([["Zapisanie lewej strony w postaci iloczynowej.",1],["Rozwiązanie pierwszego równania.",1],["Podstawienie t = x² i rozwiązanie równania kwadratowego.",1],["Rozwiązanie drugiego równania z uwzględnieniem t ≥ 0.",1]])}});

/* ---- kombinatoryka: reguła mnożenia i dodawania (podstawa) ---- */
add("p","kombi",()=>{const m=ri(5,9),k=pk([2,3]);const v=k===2?m*(m-1):m*(m-1)*(m-2);
 return{q:`Ile jest ${k===2?"dwucyfrowych":"trzycyfrowych"} liczb o wszystkich cyfrach różnych, utworzonych wyłącznie z cyfr ${[...Array(m).keys()].map(i=>i+1).join(", ")}?`,a:v,w:[Math.pow(m,k),m*k,v/(k===2?2:6)],
 s:[`Pierwszą cyfrę wybieramy na ${m} sposobów.`,`Każda następna cyfra ma o jedną możliwość mniej: ${k===2?`${m-1}`:`${m-1} oraz ${m-2}`}.`,`Reguła mnożenia: ${k===2?`${m}·${m-1}`:`${m}·${m-1}·${m-2}`} = ${v}.`]}});
add("p","kombi",()=>{const a=ri(2,5),b=ri(2,5),c=ri(2,5),d=ri(2,5);
 return{q:`Z miasta A do miasta B ${a>1&&a<5?"prowadzą":"prowadzi"} ${a} ${dr(a)} bezpośrednio, a ponadto można jechać przez miasto C: z A do C ${b===1?"jest":"są"} ${b} ${dr(b)}, a z C do B ${c===1?"jest":"są"} ${c} ${dr(c)}. Na ile sposobów można przejechać z A do B?`,a:a+b*c,w:[(a+b)*c,a*b*c,a+b+c],s:[`Przejazd bezpośredni: ${a} sposoby.`,`Przejazd przez C (reguła mnożenia): ${b}·${c} = ${b*c} sposoby.`,`Obie możliwości wykluczają się, więc dodajemy (reguła dodawania): ${a} + ${b*c} = ${a+b*c}.`]}});

/* ---- geometria analityczna ---- */
add("p","ga",()=>{const x=nz(-9,9),y=nz(-9,9),t=pk(["Ox","Oy","O"]);const R=t==="Ox"?[x,-y]:t==="Oy"?[-x,y]:[-x,-y];
 const nm=t==="Ox"?"osi Ox":t==="Oy"?"osi Oy":"początku układu współrzędnych";const P=(u,v)=>`(${N(u)}, ${N(v)})`;
 return{q:`Punkt A = ${P(x,y)} przekształcono w symetrii względem ${nm}. Obrazem punktu A jest punkt`,a:P(R[0],R[1]),w:[P(-x,-y),P(x,y),P(y,x),P(-x,y),P(x,-y)].filter(s=>s!==P(R[0],R[1])).slice(0,4),s:[t==="Ox"?"Symetria względem osi Ox zmienia znak drugiej współrzędnej: (x, y) → (x, −y).":t==="Oy"?"Symetria względem osi Oy zmienia znak pierwszej współrzędnej: (x, y) → (−x, y).":"Symetria względem początku układu zmienia znaki obu współrzędnych: (x, y) → (−x, −y).",`Obraz: ${P(R[0],R[1])}.`]}});
add("p","ga",()=>{const a=nz(-6,6),b=nz(-6,6),r=ri(2,9);
 const eq=`(x ${a>0?"−":"+"} ${Math.abs(a)})² + (y ${b>0?"−":"+"} ${Math.abs(b)})² = ${r*r}`;
 return{q:`Okrąg o środku w punkcie S = (${N(a)}, ${N(b)}) i promieniu ${r} ma równanie`,a:eq,w:[`(x ${a>0?"+":"−"} ${Math.abs(a)})² + (y ${b>0?"+":"−"} ${Math.abs(b)})² = ${r*r}`,`(x ${a>0?"−":"+"} ${Math.abs(a)})² + (y ${b>0?"−":"+"} ${Math.abs(b)})² = ${r}`,`(x ${b>0?"−":"+"} ${Math.abs(b)})² + (y ${a>0?"−":"+"} ${Math.abs(a)})² = ${r*r}`],s:[`Równanie okręgu o środku (a, b) i promieniu r: (x − a)² + (y − b)² = r².`,`Tu a = ${N(a)}, b = ${N(b)}, r² = ${r*r}, więc ${eq}.`]}});
add("p","ga",()=>{const a=pk([-3,-2,-1,1,2,3]),b=ri(-5,5),t=ri(-3,3),x0=a*t,y0=ri(-6,6),kind=pk(["rów","pro"]);
 if(kind==="rów"){const b2=y0-a*x0;return{q:`Prosta k ma równanie y = ${lf(a,b)}. Prosta l jest równoległa do prostej k i przechodzi przez punkt P = (${N(x0)}, ${N(y0)}). Równanie prostej l to`,a:lin(a,b2),w:[lin(a,b2+1),lin(-a,y0+a*x0),lin(a,-b2),lin(a,b2+2),lin(a,b2-1)].filter(s=>s!==lin(a,b2)),s:[`Proste równoległe mają ten sam współczynnik kierunkowy: a = ${N(a)}.`,`Podstawiamy P: ${N(y0)} = ${N(a)}·${nw(x0)} + b, więc b = ${N(y0-a*x0)}.`,`Prosta l: ${lin(a,b2)}.`]}}
 const b2=y0+t;check(Math.abs(-x0/a+b2-y0)<1e-9&&Number.isInteger(b2),"ga3");const sl=Math.abs(a)===1?(a>0?"−1":"1"):a>0?`−1/${a}`:`1/${-a}`;const f=(m,c)=>`y = ${m}x ${c>=0?"+":"−"} ${Math.abs(c)}`;
 return{q:`Prosta k ma równanie y = ${lf(a,b)}. Prosta l jest prostopadła do prostej k i przechodzi przez punkt P = (${N(x0)}, ${N(y0)}). Równanie prostej l to`,a:f(sl,b2),w:[f(N(a),y0-a*x0),f(a>0?`1/${a}`:`−1/${-a}`,y0-t),f(sl,-b2),f(sl,b2+1),f(sl,b2-2)].filter(s=>s!==f(sl,b2)),s:[`Dla prostych prostopadłych a₁·a₂ = −1, więc a₂ = ${sl}.`,`Podstawiamy P: ${N(y0)} = (${sl})·${nw(x0)} + b, czyli ${N(y0)} = ${N(-x0/a)} + b, więc b = ${N(b2)}.`,`Prosta l: ${f(sl,b2)}.`]}});

/* ---- planimetria ---- */
add("p","plan",()=>{const al=ri(20,70)*1;return{q:`Prosta AC jest styczna do okręgu o środku O w punkcie A, a AB jest cięciwą tego okręgu. Kąt między styczną a cięciwą, czyli kąt CAB, ma miarę ${al}°. Kąt środkowy AOB oparty na łuku wewnątrz kąta CAB ma miarę`,a:2*al+"°",w:[al+"°",(al/2)+"°",(180-2*al)+"°"].filter(s=>s!==2*al+"°"),s:[`Kąt między styczną a cięciwą jest równy kątowi wpisanemu opartemu na tym łuku, a kąt środkowy jest dwa razy większy od wpisanego.`,`|∡AOB| = 2·${al}° = ${2*al}°.`]}});
add("p","plan",()=>{let m,n,k,t,b,a,c;do{m=ri(2,6);n=ri(1,5);k=ri(1,4);t=ri(1,4);b=k*m;a=k*n;c=(m+n)*t}while(m===n||c>=a+b||b>=a+c||a>=b+c);const AD=t*m;
 check(c*b/(a+b)===AD,"dw");
 return{q:`W trójkącie ABC boki mają długości |AC| = ${b}, |BC| = ${a} i |AB| = ${c}. Dwusieczna kąta ACB przecina bok AB w punkcie D. Długość odcinka AD jest równa`,a:AD,w:[c*a/(a+b),c/2,AD+1,b].filter(x=>x!==AD),s:[`Twierdzenie o dwusiecznej: |AD|/|DB| = |AC|/|BC| = ${b}/${a}.`,`Odcinek AB dzielimy w stosunku ${b}:${a}, więc |AD| = ${c}·${b}/(${b}+${a}) = ${c*b}/${a+b} = ${N(AD)}.`]}});
add("p","tryg",()=>{const T={120:["√3/2","−1/2","−√3"],135:["√2/2","−√2/2","−1"],150:["1/2","−√3/2","−√3/3"]},al=pk([120,135,150]),f=pk([0,1,2]),nm=["sin","cos","tg"][f],val=T[al][f];
 const other=[...new Set([...T[al],"√3/2","1/2","√3/3","−1/2"])].filter(x=>x!==val).slice(0,3);
 return{q:`Wartość ${nm} ${al}° jest równa`,a:val,w:other,s:[`Kąt ${al}° jest rozwarty, a ${al}° = 180° − ${180-al}°. Ze wzorów redukcyjnych: sin(180° − α) = sinα, cos(180° − α) = −cosα, tg(180° − α) = −tgα.`,`${nm} ${180-al}° = ${({30:["1/2","√3/2","√3/3"],45:["√2/2","√2/2","1"],60:["√3/2","1/2","√3"]})[180-al][f]}, więc ${nm} ${al}° = ${val}.`]}});
add("p","tryg",()=>{const a=ri(3,9),b=ri(3,9),g=pk([60,120]),c2=g===60?a*a+b*b-a*b:a*a+b*b+a*b;
 return{q:`W trójkącie dwa boki mają długości ${a} i ${b}, a kąt między nimi ma miarę ${g}°. Kwadrat długości trzeciego boku jest równy`,a:c2,w:[a*a+b*b,g===60?a*a+b*b+a*b:a*a+b*b-a*b,a*a+b*b-2*a*b,c2+a*b].filter((x,i,arr)=>x!==c2&&arr.indexOf(x)===i),s:[`Twierdzenie cosinusów: c² = a² + b² − 2ab·cosγ.`,`cos${g}° = ${g===60?"1/2":"−1/2"}, więc c² = ${a*a} + ${b*b} ${g===60?"−":"+"} ${a*b} = ${c2}.`]}});
add("p","tryg",()=>{const a=ri(2,9),s=pk(["√2","√3"]),B=s==="√2"?45:60;return{q:`W trójkącie ABC mamy |BC| = ${a}, |∡A| = 30° oraz |∡B| = ${B}°. Długość boku AC jest równa`,a:`${a}${s}`,w:[`${a}${s}/2`,`${2*a}`,`${a}${s==="√2"?"√3":"√2"}`],s:[`Twierdzenie sinusów: |AC|/sin${B}° = |BC|/sin30°.`,`|AC| = ${a}·${B===45?"(√2/2)":"(√3/2)"}/(1/2) = ${a}${s}.`]}});

/* ---- funkcje: przekształcenia wykresów, proporcjonalność odwrotna ---- */
add("p","fun",()=>{const p=nz(-5,5),q=nz(-5,5);const g=`g(x) = (x ${p>0?"−":"+"} ${Math.abs(p)})² ${q>0?"+":"−"} ${Math.abs(q)}`;
 return{q:`Wykres funkcji f(x) = x² przesunięto o ${Math.abs(p)} ${jd(Math.abs(p))} ${p>0?"w prawo":"w lewo"} oraz o ${Math.abs(q)} ${jd(Math.abs(q))} ${q>0?"w górę":"w dół"} i otrzymano wykres funkcji g. Wzór funkcji g to`,a:g,w:[`g(x) = (x ${p>0?"+":"−"} ${Math.abs(p)})² ${q>0?"+":"−"} ${Math.abs(q)}`,`g(x) = (x ${p>0?"−":"+"} ${Math.abs(p)})² ${q>0?"−":"+"} ${Math.abs(q)}`,`g(x) = (x ${p>0?"+":"−"} ${Math.abs(p)})² ${q>0?"−":"+"} ${Math.abs(q)}`],s:[`Przesunięcie o ${Math.abs(p)} ${p>0?"w prawo":"w lewo"} zmienia x na x ${p>0?"−":"+"} ${Math.abs(p)}.`,`Przesunięcie o ${Math.abs(q)} ${q>0?"w górę":"w dół"} dodaje ${N(q)} do wartości.`,`${g}.`]}});
add("p","fun",()=>{let a,x0,aa,k;do{a=nz(-12,12);x0=pk([1,2,3,4,6]);aa=a*x0;k=pk([2,3,4,6,12])}while(aa%k);const y0=a;
 const v=aa/k;return{q:`Funkcja f(x) = a/x jest określona dla x ≠ 0, a jej wykres przechodzi przez punkt (${x0}, ${N(y0)}). Wartość f(${k}) jest równa`,a:v,w:[y0*k,-v,aa*k,v+1,v-1].filter(x=>x!==v),s:[`Podstawiamy punkt: ${N(y0)} = a/${x0}, więc a = ${N(aa)}.`,`f(${k}) = ${N(aa)}/${k} = ${N(v)}.`]}});

/* ---- układ równań z równaniem kwadratowym ---- */
addO("p","rown",()=>{let u,v;do{u=ri(-4,6);v=ri(-4,6)}while(u===v||u+v===0);const S=u+v,T=u*u+v*v;
 return{q:`Rozwiąż układ równań: x + y = ${N(S)}, x² + y² = ${T}.`,s:[`Z pierwszego równania y = ${N(S)} − x.`,`Podstawiamy do drugiego: x² + (${N(S)} − x)² = ${T}, czyli 2x² ${S>0?"−":"+"} ${Math.abs(2*S)}x + ${S*S-T} = 0.`,`Dzielimy przez 2: x² ${S>0?"−":"+"} ${Math.abs(S)}x + ${N((S*S-T)/2)} = 0, Δ = ${S*S} − ${2*(S*S-T)} = ${(u-v)**2}.`,`x = ${N(u)} lub x = ${N(v)}.`,`Odpowiadające wartości y: y = ${N(v)} lub y = ${N(u)}.`],a:`(x, y) = (${N(u)}, ${N(v)}) lub (${N(v)}, ${N(u)})`,sc:mkSc([["Wyznaczenie jednej niewiadomej z równania liniowego.",1],["Zapisanie i uproszczenie równania kwadratowego.",1],["Rozwiązanie równania kwadratowego.",1],["Wyznaczenie obu par (x, y).",1]])}});

/* ---- stereometria: kąt nachylenia ściany bocznej (podstawa) ---- */
addO("p","ster",()=>{const m=ri(2,6),c=pk([45,60]),a=2*m,H=c===45?m:m*Math.sqrt(3),Hs=c===45?String(m):`${m}√3`,V=c===45?fr(4*m**3,3):`${4*m**3%3===0?4*m**3/3:"("+fr(4*m**3,3)+")"}√3`;
 return{q:`Podstawą ostrosłupa prawidłowego czworokątnego jest kwadrat o boku ${a}. Ściana boczna jest nachylona do płaszczyzny podstawy pod kątem ${c}°. Oblicz wysokość tego ostrosłupa oraz jego objętość.`,
 s:[`Niech H będzie wysokością ostrosłupa. Odcinek łączący spodek wysokości ze środkiem krawędzi podstawy ma długość ${m} (połowa boku).`,`W trójkącie prostokątnym o przyprostokątnych H i ${m} kąt przy podstawie ma ${c}°, więc tg${c}° = H/${m}.`,`tg${c}° = ${c===45?"1":"√3"}, stąd H = ${Hs}.`,`V = ⅓·${a}²·${Hs} = ${V}.`],a:`H = ${Hs}, V = ${V}`,sc:mkSc([["Wskazanie kąta nachylenia i trójkąta prostokątnego.",1],["Obliczenie wysokości.",1],["Obliczenie objętości.",1]])}});

/* ---- dowód: podzielność przez 24 ---- */
addO("p","alg",()=>({q:"Wykaż, że iloczyn czterech kolejnych liczb całkowitych jest podzielny przez 24.",s:["Niech liczby to n, n + 1, n + 2, n + 3.","Wśród czterech kolejnych liczb są dwie parzyste, a jedna z nich dzieli się przez 4. Iloczyn dzieli się więc przez 2·4 = 8.","Wśród czterech kolejnych liczb jest co najmniej jedna podzielna przez 3, więc iloczyn dzieli się przez 3.","Liczby 8 i 3 są względnie pierwsze, więc iloczyn dzieli się przez 8·3 = 24. ∎"],a:"Dowód zakończony.",sc:mkSc([["Wskazanie, że iloczyn dzieli się przez 8.",1],["Wskazanie, że iloczyn dzieli się przez 3.",1],["Wniosek o podzielności przez 24.",1]])}));

/* ---- uzupełnienia Pewniaków (PEW) i Prawda/Fałsz zgodne z wymaganiami ---- */
PEW.p.push(
["Wartość oczekiwana","W loterii jest 50 losów: 2 losy wygrywają po 100 zł, 5 losów po 20 zł, reszta nie wygrywa. Oblicz wartość oczekiwaną wygranej na jednym losie.","Wartość oczekiwana to suma iloczynów wygranej i jej prawdopodobieństwa.<br>E = 100·2/50 + 20·5/50 + 0·43/50 = 4 + 2 = 6.<br><b>Odp. 6 zł.</b>"],
["Skala centylowa","Wynik ucznia w skali centylowej to 80. centyl. Co to oznacza?","Centyl p oznacza, że p% osób w grupie uzyskało wynik nie wyższy od danego wyniku.<br><b>Odp. 80% zdających miało wynik nie wyższy niż ten uczeń (czyli ma wynik lepszy lub równy niż ok. 80% grupy).</b>"],
["Równanie dwukwadratowe","Rozwiąż x⁴ − 5x² + 4 = 0.","Podstawiamy t = x², t ≥ 0: t² − 5t + 4 = 0, Δ = 25 − 16 = 9, t = 1 lub t = 4.<br>x² = 1 daje x = ±1, x² = 4 daje x = ±2.<br><b>Odp. x ∈ {−2, −1, 1, 2}.</b>"],
["Wielomian: pierwiastki całkowite","Rozwiąż x³ − 2x² − 5x + 6 = 0, wiedząc, że x = 1 jest pierwiastkiem.","Dzielimy przez (x − 1): x³ − 2x² − 5x + 6 = (x − 1)(x² − x − 6).<br>x² − x − 6 = 0: Δ = 25, x = 3 lub x = −2.<br><b>Odp. x ∈ {−2, 1, 3}.</b> Sprawdzenie: 1·3·(−2) = −6 = −(wyraz wolny)."],
["Układ z równaniem kwadratowym","Rozwiąż układ: y = x + 1 oraz x² + y² = 25.","Podstawiamy: x² + (x + 1)² = 25, czyli 2x² + 2x − 24 = 0, x² + x − 12 = 0.<br>Δ = 49, x = 3 lub x = −4.<br>Wtedy y = 4 lub y = −3.<br><b>Odp. (3, 4) i (−4, −3).</b>"],
["Reguła mnożenia i dodawania","Ile jest liczb trzycyfrowych nieparzystych o wszystkich cyfrach różnych?","Cyfra jedności: 5 sposobów (1, 3, 5, 7, 9). Cyfra setek: 8 sposobów (bez 0 i bez wybranej jedności). Cyfra dziesiątek: 8 sposobów (bez dwóch użytych).<br>5·8·8 = 320.<br><b>Odp. 320.</b>"],
["Styczna i cięciwa; dwusieczna","W trójkącie ABC |AC| = 6, |BC| = 4, |AB| = 5. Dwusieczna kąta C przecina AB w D. Oblicz |AD|.","Twierdzenie o dwusiecznej: |AD|/|DB| = |AC|/|BC| = 6/4 = 3/2.<br>AB dzielimy w stosunku 3:2: |AD| = 5·3/5 = 3.<br><b>Odp. 3.</b>"],
["Symetria względem osi","Punkt A = (3, −2) przekształcono w symetrii względem osi Ox, a potem względem początku układu. Podaj obraz końcowy.","Symetria względem Ox: (x, y) → (x, −y), więc A′ = (3, 2).<br>Symetria względem początku: (x, y) → (−x, −y), więc A″ = (−3, −2).<br><b>Odp. (−3, −2).</b>"],
["Sinus kąta rozwartego","Oblicz wartość sin 150° + cos 120°.","sin 150° = sin(180° − 30°) = 1/2, cos 120° = −cos 60° = −1/2.<br>1/2 + (−1/2) = 0.<br><b>Odp. 0.</b>"],
["Kąt nachylenia ściany ostrosłupa","Podstawą ostrosłupa prawidłowego czworokątnego jest kwadrat o boku 6, a wysokość ostrosłupa ma długość 3. Oblicz kąt nachylenia ściany bocznej do płaszczyzny podstawy.","Spodek wysokości jest środkiem kwadratu, a odległość od niego do krawędzi podstawy to połowa boku: 3.<br>tgα = H/3 = 3/3 = 1.<br><b>Odp. α = 45°.</b>"]
);
PEW.r.push(
["Kombinacje i wariacje","Ile jest liczb czterocyfrowych o różnych cyfrach, których suma cyfr jest parzysta i które można utworzyć z cyfr 1, 2, 3, 4, 5, 6?","Aby suma 4 różnych cyfr była parzysta, wśród nich jest 0, 2 lub 4 cyfry nieparzyste. Cyfr nieparzystych jest 3 (1, 3, 5), parzystych 3 (2, 4, 6).<br>0 nieparzystych: brak (są tylko 3 parzyste). 2 nieparzyste i 2 parzyste: C(3,2)·C(3,2) = 9 zbiorów, 4! = 24 ustawienia: 216. 4 nieparzyste: brak.<br><b>Odp. 216.</b>"],
["Współczynnik w rozwinięciu dwumianu","Wyznacz współczynnik przy x³ w rozwinięciu (x + 2)⁵.","Wyraz ogólny: C(5,k)·x^(5−k)·2^k. Dla x³ mamy 5 − k = 3, czyli k = 2.<br>C(5,2)·2² = 10·4 = 40.<br><b>Odp. 40.</b>"],
["Nierówność wielomianowa","Rozwiąż (x − 1)(x + 2)(x − 3) > 0.","Miejsca zerowe: −2, 1, 3. Ponieważ współczynnik przy x³ jest dodatni, wykres zaczyna się od dołu i zmienia znak w każdym pierwiastku jednokrotnym.<br>Dodatni dla x ∈ (−2, 1) oraz x ∈ (3, ∞).<br><b>Odp. x ∈ (−2, 1) ∪ (3, ∞).</b>"],
["Miara łukowa","Zamień 150° na radiany i oblicz sin(5π/6).","150° = 150·π/180 = 5π/6.<br>sin(5π/6) = sin(π − π/6) = sin(π/6) = 1/2.<br><b>Odp. 5π/6; 1/2.</b>"],
["Okrąg: dwa okręgi","Znajdź punkty wspólne okręgów x² + y² = 25 i (x − 5)² + y² = 25.","Odejmujemy równania: x² − (x − 5)² = 0, czyli 10x − 25 = 0, x = 5/2.<br>Z pierwszego: y² = 25 − 25/4 = 75/4, y = ±5√3/2.<br><b>Odp. (5/2, 5√3/2) i (5/2, −5√3/2).</b>"],
["Wektory","Dane są A = (1, 2), B = (4, 6). Oblicz współrzędne wektora AB, jego długość oraz wektor 2·AB.","AB = [4 − 1, 6 − 2] = [3, 4].<br>|AB| = √(9 + 16) = 5.<br>2·AB = [6, 8].<br><b>Odp. [3, 4]; 5; [6, 8].</b>"]
);

/* ---- ciągi: rekurencja i monotoniczność (podstawa) ---- */
add("p","ciagi",()=>{let a1,p,q;do{a1=ri(1,4);p=pk([2,3]);q=nz(-3,3)}while(p*a1+q===a1);const a=[a1];for(let i=1;i<4;i++)a.push(p*a[i-1]+q);
 return{q:`Ciąg (aₙ) jest określony rekurencyjnie: a₁ = ${a1} oraz aₙ₊₁ = ${p}·aₙ ${q>0?"+":"−"} ${Math.abs(q)} dla n ≥ 1. Wyraz a₄ jest równy`,a:a[3],w:[p*a[2]-q,a[2]+a[1],a[3]+q,p*a[3]+q],
 s:[`a₂ = ${p}·${a1} ${q>0?"+":"−"} ${Math.abs(q)} = ${N(a[1])}.`,`a₃ = ${p}·${nw(a[1])} ${q>0?"+":"−"} ${Math.abs(q)} = ${N(a[2])}.`,`a₄ = ${p}·${nw(a[2])} ${q>0?"+":"−"} ${Math.abs(q)} = ${N(a[3])}.`]}});
add("p","ciagi",()=>{const t=ri(0,3),A=nz(-5,5),B=ri(-6,6);let f,ans,why;
 if(t===0){f=`aₙ = ${A>0?"":"−"}${Math.abs(A)}n ${B>=0?"+":"−"} ${Math.abs(B)}`.replace("= 1n","= n").replace("= −1n","= −n");ans=A>0?"rosnący":"malejący";why=`aₙ₊₁ − aₙ = ${N(A)}, a ta różnica jest ${A>0?"dodatnia":"ujemna"}.`}
 else if(t===1){f=`aₙ = ${A}/n`.replace("= -","= −");ans=A>0?"malejący":"rosnący";why=`aₙ₊₁ − aₙ = ${N(A)}·(1/(n+1) − 1/n) = ${N(-A)}/(n(n+1)), co jest ${A>0?"ujemne":"dodatnie"}.`}
 else if(t===2){f="aₙ = (−1)ⁿ·n";ans="nie jest monotoniczny";why="Wyrazy: −1, 2, −3, 4, …; raz rosną, raz maleją."}
 else{const c=Math.abs(A)+1;f=`aₙ = ${c}·2ⁿ`;ans="rosnący";why=`aₙ₊₁ = 2·aₙ > aₙ, bo aₙ > 0.`}
 return{q:`Ciąg (aₙ) jest określony wzorem ${f} dla n ≥ 1. Ten ciąg jest`,a:ans,w:["rosnący","malejący","stały","nie jest monotoniczny"].filter(x=>x!==ans),s:[`Porównujemy kolejne wyrazy: ${why}`,`Zatem ciąg jest ${ans}.`]}});

/* ---- wyrażenia wymierne (podstawa), miara łukowa i Darboux (rozszerzenie) ---- */
add("p","alg",()=>{const a=ri(2,9),k=pk([0,1]);
 return k===0?{q:`Dla x ≠ ±${a} wyrażenie (x² − ${a*a})/(x² − ${2*a}x + ${a*a}) jest równe`,a:`(x + ${a})/(x − ${a})`,w:[`(x − ${a})/(x + ${a})`,`x + ${a}`,`(x + ${a})/(x + ${a})`,`1`],s:[`Licznik: x² − ${a*a} = (x − ${a})(x + ${a}). Mianownik: (x − ${a})².`,`Skracamy przez (x − ${a}) (x ≠ ${a}): (x + ${a})/(x − ${a}).`]}
 :{q:`Dla x ≠ 0 i x ≠ −${a} wyrażenie ${a}/x − ${a}/(x + ${a}) jest równe`,a:`${a*a}/(x(x + ${a}))`,w:[`0`,`${a}/(x(x + ${a}))`,`${a*a}/x²`,`${2*a}/(x + ${a})`],s:[`Wspólny mianownik: x(x + ${a}).`,`${a}(x + ${a}) − ${a}x = ${a*a}, więc wyrażenie jest równe ${a*a}/(x(x + ${a})).`]}});
add("r","tryg",()=>{const pf=(n,m)=>(n===1?"":n)+"π"+(m===1?"":"/"+m),d=pk([30,45,60,120,135,150,210,225,240,300,315]),g=gcd(d,180),n=d/g,m=180/g,s=pf(n,m),dir=pk([0,1]);
 return dir===0?{q:`Miara łukowa kąta ${d}° jest równa`,a:s,w:[pf(m,n),pf(n+1,m),pf(n,m+1)].filter((x,i,ar)=>x!==s&&ar.indexOf(x)===i),s:[`α[rad] = α[°]·π/180°.`,`${d}·π/180 = ${s}.`]}
 :{q:`Kąt o mierze łukowej ${s} ma miarę w stopniach równą`,a:d+"°",w:[(d+30)+"°",(d-15||15)+"°",(360-d)+"°"].filter(x=>x!==d+"°"),s:[`α[°] = α[rad]·180°/π.`,`${s} = ${d}°.`]}});
add("r","fun",()=>{const m=ri(1,5),k=ri(m*m*m+1,(m+1)**3-1);
 return{q:`Równanie x³ = ${k} ma rozwiązanie w przedziale`,a:`(${m}, ${m+1})`,w:[`(${m-1}, ${m})`,`(${m+1}, ${m+2})`,`(${m+2}, ${m+3})`],s:[`Niech f(x) = x³ − ${k}; funkcja f jest ciągła.`,`f(${m}) = ${m**3} − ${k} = ${m**3-k} < 0, f(${m+1}) = ${(m+1)**3} − ${k} = ${(m+1)**3-k} > 0.`,`Z własności Darboux f ma miejsce zerowe w przedziale (${m}, ${m+1}).`]}});

/* ---- optymalizacja kwadratowa (podstawa) ---- */
addO("p","kw",()=>{const L=pk([20,24,28,32,36,40,44]),x=L/4;
 return{q:`Masz ${L} m siatki. Chcesz ogrodzić z trzech stron prostokątną działkę przylegającą do muru (od strony muru ogrodzenia nie budujesz). Niech x oznacza długość boku prostopadłego do muru. Zapisz pole działki jako funkcję x, wyznacz x, dla którego pole jest największe, i oblicz to pole.`,
 s:[`Bok równoległy do muru ma długość ${L} − 2x, a bok prostopadły x, więc 0 < x < ${L/2}.`,`Pole: P(x) = x(${L} − 2x) = −2x² + ${L}x.`,`To funkcja kwadratowa o ramionach w dół; największa wartość jest w wierzchołku: x = −${L}/(2·(−2)) = ${x}.`,`Wymiary: ${x} m × ${L-2*x} m, pole P = ${x}·${L-2*x} = ${x*(L-2*x)} m².`],a:`x = ${x} m, P = ${x*(L-2*x)} m²`,sc:mkSc([["Zapisanie funkcji pola z dziedziną.",1],["Wyznaczenie x z wierzchołka paraboli.",1],["Obliczenie największego pola.",1]])}});
