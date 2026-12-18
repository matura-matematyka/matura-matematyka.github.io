/* gluk2.js: monotoniczność z definicji. (1) funkcje: różnica f(x₂) − f(x₁) (rozszerzenie, 12 otwartych + 8 zamkniętych);
   (2) ciągi: różnica aₙ₊₁ − aₙ (podstawa 12 + 8, rozszerzenie 12 + 6). Wszystkie wnioski są sprawdzane numerycznie w check(). */
(()=>{
const {PL,spoly,sl,xm,isSq,gpa,lbl,dots,tbl}=GL;const {K,LT,GT,reg,regC,gp,cnt}=G5;
const F="mof",Cq="moc";
const fz=(c,d)=>c<0?`(${N(c)}/${d})`:`${N(c)}/${d}`;
const cf=c=>c===1?"":c===-1?"−":N(c)+"·";
const DEF=`Funkcja f jest rosnąca w przedziale I, gdy dla dowolnych x₁, x₂ ∈ I, x₁ < x₂ zachodzi f(x₁) < f(x₂); malejąca, gdy f(x₁) > f(x₂).`;
const xs=v=>(a,b)=>`${v}${a}`;
/* wykres z zaznaczonymi x1, x2 */
const mp=(f,x0,x1,pts,alt,o)=>gpa(x0,x1,[[f,K.f,2.4]],P=>{(pts||[]).forEach(p=>{P.pt(p[0],f(p[0]),"",{c:K.g});P.seg(p[0],0,p[0],f(p[0]),{c:K.g,dash:1,w:1.2})});},alt,o);
/* sprawdza monotoniczność numerycznie na siatce w przedziale */
const mon=(f,a,b,dir)=>{let ok=true;const n=300;let pv=f(a);for(let i=1;i<=n;i++){const v=f(a+(b-a)*i/n);if(dir>0?!(v>pv):!(v<pv))ok=false;pv=v}return ok};

/* ===== FUNKCJE (R) ===== */
/* M1 funkcja liniowa */
reg("r",F,()=>{const a=nz(-4,4),b=ri(-5,5),f=x=>a*x+b,x1=ri(-3,0),x2=x1+ri(1,3);check(mon(f,-5,5,a>0?1:-1),"m1");
 const fg=mp(f,-5,5,[[x1,0],[x2,0]],"Wykres funkcji liniowej z dwoma punktami x₁ i x₂",{ylo:-12,yhi:12});
 return{q:`Wykaż z definicji, że funkcja f(x) = ${lf(a,b)} jest ${a>0?"rosnąca":"malejąca"} w zbiorze ℝ. (${DEF})${fg}`,
 s:[`Niech x₁, x₂ ∈ ℝ i x₁ ${LT} x₂, czyli x₂ − x₁ ${GT} 0.`,`Obliczamy różnicę wartości: f(x₂) − f(x₁) = (${lf(a,b).replace("x","x₂")}) − (${lf(a,b).replace("x","x₁")}) = ${a===-1?"−":a===1?"":N(a)}(x₂ − x₁).`,`Czynnik x₂ − x₁ jest dodatni, a współczynnik ${N(a)} jest ${a>0?"dodatni":"ujemny"}, więc f(x₂) − f(x₁) ${a>0?GT:LT} 0.`,`Zatem f(x₁) ${a>0?LT:GT} f(x₂) dla dowolnych x₁ ${LT} x₂: funkcja f jest ${a>0?"rosnąca":"malejąca"} w ℝ. ∎`],
 a:`f(x₂) − f(x₁) = ${N(a)}(x₂ − x₁) ${a>0?GT:LT} 0; funkcja ${a>0?"rosnąca":"malejąca"}`,sc:mkSc([["Założenie x₁ < x₂ i zapis różnicy f(x₂) − f(x₁).",1],["Doprowadzenie różnicy do postaci "+N(a)+"(x₂ − x₁).",1],["Określenie znaku różnicy.",1],["Wniosek o monotoniczności.",1]])}},3);

/* M2 funkcja kwadratowa na przedziale */
reg("r",F,()=>{const al=pk([1,2,-1]),p=nz(-3,3),be=-2*al*p,ga=ri(-3,3),fp=[ga,be,al],f=PL.fn(fp),inc=al>0;
 check(mon(f,p,p+8,inc?1:-1)&&mon(f,p-8,p,inc?-1:1),"m2");
 const x1=p+1,x2=p+3;
 const fg=mp(f,p-4,p+4,[[x1,0],[x2,0]],"Wykres funkcji kwadratowej i punkty x₁, x₂ z przedziału ⟨p, ∞)",{ylo:-6,yhi:10});
 return{q:`Dana jest funkcja f(x) = ${PL.str(fp)}. Wykaż z definicji, że f jest ${inc?"rosnąca":"malejąca"} w przedziale ⟨${N(p)}, ∞). Czy funkcja jest ${inc?"malejąca":"rosnąca"} w przedziale (−∞, ${N(p)}⟩? Odpowiedź uzasadnij.${fg}`,
 s:[`Wierzchołek paraboli ma odciętą p = ${N(p)}. Niech ${N(p)} ≤ x₁ ${LT} x₂.`,`f(x₂) − f(x₁) = ${al===1?"":N(al)+"("}x₂² − x₁²${al===1?"":")"} ${be<0?"−":"+"} ${Math.abs(be)}(x₂ − x₁) = (x₂ − x₁)(${al===1?"":N(al)+"("}x₁ + x₂${al===1?"":")"} ${be<0?"−":"+"} ${Math.abs(be)}).`,`Wyrażenie w drugim nawiasie to ${N(al)}(x₁ + x₂ ${p>0?"−":"+"} ${Math.abs(2*p)}) = ${N(al)}(x₁ + x₂ − ${nw(2*p)}).`,
  `Z x₁ ≥ ${N(p)} i x₂ ${GT} x₁ ≥ ${N(p)} wynika, że x₁ + x₂ ${GT} ${N(2*p)}, czyli x₁ + x₂ − ${nw(2*p)} ${GT} 0. Ponadto x₂ − x₁ ${GT} 0.`,`Zatem f(x₂) − f(x₁) ${inc?GT:LT} 0 (czynnik ${N(al)} jest ${inc?"dodatni":"ujemny"}): f jest ${inc?"rosnąca":"malejąca"} w ⟨${N(p)}, ∞). ∎`,
  `W przedziale (−∞, ${N(p)}⟩ jest x₁ ${LT} x₂ ≤ ${N(p)}, więc x₁ + x₂ − ${nw(2*p)} ${LT} 0 i różnica f(x₂) − f(x₁) ma znak przeciwny: f jest ${inc?"malejąca":"rosnąca"} w (−∞, ${N(p)}⟩. Tak, funkcja jest ${inc?"malejąca":"rosnąca"} w tym przedziale.`],
 a:`f(x₂) − f(x₁) = ${N(al)}(x₂ − x₁)(x₁ + x₂ − ${nw(2*p)}); ${inc?"rosnąca":"malejąca"} w ⟨${N(p)}, ∞), ${inc?"malejąca":"rosnąca"} w (−∞, ${N(p)}⟩`,
 sc:mkSc([["Zapisanie różnicy f(x₂) − f(x₁).",1],["Rozkład na czynniki (x₂ − x₁)(…).",1],["Określenie znaku drugiego czynnika w ⟨"+N(p)+", ∞).",1],["Wniosek i odpowiedź dla przedziału (−∞, "+N(p)+"⟩.",1]])}},3);

/* M3 funkcja sześcienna */
reg("r",F,()=>{const a=pk([1,2,3]),b=ri(0,3),f=x=>a*x*x*x+b*x,x1=-2,x2=1;check(mon(f,-4,4,1),"m3");
 const fg=mp(f,-3,3,[[-1,0],[1,0]],"Wykres funkcji f(x) = ax³ + bx",{ylo:-24,yhi:24});
 return{q:`Wykaż z definicji, że funkcja f(x) = ${PL.str([0,b,0,a])} jest rosnąca w zbiorze ℝ. Wskazówka: x₁² + x₁x₂ + x₂² = (x₁ + x₂/2)² + 3x₂²/4.${fg}`,
 s:[`Niech x₁ ${LT} x₂ (dowolne liczby rzeczywiste).`,`f(x₂) − f(x₁) = ${a===1?"":N(a)+"("}x₂³ − x₁³${a===1?"":")"}${b===0?"":` + ${b===1?"":N(b)}(x₂ − x₁)`} = (x₂ − x₁)(${a===1?"":N(a)+"("}x₁² + x₁x₂ + x₂²${a===1?"":")"}${b===0?"":" + "+N(b)}), bo x₂³ − x₁³ = (x₂ − x₁)(x₁² + x₁x₂ + x₂²).`,`Z wskazówki: x₁² + x₁x₂ + x₂² = (x₁ + x₂/2)² + 3x₂²/4 ≥ 0, a równość zachodzi tylko, gdy x₂ = 0 i x₁ = 0; to niemożliwe, bo x₁ ${LT} x₂. Zatem to wyrażenie jest dodatnie.`,`Drugi nawias jest więc dodatni, a x₂ − x₁ ${GT} 0. Stąd f(x₂) − f(x₁) ${GT} 0, czyli f(x₁) ${LT} f(x₂): funkcja f jest rosnąca w ℝ. ∎`],
 a:`f(x₂) − f(x₁) = (x₂ − x₁)(${a===1?"":N(a)}(x₁² + x₁x₂ + x₂²)${b===0?"":" + "+N(b)}) ${GT} 0`,sc:mkSc([["Różnica sześcianów jako iloczyn.",1],["Uzasadnienie dodatniości x₁² + x₁x₂ + x₂².",1],["Znak całej różnicy.",1],["Wniosek.",1]])}},3);

/* M4 odwrotna proporcjonalność */
reg("r",F,()=>{const k=nz(-6,6),f=x=>k/x,pos=pk([true,false]),I=pos?"(0, ∞)":"(−∞, 0)",x1=pos?1:-3,x2=pos?3:-1;check(mon(f,pos?0.01:-8,pos?8:-0.01,k>0?-1:1),"m4");
 const fg=mp(f,-6,6,[[x1,0],[x2,0]],`Hiperbola y = ${N(k)}/x i punkty x₁, x₂ w przedziale ${I}`,{ylo:-8,yhi:8});
 const dec=k>0;
 return{q:`Wykaż z definicji, że funkcja f(x) = ${N(k)}/x jest ${dec?"malejąca":"rosnąca"} w przedziale ${I}.${fg}`,
 s:[`Niech x₁, x₂ ∈ ${I} i x₁ ${LT} x₂. Wtedy x₁x₂ ${GT} 0 (liczby tego samego znaku), a x₂ − x₁ ${GT} 0.`,`f(x₂) − f(x₁) = ${N(k)}/x₂ − ${k<0?"(":""}${N(k)}/x₁${k<0?")":""} = ${k<0?"(":""}${N(k)}${k<0?")":""}·(x₁ − x₂)/(x₁x₂) = ${N(-k)}(x₂ − x₁)/(x₁x₂).`,`Licznik ${N(-k)}(x₂ − x₁) jest ${-k>0?"dodatni":"ujemny"}, a mianownik x₁x₂ jest dodatni, więc f(x₂) − f(x₁) ${-k>0?GT:LT} 0.`,`Zatem f jest ${dec?"malejąca":"rosnąca"} w przedziale ${I}. Uwaga: w całej dziedzinie ℝ \\ {0} funkcja nie jest monotoniczna (np. f(−1) ${k>0?LT:GT} f(1) mimo −1 ${LT} 1 oraz f(1) ${k>0?GT:LT} f(3)). ∎`],
 a:`f(x₂) − f(x₁) = ${N(-k)}(x₂ − x₁)/(x₁x₂) ${-k>0?GT:LT} 0; funkcja ${dec?"malejąca":"rosnąca"} w ${I}`,sc:mkSc([["Założenie x₁ < x₂ oraz x₁x₂ > 0.",1],["Sprowadzenie różnicy do wspólnego mianownika.",1],["Określenie znaku licznika i mianownika.",1],["Wniosek o monotoniczności.",1]])}},3);

/* M5 funkcja homograficzna */
reg("r",F,()=>{let s,u;do{s=ri(-2,2);u=ri(-4,4)}while(u+s===0);const kk=u+s,f=x=>(x+u)/(x-s),I=`(${N(s)}, ∞)`;check(mon(f,s+0.05,s+10,kk>0?-1:1),"m5");
 const fg=gp(s-6,s+6,-6,8,[[f,K.f,2.4]],P=>{P.vl(s,{c:K.bad,dash:1,w:1.2}).hl(1,{c:K.bad,dash:1,w:1.2})},"Wykres funkcji homograficznej z asymptotami",{});
 return{q:`Dana jest funkcja f(x) = (${lf(1,u)})/(${xm(s)}) określona dla x ≠ ${N(s)}. Wykaż z definicji, że f jest ${kk>0?"malejąca":"rosnąca"} w przedziale ${I}.${fg}`,
 s:[`Przekształcamy wzór: x${u===0?"":sg(u)} = (${xm(s)})${sg(kk)}, więc f(x) = ((${xm(s)})${sg(kk)})/(${xm(s)}) = 1 + ${N(kk)}/(${xm(s)}).`.replace("+ −","− "),`Niech x₁ ${LT} x₂ w ${I}; wtedy ${xm(s,"x₁")} ${GT} 0 i ${xm(s,"x₂")} ${GT} 0.`,`f(x₂) − f(x₁) = ${N(kk)}/(${xm(s,"x₂")}) − ${kk<0?"(":""}${N(kk)}/(${xm(s,"x₁")})${kk<0?")":""} = ${kk<0?"(":""}${N(kk)}${kk<0?")":""}·[(${xm(s,"x₁")}) − (${xm(s,"x₂")})]/[(${xm(s,"x₁")})(${xm(s,"x₂")})] = ${N(-kk)}(x₂ − x₁)/[(${xm(s,"x₁")})(${xm(s,"x₂")})].`,`Mianownik jest dodatni, x₂ − x₁ ${GT} 0, a ${N(-kk)} jest ${-kk>0?"dodatnie":"ujemne"}, więc różnica jest ${-kk>0?"dodatnia":"ujemna"}.`,`Zatem f jest ${kk>0?"malejąca":"rosnąca"} w ${I}. ∎`],
 a:`f(x₂) − f(x₁) = ${N(-kk)}(x₂ − x₁)/[(${xm(s,"x₁")})(${xm(s,"x₂")})]; ${kk>0?"malejąca":"rosnąca"} w ${I}`,sc:mkSc([["Wyodrębnienie części całkowitej: f(x) = 1 + "+N(kk)+"/("+xm(s)+").",1],["Różnica wartości sprowadzona do wspólnego mianownika.",1],["Znak mianownika i licznika.",1],["Wniosek.",1]])}},3);

/* M6 pierwiastek */
reg("r",F,()=>{const a=ri(-3,3),c=pk([1,2,3]),f=x=>c*Math.sqrt(x-a);check(mon(f,a,a+9,1),"m6");
 const fg=mp(f,a-1,a+9,[[a+1,0],[a+4,0]],"Wykres funkcji pierwiastkowej",{ylo:-1,yhi:Math.ceil(c*3.2)});
 return{q:`Wykaż z definicji, że funkcja f(x) = ${c===1?"":c}√(${xm(a)}) jest rosnąca w swojej dziedzinie.${fg}`,
 s:[`Dziedzina: ${xm(a,"x")} ≥ 0, czyli D = ⟨${N(a)}, ∞). Niech ${N(a)} ≤ x₁ ${LT} x₂.`,`f(x₂) − f(x₁) = ${c===1?"":c+"("}√(${xm(a,"x₂")}) − √(${xm(a,"x₁")})${c===1?"":")"}. Mnożymy i dzielimy przez sumę √(${xm(a,"x₂")}) + √(${xm(a,"x₁")}) ${GT} 0.`,`Z wzoru (A − B)(A + B) = A² − B²: ${c===1?"":c+"·"}((${xm(a,"x₂")}) − (${xm(a,"x₁")}))/(√(${xm(a,"x₂")}) + √(${xm(a,"x₁")})) = ${c===1?"":c+"·"}(x₂ − x₁)/(√(${xm(a,"x₂")}) + √(${xm(a,"x₁")})).`,`Licznik jest dodatni, mianownik też (x₂ ${GT} ${N(a)}), więc f(x₂) − f(x₁) ${GT} 0. Funkcja jest rosnąca w ⟨${N(a)}, ∞). ∎`],
 a:`f(x₂) − f(x₁) = ${c===1?"":c+"·"}(x₂ − x₁)/(√(${xm(a,"x₂")}) + √(${xm(a,"x₁")})) ${GT} 0`,sc:mkSc([["Dziedzina i założenie x₁ < x₂.",1],["Usunięcie niewymierności (mnożenie przez sumę).",1],["Znak licznika i mianownika.",1],["Wniosek.",1]])}},3);

/* M7 wykładnicza */
reg("r",F,()=>{const b=pk([2,3,5,0.5,1/3]),inc=b>1,f=x=>Math.pow(b,x),bs=b===0.5?"(1/2)":b===1/3?"(1/3)":String(b);check(mon(f,-3,3,inc?1:-1),"m7");
 const fg=mp(f,-3,3,[[-1,0],[1,0]],"Wykres funkcji wykładniczej",{ylo:-1,yhi:inc?(b===2?8:b===3?10:12):(b===0.5?8:10)});
 return{q:`Wykaż z definicji, że funkcja f(x) = ${bs}ˣ jest ${inc?"rosnąca":"malejąca"} w ℝ. Skorzystaj z faktu, że ${inc?"dla t > 0 jest "+bs+"ᵗ > 1":"dla t > 0 jest 0 < "+bs+"ᵗ < 1"}.${fg}`,
 s:[`Niech x₁ ${LT} x₂ i t = x₂ − x₁ ${GT} 0.`,`f(x₂) − f(x₁) = ${bs}^x₂ − ${bs}^x₁ = ${bs}^x₁·(${bs}^t − 1), bo ${bs}^x₂ = ${bs}^(x₁ + t) = ${bs}^x₁·${bs}^t.`,`${bs}^x₁ ${GT} 0 dla każdego x₁. ${inc?`Podstawa jest większa od 1, więc ${bs}^t ${GT} 1 dla t ${GT} 0 i ${bs}^t − 1 ${GT} 0.`:`Podstawa leży w przedziale (0, 1), więc ${bs}^t ${LT} 1 dla t ${GT} 0 i ${bs}^t − 1 ${LT} 0.`}`,`Zatem f(x₂) − f(x₁) ${inc?GT:LT} 0 i funkcja f jest ${inc?"rosnąca":"malejąca"} w ℝ. ∎`],
 a:`f(x₂) − f(x₁) = ${bs}^x₁(${bs}^(x₂−x₁) − 1) ${inc?GT:LT} 0`,sc:mkSc([["Zapis x₂ = x₁ + t, t > 0.",1],["Wyłączenie "+bs+"^x₁ przed nawias.",1],["Znak czynnika "+bs+"^t − 1.",1],["Wniosek.",1]])}},3);

/* M8 x + k²/x */
reg("r",F,()=>{const k=pk([1,2,3,4]),f=x=>x+k*k/x;check(mon(f,k,k+8,1)&&mon(f,0.05,k,-1),"m8");
 const fg=mp(f,-1,k+6,[[k+1,0],[k+3,0]],"Wykres funkcji f(x) = x + k²/x dla x > 0",{ylo:-1,yhi:Math.ceil(f(k+6)+2)});
 return{q:`Dana jest funkcja f(x) = x + ${k*k}/x określona dla x ${GT} 0. Wykaż z definicji, że f jest rosnąca w przedziale ⟨${k}, ∞) i malejąca w przedziale (0, ${k}⟩.${fg}`,
 s:[`Niech x₁ ${LT} x₂, obie liczby dodatnie.`,`f(x₂) − f(x₁) = (x₂ − x₁) + ${k*k}(1/x₂ − 1/x₁) = (x₂ − x₁) + ${k*k}(x₁ − x₂)/(x₁x₂) = (x₂ − x₁)(1 − ${k*k}/(x₁x₂)) = (x₂ − x₁)(x₁x₂ − ${k*k})/(x₁x₂).`,
  `Dla ${k} ≤ x₁ ${LT} x₂ jest x₁x₂ ${GT} ${k*k}, więc x₁x₂ − ${k*k} ${GT} 0 i cała różnica jest dodatnia: f rośnie w ⟨${k}, ∞).`,`Dla 0 ${LT} x₁ ${LT} x₂ ≤ ${k} jest 0 ${LT} x₁x₂ ${LT} ${k*k}, więc x₁x₂ − ${k*k} ${LT} 0 i różnica jest ujemna: f maleje w (0, ${k}⟩. ∎`],
 a:`f(x₂) − f(x₁) = (x₂ − x₁)(x₁x₂ − ${k*k})/(x₁x₂); rosnąca w ⟨${k}, ∞), malejąca w (0, ${k}⟩`,sc:mkSc([["Różnica f(x₂) − f(x₁) w postaci iloczynu.",1],["Znak dla x₁, x₂ ≥ "+k+".",1],["Znak dla x₁, x₂ ≤ "+k+".",1],["Wnioski o obu przedziałach.",1]])}},3);

/* M9 kontrprzykład: brak monotoniczności */
reg("r",F,()=>{const p=nz(-3,3),q=ri(1,4),f=x=>(x-p)*(x-p)-q,d=ri(1,2);check(f(p-d)===f(p+d),"m9");
 const fg=mp(f,p-4,p+4,[[p-d,0],[p+d,0]],"Parabola i dwa punkty o równych wartościach",{ylo:-q-2,yhi:8});
 return{q:`Funkcja f jest określona wzorem f(x) = ${PL.str([p*p-q,-2*p,1])}. Wykaż, że f nie jest monotoniczna w ℝ, a następnie wyznacz największe przedziały, w których jest monotoniczna.${fg}`,
 s:[`Funkcja monotoniczna (rosnąca lub malejąca) przyjmuje różne wartości dla różnych argumentów. Dla x₁ = ${N(p-d)} i x₂ = ${N(p+d)} mamy f(${N(p-d)}) = ${N(f(p-d))} i f(${N(p+d)}) = ${N(f(p+d))}.`,`Jest ${N(p-d)} ${LT} ${N(p+d)}, a f(${N(p-d)}) = f(${N(p+d)}), więc nie jest spełniony ani warunek f(x₁) ${LT} f(x₂), ani f(x₁) ${GT} f(x₂). Funkcja nie jest monotoniczna w ℝ.`,`f(x) = (${xm(p)})² − ${q}; dla x₁ ${LT} x₂: f(x₂) − f(x₁) = (x₂ − x₁)(x₁ + x₂ − ${nw(2*p)}).`,`Dla x₁, x₂ ≤ ${N(p)} drugi czynnik jest ujemny: f maleje w (−∞, ${N(p)}⟩. Dla x₁, x₂ ≥ ${N(p)} jest dodatni: f rośnie w ⟨${N(p)}, ∞). Tych przedziałów nie da się poszerzyć.`],
 a:`Nie jest monotoniczna (f(${N(p-d)}) = f(${N(p+d)})); maleje w (−∞, ${N(p)}⟩, rośnie w ⟨${N(p)}, ∞)`,sc:mkSc([["Wskazanie dwóch argumentów o równych wartościach.",1],["Wniosek o braku monotoniczności.",1],["Różnica f(x₂) − f(x₁) w postaci iloczynu.",1],["Przedziały monotoniczności.",1]])}},3);

/* M10 parametr: funkcja liniowa */
reg("r",F,()=>{const c=ri(2,5),dec=pk([true,false]);const fm_=m=>(m*m-c*c)*1;const f=(m,x)=>(m*m-c*c)*x+3;
 const ans=dec?`m ∈ (${N(-c)}, ${c})`:`m ∈ (−∞, ${N(-c)}) ∪ (${c}, ∞)`;check(dec?(fm_(0)<0&&fm_(c+1)>0):(fm_(0)<0),"m10");
 return{q:`Dla jakich wartości parametru m funkcja f(x) = (m² − ${c*c})x + 3 jest ${dec?"malejąca":"rosnąca"} w zbiorze ℝ? Zapisz różnicę f(x₂) − f(x₁) dla x₁ ${LT} x₂.`,
 s:[`Dla x₁ ${LT} x₂: f(x₂) − f(x₁) = (m² − ${c*c})x₂ + 3 − (m² − ${c*c})x₁ − 3 = (m² − ${c*c})(x₂ − x₁).`,`Ponieważ x₂ − x₁ ${GT} 0, znak różnicy jest taki sam jak znak współczynnika m² − ${c*c}.`,`Funkcja jest ${dec?"malejąca":"rosnąca"}, gdy m² − ${c*c} ${dec?LT:GT} 0, czyli (m − ${c})(m + ${c}) ${dec?LT:GT} 0.`,dec?`Rozwiązaniem nierówności jest przedział (${N(-c)}, ${c}).`:`Rozwiązaniem nierówności jest zbiór (−∞, ${N(-c)}) ∪ (${c}, ∞).`,`Dla m = ±${c} funkcja jest stała, więc te wartości nie spełniają warunku.`],
 a:ans,sc:mkSc([["Różnica f(x₂) − f(x₁) = (m² − "+c*c+")(x₂ − x₁).",1],["Warunek m² − "+c*c+(dec?" < 0":" > 0")+".",1],["Rozwiązanie nierówności.",1]])}},3);

/* M11 parametr: kwadratowa rosnąca na przedziale */
reg("r",F,()=>{const s=ri(1,5);
 return{q:`Funkcja f(x) = x² − 2mx + 1 jest rosnąca w przedziale ⟨${s}, ∞). Wyznacz wszystkie wartości parametru m. Skorzystaj z różnicy f(x₂) − f(x₁).`,
 s:[`Dla ${s} ≤ x₁ ${LT} x₂: f(x₂) − f(x₁) = (x₂² − x₁²) − 2m(x₂ − x₁) = (x₂ − x₁)(x₁ + x₂ − 2m).`,`Czynnik x₂ − x₁ jest dodatni, więc funkcja jest rosnąca wtedy i tylko wtedy, gdy x₁ + x₂ − 2m ${GT} 0 dla wszystkich takich par.`,`Najmniejsze możliwe wartości to x₁ = ${s} oraz x₂ dowolnie bliskie ${s} (x₂ ${GT} ${s}), więc x₁ + x₂ ${GT} ${2*s}, a wartości sumy dowolnie blisko ${2*s} są osiągane.`,`Warunek x₁ + x₂ ${GT} 2m dla wszystkich par jest spełniony wtedy i tylko wtedy, gdy 2m ≤ ${2*s} (dla 2m = ${2*s} nierówność jest ostra, bo x₁ + x₂ ${GT} ${2*s}).`,`Stąd m ≤ ${s}. (Interpretacja: wierzchołek paraboli x = m leży nie na prawo od ${s}.)`],
 a:`m ≤ ${s}`,sc:mkSc([["Różnica (x₂ − x₁)(x₁ + x₂ − 2m).",1],["Warunek x₁ + x₂ − 2m > 0 dla wszystkich par.",1],["Oszacowanie x₁ + x₂ > "+2*s+".",1],["Wynik m ≤ "+s+".",1]])}},3);

/* M12 funkcja x|x| */
reg("r",F,()=>{const a=pk([1,2,3]),f=x=>a*x*Math.abs(x);check(mon(f,-4,4,1),"m12");
 const fg=mp(f,-3,3,[[-2,0],[1,0]],"Wykres funkcji f(x) = a·x|x|",{ylo:-20,yhi:20});
 return{q:`Wykaż z definicji, że funkcja f(x) = ${a===1?"":a}x|x| jest rosnąca w ℝ. Rozważ trzy przypadki położenia x₁ ${LT} x₂ względem zera.${fg}`,
 s:[`Mamy f(x) = ${a===1?"":a}x² dla x ≥ 0 oraz f(x) = −${a===1?"":a}x² dla x ${LT} 0.`,`Przypadek 1: 0 ≤ x₁ ${LT} x₂. f(x₂) − f(x₁) = ${a===1?"":a}(x₂² − x₁²) = ${a===1?"":a}(x₂ − x₁)(x₂ + x₁) ${GT} 0, bo x₂ + x₁ ${GT} 0.`,`Przypadek 2: x₁ ${LT} x₂ ≤ 0. f(x₂) − f(x₁) = ${a===1?"":a}(x₁² − x₂²) = ${a===1?"":a}(x₁ − x₂)(x₁ + x₂) ${GT} 0, bo oba czynniki są ujemne.`,`Przypadek 3: x₁ ${LT} 0 ≤ x₂. Wtedy f(x₁) ${LT} 0 ≤ f(x₂), więc f(x₁) ${LT} f(x₂).`,`We wszystkich przypadkach f(x₁) ${LT} f(x₂): funkcja jest rosnąca w ℝ. ∎`],
 a:`Rosnąca w ℝ (trzy przypadki: obie liczby ≥ 0, obie ≤ 0, różne znaki)`,sc:mkSc([["Podział na przypadki i wzór f w każdym z nich.",1],["Przypadek 1.",1],["Przypadek 2.",1],["Przypadek 3 i wniosek.",1]])}},3);

/* ===== zamknięte (R): funkcje ===== */
regC("r",F,()=>{const al=pk([1,2,-1]),p=nz(-4,4),fp=[ri(-3,3),-2*al*p,al];return{q:`Funkcja f(x) = ${PL.str(fp)} jest ${al>0?"rosnąca":"malejąca"} w przedziale`,a:`⟨${N(p)}, ∞)`,w:[`(−∞, ${N(p)}⟩`,`⟨${N(-p)}, ∞)`,`(−∞, ${N(-p)}⟩`],s:[`Wierzchołek paraboli: x = ${N(p)}.`,al>0?`Ramiona w górę, więc f rośnie na prawo od wierzchołka: w ⟨${N(p)}, ∞).`:`Ramiona w dół, więc f maleje na prawo od wierzchołka: w ⟨${N(p)}, ∞).`]}});
regC("r",F,()=>{const k=ri(2,7);return{q:`Dla funkcji f(x) = x² − ${k}x i liczb x₁ ${LT} x₂ różnica f(x₂) − f(x₁) jest równa`,a:`(x₂ − x₁)(x₂ + x₁ − ${k})`,w:[`(x₂ − x₁)(x₂ − x₁ − ${k})`,`(x₂ + x₁)(x₂ − x₁ − ${k})`,`(x₂ − x₁)(x₂ + x₁ + ${k})`],s:[`f(x₂) − f(x₁) = (x₂² − x₁²) − ${k}(x₂ − x₁).`,`Wyłączamy x₂ − x₁: (x₂ − x₁)(x₂ + x₁ − ${k}).`]}});
regC("r",F,()=>{const c=ri(2,6),dec=pk([true,false]);return{q:`Funkcja f(x) = (m − ${c})x + 1 jest ${dec?"malejąca":"rosnąca"} w ℝ wtedy i tylko wtedy, gdy`,a:dec?`m ${LT} ${c}`:`m ${GT} ${c}`,w:[dec?`m ${GT} ${c}`:`m ${LT} ${c}`,dec?`m ≤ ${c}`:`m ≥ ${c}`,`m = ${c}`],s:[`f(x₂) − f(x₁) = (m − ${c})(x₂ − x₁), a x₂ − x₁ ${GT} 0.`,`Funkcja jest ${dec?"malejąca":"rosnąca"}, gdy m − ${c} ${dec?LT:GT} 0, czyli ${dec?`m ${LT} ${c}`:`m ${GT} ${c}`}. Dla m = ${c} funkcja jest stała.`]}});
regC("r",F,()=>{const k=nz(-6,6),pos=pk([true,false]),I=pos?"(0, ∞)":"(−∞, 0)",dec=pos?k>0:k<0;return{q:`Funkcja f(x) = ${N(k)}/x w przedziale ${I} jest`,a:dec?"malejąca":"rosnąca",w:[dec?"rosnąca":"malejąca","stała","niemonotoniczna"],s:[`f(x₂) − f(x₁) = ${N(k)}(x₁ − x₂)/(x₁x₂) dla x₁ ${LT} x₂ z przedziału ${I}.`,`Iloczyn x₁x₂ jest dodatni, x₁ − x₂ ${LT} 0, a ${N(k)} ma znak ${k>0?"dodatni":"ujemny"}, więc różnica ma znak ${dec?"ujemny":"dodatni"}: funkcja jest ${dec?"malejąca":"rosnąca"}.`]}});
regC("r",F,()=>{const k=ri(1,5),n=ri(0,3);return{q:`Funkcją rosnącą w zbiorze ℝ jest funkcja`,a:pk([`f(x) = ${PL.str([0,k,0,1])}`,`f(x) = ${k+1}x³ ${n?"− "+n:"+ 1"}`]),w:[`f(x) = x² + ${k}`,`f(x) = ${lf(-k,n)}`,`f(x) = ${k}/x`,`f(x) = |x| + ${n+1}`],s:[`Funkcje x² + ${k} i |x| + ${n+1} nie są monotoniczne w ℝ (symetria względem osi OY).`,`Funkcja ${lf(-k,n)} jest malejąca, a ${k}/x nie jest określona dla x = 0.`,`Funkcja z sześcianem jest rosnąca: x₂³ − x₁³ = (x₂ − x₁)(x₁² + x₁x₂ + x₂²) ${GT} 0.`]}});
regC("r",F,()=>{const k=pk([1,2,3,4]);return{q:`Dla funkcji f(x) = x + ${k*k}/x (x ${GT} 0) najmniejsza liczba a taka, że f jest rosnąca w przedziale ⟨a, ∞), jest równa`,a:k,w:[k*k,2*k,k+1,k*k/2],s:[`f(x₂) − f(x₁) = (x₂ − x₁)(x₁x₂ − ${k*k})/(x₁x₂).`,`Różnica jest dodatnia dla x₁x₂ ${GT} ${k*k}, co dla x₁ ≥ a zachodzi, gdy a² ≥ ${k*k}, czyli a = ${k}.`]}});
regC("r",F,()=>{const s=ri(1,5);return{q:`Funkcja f(x) = x² − 2mx + 1 jest rosnąca w przedziale ⟨${s}, ∞) wtedy i tylko wtedy, gdy`,a:`m ≤ ${s}`,w:[`m ≥ ${s}`,`m ${LT} ${-s}`,`m = ${s}`],s:[`Wierzchołek paraboli ma odciętą x = m, a ramiona są skierowane w górę.`,`Funkcja rośnie w ⟨${s}, ∞), gdy ten przedział leży na prawo od wierzchołka: ${s} ≥ m.`]}});
regC("r",F,()=>{const a=ri(-3,3),c=pk([1,2,3]);return{q:`Różnica f(x₂) − f(x₁) dla funkcji f(x) = √(${xm(a)}) i ${N(a)} ≤ x₁ ${LT} x₂ jest równa`,a:`(x₂ − x₁)/(√(${xm(a,"x₂")}) + √(${xm(a,"x₁")}))`,w:[`(x₂ − x₁)/(√(${xm(a,"x₂")}) − √(${xm(a,"x₁")}))`,`√(x₂ − x₁)`,`(x₂ + x₁)/(√(${xm(a,"x₂")}) + √(${xm(a,"x₁")}))`],s:[`Mnożymy i dzielimy różnicę pierwiastków przez ich sumę.`,`(A − B)(A + B) = A² − B², więc licznik to (${xm(a,"x₂")}) − (${xm(a,"x₁")}) = x₂ − x₁.`]}});

/* ===== CIĄGI ===== */
const seqPlot=(an,n1,alt,o)=>{o=o||{};const v=[];for(let n=1;n<=n1;n++)v.push(an(n));let lo=Math.min(...v,0),hi=Math.max(...v,0);const pd=Math.max(1,(hi-lo)*0.1);lo=Math.floor(lo-pd*0.6);hi=Math.ceil(hi+pd*0.6);
 const st=(hi-lo)>40?10:(hi-lo)>20?5:(hi-lo)>10?2:1;lo=Math.floor(lo/st)*st;hi=Math.ceil(hi/st)*st;
 const P=D.plot({x0:0,x1:n1+1,y0:lo,y1:hi,tx:1,ty:st,lx:1,ly:st,w:340,h:230,xn:"n",yn:"aₙ"});P.grid().axes();v.forEach((y,i)=>P.pt(i+1,y,"",{c:K.f,r:4}));return P.out(alt)};
const lst=(an,k)=>Array.from({length:k},(_,i)=>`a${sub(i+1)} = ${N(an(i+1))}`).join(", ");
const cmp=(d)=>d>0?GT:d<0?LT:"=";
const kindOf=(an,n0,n1)=>{let up=true,dn=true,nd=true,ni=true;for(let n=n0;n<n1;n++){const sc=Math.max(Math.abs(an(n)),Math.abs(an(n+1)),1e-300),d=(an(n+1)-an(n))/sc;if(!(d>1e-9))up=false;if(!(d<-1e-9))dn=false;if(d<-1e-9)nd=false;if(d>1e-9)ni=false}return up?"rosnący":dn?"malejący":(nd?"niemalejący":ni?"nierosnący":"niemonotoniczny")};

/* ---- PODSTAWA (P) ---- */
/* CP1 liniowy wzór ogólny */
reg("p",Cq,()=>{const p=nz(-5,5),q=ri(-6,6),an=n=>p*n+q;check(kindOf(an,1,40)===(p>0?"rosnący":"malejący"),"c1");
 const fg=seqPlot(an,8,"Pierwsze wyrazy ciągu aₙ");
 return{q:`Ciąg (aₙ) jest określony wzorem aₙ = ${lf(p,q).replace(/x/g,"n")} dla n ≥ 1 (rysunek). Oblicz różnicę aₙ₊₁ − aₙ i na tej podstawie ustal, czy ciąg jest rosnący, malejący czy stały.${fg}`,
 s:[`aₙ₊₁ = ${p===1?"":p===-1?"−":N(p)}(n + 1)${q===0?"":sg(q)} = ${lf(p,p+q).replace(/x/g,"n")}.`,`aₙ₊₁ − aₙ = (${lf(p,p+q).replace(/x/g,"n")}) − (${lf(p,q).replace(/x/g,"n")}) = ${N(p)}.`,`Różnica jest stała i ${p>0?"dodatnia":"ujemna"} dla każdego n, więc ciąg jest ${p>0?"rosnący":"malejący"} (to ciąg arytmetyczny o różnicy r = ${N(p)}).`],
 a:`aₙ₊₁ − aₙ = ${N(p)}; ciąg ${p>0?"rosnący":"malejący"}`,sc:mkSc([["Zapisanie aₙ₊₁.",1],["Obliczenie różnicy aₙ₊₁ − aₙ.",1],["Wniosek o monotoniczności.",1]])}},3);

/* CP2 aₙ = n² − kn */
reg("p",Cq,()=>{const k=ri(3,10),an=n=>n*n-k*n,t=Math.floor((k-1)/2)+1;let t0=1;while(an(t0+1)-an(t0)<=0)t0++;check(t0===t,"c2");
 const fg=seqPlot(an,9,"Wyrazy ciągu aₙ = n² − kn");
 return{q:`Ciąg (aₙ) jest określony wzorem aₙ = n² − ${k}n dla n ≥ 1 (rysunek). a) Wykaż, że aₙ₊₁ − aₙ = 2n − ${k-1}. b) Od którego wyrazu ciąg jest rosnący? c) Czy ciąg jest monotoniczny?${fg}`,
 s:[`aₙ₊₁ = (n + 1)² − ${k}(n + 1) = n² + 2n + 1 − ${k}n − ${k}.`,`aₙ₊₁ − aₙ = (n² + 2n + 1 − ${k}n − ${k}) − (n² − ${k}n) = 2n + 1 − ${k} = 2n − ${k-1}.`,`Różnica jest dodatnia, gdy 2n ${GT} ${k-1}, czyli n ${GT} ${N((k-1)/2)}. Najmniejsza taka liczba naturalna to n = ${t}, więc a${sub(t+1)} ${GT} a${sub(t)}: ciąg rośnie od wyrazu a${sub(t)} (a${sub(t)} ${LT} a${sub(t+1)} ${LT} …).`,`Dla n ${LT} ${N((k-1)/2)} różnica jest ujemna: ${lst(an,t)} – te wyrazy maleją${(k-1)%2===0?` (a${sub(t-1)} = a${sub(t)}, bo różnica dla n = ${t-1} jest równa 0)`:""}. Ciąg nie jest więc monotoniczny.`],
 a:`aₙ₊₁ − aₙ = 2n − ${k-1}; rosnący od wyrazu a${sub(t)}; ciąg niemonotoniczny`,sc:mkSc([["Zapisanie aₙ₊₁.",1],["Różnica aₙ₊₁ − aₙ = 2n − "+(k-1)+".",1],["Rozwiązanie nierówności 2n − "+(k-1)+" > 0.",1],["Wniosek o braku monotoniczności.",1]])}},3);

/* CP3 geometryczny c·q^n */
reg("p",Cq,()=>{const c=nz(-3,3),q=pk([2,3,0.5,-2]),an=n=>c*Math.pow(q,n),kd=kindOf(an,1,15);
 const qs=q===0.5?"(1/2)":q<0?`(−${-q})`:String(q);
 const fg=seqPlot(an,7,"Wyrazy ciągu geometrycznego");
 return{q:`Ciąg (aₙ) ma wzór ogólny aₙ = ${N(c)}·${qs}ⁿ. Wyznacz aₙ₊₁ − aₙ i rozstrzygnij, czy ciąg jest rosnący, malejący, czy niemonotoniczny.${fg}`,
 s:[`aₙ₊₁ = ${N(c)}·${qs}ⁿ⁺¹ = ${N(c)}·${qs}ⁿ·${qs}.`,`aₙ₊₁ − aₙ = ${cf(c)}${qs}ⁿ·(${qs} − 1) = ${N(c*(q-1))}·${qs}ⁿ.`,
  q>0?`Dla q = ${N(q)} potęga ${qs}ⁿ jest dodatnia, a współczynnik ${nw(c)}·${nw(q-1)} = ${N(c*(q-1))} jest ${c*(q-1)>0?"dodatni":"ujemny"}. Zatem różnica ma stały znak: ciąg jest ${kd}.`:`Dla q = ${N(q)} potęga ${qs}ⁿ zmienia znak (dla parzystych n jest dodatnia, dla nieparzystych ujemna), więc różnica zmienia znak i ciąg jest niemonotoniczny (np. ${lst(an,4)}).`],
 a:`ciąg ${kd}`,sc:mkSc([["Zapis aₙ₊₁ przez aₙ.",1],["Różnica aₙ₊₁ − aₙ w postaci iloczynu.",1],["Znak różnicy.",1],["Wniosek.",1]])}},3);

/* CP4 aₙ = (pn+q)/n */
reg("p",Cq,()=>{let p,q;do{p=ri(-3,4);q=nz(-6,6)}while(false);const an=n=>(p*n+q)/n,kd=kindOf(an,1,30);
 return{q:`Ciąg (aₙ) jest określony wzorem aₙ = (${lf(p,q).replace(/x/g,"n")})/n. Przekształć wzór do postaci aₙ = ${p===0?"":N(p)+" + "}…, oblicz aₙ₊₁ − aₙ i ustal monotoniczność ciągu.`.replace("= …","…"),
 s:[`aₙ = (${p===0?"":N(p)+"n"}${p===0?N(q):sg(q)})/n = ${p===0?"":N(p)+(q<0?" − ":" + ")}${p===0?N(q):Math.abs(q)}/n.`.replace("= −","= −"),`aₙ₊₁ − aₙ = ${N(q)}/(n + 1) − ${fz(q,"n")} = ${N(q)}·(n − (n + 1))/(n(n + 1)) = ${N(-q)}/(n(n + 1)).`,`Mianownik n(n + 1) jest dodatni, a licznik ${N(-q)} jest ${-q>0?"dodatni":"ujemny"}, więc aₙ₊₁ − aₙ ${-q>0?GT:LT} 0 dla każdego n: ciąg jest ${kd}.`],
 a:`aₙ₊₁ − aₙ = ${N(-q)}/(n(n + 1)); ciąg ${kd}`,sc:mkSc([["Uproszczenie wzoru ogólnego.",1],["Obliczenie aₙ₊₁ − aₙ.",1],["Znak różnicy.",1],["Wniosek.",1]])}},3);

/* CP5 (−1)ⁿ·n */
reg("p",Cq,()=>{const c=pk([1,2,3]),an=n=>c*Math.pow(-1,n)*n;check(kindOf(an,1,30)==="niemonotoniczny","c5");
 const fg=seqPlot(an,8,"Wyrazy ciągu naprzemiennego");
 return{q:`Ciąg (aₙ) jest określony wzorem aₙ = ${c===1?"":c+"·"}(−1)ⁿ·n. Wypisz pięć początkowych wyrazów i uzasadnij, że ciąg nie jest monotoniczny.${fg}`,
 s:[`${lst(an,5)}.`,`a₂ − a₁ = ${N(an(2)-an(1))} ${GT} 0, ale a₃ − a₂ = ${N(an(3)-an(2))} ${LT} 0.`,`Różnica aₙ₊₁ − aₙ zmienia znak: ciąg nie jest ani rosnący, ani malejący (ani niemalejący, ani nierosnący). Ogólnie aₙ₊₁ − aₙ = ${c===1?"":c+"·"}(−1)ⁿ⁺¹(2n + 1), znak zmienia się naprzemiennie.`],
 a:`${lst(an,5)}; ciąg niemonotoniczny`,sc:mkSc([["Pięć początkowych wyrazów.",1],["Wskazanie różnic o różnych znakach.",1],["Wniosek o braku monotoniczności.",1]])}},3);

/* CP6 parametr */
reg("p",Cq,()=>{const c=ri(2,6),dec=pk([true,false]);
 return{q:`Dla jakich wartości parametru p ciąg (aₙ) o wyrazie ogólnym aₙ = (p² − ${c*c})n + 5 jest ${dec?"malejący":"rosnący"}?`,
 s:[`aₙ₊₁ − aₙ = (p² − ${c*c})(n + 1) + 5 − (p² − ${c*c})n − 5 = p² − ${c*c}.`,`Ciąg jest ${dec?"malejący":"rosnący"}, gdy p² − ${c*c} ${dec?LT:GT} 0, czyli (p − ${c})(p + ${c}) ${dec?LT:GT} 0.`,dec?`Rozwiązaniem jest przedział p ∈ (${N(-c)}, ${c}).`:`Rozwiązaniem jest zbiór p ∈ (−∞, ${N(-c)}) ∪ (${c}, ∞).`,`Dla p = ±${c} ciąg jest stały.`],
 a:dec?`p ∈ (${N(-c)}, ${c})`:`p ∈ (−∞, ${N(-c)}) ∪ (${c}, ∞)`,sc:mkSc([["Obliczenie aₙ₊₁ − aₙ = p² − "+c*c+".",1],["Warunek na znak różnicy.",1],["Rozwiązanie nierówności kwadratowej.",1]])}},3);

/* CP7 rekurencja aₙ₊₁ = aₙ + 2n − k */
reg("p",Cq,()=>{const k=ri(3,9),a1=ri(-3,5);const an=[0,a1];for(let n=1;n<12;n++)an.push(an[n]+2*n-k);const f=n=>an[n];
 const t=Math.floor(k/2)+1;let m=1;while(f(m+1)-f(m)<=0)m++;
 const fg=seqPlot(f,8,"Wyrazy ciągu zadanego rekurencyjnie");
 return{q:`Ciąg (aₙ) jest określony rekurencyjnie: a₁ = ${N(a1)}, aₙ₊₁ = aₙ + 2n − ${k} dla n ≥ 1. a) Wypisz sześć początkowych wyrazów. b) Dla jakich n jest aₙ₊₁ ${GT} aₙ? c) Od którego wyrazu ciąg jest rosnący?${fg}`,
 s:[`a₂ = a₁ + 2·1 − ${k} = ${N(f(2))}, a₃ = ${N(f(3))}, a₄ = ${N(f(4))}, a₅ = ${N(f(5))}, a₆ = ${N(f(6))}. Wyrazy: ${lst(f,6)}.`,`Z rekurencji: aₙ₊₁ − aₙ = 2n − ${k}.`,`aₙ₊₁ ${GT} aₙ ⇔ 2n − ${k} ${GT} 0 ⇔ n ${GT} ${N(k/2)}, czyli n ≥ ${m}.`,`Ciąg jest rosnący od wyrazu a${sub(m)}: a${sub(m)} ${LT} a${sub(m+1)} ${LT} a${sub(m+2)} ${LT} …`],
 a:`${lst(f,6)}; aₙ₊₁ ${GT} aₙ dla n ≥ ${m}; rosnący od a${sub(m)}`,sc:mkSc([["Obliczenie wyrazów a₂, …, a₆.",1],["Wyznaczenie aₙ₊₁ − aₙ.",1],["Rozwiązanie nierówności 2n − "+k+" > 0.",1],["Wniosek o monotoniczności od wyrazu a"+sub(m)+".",1]])}},3);

/* CP8 aₙ₊₁ = q·aₙ */
reg("p",Cq,()=>{const q=pk([2,3,0.5,-2,1.5]),a1=nz(-4,4),f=n=>a1*Math.pow(q,n-1),kd=kindOf(f,1,25),qs=N(q);
 const fg=seqPlot(f,7,"Wyrazy ciągu zadanego rekurencyjnie");
 return{q:`Ciąg (aₙ) jest określony rekurencyjnie: a₁ = ${N(a1)}, aₙ₊₁ = ${qs}·aₙ. Wyznacz aₙ₊₁ − aₙ w zależności od aₙ i rozstrzygnij, czy ciąg jest monotoniczny.${fg}`,
 s:[`aₙ₊₁ − aₙ = ${qs}aₙ − aₙ = ${N(q-1)}·aₙ.`,`Wyrazy: ${lst(f,5)}; wzór ogólny aₙ = ${N(a1)}·${q<0?`(${qs})`:qs}ⁿ⁻¹.`,
  q>0?`aₙ ma stały znak (taki jak a₁ = ${N(a1)}), a czynnik ${N(q-1)} jest ${q>1?"dodatni":"ujemny"}, więc różnica ma stały znak: ciąg jest ${kd}.`:`aₙ zmienia znak przy każdym kroku (q ${LT} 0), więc aₙ₊₁ − aₙ też zmienia znak: ciąg jest niemonotoniczny.`],
 a:`aₙ₊₁ − aₙ = ${N(q-1)}aₙ; ciąg ${kd}`,sc:mkSc([["Różnica aₙ₊₁ − aₙ = "+N(q-1)+"aₙ.",1],["Znak wyrazów ciągu.",1],["Wniosek.",1]])}},3);

/* CP9 największy wyraz: aₙ = −n² + kn */
reg("p",Cq,()=>{const k=ri(5,12),an=n=>-n*n+k*n;let mx=1;for(let n=1;n<30;n++)if(an(n)>an(mx))mx=n;const tie=(k%2===1);
 const fg=seqPlot(an,Math.min(k+1,11),"Wyrazy ciągu aₙ = −n² + kn");
 return{q:`Ciąg (aₙ) jest określony wzorem aₙ = −n² + ${k}n. Wyznacz aₙ₊₁ − aₙ, ustal, dla jakich n ciąg rośnie, a dla jakich maleje, i podaj największy wyraz ciągu.${fg}`,
 s:[`aₙ₊₁ − aₙ = −(n + 1)² + ${k}(n + 1) + n² − ${k}n = −2n − 1 + ${k} = ${k-1} − 2n.`,`aₙ₊₁ ${GT} aₙ ⇔ ${k-1} − 2n ${GT} 0 ⇔ n ${LT} ${N((k-1)/2)}, a aₙ₊₁ ${LT} aₙ ⇔ n ${GT} ${N((k-1)/2)}.`,tie?`Różnica jest dodatnia dla n ${LT} ${(k-1)/2} (ciąg rośnie do wyrazu a${sub((k-1)/2)}), równa 0 dla n = ${(k-1)/2} (stąd a${sub((k-1)/2)} = a${sub((k+1)/2)}) i ujemna dla n ${GT} ${(k-1)/2} (ciąg maleje od wyrazu a${sub((k+1)/2)}).`:`Różnica jest dodatnia dla n ≤ ${Math.floor((k-1)/2)}, czyli ciąg rośnie do wyrazu a${sub(Math.floor((k-1)/2)+1)}, a od niego maleje.`,`Największy wyraz ciągu jest równy ${N(an(mx))}${tie?` (a${sub(mx)} = a${sub(mx+1)})`:` (to wyraz a${sub(mx)})`}.`],
 a:`największy wyraz: ${N(an(mx))}, ${tie?"a"+sub(mx)+" = a"+sub(mx+1):"a"+sub(mx)}`,sc:mkSc([["Różnica aₙ₊₁ − aₙ = "+(k-1)+" − 2n.",1],["Przedziały wzrostu i spadku.",1],["Wskazanie największego wyrazu.",1],["Obliczenie jego wartości.",1]])}},3);

/* CP10 kontekst: kapitał i wartość */
reg("p",Cq,()=>{const up=pk([true,false]),c=pk([1000,2000,5000]),q=up?pk([1.05,1.04,1.1]):pk([0.9,0.8,0.95]),an=n=>c*Math.pow(q,n);
 const lbl_=up?`Kapitał na lokacie z oprocentowaniem ${N(Math.round((q-1)*100))}% rocznie, wartość po n latach, wynosi aₙ = ${c}·${N(q)}ⁿ zł.`:`Wartość samochodu spada każdego roku o ${N(Math.round((1-q)*100))}%; po n latach wynosi aₙ = ${c*10}·${N(q)}ⁿ zł.`;
 const cc=up?c:c*10,an2=n=>cc*Math.pow(q,n);
 return{q:`${lbl_} a) Oblicz aₙ₊₁ − aₙ i aₙ₊₁/aₙ. b) Uzasadnij, że ciąg (aₙ) jest ${up?"rosnący":"malejący"}. c) Oblicz a₂ − a₁.`,
 s:[`aₙ₊₁ = ${cc}·${N(q)}ⁿ⁺¹ = ${N(q)}·aₙ, więc aₙ₊₁/aₙ = ${N(q)}.`,`aₙ₊₁ − aₙ = ${N(q)}aₙ − aₙ = ${N(Math.round((q-1)*1e6)/1e6)}·aₙ = ${N(Math.round((q-1)*1e6)/1e6)}·${cc}·${N(q)}ⁿ.`,`Wszystkie wyrazy są dodatnie, a współczynnik ${N(Math.round((q-1)*1e6)/1e6)} jest ${up?"dodatni":"ujemny"}, więc aₙ₊₁ − aₙ ${up?GT:LT} 0: ciąg jest ${up?"rosnący":"malejący"}.`,`a₁ = ${N(an2(1))}, a₂ = ${N(Math.round(an2(2)*100)/100)}, więc a₂ − a₁ = ${N(Math.round((an2(2)-an2(1))*100)/100)} zł.`],
 a:`aₙ₊₁/aₙ = ${N(q)}; ciąg ${up?"rosnący":"malejący"}; a₂ − a₁ = ${N(Math.round((an2(2)-an2(1))*100)/100)} zł`,sc:mkSc([["Iloraz aₙ₊₁/aₙ.",1],["Różnica aₙ₊₁ − aₙ.",1],["Wniosek o monotoniczności.",1],["Wartość a₂ − a₁.",1]])}},3);

/* CP11 |n − c| */
reg("p",Cq,()=>{const c=ri(3,7),an=n=>Math.abs(n-c);
 const fg=seqPlot(an,c+4,"Wyrazy ciągu aₙ = |n − c|");
 return{q:`Ciąg (aₙ) jest określony wzorem aₙ = |n − ${c}|. Wypisz ${c+2} początkowych wyrazów i ustal, od którego wyrazu ciąg jest rosnący. Czy ciąg jest monotoniczny?${fg}`,
 s:[`${lst(an,c+2)}.`,`Dla n ${LT} ${c}: aₙ₊₁ − aₙ = (${c} − n − 1) − (${c} − n) = −1; dla n ≥ ${c}: aₙ₊₁ − aₙ = (n + 1 − ${c}) − (n − ${c}) = 1.`,`Zatem ciąg maleje do wyrazu a${sub(c)} = 0, a od wyrazu a${sub(c)} rośnie. Ponieważ różnica ma obydwa znaki, ciąg nie jest monotoniczny.`],
 a:`rosnący od wyrazu a${sub(c)}; ciąg niemonotoniczny`,sc:mkSc([["Początkowe wyrazy.",1],["Różnice dla n < "+c+" i n ≥ "+c+".",1],["Wniosek.",1]])}},3);

/* CP12 aₙ = (pn+q)/(n) wariant: ciąg z ułamkiem 1/(n+k) */
reg("p",Cq,()=>{const k=ri(1,4),c=nz(-5,5),an=n=>c/(n+k),kd=kindOf(an,1,30);
 return{q:`Ciąg (aₙ) jest określony wzorem aₙ = ${N(c)}/(n + ${k}). Oblicz aₙ₊₁ − aₙ i rozstrzygnij, czy ciąg jest rosnący, czy malejący.`,
 s:[`aₙ₊₁ − aₙ = ${N(c)}/(n + ${k+1}) − ${fz(c,"(n + "+k+")")}.`,`Wspólny mianownik: ${N(c)}·((n + ${k}) − (n + ${k+1}))/((n + ${k+1})(n + ${k})) = ${N(-c)}/((n + ${k})(n + ${k+1})).`,`Mianownik jest dodatni, a licznik ${N(-c)} jest ${-c>0?"dodatni":"ujemny"}, więc różnica ma stały znak: ciąg jest ${kd}.`],
 a:`aₙ₊₁ − aₙ = ${N(-c)}/((n + ${k})(n + ${k+1})); ciąg ${kd}`,sc:mkSc([["Zapisanie różnicy.",1],["Sprowadzenie do wspólnego mianownika.",1],["Wniosek o monotoniczności.",1]])}},3);

/* ---- ROZSZERZENIE: ciągi (R) ---- */
/* CR1 (pn+q)/(n+r) */
reg("r",Cq,()=>{let p,q,r;do{p=ri(1,5);q=ri(-5,5);r=ri(1,4)}while(p*r===q);const an=n=>(p*n+q)/(n+r),d=p*r-q,kd=kindOf(an,1,40);
 return{q:`Ciąg (aₙ) jest określony wzorem aₙ = (${lf(p,q).replace(/x/g,"n")})/(n + ${r}). Wykaż, że ciąg jest ${d>0?"rosnący":"malejący"}.`,
 s:[`aₙ = (${lf(p,q).replace(/x/g,"n")})/(n + ${r}) = ${N(p)} + ${N(q-p*r)}/(n + ${r}) (dzielenie z resztą).`.replace("+ −","− "),`aₙ₊₁ − aₙ = ${N(q-p*r)}/(n + ${r+1}) − ${fz(q-p*r,"(n + "+r+")")} = ${N(q-p*r)}·((n + ${r}) − (n + ${r+1}))/((n + ${r})(n + ${r+1})) = ${N(p*r-q)}/((n + ${r})(n + ${r+1})).`,`Mianownik jest dodatni dla n ≥ 1, a licznik ${N(d)} jest ${d>0?"dodatni":"ujemny"}. Zatem aₙ₊₁ − aₙ ${d>0?GT:LT} 0 dla każdego n i ciąg jest ${kd}. ∎`],
 a:`aₙ₊₁ − aₙ = ${N(d)}/((n + ${r})(n + ${r+1})); ciąg ${kd}`,sc:mkSc([["Wydzielenie części całkowitej lub zapis aₙ₊₁.",1],["Wspólny mianownik i uproszczenie.",1],["Znak różnicy.",1],["Wniosek.",1]])}},3);

/* CR2 n/(n²+k) */
reg("r",Cq,()=>{const k=ri(5,30),an=n=>n/(n*n+k);let t=1;while((t+1)*(t+2)<k)t++;/* rośnie dopóki n(n+1)<k */
 let up=0;while((up+1)*(up+2)<k)up++;up=up+1;/* największe n z n(n+1)<k to up-?*/
 let nmax=1;for(let n=1;n<80;n++)if(an(n)>an(nmax))nmax=n;
 const fg=seqPlot(an,Math.min(nmax+5,12),"Wyrazy ciągu aₙ = n/(n² + k)");
 return{q:`Ciąg (aₙ) jest określony wzorem aₙ = n/(n² + ${k}). a) Wykaż, że aₙ₊₁ − aₙ = (${k} − n² − n)/((n² + ${k})((n + 1)² + ${k})). b) Dla jakich n jest aₙ₊₁ ${GT} aₙ? c) Który wyraz ciągu jest największy?${fg}`,
 s:[`aₙ₊₁ − aₙ = (n + 1)/((n + 1)² + ${k}) − n/(n² + ${k}) = [(n + 1)(n² + ${k}) − n((n + 1)² + ${k})]/[(n² + ${k})((n + 1)² + ${k})].`,`Licznik: n³ + n² + ${k}n + ${k} − n³ − 2n² − n − ${k}n = −n² − n + ${k} = ${k} − n(n + 1). To dowodzi wzoru z punktu a).`,`Mianownik jest dodatni, więc aₙ₊₁ ${GT} aₙ ⇔ n(n + 1) ${LT} ${k}.`,`Sprawdzamy kolejne n: ${[1,2,3,4,5,6,7].filter(n=>n<=nmax+1).map(n=>`n(n + 1) = ${n*(n+1)}`).join(", ")}. Ciąg rośnie do momentu, gdy n(n + 1) przestaje być mniejsze od ${k}, a potem maleje.`,`Największy wyraz: a${sub(nmax)} = ${nmax}/${nmax*nmax+k}${(()=>{const g=gcd(nmax,nmax*nmax+k);return g>1?" = "+fr(nmax,nmax*nmax+k):""})()}.`],
 a:`aₙ₊₁ ${GT} aₙ ⇔ n(n + 1) ${LT} ${k}; największy wyraz a${sub(nmax)}`,sc:mkSc([["Różnica aₙ₊₁ − aₙ w postaci ułamka.",1],["Uproszczenie licznika do "+k+" − n² − n.",1],["Rozwiązanie nierówności n(n + 1) < "+k+".",1],["Wskazanie największego wyrazu.",1]])}},3);

/* CR3 n/qⁿ */
reg("r",Cq,()=>{const q=pk([2,3,4]),an=n=>n/Math.pow(q,n),kd=kindOf(an,1,30);
 return{q:`Ciąg (aₙ) jest określony wzorem aₙ = n/${q}ⁿ. Oblicz aₙ₊₁ − aₙ i zbadaj monotoniczność ciągu.`,
 s:[`aₙ₊₁ − aₙ = (n + 1)/${q}ⁿ⁺¹ − n/${q}ⁿ = ((n + 1) − ${q}n)/${q}ⁿ⁺¹ = (${1}${-(q-1)<0?" − ":" + "}${q-1}n)/${q}ⁿ⁺¹.`,`Mianownik jest dodatni. Licznik 1 − ${q-1}n ${q===2?"jest równy 0 dla n = 1 oraz ujemny dla n ≥ 2":"jest ujemny dla każdego n ≥ 1 (bo "+(q-1)+"n ≥ "+(q-1)+" > 1)"}.`,q===2?`Zatem a₂ = a₁ (oba równe 1/2), a dla n ≥ 2 mamy aₙ₊₁ ${LT} aₙ. Ciąg jest nierosnący: a₁ = a₂ ${GT} a₃ ${GT} a₄ ${GT} …`:`Zatem aₙ₊₁ ${LT} aₙ dla każdego n: ciąg jest malejący.`],
 a:`ciąg ${kd}`,sc:mkSc([["Różnica aₙ₊₁ − aₙ.",1],["Doprowadzenie do jednego ułamka.",1],["Znak licznika.",1],["Wniosek.",1]])}},3);

/* CR4 √(n+a) − √n */
reg("r",Cq,()=>{const a=ri(1,4),an=n=>Math.sqrt(n+a)-Math.sqrt(n);check(kindOf(an,1,30)==="malejący","cr4");
 return{q:`Wykaż, że ciąg (aₙ) o wyrazie ogólnym aₙ = √(n + ${a}) − √n jest malejący. Wskazówka: przekształć aₙ, mnożąc i dzieląc przez √(n + ${a}) + √n.`,
 s:[`aₙ = (√(n + ${a}) − √n)(√(n + ${a}) + √n)/(√(n + ${a}) + √n) = ${a}/(√(n + ${a}) + √n).`,`Dla n ${LT} m: √(n + ${a}) + √n ${LT} √(m + ${a}) + √m, bo pierwiastek jest funkcją rosnącą. Mianownik rośnie wraz z n.`,`Ułamek o stałym dodatnim liczniku ${a} i rosnącym dodatnim mianowniku maleje: aₙ₊₁ ${LT} aₙ. Dokładniej aₙ₊₁ − aₙ = ${a}/(√(n + ${a+1}) + √(n + 1)) − ${a}/(√(n + ${a}) + √n) ${LT} 0.`,`Zatem ciąg (aₙ) jest malejący. ∎`],
 a:`aₙ = ${a}/(√(n + ${a}) + √n); ciąg malejący`,sc:mkSc([["Usunięcie niewymierności z licznika.",1],["Ocena mianownika (rośnie z n).",1],["Znak różnicy aₙ₊₁ − aₙ.",1],["Wniosek.",1]])}},3);

/* CR5 qⁿ/n! */
reg("r",Cq,()=>{const q=pk([2,3,4,5]),fa=n=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r},an=n=>Math.pow(q,n)/fa(n);
 const fg=seqPlot(an,q+4,"Wyrazy ciągu qⁿ/n!");
 return{q:`Ciąg (aₙ) jest określony wzorem aₙ = ${q}ⁿ/n! (wszystkie wyrazy są dodatnie). Oblicz iloraz aₙ₊₁/aₙ i ustal, dla jakich n ciąg rośnie, a dla jakich maleje. Który wyraz jest największy?${fg}`,
 s:[`aₙ₊₁/aₙ = (${q}ⁿ⁺¹/(n + 1)!)·(n!/${q}ⁿ) = ${q}/(n + 1).`,`Ponieważ aₙ ${GT} 0, jest aₙ₊₁ ${GT} aₙ ⇔ aₙ₊₁/aₙ ${GT} 1 ⇔ ${q} ${GT} n + 1 ⇔ n ${LT} ${q-1}.`,`Dla n = ${q-1} iloraz równa się 1, więc a${sub(q)} = a${sub(q-1)}. Dla n ${GT} ${q-1} iloraz jest mniejszy od 1: ciąg maleje.`,`Ciąg rośnie do wyrazu a${sub(q-1)}, a${sub(q-1)} = a${sub(q)} = ${N(Math.round(an(q)*1e4)/1e4)} jest największy, a potem ciąg maleje.`],
 a:`aₙ₊₁/aₙ = ${q}/(n + 1); największe: a${sub(q-1)} = a${sub(q)} = ${N(Math.round(an(q)*1e4)/1e4)}`,sc:mkSc([["Iloraz aₙ₊₁/aₙ = "+q+"/(n + 1).",1],["Rozwiązanie nierówności aₙ₊₁/aₙ > 1.",1],["Przypadek równości.",1],["Wskazanie największego wyrazu.",1]])}},3);

/* CR6 parametr λ: n² + λn */
reg("r",Cq,()=>{const c=pk([2,3,4]);
 return{q:`Wyznacz wszystkie wartości parametru λ, dla których ciąg (aₙ) o wyrazie ogólnym aₙ = n² + λn (n ≥ 1) jest rosnący. Uwaga: n przyjmuje tylko wartości naturalne.`.replace("λ",`λ`),
 s:[`aₙ₊₁ − aₙ = (n + 1)² + λ(n + 1) − n² − λn = 2n + 1 + λ.`,`Ciąg jest rosnący, gdy 2n + 1 + λ ${GT} 0 dla każdej liczby naturalnej n ≥ 1, czyli λ ${GT} −2n − 1 dla wszystkich n.`,`Prawa strona −2n − 1 jest najwyższa dla n = 1 i wynosi −3. Wystarczy więc λ ${GT} −3 (dla n ≥ 2 nierówność wtedy tym bardziej zachodzi).`,`Dla λ = −3: a₂ − a₁ = 0 (ciąg nie jest rosnący), więc λ = −3 odpada. Odpowiedź: λ ${GT} −3. (Przykład: λ = −2,5 daje ciąg rosnący, choć funkcja x² − 2,5x nie jest rosnąca w ℝ.)`],
 a:`λ ${GT} −3`,sc:mkSc([["Różnica aₙ₊₁ − aₙ = 2n + 1 + λ.",1],["Warunek λ > −2n − 1 dla wszystkich n.",1],["Wskazanie najostrzejszego warunku (n = 1).",1],["Odpowiedź λ > −3 z uzasadnieniem końca przedziału.",1]])}},3);

/* CR7 a₁=k, aₙ₊₁ = aₙ/2 + 3: wzór jawny */
reg("r",Cq,()=>{const L=pk([2,3,4,6]),a1=pk([2*L+4,2*L-3,2*L+8,2*L-5]),M=2*L,f=n=>M+(a1-M)/Math.pow(2,n-1),kd=kindOf(f,1,30);
 const rec=[a1];for(let n=1;n<10;n++)rec.push(rec[n-1]/2+L);check(rec.every((v,i)=>Math.abs(v-f(i+1))<1e-9),"cr7");
 const fg=seqPlot(f,8,"Wyrazy ciągu zadanego rekurencyjnie");
 return{q:`Ciąg (aₙ) jest określony rekurencyjnie: a₁ = ${N(a1)}, aₙ₊₁ = aₙ/2 + ${L} dla n ≥ 1. a) Wykaż, że ciąg bₙ = aₙ − ${M} jest geometryczny i podaj jego iloraz. b) Wyznacz wzór ogólny ciągu (aₙ). c) Zbadaj monotoniczność ciągu (aₙ).${fg}`,
 s:[`bₙ₊₁ = aₙ₊₁ − ${M} = aₙ/2 + ${L} − ${M} = aₙ/2 − ${L} = (aₙ − ${M})/2 = bₙ/2.`,`Zatem bₙ₊₁ = ½bₙ: ciąg (bₙ) jest geometryczny o ilorazie ½ i pierwszym wyrazie b₁ = ${N(a1)} − ${M} = ${N(a1-M)}.`,`bₙ = ${N(a1-M)}·(½)ⁿ⁻¹, więc aₙ = ${M} + ${N(a1-M)}·(½)ⁿ⁻¹.`.replace("+ −","− "),`aₙ₊₁ − aₙ = ${N(a1-M)}·((½)ⁿ − (½)ⁿ⁻¹) = ${N(a1-M)}·(½)ⁿ⁻¹·(½ − 1) = ${N(-(a1-M)/2)}·(½)ⁿ⁻¹.`,`Znak różnicy jest taki sam jak znak liczby ${N(-(a1-M)/2)}, czyli ${a1<M?"dodatni":"ujemny"} (potęga (½)ⁿ⁻¹ jest dodatnia). Ciąg jest ${kd}.`],
 a:`bₙ geometryczny (q = ½); aₙ = ${M} + ${N(a1-M)}·(½)ⁿ⁻¹; ciąg ${kd}`.replace("+ −","− "),sc:mkSc([["Wykazanie bₙ₊₁ = ½bₙ.",1],["Wzór ogólny bₙ i aₙ.",1],["Różnica aₙ₊₁ − aₙ.",1],["Wniosek o monotoniczności.",1]])}},3);

/* CR8 sumy częściowe Sₙ = n² − kn */
reg("r",Cq,()=>{const k=ri(5,14),S=n=>n*n-k*n,an=n=>S(n)-S(n-1);let mn=1;for(let n=1;n<40;n++)if(S(n)<S(mn))mn=n;
 const fg=seqPlot(S,Math.min(mn+5,12),"Ciąg sum częściowych Sₙ");
 return{q:`Suma n początkowych wyrazów ciągu (aₙ) wyraża się wzorem Sₙ = n² − ${k}n. a) Wyznacz wzór na aₙ. b) Wykaż, że Sₙ₊₁ − Sₙ = aₙ₊₁. c) Dla jakich n ciąg (Sₙ) maleje i dla którego n suma jest najmniejsza?${fg}`,
 s:[`a₁ = S₁ = ${N(S(1))}, a dla n ≥ 2: aₙ = Sₙ − Sₙ₋₁ = n² − ${k}n − (n − 1)² + ${k}(n − 1) = 2n − 1 − ${k} = 2n − ${k+1}.`,`Dla n = 1: 2·1 − ${k+1} = ${N(1-k)} = S₁, więc wzór aₙ = 2n − ${k+1} obowiązuje dla wszystkich n ≥ 1.`,`Sₙ₊₁ − Sₙ = aₙ₊₁ = 2(n + 1) − ${k+1} = 2n − ${k-1}.`,`Ciąg (Sₙ) maleje, gdy 2n − ${k-1} ${LT} 0, czyli n ${LT} ${N((k-1)/2)}; rośnie dla n ${GT} ${N((k-1)/2)}.`,`Najmniejsza suma: S${sub(mn)} = ${N(S(mn))}${(k%2===1)?` (też S${sub(mn+1)}? sprawdź: S${sub(mn+1)} = ${N(S(mn+1))})`:""}.`.replace(/ \(też[^)]*\)\)?/,"")],
 a:`aₙ = 2n − ${k+1}; Sₙ₊₁ − Sₙ = 2n − ${k-1}; najmniejsza suma S${sub(mn)} = ${N(S(mn))}`,sc:mkSc([["Wzór aₙ = Sₙ − Sₙ₋₁ (i sprawdzenie dla n = 1).",1],["Sₙ₊₁ − Sₙ = aₙ₊₁.",1],["Przedziały monotoniczności (Sₙ).",1],["Najmniejsza wartość sumy.",1]])}},3);

/* CR9 n + c/n */
reg("r",Cq,()=>{const c=pk([2,6,12,20,30]),an=n=>n+c/n;let mn=1;for(let n=1;n<40;n++)if(an(n)<an(mn))mn=n;
 const fg=seqPlot(an,Math.min(mn+5,12),"Wyrazy ciągu aₙ = n + c/n");
 return{q:`Ciąg (aₙ) jest określony wzorem aₙ = n + ${c}/n. Wykaż, że aₙ₊₁ − aₙ = (n² + n − ${c})/(n(n + 1)), a następnie ustal, od którego wyrazu ciąg jest rosnący i który wyraz jest najmniejszy.${fg}`,
 s:[`aₙ₊₁ − aₙ = (n + 1) + ${c}/(n + 1) − n − ${c}/n = 1 + ${c}(n − (n + 1))/(n(n + 1)) = 1 − ${c}/(n(n + 1)).`,`1 − ${c}/(n(n + 1)) = (n(n + 1) − ${c})/(n(n + 1)) = (n² + n − ${c})/(n(n + 1)). ∎`,`Mianownik jest dodatni, więc znak różnicy to znak n(n + 1) − ${c}. Tabela: ${[1,2,3,4,5,6].map(n=>`n = ${n}: ${n*(n+1)-c}`).join("; ")}.`,`Różnica jest dodatnia dla n(n + 1) ${GT} ${c}. Ciąg maleje (lub jest stały) do wyrazu a${sub(mn)}, a dalej rośnie. Najmniejszy wyraz: a${sub(mn)} = ${N(Math.round(an(mn)*1e4)/1e4)}.`],
 a:`aₙ₊₁ − aₙ = (n² + n − ${c})/(n(n + 1)); najmniejszy wyraz a${sub(mn)} = ${N(Math.round(an(mn)*1e4)/1e4)}`,sc:mkSc([["Wzór na różnicę aₙ₊₁ − aₙ.",1],["Doprowadzenie do postaci (n² + n − "+c+")/(n(n + 1)).",1],["Znak różnicy dla kolejnych n.",1],["Najmniejszy wyraz.",1]])}},3);

/* CR10 (−1)ⁿ/n */
reg("r",Cq,()=>{const c=pk([1,2,3]),an=n=>c*Math.pow(-1,n)/n;check(kindOf(an,1,30)==="niemonotoniczny","cr10");
 const fg=seqPlot(an,10,"Wyrazy ciągu (−1)ⁿ/n");
 return{q:`Ciąg (aₙ) jest określony wzorem aₙ = ${c===1?"":c+"·"}(−1)ⁿ/n. Wypisz pięć początkowych wyrazów, wykaż, że ciąg nie jest monotoniczny, a następnie wykaż, że |aₙ| jest ciągiem malejącym.${fg}`,
 s:[`${lst(an,5)}.`,`a₁ ${LT} a₂ (bo ${N(an(1))} ${LT} ${N(an(2))}), ale a₂ ${GT} a₃ (bo ${N(an(2))} ${GT} ${N(an(3))}). Różnice mają różne znaki, więc ciąg nie jest monotoniczny.`,`|aₙ| = ${N(c)}/n. Wtedy |aₙ₊₁| − |aₙ| = ${N(c)}/(n + 1) − ${N(c)}/n = −${N(c)}/(n(n + 1)) ${LT} 0.`,`Zatem ciąg |aₙ| jest malejący, choć sam ciąg (aₙ) jest niemonotoniczny. ∎`],
 a:`${lst(an,5)}; (aₙ) niemonotoniczny; |aₙ| malejący`,sc:mkSc([["Pięć wyrazów.",1],["Dwie różnice o przeciwnych znakach.",1],["Różnica |aₙ₊₁| − |aₙ|.",1],["Wnioski.",1]])}},3);

/* CR11 rosnący i ograniczony */
reg("r",Cq,()=>{let p,q,r;do{p=ri(2,5);q=ri(-4,4);r=ri(1,4)}while(p*r-q<=0);const an=n=>(p*n+q)/(n+r),d=p*r-q;check(kindOf(an,1,60)==="rosnący"&&an(1)<p,"cr11");
 return{q:`Ciąg (aₙ) jest określony wzorem aₙ = (${lf(p,q).replace(/x/g,"n")})/(n + ${r}). Wykaż, że ciąg jest rosnący i ograniczony z góry przez liczbę ${p}.`,
 s:[`aₙ = ${N(p)} − ${N(d)}/(n + ${r}), bo ${N(p)}(n + ${r}) − ${N(d)} = ${lf(p,p*r-d).replace(/x/g,"n")} = ${lf(p,q).replace(/x/g,"n")}.`,`aₙ₊₁ − aₙ = ${N(d)}/(n + ${r}) − ${N(d)}/(n + ${r+1}) = ${N(d)}/((n + ${r})(n + ${r+1})) ${GT} 0, więc ciąg jest rosnący.`,`Ponieważ ${N(d)}/(n + ${r}) ${GT} 0, jest aₙ = ${N(p)} − ${N(d)}/(n + ${r}) ${LT} ${N(p)} dla każdego n. Ciąg jest ograniczony z góry przez ${N(p)}.`,`Dolne ograniczenie: ciąg rosnący jest ograniczony z dołu przez a₁ = ${fr(p+q,1+r)}.`],
 a:`aₙ = ${N(p)} − ${N(d)}/(n + ${r}); rosnący; aₙ ${LT} ${N(p)}`,sc:mkSc([["Wydzielenie części całkowitej.",1],["Dowód aₙ₊₁ > aₙ.",1],["Dowód aₙ < "+p+".",1],["Wniosek o ograniczoności.",1]])}},3);

/* CR12 parametr x: (x²−px)·2ⁿ */
reg("r",Cq,()=>{const p=ri(2,6),q=pk([2,3]);
 return{q:`Dla jakich liczb rzeczywistych x ciąg (aₙ) o wyrazie ogólnym aₙ = (x² − ${p}x)·${q}ⁿ jest rosnący? Dla jakich x jest malejący?`,
 s:[`aₙ₊₁ − aₙ = (x² − ${p}x)·${q}ⁿ⁺¹ − (x² − ${p}x)·${q}ⁿ = (x² − ${p}x)·${q}ⁿ·(${q} − 1) = ${q-1}·${q}ⁿ·(x² − ${p}x).`,`Czynnik ${q-1}·${q}ⁿ jest dodatni, więc znak różnicy zależy od x² − ${p}x = x(x − ${p}).`,`Rosnący: x(x − ${p}) ${GT} 0 ⇔ x ∈ (−∞, 0) ∪ (${p}, ∞).`,`Malejący: x(x − ${p}) ${LT} 0 ⇔ x ∈ (0, ${p}).`,`Dla x = 0 i x = ${p} wszystkie wyrazy są równe 0 (ciąg stały).`],
 a:`rosnący: x ∈ (−∞, 0) ∪ (${p}, ∞); malejący: x ∈ (0, ${p})`,sc:mkSc([["Różnica aₙ₊₁ − aₙ.",1],["Warunek x(x − "+p+") > 0.",1],["Przedziały dla ciągu rosnącego.",1],["Przedział dla ciągu malejącego.",1]])}},3);

/* ===== zamknięte: ciągi ===== */
const kd3=(kd)=>["rosnący","malejący","niemonotoniczny","stały"].filter(x=>x!==kd);
regC("p",Cq,()=>{const p=nz(-5,5),q=ri(-6,6);return{q:`Ciąg (aₙ) jest określony wzorem aₙ = ${lf(p,q).replace(/x/g,"n")}. Ciąg ten jest`,a:p>0?"rosnący":"malejący",w:kd3(p>0?"rosnący":"malejący"),s:[`aₙ₊₁ − aₙ = ${N(p)}.`,`Różnica jest ${p>0?"dodatnia":"ujemna"}, więc ciąg jest ${p>0?"rosnący":"malejący"}.`]}});
regC("p",Cq,()=>{const k=ri(2,9);return{q:`Dla ciągu aₙ = n² − ${k}n różnica aₙ₊₁ − aₙ jest równa`,a:`2n − ${k-1}`,w:[`2n + ${k-1}`,`2n − ${k}`,`2n + 1`,`n² − ${k-1}`],s:[`aₙ₊₁ = (n + 1)² − ${k}(n + 1) = n² + 2n + 1 − ${k}n − ${k}.`,`aₙ₊₁ − aₙ = 2n + 1 − ${k} = 2n − ${k-1}.`]}});
regC("p",Cq,()=>{const c=nz(-3,3),q=pk([2,3,0.5]),an=n=>c*Math.pow(q,n),kd=kindOf(an,1,20);return{q:`Ciąg o wyrazie ogólnym aₙ = ${N(c)}·${q===0.5?"(1/2)":q}ⁿ jest`,a:kd,w:kd3(kd).slice(0,3),s:[`aₙ₊₁ − aₙ = ${N(c)}·${q===0.5?"(1/2)":q}ⁿ·(${N(q)} − 1) = ${N(c*(q-1))}·${q===0.5?"(1/2)":q}ⁿ.`,`Potęga jest dodatnia, więc znak różnicy to znak liczby ${N(c*(q-1))}: ciąg jest ${kd}.`]}});
regC("p",Cq,()=>{const c=ri(2,6),dec=pk([true,false]);return{q:`Ciąg o wyrazie ogólnym aₙ = (p − ${c})n + 7 jest ${dec?"malejący":"rosnący"} wtedy i tylko wtedy, gdy`,a:dec?`p ${LT} ${c}`:`p ${GT} ${c}`,w:[dec?`p ${GT} ${c}`:`p ${LT} ${c}`,`p = ${c}`,dec?`p ${LT} ${-c}`:`p ${GT} ${-c}`],s:[`aₙ₊₁ − aₙ = p − ${c}.`,`Ciąg jest ${dec?"malejący":"rosnący"}, gdy p − ${c} ${dec?LT:GT} 0, czyli ${dec?`p ${LT} ${c}`:`p ${GT} ${c}`}.`]}});
regC("p",Cq,()=>{const k=pk([5,7,9]),t=(k-1)/2+1;return{q:`Ciąg aₙ = n² − ${k}n jest rosnący od wyrazu`,a:`a${sub(t)}`,w:[`a${sub(t+1)}`,`a${sub(t-1)}`,`a${sub(k)}`],s:[`aₙ₊₁ − aₙ = 2n − ${k-1}.`,`2n − ${k-1} ${GT} 0 dla n ${GT} ${(k-1)/2}, czyli od n = ${t}: a${sub(t)} ${LT} a${sub(t+1)} ${LT} …`]}});
regC("p",Cq,()=>{const a1=ri(1,6),k=pk([2,3,4]);const f=n=>a1+(n-1)*k;return{q:`Ciąg (aₙ) zadano rekurencyjnie: a₁ = ${a1}, aₙ₊₁ = aₙ + ${k}. Ciąg ten jest`,a:"rosnący",w:["malejący","stały","niemonotoniczny"],s:[`aₙ₊₁ − aₙ = ${k} ${GT} 0.`,`Różnica jest dodatnia, więc ciąg jest rosnący (arytmetyczny o r = ${k}).`]}});
regC("p",Cq,()=>{const c=nz(-4,4);const an=n=>c/(n+1),kd=kindOf(an,1,30);return{q:`Ciąg aₙ = ${N(c)}/(n + 1) jest`,a:kd,w:kd3(kd),s:[`aₙ₊₁ − aₙ = ${N(c)}/(n + 2) − ${fz(c,"(n + 1)")} = ${N(-c)}/((n + 1)(n + 2)).`,`Mianownik jest dodatni, licznik ma znak ${-c>0?"dodatni":"ujemny"}: ciąg jest ${kd}.`]}});
regC("p",Cq,()=>{const k=pk([7,9,11]);const an=n=>-n*n+k*n;let mx=1;for(let n=1;n<30;n++)if(an(n)>an(mx))mx=n;return{q:`Największym wyrazem ciągu aₙ = −n² + ${k}n jest wyraz`,a:`a${sub(mx)}`,w:[`a${sub(mx+2)}`,`a${sub(mx-1)}`,`a${sub(k)}`],s:[`aₙ₊₁ − aₙ = ${k-1} − 2n.`,`Różnica jest dodatnia dla n ≤ ${Math.floor((k-1)/2)} i ujemna dla większych n; największy wyraz to a${sub(mx)} = ${an(mx)}.`]}});
regC("r",Cq,()=>{const q=pk([2,3,4,5]);return{q:`Dla ciągu aₙ = ${q}ⁿ/n! iloraz aₙ₊₁/aₙ jest równy`,a:`${q}/(n + 1)`,w:[`${q}/n`,`(n + 1)/${q}`,`${q}(n + 1)`],s:[`aₙ₊₁/aₙ = (${q}ⁿ⁺¹/(n + 1)!)·(n!/${q}ⁿ) = ${q}/(n + 1).`]}});
regC("r",Cq,()=>{const L=ri(2,5);return{q:`Ciąg (aₙ) jest określony wzorem aₙ = n² + λn. Ciąg ten jest rosnący wtedy i tylko wtedy, gdy`,a:`λ ${GT} −3`,w:[`λ ${GT} −1`,`λ ≥ −3`,`λ ${GT} 0`],s:[`aₙ₊₁ − aₙ = 2n + 1 + λ.`,`Dla n = 1 jest 3 + λ ${GT} 0, czyli λ ${GT} −3, i wtedy dla większych n warunek też zachodzi.`]}});
regC("r",Cq,()=>{const p=pk([(a=>a)(2),3,4]);let q,r;do{q=ri(-3,5);r=ri(1,4)}while(p*r-q<=0);return{q:`Dla ciągu aₙ = (${lf(p,q).replace(/x/g,"n")})/(n + ${r}) różnica aₙ₊₁ − aₙ jest równa`,a:`${N(p*r-q)}/((n + ${r})(n + ${r+1}))`,w:[`${N(q-p*r)}/((n + ${r})(n + ${r+1}))`,`${N(p*r-q)}/(n + ${r})`,`${N(p)}/((n + ${r})(n + ${r+1}))`],s:[`aₙ = ${N(p)} − ${N(p*r-q)}/(n + ${r}).`,`aₙ₊₁ − aₙ = ${N(p*r-q)}/(n + ${r}) − ${N(p*r-q)}/(n + ${r+1}) = ${N(p*r-q)}/((n + ${r})(n + ${r+1})).`]}});
regC("r",Cq,()=>{const k=pk([6,12,20,30]);let t=1;while(t*(t+1)<k)t++;return{q:`Ciąg aₙ = n + ${k}/n jest malejący dla n ${LT} m i rosnący dla n ${GT} m. Najmniejsza liczba całkowita n, dla której aₙ₊₁ ${GT} aₙ, jest równa`,a:t*(t+1)===k?t+1:t,w:[t*(t+1)===k?t:t+1,t+2,t-1],s:[`aₙ₊₁ − aₙ = (n² + n − ${k})/(n(n + 1)).`,`Różnica jest dodatnia, gdy n(n + 1) ${GT} ${k}. Pierwsze takie n to ${t*(t+1)===k?t+1:t}.`]}});
regC("r",Cq,()=>{const q=pk([2,3]);return{q:`Dla ciągu aₙ = n/${q}ⁿ prawdziwe jest zdanie`,a:q===2?"a₁ = a₂ i ciąg jest nierosnący":"ciąg jest malejący",w:q===2?["ciąg jest rosnący","ciąg jest malejący","ciąg jest niemonotoniczny"]:["ciąg jest rosnący","ciąg jest niemonotoniczny","a₁ = a₂"],s:[`aₙ₊₁ − aₙ = (1 − ${q-1}n)/${q}ⁿ⁺¹.`,q===2?`Dla n = 1 różnica jest zerowa (a₁ = a₂ = 1/2), dla n ≥ 2 ujemna.`:`Licznik jest ujemny dla każdego n ≥ 1.`]}});
})();
