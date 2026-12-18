/* gluk3.js: punkty wspólne prostej i paraboli. Podstawa: 12 zadań otwartych + 8 zamkniętych; rozszerzenie: 12 + 7.
   Rysunki (parabola, prosta, punkty wspólne, styczne) liczone z tych samych liczb co zadanie; liczba punktów wspólnych zawsze potwierdzona wyróżnikiem i numerycznie. */
(()=>{
const {PL,spoly,sl,xm,isSq,gpa,lbl,dots,rt,tbl}=GL;const {K,LT,GT,reg,regC,gp,cnt,V2,foot,dist}=G5;const A="par";
const P2=(a,b,c)=>PL.str([c,b,a]);
const yP=(a,b,c)=>"y = "+P2(a,b,c),yL=(k,m)=>"y = "+lf(k,m),ln=k=>k===0?"y = m":"y = "+lf(k,0)+" + m";
const pts=(a)=>a.map(p=>`(${N(p[0])}, ${N(p[1])})`).join(" i ");
function mkPL(o){o=o||{};for(let t=0;t<800;t++){const a=pk(o.as||[1,-1,1,-1,2]),x1=ri(-3,2),x2=x1+ri(1,4),b=ri(-3,3),c=ri(-3,3),k=b+a*(x1+x2),m=c-a*x1*x2;
 const f=x=>a*x*x+b*x+c,y1=f(x1),y2=f(x2),xv=-b/(2*a),yv=f(xv);
 if(Math.abs(k)>(o.kmax||4)||Math.abs(m)>9||Math.abs(y1)>9||Math.abs(y2)>9||Math.abs(yv)>9||k===0)continue;
 if(o.filter&&!o.filter({a,b,c,k,m,x1,x2}))continue;
 return {a,b,c,k,m,x1,x2,y1,y2,xv,yv,f,g:x=>k*x+m}}throw new Error("mkPL")}
const xr=(o,pad)=>[Math.floor(Math.min(o.x1,o.xv)-(pad||2)),Math.ceil(Math.max(o.x2,o.xv)+(pad||2))];
const plotPL=(o,extra,alt,x0,x1)=>{const r=xr(o);return gpa(x0===undefined?r[0]:x0,x1===undefined?r[1]:x1,[[o.f,K.f,2.4],[o.g,K.g,2.2]],P=>{lbl(P,o.f,"parabola",K.f,true);lbl(P,o.g,"prosta",K.g,false);if(extra)extra(P)},alt,{ymin:-10,ymax:10})};
const ev1=(k,m,x)=>k===0?N(m):`${k===1?"":k===-1?"−":N(k)+"·"}${nw(x)}${m===0?"":sg(m)}`;
const evq=(k,m,x)=>{const e=ev1(k,m,x),v=N(k*x+m);return e===v?v:e+" = "+v};
const dif=(p,q)=>q===0?N(p):`${N(p)} − ${nw(q)}`,sm=(p,q)=>q===0?N(p):p===0?N(q):`${N(p)} + ${nw(q)}`;
const D_=(a,b,c,k,m)=>(b-k)*(b-k)-4*a*(c-m);
const cntP=D=>D>0?2:D===0?1:0;
const eqt=(a,b,c,k,m)=>`${P2(a,b,c)} = ${lf(k,m)}`;
const unify=(a,b,c,k,m)=>P2(a,b-k,c-m);
const cntWord=n=>n===0?"żadnego punktu wspólnego":n===1?"dokładnie jeden punkt wspólny":"dwa punkty wspólne";

/* ===== PODSTAWA ===== */
/* PA1 dwa punkty wspólne z układu */
reg("p",A,()=>{const o=mkPL(),{a,b,c,k,m,x1,x2,y1,y2}=o;check(Math.abs(a*x1*x1+b*x1+c-(k*x1+m))<1e-9&&Math.abs(a*x2*x2+b*x2+c-(k*x2+m))<1e-9,"pa1");
 const fg=plotPL(o,P=>dots(P,[[x1,y1],[x2,y2]],K.bad),"Parabola i prosta z zaznaczonymi punktami wspólnymi");
 const D=D_(a,b,c,k,m);
 return{q:`Dana jest parabola ${yP(a,b,c)} oraz prosta ${yL(k,m)} (rysunek). Wyznacz współrzędne wszystkich punktów wspólnych paraboli i prostej, rozwiązując układ równań.${fg}`,
 s:[`Szukamy rozwiązań układu: y = ${P2(a,b,c)}, y = ${lf(k,m)}. Porównujemy prawe strony: ${eqt(a,b,c,k,m)}.`,`Przenosimy wszystko na jedną stronę: ${unify(a,b,c,k,m)} = 0.`,`Δ = ${nw(b-k)}² − 4·${nw(a)}·${nw(c-m)} = ${N(D)}, √Δ = ${N(Math.sqrt(D))}.`,`x₁ = ${N(x1)}, x₂ = ${N(x2)}.`,`Odpowiadające wartości y z równania prostej: y₁ = ${evq(k,m,x1)}, y₂ = ${evq(k,m,x2)}.`,`Punkty wspólne: (${N(x1)}, ${N(y1)}) i (${N(x2)}, ${N(y2)}); na rysunku są zaznaczone czerwonymi kropkami.`],
 a:pts([[x1,y1],[x2,y2]]),sc:mkSc([["Zapisanie równania "+eqt(a,b,c,k,m)+" lub układu.",1],["Sprowadzenie do równania kwadratowego.",1],["Rozwiązanie równania (obie odcięte).",1],["Wyznaczenie obu rzędnych i podanie punktów.",1]])}},3);

/* PA2 liczba punktów wspólnych (Δ) */
reg("p",A,()=>{const target=pk([0,1,2]);let a,b,c,k,m,t=0;do{a=pk([1,-1]);b=ri(-4,4);c=ri(-3,3);k=ri(-3,3);const m0=c-(b-k)*(b-k)/(4*a);const d=ri(1,3);m=Number.isInteger(m0)?m0+(target===1?0:(target===2?(a>0?d:-d):(a>0?-d:d))):NaN;t++}while((!Number.isInteger(m)||Math.abs(m)>8||cntP(D_(a,b,c,k,m))!==target)&&t<500);
 const D=D_(a,b,c,k,m),n=cntP(D),f=x=>a*x*x+b*x+c,g=x=>k*x+m,xv=-b/(2*a);
 check(cnt(x=>f(x)-g(x),-30,30)===n||(n===1),"pa2");
 const fg=gpa(Math.floor(xv-4),Math.ceil(xv+4),[[f,K.f,2.4],[g,K.g,2.2]],P=>{lbl(P,f,"parabola",K.f,true);lbl(P,g,"prosta",K.g,false)},"Parabola i prosta",{ymin:-9,ymax:9});
 return{q:`Ile punktów wspólnych mają parabola ${yP(a,b,c)} i prosta ${yL(k,m)}? Odpowiedź uzasadnij rachunkiem (rysunek jest tylko poglądowy).${fg}`,
 s:[`Punkty wspólne odpowiadają rozwiązaniom równania ${eqt(a,b,c,k,m)}.`,`Po uporządkowaniu: ${unify(a,b,c,k,m)} = 0.`,`Δ = ${nw(b-k)}² − 4·${nw(a)}·${nw(c-m)} = ${N((b-k)*(b-k))}${4*a*(c-m)===0?"":sg(-4*a*(c-m))+" = "+N(D)}.`,D>0?`Δ ${GT} 0, więc równanie ma dwa rozwiązania: prosta przecina parabolę w dwóch punktach.`:D===0?`Δ = 0, więc równanie ma jedno rozwiązanie podwójne: prosta jest styczna do paraboli.`:`Δ ${LT} 0, więc równanie nie ma rozwiązań: prosta i parabola nie mają punktów wspólnych.`],
 a:n===0?"brak punktów wspólnych":n===1?"1 punkt wspólny (prosta jest styczna do paraboli)":"2 punkty wspólne",
 sc:mkSc([["Sprowadzenie do równania kwadratowego.",1],["Obliczenie Δ = "+N(D)+".",1],["Wniosek o liczbie punktów wspólnych.",1]])}},3);

/* PA3 styczna: wyznacz m */
reg("p",A,()=>{let a,b,c,k,m,t=0;do{a=pk([1,-1]);b=ri(-4,4);c=ri(-3,3);k=ri(-3,3);t++;m=c-(b-k)*(b-k)/(4*a)}while((!Number.isInteger(m)||Math.abs(m)>8||Math.abs(b-k)%2)&&t<500);
 const f=x=>a*x*x+b*x+c,g=x=>k*x+m,xt=(k-b)/(2*a),yt=f(xt),E=(b-k)*(b-k)-4*a*c;check(Math.abs(g(xt)-yt)<1e-9&&D_(a,b,c,k,m)===0,"pa3");
 const fg=gpa(Math.floor(xt-4),Math.ceil(xt+4),[[f,K.f,2.4],[g,K.g,2.2]],P=>{dots(P,[[xt,yt]],K.bad);lbl(P,f,"parabola",K.f,true)},"Parabola i prosta styczna",{ymin:-9,ymax:9});
 return{q:`Dla jakiej wartości parametru m prosta ${ln(k)} jest styczna do paraboli ${yP(a,b,c)}? Wyznacz też współrzędne punktu styczności.`,
 s:[`Prosta jest styczna do paraboli, gdy mają dokładnie jeden punkt wspólny, czyli gdy równanie ${P2(a,b,c)} = ${k===0?"":lf(k,0)+" + "}m ma jedno rozwiązanie (Δ = 0).`,`Porządkujemy: ${P2(a,b-k,c)} − m = 0.`,`Δ = ${nw(b-k)}² − 4·${nw(a)}·(${c===0?"−m":N(c)+" − m"}) = ${N(E)} ${a>0?"+":"−"} ${Math.abs(4*a)}m.`,`Warunek Δ = 0: ${N(E)} ${a>0?"+":"−"} ${Math.abs(4*a)}m = 0, więc m = ${N(m)}.`,`Odcięta punktu styczności to podwójny pierwiastek: x = −(${N(b-k)})/(2·${nw(a)}) = ${N(xt)}, a y = ${evq(k,m,xt)}.${fg}`,`Punkt styczności: (${N(xt)}, ${N(yt)}).`],
 a:`m = ${N(m)}; punkt styczności (${N(xt)}, ${N(yt)})`,sc:mkSc([["Warunek Δ = 0 (jeden punkt wspólny).",1],["Poprawne wyrażenie na Δ.",1],["Wartość m.",1],["Punkt styczności.",1]])}},3);

/* PA4 prosta pozioma y = m: liczba rozwiązań */
reg("p",A,()=>{const a=pk([1,-1]),p=ri(-3,3),q=ri(-4,4),b=-2*a*p,c=a*p*p+q,f=x=>a*x*x+b*x+c;
 const ms=[q+a*2,q,q-a*2],lines=a>0?[[q+3,"m > "+q,"dwa"],[q,"m = "+q,"jeden"],[q-2,"m < "+q,"brak"]]:[[q-3,"m < "+q,"dwa"],[q,"m = "+q,"jeden"],[q+2,"m > "+q,"brak"]];
 const fg=gpa(p-5,p+5,[[f,K.f,2.4]],P=>{P.hl(lines[0][0],{c:K.ok,dash:0,w:1.5}).hl(lines[1][0],{c:K.g,dash:0,w:1.5}).hl(lines[2][0],{c:K.bad,dash:0,w:1.5})},"Parabola i trzy proste poziome y = m",{ymin:-9,ymax:9});
 check([lines[0],lines[1],lines[2]].every((l,i)=>cntP(D_(a,b,c,0,l[0]))===[2,1,0][i]),"pa4");
 return{q:`Dana jest parabola ${yP(a,b,c)}. Wyznacz, w zależności od liczby m, liczbę punktów wspólnych tej paraboli z prostą y = m. Skorzystaj z postaci kanonicznej.${fg}`,
 s:[`Zapisujemy funkcję w postaci kanonicznej: f(x) = ${a===1?"":"−"}(${xm(p)})²${sg(q)}. Wierzchołek ma współrzędne (${N(p)}, ${N(q)}).`,a>0?`Ramiona paraboli są skierowane w górę, więc najmniejsza wartość funkcji to ${N(q)}, a zbiór wartości to ⟨${N(q)}, ∞).`:`Ramiona paraboli są skierowane w dół, więc największa wartość funkcji to ${N(q)}, a zbiór wartości to (−∞, ${N(q)}⟩.`,`Prosta y = m ma z wykresem tyle punktów wspólnych, ile rozwiązań ma równanie f(x) = m. Na rysunku prosta zielona ma dwa punkty wspólne, żółta (przez wierzchołek) jeden, czerwona żadnego.`,`Wynik: ${a>0?`dla m ${GT} ${N(q)} – dwa punkty, dla m = ${N(q)} – jeden punkt, dla m ${LT} ${N(q)} – brak punktów wspólnych`:`dla m ${LT} ${N(q)} – dwa punkty, dla m = ${N(q)} – jeden punkt, dla m ${GT} ${N(q)} – brak punktów wspólnych`}.`],
 a:a>0?`m > ${N(q)}: 2; m = ${N(q)}: 1; m < ${N(q)}: 0`:`m < ${N(q)}: 2; m = ${N(q)}: 1; m > ${N(q)}: 0`,sc:mkSc([["Wierzchołek paraboli.",1],["Zbiór wartości (kierunek ramion).",1],["Przypadek m = "+N(q)+".",1],["Pozostałe przypadki.",1]])}},3);

/* PA5 prosta y = kx + m: parametr m, wszystkie przypadki */
reg("p",A,()=>{const b=ri(-3,3),c=ri(-3,3),k=pk([-3,-2,-1,0,1,2,3].filter(v=>v!==b));const num=4*c-(b-k)*(b-k),m0=fr(num,4),m0v=num/4,E=(b-k)*(b-k)-4*c;
 const f=x=>x*x+b*x+c,mm=[m0v+2,m0v,m0v-2];check(cntP(D_(1,b,c,k,mm[0]))===2&&cntP(D_(1,b,c,k,mm[1]))===1&&cntP(D_(1,b,c,k,mm[2]))===0,"pa5");
 const xv=-b/2,fg=gpa(Math.floor(xv-4),Math.ceil(xv+4),[[f,K.f,2.4],[x=>k*x+mm[0],K.ok,1.8],[x=>k*x+mm[1],K.g,1.8],[x=>k*x+mm[2],K.bad,1.8]],P=>{lbl(P,f,"parabola",K.f,true)},"Parabola i trzy proste o tym samym nachyleniu",{ymin:-9,ymax:9});
 return{q:`Dana jest parabola y = ${P2(1,b,c)} oraz rodzina prostych ${ln(k)}. Dla jakich wartości m prosta ma z parabolą: a) dwa punkty wspólne, b) dokładnie jeden punkt wspólny, c) żadnego punktu wspólnego?${fg}`,
 s:[`Równanie ${P2(1,b,c)} = ${k===0?"":lf(k,0)+" + "}m po uporządkowaniu: ${P2(1,b-k,c)} − m = 0.`,`Δ = ${nw(b-k)}² − 4·(${c===0?"−m":N(c)+" − m"}) = ${N(E)} + 4m.`,`a) Δ ${GT} 0 ⇔ 4m ${GT} ${N(-E)} ⇔ m ${GT} ${m0}.`,`b) Δ = 0 ⇔ m = ${m0}.`,`c) Δ ${LT} 0 ⇔ m ${LT} ${m0}.`],
 a:`dwa punkty: m ${GT} ${m0}; jeden: m = ${m0}; brak: m ${LT} ${m0}`,sc:mkSc([["Równanie kwadratowe z parametrem.",1],["Wyróżnik Δ = "+N(E)+" + 4m.",1],["Przypadek Δ > 0 i Δ = 0.",1],["Przypadek Δ < 0.",1]])}},3);

/* PA6 prosta wyznaczona przez dwa punkty */
reg("p",A,()=>{const o=mkPL(),{a,b,c,k,m}=o;let u=ri(-3,2);const A_=[u,k*u+m],B_=[u+ri(1,2),0];B_[1]=k*B_[0]+m;
 const fg=plotPL(o,P=>{dots(P,[[o.x1,o.y1],[o.x2,o.y2]],K.bad);P.pt(A_[0],A_[1],"A",{c:K.ok,dx:-8,dy:-8,a:"end"});P.pt(B_[0],B_[1],"B",{c:K.ok,dx:8,dy:-8})},"Parabola i prosta AB");
 return{q:`Prosta przechodzi przez punkty A = (${N(A_[0])}, ${N(A_[1])}) i B = (${N(B_[0])}, ${N(B_[1])}). Wyznacz równanie tej prostej, a następnie współrzędne punktów jej przecięcia z parabolą ${yP(a,b,c)}.${fg}`,
 s:[`Współczynnik kierunkowy: k = (${dif(B_[1],A_[1])})/(${dif(B_[0],A_[0])}) = ${N(B_[1]-A_[1])}/${N(B_[0]-A_[0])} = ${N(k)}.`,`Z punktu A: ${N(A_[1])} = ${N(k)}·${nw(A_[0])} + m, więc m = ${N(m)}. Prosta: ${yL(k,m)}.`,`Układ z parabolą: ${eqt(a,b,c,k,m)}, czyli ${unify(a,b,c,k,m)} = 0.`,`Δ = ${N(D_(a,b,c,k,m))}, x = ${N(o.x1)} lub x = ${N(o.x2)}.`,`Punkty wspólne: (${N(o.x1)}, ${N(o.y1)}) i (${N(o.x2)}, ${N(o.y2)}).`],
 a:`${yL(k,m)}; ${pts([[o.x1,o.y1],[o.x2,o.y2]])}`,sc:mkSc([["Współczynnik kierunkowy prostej.",1],["Równanie prostej.",1],["Równanie kwadratowe i jego rozwiązania.",1],["Obie pary współrzędnych punktów wspólnych.",1]])}},3);

/* PA7 cięciwa: długość i środek */
reg("p",A,()=>{const o=mkPL({kmax:3}),{a,b,c,k,m,x1,x2,y1,y2}=o,d2=(x2-x1)*(x2-x1)+(y2-y1)*(y2-y1),sx=(x1+x2)/2,sy=(y1+y2)/2;check(Math.abs(Math.sqrt(d2)-(x2-x1)*Math.sqrt(1+k*k))<1e-9,"pa7");
 const fg=plotPL(o,P=>{P.seg(x1,y1,x2,y2,{c:K.bad,w:2.6});dots(P,[[x1,y1],[x2,y2]],K.bad);P.pt(sx,sy,"S",{c:K.ok,dx:8,dy:14})},"Cięciwa AB i jej środek S");
 return{q:`Prosta ${yL(k,m)} przecina parabolę ${yP(a,b,c)} w punktach A i B. Oblicz długość odcinka AB oraz współrzędne środka S tego odcinka.${fg}`,
 s:[`Rozwiązujemy ${unify(a,b,c,k,m)} = 0: x = ${N(x1)} lub x = ${N(x2)}.`,`A = (${N(x1)}, ${N(y1)}), B = (${N(x2)}, ${N(y2)}).`,`|AB| = √((${dif(x2,x1)})² + (${dif(y2,y1)})²) = √(${(x2-x1)**2} + ${(y2-y1)**2}) = √${d2}${rt(d2)!=="√"+d2?" = "+rt(d2):""}.`,`Środek: S = ((${sm(x1,x2)})/2, (${sm(y1,y2)})/2) = (${N(sx)}, ${N(sy)}).`],
 a:`|AB| = ${rt(d2)}; S = (${N(sx)}, ${N(sy)})`,sc:mkSc([["Współrzędne A i B.",1],["Długość |AB|.",1],["Środek odcinka.",1]])}},3);

/* PA8 nierówność: parabola poniżej prostej */
reg("p",A,()=>{const o=mkPL({as:[1,-1]}),{a,b,c,k,m,x1,x2}=o,below=pk([true,false]);
 const inside=(a>0)===below;/* a>0: f<g między pierwiastkami */
 const fg=plotPL(o,P=>{dots(P,[[x1,0],[x2,0]],K.bad);P.seg(inside?x1:P.o.x0,0,inside?x2:x1,0,{c:K.ok,w:5});if(!inside)P.seg(x2,0,P.o.x1,0,{c:K.ok,w:5});dots(P,[[x1,o.y1],[x2,o.y2]],K.bad)},"Zaznaczony fragment osi OX, na którym spełniona jest nierówność");
 const ans=inside?`x ∈ (${N(x1)}, ${N(x2)})`:`x ∈ (−∞, ${N(x1)}) ∪ (${N(x2)}, ∞)`;
 return{q:`Dla jakich liczb rzeczywistych x wykres paraboli ${yP(a,b,c)} leży ${below?"poniżej":"powyżej"} prostej ${yL(k,m)}? Rozwiąż nierówność ${P2(a,b,c)} ${below?LT:GT} ${lf(k,m)}.${fg}`,
 s:[`Przenosimy wszystko na jedną stronę: ${unify(a,b,c,k,m)} ${below?LT:GT} 0.`,`Miejsca zerowe trójmianu: x = ${N(x1)} oraz x = ${N(x2)} (to odcięte punktów wspólnych).`,`Współczynnik przy x² wynosi ${N(a)}, ${a>0?"więc ramiona są skierowane w górę":"więc ramiona są skierowane w dół"}.`,inside?`Trójmian jest ${below===(a>0)?"ujemny":"dodatni"} między miejscami zerowymi.`:`Trójmian jest ${below===(a>0)?"ujemny":"dodatni"} poza przedziałem między miejscami zerowymi.`,`Zbiór rozwiązań: ${ans} (zielony fragment osi na rysunku).`],
 a:ans,sc:mkSc([["Sprowadzenie do nierówności kwadratowej.",1],["Miejsca zerowe.",1],["Szkic paraboli i odczyt znaku.",1],["Zapis przedziału.",1]])}},3);

/* PA9 prosta przez początek y = mx */
reg("p",A,()=>{const p=pk([1,2,3]),f=x=>(x-p)*(x-p),ms=[2,-4*p,-2*p-2];
 const fg=gpa(-2,2*p+3,[[f,K.f,2.4],[x=>2*x,K.ok,1.8],[x=>0*x,K.g,1.8],[x=>(-2*p)*x,K.bad,1.8]],P=>{P.pt(p,0,"W",{c:K.g,dx:8,dy:14});lbl(P,f,"parabola",K.f,false)},"Parabola i proste przez początek układu",{ymin:-4,ymax:12});
 check(cntP(D_(1,-2*p,p*p,2,0))===2&&cntP(D_(1,-2*p,p*p,0,0))===1&&cntP(D_(1,-2*p,p*p,-2*p,0))===0&&cntP(D_(1,-2*p,p*p,-4*p-1,0))===2,"pa9");
 return{q:`Dla jakich wartości parametru m prosta y = mx ma z parabolą y = (${xm(p)})² dwa punkty wspólne, a dla jakich dokładnie jeden?${fg}`,
 s:[`Równanie (${xm(p)})² = mx po rozwinięciu: x² ${sg(-2*p)}x + ${p*p} = mx, czyli x² − (${2*p} + m)x + ${p*p} = 0.`,`Δ = (${2*p} + m)² − 4·${p*p} = (${2*p} + m − ${2*p})(${2*p} + m + ${2*p}) = m(m + ${4*p}).`,`Jeden punkt wspólny: Δ = 0 ⇔ m = 0 lub m = ${N(-4*p)}.`,`Dwa punkty wspólne: Δ ${GT} 0 ⇔ m(m + ${4*p}) ${GT} 0 ⇔ m ${LT} ${N(-4*p)} lub m ${GT} 0.`,`Brak punktów wspólnych: ${N(-4*p)} ${LT} m ${LT} 0.`],
 a:`dwa punkty: m ∈ (−∞, ${N(-4*p)}) ∪ (0, ∞); jeden punkt: m = ${N(-4*p)} lub m = 0`,sc:mkSc([["Równanie kwadratowe z parametrem m.",1],["Wyróżnik Δ = m(m + "+4*p+").",1],["Rozwiązanie Δ = 0.",1],["Rozwiązanie Δ > 0.",1]])}},3);

/* PA10 odcinek PQ równoległy do osi OY: największa długość */
reg("p",A,()=>{const o=mkPL({as:[1,-1]}),{a,b,c,k,m,x1,x2}=o,h=Math.abs(a)*((x2-x1)/2)**2,t=(x1+x2)/2;
 const dd=x=>Math.abs(o.f(x)-o.g(x));check(Math.abs(dd(t)-h)<1e-9&&Math.abs(dd(x1+0.3)-Math.abs(a)*(0.3)*(x2-x1-0.3))<1e-9,"pa10");
 const dp=a>0?[m-c,k-b,-a]:[c-m,b-k,a];
 const fg=plotPL(o,P=>{P.seg(t,o.f(t),t,o.g(t),{c:K.bad,w:3});dots(P,[[x1,o.y1],[x2,o.y2],[t,o.f(t)],[t,o.g(t)]],K.bad);P.txt(t,(o.f(t)+o.g(t))/2,"PQ",{c:K.bad,dx:8,dy:4,a:"start",b:1})},"Odcinek PQ równoległy do osi OY");
 return{q:`Prosta ${yL(k,m)} przecina parabolę ${yP(a,b,c)} w dwóch punktach. Dla x ∈ ⟨${N(x1)}, ${N(x2)}⟩ rozważamy odcinek PQ równoległy do osi OY, którego koniec P leży na paraboli, a koniec Q na prostej. Dla jakiego x długość odcinka PQ jest największa i ile wynosi?${fg}`,
 s:[`Odcięte punktów wspólnych: ${unify(a,b,c,k,m)} = 0 ⇒ x = ${N(x1)} lub x = ${N(x2)} (rysunek).`,`W przedziale ⟨${N(x1)}, ${N(x2)}⟩ ${a>0?"prosta leży nad parabolą":"parabola leży nad prostą"}, więc długość odcinka to d(x) = ${a>0?`(${lf(k,m)}) − (${P2(a,b,c)})`:`(${P2(a,b,c)}) − (${lf(k,m)})`} = ${PL.str(dp)}.`,`Ten trójmian ma miejsca zerowe ${N(x1)} i ${N(x2)} oraz ramiona w dół, więc d(x) = ${Math.abs(a)===1?"":Math.abs(a)+"·"}(${xm(x1)})(${N(x2)} − x).`,`Największa wartość trójmianu leży w wierzchołku: x = (${sm(x1,x2)})/2 = ${N(t)}.`,`d(${N(t)}) = ${(()=>{const pf=[Math.abs(a),t-x1,x2-t].filter(v=>v!==1).map(nw).join("·")||"1";return pf===N(h)?pf:pf+" = "+N(h)})()}.`],
 a:`x = ${N(t)}, największa długość ${N(h)}`,sc:mkSc([["Odcięte punktów wspólnych.",1],["Wzór na długość odcinka d(x).",1],["Wierzchołek funkcji d (x = "+N(t)+").",1],["Największa długość "+N(h)+".",1]])}},3);

/* PA11 styczna w punkcie paraboli (bez pochodnej: Δ = 0) */
reg("p",A,()=>{const a=pk([1,-1]),b=ri(-3,3),c=ri(-3,3),xA=ri(-2,3),f=x=>a*x*x+b*x+c,yA=f(xA),k=2*a*xA+b,m=yA-k*xA;
 check(D_(a,b,c,k,m)===0&&[-2,0,1,3].every(t=>(b-t)*(b-t)-4*a*(c-yA+xA*t)===(t-k)*(t-k)),"pa11");const fg=gpa(Math.floor(xA-4),Math.ceil(xA+4),[[f,K.f,2.4],[x=>k*x+m,K.g,2.2]],P=>{P.pt(xA,yA,"A",{c:K.bad,dx:8,dy:-10});lbl(P,f,"parabola",K.f,true)},"Parabola i styczna w punkcie A",{ymin:-10,ymax:10});
 const nk=poly([-xA,yA],["k",""]),ck=poly([xA,c-yA],["k",""]),bk=b===0?"−k":`${N(b)} − k`;
 return{q:`Punkt A = (${N(xA)}, ${N(yA)}) leży na paraboli ${yP(a,b,c)}. Wyznacz równanie stycznej do tej paraboli w punkcie A, czyli prostej przechodzącej przez A i mającej z parabolą dokładnie jeden punkt wspólny.${fg}`,
 s:[`Prosta przechodząca przez A, o współczynniku kierunkowym k, ma równanie y = kx + n, gdzie n = ${N(yA)} − ${nw(xA)}k = ${nk}.`,`Wspólne punkty: ${P2(a,b,c)} = kx + (${nk}), czyli ${a>0?"":"−"}x² + (${bk})x + (${ck}) = 0.`,`Δ = (${bk})² − 4·${nw(a)}·(${ck}) = ${poly([1,-2*k,k*k],["k²","k",""])} = (${xm(k,"k")})².`,`Δ = 0 ⇔ k = ${N(k)}. Wtedy n = ${k===0||xA===0?N(yA):`${N(yA)} − ${nw(k)}·${nw(xA)} = ${N(m)}`}.`,`Styczna: ${yL(k,m)}. (Sprawdzenie: dla x = ${N(xA)} prosta daje ${N(k*xA+m)} = ${N(yA)}.)`],
 a:yL(k,m),sc:mkSc([["Równanie prostej przez A z parametrem k.",1],["Równanie kwadratowe na wspólne punkty.",1],["Warunek Δ = 0 i wartość k.",1],["Równanie stycznej.",1]])}},3);

/* PA12 kontekst: tor piłki i stok */
reg("p",A,()=>{const x1=-ri(1,2),x2=ri(2,5),k=ri(-x1+1,-x1+2),bb=x1+x2+k,m=x1*x2,f=x=>-x*x+bb*x,g=x=>k*x+m;
 check(Math.abs(f(x1)-g(x1))<1e-9&&Math.abs(f(x2)-g(x2))<1e-9&&f(x2)>0&&m<0,"pa12");
 const xv=bb/2,fg=gpa(Math.floor(x1-1),Math.ceil(bb+1),[[f,K.f,2.4],[g,K.g,2.2]],P=>{dots(P,[[x1,f(x1)],[x2,f(x2)]],K.bad);P.txt(x2,f(x2),"lądowanie",{c:K.bad,dx:8,dy:-10,a:"start"})},"Tor piłki i stok",{ymin:Math.min(-2,m-1),ymax:Math.ceil(f(xv)+2)});
 return{q:`Tor lotu piłki opisuje funkcja y = ${P2(-1,bb,0)} (x – odległość w poziomie, y – wysokość, w metrach). Piłka została kopnięta z punktu (0, 0), a stok opisuje prosta ${yL(k,m)}. Wyznacz współrzędne punktów wspólnych toru i stoku. W którym z nich piłka uderzy w stok?${fg}`,
 s:[`Równanie ${P2(-1,bb,0)} = ${lf(k,m)} ⇒ ${P2(1,k-bb,m)} = 0.`,`Δ = ${nw(k-bb)}² − 4·${nw(m)} = ${N((k-bb)**2-4*m)}, √Δ = ${N(x2-x1)}.`,`x₁ = ${N(x1)}, x₂ = ${N(x2)}.`,`Punkty wspólne: (${N(x1)}, ${N(f(x1))}) i (${N(x2)}, ${N(f(x2))}).`,`Piłka startuje w x = 0 ${GT} ${N(x1)} i leci w kierunku rosnących x, więc uderza w stok w drugim punkcie (${N(x2)}, ${N(f(x2))}); pierwszy punkt leży „za” miejscem kopnięcia (x₁ ${LT} 0).`],
 a:`${pts([[x1,f(x1)],[x2,f(x2)]])}; piłka uderza w stok w (${N(x2)}, ${N(f(x2))})`,sc:mkSc([["Równanie na wspólne punkty.",1],["Rozwiązanie równania kwadratowego.",1],["Współrzędne obu punktów.",1],["Wskazanie punktu uderzenia z uzasadnieniem.",1]])}},3);

/* ===== zamknięte, podstawa ===== */
regC("p",A,()=>{const o=mkPL(),{a,b,c,k,m,x1,x2,y1,y2}=o;return{q:`Punkty wspólne paraboli ${yP(a,b,c)} i prostej ${yL(k,m)} to`,a:pts([[x1,y1],[x2,y2]]),w:[pts([[x1,y2],[x2,y1]]),pts([[-x1,y1],[-x2,y2]]),pts([[x1,y1+1],[x2,y2]]),pts([[x1,k*x1],[x2,k*x2]])],s:[`${unify(a,b,c,k,m)} = 0 ⇒ x = ${N(x1)} lub x = ${N(x2)}.`,`y = ${evq(k,m,x1)} oraz y = ${evq(k,m,x2)}.`]}});
regC("p",A,()=>{const target=pk([0,1,2]);let a,b,c,k,m,t=0;do{a=pk([1,-1]);b=ri(-4,4);c=ri(-3,3);k=ri(-3,3);const m0=c-(b-k)*(b-k)/(4*a);m=Number.isInteger(m0)?m0+(target===1?0:(target===2?(a>0?ri(1,3):-ri(1,3)):(a>0?-ri(1,3):ri(1,3)))):NaN;t++}while((!Number.isInteger(m)||Math.abs(m)>9||cntP(D_(a,b,c,k,m))!==target)&&t<500);
 const D=D_(a,b,c,k,m),n=cntP(D);return{q:`Liczba punktów wspólnych paraboli ${yP(a,b,c)} i prostej ${yL(k,m)} jest równa`,a:n,w:[0,1,2,3].filter(v=>v!==n),s:[`${unify(a,b,c,k,m)} = 0.`,`Δ = ${nw(b-k)}² − 4·${nw(a)}·${nw(c-m)} = ${N(D)}.`,`Δ ${D>0?GT+" 0: dwa rozwiązania":D===0?"= 0: jedno rozwiązanie":LT+" 0: brak rozwiązań"}, więc punktów wspólnych jest ${n}.`]}});
regC("p",A,()=>{let a,b,c,k,m,t=0;do{a=pk([1,-1]);b=ri(-4,4);c=ri(-3,3);k=ri(-3,3);m=c-(b-k)*(b-k)/(4*a);t++}while((!Number.isInteger(m)||Math.abs(m)>9)&&t<300);
 return{q:`Prosta ${ln(k)} jest styczna do paraboli ${yP(a,b,c)} dla`,a:`m = ${N(m)}`,w:[`m = ${N(-m)}`,`m = ${N(m+1)}`,`m = ${N(c)}`],s:[`Warunek styczności: Δ = 0 dla równania ${P2(a,b-k,c)} − m = 0.`,`Δ = ${nw(b-k)}² − 4·${nw(a)}·(${c===0?"−m":N(c)+" − m"}) = 0 ⇒ m = ${N(m)}.`]}});
regC("p",A,()=>{const a=pk([1,-1]),p=ri(-3,3),q=ri(-4,4);return{q:`Prosta y = m ma z parabolą y = ${a===1?"":"−"}(${xm(p)})²${q===0?"":sg(q)} dokładnie dwa punkty wspólne wtedy i tylko wtedy, gdy`,a:a>0?`m ${GT} ${N(q)}`:`m ${LT} ${N(q)}`,w:[a>0?`m ${LT} ${N(q)}`:`m ${GT} ${N(q)}`,`m = ${N(q)}`,a>0?`m ${GT} ${N(p)}`:`m ${LT} ${N(p)}`],s:[`Wierzchołek paraboli: (${N(p)}, ${N(q)}).`,a>0?`Ramiona w górę: prosta y = m przecina wykres w dwóch punktach, gdy leży powyżej wierzchołka: m ${GT} ${N(q)}.`:`Ramiona w dół: prosta y = m przecina wykres w dwóch punktach, gdy leży poniżej wierzchołka: m ${LT} ${N(q)}.`]}});
regC("p",A,()=>{const o=mkPL(),{a,b,c,k,m,x1,x2}=o;return{q:`Suma odciętych punktów wspólnych paraboli ${yP(a,b,c)} i prostej ${yL(k,m)} jest równa`,a:x1+x2,w:[x1*x2,x2-x1,-(x1+x2),x1+x2+1],s:[`${unify(a,b,c,k,m)} = 0.`,`Z wzorów Viète’a (lub wprost): x₁ + x₂ = −(${N(b-k)})/${nw(a)} = ${N(x1+x2)}.`]}});
regC("p",A,()=>{const o=mkPL({kmax:3}),{a,b,c,k,m,x1,x2,y1,y2}=o,d2=(x2-x1)**2+(y2-y1)**2;return{q:`Prosta ${yL(k,m)} przecina parabolę ${yP(a,b,c)} w punktach A i B. Długość odcinka AB jest równa`,a:rt(d2),w:[rt((x2-x1)**2),rt(d2+1),rt(d2*2),String(x2-x1)],s:[`x = ${N(x1)} lub x = ${N(x2)}, więc A = (${N(x1)}, ${N(y1)}), B = (${N(x2)}, ${N(y2)}).`,`|AB| = √(${(x2-x1)**2} + ${(y2-y1)**2}) = √${d2}${rt(d2)!=="√"+d2?" = "+rt(d2):""}.`]}});
regC("p",A,()=>{const a=pk([1,-1]),b=ri(-3,3),c=ri(-3,3),xA=ri(-2,3),yA=a*xA*xA+b*xA+c,k=2*a*xA+b,m=yA-k*xA;return{q:`Styczna do paraboli ${yP(a,b,c)} w jej punkcie o odciętej ${N(xA)} ma równanie`,a:yL(k,m),w:[yL(k,-m),yL(-k,m),yL(k,yA),yL(a*xA,m)],s:[`Punkt styczności: A = (${N(xA)}, ${N(yA)}).`,`Prosta y = kx + n przez A ma z parabolą jeden punkt wspólny, gdy Δ = 0, co daje k = ${N(k)}.`,`n = ${k===0||xA===0?N(yA):`${N(yA)} − ${nw(k)}·${nw(xA)} = ${N(m)}`}.`]}});
regC("p",A,()=>{const p=pk([1,2,3]);return{q:`Prosta y = mx ma z parabolą y = (${xm(p)})² dokładnie jeden punkt wspólny dla`,a:`m = 0 lub m = ${N(-4*p)}`,w:[`m = 0`,`m = ${N(4*p)} lub m = 0`,`m = ${N(-4*p)}`,`m = ${N(-2*p)}`],s:[`x² − (${2*p} + m)x + ${p*p} = 0.`,`Δ = m(m + ${4*p}) = 0 ⇔ m = 0 lub m = ${N(-4*p)}.`]}});

/* ===== ROZSZERZENIE ===== */
/* PR1 styczne przechodzące przez punkt (0, n) */
reg("r",A,()=>{const a=pk([1,-1]),b=ri(-2,2),c=ri(-1,3),s=pk([1,2,3]),n=c-a*s*s,m1=b+2*s,m2=b-2*s;
 const f=x=>a*x*x+b*x+c;check(D_(a,b,c,m1,n)===0&&D_(a,b,c,m2,n)===0,"pr1");
 const t1=(m1-b)/(2*a),t2=(m2-b)/(2*a),bm=b===0?"−m":`${N(b)} − m`;
 const fg=gpa(-4,4,[[f,K.f,2.4],[x=>m1*x+n,K.g,2],[x=>m2*x+n,K.ok,2]],P=>{P.pt(0,n,"P",{c:K.bad,dx:10,dy:14});dots(P,[[t1,f(t1)],[t2,f(t2)]],K.bad);lbl(P,f,"parabola",K.f,true)},"Parabola, punkt P i dwie styczne",{ymin:-10,ymax:10});
 return{q:`Przez punkt P = (0, ${N(n)}) poprowadzono prostą y = mx${sg(n)}. Wyznacz wszystkie wartości parametru m, dla których ta prosta ma z parabolą ${yP(a,b,c)} dokładnie jeden punkt wspólny, i podaj współrzędne punktów styczności.${fg}`,
 s:[`Układ: ${P2(a,b,c)} = mx${sg(n)}. Po przeniesieniu wszystkiego na lewą stronę: ${a>0?"":"−"}x² + (${bm})x${sg(c-n)} = 0.`,`Jeden punkt wspólny ⇔ Δ = 0. Δ = (${bm})² − 4·${nw(a)}·${nw(c-n)} = (${xm(b,"m")})² − ${4*s*s}.`,`Δ = 0 ⇔ (${xm(b,"m")})² = ${4*s*s} ⇔ ${xm(b,"m")} = ${2*s} lub ${xm(b,"m")} = −${2*s}, czyli m = ${N(m1)} lub m = ${N(m2)}.`,`Odcięta punktu styczności to podwójny pierwiastek x = (${xm(b,"m")})/(2·${nw(a)}): dla m = ${N(m1)}: x = ${N(t1)}, y = ${N(f(t1))}; dla m = ${N(m2)}: x = ${N(t2)}, y = ${N(f(t2))}.`],
 a:`m = ${N(m1)} lub m = ${N(m2)}; punkty styczności (${N(t1)}, ${N(f(t1))}) i (${N(t2)}, ${N(f(t2))})`,sc:mkSc([["Równanie kwadratowe z parametrem m.",1],["Warunek Δ = 0.",1],["Obie wartości m.",1],["Punkty styczności.",1]])}},3);

/* PR2 dwie styczne z punktu zewnętrznego do y = x² */
reg("r",A,()=>{const x0=ri(-2,2),s=pk([1,2]),y0=x0*x0-s*s,k1=2*x0+2*s,k2=2*x0-2*s,f=x=>x*x;check(k1*k1-4*k1*x0+4*y0===0&&k2*k2-4*k2*x0+4*y0===0,"pr2");
 const t1=k1/2,t2=k2/2;
 const fg=gpa(-4,4,[[f,K.f,2.4],[x=>k1*(x-x0)+y0,K.g,2],[x=>k2*(x-x0)+y0,K.ok,2]],P=>{P.pt(x0,y0,"P",{c:K.bad,dx:10,dy:14});dots(P,[[t1,t1*t1],[t2,t2*t2]],K.bad)},"Dwie styczne do paraboli y = x² przechodzące przez P",{ymin:-9,ymax:12});
 const kx=x0===0?"kx":`k(${xm(x0)})`;
 return{q:`Z punktu P = (${N(x0)}, ${N(y0)}) poprowadzono do paraboli y = x² dwie styczne. Wyznacz ich równania i punkty styczności.${fg}`,
 s:[`Prosta przez P o współczynniku kierunkowym k ma równanie y = ${kx} ${sg(y0)}.`,`Wspólne punkty z parabolą: x² = ${kx} ${sg(y0)}, czyli x² − kx + (${poly([x0,-y0],["k",""])}) = 0.`,`Styczność oznacza Δ = 0: Δ = k² − 4(${poly([x0,-y0],["k",""])}) = ${poly([1,-4*x0,4*y0],["k²","k",""])} = 0.`,`Dla tego równania Δ_k = (${N(-4*x0)})² − 4·${nw(4*y0)} = ${N(16*x0*x0-16*y0)}, √Δ_k = ${N(4*s)}, więc k = (${N(4*x0)} ± ${4*s})/2, czyli k = ${N(k2)} lub k = ${N(k1)}.`,`Styczne: ${yL(k1,y0-k1*x0)} oraz ${yL(k2,y0-k2*x0)}. Odcięta punktu styczności to podwójny pierwiastek k/2: (${N(t1)}, ${N(t1*t1)}) i (${N(t2)}, ${N(t2*t2)}).`],
 a:`${yL(k1,y0-k1*x0)}, ${yL(k2,y0-k2*x0)}; punkty styczności (${N(t1)}, ${N(t1*t1)}), (${N(t2)}, ${N(t2*t2)})`,sc:mkSc([["Równanie prostej przez P z parametrem k.",1],["Równanie kwadratowe i warunek Δ = 0.",1],["Wartości k.",1],["Równania stycznych i punkty styczności.",1]])}},3);

/* PR3 pole trójkąta ABW */
reg("r",A,()=>{let o;do{o=mkPL({as:[1,-1],kmax:3,filter:v=>v.b%2===0})}while(Math.abs(o.k*o.xv+o.m-o.yv)<1e-9);const {a,b,c,k,m,x1,x2,y1,y2,xv,yv}=o;
 const area=Math.abs((x2-x1)*(yv-y1)-(xv-x1)*(y2-y1))/2,chk=G5.area2([[x1,y1],[x2,y2],[xv,yv]]);check(Math.abs(area-chk)<1e-9&&area>0,"pr3");
 const fg=plotPL(o,P=>{P.poly([[x1,y1],[x2,y2],[xv,yv]],{fill:"rgba(251,191,36,.25)",c:K.bad,w:1.8});dots(P,[[x1,y1],[x2,y2],[xv,yv]],K.bad);P.pt(x1,y1,"A",{c:K.bad,dx:-8,dy:-8,a:"end"});P.pt(x2,y2,"B",{c:K.bad,dx:8,dy:-8});P.pt(xv,yv,"W",{c:K.bad,dx:8,dy:14})},"Trójkąt ABW");
 return{q:`Prosta ${yL(k,m)} przecina parabolę ${yP(a,b,c)} w punktach A i B, a punkt W jest wierzchołkiem paraboli. Oblicz pole trójkąta ABW.${fg}`,
 s:[`Punkty wspólne: ${unify(a,b,c,k,m)} = 0 ⇒ x = ${N(x1)}, x = ${N(x2)}; A = (${N(x1)}, ${N(y1)}), B = (${N(x2)}, ${N(y2)}).`,`Wierzchołek: x_W = −(${N(b)})/(2·${nw(a)}) = ${N(xv)}, y_W = ${N(yv)}; W = (${N(xv)}, ${N(yv)}).`,`Pole z wzoru P = ½|(x_B − x_A)(y_W − y_A) − (x_W − x_A)(y_B − y_A)|.`,`P = ½|(${N(x2-x1)})·(${N(yv-y1)}) − (${N(xv-x1)})·(${N(y2-y1)})| = ½|${N((x2-x1)*(yv-y1)-(xv-x1)*(y2-y1))}| = ${N(area)}.`],
 a:`P = ${N(area)}`,sc:mkSc([["Punkty A i B.",1],["Wierzchołek W.",1],["Wzór na pole trójkąta ze współrzędnych.",1],["Wynik "+N(area)+".",1]])}},3);

/* PR4 najkrótsza odległość paraboli od prostej */
reg("r",A,()=>{const k=pk([2,4,-2,-4]),c=ri(-2,2),del=ri(1,3),m=c-k*k/4-del,t=k/2,f=x=>x*x+c,g=x=>k*x+m,dd=del/Math.sqrt(1+k*k);
 const tp=[t,f(t)],ft=foot(tp,[0,m],[1,k+m]);check(Math.abs(dist(tp,ft)-dd)<1e-9&&D_(1,0,c,k,m)<0,"pr4");
 let mn=1e9;for(let u=-8;u<=8;u+=0.01)mn=Math.min(mn,Math.abs(u*u-k*u+(c-m))/Math.sqrt(1+k*k));check(Math.abs(mn-dd)<1e-3,"pr4b");
 const fg=gpa(-4,Math.max(4,t+3),[[f,K.f,2.4],[g,K.g,2.2]],P=>{P.seg(tp[0],tp[1],ft[0],ft[1],{c:K.bad,w:2.4});dots(P,[tp,ft],K.bad);P.txt(tp[0],tp[1],"P",{c:K.bad,dx:-8,dy:-8,a:"end",b:1})},"Najbliższy punkt paraboli i jego rzut na prostą",{ymin:-9,ymax:12});
 return{q:`Dana jest parabola y = ${P2(1,0,c)} oraz prosta ${yL(k,m)} (rysunek), które nie mają punktów wspólnych. Wyznacz punkt P paraboli położony najbliżej tej prostej i oblicz jego odległość od prostej.${fg}`,
 s:[`Punkt paraboli ma postać (t, ${PL.str([c,0,1],"t")}). Prostą zapisujemy w postaci ogólnej: ${lf(k,0)} − y${m===0?"":sg(m)} = 0.`,`Odległość punktu od prostej: d(t) = |${k===1?"":N(k)}t − (${PL.str([c,0,1],"t")})${m===0?"":sg(m)}|/√(${nw(k)}² + 1) = |${PL.str([c-m,-k,1],"t")}|/√${1+k*k}.`,`Trójmian ${PL.str([c-m,-k,1],"t")} ma Δ = ${N(k*k-4*(c-m))} ${LT} 0 i ramiona w górę, więc jest dodatni; jego najmniejsza wartość jest w wierzchołku t = ${N(t)} i wynosi ${N(t*t-k*t+(c-m))}.`,`d_min = ${N(del)}/√${1+k*k} = ${del===1?"":del}√${1+k*k}/${1+k*k}.`,`Punkt P = (${N(t)}, ${N(f(t))}).`],
 a:`P = (${N(t)}, ${N(f(t))}); d = ${del===1?"":del}√${1+k*k}/${1+k*k}`,sc:mkSc([["Wzór na odległość punktu paraboli od prostej.",1],["Sprowadzenie do funkcji kwadratowej zmiennej t.",1],["Argument t minimalizujący odległość.",1],["Wartość minimalna i punkt P.",1]])}},3);

/* PR5 punkty wspólne po przeciwnych stronach osi OY */
reg("r",A,()=>{const b=ri(-3,3),c=ri(-3,3),k=pk([-3,-2,-1,0,1,2,3].filter(v=>v!==b));
 const fg=gpa(-5,5,[[x=>x*x+b*x+c,K.f,2.4],[x=>k*x+c+3,K.g,1.8],[x=>k*x+c-3,K.ok,1.8]],P=>{P.vl(0,{c:K.mut,dash:0,w:1.4})},"Parabola i dwie przykładowe proste",{ymin:-9,ymax:12});
 return{q:`Dana jest parabola y = ${P2(1,b,c)} i rodzina prostych ${ln(k)}. Dla jakich wartości m prosta przecina parabolę w dwóch różnych punktach leżących po przeciwnych stronach osi OY?`,
 s:[`Odcięte punktów wspólnych spełniają równanie ${P2(1,b,c)} = ${lf(k,0)} + m, czyli ${P2(1,b-k,c)} − m = 0 (wyrażenie ${P2(1,b-k,c)} − m).`,`Punkty leżą po przeciwnych stronach osi OY, gdy odcięte mają różne znaki: x₁x₂ ${LT} 0. Wtedy Δ ${GT} 0 jest spełnione automatycznie (iloczyn pierwiastków ujemny oznacza, że a i c mają przeciwne znaki).`,`Ze wzorów Viète’a: x₁x₂ = ${N(c)} − m ${LT} 0 ⇒ m ${GT} ${N(c)}.`,`Sprawdzenie Δ: Δ = ${nw(b-k)}² − 4(${c===0?"−m":N(c)+" − m"}) = ${N((b-k)**2)} + 4(${xm(c,"m")}) ${GT} 0 dla m ${GT} ${N(c)}. ✓`],
 a:`m ${GT} ${N(c)}`,sc:mkSc([["Równanie kwadratowe na odcięte.",1],["Warunek x₁x₂ < 0.",1],["Wzór Viète’a i nierówność na m.",1],["Sprawdzenie Δ > 0 i odpowiedź.",1]])}},3);

/* PR6 suma kwadratów odciętych → m */
reg("r",A,()=>{let b,c,k,mt,S,tr=0;do{b=ri(-3,3);c=ri(-3,3);k=ri(-3,3);mt=ri(-4,4);S=(k-b)*(k-b)-2*(c-mt);tr++}while((D_(1,b,c,k,mt)<=0||S<=0||S>30)&&tr<500);
 const x1x2=c-mt,x1px2=k-b;check(x1px2*x1px2-2*x1x2===S&&D_(1,b,c,k,mt)>0,"pr6");
 return{q:`Prosta ${ln(k)} przecina parabolę y = ${P2(1,b,c)} w punktach o odciętych x₁ i x₂. Wyznacz m, wiedząc, że x₁² + x₂² = ${S}.`,
 s:[`Równanie na odcięte: ${P2(1,b,c)} = ${lf(k,0)} + m ⇒ ${P2(1,b-k,c)} − m = 0.`,`Wzory Viète’a: x₁ + x₂ = ${N(k-b)}, x₁x₂ = ${N(c)} − m.`,`x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = ${N((k-b)**2)} − 2(${c===0?"−m":N(c)+" − m"}) = ${N(S)}.`,`Stąd ${N((k-b)**2-2*c)} + 2m = ${N(S)}, więc m = ${N(mt)}.`,`Warunek istnienia dwóch punktów: Δ = ${N(D_(1,b,c,k,mt))} ${GT} 0, więc m = ${N(mt)} spełnia zadanie.`],
 a:`m = ${N(mt)}`,sc:mkSc([["Równanie kwadratowe z parametrem m.",1],["Wzory Viète’a.",1],["Zapis x₁² + x₂² przez sumę i iloczyn.",1],["Wartość m i sprawdzenie Δ > 0.",1]])}},3);

/* PR7 wyznacz b, c z odciętych punktów wspólnych */
reg("r",A,()=>{const x1=ri(-3,0),x2=x1+ri(2,5),p=nz(-2,3),q=ri(-3,3),b=p-(x1+x2),c=q+x1*x2,f=x=>x*x+b*x+c,g=x=>p*x+q;check(Math.abs(f(x1)-g(x1))<1e-9&&Math.abs(f(x2)-g(x2))<1e-9,"pr7");
 const fg=gpa(Math.min(x1,-1)-2,x2+3,[[f,K.f,2.4],[g,K.g,2.2]],P=>{dots(P,[[x1,g(x1)],[x2,g(x2)]],K.bad);P.vl(x1,{c:K.mut,dash:1,w:1.2}).vl(x2,{c:K.mut,dash:1,w:1.2})},"Parabola y = x² + bx + c i prosta",{ymin:-9,ymax:12});
 return{q:`Prosta ${yL(p,q)} przecina parabolę y = x² + bx + c w punktach o odciętych ${N(x1)} i ${N(x2)}. Wyznacz liczby b i c.${fg}`,
 s:[`Odcięte punktów wspólnych są rozwiązaniami równania x² + bx + c = ${lf(p,q)}, czyli x² + (${xm(p,"b")})x + (${xm(q,"c")}) = 0.`,`Skoro pierwiastkami są ${N(x1)} i ${N(x2)}, to trójmian ma postać (${xm(x1)})(${xm(x2)}) = ${P2(1,-(x1+x2),x1*x2)}.`,`Porównujemy współczynniki: ${xm(p,"b")} = ${N(-(x1+x2))} ⇒ b = ${N(b)}; ${xm(q,"c")} = ${N(x1*x2)} ⇒ c = ${N(c)}.`,`Sprawdzenie: parabola y = ${P2(1,b,c)} w x = ${N(x1)} daje ${N(f(x1))}, a prosta ${N(g(x1))}. ✓`],
 a:`b = ${N(b)}, c = ${N(c)}`,sc:mkSc([["Równanie kwadratowe na odcięte.",1],["Zapis trójmianu w postaci iloczynowej.",1],["Porównanie współczynników – b.",1],["Współczynnik c i sprawdzenie.",1]])}},3);

/* PR8 prosta y = mx + 1: liczba punktów wspólnych w zależności od m */
reg("r",A,()=>{const s=pk([1,2,3]),b=ri(-2,2),c=s*s+1,f=x=>x*x+b*x+c,m1=b-2*s,m2=b+2*s;
 const fg=gpa(-5,5,[[f,K.f,2.4],[x=>m1*x+1,K.g,1.8],[x=>(b)*x+1,K.ok,1.8],[x=>m2*x+1,K.g,1.8]],P=>{P.pt(0,1,"(0, 1)",{c:K.bad,dx:10,dy:14})},"Parabola i proste przechodzące przez punkt (0, 1)",{ymin:-9,ymax:14});
 check(D_(1,b,c,m1,1)===0&&D_(1,b,c,m2,1)===0&&D_(1,b,c,b,1)<0,"pr8");
 return{q:`Dana jest parabola y = ${P2(1,b,c)} i prosta y = mx + 1 przechodząca przez punkt (0, 1). Wyznacz liczbę punktów wspólnych prostej i paraboli w zależności od parametru m.${fg}`,
 s:[`${P2(1,b,c)} = mx + 1 ⇒ ${P2(1,b,c-1)} − mx = 0.`,`Δ = (${b===0?"−m":N(b)+" − m"})² − 4·${N(c-1)} = (${xm(b,"m")})² − ${4*s*s}.`,`Δ = (${xm(b,"m")})² − ${2*s}² = (${xm(b,"m")} − ${2*s})(${xm(b,"m")} + ${2*s}) = (${xm(m2,"m")})(${xm(m1,"m")}).`,`Δ ${GT} 0 ⇔ m ${LT} ${N(m1)} lub m ${GT} ${N(m2)} (dwa punkty wspólne).`,`Δ = 0 ⇔ m = ${N(m1)} lub m = ${N(m2)} (jeden punkt; proste styczne).`,`Δ ${LT} 0 ⇔ ${N(m1)} ${LT} m ${LT} ${N(m2)} (brak punktów wspólnych).`],
 a:`2 punkty: m ∈ (−∞, ${N(m1)}) ∪ (${N(m2)}, ∞); 1 punkt: m = ${N(m1)} lub m = ${N(m2)}; 0 punktów: m ∈ (${N(m1)}, ${N(m2)})`,sc:mkSc([["Równanie kwadratowe z parametrem m.",1],["Wyróżnik Δ w postaci iloczynu.",1],["Przypadek Δ = 0.",1],["Przypadki Δ > 0 i Δ < 0.",1]])}},3);

/* PR9 długość cięciwy zadana → m */
reg("r",A,()=>{const k=pk([1,2,3]),pd=pk([1,2,3,4,5].filter(v=>v%2===k%2)),mm=(pd*pd-k*k)/4;check(Number.isInteger(mm),"pr9");
 const L2=(1+k*k)*pd*pd,fg=gpa(-5,5,[[x=>x*x,K.f,2.4],[x=>k*x+mm,K.g,2.2]],P=>{const xa=(k-pd)/2,xb=(k+pd)/2;dots(P,[[xa,xa*xa],[xb,xb*xb]],K.bad)},"Parabola y = x² i prosta tworząca cięciwę AB",{ymin:-3,ymax:12});
 return{q:`Prosta ${ln(k)} przecina parabolę y = x² w dwóch punktach A i B. Wyznacz m, jeśli długość odcinka AB jest równa ${pd}√${1+k*k}.`,
 s:[`x² = ${lf(k,0)} + m ⇒ ${P2(1,-k,0)} − m = 0. Δ = ${k*k} + 4m, więc dwa punkty istnieją, gdy m ${GT} ${fr(-k*k,4)}.`,`|x₁ − x₂| = √Δ / 1 = √(${k*k} + 4m). Punkty A i B leżą na prostej o nachyleniu ${k}, więc |AB| = √(1 + ${k}²)·|x₁ − x₂| = √${1+k*k}·√(${k*k} + 4m).`,`Warunek: √${1+k*k}·√(${k*k} + 4m) = ${pd}√${1+k*k} ⇒ √(${k*k} + 4m) = ${pd} ⇒ ${k*k} + 4m = ${pd*pd}.`,`Stąd m = ${N(mm)}. Sprawdzenie: m ${GT} ${fr(-k*k,4)} ✓.`],
 a:`m = ${N(mm)}`,sc:mkSc([["Równanie kwadratowe i Δ.",1],["Wyrażenie |x₁ − x₂| = √Δ.",1],["Długość |AB| przez |x₁ − x₂| i nachylenie.",1],["Wartość m i sprawdzenie.",1]])}},3);

/* PR10 środki cięciw o danym nachyleniu */
reg("r",A,()=>{const b=ri(-3,3),c=ri(-2,2),k=pk([1,2,-1,-2]),xs=(k-b)/2,ms=[-2,0,1].map(t=>c-(k-b)*(k-b)/4+ (t+3)*1),f=x=>x*x+b*x+c;
 const mlist=[0,1,2].map(i=>c-(k-b)*(k-b)/4+(i+1)*2);check(mlist.every(m=>D_(1,b,c,k,m)>0),"pr10");
 const mids=mlist.map(m=>[xs,k*xs+m]);
 const fg=gpa(Math.floor(xs-5),Math.ceil(xs+5),[[f,K.f,2.4],...mlist.map((m,i)=>[x=>k*x+m,[K.g,K.ok,K.vio][i],1.4])],P=>{P.vl(xs,{c:K.bad,dash:1,w:1.5});dots(P,mids,K.bad)},"Cięciwy o tym samym nachyleniu i ich środki",{ymin:-6,ymax:14});
 const m0=mlist[1];
 return{q:`Dana jest parabola y = ${P2(1,b,c)}. Wykaż, że środki wszystkich cięciw tej paraboli o współczynniku kierunkowym k = ${k} (czyli leżących na prostych ${ln(k)}) leżą na jednej prostej pionowej, i podaj jej równanie. Wyznacz środek cięciwy dla m = ${N(m0)}.${fg}`,
 s:[`Odcięte końców cięciwy spełniają równanie ${P2(1,b,c)} = ${lf(k,0)} + m, czyli ${P2(1,b-k,c)} − m = 0.`,`Odcięta środka cięciwy to ½(x₁ + x₂). Ze wzoru Viète’a x₁ + x₂ = ${N(k-b)}, więc x_S = ${N(xs)} – niezależnie od m.`,`Wszystkie środki leżą więc na prostej x = ${N(xs)}, prostopadłej do osi OX (na rysunku czerwona kreska).`,`Rzędna środka: y_S = ${lf(k,0)} + m w punkcie x_S = ${N(xs)}, czyli y_S = ${N(k*xs)} + m.`,`Dla m = ${N(m0)}: Δ = ${N(D_(1,b,c,k,m0))} ${GT} 0 (cięciwa istnieje), S = (${N(xs)}, ${N(k*xs+m0)}).`],
 a:`prosta x = ${N(xs)}; S = (${N(xs)}, ${N(k*xs+m0)})`,sc:mkSc([["Równanie na odcięte końców cięciwy.",1],["Suma pierwiastków z wzorów Viète’a.",1],["Wniosek: x_S = "+N(xs)+" dla każdego m.",1],["Środek dla m = "+N(m0)+".",1]])}},3);

/* PR11 prostokąt wpisany pod parabolę */
reg("r",A,()=>{const s=pk([1,2]),h=3*s*s,f=x=>h-x*x,t=s,area=4*s*s*s,An=x=>2*x*(h-x*x);let mx=0;for(let i=0;i<=1000;i++){const x=Math.sqrt(h)*i/1000;if(An(x)>mx)mx=An(x)}check(Math.abs(mx-area)<1e-3,"pr11");
 const fg=gpa(-Math.ceil(Math.sqrt(h))-1,Math.ceil(Math.sqrt(h))+1,[[f,K.f,2.4]],P=>{P.poly([[-t,0],[t,0],[t,f(t)],[-t,f(t)]],{fill:"rgba(251,191,36,.25)",c:K.bad,w:2});dots(P,[[t,f(t)],[-t,f(t)]],K.bad);P.txt(0,f(t)/2,"S",{c:K.bad,b:1,dy:4,a:"middle"})},"Prostokąt wpisany w obszar pod parabolą",{ymin:-1,ymax:h+2});
 return{q:`W obszar ograniczony parabolą y = ${h} − x² oraz osią OX wpisano prostokąt o dwóch wierzchołkach na osi OX (symetrycznych względem osi OY) i dwóch wierzchołkach na paraboli. Wyznacz wymiary prostokąta o największym polu i oblicz to pole.${fg}`,
 s:[`Niech wierzchołki na osi OX mają odcięte −t i t, gdzie 0 ${LT} t ${LT} √${h}. Wierzchołki na paraboli: (−t, ${h} − t²) i (t, ${h} − t²).`,`Podstawa prostokąta ma długość 2t, wysokość ${h} − t². Pole: S(t) = 2t(${h} − t²) = ${2*h}t − 2t³.`,`Pochodna: S′(t) = ${2*h} − 6t² = 0 ⇒ t² = ${h/3} ⇒ t = ${N(Math.sqrt(h/3))} (t ${GT} 0).`,`S′ ${GT} 0 dla t ${LT} ${N(t)} i S′ ${LT} 0 dla t ${GT} ${N(t)}, więc w t = ${N(t)} funkcja ma maksimum.`,`Wymiary: podstawa 2t = ${N(2*t)}, wysokość ${h} − ${N(t*t)} = ${N(h-t*t)}. Pole S = ${N(2*t)}·${N(h-t*t)} = ${N(area)}.`],
 a:`${N(2*t)} × ${N(h-t*t)}, pole ${N(area)}`,sc:mkSc([["Pole prostokąta jako funkcja t.",1],["Pochodna S′(t) i jej miejsce zerowe.",1],["Uzasadnienie maksimum.",1],["Wymiary i pole.",1]])}},3);

/* PR12 oba punkty wspólne po dodatniej stronie osi OY */
reg("r",A,()=>{let b,c,k;do{b=ri(-4,-1);c=ri(1,5);k=ri(b+1,b+4)}while(k<=b);const num=4*c-(b-k)*(b-k),m0=fr(num,4),cm=c;
 return{q:`Dla jakich wartości parametru m prosta ${ln(k)} przecina parabolę y = ${P2(1,b,c)} w dwóch różnych punktach, których odcięte są obie dodatnie?`,
 s:[`Równanie na odcięte: ${P2(1,b-k,c)} − m = 0.`,`Dwa różne dodatnie pierwiastki ⇔ Δ ${GT} 0, x₁ + x₂ ${GT} 0 i x₁x₂ ${GT} 0.`,`Δ = ${nw(b-k)}² − 4(${c===0?"−m":N(c)+" − m"}) ${GT} 0 ⇒ ${N((b-k)**2-4*c)} + 4m ${GT} 0 ⇒ m ${GT} ${m0}.`,`x₁ + x₂ = ${N(k-b)} ${GT} 0 – spełnione dla każdego m.`,`x₁x₂ = ${N(c)} − m ${GT} 0 ⇒ m ${LT} ${N(c)}.`,`Część wspólna: ${m0} ${LT} m ${LT} ${N(c)}.`],
 a:`m ∈ (${m0}, ${N(c)})`,sc:mkSc([["Układ warunków Δ > 0, sumy i iloczynu.",1],["Rozwiązanie Δ > 0.",1],["Warunki na sumę i iloczyn.",1],["Część wspólna.",1]])}},3);

/* ===== zamknięte, rozszerzenie ===== */
regC("r",A,()=>{const b=ri(-3,3),c=ri(-3,3),k=pk([-3,-2,-1,0,1,2,3].filter(v=>v!==b));const num=4*c-(b-k)*(b-k);return{q:`Prosta y = ${k===0?"":lf(k,0)+" + "}m ma z parabolą y = ${P2(1,b,c)} dokładnie jeden punkt wspólny dla`,a:`m = ${fr(num,4)}`,w:[`m = ${fr(-num,4)}`,`m = ${N(c)}`,`m = ${fr(num,2)}`],s:[`${P2(1,b-k,c)} − m = 0.`,`Δ = ${nw(b-k)}² − 4(${c===0?"−m":N(c)+" − m"}) = 0 ⇒ m = ${fr(num,4)}.`]}});
regC("r",A,()=>{let b,c,k,mt,S,tr=0;do{b=ri(-3,3);c=ri(-3,3);k=ri(-3,3);mt=ri(-4,4);S=(k-b)*(k-b)-2*(c-mt);tr++}while((D_(1,b,c,k,mt)<=0||S<=0||S>30)&&tr<500);
 return{q:`Prosta y = ${k===0?"":lf(k,0)+" + "}m przecina parabolę y = ${P2(1,b,c)} w punktach o odciętych x₁, x₂, przy czym x₁² + x₂² = ${S}. Wtedy m jest równe`,a:N(mt),w:[N(mt+1),N(-mt),N(mt-1),N(c)],s:[`x₁ + x₂ = ${N(k-b)}, x₁x₂ = ${N(c)} − m.`,`x₁² + x₂² = ${N((k-b)**2)} − 2(${c===0?"−m":N(c)+" − m"}) = ${S} ⇒ m = ${N(mt)}.`]}});
regC("r",A,()=>{const b=ri(-3,3),c=ri(-3,3),k=pk([-3,-2,-1,0,1,2,3].filter(v=>v!==b));return{q:`Prosta y = ${k===0?"":lf(k,0)+" + "}m przecina parabolę y = ${P2(1,b,c)} w dwóch punktach leżących po przeciwnych stronach osi OY wtedy i tylko wtedy, gdy`,a:`m ${GT} ${N(c)}`,w:[`m ${LT} ${N(c)}`,`m ${GT} ${N(-c)}`,`m ${GT} 0`],s:[`x₁x₂ = ${N(c)} − m ${LT} 0.`,`Stąd m ${GT} ${N(c)}.`]}});
regC("r",A,()=>{const k=pk([1,2,3]),d=k%2?pk([1,3,5]):pk([2,4]),mm=(d*d-k*k)/4;return{q:`Prosta ${ln(k)} przecina parabolę y = x² w punktach A i B, a |AB| = ${d}√${1+k*k}. Wtedy m jest równe`,a:N(mm),w:[N(mm+1),N(d),N(d*d),N(mm*2)],s:[`${P2(1,-k,0)} − m = 0, |x₁ − x₂| = √(${k*k} + 4m).`,`|AB| = √${1+k*k}·√(${k*k} + 4m) = ${d}√${1+k*k} ⇒ ${k*k} + 4m = ${d*d} ⇒ m = ${N(mm)}.`]}});
regC("r",A,()=>{const s=pk([1,2]);return{q:`Największe pole prostokąta wpisanego w obszar ograniczony parabolą y = ${3*s*s} − x² i osią OX (dwa wierzchołki na osi OX symetrycznie względem OY) jest równe`,a:4*s**3,w:[2*s**3,8*s**3,3*s**3,6*s*s],s:[`S(t) = 2t(${3*s*s} − t²), S′(t) = ${6*s*s} − 6t² = 0 ⇒ t = ${s}.`,`S(${s}) = ${2*s}·${2*s*s} = ${4*s**3}.`]}});
regC("r",A,()=>{const x1=ri(-3,0),x2=x1+ri(2,5),p=nz(-2,3),q=ri(-3,3);return{q:`Prosta ${yL(p,q)} przecina parabolę y = x² + bx + c w punktach o odciętych ${N(x1)} i ${N(x2)}. Wtedy c jest równe`,a:q+x1*x2,w:[q-x1*x2,x1*x2,q+x1+x2,q],s:[`${P2(1,0,0)} + (${xm(p,"b")})x + (${xm(q,"c")}) = ${x1===0?"x":`(${xm(x1)})`}(${xm(x2)}).`,`${xm(q,"c")} = ${N(x1*x2)} ⇒ c = ${N(q+x1*x2)}.`]}});
regC("r",A,()=>{const x0=ri(-2,2),s=pk([1,2]),y0=x0*x0-s*s,k1=2*x0+2*s,k2=2*x0-2*s;return{q:`Styczne do paraboli y = x² poprowadzone z punktu P = (${N(x0)}, ${N(y0)}) mają współczynniki kierunkowe`,a:`${N(k2)} i ${N(k1)}`,w:[`${N(-k2)} i ${N(-k1)}`,`${N(k2+1)} i ${N(k1+1)}`,`${N(2*s)} i ${N(-2*s)}`],s:[`x² = ${x0===0?"kx":`k(${xm(x0)})`}${y0===0?"":sg(y0)} ⇒ x² − kx + (${poly([x0,-y0],["k",""])}) = 0.`,`Δ = ${poly([1,-4*x0,4*y0],["k²","k",""])} = 0 ⇒ k = ${N(k2)} lub k = ${N(k1)}.`]}});
})();
