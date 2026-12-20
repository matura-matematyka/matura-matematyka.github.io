/* viete.js: wzory Viète’a – odczyt sumy i iloczynu z postaci ogólnej, układanie równania o danych pierwiastkach,
   pierwiastki liczbami zadanymi, wyrażenia symetryczne (x₁²+x₂², x₁³+x₂³, 1/x₁+1/x₂, |x₁−x₂|, (x₁−x₂)²),
   równanie z parametrem m (Δ > 0, znaki pierwiastków, suma kwadratów, |x₁−x₂|, pierwiastek k), rysunki paraboli.
   Każde zadanie losuje dane, liczy wynik w liczbach wymiernych (ułamek zwykły lub liczba całkowita) i sprawdza go w check().
   Zbiory rozwiązań z parametrem wyznacza przeszukanie warunków na siatce; mset sprawdza, czy końce przedziałów są całkowite. */
(()=>{
const G=G5,K=G.K,reg=G.reg,regC=G.regC,gp=G.gp;
TOP.viete="Wzory Viète’a";
const V="viete";
/* szablon ponawia wewnętrznie losowanie (ten sam ciąg liczb pseudolosowych), zanim zgłosi błąd: generatory nie zgłaszają wyjątków do konsoli */
const retry=f=>{let last;for(let i=0;i<300;i++){try{return f()}catch(e){last=e}}throw last};
const regO=(L,k,f,n)=>reg(L,k,()=>retry(f),n);
const regX=(L,k,f)=>regC(L,k,()=>retry(f));

/* ---------- liczby wymierne jako pary [licznik, mianownik] ---------- */
const rq=(n,d)=>{d=d===undefined?1:d;if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return[n/g,d/g]};
const radd=(x,y)=>rq(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const rsub=(x,y)=>rq(x[0]*y[1]-y[0]*x[1],x[1]*y[1]);
const rmul=(x,y)=>rq(x[0]*y[0],x[1]*y[1]);
const rdiv=(x,y)=>rq(x[0]*y[1],x[1]*y[0]);
const rneg=x=>rq(-x[0],x[1]);
const rabs=x=>rq(Math.abs(x[0]),x[1]);
const rv=x=>x[0]/x[1];
const rs=x=>fr(x[0],x[1]);
const rp=x=>`(${rs(x)})`;
const lcm=(a,b)=>Math.abs(a*b)/gcd(a,b);

/* ---------- zapis ---------- */
const EQ=(a,b,c)=>qd(a,b,c)+" = 0";
const lm=(g,d)=>poly([g,d],["m",""]);
const DEL=M=>poly([1,2*M.b-4*M.g,M.b*M.b-4*M.d],["m²","m",""]);
/* równanie z najmniejszymi całkowitymi współczynnikami i dodatnim a, o pierwiastkach S i P (x² − Sx + P po pomnożeniu przez k) */
function minEq(S,P){const L=lcm(S[1],P[1]);let A=L,B=-S[0]*(L/S[1]),C=P[0]*(L/P[1]);
 const g=gcd(gcd(A,B),C)||1;A/=g;B/=g;C/=g;return{a:A,b:B,c:C,k:A,eq:EQ(A,B,C)}}
/* dokładnie trzy różne błędne odpowiedzi, różne od poprawnej */
const pick3=(a,c)=>{const o=[];c.forEach(x=>{if(x!==a&&!o.includes(x)&&o.length<3)o.push(x)});check(o.length===3,"w:"+a);return o};
const cands=v=>[rs(rneg(v)),rs(radd(v,[1,1])),rs(rsub(v,[1,1])),rs(rmul(v,[2,1])),rs(rdiv(v,[2,1]))];
const OP=(q,s,a,sc)=>({q,s,a,sc:mkSc(sc)});
const CL=(q,a,w,s)=>({q,a,w,s});

/* ---------- pierwiastki wymierne: (αx − p)(βx − q) = αβx² − (αq + βp)x + pq = 0, pierwiastki p/α i q/β ---------- */
function RT(ints){let al,be,p,q;do{al=ints?1:pk([1,1,2,3,-1,-2]);be=ints?1:pk([1,1,2,3,-1]);p=nz(-6,6);q=nz(-6,6)}while(p*be===q*al);
 const A=al*be,B=-(al*q+be*p),C=p*q,x1=rq(p,al),x2=rq(q,be),S=rq(-B,A),P=rq(C,A);
 check(rsub(S,radd(x1,x2))[0]===0&&rsub(P,rmul(x1,x2))[0]===0,"RT");
 return{al,be,p,q,A,B,C,x1,x2,S,P,eq:EQ(A,B,C)}}

/* ---------- zbiór rozwiązań warunków m → bool; końce przedziałów całkowite (sprawdzane na siatce ¼) ---------- */
function mset(conds){
 const ok=m=>conds.every(f=>f(m)),C=[];
 for(let n=-30;n<=30;n++){C.push({p:n,in:ok(n)});if(n<30)C.push({i:n,in:ok(n+0.5)})}
 for(let n=-30;n<30;n++){const v=ok(n+0.5);check(ok(n+0.25)===v&&ok(n+0.75)===v,"siatka")}
 const L=C.length;check(ok(-400)===C[0].in&&ok(400)===C[L-1].in,"nieskonczonosc");
 const out=[];let i=0;
 while(i<L){if(!C[i].in){i++;continue}let j=i;while(j+1<L&&C[j+1].in)j++;
  if(i===j&&C[i].p!==undefined)out.push(`{${N(C[i].p)}}`);
  else{const l=i===0?"(−∞":C[i].p!==undefined?`⟨${N(C[i].p)}`:`(${N(C[i].i)}`;
   const r=j===L-1?"∞)":C[j].p!==undefined?`${N(C[j].p)}⟩`:`${N(C[j].i+1)})`;
   out.push(`${l}, ${r}`)}
  i=j+1}
 return{txt:out.length?"m ∈ "+out.join(" ∪ "):"∅",n:out.length}}

/* ---------- równanie x² − (m + b)x + (g·m + d) = 0 z g = ±1; Δ(m) = (m − u)(m − v), u, v całkowite ----------
   Δ = (m+b)² − 4(gm+d) = m² + (2b − 4g)m + (b² − 4d); d = s² − 1 + bg daje Δ = (m − (2g − b − 2s))(m − (2g − b + 2s)) */
function PM(){const b=ri(-4,4),g=pk([1,-1]),s=pk([1,2,3]),d=s*s-1+b*g;
 const S=m=>m+b,P=m=>g*m+d,D=m=>S(m)*S(m)-4*P(m),u=2*g-b-2*s,v=2*g-b+2*s;
 check(D(u)===0&&D(v)===0&&u<v,"PM");
 return{b,g,d,s,S,P,D,u,v,eq:`x² − (${lm(1,b)})x + (${lm(g,d)}) = 0`}}
const pickM=(M,lo,hi)=>{const o=[];for(let c=lo;c<=hi;c++)if(M.D(c)>0)o.push(c);check(o.length>0,"pickM");return pk(o)};
const setTxt=(a,b)=>a===b?`m = ${N(a)}`:`m ∈ {${N(Math.min(a,b))}, ${N(Math.max(a,b))}}`;
const pcond=M=>M.g===1?`m > ${N(-M.d)}`:`m < ${N(M.d)}`;

/* ---------- rysunek paraboli f(x) = (x − p)(x − q): miejsca zerowe i wierzchołek ---------- */
function figP(p,q,alt){const f=x=>(x-p)*(x-q),xv=(p+q)/2,yv=f(xv),x0=Math.min(p,q)-2,x1=Math.max(p,q)+2;
 const lo=Math.min(yv,0,f(x0),f(x1)),hi=Math.max(yv,0,f(x0),f(x1));
 return gp(x0,x1,Math.floor(lo)-1,Math.ceil(hi)+1,[[f,K.f,2.4]],P=>{P.pt(p,0,"",{c:K.g});P.pt(q,0,"",{c:K.g});P.pt(xv,yv,"",{c:K.ok})},alt)}

/* ======================= PODSTAWA – ZAMKNIĘTE (3 warianty na szablon) ======================= */
regX("p",V,()=>{const t=RT(0);return CL(`Suma pierwiastków równania ${t.eq} jest równa`,rs(t.S),pick3(rs(t.S),cands(t.S)),
 [`Z postaci ogólnej: a = ${t.A}, b = ${t.B}, c = ${t.C}.`,`Viète: x₁ + x₂ = −b/a = −(${t.B})/${t.A} = ${rs(t.S)}.`])});
regX("p",V,()=>{const t=RT(0);return CL(`Iloczyn pierwiastków równania ${t.eq} jest równy`,rs(t.P),pick3(rs(t.P),[rs(rneg(t.P)),rs(t.S),rs(rneg(t.S)),rs(radd(t.P,[1,1])),rs(rsub(t.P,[1,1]))]),
 [`Z postaci ogólnej: a = ${t.A}, c = ${t.C}.`,`Viète: x₁ · x₂ = c/a = ${t.C}/${t.A} = ${rs(t.P)}.`])});
regX("p",V,()=>{const p=nz(-6,6),q=nz(-6,6);check(p!==q,"c3");const e=minEq(rq(p+q),rq(p*q));
 return CL(`Równanie kwadratowe z współczynnikiem przy x² równym 1, którego pierwiastkami są ${N(p)} i ${N(q)}, ma postać`,e.eq,
  pick3(e.eq,[EQ(1,-(p+q),-(p*q)),EQ(1,p+q,p*q),EQ(1,-(p+q),p*q),EQ(1,p-q,p*q),EQ(-1,p+q,-(p*q))]),
  [`Postać iloczynowa: (x ${sg(-p)})(x ${sg(-q)}) = 0.`,`Po wymnożeniu: x² − (${N(p+q)})x + (${N(p*q)}) = 0.`])});
regX("p",V,()=>{const a=pk([2,3,-2,4]),s=nz(-5,5),c=nz(-6,6),b=-a*s;
 return CL(`Suma pierwiastków równania ${a===-1?"−":N(a)}x² + bx${sg(c)} = 0 wynosi ${N(s)}. Wtedy b jest równe`,N(b),pick3(N(b),[N(a*s),N(s),N(-s),N(-a*s+a)]),
  [`Viète: x₁ + x₂ = −b/a, więc −b/${N(a)} = ${N(s)}.`,`Stąd b = −${N(a)}·(${N(s)}) = ${N(b)}.`])});
regX("p",V,()=>{const A=pk([2,3,-2,4]),B=nz(-7,7),pr=nz(-6,6),c=A*pr;
 return CL(`Iloczyn pierwiastków równania ${N(A)}x²${sg(B)}x + c = 0 wynosi ${N(pr)}. Wtedy c jest równe`,N(c),pick3(N(c),[N(pr),N(-c),N(B),N(c+A),N(-pr)]),
  [`Viète: x₁ · x₂ = c/a, więc c/${N(A)} = ${N(pr)}.`,`Stąd c = ${N(A)}·(${N(pr)}) = ${N(c)}.`])});
regX("p",V,()=>{let k=nz(-5,5),q=nz(-5,5);check(k!==q,"c6");const b=-(k+q),c=k*q;
 return CL(`Liczba ${N(k)} jest pierwiastkiem równania x²${sg(b)}x${sg(c)} = 0. Drugi pierwiastek jest równy`,N(q),pick3(N(q),[N(-q),N(k),N(-k),N(b),N(q+1)]),
  [`Viète: x₁ + x₂ = −b = ${N(-b)}, więc x₂ = ${N(-b)} − (${N(k)}) = ${N(q)}.`,`Sprawdzenie: ${N(k)}·${N(q)} = ${N(c)} = c.`])});
regX("p",V,()=>{const t=RT(0);const v=rsub(rdiv(t.S,t.P),[0,1]);
 return CL(`Równanie ${t.eq} ma pierwiastki x₁ i x₂. Wartość wyrażenia 1/x₁ + 1/x₂ jest równa`,rs(rdiv(t.S,t.P)),pick3(rs(rdiv(t.S,t.P)),cands(rdiv(t.S,t.P))),
  [`1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂).`,`x₁ + x₂ = ${rs(t.S)}, x₁x₂ = ${rs(t.P)}.`,`(${rs(t.S)}) : (${rs(t.P)}) = ${rs(rdiv(t.S,t.P))}.`]);});
regX("p",V,()=>{const t=RT(0);const v=radd(t.S,t.P);
 return CL(`Równanie ${t.eq} ma pierwiastki x₁ i x₂. Wartość wyrażenia x₁ + x₂ + x₁·x₂ jest równa`,rs(v),pick3(rs(v),cands(v)),
  [`x₁ + x₂ = ${rs(t.S)}, x₁x₂ = ${rs(t.P)}.`,`Suma: ${rs(t.S)} + (${rs(t.P)}) = ${rs(v)}.`])});
regX("p",V,()=>{const k=nz(-4,4),s=nz(-6,6);check(k!==s-k,"c9");const c=k*(s-k);
 return CL(`Równanie x² + bx + c = 0 ma pierwiastek ${N(k)}, a suma jego pierwiastków wynosi ${N(s)}. Wtedy c jest równe`,N(c),pick3(N(c),[N(s-k),N(-c),N(k+s),N(k*s),N(-(s-k))]),
  [`Drugi pierwiastek: x₂ = ${N(s)} − (${N(k)}) = ${N(s-k)}.`,`Viète: c = x₁·x₂ = ${N(k)}·${N(s-k)} = ${N(c)}.`])});
regX("p",V,()=>{const p=nz(-4,4),q=nz(-4,4);check(p!==q,"c10");const b=-(p+q),c=p*q;
 return CL(`Parabola będąca wykresem funkcji kwadratowej przecina oś OX w punktach ${N(p)} i ${N(q)} (rysunek). Wskaż wzór tej funkcji.${figP(p,q,`Parabola z miejscami zerowymi ${N(p)} i ${N(q)}`)}`,`f(x) = ${qd(1,b,c)}`,
  pick3(`f(x) = ${qd(1,b,c)}`,[`f(x) = ${qd(1,-b,c)}`,`f(x) = ${qd(1,b,-c)}`,`f(x) = ${qd(-1,b,c)}`,`f(x) = ${qd(1,-b,-c)}`,`f(x) = ${qd(1,p+q,p*q)}`]),
  [`Miejsca zerowe ${N(p)} i ${N(q)} odczytujemy z rysunku.`,`Viète: b = −(x₁ + x₂) = ${N(b)}, c = x₁·x₂ = ${N(c)}.`,`Wzór: f(x) = ${qd(1,b,c)}.`])});
regX("p",V,()=>{const p=nz(-5,5),q=nz(-5,5);check(p!==q,"c11");const b=-(p+q);
 return CL(`Równanie x² + bx + ${N(p*q)} = 0 ma pierwiastki ${N(p)} i ${N(q)}? Jeśli tak, to b jest równe`,N(b),pick3(N(b),[N(p+q),N(p*q),N(-p*q),N(q-p),N(b+1)]),
  [`Viète: x₁ + x₂ = −b, więc −b = ${N(p)} + (${N(q)}) = ${N(p+q)}.`,`Stąd b = ${N(b)}.`])});
regX("p",V,()=>{const t=RT(0);const v=rsub(t.P,t.S);
 return CL(`Równanie ${t.eq} ma pierwiastki x₁ i x₂. Wartość wyrażenia x₁·x₂ − x₁ − x₂ jest równa`,rs(v),pick3(rs(v),cands(v)),
  [`x₁x₂ = ${rs(t.P)}, x₁ + x₂ = ${rs(t.S)}.`,`${rs(t.P)} − (${rs(t.S)}) = ${rs(v)}.`])});

/* ======================= PODSTAWA – OTWARTE (7 wariantów na szablon) ======================= */
regO("p",V,()=>{const t=RT(0);return OP(`Dla równania ${t.eq} podaj sumę i iloczyn jego pierwiastków, nie wyznaczając samych pierwiastków.`,
 [`Współczynniki: a = ${t.A}, b = ${t.B}, c = ${t.C}.`,`x₁ + x₂ = −b/a = −(${t.B})/${t.A} = ${rs(t.S)}.`,`x₁ · x₂ = c/a = ${t.C}/${t.A} = ${rs(t.P)}.`],
 `x₁ + x₂ = ${rs(t.S)}, x₁·x₂ = ${rs(t.P)}`,[["Odczytanie współczynników a, b, c.",1],["Obliczenie sumy pierwiastków.",1],["Obliczenie iloczynu pierwiastków.",1]])},7);
regO("p",V,()=>{const t=RT(0);const e=minEq(t.S,t.P);return OP(`Ułóż równanie kwadratowe o pierwiastkach ${rs(t.x1)} i ${rs(t.x2)}. Zapisz je w postaci ax² + bx + c = 0 z najmniejszymi całkowitymi współczynnikami, a > 0.`,
 [`Suma pierwiastków: ${rs(t.x1)} + (${rs(t.x2)}) = ${rs(t.S)}.`,`Iloczyn pierwiastków: (${rs(t.x1)})·(${rs(t.x2)}) = ${rs(t.P)}.`,`Równanie: x² − (${rs(t.S)})x + (${rs(t.P)}) = 0.`,`Mnożymy przez ${e.k}: ${e.eq}.`],
 e.eq,[["Obliczenie sumy pierwiastków.",1],["Obliczenie iloczynu pierwiastków.",1],["Zapisanie równania z pierwiastkami.",1],["Usunięcie ułamków i zapis z całkowitymi współczynnikami.",1]])},7);
regO("p",V,()=>{const p=pk([1,-1,2,-2,3,-3,4,-4,6,-6]),q=nz(-7,7),c=p*q,b=-(p+q);check(p!==q,"o3");
 return OP(`Liczba ${N(p)} jest pierwiastkiem równania x² + bx + ${N(c)} = 0. Wyznacz b oraz drugi pierwiastek.`,
 [`Podstawiamy x = ${N(p)}, ale łatwiej użyć Viète’a: x₁·x₂ = c = ${N(c)}.`,`Drugi pierwiastek: x₂ = ${N(c)} : (${N(p)}) = ${N(q)}.`,`Suma: x₁ + x₂ = −b, więc −b = ${N(p)} + (${N(q)}) = ${N(p+q)}.`,`Stąd b = ${N(b)}.`],
 `b = ${N(b)}, x₂ = ${N(q)}`,[["Wykorzystanie iloczynu pierwiastków.",1],["Wyznaczenie drugiego pierwiastka.",1],["Wyznaczenie b z sumy pierwiastków.",1]])},7);
regO("p",V,()=>{const t=RT(0);check(t.P[0]!==0,"o4");const v=rdiv(t.S,t.P);
 return OP(`Dla równania ${t.eq} oblicz wartość wyrażenia 1/x₁ + 1/x₂ (nie wyznaczaj pierwiastków).`,
 [`1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂).`,`x₁ + x₂ = ${rs(t.S)}, x₁x₂ = ${rs(t.P)}.`,`Wynik: (${rs(t.S)}) : (${rs(t.P)}) = ${rs(v)}.`],
 rs(v),[["Zapis wyrażenia przez sumę i iloczyn.",1],["Podstawienie wartości S i P.",1],["Obliczenie wyniku.",1]])},7);
regO("p",V,()=>{const A=pk([2,3,-2,4]),s=nz(-5,5),C=nz(-6,6),b=-A*s;
 return OP(`Suma pierwiastków równania ${N(A)}x² + bx${sg(C)} = 0 wynosi ${N(s)}. Wyznacz b i iloczyn pierwiastków.`,
 [`Viète: x₁ + x₂ = −b/a, więc −b/${N(A)} = ${N(s)}.`,`Stąd b = ${N(b)}.`,`Iloczyn: x₁·x₂ = c/a = ${N(C)}/${N(A)} = ${fr(C,A)}.`],
 `b = ${N(b)}, x₁·x₂ = ${fr(C,A)}`,[["Zapisanie wzoru na sumę pierwiastków.",1],["Wyznaczenie b.",1],["Obliczenie iloczynu pierwiastków.",1]])},7);
regO("p",V,()=>{const p=nz(-4,4),q=nz(-4,4);check(p!==q,"o6");const b=-(p+q),c=p*q;
 return OP(`Na rysunku przedstawiono wykres funkcji f(x) = x² + bx + c. Odczytaj z wykresu miejsca zerowe i oblicz b oraz c.${figP(p,q,`Wykres funkcji kwadratowej z miejscami zerowymi ${N(p)} i ${N(q)}`)}`,
 [`Z rysunku: miejsca zerowe ${N(p)} i ${N(q)}.`,`Viète: b = −(x₁ + x₂) = −(${N(p)} + (${N(q)})) = ${N(b)}.`,`c = x₁·x₂ = (${N(p)})·(${N(q)}) = ${N(c)}.`],
 `b = ${N(b)}, c = ${N(c)}`,[["Odczytanie miejsc zerowych z rysunku.",1],["Wyznaczenie b z sumy pierwiastków.",1],["Wyznaczenie c z iloczynu pierwiastków.",1]])},7);
regO("p",V,()=>{const t=RT(0);const v=rsub(t.S,t.P);
 return OP(`Dla równania ${t.eq} oblicz x₁ + x₂ − x₁·x₂ bez wyznaczania pierwiastków.`,
 [`x₁ + x₂ = ${rs(t.S)}, x₁·x₂ = ${rs(t.P)}.`,`x₁ + x₂ − x₁x₂ = ${rs(t.S)} − (${rs(t.P)}) = ${rs(v)}.`],
 rs(v),[["Odczytanie sumy i iloczynu z Viète’a.",1],["Obliczenie wyrażenia.",1]])},7);
regO("p",V,()=>{const t=RT(0);const e=minEq(radd(t.S,t.S),t.P);const v=radd(rmul(t.S,[1,1]),[1,1]);
 return OP(`Dla równania ${t.eq} oblicz (x₁ + 1)(x₂ + 1).`,
 [`Rozwijamy: (x₁ + 1)(x₂ + 1) = x₁x₂ + x₁ + x₂ + 1.`,`Z Viète’a: x₁x₂ = ${rs(t.P)}, x₁ + x₂ = ${rs(t.S)}.`,`Wynik: ${rs(t.P)} + (${rs(t.S)}) + 1 = ${rs(radd(radd(t.P,t.S),[1,1]))}.`],
 rs(radd(radd(t.P,t.S),[1,1])),[["Rozwinięcie iloczynu.",1],["Odczytanie S i P.",1],["Obliczenie wyniku.",1]])},7);

/* ======================= ROZSZERZENIE – ZAMKNIĘTE (4 warianty na szablon) ======================= */
regX("r",V,()=>{const t=RT(0);return CL(`Dla równania ${t.eq} wartość wyrażenia x₁² + x₂² jest równa`,rs(rsub(rmul(t.S,t.S),rmul([2,1],t.P))),
 pick3(rs(rsub(rmul(t.S,t.S),rmul([2,1],t.P))),cands(rsub(rmul(t.S,t.S),rmul([2,1],t.P)))),
 [`x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂.`,`= (${rs(t.S)})² − 2·(${rs(t.P)}) = ${rs(rmul(t.S,t.S))} − (${rs(rmul([2,1],t.P))}) = ${rs(rsub(rmul(t.S,t.S),rmul([2,1],t.P)))}.`])});
regX("r",V,()=>{const t=RT(0);const w=rsub(rmul(rmul(t.S,t.S),t.S),rmul([3,1],rmul(t.S,t.P)));
 return CL(`Dla równania ${t.eq} wartość wyrażenia x₁³ + x₂³ jest równa`,rs(w),pick3(rs(w),cands(w)),
 [`x₁³ + x₂³ = (x₁ + x₂)³ − 3x₁x₂(x₁ + x₂).`,`x₁ + x₂ = ${rs(t.S)}, x₁x₂ = ${rs(t.P)}.`,`Wynik: ${rs(w)}.`])});
regX("r",V,()=>{const t=RT(0);const v=rdiv(t.S,t.P);
 return CL(`Dla równania ${t.eq} wartość wyrażenia 1/x₁ + 1/x₂ jest równa`,rs(v),pick3(rs(v),cands(v)),
 [`1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) = (${rs(t.S)})/(${rs(t.P)}) = ${rs(v)}.`])});
regX("r",V,()=>{const t=RT(0);const v=rsub(rmul(t.S,t.S),rmul([4,1],t.P));
 return CL(`Dla równania ${t.eq} wartość wyrażenia (x₁ − x₂)² jest równa`,rs(v),pick3(rs(v),cands(v)),
 [`(x₁ − x₂)² = (x₁ + x₂)² − 4x₁x₂ = (${rs(t.S)})² − 4·(${rs(t.P)}) = ${rs(v)}.`])});
regX("r",V,()=>{const t=RT(0);const v=rabs(rsub(t.x1,t.x2));
 return CL(`Dla równania ${t.eq} wartość |x₁ − x₂| jest równa`,rs(v),pick3(rs(v),[rs(rneg(v)),rs(rsub(rmul(t.S,t.S),rmul([4,1],t.P))),rs(radd(v,[1,1])),rs(rmul(v,[2,1])),rs(rdiv(v,[2,1]))]),
 [`(x₁ − x₂)² = (x₁ + x₂)² − 4x₁x₂ = ${rs(rsub(rmul(t.S,t.S),rmul([4,1],t.P)))}.`,`|x₁ − x₂| = √(${rs(rsub(rmul(t.S,t.S),rmul([4,1],t.P)))}) = ${rs(v)}.`])});
regX("r",V,()=>{const M=PM(),A=mset([m=>M.D(m)>0]);check(A.txt===`m ∈ (−∞, ${N(M.u)}) ∪ (${N(M.v)}, ∞)`,"c8");
 return CL(`Dla równania ${M.eq} dwa różne pierwiastki istnieją dla`,A.txt,pick3(A.txt,[mset([m=>M.D(m)<=0]).txt,mset([m=>M.D(m)<0]).txt,"m ∈ ℝ",mset([m=>M.D(m)>=0]).txt]),
 [`Warunek: Δ > 0.`,`Δ = ${DEL(M)} = (m ${sg(-M.u)})(m ${sg(-M.v)}).`,`Parabola Δ(m) ma ramiona w górę: Δ > 0 dla m < ${N(M.u)} lub m > ${N(M.v)}.`])});
regX("r",V,()=>{const M=PM(),A=mset([m=>M.D(m)>0,m=>M.S(m)>0,m=>M.P(m)>0]);check(A.n>0,"c9r");
 return CL(`Dla równania ${M.eq} oba pierwiastki są dodatnie dla`,A.txt,pick3(A.txt,[mset([m=>M.S(m)>0,m=>M.P(m)>0]).txt,mset([m=>M.D(m)>0,m=>M.S(m)<0,m=>M.P(m)>0]).txt,mset([m=>M.D(m)>0,m=>M.P(m)>0]).txt,"m ∈ ℝ"]),
 [`Warunki: Δ > 0, x₁ + x₂ = m ${sg(M.b)} > 0, x₁·x₂ = ${lm(M.g,M.d)} > 0.`,`Wynik: ${A.txt}.`])});
regX("r",V,()=>{const M=PM(),A=mset([m=>M.P(m)<0]);check(A.n>0,"c10");
 return CL(`Dla równania ${M.eq} pierwiastki mają różne znaki dla`,A.txt,pick3(A.txt,[mset([m=>M.P(m)>0]).txt,mset([m=>M.P(m)>=0]).txt,"m ∈ ℝ",mset([m=>M.D(m)>0]).txt]),
 [`Różne znaki ⇔ x₁·x₂ < 0, czyli ${lm(M.g,M.d)} < 0.`,`Wynik: ${A.txt}.`])});
regX("r",V,()=>{const M=PM(),m0=pickM(M,-4,4),m1=2*M.g-2*M.b-m0,k=M.S(m0)*M.S(m0)-2*M.P(m0),ok1=M.D(m1)>0;
 const ans=ok1?setTxt(m0,m1):`m = ${N(m0)}`;
 return CL(`Dla równania ${M.eq} suma kwadratów pierwiastków wynosi ${N(k)}. Dla jakich m?`,ans,pick3(ans,[`m = ${N(m1)}`,`m = ${N(m0+1)}`,setTxt(m0,m0+1),`m ∈ {${N(m0)}, ${N(-m0)}}`,setTxt(m1,m1-2)]),
 [`x₁² + x₂² = (m ${sg(M.b)})² − 2(${lm(M.g,M.d)}) = ${N(k)}.`,`Po uporządkowaniu: m² + (2b − 2g)m + (b² − 2d − ${N(k)}) = 0.`,`Pierwiastki: m = ${N(m0)} oraz m = ${N(m1)} (suma pierwiastków 2g − 2b = ${N(2*M.g-2*M.b)}).`,`Sprawdzenie Δ(m) > 0: Δ(${N(m0)}) = ${N(M.D(m0))}${ok1?`, Δ(${N(m1)}) = ${N(M.D(m1))}`:`, Δ(${N(m1)}) = ${N(M.D(m1))} ≤ 0, więc m = ${N(m1)} odpada`}.`])});
regX("r",V,()=>{const M=PM();let m0,kk;for(let t=0;t<60&&m0===undefined;t++){const c=ri(-6,6),dd=M.D(c);if(dd>0&&Number.isInteger(Math.sqrt(dd))&&Math.sqrt(dd)>0){m0=c;kk=Math.sqrt(dd)}}
 check(m0!==undefined,"c12");const m1=4*M.g-2*M.b-m0;check(m1!==m0,"c12b");const ans=setTxt(m0,m1);
 return CL(`Dla równania ${M.eq} różnica pierwiastków spełnia |x₁ − x₂| = ${N(kk)}. Dla jakich m?`,ans,pick3(ans,[`m = ${N(m0)}`,`m = ${N(m1)}`,setTxt(m0,m0+1),setTxt(m1,m1+1),"m ∈ ℝ"]),
 [`|x₁ − x₂| = √Δ, więc Δ(m) = ${N(kk*kk)}.`,`Równanie m² + (2b − 4g)m + (b² − 4d − ${N(kk*kk)}) = 0 ma pierwiastki ${N(m0)} i ${N(m1)}.`,`Dla obu Δ(m) = ${N(kk*kk)} > 0.`])});
regX("r",V,()=>{const M=PM(),k=pk([-3,-2,-1,1,2,3]);check(k!==M.g,"c13");const num=k*M.b-k*k-M.d,m=num/(M.g-k);check(Number.isInteger(m),"c13b");
 const ans=`m = ${N(m)}`;return CL(`Dla równania ${M.eq} liczba ${N(k)} jest pierwiastkiem. Wyznacz m.`,ans,pick3(ans,[`m = ${N(m+1)}`,`m = ${N(-m)}`,`m = ${N(k)}`,`m = ${N(M.b)}`,`m = ${N(m-1)}`]),
 [`Podstawiamy x = ${N(k)}: ${N(k*k)} − (m ${sg(M.b)})·${N(k)} + (${lm(M.g,M.d)}) = 0.`,`Po uporządkowaniu: m·(${N(M.g-k)}) = ${N(num)}, więc m = ${N(m)}.`])});
regX("r",V,()=>{const t=RT(0);const e=minEq(t.S,t.P);
 return CL(`Równanie kwadratowe o pierwiastkach ${rs(t.x1)} i ${rs(t.x2)} z najmniejszymi całkowitymi współczynnikami i dodatnim a ma postać`,e.eq,
  pick3(e.eq,[EQ(e.a,-e.b,e.c),EQ(e.a,e.b,-e.c),EQ(e.a,-e.b,-e.c),EQ(e.a,e.b+e.a,e.c),EQ(-e.a,e.b,e.c)]),
  [`x₁ + x₂ = ${rs(t.S)}, x₁x₂ = ${rs(t.P)}.`,`Równanie: x² − (${rs(t.S)})x + (${rs(t.P)}) = 0; mnożymy przez ${e.k}.`])});
regX("r",V,()=>{const t=RT(0);const S2=radd(t.S,[6,1]),P2=radd(t.P,radd(rmul([3,1],t.S),[9,1])),e=minEq(S2,P2);
 return CL(`Równanie ${t.eq} ma pierwiastki x₁, x₂. Równanie o pierwiastkach x₁ + 3 i x₂ + 3 (z najmniejszymi całkowitymi współczynnikami, a > 0) ma postać`,e.eq,
  pick3(e.eq,[minEq(t.S,t.P).eq,EQ(e.a,-e.b,e.c),EQ(e.a,e.b,-e.c),EQ(e.a,e.b+e.a,e.c)]),
  [`Nowe pierwiastki: x₁ + 3 i x₂ + 3. Suma: ${rs(t.S)} + 6 = ${rs(S2)}.`,`Iloczyn: x₁x₂ + 3(x₁ + x₂) + 9 = ${rs(t.P)} + 3·(${rs(t.S)}) + 9 = ${rs(P2)}.`,`Równanie: x² − (${rs(S2)})x + (${rs(P2)}) = 0; mnożymy przez ${e.k}.`])});

regX("r",V,()=>{const M=PM(),k=pk([-3,-2,-1,2,3]);const num=k*M.d-M.b,den=1-k*M.g;check(den!==0&&num%den===0,"c14");const m=num/den;check(M.D(m)>0&&M.P(m)!==0,"c14b");
 const ans=`m = ${N(m)}`;return CL(`Dla równania ${M.eq} suma odwrotności pierwiastków jest równa ${N(k)}. Wtedy`,ans,pick3(ans,[`m = ${N(m+1)}`,`m = ${N(-m)}`,`m = ${N(k)}`,`m = ${N(M.b)}`,`m = ${N(m-1)}`]),
 [`1/x₁ + 1/x₂ = (m ${sg(M.b)})/(${lm(M.g,M.d)}) = ${N(k)}.`,`Po przekształceniu m·(${N(den)}) = ${N(num)}, więc m = ${N(m)}.`])});
regX("r",V,()=>{const s=nz(-6,6),a0=ri(-5,5),K=s*s-2*a0;check(s*s-4*a0>0,"c16");const ans=`a = ${N(a0)}`;
 return CL(`Suma kwadratów pierwiastków równania x² − (${N(s)})x + a = 0 wynosi ${N(K)}. Wtedy`,ans,pick3(ans,[`a = ${N(K)}`,`a = ${N(-a0)}`,`a = ${N(a0+1)}`,`a = ${N(s)}`,`a = ${N(s*s)}`]),
 [`x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = ${N(s*s)} − 2a = ${N(K)}.`,`Stąd a = ${N(a0)}.`])});
regX("r",V,()=>{const t=RT(0);const v=rsub(rmul(rmul(t.S,t.S),t.S),rmul([3,1],rmul(t.S,t.P)));const d=rabs(rsub(t.x1,t.x2));
 return CL(`Dla równania ${t.eq} wartość |x₁ − x₂| jest równa`,rs(d),pick3(rs(d),[rs(rneg(d)),rs(rmul(d,[2,1])),rs(radd(d,[1,1])),rs(rsub(rmul(t.S,t.S),rmul([4,1],t.P))),rs(v)]),
 [`(x₁ − x₂)² = (x₁ + x₂)² − 4x₁x₂ = ${rs(rsub(rmul(t.S,t.S),rmul([4,1],t.P)))}.`,`Pierwiastek z kwadratu różnicy: |x₁ − x₂| = ${rs(d)}.`])});

/* ======================= ROZSZERZENIE – OTWARTE (6 wariantów na szablon) ======================= */
regO("r",V,()=>{const M=PM(),A=mset([m=>M.D(m)>0]);check(A.txt===`m ∈ (−∞, ${N(M.u)}) ∪ (${N(M.v)}, ∞)`,"o1");
 return OP(`Dla równania ${M.eq} wyznacz wszystkie wartości parametru m, dla których równanie ma dwa różne pierwiastki rzeczywiste.`,
 [`Dwa różne pierwiastki ⇔ Δ > 0.`,`a = 1, b = −(m ${sg(M.b)}), c = ${lm(M.g,M.d)}, więc Δ = (m ${sg(M.b)})² − 4(${lm(M.g,M.d)}) = ${DEL(M)}.`,`Rozkład: Δ = (m ${sg(-M.u)})(m ${sg(-M.v)}), miejsca zerowe Δ(m): m = ${N(M.u)} i m = ${N(M.v)}.`,`Ramiona paraboli Δ(m) skierowane w górę, więc Δ > 0 dla m < ${N(M.u)} lub m > ${N(M.v)}.`],
 A.txt,[["Warunek Δ > 0.",1],["Obliczenie wyróżnika w zależności od m.",1],["Rozkład Δ na czynniki.",1],["Rozwiązanie nierówności kwadratowej.",1]])},6);
regO("r",V,()=>{const M=PM(),A=mset([m=>M.D(m)>0,m=>M.S(m)>0,m=>M.P(m)>0]);check(A.n>0,"o2");
 return OP(`Dla równania ${M.eq} wyznacz wartości m, dla których oba pierwiastki są dodatnie.`,
 [`Oba pierwiastki dodatnie ⇔ Δ > 0, x₁ + x₂ > 0, x₁·x₂ > 0.`,`Δ > 0 ⇔ m < ${N(M.u)} lub m > ${N(M.v)}.`,`x₁ + x₂ = m ${sg(M.b)} > 0 ⇔ m > ${N(-M.b)}.`,`x₁·x₂ = ${lm(M.g,M.d)} > 0 ⇔ ${pcond(M)}.`,`Część wspólna: ${A.txt}.`],
 A.txt,[["Warunek Δ > 0.",1],["Warunek na sumę pierwiastków.",1],["Warunek na iloczyn pierwiastków.",1],["Część wspólna warunków.",1]])},6);
regO("r",V,()=>{const M=PM(),A=mset([m=>M.D(m)>0,m=>M.S(m)<0,m=>M.P(m)>0]);check(A.n>0,"o3");
 const pc=M.g===1?`m > ${N(-M.d)}`:`m < ${N(M.d)}`;
 return OP(`Dla równania ${M.eq} wyznacz wartości m, dla których oba pierwiastki są ujemne.`,
 [`Oba pierwiastki ujemne ⇔ Δ > 0, x₁ + x₂ < 0, x₁·x₂ > 0.`,`Δ > 0 ⇔ m < ${N(M.u)} lub m > ${N(M.v)}.`,`x₁ + x₂ = m ${sg(M.b)} < 0 ⇔ m < ${N(-M.b)}.`,`x₁·x₂ = ${lm(M.g,M.d)} > 0 ⇔ ${pc}.`,`Część wspólna: ${A.txt}.`],
 A.txt,[["Warunek Δ > 0.",1],["Warunek na sumę pierwiastków.",1],["Warunek na iloczyn pierwiastków.",1],["Część wspólna warunków.",1]])},6);
regO("r",V,()=>{const M=PM(),A=mset([m=>M.P(m)<0]);check(A.n>0,"o4");
 return OP(`Dla równania ${M.eq} wyznacz wartości m, dla których pierwiastki mają różne znaki.`,
 [`Pierwiastki różnych znaków ⇔ x₁·x₂ < 0 (wtedy Δ > 0 zachodzi samo z siebie).`,`x₁·x₂ = ${lm(M.g,M.d)} < 0 ⇔ ${M.g===1?`m < ${N(-M.d)}`:`m > ${N(M.d)}`}.`,`Wynik: ${A.txt}.`],
 A.txt,[["Warunek na iloczyn pierwiastków.",1],["Rozwiązanie nierówności.",1],["Zapis zbioru.",1]])},6);
regO("r",V,()=>{const M=PM(),m0=pickM(M,-4,4),m1=2*M.g-2*M.b-m0,k=M.S(m0)*M.S(m0)-2*M.P(m0),ok1=M.D(m1)>0;
 const ans=ok1?setTxt(m0,m1):`m = ${N(m0)}`;
 return OP(`Dla równania ${M.eq} suma kwadratów pierwiastków wynosi ${N(k)}. Wyznacz m. Sprawdź warunek Δ > 0.`,
 [`x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = (m ${sg(M.b)})² − 2(${lm(M.g,M.d)}).`,`Warunek: (m ${sg(M.b)})² − 2(${lm(M.g,M.d)}) = ${N(k)}, czyli m² + (${N(2*M.b-2*M.g)})m + (${N(M.b*M.b-2*M.d-k)}) = 0.`,`Pierwiastki: m = ${N(m0)} oraz m = ${N(m1)}, bo ich suma to ${N(2*M.g-2*M.b)}.`,`Δ(${N(m0)}) = ${N(M.D(m0))} > 0.`,ok1?`Δ(${N(m1)}) = ${N(M.D(m1))} > 0, więc oba wyniki są dobre.`:`Δ(${N(m1)}) = ${N(M.D(m1))} ≤ 0, więc m = ${N(m1)} odpada.`,`Odpowiedź: ${ans}.`],
 ans,[["Zapisanie sumy kwadratów przez m.",1],["Równanie kwadratowe względem m.",1],["Rozwiązanie równania i wybór pierwiastków z Δ > 0.",1]])},6);
regO("r",V,()=>{const M=PM(),sqc=[];for(let c=-6;c<=6;c++){const dd=M.D(c);if(dd>0&&Number.isInteger(Math.sqrt(dd)))sqc.push(c)}check(sqc.length>0,"o6a");
 const m0=pk(sqc);const kk=Math.sqrt(M.D(m0));const m1=4*M.g-2*M.b-m0;check(m1!==m0,"o6b");
 return OP(`Dla równania ${M.eq} różnica pierwiastków ma wartość bezwzględną równą ${N(kk)}. Wyznacz m.`,
 [`|x₁ − x₂| = √Δ, więc warunek to Δ(m) = ${N(kk*kk)}.`,`Równanie m² + (${N(2*M.b-4*M.g)})m + (${N(M.b*M.b-4*M.d-kk*kk)}) = 0 ma pierwiastki m = ${N(m0)} i m = ${N(m1)}.`,`Dla obu wartości Δ(m) = ${N(kk*kk)} > 0.`,`Odpowiedź: ${setTxt(m0,m1)}.`],
 setTxt(m0,m1),[["Zapisanie warunku przez Δ.",1],["Równanie kwadratowe względem m.",1],["Sprawdzenie warunku Δ > 0.",1]])},6);
regO("r",V,()=>{const M=PM(),k=pk([-3,-2,-1,1,2,3]);check(k!==M.g,"o7");const num=k*M.b-k*k-M.d,m=num/(M.g-k);check(Number.isInteger(m),"o7b");const x2=m+M.b-k;
 return OP(`Dla jakiej wartości m liczba ${N(k)} jest pierwiastkiem równania ${M.eq}? Podaj wtedy drugi pierwiastek.`,
 [`Podstawiamy x = ${N(k)}: ${N(k*k)} − (m ${sg(M.b)})·${N(k)} + (${lm(M.g,M.d)}) = 0.`,`Po uporządkowaniu: m·(${N(M.g-k)}) = ${N(num)}, więc m = ${N(m)}.`,`Viète: x₁ + x₂ = m ${sg(M.b)} = ${N(m+M.b)}, więc x₂ = ${N(m+M.b)} − (${N(k)}) = ${N(x2)}.`],
 `m = ${N(m)}, x₂ = ${N(x2)}`,[["Podstawienie pierwiastka do równania.",1],["Rozwiązanie równania liniowego względem m.",1],["Wyznaczenie drugiego pierwiastka z Viète’a.",1]])},6);
regO("r",V,()=>{const M=PM(),m0=M.g*(1-M.d);check(M.D(m0)>0,"o8");const S0=M.S(m0);
 return OP(`Dla równania ${M.eq} wyznacz m, dla którego pierwiastki są liczbami odwrotnymi (x₁·x₂ = 1). Sprawdź warunek Δ > 0.`,
 [`Liczby odwrotne: x₁·x₂ = 1, czyli ${lm(M.g,M.d)} = 1.`,`Stąd m = ${N(m0)}.`,`Suma pierwiastków: x₁ + x₂ = m ${sg(M.b)} = ${N(S0)}. Δ(${N(m0)}) = ${N(M.D(m0))} > 0.`,`Odpowiedź: m = ${N(m0)}.`],
 `m = ${N(m0)}`,[["Zapisanie warunku x₁·x₂ = 1.",1],["Wyznaczenie m.",1],["Sprawdzenie Δ > 0.",1]])},6);
regO("r",V,()=>{const t=RT(0);const v=rsub(rmul(t.S,t.S),rmul([2,1],t.P));
 return OP(`Równanie ${t.eq} ma pierwiastki x₁, x₂. Oblicz x₁² + x₂² bez wyznaczania pierwiastków.`,
 [`Viète: x₁ + x₂ = ${rs(t.S)}, x₁·x₂ = ${rs(t.P)}.`,`x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = (${rs(t.S)})² − 2·(${rs(t.P)}) = ${rs(rmul(t.S,t.S))} − (${rs(rmul([2,1],t.P))}) = ${rs(v)}.`],
 rs(v),[["Odczytanie S i P.",1],["Zapisanie sumy kwadratów przez S i P.",1],["Obliczenie wyniku.",1]])},6);
regO("r",V,()=>{const t=RT(0);const w=rsub(rmul(rmul(t.S,t.S),t.S),rmul([3,1],rmul(t.S,t.P)));
 return OP(`Równanie ${t.eq} ma pierwiastki x₁, x₂. Oblicz x₁³ + x₂³.`,
 [`x₁³ + x₂³ = (x₁ + x₂)³ − 3x₁x₂(x₁ + x₂).`,`x₁ + x₂ = ${rs(t.S)}, x₁x₂ = ${rs(t.P)}.`,`Wynik: (${rs(t.S)})³ − 3·(${rs(t.P)})·(${rs(t.S)}) = ${rs(w)}.`],
 rs(w),[["Wzór na sumę sześcianów.",1],["Odczytanie S i P.",1],["Obliczenie wyniku.",1]])},6);
regO("r",V,()=>{const t=RT(0);const v=rabs(rsub(t.x1,t.x2)),D=rsub(rmul(t.S,t.S),rmul([4,1],t.P));check(rsub(rmul(v,v),D)[0]===0,"o11");
 return OP(`Równanie ${t.eq} ma pierwiastki x₁, x₂. Oblicz |x₁ − x₂| bez wyznaczania pierwiastków.`,
 [`(x₁ − x₂)² = (x₁ + x₂)² − 4x₁x₂ = (${rs(t.S)})² − 4·(${rs(t.P)}) = ${rs(D)}.`,`|x₁ − x₂| = √${rs(D)} = ${rs(v)}.`],
 rs(v),[["Obliczenie kwadratu różnicy.",1],["Wyciągnięcie pierwiastka.",1]])},6);
regO("r",V,()=>{const t=RT(0);const v=rdiv(t.S,t.P);
 return OP(`Równanie ${t.eq} ma pierwiastki x₁, x₂. Oblicz x₁/x₂ + x₂/x₁.`,
 [`x₁/x₂ + x₂/x₁ = (x₁² + x₂²)/(x₁x₂) = ((x₁ + x₂)² − 2x₁x₂)/(x₁x₂).`,`Licznik: (${rs(t.S)})² − 2·(${rs(t.P)}) = ${rs(rsub(rmul(t.S,t.S),rmul([2,1],t.P)))}.`,`Wynik: (${rs(rsub(rmul(t.S,t.S),rmul([2,1],t.P)))}) : (${rs(t.P)}) = ${rs(rdiv(rsub(rmul(t.S,t.S),rmul([2,1],t.P)),t.P))}.`],
 rs(rdiv(rsub(rmul(t.S,t.S),rmul([2,1],t.P)),t.P)),[["Przekształcenie wyrażenia do x₁ + x₂ i x₁x₂.",1],["Obliczenie licznika.",1],["Obliczenie wyniku.",1]])},6);
regO("r",V,()=>{const t=RT(0);const S2=radd(t.S,[6,1]),P2=radd(t.P,radd(rmul([3,1],t.S),[9,1])),e=minEq(S2,P2);
 return OP(`Równanie ${t.eq} ma pierwiastki x₁, x₂. Ułóż równanie kwadratowe o pierwiastkach x₁ + 3 i x₂ + 3 (współczynniki całkowite, a > 0).`,
 [`Nowa suma: (x₁ + 3) + (x₂ + 3) = ${rs(t.S)} + 6 = ${rs(S2)}.`,`Nowy iloczyn: (x₁ + 3)(x₂ + 3) = x₁x₂ + 3(x₁ + x₂) + 9 = ${rs(t.P)} + 3·(${rs(t.S)}) + 9 = ${rs(P2)}.`,`Równanie: x² − (${rs(S2)})x + (${rs(P2)}) = 0; mnożymy przez ${e.k}: ${e.eq}.`],
 e.eq,[["Obliczenie nowej sumy.",1],["Obliczenie nowego iloczynu.",1],["Zapisanie równania z całkowitymi współczynnikami.",1]])},6);
regO("r",V,()=>{const t=RT(0);check(t.P[0]!==0,"o15");const S2=rdiv(t.S,t.P),P2=rdiv([1,1],t.P),e=minEq(S2,P2);
 return OP(`Równanie ${t.eq} ma pierwiastki x₁, x₂. Ułóż równanie kwadratowe o pierwiastkach 1/x₁ i 1/x₂ (współczynniki całkowite, a > 0).`,
 [`Suma odwrotności: 1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) = ${rs(S2)}.`,`Iloczyn odwrotności: 1/(x₁x₂) = ${rs(P2)}.`,`Równanie: x² − (${rs(S2)})x + (${rs(P2)}) = 0; mnożymy przez ${e.k}: ${e.eq}.`],
 e.eq,[["Obliczenie sumy odwrotności.",1],["Obliczenie iloczynu odwrotności.",1],["Zapisanie równania z całkowitymi współczynnikami.",1]])},6);
regO("r",V,()=>{const p=nz(-5,5),q=nz(-5,5);check(p!==q,"o16");const b=-(p+q),c=p*q;
 return OP(`Na rysunku przedstawiono wykres funkcji f(x) = x² + bx + c. Odczytaj miejsca zerowe, a następnie wyznacz b i c oraz wartość wyrażenia x₁² + x₂².${figP(p,q,`Wykres funkcji kwadratowej z miejscami zerowymi ${N(p)} i ${N(q)}`)}`,
 [`Z rysunku: x₁ = ${N(p)}, x₂ = ${N(q)}.`,`Viète: b = −(x₁ + x₂) = ${N(b)}, c = x₁x₂ = ${N(c)}.`,`x₁² + x₂² = (${N(p+q)})² − 2·(${N(c)}) = ${N((p+q)*(p+q)-2*c)}.`],
 `b = ${N(b)}, c = ${N(c)}, x₁² + x₂² = ${N((p+q)*(p+q)-2*c)}`,[["Odczytanie miejsc zerowych z rysunku.",1],["Wyznaczenie b i c z Viète’a.",1],["Obliczenie sumy kwadratów.",1]])},6);
regO("r",V,()=>{const s=nz(-6,6),a0=ri(-5,5),K=s*s-2*a0,D=s*s-4*a0;check(D>0,"o18");
 return OP(`Dla jakiej wartości a suma kwadratów pierwiastków równania x² − (${N(s)})x + a = 0 wynosi ${N(K)}? Sprawdź, czy równanie ma dwa pierwiastki.`,
 [`Viète: x₁ + x₂ = ${N(s)}, x₁·x₂ = a.`,`x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = ${N(s*s)} − 2a = ${N(K)}.`,`Stąd a = ${N(a0)}.`,`Δ = ${N(s)}² − 4·(${N(a0)}) = ${N(D)} > 0, więc pierwiastki są dwa różne.`],
 `a = ${N(a0)}`,[["Zapisanie sumy kwadratów przez S i P.",1],["Wyznaczenie a.",1],["Sprawdzenie Δ > 0.",1]])},6);
regO("r",V,()=>{const M=PM(),m0=pickM(M,-4,4),m1=2*M.g-2*M.b-m0,k=M.S(m0)*M.S(m0)-2*M.P(m0);
 return OP(`Dla równania ${M.eq} wyznacz wszystkie m, dla których (x₁ + x₂)² − 2x₁x₂ = ${N(k)}, i sprawdź Δ > 0.`,
 [`Warunek jest identyczny z sumą kwadratów pierwiastków.`,`Równanie kwadratowe względem m ma pierwiastki m = ${N(m0)} i m = ${N(m1)}.`,`Δ(${N(m0)}) = ${N(M.D(m0))} > 0.`,`Odpowiedź: ${M.D(m1)>0?setTxt(m0,m1):`m = ${N(m0)}`}.`],
 M.D(m1)>0?setTxt(m0,m1):`m = ${N(m0)}`,[["Zapisanie warunku przez m.",1],["Rozwiązanie.",1],["Sprawdzenie Δ > 0.",1]])},6);
regO("r",V,()=>{const M=PM(),A=mset([m=>M.D(m)>0,m=>M.S(m)>0,m=>M.P(m)>0]);check(A.n>0,"o21");
 return OP(`Dla równania ${M.eq} wyznacz m, dla których iloczyn pierwiastków jest dodatni, a pierwiastki są rzeczywiste i różne.`,
 [`Warunki: Δ > 0 oraz x₁·x₂ > 0.`,`x₁·x₂ = ${lm(M.g,M.d)} > 0 ⇔ ${pcond(M)}.`,`Δ > 0 ⇔ m < ${N(M.u)} lub m > ${N(M.v)}.`,`Część wspólna: ${A.txt}.`],
 A.txt,[["Warunek na iloczyn.",1],["Warunek Δ > 0.",1],["Część wspólna.",1]])},6);
regO("r",V,()=>{const M=PM(),k=pk([-3,-2,-1,2,3]);const num=k*M.d-M.b,den=1-k*M.g;check(den!==0&&num%den===0,"o19");const m=num/den;check(M.D(m)>0&&M.P(m)!==0,"o19b");
 const x2=M.S(m)-0;
 return OP(`Dla równania ${M.eq} wyznacz m, dla którego suma odwrotności pierwiastków jest równa ${N(k)}.`,
 [`1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) = (m ${sg(M.b)})/(${lm(M.g,M.d)}).`,`Warunek: m ${sg(M.b)} = ${N(k)}·(${lm(M.g,M.d)}), czyli m·(${N(den)}) = ${N(num)}.`,`Stąd m = ${N(m)}.`,`Sprawdzenie Δ(${N(m)}) = ${N(M.D(m))} > 0 oraz x₁x₂ = ${N(M.P(m))} ≠ 0.`],
 `m = ${N(m)}`,[["Zapisanie sumy odwrotności przez S i P.",1],["Rozwiązanie równania liniowego względem m.",1],["Sprawdzenie warunków Δ > 0 i x₁x₂ ≠ 0.",1]])},6);
})();
