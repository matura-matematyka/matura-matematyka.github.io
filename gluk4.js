/* gluk4.js: układy równań stopnia drugiego (rozszerzenie): prosta i okrąg, dwa okręgi, hiperbola, dwie parabole, układy symetryczne, układ nierówności.
   13 zadań otwartych + 8 zamkniętych. Dane zadań dobierane są tak, aby rozwiązania były liczbami całkowitymi (lista kandydatów liczona przy starcie), a wyniki są sprawdzane w check(). */
(()=>{
const {PL,xm,isSq,gpa,lbl,dots,rt,tbl}=GL;const {K,LT,GT,reg,regC,gp,cnt,sq}=G5;const A="ukl";
const pts=a=>a.map(p=>`(${N(p[0])}, ${N(p[1])})`).join(", ");
const sortP=a=>a.slice().sort((p,q)=>p[0]-q[0]||p[1]-q[1]);
/* układ współrzędnych o jednakowej skali na osiach */
function cpl(x0,x1,y0,y1,fn,alt,w){const P=D.plot({x0,x1,y0,y1,tx:1,ty:1,lx:(x1-x0>14?2:1),ly:(y1-y0>14?2:1),w:w||330,h:w||330,eq:1});P.grid().axes();fn(P);return P.out(alt)}
const circ=(P,cx,cy,r,c,dash)=>P.circ(cx,cy,r,{c:c||K.f,w:2.2,dash:dash});
/* punkty kratowe okręgu o środku (0,0) */
const lat=R2=>{const o=[];const r=Math.floor(Math.sqrt(R2));for(let x=-r;x<=r;x++)for(let y=-r;y<=r;y++)if(x*x+y*y===R2)o.push([x,y]);return o};
const R2s=[25,50,65,85,100,125,130,169];
/* kandydaci: prosta y = kx + m przez dwa punkty kratowe okręgu x²+y²=R2 */
const LC=[];R2s.forEach(R2=>{const P=lat(R2);P.forEach((p,i)=>P.forEach((q,j)=>{if(j<=i||p[0]===q[0])return;const k=(q[1]-p[1])/(q[0]-p[0]);if(!Number.isInteger(k)||Math.abs(k)>3||k===0)return;const m=p[1]-k*p[0];if(Math.abs(m)>14||m===0)return;if(p[1]===0&&q[1]===0)return;LC.push({R2,k,m,p,q})}))});
/* dwa okręgi: x²+y²=R2 oraz (x−a)²+(y−b)²=r2 przez dwa punkty kratowe */
const CC=[];R2s.forEach(R2=>{const P=lat(R2);P.forEach((p,i)=>P.forEach((q,j)=>{if(j<=i)return;for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++){if(a===0&&b===0)continue;const d1=(p[0]-a)**2+(p[1]-b)**2,d2=(q[0]-a)**2+(q[1]-b)**2;if(d1!==d2||d1<4||d1>130)continue;
 const al=2*a,be=2*b,ga=R2+a*a+b*b-d1,g=((u,v)=>{while(v){[u,v]=[v,u%v]}return Math.abs(u)})(((u,v)=>{while(v){[u,v]=[v,u%v]}return Math.abs(u)})(al,be),ga)||1,A1=al/g,B1=be/g,C1=ga/g;if(Math.abs(B1)!==1&&Math.abs(A1)!==1)continue;if(Math.hypot(a,b)>7)continue;CC.push({R2,a,b,r2:d1,p,q,A1,B1,C1})}}))});
/* okrąg + parabola y = x² − k */
const CPB=[];for(let r=3;r<=6;r++)for(let k=-2;k<=5;k++){const Dd=1-4*(k-r*r);if(Dd<0||!isSq(Dd))continue;const s=Math.sqrt(Dd),ys=[(-1-s)/2,(-1+s)/2];const sol=[];let bad=0;ys.forEach(y=>{const t=y+k;if(t<0)bad++;else if(isSq(t)){const x=Math.sqrt(t);sol.push([x,y]);if(x!==0)sol.push([-x,y])}else bad=99});if(bad<99&&sol.length>=3)CPB.push({r,k,ys,sol})}
const fq=(n,d)=>fr(n,d);

/* U1 prosta i okrąg */
reg("r",A,()=>{const c=pk(LC),{R2,k,m,p,q}=c,sol=sortP([p,q]);const a2=1+k*k,b2=2*k*m,c2=m*m-R2;check(sol.every(s=>s[0]*s[0]+s[1]*s[1]===R2&&s[1]===k*s[0]+m)&&b2*b2-4*a2*c2>0,"u1");
 const r=Math.sqrt(R2),fg=cpl(-Math.ceil(r)-1,Math.ceil(r)+1,-Math.ceil(r)-1,Math.ceil(r)+1,P=>{circ(P,0,0,r);P.line(k,m,{c:K.g,w:2.2});dots(P,sol,K.bad)},"Okrąg i prosta z punktami wspólnymi");
 const D=b2*b2-4*a2*c2;
 return{q:`Rozwiąż układ równań: x² + y² = ${R2}, y = ${lf(k,m)}. Podaj interpretację geometryczną rozwiązań.${fg}`,
 s:[`Podstawiamy y = ${lf(k,m)} do pierwszego równania: x² + (${lf(k,m)})² = ${R2}.`,`Po rozwinięciu: ${PL.str([m*m-R2,2*k*m,1+k*k])} = 0.`,`Δ = ${N(D)}, √Δ = ${N(Math.sqrt(D))}.`,`x₁ = ${N(sol[0][0])}, x₂ = ${N(sol[1][0])}.`,`Z równania prostej: y₁ = ${N(sol[0][1])}, y₂ = ${N(sol[1][1])}.`,`Rozwiązania: ${pts(sol)}. Prosta przecina okrąg o środku (0, 0) i promieniu ${rt(R2).includes("√")?"√"+R2:rt(R2)} w tych dwóch punktach (rysunek).`],
 a:pts(sol),sc:mkSc([["Podstawienie do równania okręgu.",1],["Równanie kwadratowe w postaci uporządkowanej.",1],["Odcięte punktów wspólnych.",1],["Rzędne i zapis rozwiązań.",1]])}},3);

/* U2 dwa okręgi: odejmowanie równań */
reg("r",A,()=>{const c=pk(CC),{R2,a,b,r2,p,q,A1,B1,C1}=c,sol=sortP([p,q]);
 const eq2=`(x ${a>0?"−":"+"} ${Math.abs(a)})² + (y ${b>0?"−":"+"} ${Math.abs(b)})² = ${r2}`.replace("(x + 0)","x").replace(/\(x [−+] 0\)/,"x").replace(/\(y [−+] 0\)/,"y");
 const e2=`${a===0?"x²":`(${xm(a)})²`} + ${b===0?"y²":`(${xm(b,"y")})²`} = ${r2}`;
 const line=`${PL.str([0,A1],"x").replace(/^0$/,"")}`;
 const lhs=`${A1===0?"":(A1===1?"x":A1===-1?"−x":N(A1)+"x")}${B1===0?"":(B1>0?(A1===0?"":" + "):(A1===0?"−":" − "))+(Math.abs(B1)===1?"":Math.abs(B1))+"y"}`;
 const useY=Math.abs(B1)===1,yx=useY?x=>(C1-A1*x)/B1:null;
 sol.forEach(s=>check(A1*s[0]+B1*s[1]===C1&&s[0]**2+s[1]**2===R2&&(s[0]-a)**2+(s[1]-b)**2===r2,"u2"));
 const r1=Math.sqrt(R2),rr=Math.sqrt(r2),ext=Math.ceil(Math.max(r1,Math.hypot(a,b)+rr))+1;
 const fg=cpl(-ext,ext,-ext,ext,P=>{circ(P,0,0,r1,K.f);circ(P,a,b,rr,K.g);dots(P,sol,K.bad)},"Dwa okręgi i ich punkty wspólne");
 let sub;if(useY){const yy=B1===1?`y = ${PL.str([C1,-A1],"x")}`:`y = ${PL.str([-C1,A1],"x")}`;sub=yy}else{const xx=A1===1?`x = ${PL.str([C1,-B1],"y")}`:`x = ${PL.str([-C1,B1],"y")}`;sub=xx}
 const subst=useY?(B1===1?[C1,-A1]:[-C1,A1]):(A1===1?[C1,-B1]:[-C1,B1]),vv=useY?"x":"y",ov=useY?"y":"x";
 const quad=useY?PL.add(PL.mul([0,1],[0,1]),PL.mul(subst,subst)):PL.add(PL.mul(subst,subst),PL.mul([0,1],[0,1]));
 const quad2=PL.add(PL.mul([0,1],[0,1]),PL.mul(subst,subst));const q2=PL.add(quad2,[-R2]);
 return{q:`Rozwiąż układ równań: x² + y² = ${R2}, ${e2}. Narysuj (naszkicuj) oba okręgi i zinterpretuj rozwiązania.${fg}`,
 s:[`Pierwszy okrąg: środek (0, 0). Drugi okrąg po rozwinięciu: x² + y² ${a===0?"":(a>0?"− "+2*a+"x":"+ "+(-2*a)+"x")} ${b===0?"":(b>0?"− "+2*b+"y":"+ "+(-2*b)+"y")} ${sg(a*a+b*b)} = ${r2}.`.replace(/ +/g," ").replace(/\+ 0 =/,"="),
  `Odejmujemy od niego pierwsze równanie (x² + y² = ${R2}): ${(a===0?"":(a>0?"−"+2*a+"x":"+"+(-2*a)+"x"))}${b===0?"":(b>0?" − "+2*b+"y":" + "+(-2*b)+"y")} ${sg(a*a+b*b)} = ${N(r2-R2)}.`.replace(/^([^:]*: )\+/,"$1").replace(/ +/g," "),
  `Otrzymujemy równanie prostej (osi potęgowej): ${lhs} = ${N(C1)}.`,`Z niego ${sub}.`,
  `Podstawiamy do x² + y² = ${R2}: ${PL.str(q2,vv)} = 0.`,`Rozwiązania tego równania: ${vv} = ${sol.map(s=>N(useY?s[0]:s[1])).join(" lub ")}.`,`Odpowiadające ${ov}: ${sol.map(s=>N(useY?s[1]:s[0])).join(" oraz ")}. Zatem ${pts(sol)}.`],
 a:pts(sol),sc:mkSc([["Rozwinięcie drugiego równania i odjęcie stronami.",1],["Równanie prostej "+lhs+" = "+C1+".",1],["Podstawienie i równanie kwadratowe.",1],["Rozwiązanie równania.",1],["Obie pary współrzędnych.",1]])}},3);

/* U3 hiperbola xy = p i prosta */
reg("r",A,()=>{let k,x1,x2,p,m,t=0;do{k=pk([1,-1,2]);x1=nz(-4,4);x2=nz(-4,4);p=-k*x1*x2;m=-k*(x1+x2);t++}while((x1===x2||Math.abs(p)>12||Math.abs(m)>8||m===0)&&t<500);
 const f=x=>p/x,g=x=>k*x+m,sol=sortP([[x1,p/x1],[x2,p/x2]]);check(sol.every(s=>Math.abs(s[0]*s[1]-p)<1e-9&&Math.abs(s[1]-g(s[0]))<1e-9),"u3");
 const fg=cpl(-7,7,-7,7,P=>{P.fn(f,{c:K.f,w:2.4});P.line(k,m,{c:K.g,w:2.2});dots(P,sol,K.bad)},"Hiperbola xy = p i prosta");
 return{q:`Rozwiąż układ równań: xy = ${N(p)}, y = ${lf(k,m)}. Zaznaczono wykresy obu równań.${fg}`,
 s:[`Z pierwszego równania x ≠ 0 i y = ${N(p)}/x. Podstawiamy y = ${lf(k,m)} do xy = ${N(p)}: x(${lf(k,m)}) = ${N(p)}.`,`Po wymnożeniu i uporządkowaniu: ${PL.str([-p,m,k])} = 0.`,`Δ = ${nw(m)}² − 4·${nw(k)}·${nw(-p)} = ${N(m*m+4*k*p)}, √Δ = ${N(Math.sqrt(m*m+4*k*p))}.`,`x₁ = ${N(sol[0][0])}, x₂ = ${N(sol[1][0])} (obie liczby są różne od 0).`,`y = ${lf(k,m)}: y₁ = ${N(sol[0][1])}, y₂ = ${N(sol[1][1])}.`,`Rozwiązania: ${pts(sol)}.`],
 a:pts(sol),sc:mkSc([["Podstawienie y = "+lf(k,m)+" do xy = "+N(p)+".",1],["Równanie kwadratowe.",1],["Pierwiastki z uwzględnieniem x ≠ 0.",1],["Obie pary współrzędnych.",1]])}},3);

/* U4 dwie parabole */
reg("r",A,()=>{let x1,x2,b,c,d,e,t=0;do{x1=ri(-3,1);x2=x1+ri(1,4);b=ri(-3,3);c=ri(-3,3);d=b+2*(x1+x2);e=c-2*x1*x2;t++}while((Math.abs(d)>6||Math.abs(e)>8||Math.abs(c+x1*(x1+b))>9||Math.abs(c+x2*(x2+b))>9)&&t<800);
 const f=x=>x*x+b*x+c,g=x=>-x*x+d*x+e,sol=[[x1,f(x1)],[x2,f(x2)]];check(sol.every(s=>Math.abs(g(s[0])-s[1])<1e-9),"u4");
 const fg=gpa(Math.floor(x1-3),Math.ceil(x2+3),[[f,K.f,2.4],[g,K.g,2.4]],P=>{dots(P,sol,K.bad)},"Dwie parabole i ich punkty wspólne",{ymin:-9,ymax:9});
 return{q:`Rozwiąż układ równań: y = ${PL.str([c,b,1])}, y = ${PL.str([e,d,-1])}. Zinterpretuj geometrycznie rozwiązania.${fg}`,
 s:[`Porównujemy prawe strony: ${PL.str([c,b,1])} = ${PL.str([e,d,-1])}.`,`Przenosimy: ${PL.str([c-e,b-d,2])} = 0, dzielimy przez 2: ${PL.str([(c-e)/2,(b-d)/2,1])} = 0.`,`(${xm(x1)})(${xm(x2)}) = 0, więc x = ${N(x1)} lub x = ${N(x2)}.`.replace("(x)(","x(").replace(/^\(/,"("),`y = ${PL.str([c,b,1])}: dla x = ${N(x1)} mamy y = ${N(f(x1))}, dla x = ${N(x2)} mamy y = ${N(f(x2))}.`,`Rozwiązania: ${pts(sol)} – to punkty wspólne obu parabol.`],
 a:pts(sol),sc:mkSc([["Porównanie prawych stron.",1],["Równanie kwadratowe.",1],["Odcięte.",1],["Rzędne i zapis rozwiązań.",1]])}},3);

/* U5 układ symetryczny x + y, xy */
reg("r",A,()=>{let u,v,t=0;do{u=ri(-5,6);v=ri(-5,6);t++}while((u===v||u*v===0||Math.abs(u)+Math.abs(v)>9)&&t<200);const s=u+v,p=u*v,sq2=u*u+v*v,sol=sortP([[u,v],[v,u]]);
 const fg=cpl(-8,8,-8,8,P=>{P.fn(x=>p/x,{c:K.f,w:2.2});P.line(-1,s,{c:K.g,w:2.2});dots(P,sol,K.bad)},"Hiperbola xy = p i prosta x + y = s");
 return{q:`Rozwiąż układ równań: x + y = ${N(s)}, xy = ${N(p)}. Następnie bez rozwiązywania układu podaj wartość wyrażenia x² + y².${fg}`,
 s:[`Liczby x i y są pierwiastkami równania t² − (x + y)t + xy = 0, czyli ${PL.str([p,-s,1],"t")} = 0.`,`Δ = ${nw(s)}² − 4·${nw(p)} = ${N(s*s-4*p)} = ${N(Math.abs(u-v))}².`,`t = ${N(u)} lub t = ${N(v)}. Zatem (x, y) = (${N(u)}, ${N(v)}) lub (x, y) = (${N(v)}, ${N(u)}) (rysunek: prosta przecina hiperbolę w dwóch punktach symetrycznych względem prostej y = x).`,`x² + y² = (x + y)² − 2xy = ${nw(s)}² − 2·${nw(p)} = ${N(sq2)}. Sprawdzenie: ${N(u)}² + ${nw(v)}² = ${N(sq2)}.`],
 a:`${pts(sol)}; x² + y² = ${N(sq2)}`,sc:mkSc([["Układ sprowadzony do równania t² − st + p = 0.",1],["Pierwiastki równania.",1],["Obie pary rozwiązań.",1],["Wartość x² + y² ze wzoru skróconego mnożenia.",1]])}},3);

/* U6 parametr m: prosta y = x + m i okrąg */
reg("r",A,()=>{const r=pk([2,3,4,5]),R2=r*r,th=2*R2,fg=cpl(-r-3,r+3,-r-4,r+4,P=>{circ(P,0,0,r);P.line(1,r,{c:K.bad,w:2});P.line(1,0,{c:K.ok,w:2});P.line(1,-r-3,{c:K.g,w:2})},"Okrąg i proste y = x + m dla trzech wartości m");
 check(cnt(x=>x*x+(x+Math.sqrt(th)-0.001)**2-R2,-9,9)===2&&cnt(x=>x*x+(x+Math.sqrt(th)+0.001)**2-R2,-9,9)===0,"u6");
 return{q:`Dla jakich wartości parametru m układ równań x² + y² = ${R2}, y = x + m ma: a) dwa rozwiązania, b) dokładnie jedno rozwiązanie, c) nie ma rozwiązań? Zinterpretuj wynik na rysunku.${fg}`,
 s:[`Podstawiamy y = x + m: x² + (x + m)² = ${R2}, czyli 2x² + 2mx + m² − ${R2} = 0.`,`Δ = (2m)² − 4·2·(m² − ${R2}) = 4m² − 8m² + ${8*R2} = ${8*R2} − 4m² = 4(${2*R2} − m²).`,`a) Δ ${GT} 0 ⇔ m² ${LT} ${th} ⇔ −√${th} ${LT} m ${LT} √${th} (czyli |m| ${LT} ${rt(th)=== "√"+th?"√"+th:rt(th)}).`,`b) Δ = 0 ⇔ m = ±${rt(th)} (proste styczne do okręgu, czerwona na rysunku dla m = ${r}·… patrz niżej).`,`c) Δ ${LT} 0 ⇔ |m| ${GT} ${rt(th)} (prosta leży poza okręgiem).`,`Zbieżnie z odległością: odległość środka (0, 0) od prostej x − y + m = 0 wynosi |m|/√2 i jest równa promieniowi ${r} dla |m| = ${r}√2.`].map(s=>s.replace(" (czerwona na rysunku dla m = "+r+"·… patrz niżej)","").replace("Zbieżnie z","Zgodnie z").replace(/ \(czerwona[^)]*\)/,"")),
 a:`dwa rozwiązania: |m| ${LT} ${rt(th)}; jedno: m = ±${rt(th)}; brak: |m| ${GT} ${rt(th)}`,sc:mkSc([["Równanie kwadratowe po podstawieniu.",1],["Wyróżnik Δ = 4("+2*R2+" − m²).",1],["Przypadek jednego rozwiązania.",1],["Przypadki dwóch rozwiązań i braku rozwiązań.",1]])}},3);

/* U7 punkty kratowe w obszarze */
reg("r",A,()=>{const r=pk([3,4,5]),s=pk([2,3,4]),R2=r*r,rows=[];let total=0;
 for(let x=-r;x<=r;x++){const ym=Math.floor(Math.sqrt(R2-x*x)+1e-9),lo=Math.max(-ym,x*x-s);const n=ym>=lo?ym-lo+1:0;total+=n;rows.push([x,lo,ym,n])}
 let bf=0;for(let x=-r-1;x<=r+1;x++)for(let y=-r-1;y<=r+1;y++)if(x*x+y*y<=R2&&y>=x*x-s)bf++;check(bf===total,"u7");
 const inn=[],out=[];for(let x=-r;x<=r;x++)for(let y=-r;y<=r;y++)(x*x+y*y<=R2&&y>=x*x-s?inn:out).push([x,y]);
 const fg=cpl(-r-1,r+1,-r-1,r+1,P=>{circ(P,0,0,r);P.fn(x=>x*x-s,{c:K.g,w:2.2});inn.forEach(p=>P.pt(p[0],p[1],"",{c:K.ok,r:3}))},"Obszar spełniający układ nierówności; zielone kropki to punkty kratowe");
 return{q:`Ile punktów o obu współrzędnych całkowitych spełnia układ nierówności: x² + y² ≤ ${R2}, y ≥ x² − ${s}? Zaznaczono okrąg x² + y² = ${R2} oraz parabolę y = x² − ${s}.${fg}`,
 s:[`Dla każdej całkowitej liczby x z przedziału ⟨−${r}, ${r}⟩ liczymy dopuszczalne całkowite y: |y| ≤ √(${R2} − x²) oraz y ≥ x² − ${s}.`,
  ...rows.filter(w=>w[0]>=0).map(w=>`x = ${w[0]}${w[0]>0?` (i x = −${w[0]}, symetrycznie)`:""}: y od ${N(w[1])} do ${N(w[2])}${w[3]>0?`, czyli ${w[3]} ${w[3]===1?"wartość":w[3]<5?"wartości":"wartości"} y.`:" – brak wartości y."}`),
  `Obszar jest symetryczny względem osi OY, więc suma: ${rows.map(w=>w[3]).join(" + ")} = ${total}.`],
 a:`${total} punktów`,sc:mkSc([["Zapis warunków na y dla ustalonego x.",1],["Poprawne liczby punktów dla x ≥ 0.",1],["Uwzględnienie symetrii.",1],["Suma "+total+".",1]])}},3);

/* U8 x² + y² = r², xy = p */
reg("r",A,()=>{const base=[[3,4],[4,3],[5,12],[12,5],[6,8],[8,6],[1,7],[7,1]];let u,v,sg_;const [uu,vv]=pk(base);u=uu;v=vv;const R2=u*u+v*v,p=u*v,s1=u+v,s2=u-v;
 const sol=sortP([[u,v],[v,u],[-u,-v],[-v,-u]]);check(sol.every(s=>s[0]*s[0]+s[1]*s[1]===R2&&s[0]*s[1]===p),"u8");
 const ext=Math.ceil(Math.sqrt(R2))+1;
 const fg=cpl(-ext,ext,-ext,ext,P=>{circ(P,0,0,Math.sqrt(R2));P.fn(x=>p/x,{c:K.g,w:2.2});dots(P,sol,K.bad)},"Okrąg i hiperbola xy = p: cztery punkty wspólne");
 return{q:`Rozwiąż układ równań: x² + y² = ${R2}, xy = ${p}. Wskazówka: policz (x + y)² oraz (x − y)².${fg}`,
 s:[`(x + y)² = x² + y² + 2xy = ${R2} + ${2*p} = ${R2+2*p} = ${s1}², więc x + y = ${s1} lub x + y = −${s1}.`,`(x − y)² = x² + y² − 2xy = ${R2} − ${2*p} = ${R2-2*p} = ${Math.abs(s2)}², więc x − y = ${Math.abs(s2)} lub x − y = −${Math.abs(s2)}.`,`Łączymy cztery możliwości (dodając i odejmując równania stronami): 2x = ±${s1} ± ${Math.abs(s2)}, 2y = ±${s1} ∓ ${Math.abs(s2)}.`,`Otrzymujemy rozwiązania: ${pts(sol)}.`,`Sprawdzenie: xy = ${N(p)} dla każdej pary (iloczyn dodatni – liczby mają ten sam znak). ✓`],
 a:pts(sol),sc:mkSc([["Obliczenie (x + y)² i (x − y)².",1],["Wyznaczenie x + y i x − y (z dwoma znakami).",1],["Rozwiązanie czterech układów liniowych.",1],["Zapis czterech rozwiązań.",1]])}},3);

/* U9 x² − y² i x + y */
reg("r",A,()=>{let x,y;do{x=ri(-6,8);y=ri(-6,8)}while(x+y===0||x===y||Math.abs(x*x-y*y)>60);const s=x+y,d=x-y,t=x*x-y*y;
 return{q:`Rozwiąż układ równań: x² − y² = ${N(t)}, x + y = ${N(s)}.`,
 s:[`Rozkładamy lewą stronę pierwszego równania: x² − y² = (x − y)(x + y).`,`Z drugiego równania x + y = ${N(s)}, więc (x − y)·${nw(s)} = ${N(t)}.`,`Stąd x − y = ${N(t)}/${nw(s)} = ${N(d)} (dzielenie jest możliwe, bo x + y = ${N(s)} ≠ 0).`,`Układ liniowy: x + y = ${N(s)}, x − y = ${N(d)}. Dodajemy stronami: 2x = ${N(s+d)}, x = ${N(x)}.`,`Wtedy y = ${N(s)} − ${nw(x)} = ${N(y)}. Rozwiązanie: (${N(x)}, ${N(y)}).`],
 a:`(${N(x)}, ${N(y)})`,sc:mkSc([["Rozkład x² − y² = (x − y)(x + y).",1],["Wyznaczenie x − y.",1],["Wyznaczenie x.",1],["Wyznaczenie y i odpowiedź.",1]])}},3);

/* U10 prostokąt: przekątna i obwód */
reg("r",A,()=>{const [u,v]=pk([[5,12],[8,15],[6,8],[9,12],[7,24],[12,16]]),d=Math.sqrt(u*u+v*v),s=u+v;check(Number.isInteger(d),"u10");
 const P=G5.gf({A:[0,0],B:[u,0],C:[u,v],D:[0,v]},{w:260,h:200,pad:30,segs:[["A","B"],["B","C"],["C","D"],["D","A"],["A","C",{dash:1,c:K.g}]],txt:[[u/2,0,"a",0,18,K.f],[u,v/2,"b",14,4,K.f],[u/2,v/2,"d",-8,-6,K.g]]});const fg=P.out("Prostokąt o bokach a, b i przekątnej d");
 return{q:`Przekątna prostokąta ma długość ${N(d)}, a jego obwód jest równy ${2*s}. Oblicz długości boków tego prostokąta.${fg}`,
 s:[`Oznaczmy boki a i b. Z twierdzenia Pitagorasa a² + b² = ${N(d)}² = ${N(d*d)}, a z obwodu 2(a + b) = ${2*s}, czyli a + b = ${s}.`,`Wyznaczamy b = ${s} − a i podstawiamy: a² + (${s} − a)² = ${N(d*d)}.`,`${PL.str([s*s-d*d,-2*s,2],"a")} = 0, czyli ${PL.str([(s*s-d*d)/2,-s,1],"a")} = 0.`,`Δ = ${nw(s)}² − 4·${nw((s*s-d*d)/2)} = ${N(s*s-2*(s*s-d*d))} = ${N((v-u)**2)}, √Δ = ${N(v-u)}.`,`a = ${N((s-(v-u))/2)} lub a = ${N((s+(v-u))/2)}; wtedy b = ${N(v)} lub b = ${N(u)}.`,`Boki prostokąta mają długości ${N(u)} i ${N(v)} (para (a, b) w obu kolejnościach opisuje ten sam prostokąt).`],
 a:`${N(u)} i ${N(v)}`,sc:mkSc([["Układ a² + b² = "+N(d*d)+", a + b = "+s+".",1],["Podstawienie i równanie kwadratowe.",1],["Rozwiązanie równania.",1],["Długości boków.",1]])}},3);

/* U11 okrąg i parabola */
reg("r",A,()=>{const c=pk(CPB),{r,k,ys,sol}=c;const R2=r*r;check(sol.every(s=>s[0]*s[0]+s[1]*s[1]===R2&&s[1]===s[0]*s[0]-k),"u11");
 const ext=r+1,fg=cpl(-ext,ext,-ext,ext,P=>{circ(P,0,0,r);P.fn(x=>x*x-k,{c:K.g,w:2.2});dots(P,sol,K.bad)},"Okrąg i parabola z punktami wspólnymi");const ss=sortP(sol);
 return{q:`Rozwiąż układ równań: x² + y² = ${R2}, y = x² ${k<0?"+":"−"} ${Math.abs(k)}${k===0?"":""}. Zinterpretuj wynik.${fg}`.replace(" − 0","").replace("x² + −","x² − "),
 s:[`Z drugiego równania x² = y ${sg(k)}. Podstawiamy do pierwszego: y ${sg(k)} + y² = ${R2}.`.replace(/ \+ 0 \+/,"+").replace("y  +","y +"),`Porządkujemy: ${PL.str([k-R2,1,1],"y")} = 0.`,`Δ = 1 − 4·${nw(k-R2)} = ${N(1-4*(k-R2))}, √Δ = ${N(Math.sqrt(1-4*(k-R2)))}, więc y = ${N(ys[0])} lub y = ${N(ys[1])}.`,
  ...ys.map(y=>y+k<0?`Dla y = ${N(y)} mamy x² = ${N(y+k)} ${LT} 0 – brak rozwiązań rzeczywistych.`:y+k===0?`Dla y = ${N(y)} mamy x² = 0, więc x = 0: rozwiązanie (0, ${N(y)}).`:`Dla y = ${N(y)} mamy x² = ${N(y+k)}, więc x = ${N(Math.sqrt(y+k))} lub x = −${N(Math.sqrt(y+k))}: rozwiązania (${N(Math.sqrt(y+k))}, ${N(y)}) i (−${N(Math.sqrt(y+k))}, ${N(y)}).`),`Wszystkie rozwiązania: ${pts(ss)} (${ss.length} punkty wspólne okręgu i paraboli).`],
 a:pts(ss),sc:mkSc([["Podstawienie x² = y "+(k<0?"+ "+(-k):"− "+k)+" do równania okręgu.",1],["Równanie kwadratowe względem y.",1],["Wartości y.",1],["Wyznaczenie x i odrzucenie y, dla którego x² < 0 (jeśli takie jest).",1]])}},3);

/* U12 dwa okręgi: liczba rozwiązań w zależności od r */
reg("r",A,()=>{const R=pk([2,3,4]),d=pk([3,4,5,6].filter(v=>v!==R)),r1=Math.abs(R-d),r2=R+d;
 const num=r=>cnt(x=>0,0,0);const nsol=r=>r<r1||r>r2?0:(r===r1||r===r2)?1:2;
 const ext=Math.ceil(Math.max(R,d+r2/2))+2,fg=cpl(-R-1,d+R+2,-R-3,R+3,P=>{circ(P,0,0,R);circ(P,d,0,r1+(r2-r1)/2,K.g,1);circ(P,d,0,r1,K.ok,0);P.pt(0,0,"O₁",{c:K.f,dx:-4,dy:-8,a:"end"});P.pt(d,0,"O₂",{c:K.g,dx:6,dy:-8})},"Okrąg o środku O₁ i trzy okręgi o środku O₂");
 return{q:`Dane są okręgi o₁: x² + y² = ${R*R} oraz o₂: (x − ${d})² + y² = r², gdzie r ${GT} 0. Wyznacz liczbę rozwiązań układu równań tych okręgów w zależności od r.${fg}`,
 s:[`Środki okręgów: O₁ = (0, 0), O₂ = (${d}, 0), odległość środków |O₁O₂| = ${d}, promienie ${R} i r.`,`Okręgi mają wspólny punkt, gdy |${R} − r| ≤ ${d} ≤ ${R} + r (nierówność trójkąta dla odległości środków).`,`${d} ≤ ${R} + r ⇔ r ≥ ${d-R}. Warunek |${R} − r| ≤ ${d} ⇔ −${d} ≤ ${R} − r ≤ ${d} ⇔ r ≤ ${R+d} (oraz r ≥ ${R-d}, co dla r ${GT} 0 jest spełnione, gdy ${R-d<=0?"zawsze":"r ≥ "+(R-d)}).`,`Styczność zewnętrzna: ${R} + r = ${d} ⇒ r = ${d-R}${d-R<=0?" (niemożliwe)":""}; styczność wewnętrzna: |${R} − r| = ${d} ⇒ r = ${R+d}${R-d>0?` lub r = ${R-d}`:""}.`,`Wynik: ${(()=>{const L=[];L.push(`r ${LT} ${r1}: 0 rozwiązań`);L.push(`r = ${r1}: 1 rozwiązanie`);L.push(`${r1} ${LT} r ${LT} ${r2}: 2 rozwiązania`);L.push(`r = ${r2}: 1 rozwiązanie`);L.push(`r ${GT} ${r2}: 0 rozwiązań`);return L.join("; ")})()}.`],
 a:`r < ${r1}: 0; r = ${r1}: 1; ${r1} < r < ${r2}: 2; r = ${r2}: 1; r > ${r2}: 0`,sc:mkSc([["Odległość środków i warunek istnienia punktu wspólnego.",1],["Styczność zewnętrzna i wewnętrzna.",1],["Przedział dwóch rozwiązań.",1],["Przedziały braku rozwiązań i pełna odpowiedź.",1]])}},3);

/* U13 styczne do okręgu z punktu zewnętrznego (układ: okrąg i prosta z parametrem) */
const TG=[];for(let r=2;r<=5;r++)for(let x0=-8;x0<=8;x0++)for(let y0=-8;y0<=8;y0++){const L2=x0*x0+y0*y0-r*r;if(L2<=0||!isSq(L2)||x0*x0===r*r||x0===0||y0===0)continue;const L=Math.sqrt(L2),den=x0*x0-r*r;const k1=[x0*y0-r*L,den],k2=[x0*y0+r*L,den];const ok=([n,d])=>Math.abs(d)<=16&&true;TG.push({r,x0,y0,L,k1,k2,den})}
reg("r",A,()=>{const t=pk(TG),{r,x0,y0,L,k1,k2,den}=t,ks=[k1[0]/den,k2[0]/den];const sd=den<0?-1:1,dd=Math.abs(den),lineS=(n0)=>{const n=n0*sd,den=dd,y0d=y0;const sl=n===0?"":(n===den?"x":(n===-den?"−x":(n%den===0?N(n/den)+"x":"("+fr(n,den)+")x")));const bn=y0*den-n*x0;const bs=bn===0?"":(bn%den===0?N(Math.abs(bn/den)):fr(Math.abs(bn),den));return "y = "+(sl===""?(bn<0?"−":"")+(bs||"0"):sl+(bs===""?"":(bn<0?" − ":" + ")+bs))};const lines=[k1[0],k2[0]].map(n=>lineS(n));check(ks.every(k=>Math.abs(Math.abs(y0-k*x0)/Math.sqrt(1+k*k)-r)<1e-9),"u13");
 const ext=Math.ceil(Math.max(Math.abs(x0),Math.abs(y0),r))+1,fg=cpl(-ext,ext,-ext,ext,P=>{circ(P,0,0,r);ks.forEach((k,i)=>P.line(k,y0-k*x0,{c:[K.g,K.ok][i],w:2}));P.pt(x0,y0,"P",{c:K.bad,dx:8,dy:-8})},"Okrąg, punkt P i dwie styczne");
 return{q:`Z punktu P = (${N(x0)}, ${N(y0)}) poprowadzono do okręgu x² + y² = ${r*r} dwie styczne. Wyznacz ich równania. Wskazówka: prosta y = k(${xm(x0)}) ${sg(y0)} jest styczna do okręgu, gdy układ równań prostej i okręgu ma dokładnie jedno rozwiązanie (albo gdy odległość środka od prostej jest równa ${r}).`.replace(`k(${xm(x0)}) ${sg(y0)}`,`k(${xm(x0)})${sg(y0)}`),
 s:[`Prosta przez P: y − ${nw(y0)} = k(${xm(x0)}), czyli kx − y + (${N(y0)} − ${nw(x0)}k) = 0.`,
  `Odległość środka (0, 0) od prostej kx − y + (${N(y0)} − ${nw(x0)}k) = 0 ma być równa ${r}: |${N(y0)} − ${nw(x0)}k|/√(k² + 1) = ${r}.`,`Podnosimy do kwadratu: (${N(y0)} − ${nw(x0)}k)² = ${r*r}(k² + 1), czyli ${PL.str([y0*y0-r*r,-2*x0*y0,x0*x0-r*r],"k")} = 0.`,`Δ = ${N(4*x0*x0*y0*y0-4*(x0*x0-r*r)*(y0*y0-r*r))} = (${N(2*r*L)})², więc k = (${N(2*x0*y0)} ± ${N(2*r*L)})/${nw(2*den)} = ${fr(k1[0]*sd,dd)} lub k = ${fr(k2[0]*sd,dd)}.`,`Styczne: ${lines.join(" oraz ")}.`],
 a:lines.join("; "),sc:mkSc([["Równanie prostej przez P z parametrem k.",1],["Warunek styczności (odległość = "+r+" lub Δ = 0).",1],["Równanie kwadratowe względem k.",1],["Obie wartości k i równania stycznych.",1]])}},2);

/* ===== zamknięte (R) ===== */
regC("r",A,()=>{const {R2,k,m,p,q}=pk(LC),sol=sortP([p,q]);return{q:`Układ równań x² + y² = ${R2}, y = ${lf(k,m)} ma rozwiązania`,a:pts(sol).replace(/\), \(/,") i ("),w:[pts([[sol[0][0],-sol[0][1]],sol[1]]).replace(/\), \(/,") i ("),pts([[-sol[0][0],sol[0][1]],[-sol[1][0],sol[1][1]]]).replace(/\), \(/,") i ("),pts([[sol[0][1],sol[0][0]],[sol[1][1],sol[1][0]]]).replace(/\), \(/,") i (")],s:[`x² + (${lf(k,m)})² = ${R2} ⇒ ${PL.str([m*m-R2,2*k*m,1+k*k])} = 0.`,`x = ${N(sol[0][0])} lub x = ${N(sol[1][0])}, a y = ${lf(k,m)}: y = ${N(sol[0][1])} oraz y = ${N(sol[1][1])}.`]}});
regC("r",A,()=>{const r=pk([2,3,4,5]),th=2*r*r,case_=pk([0,1,2]);const m=case_===2?pk([1,2]):case_===1?null:r*2;return{q:`Układ równań x² + y² = ${r*r}, y = x + m ma dokładnie jedno rozwiązanie wtedy i tylko wtedy, gdy`,a:`m = ${r}√2 lub m = −${r}√2`,w:[`m = ${r} lub m = −${r}`,`m = ${r*r}√2`,`m ${GT} ${r}√2`],s:[`2x² + 2mx + m² − ${r*r} = 0, Δ = 4(${th} − m²).`,`Δ = 0 ⇔ m² = ${th} ⇔ m = ±√${th} = ±${r}√2.`]}});
regC("r",A,()=>{let u,v,t=0;do{u=ri(-5,6);v=ri(-5,6);t++}while((u===v||u*v===0||Math.abs(u)+Math.abs(v)>9)&&t<200);const s=u+v,p=u*v;return{q:`Liczby x i y spełniają układ x + y = ${N(s)}, xy = ${N(p)}. Wartość wyrażenia x² + y² jest równa`,a:s*s-2*p,w:[s*s,s*s+2*p,s*s-p,2*p],s:[`x² + y² = (x + y)² − 2xy.`,`= ${nw(s)}² − 2·${nw(p)} = ${N(s*s)} ${p<0?"+":"−"} ${Math.abs(2*p)} = ${N(s*s-2*p)}.`]}});
regC("r",A,()=>{let k,x1,x2,p,m,t=0;do{k=pk([1,-1,2]);x1=nz(-4,4);x2=nz(-4,4);p=-k*x1*x2;m=-k*(x1+x2);t++}while((x1===x2||Math.abs(p)>12||m===0)&&t<500);return{q:`Suma odciętych wszystkich rozwiązań układu xy = ${N(p)}, y = ${lf(k,m)} jest równa`,a:x1+x2,w:[x1*x2,-(x1+x2),x2-x1,x1+x2+1],s:[`x(${lf(k,m)}) = ${N(p)} ⇒ ${PL.str([-p,m,k])} = 0.`,`Suma pierwiastków: −${nw(m)}/${nw(k)} = ${N(x1+x2)}.`]}});
regC("r",A,()=>{const R=pk([2,3,4]),d=pk([3,4,5,6].filter(v=>v!==R)),r1=Math.abs(R-d),r2=R+d;const r=r1+(r2-r1)/2;return{q:`Okręgi x² + y² = ${R*R} oraz (x − ${d})² + y² = ${r*r} mają`,a:Number.isInteger(r)?"dwa punkty wspólne":"dwa punkty wspólne",w:["jeden punkt wspólny","trzy punkty wspólne","brak punktów wspólnych"],s:[`Odległość środków wynosi ${d}, promienie ${R} i ${N(r)}.`,`|${R} − ${N(r)}| = ${N(Math.abs(R-r))} ${LT} ${d} ${LT} ${R} + ${N(r)} = ${N(R+r)}, więc okręgi przecinają się w dwóch punktach.`]}});
regC("r",A,()=>{const {r,k,ys,sol}=pk(CPB);return{q:`Liczba rozwiązań układu równań x² + y² = ${r*r}, y = x² ${k<0?"+":"−"} ${Math.abs(k)||0} jest równa`.replace(" − 0",""),a:sol.length,w:[sol.length+1,sol.length+2,Math.max(0,sol.length-1)],s:[`Z x² = y ${sg(k)}: ${PL.str([k-r*r,1,1],"y")} = 0 ⇒ y = ${N(ys[0])} lub y = ${N(ys[1])}.`,`Dla każdego y sprawdzamy x² = y ${sg(k)}: ${ys.map(y=>`y = ${N(y)}: x² = ${N(y+k)}`).join("; ")}.`,`Łącznie ${sol.length} rozwiązań.`]}});
regC("r",A,()=>{let x,y;do{x=ri(-6,8);y=ri(-6,8)}while(x+y===0||x===y||Math.abs(x*x-y*y)>60);return{q:`Rozwiązaniem układu równań x² − y² = ${N(x*x-y*y)}, x + y = ${N(x+y)} jest para`,a:`(${N(x)}, ${N(y)})`,w:[`(${N(y)}, ${N(x)})`,`(${N(-x)}, ${N(-y)})`,`(${N(x+1)}, ${N(y-1)})`],s:[`(x − y)(x + y) = ${N(x*x-y*y)}, x + y = ${N(x+y)} ⇒ x − y = ${N(x-y)}.`,`x = ${N(x)}, y = ${N(y)}.`]}});
regC("r",A,()=>{const R2=pk([25,50,100,169]);const P=lat(R2);const k=pk([1,2]);return{q:`Prosta x = 0 ma z okręgiem x² + y² = ${R2} dokładnie`,a:"dwa punkty wspólne",w:["jeden punkt wspólny","cztery punkty wspólne","brak punktów wspólnych"],s:[`Podstawiamy x = 0: y² = ${R2}, więc y = ±${N(Math.sqrt(R2))}.`,`Dwa rozwiązania: (0, ${N(Math.sqrt(R2))}) i (0, −${N(Math.sqrt(R2))}).`]}});
})();
