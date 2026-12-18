/* gluk1.js: złożenia funkcji (rozszerzenie): 13 zadań otwartych i 10 zamkniętych, z wykresami f, g, f∘g, g∘f, pełnym rozwiązaniem i schematem punktowania.
   Każdy wynik jest sprawdzany w check() (podstawienie liczbowe, porównanie wielomianów, liczba rozwiązań policzona numerycznie). */
(()=>{
const {PL,spoly,sl,xm,bw,isSq,gpa,lbl,dots,rt,tbl,dpl}=GL;const {K,LT,GT,reg,regC,gp,sgn,ivl,cnt,fR}=G5;const A="cmp";
const ST=(f,t)=>`${f}`;
const ev=(p,x)=>PL.ev(p,x);

/* C1 liniowa ∘ liniowa */
reg("r",A,()=>{let a,b,c,d;do{a=nz(-3,3);b=ri(-4,4);c=nz(-3,3);d=ri(-4,4)}while(a*d+b===c*b+d||Math.abs(a*c)>6||(a===1&&b===0)||(c===1&&d===0));
 const f=x=>a*x+b,g=x=>c*x+d,h1=x=>f(g(x)),h2=x=>g(f(x)),k=ri(-3,3),t1=g(k),t2=f(k);
 check(h1(k)===a*c*k+a*d+b&&h2(k)===a*c*k+c*b+d,"cmp1");
 const f0=gpa(-5,5,[[f,K.f],[g,K.g]],P=>{lbl(P,f,"f",K.f,true);lbl(P,g,"g",K.g,false)},"Wykresy funkcji f i g");
 const fs=gpa(-5,5,[[f,K.f,1.5],[g,K.g,1.5],[h1,K.ok,2.6],[h2,K.vio,2.6]],P=>{lbl(P,f,"f",K.f,true);lbl(P,g,"g",K.g,false);lbl(P,h1,"f∘g",K.ok,true,12);lbl(P,h2,"g∘f",K.vio,false)},"Wykresy funkcji f, g, f∘g i g∘f");
 return{q:`Dane są funkcje f(x) = ${lf(a,b)} oraz g(x) = ${lf(c,d)} (rysunek). Przypomnienie: (f∘g)(x) = f(g(x)). a) Wyznacz wzory funkcji f∘g oraz g∘f. b) Rozstrzygnij, czy f∘g = g∘f. c) Oblicz (f∘g)(${N(k)}) i (g∘f)(${N(k)}).${f0}`,
 s:[`(f∘g)(x) = f(g(x)): w miejsce x we wzorze funkcji f wstawiamy g(x). Mamy f(g(x)) = ${sl(a,b,lf(c,d))} = ${lf(a*c,a*d+b)}.`,
  `(g∘f)(x) = g(f(x)) = ${sl(c,d,lf(a,b))} = ${lf(a*c,c*b+d)}.`,
  `Współczynniki kierunkowe obu wzorów są równe (${N(a*c)}), ale wyrazy wolne są różne: ${N(a*d+b)} ≠ ${N(c*b+d)}. Zatem f∘g ≠ g∘f; wykresy to dwie różne proste równoległe.${fs}`,
  `g(${N(k)}) = ${N(t1)}, więc (f∘g)(${N(k)}) = f(${N(t1)}) = ${N(f(t1))}.`,
  `f(${N(k)}) = ${N(t2)}, więc (g∘f)(${N(k)}) = g(${N(t2)}) = ${N(g(t2))}.`],
 a:`(f∘g)(x) = ${lf(a*c,a*d+b)}, (g∘f)(x) = ${lf(a*c,c*b+d)}, f∘g ≠ g∘f; (f∘g)(${N(k)}) = ${N(f(t1))}, (g∘f)(${N(k)}) = ${N(g(t2))}`,
 sc:mkSc([["Wzór f∘g.",1],["Wzór g∘f.",1],["Uzasadnienie, że f∘g ≠ g∘f.",1],["Obie wartości w punkcie "+N(k)+".",1]])}},3);

/* C2 kwadratowa ∘ liniowa, miejsca zerowe */
reg("r",A,()=>{let c,d,u1,u2,aa;c=pk([-2,-1,1,2]);d=ri(-3,3);u1=ri(-3,1);u2=u1+ri(2,4);aa=pk([1,1,-1]);
 const r1=c*u1+d,r2=c*u2+d,fp=[aa*r1*r2,-aa*(r1+r2),aa],gq=[d,c],h1=PL.comp(fp,gq),h2=PL.comp(gq,fp),f=PL.fn(fp),g=PL.fn(gq),k=ri(-2,3);
 check(ev(h1,u1)===0&&ev(h1,u2)===0&&[-3,0,2,5].every(x=>ev(h1,x)===f(g(x))&&ev(h2,x)===g(f(x))),"cmp2");
 const x0=Math.min(u1,0)-3,x1=Math.max(u2,0)+3;
 const f0=gpa(x0,x1,[[f,K.f],[g,K.g]],P=>{lbl(P,f,"f",K.f,true);lbl(P,g,"g",K.g,false)},"Wykresy funkcji f i g",{ylo:-8,yhi:12});
 const fs=gpa(x0,x1,[[f,K.f,1.4],[g,K.g,1.4],[PL.fn(h1),K.ok,2.6]],P=>{lbl(P,f,"f",K.f,true);lbl(P,g,"g",K.g,false);lbl(P,PL.fn(h1),"f∘g",K.ok,false);dots(P,[[u1,0],[u2,0]],K.bad)},"Wykresy f, g i f∘g oraz miejsca zerowe f∘g",{ylo:-8,yhi:12});
 return{q:`Funkcja f jest określona wzorem f(x) = ${PL.str(fp)}, a funkcja g wzorem g(x) = ${lf(c,d)} (rysunek). a) Wyznacz wzory funkcji f∘g oraz g∘f. b) Wyznacz miejsca zerowe funkcji f∘g. c) Oblicz (g∘f)(${N(k)}).${f0}`,
 s:[`f(g(x)) = ${spoly(fp,lf(c,d))} = ${PL.str(h1)}.`,
  `g(f(x)) = ${sl(c,d,PL.str(fp))} = ${PL.str(h2)}.`,
  `Miejsca zerowe f: ${PL.str(fp)} = ${aa===1?"":"−"}(${xm(r1)})(${xm(r2)}), czyli x = ${N(r1)} lub x = ${N(r2)}. Równanie f(g(x)) = 0 jest spełnione, gdy g(x) = ${N(r1)} lub g(x) = ${N(r2)}.`,
  `${lf(c,d)} = ${N(r1)} daje x = ${N(u1)}, a ${lf(c,d)} = ${N(r2)} daje x = ${N(u2)}. Zgadza się to z rysunkiem: wykres f∘g przecina oś OX w tych punktach.${fs}`,
  `f(${N(k)}) = ${N(f(k))}, więc (g∘f)(${N(k)}) = g(${N(f(k))}) = ${N(g(f(k)))}.`],
 a:`(f∘g)(x) = ${PL.str(h1)}, (g∘f)(x) = ${PL.str(h2)}; miejsca zerowe f∘g: ${N(u1)} i ${N(u2)}; (g∘f)(${N(k)}) = ${N(g(f(k)))}`,
 sc:mkSc([["Wzór f∘g.",1],["Wzór g∘f.",1],["Miejsca zerowe f∘g (obie).",1],["Wartość (g∘f)("+N(k)+").",1]])}},3);

/* C3 pierwiastek ∘ trójmian: dziedzina i zbiór wartości */
reg("r",A,()=>{const r1=ri(-4,1),w=ri(2,4),r2=r1+w,up=pk([true,false]);
 const gq=up?[r1*r2,-(r1+r2),1]:[-r1*r2,r1+r2,-1],g=PL.fn(gq),h=x=>Math.sqrt(g(x));
 const D=up?`(−∞, ${N(r1)}⟩ ∪ ⟨${N(r2)}, ∞)`:`⟨${N(r1)}, ${N(r2)}⟩`,ZW=up?"⟨0, ∞)":`⟨0, ${N(w/2)}⟩`;
 check(up?(g(r1-1)>0&&g(r1+1)<0):(g(r1+1)>0&&Math.abs(Math.max(...[r1+w/2].map(g))-(w/2)**2)<1e-9),"cmp3");
 let x0=null;for(let x=-8;x<=8;x++){const v=g(x);if(v>0&&isSq(v)&&x!==r1&&x!==r2){x0=x;break}}
 const f0=gpa(r1-3,r2+3,[[g,K.g]],P=>{lbl(P,g,"g",K.g,true)},"Wykres funkcji g",{ylo:-6,yhi:8});
 const fs=gpa(r1-3,r2+3,[[g,K.g,1.4],[h,K.ok,2.6]],P=>{P.seg(up?P.o.x0:r1,0,r1,0,{c:K.bad,w:5});P.seg(r2,0,up?P.o.x1:r2,0,{c:K.bad,w:5});if(!up)P.seg(r1,0,r2,0,{c:K.bad,w:5});lbl(P,g,"g",K.g,true);lbl(P,h,"f∘g",K.ok,false)},"Wykresy g i f∘g; dziedzina zaznaczona na osi OX",{ylo:-6,yhi:8});
 return{q:`Dane są funkcje f(x) = √x oraz g(x) = ${PL.str(gq)} (rysunek przedstawia wykres g). a) Wyznacz wzór i dziedzinę funkcji f∘g. b) Wyznacz zbiór wartości funkcji f∘g.${x0!==null?` c) Oblicz (f∘g)(${N(x0)}).`:""}${f0}`,
 s:[`(f∘g)(x) = f(g(x)) = √(${PL.str(gq)}).`,
  `Funkcja f jest określona dla liczb nieujemnych, więc x należy do dziedziny f∘g wtedy i tylko wtedy, gdy g(x) ≥ 0, czyli ${PL.str(gq)} ≥ 0.`,
  up?`Trójmian ma miejsca zerowe ${N(r1)} i ${N(r2)} i ramiona skierowane w górę, więc jest nieujemny poza przedziałem otwartym między nimi: D = ${D}.`:`Trójmian ma miejsca zerowe ${N(r1)} i ${N(r2)} i ramiona skierowane w dół, więc jest nieujemny między nimi: D = ${D}.`,
  up?`Wartości g w dziedzinie f∘g wypełniają ⟨0, ∞) (g rośnie nieograniczenie), więc √g przyjmuje wszystkie wartości nieujemne: ZW = ${ZW}.`:`Największa wartość g to g(${N((r1+r2)/2)}) = ${N((w/2)**2)}, więc w dziedzinie g przyjmuje wartości z ⟨0, ${N((w/2)**2)}⟩, a √g z ⟨0, ${N(w/2)}⟩: ZW = ${ZW}.${fs}`]
  .concat(x0!==null?[`g(${N(x0)}) = ${N(g(x0))}, więc (f∘g)(${N(x0)}) = √${N(g(x0))} = ${N(Math.sqrt(g(x0)))}.`]:[]),
 a:`(f∘g)(x) = √(${PL.str(gq)}); D = ${D}; ZW = ${ZW}${x0!==null?`; (f∘g)(${N(x0)}) = ${N(Math.sqrt(g(x0)))}`:""}`,
 sc:mkSc([["Wzór f∘g.",1],["Warunek g(x) ≥ 0.",1],["Dziedzina.",1],["Zbiór wartości.",1]])}},3);

/* C4 funkcja homograficzna ∘ liniowa: dwa złożenia i dziedziny */
reg("r",A,()=>{const k=pk([2,3,4,6]),a=nz(-3,3),f=x=>k/x,g=x=>x-a,h1=x=>f(g(x)),h2=x=>g(f(x));
 const z=fr(k,a),x1=a+pk([1,2,-1,-2]);check(Math.abs(h2(k/a))<1e-9&&Math.abs(h1(x1)-k/(x1-a))<1e-9,"cmp4");
 const rg=k>3?9:7;
 const fs=gp(-6,6,-rg,rg,[[h1,K.ok,2.6],[h2,K.vio,2.6]],P=>{P.vl(a,{c:K.ok,dash:1,w:1.2}).vl(0,{c:K.vio,dash:1,w:1.2}).hl(-a,{c:K.vio,dash:1,w:1.2});lbl(P,h1,"f∘g",K.ok,false);lbl(P,h2,"g∘f",K.vio,true)},"Wykresy f∘g i g∘f z asymptotami",{ty:rg>8?2:1,ly:rg>8?2:1});
 return{q:`Dane są funkcje f(x) = ${N(k)}/x oraz g(x) = ${xm(a)}. a) Wyznacz wzory funkcji f∘g i g∘f oraz ich dziedziny. b) Wyznacz miejsce zerowe funkcji g∘f. c) Oblicz (f∘g)(${N(x1)}).`,
 s:[`(f∘g)(x) = f(g(x)) = ${N(k)}/(${xm(a)}). Wyrażenie ma sens, gdy ${xm(a)} ≠ 0, więc D(f∘g) = ℝ \\ {${N(a)}}.`,
  `(g∘f)(x) = g(f(x)) = ${N(k)}/x ${a>0?"−":"+"} ${N(Math.abs(a))}. Tu wystarczy x ≠ 0, więc D(g∘f) = ℝ \\ {0}. Dziedziny są różne, więc f∘g ≠ g∘f (asymptoty: x = ${N(a)} dla f∘g oraz x = 0 i y = ${N(-a)} dla g∘f).${fs}`,
  `(g∘f)(x) = 0 ⇔ ${N(k)}/x = ${N(a)} ⇔ x = ${z}. Liczba ${z} należy do dziedziny (jest różna od 0).`,
  `(f∘g)(${N(x1)}) = ${N(k)}/(${N(x1)} − ${nw(a)}) = ${N(k)}/${N(x1-a)} = ${fr(k,x1-a)}.`],
 a:`(f∘g)(x) = ${N(k)}/(${xm(a)}), D = ℝ \\ {${N(a)}}; (g∘f)(x) = ${N(k)}/x ${a>0?"−":"+"} ${N(Math.abs(a))}, D = ℝ \\ {0}; x = ${z}; (f∘g)(${N(x1)}) = ${fr(k,x1-a)}`,
 sc:mkSc([["Wzór i dziedzina f∘g.",1],["Wzór i dziedzina g∘f.",1],["Miejsce zerowe g∘f.",1],["Wartość (f∘g)("+N(x1)+").",1]])}},3);

/* C5 wartość bezwzględna ∘ funkcja kwadratowa: liczba rozwiązań */
reg("r",A,()=>{let a,c,h;do{a=ri(-2,2);c=ri(2,6)-a}while(c===0);h=a+c;let m;const mm=pk([1,2,3,h,h+2,h+3].filter(v=>v>0));m=mm;
 const f=x=>Math.abs(x-a),g=x=>x*x-c,h1=x=>f(g(x)),n=m<h?4:m===h?3:2;
 check(cnt(x=>h1(x)-m,-12,12)===n&&h>0,"cmp5");
 const fs=gpa(-Math.ceil(Math.sqrt(h+m))-1,Math.ceil(Math.sqrt(h+m))+1,[[h1,K.ok,2.6]],P=>{P.hl(m,{c:K.g,dash:0,w:1.6});lbl(P,h1,"f∘g",K.ok,false)},`Wykres funkcji f∘g i prosta y = ${m}`,{ylo:-1,yhi:Math.max(h,m)+3});
 return{q:`Dane są funkcje f(x) = ${a===0?"|x|":`|${xm(a)}|`} oraz g(x) = x² ${c<0?"+":"−"} ${Math.abs(c)}. a) Wyznacz wzór funkcji f∘g. b) Podaj liczbę rozwiązań równania (f∘g)(x) = ${m} i wyznacz te rozwiązania.`,
 s:[`(f∘g)(x) = f(g(x)) = |${PL.str([-c,0,1])}${a===0?"":(a>0?" − ":" + ")+Math.abs(a)}|${a===0?"":" = |x² − "+h+"|"}${a===0?"":" (bo "+N(c)+" + "+nw(a)+" = "+N(h)+")"}.`,
  `Równanie |x² − ${h}| = ${m} jest równoważne alternatywie x² − ${h} = ${m} lub x² − ${h} = −${m}.`,
  `Pierwsze: x² = ${h+m}${isSq(h+m)?`, więc x = ${N(Math.sqrt(h+m))} lub x = −${N(Math.sqrt(h+m))}`:`, więc x = √${h+m} lub x = −√${h+m}`}. Drugie: x² = ${h-m}${m<h?(isSq(h-m)?`, więc x = ${N(Math.sqrt(h-m))} lub x = −${N(Math.sqrt(h-m))}`:`, więc x = √${h-m} lub x = −√${h-m}`):m===h?", więc x = 0":`, co jest niemożliwe (kwadrat liczby jest nieujemny)`}.`,
  `Razem: ${n} ${n===4?"rozwiązania":n===3?"rozwiązania":"rozwiązania"}. Na rysunku prosta y = ${m} przecina wykres f∘g w ${n} punktach.${fs}`],
 a:`(f∘g)(x) = |x² − ${h}|; ${n} rozwiązania: ${m<h?`x = ±√${h+m} oraz x = ±√${h-m}`:m===h?`x = ±√${h+m} oraz x = 0`:`x = ±√${h+m}`}`,
 sc:mkSc([["Wzór f∘g.",1],["Rozbicie równania na dwa przypadki.",1],["Rozwiązanie obu równań z uwzględnieniem znaku.",1],["Liczba rozwiązań.",1]])}},3);

/* C6 wyznacz g, gdy znane f i f∘g */
reg("r",A,()=>{const p=pk([2,3,-2,-3,4]),q=ri(-5,5),al=pk([1,-1,2]),be=ri(-3,3),ga=ri(-4,4),gq=[ga,be,al],fp=[q,p],h=PL.add(PL.sc(gq,p),[q]),g=PL.fn(gq),k=ri(1,3);
 check([-2,0,3].every(x=>ev(PL.comp(fp,gq),x)===ev(h,x)),"cmp6");
 const pg=`${N(p)}g(x)`;
 return{q:`Funkcja f jest określona wzorem f(x) = ${lf(p,q)}. Wiadomo, że (f∘g)(x) = ${PL.str(h)} dla każdej liczby rzeczywistej x. Wyznacz wzór funkcji g i oblicz g(${k}).`,
 s:[`Z definicji (f∘g)(x) = f(g(x)). Wstawiamy g(x) do wzoru funkcji f: f(g(x)) = ${pg}${q===0?"":sg(q)}.`,`Ta wielkość ma być równa ${PL.str(h)}, więc ${pg}${q===0?"":sg(q)} = ${PL.str(h)}.`,`${pg} = ${PL.str(h)}${q===0?"":(q>0?" − ":" + ")+Math.abs(q)+" = "+PL.str(PL.sc(gq,p))}, więc g(x) = ${PL.str(gq)}.`,`g(${k}) = ${N(g(k))}.`,`Sprawdzenie: f(g(x)) = ${sl(p,q,PL.str(gq))} = ${PL.str(h)}, co zgadza się z podanym wzorem.`],
 a:`g(x) = ${PL.str(gq)}; g(${k}) = ${N(g(k))}`,
 sc:mkSc([["Zapisanie równania "+pg+(q===0?"":sg(q))+" = "+PL.str(h)+".",1],["Wyznaczenie wzoru g(x).",1],["Obliczenie g("+k+").",1]])}},3);

/* C6b wyznacz f, gdy znane g i f∘g */
reg("r",A,()=>{const d=nz(-4,4),b=ri(-4,4),c0=ri(-5,5),fp=[c0,b,1],f=PL.fn(fp),g=x=>x+d,h=PL.comp(fp,[d,1]);
 check([-3,0,2,5].every(x=>ev(h,x)===f(g(x))),"cmp6b");
 return{q:`Funkcja g jest określona wzorem g(x) = ${xm(-d)}. Wiadomo, że (f∘g)(x) = ${PL.str(h)} dla każdego x ∈ ℝ. Wyznacz wzór funkcji f.`,
 s:[`Niech t = g(x) = ${xm(-d)}. Wtedy x = t ${d>0?"−":"+"} ${Math.abs(d)}.`,`(f∘g)(x) = f(t), więc f(t) = ${PL.str(h)} po podstawieniu x = ${xm(d,"t")}: f(t) = ${spoly(h,xm(d,"t"))}.`,`Po wymnożeniu i redukcji wyrazów podobnych: f(t) = ${PL.str(fp,"t")}.`,`Zatem f(x) = ${PL.str(fp)}. Sprawdzenie: f(g(0)) = f(${N(d)}) = ${N(f(d))}, a (f∘g)(0) = ${N(ev(h,0))}.`],
 a:`f(x) = ${PL.str(fp)}`,sc:mkSc([["Podstawienie t = g(x) i wyznaczenie x.",1],["Wstawienie do wzoru f∘g.",1],["Uproszczenie do wzoru f.",1]])}},3);

/* C7 równość f∘g = g∘f */
reg("r",A,()=>{let p,q,tr=0;do{p=pk([2,3,-1,-2,4]);q=nz(-4,4);tr++}while(!(isSq(p*q*(p+q-1))&&p*q*(p+q-1)>0)&&tr<400);
 const f=x=>p*x+q,g=x=>x*x,h1=x=>f(g(x)),h2=x=>g(f(x)),A2=p*p-p,Bc=2*p*q,C0=q*q-q,sd=Math.sqrt(Bc*Bc-4*A2*C0),x1=(-Bc-sd)/(2*A2),x2=(-Bc+sd)/(2*A2);
 check(Number.isInteger(sd)&&Math.abs(h1(x1)-h2(x1))<1e-9&&Math.abs(h1(x2)-h2(x2))<1e-9&&x1!==x2,"cmp7");
 const lo=Math.min(x1,x2)-2,hi=Math.max(x1,x2)+2;
 const fs=gpa(lo,hi,[[h1,K.ok,2.4],[h2,K.vio,2.4]],P=>{dots(P,[[x1,h1(x1)],[x2,h1(x2)]],K.bad);lbl(P,h1,"f∘g",K.ok,true);lbl(P,h2,"g∘f",K.vio,false)},"Wykresy f∘g i g∘f oraz ich punkty wspólne",{ylo:-4,yhi:24});
 return{q:`Dane są funkcje f(x) = ${lf(p,q)} oraz g(x) = x². Wyznacz wszystkie liczby x, dla których (f∘g)(x) = (g∘f)(x).`,
 s:[`(f∘g)(x) = f(x²) = ${p===1?"":p===-1?"−":N(p)}x²${q===0?"":sg(q)}.`,`(g∘f)(x) = (${lf(p,q)})² = ${PL.str(PL.mul([q,p],[q,p]))}.`,`Przyrównujemy: ${PL.str([q,0,p])} = ${PL.str(PL.mul([q,p],[q,p]))}, czyli ${PL.str([C0,Bc,A2])} = 0.`,`Δ = (${N(Bc)})² − 4·${nw(A2)}·${nw(C0)} = ${N(Bc*Bc-4*A2*C0)}, √Δ = ${N(sd)}.`,`x₁ = (${N(-Bc)} − ${N(sd)})/${N(2*A2)} = ${fr(-Bc-sd,2*A2)}, x₂ = (${N(-Bc)} + ${N(sd)})/${N(2*A2)} = ${fr(-Bc+sd,2*A2)}.${fs}`],
 a:`x = ${fr(-Bc-sd,2*A2)} lub x = ${fr(-Bc+sd,2*A2)}`,sc:mkSc([["Wzór f∘g.",1],["Wzór g∘f.",1],["Równanie kwadratowe po uporządkowaniu.",1],["Rozwiązania obu pierwiastków.",1]])}},3);

/* C8 logarytm ∘ trójmian: dziedzina i zbiór wartości */
reg("r",A,()=>{const hh=pk([1,2,4]),p=ri(-4,1),q=p+2*hh,mid=p+hh,f=x=>Math.log2(x),g=x=>-(x-p)*(x-q),h=x=>f(g(x)),M=2*Math.log2(hh);
 check(g(mid)===hh*hh&&Math.abs(h(mid)-M)<1e-12,"cmp8");
 const fs=gp(p-2,q+2,-5,6,[[g,K.g,1.4],[h,K.ok,2.6]],P=>{P.vl(p,{c:K.bad,dash:1,w:1.3}).vl(q,{c:K.bad,dash:1,w:1.3});P.pt(mid,M,"",{c:K.bad});lbl(P,g,"g",K.g,true);lbl(P,h,"f∘g",K.ok,false)},"Wykresy g i f∘g oraz asymptoty pionowe",{ty:1,ly:1});
 const sol=hh===1?`x = ${N(mid)}`:`x = ${N(mid)} − √${hh*hh-1} lub x = ${N(mid)} + √${hh*hh-1}`;
 return{q:`Dane są funkcje f(x) = log₂ x oraz g(x) = ${PL.str([-p*q,p+q,-1])}. a) Wyznacz dziedzinę funkcji f∘g. b) Wyznacz zbiór wartości funkcji f∘g. c) Rozwiąż równanie (f∘g)(x) = 0.`,
 s:[`(f∘g)(x) = log₂(${PL.str([-p*q,p+q,-1])}). Logarytm istnieje tylko dla liczb dodatnich, więc g(x) ${GT} 0.`,
  `g(x) = −(${xm(p)})(${xm(q)}); ramiona skierowane w dół, miejsca zerowe ${N(p)} i ${N(q)}, więc g(x) ${GT} 0 dla x ∈ (${N(p)}, ${N(q)}). D = (${N(p)}, ${N(q)}).`,
  `Największa wartość g jest w wierzchołku x = ${N(mid)}: g(${N(mid)}) = ${hh*hh}. Wartości g w D wypełniają przedział (0, ${hh*hh}⟩, a log₂ jest rosnący, więc wartości f∘g to (−∞, log₂ ${hh*hh}⟩ = (−∞, ${N(M)}⟩.${fs}`,
  `(f∘g)(x) = 0 ⇔ g(x) = 1 (bo log₂ 1 = 0): ${PL.str([-p*q,p+q,-1])} = 1, czyli ${PL.str([-p*q-1,p+q,-1])} = 0.`,
  hh===1?`Δ = 0 (to wierzchołek paraboli), więc x = ${N(mid)}.`:`Równanie ma postać (${xm(mid)})² = ${hh*hh-1}, więc ${sol}. Oba rozwiązania należą do D, bo √${hh*hh-1} < ${hh}.`],
 a:`D = (${N(p)}, ${N(q)}); ZW = (−∞, ${N(M)}⟩; ${sol}`,sc:mkSc([["Warunek g(x) > 0.",1],["Dziedzina f∘g.",1],["Zbiór wartości.",1],["Rozwiązanie równania (f∘g)(x) = 0.",1]])}},3);

/* C9 f∘f = zadana funkcja liniowa */
reg("r",A,()=>{const a0=pk([2,3]),b0=nz(-4,4),Aa=a0*a0,Bb=b0*(a0+1),a1=-a0,b1=Bb/(1-a0);
 const F=x=>Aa*x+Bb,f1=x=>a0*x+b0,f2=x=>a1*x+b1;check(Number.isInteger(b1)&&[-2,0,3].every(x=>f1(f1(x))===F(x)&&f2(f2(x))===F(x)),"cmp9");
 return{q:`Funkcja liniowa f(x) = ax + b spełnia warunek (f∘f)(x) = ${lf(Aa,Bb)} dla każdej liczby rzeczywistej x. Wyznacz wszystkie możliwe pary (a, b).`,
 s:[`(f∘f)(x) = f(f(x)) = a(ax + b) + b = a²x + ab + b.`,`Porównujemy ze wzorem ${lf(Aa,Bb)}: wielomiany są równe, więc a² = ${Aa} oraz ab + b = ${Bb}, czyli b(a + 1) = ${Bb}.`,`Z a² = ${Aa} mamy a = ${a0} lub a = ${-a0}.`,`Dla a = ${a0}: b·${a0+1} = ${Bb}, więc b = ${N(b0)}.`,`Dla a = ${-a0}: b·${1-a0} = ${Bb}, więc b = ${N(b1)}.`,`Sprawdzenie dla f(x) = ${lf(a1,b1)}: f(f(x)) = ${sl(a1,b1,lf(a1,b1))} = ${lf(Aa,Bb)}. ✓`],
 a:`(a, b) = (${a0}, ${N(b0)}) lub (a, b) = (${-a0}, ${N(b1)})`,sc:mkSc([["Wyznaczenie wzoru f(f(x)).",1],["Układ a² = "+Aa+" i b(a + 1) = "+Bb+".",1],["Rozwiązanie dla a = "+a0+".",1],["Rozwiązanie dla a = "+(-a0)+".",1]])}},3);

/* C10 funkcje dyskretne (wykresy punktowe) */
reg("r",A,()=>{const X=[-2,-1,0,1,2],mk=()=>{const m={};X.forEach(x=>m[x]=ri(-2,2));return m};let f,g,tr=0;do{f=mk();g=mk();tr++}while((new Set(X.map(x=>f[x])).size<3||new Set(X.map(x=>g[x])).size<3)&&tr<200);
 const [i1,i2,i3]=[pk(X),pk(X),pk(X)],cntEq=X.filter(x=>f[g[x]]===x).length;
 check(X.every(x=>X.includes(f[x])&&X.includes(g[x])),"cmp10");
 const sX=X.map(x=>`(${N(x)}, ${N(f[x])})`).join(", ");
 const fgp=`<div style="display:flex;gap:10px;flex-wrap:wrap;margin:6px 0">${dpl(f,X,-3,3,-3,3,"Wykres funkcji f (punkty)",K.f)}${dpl(g,X,-3,3,-3,3,"Wykres funkcji g (punkty)",K.g)}</div>`;
 const eqs=X.filter(x=>f[g[x]]===x).map(x=>N(x)).join(", ");
 return{q:`Funkcje f i g są określone na zbiorze {−2, −1, 0, 1, 2}, a ich wykresy (zbiory punktów) przedstawiono na rysunkach: po lewej f, po prawej g. a) Oblicz (f∘g)(${N(i1)}) oraz (g∘f)(${N(i2)}). b) Oblicz (f∘f)(${N(i3)}). c) Ile liczb x z tego zbioru spełnia równanie (f∘g)(x) = x?${fgp}`,
 s:[`Odczytujemy wartości z wykresów: f: ${X.map(x=>`f(${N(x)}) = ${N(f[x])}`).join(", ")}.`,`g: ${X.map(x=>`g(${N(x)}) = ${N(g[x])}`).join(", ")}.`,
  `(f∘g)(${N(i1)}) = f(g(${N(i1)})) = f(${N(g[i1])}) = ${N(f[g[i1]])}.  (g∘f)(${N(i2)}) = g(f(${N(i2)})) = g(${N(f[i2])}) = ${N(g[f[i2]])}.`,
  `(f∘f)(${N(i3)}) = f(f(${N(i3)})) = f(${N(f[i3])}) = ${N(f[f[i3]])}.`,
  `Dla każdego x liczymy f(g(x)): ${X.map(x=>`x = ${N(x)}: f(${N(g[x])}) = ${N(f[g[x]])}`).join("; ")}.`,`Równość f(g(x)) = x zachodzi ${cntEq===0?"dla żadnej liczby":`dla ${cntEq} ${cntEq===1?"liczby":"liczb"}: ${eqs}`}.`],
 a:`(f∘g)(${N(i1)}) = ${N(f[g[i1]])}; (g∘f)(${N(i2)}) = ${N(g[f[i2]])}; (f∘f)(${N(i3)}) = ${N(f[f[i3]])}; ${cntEq} ${cntEq===1?"liczba":"liczb"}`,
 sc:mkSc([["Poprawny odczyt wartości f i g.",1],["Obliczenie (f∘g) i (g∘f).",1],["Obliczenie (f∘f).",1],["Liczba rozwiązań równania (f∘g)(x) = x.",1]])}},4);

/* C11 zadanie kontekstowe: rabat i kupon */
reg("r",A,()=>{const r=pk([10,15,20,25,30]),c=pk([20,30,40,50]),x0=pk([200,240,300,400]),q=1-r/100;
 const f=x=>q*x,g=x=>x-c,h1=x=>f(g(x)),h2=x=>g(f(x));check(Math.abs((h1(x0)-h2(x0))-(c*r/100))<1e-9&&h2(x0)<h1(x0),"cmp11");
 const fs=gpa(c,x0+100,[[h1,K.ok,2.4],[h2,K.vio,2.4]],P=>{lbl(P,h1,"f∘g",K.ok,false);lbl(P,h2,"g∘f",K.vio,true)},"Cena do zapłaty w obu kolejnościach",{st:50,tx:50,lx:100,ylo:0});
 return{q:`W sklepie obowiązuje zniżka ${r}% na całe zamówienie, opisana funkcją f(x) = ${N(q)}x, oraz kupon wartości ${c} zł, opisany funkcją g(x) = x − ${c} (x – cena w złotych). Zniżkę i kupon można zastosować w dowolnej kolejności. a) Wyznacz wzory funkcji f∘g oraz g∘f. b) Która kolejność jest korzystniejsza dla kupującego? Odpowiedź uzasadnij. c) Ile zapłacimy za towar kosztujący ${x0} zł przy korzystniejszej kolejności?`,
 s:[`(f∘g)(x) = f(g(x)) = ${N(q)}(x − ${c}) = ${N(q)}x − ${N(q*c)} (najpierw kupon, potem zniżka).`,
  `(g∘f)(x) = g(f(x)) = ${N(q)}x − ${c} (najpierw zniżka, potem kupon).`,
  `Różnica: (f∘g)(x) − (g∘f)(x) = −${N(q*c)} + ${c} = ${N(c*r/100)} ${GT} 0 dla każdego x. Zatem g∘f daje zawsze niższą cenę o ${N(c*r/100)} zł: korzystniej najpierw zastosować zniżkę, a potem kupon.${fs}`,
  `(g∘f)(${x0}) = ${N(q)}·${x0} − ${c} = ${N(f(x0))} − ${c} = ${N(h2(x0))} zł. Dla porównania (f∘g)(${x0}) = ${N(h1(x0))} zł.`],
 a:`(f∘g)(x) = ${N(q)}x − ${N(q*c)}, (g∘f)(x) = ${N(q)}x − ${c}; korzystniej najpierw zniżka, potem kupon (taniej o ${N(c*r/100)} zł); ${N(h2(x0))} zł`,
 sc:mkSc([["Wzory obu złożeń.",1],["Porównanie cen (różnica "+N(c*r/100)+" zł).",1],["Wskazanie korzystniejszej kolejności z uzasadnieniem.",1],["Cena towaru za "+x0+" zł.",1]])}},3);

/* C12 √ i 1/(x−k): dziedziny obu złożeń */
reg("r",A,()=>{const k=pk([1,2,3]),f=x=>Math.sqrt(x),g=x=>1/(x-k),h1=x=>f(g(x)),h2=x=>g(f(x)),k2=k*k;
 check(isNaN(h1(k-0.5))&&isFinite(h1(k+0.5))&&isNaN(h2(-1))&&!isFinite(h2(k2)),"cmp12");
 const fs=gp(-1,k2+6,-5,5,[[h1,K.ok,2.6],[h2,K.vio,2.6]],P=>{P.vl(k,{c:K.ok,dash:1,w:1.2}).vl(k2,{c:K.vio,dash:1,w:1.2});lbl(P,h1,"f∘g",K.ok,false);lbl(P,h2,"g∘f",K.vio,true,10)},"Wykresy f∘g i g∘f oraz proste x = k i x = k²",{lx:k2+7>13?2:1});
 return{q:`Dane są funkcje f(x) = √x oraz g(x) = 1/(x − ${k}). Wyznacz wzory i dziedziny funkcji f∘g oraz g∘f.`,
 s:[`(f∘g)(x) = √(1/(x − ${k})). Potrzebujemy x ≠ ${k} (mianownik) oraz 1/(x − ${k}) ≥ 0. Ułamek o liczniku 1 jest nieujemny tylko wtedy, gdy mianownik jest dodatni: x − ${k} ${GT} 0.`,
  `D(f∘g) = (${k}, ∞).`,
  `(g∘f)(x) = 1/(√x − ${k}). Pierwiastek wymaga x ≥ 0, a mianownik nie może być zerem: √x ≠ ${k}, czyli x ≠ ${k2}.`,
  `D(g∘f) = ⟨0, ∞) \\ {${k2}} = ⟨0, ${k2}) ∪ (${k2}, ∞). Rysunek pokazuje pionowe asymptoty x = ${k} (dla f∘g) i x = ${k2} (dla g∘f).${fs}`],
 a:`(f∘g)(x) = √(1/(x − ${k})), D = (${k}, ∞); (g∘f)(x) = 1/(√x − ${k}), D = ⟨0, ${k2}) ∪ (${k2}, ∞)`,sc:mkSc([["Wzór f∘g.",1],["Dziedzina f∘g.",1],["Wzór g∘f.",1],["Dziedzina g∘f.",1]])}},3);

/* ===== zamknięte ===== */
regC("r",A,()=>{let a,b,c,d;do{a=nz(-3,3);b=ri(-4,4);c=nz(-3,3);d=ri(-4,4)}while(a*d+b===c*b+d||(a===1&&b===0)||(c===1&&d===0));
 return{q:`Dane są funkcje f(x) = ${lf(a,b)} oraz g(x) = ${lf(c,d)}. Wzór funkcji f∘g ma postać`,a:`(f∘g)(x) = ${lf(a*c,a*d+b)}`,w:[`(f∘g)(x) = ${lf(a*c,c*b+d)}`,`(f∘g)(x) = ${lf(a+c,b+d)}`,`(f∘g)(x) = ${lf(a*c,b*d)}`,`(f∘g)(x) = ${lf(a*c,a*b+d)}`],
 s:[`(f∘g)(x) = f(g(x)) = ${sl(a,b,lf(c,d))}.`,`Po wymnożeniu: ${lf(a*c,a*d+b)}. (Wzór ${lf(a*c,c*b+d)} opisuje g∘f.)`]}});
regC("r",A,()=>{const p=pk([1,2,-1]),b=ri(-4,4),c0=ri(-4,4),c=nz(-3,3),d=ri(-3,3),k=ri(-3,3),fp=[c0,b,p],f=PL.fn(fp),g=x=>c*x+d;
 return{q:`Dane są funkcje f(x) = ${PL.str(fp)} oraz g(x) = ${lf(c,d)}. Wartość (f∘g)(${N(k)}) jest równa`,a:f(g(k)),w:[g(f(k)),f(k)*g(k),f(k)+g(k),f(g(k))+1],
 s:[`g(${N(k)}) = ${N(g(k))}.`,`(f∘g)(${N(k)}) = f(${N(g(k))}) = ${N(f(g(k)))}. (Wartość ${N(g(f(k)))} to (g∘f)(${N(k)}).)`]}});
regC("r",A,()=>{const r1=ri(-4,1),w=ri(2,4),r2=r1+w;return{q:`Dla f(x) = √x oraz g(x) = (${xm(r1)})(${xm(r2)}) dziedziną funkcji f∘g jest zbiór`,a:`(−∞, ${N(r1)}⟩ ∪ ⟨${N(r2)}, ∞)`,w:[`⟨${N(r1)}, ${N(r2)}⟩`,`(${N(r1)}, ${N(r2)})`,`⟨${N(r2)}, ∞)`],
 s:[`Dziedzina f∘g to zbiór liczb x, dla których g(x) ≥ 0.`,`Trójmian g ma ramiona w górę i miejsca zerowe ${N(r1)} oraz ${N(r2)}, więc g(x) ≥ 0 dla x ≤ ${N(r1)} lub x ≥ ${N(r2)}.`]}});
regC("r",A,()=>{const p=pk([2,3,-2,4]),q=ri(-4,4),al=pk([1,2]),be=ri(-3,3),ga=ri(-3,3),gq=[ga,be,al],h=PL.add(PL.sc(gq,p),[q]);
 return{q:`Funkcja f jest określona wzorem f(x) = ${lf(p,q)}, a (f∘g)(x) = ${PL.str(h)}. Wzór funkcji g to`,a:`g(x) = ${PL.str(gq)}`,w:[`g(x) = ${PL.str(h)}`,`g(x) = ${PL.str(PL.add(h,[-q]))}`,`g(x) = ${PL.str(PL.add(gq,[1]))}`,`g(x) = ${PL.str(PL.sc(gq,-1))}`],
 s:[`f(g(x)) = ${sl(p,q,"g(x)")} = ${PL.str(h)}.`,`${p}g(x) = ${PL.str(PL.add(h,[-q]))}, więc g(x) = ${PL.str(gq)}.`]}});
regC("r",A,()=>{const X=[1,2,3,4],f={},g={};X.forEach(x=>{f[x]=ri(1,4);g[x]=ri(1,4)});const i=pk(X),j=pk(X);
 return{q:`Funkcje f i g są określone na zbiorze {1, 2, 3, 4} tabelkami:${tbl(["x",...X],[["f(x)",...X.map(x=>f[x])],["g(x)",...X.map(x=>g[x])]])}Wartość wyrażenia (f∘g)(${i}) + (g∘f)(${j}) jest równa`,a:f[g[i]]+g[f[j]],w:[f[i]+g[j],g[i]+f[j],f[g[i]]*g[f[j]],f[g[i]]+g[f[j]]+1],
 s:[`(f∘g)(${i}) = f(g(${i})) = f(${g[i]}) = ${f[g[i]]}.`,`(g∘f)(${j}) = g(f(${j})) = g(${f[j]}) = ${g[f[j]]}.`,`Suma: ${f[g[i]]} + ${g[f[j]]} = ${f[g[i]]+g[f[j]]}.`]}});
regC("r",A,()=>{const p=pk([2,3,-2,4]),c=pk([2,-1,3,-2]);let q,a;do{q=ri(-4,4);a=q*(c-1)/(p-1)}while(!Number.isInteger(a)||a===0||p===1||c===1);
 const f=x=>p*x+q,g=x=>c*x+a;check([-2,1,5].every(x=>f(g(x))===g(f(x))),"cc6");
 return{q:`Dane są funkcje f(x) = ${lf(p,q)} oraz g(x) = ${lead(c,"x")} + a. Równość (f∘g)(x) = (g∘f)(x) zachodzi dla każdej liczby rzeczywistej x wtedy i tylko wtedy, gdy a jest równe`,a:N(a),w:[N(-a),N(a+1),"0",N(a*2)],
 s:[`(f∘g)(x) = ${sl(p,q,lead(c,"x")+" + a")} = ${poly([p*c,p,q],["x","a",""])}.`,`(g∘f)(x) = ${sl(c,0,lf(p,q))} + a = ${poly([c*p,1,c*q],["x","a",""])}.`,`Równość dla wszystkich x wymaga równych wyrazów wolnych: ${poly([p,q],["a",""])} = ${poly([1,c*q],["a",""])}, więc ${N(p-1)}a = ${N(q*(c-1))}, czyli a = ${N(a)}.`]}});
regC("r",A,()=>{const a=ri(2,4),h=a+ri(1,3),m=pk([1,2,3,h,h+2].filter(v=>v>0));const n=m<h?4:m===h?3:2;
 return{q:`Dane są funkcje f(x) = |x − ${a}| oraz g(x) = x² − ${h-a}. Równanie (f∘g)(x) = ${m} ma`,a:`${n} rozwiązania`,w:["1 rozwiązanie","2 rozwiązania","3 rozwiązania","4 rozwiązania","5 rozwiązań","brak rozwiązań"].filter(t=>t!==`${n} rozwiązania`).slice(0,5),
 s:[`(f∘g)(x) = |x² − ${h-a} − ${a}| = |x² − ${h}|.`,`|x² − ${h}| = ${m} ⇔ x² = ${h+m} lub x² = ${h-m}.`,`Pierwsze równanie ma 2 rozwiązania. Drugie: ${m<h?"x² = "+(h-m)+" daje 2 rozwiązania":m===h?"x² = 0 daje 1 rozwiązanie":"x² = "+(h-m)+" < 0 nie ma rozwiązań"}. Razem ${n}.`]}});
regC("r",A,()=>{const a=pk([2,3,-2,-3]),b=nz(-4,4),f=x=>a*x+b;return{q:`Dla funkcji f(x) = ${lf(a,b)} wzór funkcji f∘f ma postać`,a:`(f∘f)(x) = ${lf(a*a,a*b+b)}`,w:[`(f∘f)(x) = ${lf(a*a,2*b)}`,`(f∘f)(x) = ${lf(2*a,2*b)}`,`(f∘f)(x) = ${lf(a*a,a*b)}`,`(f∘f)(x) = ${lf(a*a,b*b)}`],
 s:[`f(f(x)) = ${sl(a,b,lf(a,b))}.`,`Po wymnożeniu: ${lf(a*a,a*b+b)}.`]}});
regC("r",A,()=>{const k=pk([2,3,4]),a=nz(-3,3);return{q:`Dla f(x) = ${k}/x oraz g(x) = ${xm(a)} dziedziną funkcji f∘g jest zbiór`,a:`ℝ \\ {${N(a)}}`,w:[`ℝ \\ {0}`,`ℝ \\ {${N(-a)}}`,`ℝ \\ {0, ${N(a)}}`,`ℝ`],
 s:[`(f∘g)(x) = ${k}/(${xm(a)}).`,`Mianownik nie może być zerem: ${xm(a)} ≠ 0, czyli x ≠ ${N(a)}.`]}});
regC("r",A,()=>{const k=pk([2,3,4,6]),a=nz(-3,3),f=x=>k/x;return{q:`Dla f(x) = ${k}/x oraz g(x) = ${xm(a)} miejscem zerowym funkcji g∘f jest liczba`,a:fr(k,a),w:[fr(a,k),fr(-k,a),N(a),N(k+a)],
 s:[`(g∘f)(x) = g(f(x)) = ${k}/x ${a>0?"−":"+"} ${Math.abs(a)}.`,`${k}/x ${a>0?"−":"+"} ${Math.abs(a)} = 0 ⇔ ${k}/x = ${N(a)} ⇔ x = ${fr(k,a)}.`]}});
})();
