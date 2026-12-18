/* gabs.js: wykresy z wartością bezwzględną |f(x)|, f(|x|) i przekształcenia wykresów (symetria, odbicie, przesunięcie).
   Każde zadanie liczy dane losowo, rysuje wykres z tych samych liczb i sprawdza wynik w check() (także numerycznie). */
(()=>{
const {K,LT,GT,sgn,ax,ivl,reg,regC,gp,cnt,sub3}=G5;
const A="abs",f2=v=>N(v);
const fig=(...a)=>gp(...a);
const jn=n=>n===1?"jednostkę":(n%10>=2&&n%10<=4&&!(n>=12&&n<=14))?"jednostki":"jednostek";
const kan=(p,q)=>(p===0?"x²":`(x ${p>0?"−":"+"} ${Math.abs(p)})²`)+sgn(q),shf=u=>`x ${u>0?"−":"+"} ${Math.abs(u)}`;
const lab=(P,f,x,t,c)=>P.txt(x,f(x),t,{c:c||K.ink,dx:9,dy:-7,a:"start",b:1});

/* ================= PODSTAWA ================= */
/* P1 odczyt z wykresu y=|x−a|+b */
reg("p",A,()=>{const a=nz(-3,3),b=ri(-3,2),f=x=>Math.abs(x-a)+b;check(f(a)===b,"p1");
 const fg=fig(a-6,a+6,Math.min(b,0)-1,Math.max(b,0)+6,[[f]],P=>P.pt(a,b,""),`Wykres funkcji f w kształcie litery V z wierzchołkiem (${a}, ${b})`);
 const z=b<0?[a+b,a-b]:b===0?[a]:[];check(z.every(x=>f(x)===0),"p1z");
 return{q:`Na rysunku przedstawiono wykres funkcji f. Odczytaj z wykresu współrzędne wierzchołka, zbiór wartości i miejsca zerowe funkcji f, a następnie podaj wzór funkcji f w postaci f(x) = |x − p| + q.${fg}`,
 s:[`Wierzchołek wykresu (zaznaczony punkt) ma współrzędne (${N(a)}, ${N(b)}).`,`Ramiona wykresu mają współczynniki kierunkowe 1 i −1, więc f(x) = |x − p| + q, gdzie (p, q) to wierzchołek: f(x) = ${ax(a)}${sgn(b)}.`,`Najmniejsza wartość funkcji to ${N(b)}, a wartości rosną w nieskończoność, więc ZW = ⟨${N(b)}, ∞).`,
  b<0?`Miejsca zerowe: ${ax(a)} = ${N(-b)}, czyli x − ${nw(a)} = ${N(-b)} lub x − ${nw(a)} = ${N(b)}, więc x = ${N(a-b)} lub x = ${N(a+b)}. Widać to też na rysunku: wykres przecina oś OX w tych punktach.`:b===0?`Wierzchołek leży na osi OX, więc jedynym miejscem zerowym jest x = ${N(a)}.`:`Wierzchołek leży nad osią OX (${N(b)} ${GT} 0), więc wykres nie przecina osi OX i funkcja nie ma miejsc zerowych.`],
 a:`wierzchołek (${N(a)}, ${N(b)}); ZW = ⟨${N(b)}, ∞); miejsca zerowe: ${z.length?z.map(N).join(" i "):"brak"}; f(x) = ${ax(a)}${sgn(b)}`,
 sc:mkSc([["Odczytanie współrzędnych wierzchołka.",1],["Podanie wzoru funkcji f.",1],["Podanie zbioru wartości.",1],["Wyznaczenie miejsc zerowych (lub stwierdzenie ich braku).",1]])}},3);

/* P2 |x−a|+b=c graficznie i algebraicznie */
reg("p",A,()=>{const a=nz(-4,4),d=ri(1,5),b=ri(-2,2),c=b+d,f=x=>Math.abs(x-a)+b;check(f(a-d)===c&&f(a+d)===c,"p2");
 const fg=fig(Math.min(-1,a-d-2),Math.max(1,a+d+2),Math.min(0,b)-1,c+3,[[f]],P=>{P.hl(c,{c:K.g,dash:0,w:1.8});P.pt(a-d,c,"",{c:K.g});P.pt(a+d,c,"",{c:K.g})},`Wykres funkcji f(x) = ${ax(a)}${sgn(b)} i prosta y = ${c}`);
 return{q:`Na rysunku przedstawiono wykres funkcji f(x) = ${ax(a)}${sgn(b)} oraz prostą y = ${c}. Rozwiąż równanie ${ax(a)}${sgn(b)} = ${c}: najpierw odczytaj rozwiązania z rysunku, a potem uzasadnij je algebraicznie.${fg}`,
 s:[`Rozwiązania równania f(x) = ${c} to odcięte punktów wspólnych wykresu i prostej y = ${c}: z rysunku x = ${N(a-d)} i x = ${N(a+d)}.`,`Algebraicznie: ${ax(a)} = ${c}${b===0?"":" "+(b>0?"−":"+")+" "+Math.abs(b)+" = "+d}.`,`Wartość bezwzględna jest równa ${d}, więc x − ${nw(a)} = ${d} lub x − ${nw(a)} = −${d}.`,`Stąd x = ${N(a+d)} lub x = ${N(a-d)}, co zgadza się z odczytem z rysunku.`],
 a:`x = ${N(a-d)} lub x = ${N(a+d)}`,sc:mkSc([["Odczytanie obu rozwiązań z rysunku lub zapisanie |x − a| = d.",1],["Rozwiązanie obu równań i podanie obu rozwiązań.",1]])}},3);

/* P3 nierówność z wartością bezwzględną */
reg("p",A,()=>{const a=nz(-4,4),d=ri(1,5),op=pk(["<","≤",">","≥"]),f=x=>Math.abs(x-a),sat=x=>op==="<"?f(x)<d:op==="≤"?f(x)<=d:op===">"?f(x)>d:f(x)>=d;
 const sym=op==="<"?LT:op===">"?GT:op;let n=0;for(let x=-10;x<=10;x++)if(sat(x))n++;
 const bnd=op==="<"||op==="≤",lc=op==="≤"||op==="≥",L=a-d,R=a+d;
 const set=bnd?`x ∈ ${ivl(N(L),N(R),lc,lc)}`:`x ∈ (−∞, ${N(L)}${lc?"⟩":")"} ∪ ${lc?"⟨":"("}${N(R)}, ∞)`;
 const fgq=fig(a-d-3,a+d+3,-1,d+3,[[f]],null,`Wykres funkcji y = ${ax(a)}`);
 const fgs=fig(a-d-3,a+d+3,-1,d+3,[[f]],P=>{P.hl(d,{c:K.g,dash:0,w:1.6});if(bnd)P.seg(L,0,R,0,{c:K.g,w:5});else{P.seg(a-d-3,0,L,0,{c:K.g,w:5});P.seg(R,0,a+d+3,0,{c:K.g,w:5})}
  P.pt(L,0,"",{hollow:!lc,c:K.g});P.pt(R,0,"",{hollow:!lc,c:K.g})},`Wykres y = ${ax(a)}, prosta y = ${d} i zbiór rozwiązań zaznaczony na osi OX`);
 return{q:`Rozwiąż nierówność ${ax(a)} ${sym} ${d}. Zapisz zbiór rozwiązań w postaci przedziału (lub sumy przedziałów) i podaj, ile liczb całkowitych z przedziału ⟨−10, 10⟩ spełnia tę nierówność. Pomocniczo możesz skorzystać z wykresu funkcji y = ${ax(a)}.${fgq}`,
 s:[`Interpretacja: |x − ${nw(a)}| to odległość liczby x od ${N(a)} na osi liczbowej; szukamy liczb, których odległość od ${N(a)} jest ${bnd?"mniejsza"+(lc?" lub równa":""):"większa"+(lc?" lub równa":"")} niż ${d}.`,
  bnd?`Nierówność jest równoważna podwójnej nierówności −${d} ${op==="<"?LT:"≤"} x − ${nw(a)} ${op==="<"?LT:"≤"} ${d}, czyli ${N(L)} ${op==="<"?LT:"≤"} x ${op==="<"?LT:"≤"} ${N(R)}.`:`Nierówność jest równoważna alternatywie: x − ${nw(a)} ${op===">"?GT:"≥"} ${d} lub x − ${nw(a)} ${op===">"?LT:"≤"} −${d}, czyli x ${op===">"?GT:"≥"} ${N(R)} lub x ${op===">"?LT:"≤"} ${N(L)}.`,
  `Zbiór rozwiązań: ${set}. Na wykresie to te x, dla których wykres leży ${bnd?"poniżej":"powyżej"} prostej y = ${d}${lc?" lub na niej":""}.${fgs}`,
  bnd?`Liczby całkowite: od ${N(L+(lc?0:1))} do ${N(R-(lc?0:1))}, czyli ${n} liczb.`:`Wszystkich liczb całkowitych w ⟨−10, 10⟩ jest 21; nie spełniają nierówności te z przedziału ${ivl(N(L+(lc?1:0)),N(R-(lc?1:0)),1,1)}, których jest ${21-n}. Spełnia ją więc ${n} liczb.`],
 a:`${set}; liczb całkowitych: ${n}`,sc:mkSc([["Zapisanie równoważnej nierówności (podwójnej lub alternatywy).",1],["Poprawny zbiór rozwiązań (z właściwym typem nawiasów).",1],["Poprawna liczba liczb całkowitych.",1]])}},4);

/* P4 symetrie wykresu funkcji liniowej */
reg("p",A,()=>{const k=pk([-3,-2,-1,1,2,3]),x0=nz(-3,3),m=-k*x0,f=x=>k*x+m,g=x=>-f(x),h=x=>f(-x);check(f(x0)===0&&g(x0)===0&&h(-x0)===0,"p4");
 const gk=-k,gm=-m,hk=-k,hm=m,fg=fig(-6,6,-8,8,[[f]],null,`Prosta y = ${lf(k,m)}`),
 fs=fig(-6,6,-8,8,[[f],[g,K.g],[h,K.ok]],P=>{lab(P,f,x0+3>5?x0-3:x0+2,"f",K.f);lab(P,g,-5,"g",K.g);lab(P,h,5,"h",K.ok)},`Wykresy f (niebieski), g (żółty) i h (zielony)`);
 return{q:`Na rysunku przedstawiono wykres funkcji liniowej f(x) = ${lf(k,m)}. Wykres funkcji g otrzymano z wykresu funkcji f przez symetrię względem osi OX, a wykres funkcji h przez symetrię względem osi OY. Wyznacz wzory funkcji g i h oraz podaj współrzędne punktów przecięcia wykresów g i h z osiami układu współrzędnych.${fg}`,
 s:[`Symetria względem osi OX zmienia znak wartości funkcji: g(x) = −f(x) = −(${lf(k,m)}) = ${lf(gk,gm)}.`,`Symetria względem osi OY zmienia znak argumentu: h(x) = f(−x) = ${k}·(−x)${sgn(m)} = ${lf(hk,hm)}.`,
  `Wykres g: z osią OY w punkcie (0, ${N(gm)}); z osią OX w punkcie (${N(x0)}, 0), bo ${lf(gk,gm)} = 0 dla x = ${N(x0)} (miejsce zerowe się nie zmienia).`,`Wykres h: z osią OY w punkcie (0, ${N(hm)}); z osią OX w punkcie (${N(-x0)}, 0), bo ${lf(hk,hm)} = 0 dla x = ${N(-x0)}.${fs}`],
 a:`g(x) = ${lf(gk,gm)}, h(x) = ${lf(hk,hm)}; g: (0, ${N(gm)}) i (${N(x0)}, 0); h: (0, ${N(hm)}) i (${N(-x0)}, 0)`,
 sc:mkSc([["Wzór funkcji g.",1],["Wzór funkcji h.",1],["Punkty przecięcia g z osiami.",1],["Punkty przecięcia h z osiami.",1]])}},3);

/* P5 przesunięcie paraboli */
reg("p",A,()=>{const p=ri(-3,3),q=ri(-4,2),u=nz(-3,3),v=nz(-4,4),f=x=>(x-p)*(x-p)+q,g=x=>(x-p-u)*(x-p-u)+q+v;
 const pp=p+u,qq=q+v,fg=fig(-8,8,Math.min(q,qq)-1,10,[[f]],P=>P.pt(p,q,"W",{dx:-8,dy:-8,a:"end"}),`Parabola y = ${qd(1,-2*p,p*p+q)}`);
 const fs=fig(-8,8,Math.min(q,qq)-1,10,[[f,K.f,1.8,1],[g,K.g]],P=>P.pt(p,q,"",{r:3}).pt(pp,qq,"W′",{dx:8,dy:-8}),`Parabola f (przerywana) i jej obraz g (żółta)`);
 const cc=pp*pp+qq;check(g(0)===cc&&f(p)===q,"p5");
 return{q:`Na rysunku przedstawiono wykres funkcji f(x) = ${qd(1,-2*p,p*p+q)}. Wykres funkcji g otrzymano z wykresu funkcji f przez przesunięcie o ${Math.abs(u)} ${jn(Math.abs(u))} ${u>0?"w prawo":"w lewo"} oraz o ${Math.abs(v)} ${jn(Math.abs(v))} ${v>0?"w górę":"w dół"}. Zapisz wzór funkcji g w postaci kanonicznej i ogólnej, podaj współrzędne wierzchołka paraboli, zbiór wartości funkcji g oraz punkt przecięcia jej wykresu z osią OY.${fg}`,
 s:[`Postać kanoniczna f: f(x) = ${kan(p,q)}; wierzchołek W = (${N(p)}, ${N(q)}), co zgadza się z rysunkiem.`,`Przesunięcie o wektor [${N(u)}, ${N(v)}] zamienia x na ${shf(u)} i ${v<0?"odejmuje "+(-v):"dodaje "+v} od wartości: g(x) = f(${shf(u)}) ${v<0?"− "+(-v):"+ "+v}. Wierzchołek przesuwa się z (${N(p)}, ${N(q)}) do (${N(p)} ${u<0?"−":"+"} ${Math.abs(u)}, ${N(q)} ${v<0?"−":"+"} ${Math.abs(v)}) = (${N(pp)}, ${N(qq)}).`,
  `Postać kanoniczna: g(x) = ${kan(pp,qq)}; wierzchołek W′ = (${N(pp)}, ${N(qq)}).`,`Postać ogólna: g(x) = ${qd(1,-2*pp,cc)}.`,`Ramiona skierowane w górę, więc ZW = ⟨${N(qq)}, ∞). Punkt przecięcia z osią OY: g(0) = ${N(cc)}, czyli (0, ${N(cc)}).${fs}`],
 a:`g(x) = ${kan(pp,qq)} = ${qd(1,-2*pp,cc)}; W′ = (${N(pp)}, ${N(qq)}); ZW = ⟨${N(qq)}, ∞); OY: (0, ${N(cc)})`,
 sc:mkSc([["Wzór g w postaci kanonicznej.",1],["Wzór g w postaci ogólnej.",1],["Wierzchołek i zbiór wartości.",1],["Punkt przecięcia z osią OY.",1]])}},3);

/* P6 g(x)=|kx+m| */
reg("p",A,()=>{const k=pk([-3,-2,-1,1,2,3]),x0=nz(-3,3),m=-k*x0,t=ri(1,3),c=Math.abs(k)*t,g=x=>Math.abs(k*x+m);check(g(x0)===0&&g(x0+t)===c&&g(x0-t)===c,"p6");
 const fg=fig(x0-5,x0+5,-1,10,[[g]],P=>P.pt(x0,0,""),`Wykres funkcji g(x) = ${"|"+lf(k,m)+"|"}`);
 const fs=fig(x0-5,x0+5,-1,10,[[g]],P=>{P.hl(c,{c:K.g,dash:0,w:1.6});P.seg(x0-t,0,x0+t,0,{c:K.g,w:5});P.pt(x0-t,c,"").pt(x0+t,c,"")},`Wykres g, prosta y = ${c} i zbiór rozwiązań nierówności`);
 return{q:`Funkcja g jest określona wzorem g(x) = |${lf(k,m)}|. Jej wykres przedstawiono na rysunku. Odczytaj z wykresu miejsce zerowe i zbiór wartości funkcji g, a następnie rozwiąż algebraicznie nierówność g(x) ≤ ${c}.${fg}`,
 s:[`Wykres dotyka osi OX w jednym punkcie: miejsce zerowe x = ${N(x0)}. Sprawdzenie: ${lf(k,m)} = 0 ⇔ x = ${N(x0)}.`,`Wartość bezwzględna nie jest ujemna, a wartość 0 funkcja przyjmuje, więc ZW = ⟨0, ∞).`,
  `Nierówność |${lf(k,m)}| ≤ ${c} jest równoważna podwójnej nierówności −${c} ≤ ${lf(k,m)} ≤ ${c}.`,`Odejmujemy ${nw(m)}: ${N(-c-m)} ≤ ${lead(k,"x")} ≤ ${N(c-m)}, a potem dzielimy przez ${N(k)}${k<0?" (zmieniamy zwroty nierówności)":""}: ${N(x0-t)} ≤ x ≤ ${N(x0+t)}.${fs}`],
 a:`x₀ = ${N(x0)}; ZW = ⟨0, ∞); x ∈ ⟨${N(x0-t)}, ${N(x0+t)}⟩`,sc:mkSc([["Odczytanie miejsca zerowego i zbioru wartości.",1],["Zapisanie podwójnej nierówności.",1],["Poprawny zbiór rozwiązań.",1]])}},3);

/* P7 liczba rozwiązań f(x)=m w zależności od m */
reg("p",A,()=>{const a=nz(-3,3),b=ri(-2,3),f=x=>Math.abs(x-a)+b,d=ri(1,3);
 const fg=fig(a-6,a+6,Math.min(0,b)-1,Math.max(b,0)+7,[[f]],P=>P.pt(a,b,"W",{dx:7,dy:-9}),`Wykres funkcji f(x) = ${ax(a)}${sgn(b)} z zaznaczonym wierzchołkiem`);
 const fs=fig(a-6,a+6,Math.min(0,b)-1,Math.max(b,0)+7,[[f]],P=>{P.hl(b+d,{c:K.g,dash:0,w:1.6});P.hl(b,{c:K.ok,dash:0,w:1.6});P.hl(b-1,{c:K.bad,dash:0,w:1.6});P.pt(a-d,b+d,"").pt(a+d,b+d,"").pt(a,b,"")},`Wykres f oraz proste y = ${b+d} (dwa punkty), y = ${b} (jeden) i y = ${b-1} (brak punktów)`);
 check(cnt(x=>f(x)-(b+d),a-9,a+9)===2&&cnt(x=>f(x)-(b-1),a-9,a+9)===0,"p7");
 return{q:`Na rysunku przedstawiono wykres funkcji f(x) = ${ax(a)}${sgn(b)}. Podaj, dla jakich wartości parametru m równanie f(x) = m ma: a) dwa różne rozwiązania, b) dokładnie jedno rozwiązanie, c) nie ma rozwiązań. Dla m = ${b+d} wyznacz te rozwiązania.${fg}`,
 s:[`Liczba rozwiązań równania f(x) = m to liczba punktów wspólnych wykresu f i poziomej prostej y = m.`,`Zbiór wartości funkcji to ⟨${N(b)}, ∞), a najmniejszą wartość ${N(b)} funkcja przyjmuje tylko dla x = ${N(a)}.`,
  `Dla m ${GT} ${N(b)} prosta przecina oba ramiona wykresu: dwa rozwiązania (na rysunku żółta prosta y = ${b+d}). Dla m = ${N(b)} prosta przechodzi przez wierzchołek: jedno rozwiązanie x = ${N(a)} (zielona). Dla m ${LT} ${N(b)} prosta leży pod wykresem: brak rozwiązań (czerwona).${fs}`,`Dla m = ${b+d}: ${ax(a)}${sgn(b)} = ${b+d}, czyli ${ax(a)} = ${d}, więc x = ${N(a-d)} lub x = ${N(a+d)}.`],
 a:`a) m ${GT} ${N(b)}; b) m = ${N(b)}; c) m ${LT} ${N(b)}; dla m = ${b+d}: x = ${N(a-d)} lub x = ${N(a+d)}`,sc:mkSc([["Ustalenie, że liczba rozwiązań to liczba punktów wspólnych z prostą y = m.",1],["Poprawne przedziały m dla trzech przypadków.",1],["Rozwiązania dla m = "+(b+d)+".",1]])}},3);

/* P8 funkcja wykładnicza: przesunięcie */
reg("p",A,()=>{const be=pk([2,3]),u=ri(1,3),k=pk([1,2]),v=-Math.pow(be,k),g=x=>Math.pow(be,x+u)+v,f=x=>Math.pow(be,x);check(Math.abs(g(k-u))<1e-9,"p8");
 const y1=be===2?9:14,fg=fig(-6,4,v-1,y1,[[f]],P=>P.pt(0,1,"(0, 1)",{dx:8,dy:-8}),`Wykres funkcji f(x) = ${be}ˣ`);
 const fs=fig(-6,4,v-1,y1,[[f,K.f,1.8,1],[g,K.g]],P=>{P.hl(v,{c:K.bad,w:1.4}).pt(k-u,0,"").pt(0,g(0),"")},`Wykres f (przerywany), wykres g (żółty) i asymptota y = ${v}`);
 const g0=Math.pow(be,u)+v;
 return{q:`Na rysunku przedstawiono wykres funkcji f(x) = ${be}ˣ. Wykres funkcji g otrzymano z wykresu f przez przesunięcie o ${u} ${jn(u)} w lewo i o ${-v} ${jn(-v)} w dół. Zapisz wzór funkcji g, podaj równanie asymptoty poziomej jej wykresu, zbiór wartości, punkt przecięcia z osią OY oraz miejsce zerowe.${fg}`,
 s:[`Przesunięcie w lewo o ${u} zamienia x na x + ${u}, a przesunięcie w dół o ${-v} odejmuje ${-v}: g(x) = ${be}^(x + ${u}) − ${-v}.`,
  `Asymptotą pozioma wykresu f jest oś OX (y = 0); po przesunięciu w dół o ${-v}: y = ${N(v)}.`,`Wartości ${be}^(x+${u}) są dodatnie i mogą być dowolnie bliskie 0, więc ZW = (${N(v)}, ∞).`,`Oś OY: g(0) = ${be}${sup(u)} − ${-v} = ${Math.pow(be,u)} − ${-v} = ${N(g0)}, punkt (0, ${N(g0)}).`,`Miejsce zerowe: ${be}^(x+${u}) = ${-v} = ${be}${sup(k)}, więc x + ${u} = ${k}, x = ${k-u}.${fs}`],
 a:`g(x) = ${be}^(x+${u}) − ${-v}; y = ${N(v)}; ZW = (${N(v)}, ∞); (0, ${N(g0)}); x = ${k-u}`,sc:mkSc([["Wzór funkcji g.",1],["Równanie asymptoty i zbiór wartości.",1],["Punkt przecięcia z osią OY.",1],["Miejsce zerowe.",1]])}},3);

/* P9 hiperbola: przesunięcie */
reg("p",A,()=>{const a=nz(-3,3),b=pk([-2,-1,1,2]),t=ri(1,3),k=b*t,f=x=>k/x,g=x=>k/(x-a)+b;check(Math.abs(g(a-t))<1e-9,"p9");
 const fg=fig(-7,7,-7,7,[[f]],null,`Wykres funkcji f(x) = ${N(k)}/x`),
 fs=fig(a-7,a+7,-7,7,[[f,K.f,1.6,1],[g,K.g]],P=>{P.vl(a,{c:K.bad,dash:1}).hl(b,{c:K.bad,dash:1}).pt(a-t,0,"")},`Wykres f (przerywany), wykres g (żółty) i asymptoty x = ${a}, y = ${b}`);
 const dm=`ℝ ∖ {${N(a)}}`;
 return{q:`Na rysunku przedstawiono wykres funkcji f(x) = ${N(k)}/x. Wykres funkcji g otrzymano z wykresu f przez przesunięcie o wektor [${N(a)}, ${N(b)}]. Zapisz wzór funkcji g, podaj jej dziedzinę, równania asymptot wykresu oraz miejsce zerowe i wartość g(${N(a+1)}).${fg}`,
 s:[`Przesunięcie o wektor [${N(a)}, ${N(b)}] zamienia x na x − ${nw(a)} i dodaje ${N(b)}: g(x) = ${N(k)}/(x − ${nw(a)})${sgn(b)}.`,`Mianownik nie może być zerem: x ≠ ${N(a)}, więc D = ${dm}.`,`Asymptoty przesuwają się razem z wykresem: pionowa x = ${N(a)} i pozioma y = ${N(b)}.`,`Miejsce zerowe: ${N(k)}/(x − ${nw(a)}) = ${N(-b)}, więc x − ${nw(a)} = ${N(k)}/${nw(-b)} = ${N(-t)}, x = ${N(a-t)}.`,`g(${N(a+1)}) = ${N(k)}/(${N(a+1)} − ${nw(a)})${sgn(b)} = ${N(k)}${sgn(b)} = ${N(k+b)}.${fs}`],
 a:`g(x) = ${N(k)}/(x − ${nw(a)})${sgn(b)}; D = ${dm}; x = ${N(a)}, y = ${N(b)}; x₀ = ${N(a-t)}; g(${N(a+1)}) = ${N(k+b)}`,sc:mkSc([["Wzór funkcji g.",1],["Dziedzina i asymptoty.",1],["Miejsce zerowe.",1],["Wartość g("+N(a+1)+").",1]])}},3);

/* P10 łamana: −f(x), f(−x), f(x−u)+v */
reg("p",A,()=>{const n=5;let x=ri(-5,-3);const xs=[x],ys=[];for(let i=1;i<n;i++){x+=ri(1,2);xs.push(x)}let y=ri(-2,3);ys.push(y);for(let i=1;i<n;i++){let ny;do ny=ri(-3,4);while(ny===y);y=ny;ys.push(y)}
 const V=xs.map((x,i)=>[x,ys[i]]),u=pk([-2,-1,1,2]),v=pk([-2,-1,1,2]);
 const G=V.map(p=>[p[0],-p[1]]),H=V.map(p=>[-p[0],p[1]]).reverse(),Kk=V.map(p=>[p[0]+u,p[1]+v]);const sp=p=>`(${N(p[0])}, ${N(p[1])})`;
 const base=(P,w)=>{P.grid().axes()};
 const pl=(pts,c,dash)=>P=>P.poly(pts,{open:1,c,dash,fill:"none"});
 const fg=(()=>{const P=D.plot({x0:-8,x1:8,y0:-6,y1:7,tx:1,ty:1,lx:2,ly:1,w:340,h:250});P.grid().axes().poly(V,{open:1,c:K.f,w:2.4});V.forEach(p=>P.pt(p[0],p[1],"",{c:K.f,r:3.2}));return P.out("Łamana będąca wykresem funkcji f")})();
 const fs=(()=>{const P=D.plot({x0:-8,x1:8,y0:-6,y1:7,tx:1,ty:1,lx:2,ly:1,w:340,h:250});P.grid().axes().poly(V,{open:1,c:K.f,w:2.2});P.poly(G,{open:1,c:K.g,w:2.2});P.poly(H,{open:1,c:K.ok,w:2.2});P.poly(Kk,{open:1,c:K.vio,w:2.2});
  P.txt(8,6.6,"f",{c:K.f,dx:-30,dy:6}).txt(8,6.6,"y = −f(x)",{c:K.g,dx:-70,dy:22}).txt(8,6.6,"y = f(−x)",{c:K.ok,dx:-70,dy:38}).txt(8,6.6,"y = f("+shf(u)+")"+sgn(v),{c:K.vio,dx:-70,dy:54});return P.out("Wykres f i trzy jego obrazy")})();
 const zw=a=>`⟨${N(Math.min(...a.map(p=>p[1])))}, ${N(Math.max(...a.map(p=>p[1])))}⟩`;
 return{q:`Wykres funkcji f jest łamaną o wierzchołkach ${V.map(sp).join(", ")} (rysunek). Podaj współrzędne wierzchołków wykresów funkcji: a) g(x) = −f(x), b) h(x) = f(−x), c) k(x) = f(${shf(u)}) ${v<0?"− "+(-v):"+ "+v}. Podaj też zbiór wartości funkcji f i funkcji g.${fg}`,
 s:[`Wykres f(x) → −f(x): odbicie względem osi OX, zmieniamy znak drugiej współrzędnej: ${G.map(sp).join(", ")}.`,`Wykres f(x) → f(−x): odbicie względem osi OY, zmieniamy znak pierwszej współrzędnej: ${H.slice().reverse().map(sp).join(", ")}.`,`Wykres f(x) → f(${shf(u)}) ${v<0?"− "+(-v):"+ "+v}: przesunięcie o wektor [${N(u)}, ${N(v)}], do obu współrzędnych dodajemy odpowiednio ${N(u)} i ${N(v)}: ${Kk.map(sp).join(", ")}.`,`ZW(f) = ${zw(V)}, ZW(g) = ${zw(G)} (odbicie względem OX zamienia najmniejszą i największą wartość).${fs}`],
 a:`g: ${G.map(sp).join(", ")}; h: ${H.slice().reverse().map(sp).join(", ")}; k: ${Kk.map(sp).join(", ")}; ZW(f) = ${zw(V)}, ZW(g) = ${zw(G)}`,sc:mkSc([["Wierzchołki wykresu g.",1],["Wierzchołki wykresu h.",1],["Wierzchołki wykresu k.",1],["Zbiory wartości f i g.",1]])}},3);

/* P11 pole trójkąta ograniczonego wykresem |x−a| i osią OX */
reg("p",A,()=>{const a=nz(-3,3),k=pk([1,2,3]),t=ri(2,4),h=k*t,f=x=>-k*Math.abs(x-a)+h,S=k*t*t;check(f(a-t)===0&&f(a+t)===0&&Math.abs(2*t*h/2-S)<1e-9,"p11");
 const fg=fig(a-t-3,a+t+3,-2,h+3,[[f]],P=>{P.poly([[a-t,0],[a+t,0],[a,h]],{fill:"rgba(251,191,36,.25)",c:"rgba(0,0,0,0)",w:0}).pt(a-t,0,"A",{dx:-7,dy:-9,a:"end"}).pt(a+t,0,"B",{dx:7,dy:-9}).pt(a,h,"W",{dx:9,dy:5})},`Wykres funkcji f, oś OX i trójkąt ABW`);
 return{q:`Funkcja f jest określona wzorem f(x) = −${k===1?"":k}${ax(a)} + ${h}. Wykres funkcji f przecina oś OX w punktach A i B, a jego wierzchołkiem jest punkt W (rysunek). Oblicz pole trójkąta ABW.${fg}`,
 s:[`Wierzchołek W: ${ax(a)} = 0 dla x = ${N(a)}, więc W = (${N(a)}, ${h}).`,`Miejsca zerowe: ${k===1?"":k}${ax(a)} = ${h}, więc ${ax(a)} = ${t}, czyli x = ${N(a-t)} lub x = ${N(a+t)}. A = (${N(a-t)}, 0), B = (${N(a+t)}, 0).`,`Podstawa AB = ${N(a+t)} − ${nw(a-t)} = ${2*t}, wysokość to odległość W od osi OX, czyli ${h}.`,`P = ½·${2*t}·${h} = ${N(S)}.`],
 a:`P = ${N(S)}`,sc:mkSc([["Wyznaczenie współrzędnych A, B i W.",1],["Obliczenie długości podstawy i wysokości.",1],["Obliczenie pola.",1]])}},3);

/* P12 zadanie kontekstowe: odległość od punktu */
reg("p",A,()=>{const v=pk([10,12,15,20,30]),t0=ri(1,3),s=v*t0,d=t=>Math.abs(s-v*t),T=2*t0+1,tt=pk([0.5,1,1.5].filter(z=>z<t0)),c=v*tt;
 const ts=[t0-tt,t0+tt];check(ts.every(t=>Math.abs(d(t)-c)<1e-9)&&ts[0]>0,"p12");
 const st=v>=20?v:v*2,fg=gp(0,T,-st/2,Math.ceil((s+v)/st)*st,[[d]],null,"Wykres odległości od punktu P w zależności od czasu",{tx:1,ty:st,ly:st,xn:"t [h]",yn:"d [km]",lx:1});
 const fs=gp(0,T,-st/2,Math.ceil((s+v)/st)*st,[[d]],P=>{P.hl(c,{c:K.g,dash:0,w:1.6}).pt(ts[0],c,"").pt(ts[1],c,"").pt(t0,0,"")},`Wykres d(t), prosta d = ${c} i punkty przecięcia`,{tx:1,ty:st,ly:st,xn:"t [h]",yn:"d [km]",lx:1});
 return{q:`Rowerzysta jedzie prostą drogą ze stałą prędkością ${v} km/h w stronę punktu P, mija go i jedzie dalej. W chwili t = 0 (t w godzinach) jest w odległości ${s} km od P. Odległość rowerzysty od punktu P opisuje funkcja d(t) = |${s} − ${v}t| (rysunek). a) Po jakim czasie rowerzysta minie punkt P? b) W jakich chwilach jest w odległości ${c} km od P? c) Podaj zbiór wartości funkcji d dla t ∈ ⟨0, ${T}⟩.${fg}`,
 s:[`Punkt P mija wtedy, gdy d(t) = 0: ${s} − ${v}t = 0, więc t = ${N(t0)} h (miejsce zerowe widoczne na wykresie).`,`d(t) = ${c}: |${s} − ${v}t| = ${c}, czyli ${s} − ${v}t = ${c} lub ${s} − ${v}t = −${c}.`,`Stąd t = ${N((s-c)/v)} h lub t = ${N((s+c)/v)} h (rysunek).${fs}`,`Dla t ∈ ⟨0, ${T}⟩ najmniejsza wartość to 0 (dla t = ${t0}); największa jest na końcach przedziału: d(0) = ${s}, d(${T}) = ${N(d(T))}, więc maksimum to ${N(Math.max(s,d(T)))}. ZW = ⟨0, ${N(Math.max(s,d(T)))}⟩.`],
 a:`a) po ${N(t0)} h; b) po ${N((s-c)/v)} h i po ${N((s+c)/v)} h; c) ⟨0, ${N(Math.max(s,d(T)))}⟩`,sc:mkSc([["Miejsce zerowe funkcji d.",1],["Rozwiązanie równania |"+s+" − "+v+"t| = "+c+" (obie chwile).",1],["Zbiór wartości na przedziale.",1]])}},3);

/* ============ zamknięte, podstawa ============ */
regC("p",A,()=>{const a=nz(-4,4),d=ri(1,5),op=pk(["<",">"]),L=a-d,R=a+d;const ok=op==="<"?`(${N(L)}, ${N(R)})`:`(−∞, ${N(L)}) ∪ (${N(R)}, ∞)`;
 return{q:`Zbiorem rozwiązań nierówności ${ax(a)} ${op==="<"?LT:GT} ${d} jest`,a:ok,w:[op==="<"?`(−∞, ${N(L)}) ∪ (${N(R)}, ∞)`:`(${N(L)}, ${N(R)})`,`(${N(-R)}, ${N(-L)})`,`(${N(L)}, ∞)`],
 s:[`Odległość x od ${N(a)} ma być ${op==="<"?"mniejsza":"większa"} niż ${d}.`,op==="<"?`−${d} ${LT} x − ${nw(a)} ${LT} ${d}, więc ${N(L)} ${LT} x ${LT} ${N(R)}.`:`x − ${nw(a)} ${GT} ${d} lub x − ${nw(a)} ${LT} −${d}, czyli x ${GT} ${N(R)} lub x ${LT} ${N(L)}.`]}});
regC("p",A,()=>{const a=nz(-3,3),b=ri(-3,3),f=x=>Math.abs(x-a)+b,fg=fig(a-6,a+6,Math.min(0,b)-1,Math.max(b,0)+6,[[f]],P=>P.pt(a,b,""),`Wykres funkcji f`);
 return{q:`Na rysunku przedstawiono wykres funkcji f. Zbiorem wartości funkcji f jest${fg}`,a:`⟨${N(b)}, ∞)`,w:[`(${N(b)}, ∞)`,N(a)===N(b)?`(−∞, ${N(b)})`:`⟨${N(a)}, ∞)`,`(−∞, ${N(b)}⟩`],s:[`Wierzchołek wykresu ma współrzędne (${N(a)}, ${N(b)}).`,`Jest to najmniejsza wartość funkcji, a ramiona idą w górę, więc ZW = ⟨${N(b)}, ∞).`]}});
regC("p",A,()=>{const a=nz(-3,3),b=ri(-2,2),f=x=>Math.abs(x-a)+b;
 return{q:`Równanie ${ax(a)}${sgn(b)} = m z niewiadomą x ma dokładnie dwa rozwiązania wtedy i tylko wtedy, gdy`,a:`m ${GT} ${N(b)}`,w:[`m ≥ ${N(b)}`,`m = ${N(b)}`,`m ${LT} ${N(b)}`],s:[`Funkcja f(x) = ${ax(a)}${sgn(b)} ma najmniejszą wartość ${N(b)} w x = ${N(a)}.`,`Prosta y = m przecina wykres w dwóch punktach tylko, gdy leży powyżej wierzchołka: m ${GT} ${N(b)}. Dla m = ${N(b)} jest jedno rozwiązanie.`]}});
regC("p",A,()=>{const p=nz(-4,4),q=nz(-4,4),u=nz(-3,3),k=pk([1,2]);
 const t=k===1?`symetrię względem osi OX`:`symetrię względem osi OY`,x1=k===1?p:-p,y1=k===1?-q:q;
 return{q:`Punkt P = (${N(p)}, ${N(q)}) należy do wykresu funkcji f. Wykres funkcji g otrzymano z wykresu f przez ${t}. Do wykresu funkcji g należy punkt`,a:`(${N(x1)}, ${N(y1)})`,w:[`(${N(-p)}, ${N(-q)})`,k===1?`(${N(-p)}, ${N(q)})`:`(${N(p)}, ${N(-q)})`,`(${N(q)}, ${N(p)})`,`(${N(p+1)}, ${N(q)})`,`(${N(p)}, ${N(q+1)})`],s:[k===1?`Symetria względem osi OX zmienia znak drugiej współrzędnej: g(x) = −f(x).`:`Symetria względem osi OY zmienia znak pierwszej współrzędnej: g(x) = f(−x).`,`Obrazem punktu (${N(p)}, ${N(q)}) jest punkt (${N(x1)}, ${N(y1)}).`]}});
regC("p",A,()=>{const a=nz(-5,5),d=ri(1,6);return{q:`Suma wszystkich rozwiązań równania ${ax(a)} = ${d} jest równa`,a:N(2*a),w:[N(a),N(2*d),"0",N(a+d),N(d)],s:[`x − ${nw(a)} = ${d} lub x − ${nw(a)} = −${d}, więc x = ${N(a+d)} lub x = ${N(a-d)}.`,`Suma: ${N(a+d)} + ${nw(a-d)} = ${N(2*a)}.`]}});
regC("p",A,()=>{const a=nz(-4,4),d=ri(1,5);return{q:`Liczba wszystkich liczb całkowitych spełniających nierówność ${ax(a)} ≤ ${d} jest równa`,a:2*d+1,w:[2*d,2*d-1,d+1],s:[`${ax(a)} ≤ ${d} ⇔ ${N(a-d)} ≤ x ≤ ${N(a+d)}.`,`Jest to ${2*d+1} kolejnych liczb całkowitych: od ${N(a-d)} do ${N(a+d)}.`]}});

/* ================= ROZSZERZENIE ================= */
const cntTxt=(rows)=>`<table>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>`;
/* R1 |f(x)| = m dla f kwadratowej */
reg("r",A,()=>{const p=ri(-3,3),s=ri(2,4),h=s*s,f=x=>(x-p)*(x-p)-h,g=x=>Math.abs(f(x));const c=p*p-h;
 const fg=fig(p-s-3,p+s+3,-1,h+5,[[g]],P=>P.pt(p,h,`(${p}, ${h})`,{dx:8,dy:-8}).pt(p-s,0,"").pt(p+s,0,""),`Wykres funkcji y = |${qd(1,-2*p,c)}|`);
 const fs=fig(p-s-3,p+s+3,-1,h+5,[[g]],P=>{P.hl(h/2,{c:K.g,dash:0,w:1.5}).hl(h,{c:K.ok,dash:0,w:1.5}).hl(h*1.4,{c:K.bad,dash:0,w:1.5})},`Wykres y = |f(x)| z prostymi y = m dla trzech wartości m`);
 const mm=[h/2,h*1.4];check(cnt(x=>g(x)-mm[0],p-12,p+12)===4&&cnt(x=>g(x)-mm[1],p-12,p+12)===2&&cnt(x=>g(x)-(-1),p-12,p+12)===0,"r1");
 return{q:`Na rysunku przedstawiono wykres funkcji g(x) = |f(x)|, gdzie f(x) = ${qd(1,-2*p,c)}. Wyznacz zbiór wartości funkcji g oraz podaj, w zależności od parametru m, liczbę rozwiązań równania |${qd(1,-2*p,c)}| = m.${fg}`,
 s:[`Wykres f to parabola o wierzchołku (${N(p)}, ${N(-h)}) i miejscach zerowych ${N(p-s)} i ${N(p+s)}. Część wykresu pod osią OX odbijamy symetrycznie względem OX: powstaje wykres g(x) = |f(x)|.`,`Wartości g są nieujemne i przyjmują wszystkie wartości z ⟨0, ∞): ZW = ⟨0, ∞). Lokalne maksimum g w x = ${N(p)} wynosi ${h}.`,
  `Liczba rozwiązań to liczba punktów wspólnych wykresu g i prostej y = m.${fs}`,
  cntTxt([[`m ${LT} 0`,"brak rozwiązań"],["m = 0","2 rozwiązania"],[`0 ${LT} m ${LT} ${h}`,"4 rozwiązania"],[`m = ${h}`,"3 rozwiązania"],[`m ${GT} ${h}`,"2 rozwiązania"]])],
 a:`ZW = ⟨0, ∞); m ${LT} 0: 0 rozwiązań; m = 0: 2; 0 ${LT} m ${LT} ${h}: 4; m = ${h}: 3; m ${GT} ${h}: 2`,sc:mkSc([["Odbicie części wykresu i wyznaczenie wysokości lokalnego maksimum "+h+".",1],["Zbiór wartości funkcji g.",1],["Poprawne przypadki m ≤ 0 oraz m = "+h+".",1],["Pełna, poprawna odpowiedź dla wszystkich m.",1]])}},3);

/* R2 f(|x|) dla f kwadratowej */
reg("r",A,()=>{const p=pk([2,3,4]),q=ri(1,8),f=x=>(x-p)*(x-p)-q,g=x=>f(Math.abs(x)),c0=p*p-q;
 const fg=fig(-p-4,p+4,-q-1,Math.max(c0,0)+7,[[g]],P=>P.pt(0,c0,`(0, ${c0})`,{dx:8,dy:-8}).pt(p,-q,"").pt(-p,-q,""),`Wykres funkcji g(x) = f(|x|)`);
 const ms=[(-q+c0)/2,c0+2,-q-1];check(cnt(x=>g(x)-ms[0],-30,30)===4&&cnt(x=>g(x)-ms[1],-30,30)===2&&cnt(x=>g(x)-ms[2],-30,30)===0,"r2");
 const fs=fig(-p-4,p+4,-q-1,Math.max(c0,0)+7,[[g]],P=>{P.hl(ms[0],{c:K.g,dash:0,w:1.5}).hl(c0,{c:K.ok,dash:0,w:1.5}).hl(c0+2,{c:K.bad,dash:0,w:1.5})},`Wykres g i proste y = m`);
 return{q:`Dana jest funkcja f(x) = ${qd(1,-2*p,c0)}. Funkcja g jest określona wzorem g(x) = f(|x|). Wykres funkcji g przedstawiono na rysunku. Podaj zbiór wartości funkcji g i przedziały jej monotoniczności, a następnie wyznacz liczbę rozwiązań równania f(|x|) = m w zależności od parametru m.${fg}`,
 s:[`Dla x ≥ 0 jest g(x) = f(x); dla x ${LT} 0 wykres g jest odbiciem tej części względem osi OY (g jest parzysta).`,`Parabola f ma wierzchołek (${p}, ${-q}), więc g ma minimum ${-q} w punktach x = ${-p} i x = ${p}, ZW = ⟨${N(-q)}, ∞). Wartość g(0) = f(0) = ${c0}.`,
  `Monotoniczność: g maleje w (−∞, ${-p}⟩ i w ⟨0, ${p}⟩, rośnie w ⟨${-p}, 0⟩ i w ⟨${p}, ∞).`,`Równanie f(|x|) = m: każdemu rozwiązaniu t ${GT} 0 odpowiadają dwa rozwiązania x = ±t, a t = 0 daje jedno.${fs}`,
  cntTxt([[`m ${LT} ${-q}`,"brak rozwiązań"],[`m = ${-q}`,"2 rozwiązania"],[`${-q} ${LT} m ${LT} ${c0}`,"4 rozwiązania"],[`m = ${c0}`,"3 rozwiązania"],[`m ${GT} ${c0}`,"2 rozwiązania"]])],
 a:`ZW = ⟨${N(-q)}, ∞); maleje: (−∞, ${-p}⟩, ⟨0, ${p}⟩; rośnie: ⟨${-p}, 0⟩, ⟨${p}, ∞); m ${LT} ${-q}: 0; m = ${-q}: 2; ${-q} ${LT} m ${LT} ${c0}: 4; m = ${c0}: 3; m ${GT} ${c0}: 2`,
 sc:mkSc([["Zbiór wartości g.",1],["Przedziały monotoniczności.",1],["Przypadki: brak i dwa rozwiązania (skrajne).",1],["Przypadek trzech i czterech rozwiązań.",1]])}},3);

/* R3 |b^x − c| = m */
reg("r",A,()=>{const pr=pk([[2,4],[2,8],[4,8],[4,16],[8,16],[2,16]]),c=(pr[0]+pr[1])/2,m=(pr[1]-pr[0])/2,l1=Math.log2(pr[0]),l2=Math.log2(pr[1]),g=x=>Math.abs(Math.pow(2,x)-c);check(Math.abs(g(l1)-m)<1e-9&&Math.abs(g(l2)-m)<1e-9&&Number.isInteger(l1)&&Number.isInteger(l2),"r3");
 const fg=fig(-3,5,-1,c+6,[[g]],P=>P.hl(c,{c:K.bad,dash:1,w:1.3}).pt(Math.log2(c),0,"",{r:3}).txt(-3,c,"y = "+c,{dx:4,dy:-5,a:"start",c:K.bad}),`Wykres funkcji y = |2ˣ − ${c}|`);
 const fs=fig(-3,5,-1,c+6,[[g]],P=>P.hl(m,{c:K.g,dash:0,w:1.6}).hl(c/2,{c:K.ok,dash:0,w:1.5}).hl(c+2,{c:K.vio,dash:0,w:1.5}).pt(l1,m,"").pt(l2,m,""),`Wykres z prostymi y = m`);
 const mm=c/2;check(cnt(x=>g(x)-mm,-20,8)===2&&cnt(x=>g(x)-(c+2),-20,8)===1,"r3b");
 return{q:`Na rysunku przedstawiono wykres funkcji g(x) = |2ˣ − ${c}|. a) Rozwiąż równanie |2ˣ − ${c}| = ${m}. b) Wyznacz liczbę rozwiązań równania |2ˣ − ${c}| = k w zależności od parametru k.${fg}`,
 s:[`|2ˣ − ${c}| = ${m} ⇔ 2ˣ − ${c} = ${m} lub 2ˣ − ${c} = −${m}.`,`2ˣ = ${c+m} = 2${sup(l2)}, więc x = ${l2}, albo 2ˣ = ${c-m} = 2${sup(l1)}, więc x = ${l1}. Rozwiązania: x = ${l1} lub x = ${l2}.`,
  `Wykres g powstaje z wykresu y = 2ˣ − ${c} (asymptota y = −${c}) przez odbicie części pod osią OX; wartość 0 g przyjmuje w x = log₂${c}, a prosta y = ${c} jest asymptotą dla x → −∞.${fs}`,
  `Równanie 2ˣ = ${c} + k ma rozwiązanie zawsze, gdy ${c} + k ${GT} 0; równanie 2ˣ = ${c} − k ma rozwiązanie, gdy k ${LT} ${c}.`,
  cntTxt([[`k ${LT} 0`,"brak rozwiązań"],["k = 0","1 rozwiązanie"],[`0 ${LT} k ${LT} ${c}`,"2 rozwiązania"],[`k ≥ ${c}`,"1 rozwiązanie"]])],
 a:`a) x = ${l1} lub x = ${l2}; b) k ${LT} 0: 0; k = 0: 1; 0 ${LT} k ${LT} ${c}: 2; k ≥ ${c}: 1`,sc:mkSc([["Rozbicie równania na dwa równania wykładnicze.",1],["Rozwiązania z punktu a).",1],["Przypadki k ≤ 0 oraz k ≥ "+c+".",1],["Przypadek 0 < k < "+c+" i uzasadnienie.",1]])}},3);

/* R4 |x−a|+|x−b| */
reg("r",A,()=>{let a=ri(-4,1),b=a+ri(2,5);const S=a+b,d=b-a,f=x=>Math.abs(x-a)+Math.abs(x-b);let m0=d+2;while((S-m0)%2!==0)m0++;const x1=(S-m0)/2,x2=(S+m0)/2;check(f(x1)===m0&&f(x2)===m0&&m0>d,"r4");
 const fg=fig(a-4,b+4,-1,d+7,[[f]],P=>P.pt(a,d,"").pt(b,d,""),`Wykres funkcji f(x) = ${ax(a)} + ${ax(b)}`);
 const fs=fig(a-4,b+4,-1,d+7,[[f]],P=>{P.hl(m0,{c:K.g,dash:0,w:1.6}).seg(x1,0,x2,0,{c:K.g,w:5}).pt(x1,m0,"").pt(x2,m0,"").hl(d,{c:K.ok,dash:1,w:1.3})},`Wykres f, prosta y = ${m0} i zbiór rozwiązań nierówności f(x) ≤ ${m0}`);
 return{q:`Dana jest funkcja f(x) = ${ax(a)} + ${ax(b)}. Przedstaw f w postaci przedziałami liniowej i naszkicuj jej wykres (rysunek). Podaj zbiór wartości f, liczbę rozwiązań równania f(x) = m w zależności od m oraz rozwiąż nierówność f(x) ≤ ${m0}.${fg}`,
 s:[`Miejsca zerowe wyrażeń pod modułami: ${N(a)} i ${N(b)}. Rozpatrujemy trzy przedziały.`,`Dla x ${LT} ${N(a)}: f(x) = (${N(a)} − x) + (${N(b)} − x) = ${N(S)} − 2x. Dla ${N(a)} ≤ x ≤ ${N(b)}: f(x) = (x − ${nw(a)}) + (${N(b)} − x) = ${d}. Dla x ${GT} ${N(b)}: f(x) = 2x${S===0?"":" − "+nw(S)}.`,
  `Wykres: półprosta opadająca, odcinek poziomy na wysokości ${d} i półprosta rosnąca. ZW = ⟨${d}, ∞).`,`Liczba rozwiązań f(x) = m: dla m ${LT} ${d} brak; dla m = ${d} nieskończenie wiele (cały przedział ⟨${N(a)}, ${N(b)}⟩); dla m ${GT} ${d} dokładnie dwa.`,
  `Nierówność f(x) ≤ ${m0}: na ramionach ${S===0?"−2x":N(S)+" − 2x"} = ${m0} daje x = ${N(x1)}, a ${S===0?"2x":"2x − "+nw(S)} = ${m0} daje x = ${N(x2)}. Zbiór rozwiązań: x ∈ ⟨${N(x1)}, ${N(x2)}⟩.${fs}`],
 a:`ZW = ⟨${d}, ∞); m ${LT} ${d}: 0 rozwiązań; m = ${d}: nieskończenie wiele; m ${GT} ${d}: 2; f(x) ≤ ${m0} dla x ∈ ⟨${N(x1)}, ${N(x2)}⟩`,sc:mkSc([["Rozpatrzenie przedziałów i wzór f w każdym z nich.",1],["Zbiór wartości.",1],["Liczba rozwiązań f(x) = m we wszystkich przypadkach.",1],["Rozwiązanie nierówności.",1]])}},3);

/* R5 ||x−a|−b| */
reg("r",A,()=>{const a=ri(-3,3),b=ri(3,5),c=ri(1,b-1),f=x=>Math.abs(Math.abs(x-a)-b);check(f(a+b+c)===c&&f(a+b-c)===c&&f(a-b+c)===c&&f(a-b-c)===c,"r5");
 const fg=fig(a-b-4,a+b+4,-1,b+4,[[f]],P=>P.pt(a,b,`(${a}, ${b})`,{dx:8,dy:-8}).pt(a-b,0,"").pt(a+b,0,""),`Wykres funkcji y = ||x − ${a}| − ${b}|`.replace("− -","+ "));
 const fs=fig(a-b-4,a+b+4,-1,b+4,[[f]],P=>{P.hl(c,{c:K.g,dash:0,w:1.6});[a-b-c,a-b+c,a+b-c,a+b+c].forEach(x=>P.pt(x,c,""))},`Wykres z prostą y = ${c} i czterema punktami wspólnymi`);
 const ineq=`x ∈ (${N(a-b-c)}, ${N(a-b+c)}) ∪ (${N(a+b-c)}, ${N(a+b+c)})`;
 return{q:`Dana jest funkcja f(x) = ||${ax(a).slice(1,-1)}| − ${b}| (rysunek). a) Rozwiąż równanie f(x) = ${c}. b) Rozwiąż nierówność f(x) ${LT} ${c}. c) Podaj liczbę rozwiązań równania f(x) = m w zależności od m.${fg}`,
 s:[`Niech t = ${ax(a)}. Równanie |t − ${b}| = ${c} daje t = ${b+c} lub t = ${b-c}.`,`Oba warianty są dodatnie, więc ${ax(a)} = ${b+c} albo ${ax(a)} = ${b-c}: x = ${N(a+b+c)}, x = ${N(a-b-c)}, x = ${N(a+b-c)}, x = ${N(a-b+c)}.${fs}`,
  `Nierówność |t − ${b}| ${LT} ${c} ⇔ ${b-c} ${LT} t ${LT} ${b+c}, czyli ${b-c} ${LT} ${ax(a)} ${LT} ${b+c}.`,`Stąd ${ineq}.`,
  `Wykres: W-kształtny z lokalnym maksimum ${b} w x = ${N(a)}, zera w x = ${N(a-b)} i x = ${N(a+b)}. Liczba rozwiązań:`,cntTxt([[`m ${LT} 0`,"0"],["m = 0","2"],[`0 ${LT} m ${LT} ${b}`,"4"],[`m = ${b}`,"3"],[`m ${GT} ${b}`,"2"]])],
 a:`a) x ∈ {${N(a-b-c)}, ${N(a-b+c)}, ${N(a+b-c)}, ${N(a+b+c)}}; b) ${ineq}; c) m ${LT} 0: 0; m = 0: 2; 0 ${LT} m ${LT} ${b}: 4; m = ${b}: 3; m ${GT} ${b}: 2`,sc:mkSc([["Podstawienie t = |x − a| i rozwiązanie równania na t.",1],["Cztery rozwiązania równania.",1],["Rozwiązanie nierówności.",1],["Liczba rozwiązań w zależności od m.",1]])}},3);

/* R6 |f(x)| ≤ d dla trójmianu */
reg("r",A,()=>{const st=pk([[3,1],[5,1],[4,2],[5,3],[6,2],[7,1],[6,4]]),s=st[0],t=st[1],p=ri(-3,3),q=(s*s+t*t)/2,d=(s*s-t*t)/2,c=p*p-q,f=x=>(x-p)*(x-p)-q,g=x=>Math.abs(f(x));
 check(Number.isInteger(q)&&Number.isInteger(d)&&g(p-s)===d&&g(p-t)===d&&g(p+t)===d&&g(p+s)===d,"r6");
 const fg=fig(p-s-3,p+s+3,-1,Math.max(q,d)+4,[[g]],P=>P.hl(d,{c:K.g,dash:0,w:1.6}).pt(p,q,`(${p}, ${q})`,{dx:8,dy:-8}),`Wykres funkcji y = |${qd(1,-2*p,c)}| i prosta y = ${d}`);
 const fs=fig(p-s-3,p+s+3,-1,Math.max(q,d)+4,[[g]],P=>{P.hl(d,{c:K.g,dash:0,w:1.6}).seg(p-s,0,p-t,0,{c:K.g,w:5}).seg(p+t,0,p+s,0,{c:K.g,w:5}).pt(p-s,d,"").pt(p-t,d,"").pt(p+t,d,"").pt(p+s,d,"")},`Zbiór rozwiązań na osi OX`);
 const ans=`x ∈ ⟨${N(p-s)}, ${N(p-t)}⟩ ∪ ⟨${N(p+t)}, ${N(p+s)}⟩`;
 return{q:`Rozwiąż nierówność |${qd(1,-2*p,c)}| ≤ ${d}. Wykres funkcji y = |${qd(1,-2*p,c)}| i prostą y = ${d} przedstawiono na rysunku; zapisz rozwiązanie jako sumę przedziałów.${fg}`,
 s:[`Zapisujemy trójmian w postaci kanonicznej: ${qd(1,-2*p,c)} = (x − ${nw(p)})² − ${q}.`,`Nierówność |(x − ${nw(p)})² − ${q}| ≤ ${d} jest równoważna układowi: −${d} ≤ (x − ${nw(p)})² − ${q} ≤ ${d}.`,
  `Stąd ${q-d} ≤ (x − ${nw(p)})² ≤ ${q+d}, czyli ${t*t} ≤ (x − ${nw(p)})² ≤ ${s*s}.`,`Po spierwiastkowaniu: ${t} ≤ |x − ${nw(p)}| ≤ ${s}, więc ${t} ≤ x − ${nw(p)} ≤ ${s} lub −${s} ≤ x − ${nw(p)} ≤ −${t}.`,`${ans}.${fs}`],
 a:ans,sc:mkSc([["Zapisanie podwójnej nierówności.",1],["Sprowadzenie do "+t*t+" ≤ (x − p)² ≤ "+s*s+".",1],["Przejście do |x − p| i dwa przedziały.",1],["Poprawny zbiór rozwiązań.",1]])}},3);

/* R7 przekształcenia: odbicie części pod osią i przesunięcie */
reg("r",A,()=>{const st=pk([[3,1],[5,1],[4,2],[5,3],[6,2]]),s=st[0],t=st[1],c=(s*s+t*t)/2,v=(s*s-t*t)/2,u=ri(-3,3),g=x=>Math.abs((x-u)*(x-u)-c)-v,f=x=>x*x-c;
 check(Number.isInteger(c)&&Math.abs(g(u+s))<1e-9&&Math.abs(g(u-s))<1e-9&&Math.abs(g(u+t))<1e-9&&Math.abs(g(u-t))<1e-9,"r7");
 const fg=fig(-s-4,s+4,-c-2,c+3,[[f]],P=>P.pt(0,-c,`(0, ${-c})`,{dx:8,dy:-9}),`Wykres funkcji f(x) = x² − ${c}`);
 const y1=Math.max(g(u+s+2),c-v)+2,fs=fig(u-s-3,u+s+3,-v-2,Math.min(y1,c+6),[[g]],P=>{[u-s,u-t,u+t,u+s].forEach(x=>P.pt(x,0,""));P.pt(u,c-v,`(${u}, ${c-v})`,{dx:8,dy:-8}).hl(-v,{c:K.bad,dash:1,w:1.2})},`Wykres funkcji g`);
 return{q:`Wykres funkcji f(x) = x² − ${c} (rysunek) przekształcono w następujący sposób: najpierw część wykresu leżącą pod osią OX odbito symetrycznie względem tej osi, a następnie całość przesunięto o ${Math.abs(u)} ${jn(Math.abs(u))} ${u>=0?"w prawo":"w lewo"} i o ${v} ${jn(v)} w dół. Otrzymano wykres funkcji g. Zapisz wzór funkcji g, podaj jej zbiór wartości i wyznacz miejsca zerowe.${fg}`,
 s:[`Odbicie części wykresu pod osią OX daje funkcję |f(x)| = |x² − ${c}|.`,`Przesunięcie o wektor [${N(u)}, ${N(-v)}]: g(x) = |(x − ${nw(u)})² − ${c}| − ${v}.`,`|…| ≥ 0, więc g(x) ≥ −${v}, a wartość −${v} jest przyjmowana (gdy (x − ${nw(u)})² = ${c}). Zbiór wartości: ⟨${N(-v)}, ∞).`,
  `g(x) = 0 ⇔ |(x − ${nw(u)})² − ${c}| = ${v} ⇔ (x − ${nw(u)})² = ${c+v} lub (x − ${nw(u)})² = ${c-v}, czyli (x − ${nw(u)})² = ${s*s} lub ${t*t}.`,`Stąd x − ${nw(u)} = ±${s} lub ±${t}: x ∈ {${N(u-s)}, ${N(u-t)}, ${N(u+t)}, ${N(u+s)}}.${fs}`],
 a:`g(x) = |(x − ${nw(u)})² − ${c}| − ${v}; ZW = ⟨${N(-v)}, ∞); miejsca zerowe: ${[u-s,u-t,u+t,u+s].map(N).join(", ")}`,sc:mkSc([["Wzór funkcji g.",1],["Zbiór wartości g.",1],["Równanie g(x) = 0 sprowadzone do dwóch równań kwadratowych.",1],["Cztery miejsca zerowe.",1]])}},3);

/* R8 trzy moduły */
reg("r",A,()=>{let a,b,c;do{a=ri(-4,0);b=a+ri(1,3);c=b+ri(1,3)}while(((a+b+c)%3+3)%3!==0);const f=x=>Math.abs(x-a)+Math.abs(x-b)+Math.abs(x-c),S=a+b+c,mn=c-a;
 let m0=Math.max(f(a),f(c))+1;while(m0%3!==0)m0++;const x1=(S-m0)/3,x2=(S+m0)/3;check(f(b)===mn&&f(x1)===m0&&f(x2)===m0&&x1<a&&x2>c,"r8");
 const fg=fig(a-4,c+4,-1,m0+3,[[f]],P=>P.pt(b,mn,`(${b}, ${mn})`,{dx:8,dy:-9}),`Wykres funkcji f(x) = ${ax(a)} + ${ax(b)} + ${ax(c)}`);
 const fs=fig(a-4,c+4,-1,m0+3,[[f]],P=>P.hl(m0,{c:K.g,dash:0,w:1.6}).pt(x1,m0,"").pt(x2,m0,""),`Wykres f z prostą y = ${m0}`);
 return{q:`Dana jest funkcja f(x) = ${ax(a)} + ${ax(b)} + ${ax(c)}, której wykres przedstawiono na rysunku. Wyznacz najmniejszą wartość funkcji f i argument, dla którego jest przyjmowana, określ liczbę rozwiązań równania f(x) = m w zależności od m oraz rozwiąż równanie f(x) = ${m0}.${fg}`,
 s:[`Punkty ${N(a)}, ${N(b)}, ${N(c)} dzielą oś na cztery przedziały; na kolejnych przedziałach f jest funkcją liniową o współczynnikach kierunkowych −3, −1, 1 i 3 (wykres jest łamaną).`,`f(${N(a)}) = ${f(a)}, f(${N(b)}) = ${f(b)}, f(${N(c)}) = ${f(c)}. Wykres maleje do x = ${N(b)} i rośnie od x = ${N(b)}, więc najmniejsza wartość to ${mn} dla x = ${N(b)}; ZW = ⟨${mn}, ∞).`,
  `Liczba rozwiązań f(x) = m: dla m ${LT} ${mn} brak; dla m = ${mn} jedno (x = ${N(b)}); dla m ${GT} ${mn} dwa (jedno na malejącej, drugie na rosnącej części).`,
  `Dla m = ${m0} ≥ ${Math.max(f(a),f(c))} rozwiązania leżą na skrajnych półprostych: x ${LT} ${N(a)}: ${N(S)} − 3x = ${m0}, więc x = ${N(x1)}; x ${GT} ${N(c)}: 3x − ${nw(S)} = ${m0}, więc x = ${N(x2)}.${fs}`],
 a:`min f = ${mn} dla x = ${N(b)}; m ${LT} ${mn}: 0; m = ${mn}: 1; m ${GT} ${mn}: 2; f(x) = ${m0} dla x = ${N(x1)} lub x = ${N(x2)}`,sc:mkSc([["Wzory f na czterech przedziałach lub wartości f w punktach załamania.",1],["Najmniejsza wartość i argument.",1],["Liczba rozwiązań f(x) = m.",1],["Rozwiązanie równania f(x) = "+m0+".",1]])}},3);

/* R9 |k/(x−a)+b| = m */
reg("r",A,()=>{const a=nz(-2,2),b=pk([1,2,3]),t=ri(1,3),k=b*t,f=x=>k/(x-a)+b,g=x=>Math.abs(f(x));const x0=a-t;check(Math.abs(f(x0))<1e-9,"r9");
 const mm=[b/2,b+2];const cntg=m=>{const h=x=>g(x)-m;return cnt(h,a-9,a-0.01)+cnt(h,a+0.01,a+9)};
 check(cntg(mm[0])===2&&cntg(mm[1])===2&&cntg(-1)===0,"r9c");
 const fg=fig(a-7,a+7,-2,9,[[g]],P=>{P.vl(a,{c:K.bad,dash:1}).hl(b,{c:K.bad,dash:1}).pt(x0,0,"")},`Wykres funkcji y = |${k}/(x − ${a}) + ${b}|`.replace("− -","+ "));
 const fs=fig(a-7,a+7,-2,9,[[g]],P=>{P.vl(a,{c:K.bad,dash:1}).hl(b,{c:K.bad,dash:1}).hl(b/2,{c:K.g,dash:0,w:1.5}).hl(b,{c:K.ok,dash:0,w:1.5}).hl(b+2,{c:K.vio,dash:0,w:1.5})},`Wykres z prostymi y = m`);
 return{q:`Dana jest funkcja f(x) = ${k}/(x ${a>0?"−":"+"} ${Math.abs(a)}) + ${b}. Na rysunku przedstawiono wykres funkcji g(x) = |f(x)|. Wyznacz dziedzinę i zbiór wartości funkcji g oraz podaj liczbę rozwiązań równania |f(x)| = m w zależności od parametru m.${fg}`,
 s:[`Dziedzina: x ≠ ${N(a)}. Wykres f to hiperbola z asymptotami x = ${N(a)} i y = ${N(b)}; f(x) = 0 dla x = ${N(x0)}.`,`Część wykresu f pod osią OX (dla ${N(x0)} ${LT} x ${LT} ${N(a)}) odbijamy względem OX; powstaje wykres g. Wartości g są nieujemne i przyjmowane są wszystkie z ⟨0, ∞): ZW = ⟨0, ∞).`,
  `Na (−∞, ${N(x0)}) funkcja g maleje od ${b} (nie przyjmuje ${b}) do 0; na (${N(x0)}, ${N(a)}) rośnie od 0 do +∞; na (${N(a)}, ∞) maleje od +∞ do ${b} (bez ${b}).${fs}`,
  `Liczba rozwiązań g(x) = m:`,cntTxt([[`m ${LT} 0`,"0"],["m = 0","1"],[`0 ${LT} m ${LT} ${b}`,"2"],[`m = ${b}`,"1"],[`m ${GT} ${b}`,"2"]])],
 a:`D = ℝ ∖ {${N(a)}}; ZW(g) = ⟨0, ∞); m ${LT} 0: 0; m = 0: 1; 0 ${LT} m ${LT} ${b}: 2; m = ${b}: 1; m ${GT} ${b}: 2`,sc:mkSc([["Dziedzina i miejsce zerowe f.",1],["Zbiór wartości i monotoniczność g na trzech przedziałach.",1],["Przypadki m ≤ 0 oraz m = "+b+".",1],["Przypadki 0 < m < "+b+" i m > "+b+".",1]])}},3);

/* R10 f(|x|) wykładnicza */
reg("r",A,()=>{const c=pk([2,4,8]),l=Math.log2(c),g=x=>Math.pow(2,Math.abs(x))-c;check(g(l)===0&&g(-l)===0,"r10");
 const fg=fig(-5,5,1-c-1,Math.min(c+8,14),[[g]],P=>P.pt(0,1-c,`(0, ${1-c})`,{dx:8,dy:14}),`Wykres funkcji g(x) = 2^|x| − ${c}`);
 const m0=c,x0=Math.log2(2*c);check(Math.abs(g(x0)-m0)<1e-9,"r10b");
 const fs=fig(-5,5,1-c-1,Math.min(c+8,14),[[g]],P=>P.hl(m0,{c:K.g,dash:0,w:1.5}).hl(1-c,{c:K.ok,dash:0,w:1.5}).pt(-x0,m0,"").pt(x0,m0,""),`Wykres z prostymi y = m`);
 return{q:`Dana jest funkcja f(x) = 2ˣ − ${c} oraz funkcja g(x) = f(|x|). Wykres funkcji g przedstawiono na rysunku. Udowodnij, że g jest parzysta, wyznacz jej zbiór wartości i miejsca zerowe oraz rozwiąż równanie g(x) = ${m0}. Podaj liczbę rozwiązań równania g(x) = m w zależności od m.${fg}`,
 s:[`g(−x) = f(|−x|) = f(|x|) = g(x) dla każdego x, więc g jest parzysta (wykres symetryczny względem osi OY).`,`Dla x ≥ 0 jest g(x) = 2ˣ − ${c}, a 2ˣ ≥ 1, więc g(x) ≥ ${1-c}; dla x ${LT} 0 wartości są takie same. Zbiór wartości: ⟨${1-c}, ∞).`,
  `Miejsca zerowe: 2^|x| = ${c} = 2${sup(l)}, więc |x| = ${l}, x = −${l} lub x = ${l}.`,`g(x) = ${m0}: 2^|x| = ${c+m0} = 2${sup(l+1)}, więc |x| = ${l+1}, x = ±${l+1}.${fs}`,
  `2^|x| = m + ${c} ma rozwiązanie, gdy m + ${c} ≥ 1; dla m + ${c} = 1 jest to |x| = 0 (jedno rozwiązanie), a dla m + ${c} ${GT} 1 mamy |x| = log₂(m + ${c}) ${GT} 0 (dwa rozwiązania).`,cntTxt([[`m ${LT} ${1-c}`,"0"],[`m = ${1-c}`,"1"],[`m ${GT} ${1-c}`,"2"]])],
 a:`g parzysta; ZW = ⟨${1-c}, ∞); g(x) = 0 dla x = ±${l}; g(x) = ${m0} dla x = ±${l+1}; m ${LT} ${1-c}: 0; m = ${1-c}: 1; m ${GT} ${1-c}: 2`,sc:mkSc([["Uzasadnienie parzystości.",1],["Zbiór wartości.",1],["Miejsca zerowe i rozwiązanie g(x) = "+m0+".",1],["Liczba rozwiązań g(x) = m.",1]])}},3);

/* R11 |x−a| = kx + b */
reg("r",A,()=>{let a,b,k,sol;for(let i=0;i<200;i++){a=ri(-3,3);b=ri(-3,5);k=pk([2,3]);const xa=-(a+b)/(k-1),xb=(a-b)/(k+1);sol=[];if(xa>=a&&Number.isInteger(xa))sol.push(xa);if(xb<a&&Number.isInteger(xb))sol.push(xb);const bad=(xa>=a&&!Number.isInteger(xa))||(xb<a&&!Number.isInteger(xb));if(sol.length>=1&&!bad&&(i>100||sol.length===2))break}
 sol.sort((x,y)=>x-y);const f=x=>Math.abs(x-a),l=x=>k*x+b;sol.forEach(x=>check(f(x)===l(x),"r11"));check(cnt(x=>f(x)-l(x),-30,30)===sol.length,"r11n");
 const rhs=`${k}x${sgn(b)}`;const xa=-(a+b)/(k-1),xb=(a-b)/(k+1);
 const fg=fig(Math.min(-4,a-5),Math.max(5,a+6),-3,10,[[f],[l,K.g,2]],P=>sol.forEach(x=>P.pt(x,f(x),"")),`Wykresy y = ${ax(a)} oraz y = ${rhs}`);
 return{q:`Rozwiąż równanie ${ax(a)} = ${rhs}. Na rysunku przedstawiono wykresy obu stron równania (niebieski: y = ${ax(a)}, żółty: y = ${rhs}); sprawdź, czy liczba i położenie rozwiązań zgadzają się z rysunkiem.${fg}`,
 s:[`Rozpatrujemy dwa przypadki ze względu na znak wyrażenia x − ${nw(a)}.`,`1) x ≥ ${N(a)}: ${shf(a)} = ${rhs}, więc ${N(-a-b)} = ${k-1}x, x = ${fr(-(a+b),k-1)}. ${xa>=a?`Warunek x ≥ ${N(a)} jest spełniony, więc x = ${fr(-(a+b),k-1)} jest rozwiązaniem.`:`Warunek x ≥ ${N(a)} nie jest spełniony (${fr(-(a+b),k-1)} ${LT} ${N(a)}), więc w tym przypadku brak rozwiązań.`}`,
  `2) x ${LT} ${N(a)}: −(${shf(a)}) = ${rhs}, więc ${N(a-b)} = ${k+1}x, x = ${fr(a-b,k+1)}. ${xb<a?`Warunek x ${LT} ${N(a)} jest spełniony, więc x = ${fr(a-b,k+1)} jest rozwiązaniem.`:`Warunek x ${LT} ${N(a)} nie jest spełniony (${fr(a-b,k+1)} ≥ ${N(a)}), więc w tym przypadku brak rozwiązań.`}`,
  `Wykresy przecinają się w ${sol.length===2?"dwóch punktach":"jednym punkcie"}, co zgadza się z obliczeniami. Sprawdzenie: ${sol.map(x=>`dla x = ${N(x)} lewa strona ${N(f(x))}, prawa ${N(l(x))}`).join("; ")}.`],
 a:sol.length===2?`x = ${N(sol[0])} lub x = ${N(sol[1])}`:`x = ${N(sol[0])}`,sc:mkSc([["Rozpatrzenie obu przypadków z warunkami.",1],["Rozwiązanie równań w obu przypadkach.",1],["Weryfikacja warunków i poprawna odpowiedź.",1]])}},3);

/* R12 prosta przez punkt a wykres |x−a| */
reg("r",A,()=>{const a=ri(-2,2),p=ri(-2,2),q=Math.abs(p-a)+ri(1,3),f=x=>Math.abs(x-a);const ln=m=>x=>m*(x-p)+q;
 const ms=[0,0.5,-0.5,1,-1,1.5,-2,3];const cc=m=>cnt(x=>f(x)-ln(m)(x),-40,40);const exp=m=>Math.abs(m)<1?2:1;ms.forEach(m=>check(cc(m)===exp(m),"r12 "+m));
 const fg=fig(-6,6,-3,9,[[f]],P=>P.pt(p,q,"P",{dx:7,dy:-8}).pt(a,0,""),`Wykres funkcji y = ${ax(a)} i punkt P = (${p}, ${q})`);
 const fs=fig(-6,6,-3,9,[[f],[ln(0.5),K.g,1.8],[ln(2),K.ok,1.8],[ln(1),K.bad,1.8]],P=>P.pt(p,q,"P",{dx:7,dy:-8}),`Wykres funkcji i trzy proste przez punkt P: m = 1/2, m = 2, m = 1`);
 const eqn=`y = m${p===0?"x":`(${shf(p)})`} + ${q}`;
 return{q:`Dany jest wykres funkcji f(x) = ${ax(a)} oraz punkt P = (${N(p)}, ${N(q)}) (rysunek). Rozważmy proste przechodzące przez punkt P o równaniu ${eqn}. Wyznacz, w zależności od współczynnika m, liczbę punktów wspólnych takiej prostej z wykresem funkcji f.${fg}`,
 s:[`Wykres f składa się z dwóch półprostych: y = x − ${nw(a)} dla x ≥ ${N(a)} (współczynnik kierunkowy 1) i y = −x + ${nw(a)} dla x ≤ ${N(a)} (współczynnik −1). Punkt P leży nad wykresem, bo ${N(q)} ${GT} |${N(p)} − ${nw(a)}| = ${Math.abs(p-a)}.`,
  `Zbiór punktów leżących nie niżej niż wykres, {(x, y): y ≥ |x − ${nw(a)}|}, jest „kątem prostym" otwartym ku górze; punkt P leży w jego wnętrzu. Przykład: dla m = 0 prosta y = ${N(q)} przecina obie półproste w punktach x = ${N(a-q)} i x = ${N(a+q)} – dwa punkty wspólne.`,
  `Dla |m| ${LT} 1 prosta jest bardziej płaska niż obie półproste. Wychodząc z punktu P w którąkolwiek stronę, prosta opada wolniej niż wykres, więc po obu stronach wychodzi z kąta i przecina po jednej półprostej: dwa punkty wspólne.`,
  `Dla |m| ${GT} 1 prosta jest bardziej stroma niż obie półproste: z punktu P w jedną stronę (w górę) nigdy nie wychodzi z kąta, a w drugą (w dół) przecina dokładnie jedną półprostą: jeden punkt wspólny.`,
  `Dla m = 1 i m = −1 prosta jest równoległa do jednej z półprostych, więc przecina tylko drugą: jeden punkt wspólny.${fs}`,`Wniosek: dwa punkty wspólne dla m ∈ (−1, 1); jeden punkt wspólny dla m ∈ (−∞, −1⟩ ∪ ⟨1, ∞).`],
 a:`m ∈ (−1, 1): dwa punkty; m ≤ −1 lub m ≥ 1: jeden punkt`,sc:mkSc([["Zauważenie, że P leży nad wykresem, i współczynników kierunkowych ±1 półprostych.",1],["Przypadek |m| < 1 (dwa punkty).",1],["Przypadek |m| > 1 (jeden punkt).",1],["Przypadki graniczne m = ±1 i poprawna odpowiedź.",1]])}},3);

/* ============ zamknięte, rozszerzenie ============ */
regC("r",A,()=>{const p=ri(-3,3),s=ri(2,4),h=s*s;return{q:`Równanie |${qd(1,-2*p,p*p-h)}| = m ma dokładnie trzy rozwiązania. Wtedy liczba m jest równa`,a:h,w:[s,2*h,h+1],s:[`${qd(1,-2*p,p*p-h)} = (x − ${nw(p)})² − ${h}; wykres funkcji |f| ma lokalne maksimum w wierzchołku równe |−${h}| = ${h}.`,`Prosta y = m ma trzy punkty wspólne z wykresem dokładnie wtedy, gdy przechodzi przez to lokalne maksimum: m = ${h}.`]}});
regC("r",A,()=>{const a=ri(-4,-1),b=a+ri(1,3),c=b+ri(1,3);return{q:`Najmniejsza wartość funkcji f(x) = ${ax(a)} + ${ax(b)} + ${ax(c)} jest równa`,a:c-a,w:[b-a,c-b,(c-a)*2],s:[`Funkcja przyjmuje najmniejszą wartość w środkowym punkcie ${N(b)} (mediana).`,`f(${N(b)}) = ${b-a} + 0 + ${c-b} = ${c-a}.`]}});
regC("r",A,()=>{const a=ri(2,5),b=pk([1,2,a-1,a,a+1,a+2]);const n=b<a?4:b===a?3:2;return{q:`Liczba rozwiązań równania ||x| − ${a}| = ${b} jest równa`,a:n,w:[2,3,4,1,5].filter(x=>x!==n),s:[`Równanie jest równoważne |x| = ${a}+${b} = ${a+b} lub |x| = ${a}−${b} = ${a-b}.`,`|x| = ${a+b} daje 2 rozwiązania. |x| = ${a-b} daje ${a-b>0?"2 rozwiązania":a-b===0?"1 rozwiązanie (x = 0)":"0 rozwiązań"}.`,`Razem: ${n}.`]}});
regC("r",A,()=>{const pr=pk([[2,4],[2,8],[4,8],[4,16]]),c=(pr[0]+pr[1])/2;return{q:`Równanie |2ˣ − ${c}| = m ma dokładnie jedno rozwiązanie wtedy i tylko wtedy, gdy`,a:`m = 0 lub m ≥ ${c}`,w:[`m ≥ ${c}`,`m = 0`,`0 ${LT} m ${LT} ${c}`],s:[`2ˣ = ${c} + m ma rozwiązanie dla każdego m ≥ 0 (dla m ${LT} 0 równanie nie ma rozwiązań), a 2ˣ = ${c} − m ma rozwiązanie tylko dla m ${LT} ${c}.`,`Jedno rozwiązanie: m = 0 (oba równania się pokrywają) albo m ≥ ${c} (drugie równanie nie ma rozwiązań).`]}});
regC("r",A,()=>{const p=pk([2,3,4]),q=ri(1,p*p-1),c0=p*p-q,m0=pk([c0-1,(c0-q)/2,-q+1].filter(x=>x>-q&&x<c0&&Number.isInteger(x)));const f=x=>(Math.abs(x)-p)*(Math.abs(x)-p)-q;check(cnt(x=>f(x)-m0,-30,30)===4,"cr5");
 return{q:`Liczba rozwiązań równania (|x| − ${p})² − ${q} = ${m0} jest równa`,a:4,w:[2,3,0,1],s:[`Niech g(x) = (|x| − ${p})² − ${q}: parzysta, minimum ${-q} w x = ±${p}, g(0) = ${c0}.`,`Dla ${-q} ${LT} m ${LT} ${c0} prosta y = m przecina wykres w czterech punktach; tu m = ${m0}.`]}});
regC("r",A,()=>{const a=ri(-3,3),b=ri(2,5),u=ri(-3,3),v=ri(1,5);return{q:`Zbiorem wartości funkcji g(x) = |(x − ${nw(u)})² − ${b}| − ${v} jest`,a:`⟨${-v}, ∞)`,w:[`⟨${-b-v}, ∞)`,`(${-v}, ∞)`,`⟨${b-v}, ∞)`],s:[`Wartość bezwzględna jest nieujemna i przyjmuje 0 (dla (x − ${nw(u)})² = ${b}).`,`Zatem |…| ≥ 0, a g(x) ≥ −${v} i wartość −${v} jest osiągana: ZW = ⟨${-v}, ∞).`]}});
})();
