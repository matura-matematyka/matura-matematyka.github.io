/* gprz.js: przekroje brył (podstawa: 12, rozszerzenie: 12): rzut aksonometryczny, wyróżniony przekrój, obliczenia i punktacja.
   Przekrój wielościanu liczony jest z równania płaszczyzny (G5.section), a pole z iloczynów wektorowych, więc rysunek i wynik zgadzają się z danymi.
   Bryły obrotowe rysowane są w rzucie ortogonalnym (G5.orth). */
(()=>{
const {K,LT,GT,reg,regC,poly3,section,area3,dist3,fR,fV,sub3,cr,dt,nm,near,V2,SN,CS,orth}=G5;
const T="prz",PI=Math.PI,ok=(c,m)=>check(c,m);
const ptsC=(n,r,cx,cy,z,a0,a1)=>{const o=[];for(let i=0;i<=n;i++){const t=a0+(a1-a0)*i/n;o.push([cx+r*Math.cos(t),cy+r*Math.sin(t),z])}return o};
const pi=(x,s)=>x===1?"π":`${x}π`;
const F4=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];
const boxV=(a,b,c)=>[[0,0,0],[a,0,0],[a,b,0],[0,b,0],[0,0,c],[a,0,c],[a,b,c],[0,b,c]];
const BN=["A","B","C","D","A₁","B₁","C₁","D₁"];
const ang3=(n1,n2)=>Math.acos(Math.abs(dt(n1,n2))/(nm(n1)*nm(n2)))*180/PI;
/* rejestracja pary: otwarte (3 warianty) i zamknięte (jeśli jest o.c) */
function S3(L,gen,closed){reg(L,T,()=>{const o=gen();return{q:o.q+o.fq,s:o.s,a:o.a,sc:o.sc}},3);if(closed)regC(L,T,()=>{const o=gen();return{q:o.c.q+o.fq,a:o.c.a,w:o.c.w,s:o.s.map(x=>x.replace(/<span class="fig">[\s\S]*?<\/span>/g,""))}})}
const sc=(...a)=>mkSc(a.map(x=>[x,1]));
const dg=(n)=>n===1?"":n;
/* wyniki jako napisy: radykały uproszczone */
const rt=(n)=>fR(1,1,n);

/* ================= bryły obrotowe (rzut ortogonalny) ================= */
function roundBase(pts,w,h){const P=D.geo(pts,{w:w||340,h:h||270,pad:30});return P}
const seg2=(P,a,b,q)=>P.seg(a[0],a[1],b[0],b[1],q);
function arc(P,pts3,q){const p=pts3.map(p=>orth(...p));P.poly(p,Object.assign({open:1,fill:"none"},q))}
function cylS(r,H,secFn,o){o=o||{};const n=90,tp=ptsC(n,r,0,0,H,0,2*PI),bf=ptsC(n,r,0,0,0,PI,2*PI),bb=ptsC(n,r,0,0,0,0,PI);
 const all=[...tp,...bf,...bb].map(p=>orth(...p));(o.extra||[]).forEach(p=>all.push(orth(...p)));
 const P=D.geo(all,{w:o.w||340,h:o.h||280,pad:28});
 if(secFn)secFn(P,"back");
 arc(P,bb,{c:K.ax,dash:1,w:1.3});arc(P,bf,{c:K.f,w:2});arc(P,tp,{c:K.f,w:2});
 [-r,r].forEach(x=>seg2(P,orth(x,0,0),orth(x,0,H),{c:K.f,w:2}));
 if(secFn)secFn(P,"front");
 return P}
function coneS(r,H,secFn,o){o=o||{};const n=90,bf=ptsC(n,r,0,0,0,PI,2*PI),bb=ptsC(n,r,0,0,0,0,PI);
 const yh=H*CS,rs=r*SN,yt=rs*rs/yh,xt=r*Math.sqrt(Math.max(0,1-yt*yt/(rs*rs)));
 const all=[...bf,...bb].map(p=>orth(...p));all.push([0,yh]);(o.extra||[]).forEach(p=>all.push(orth(...p)));
 const P=D.geo(all,{w:o.w||340,h:o.h||280,pad:28});
 if(secFn)secFn(P,"back");
 arc(P,bb,{c:K.ax,dash:1,w:1.3});arc(P,bf,{c:K.f,w:2});
 [[-xt,yt],[xt,yt]].forEach(t=>seg2(P,[0,yh],t,{c:K.f,w:2}));
 if(secFn)secFn(P,"front");
 return P}
function sphS(R,secFn,o){o=o||{};const n=90,ef=ptsC(n,R,0,0,0,PI,2*PI),eb=ptsC(n,R,0,0,0,0,PI);
 const P=D.geo([[-R,-R],[R,R]],{w:o.w||320,h:o.h||290,pad:26});
 P.circ(0,0,R,{w:2});arc(P,eb,{c:K.ax,dash:1,w:1.3});arc(P,ef,{c:K.f,w:1.6});
 if(secFn)secFn(P);return P}

/* ================= PODSTAWA ================= */
/* P1 prostopadłościan: przekrój ACC₁A₁ */
const gP1=()=>{const t=pk([[3,4],[4,3],[6,8],[8,6],[5,12],[12,5]]),a=t[0],b=t[1],c=pk([2,3,4,6,8,9,10,12]);const V=boxV(a,b,c),sec=section(V,F4,V[0],V[2],V[4]);ok(sec.length===4,"pp1");
 const d=Math.sqrt(a*a+b*b),S=d*c,Dg=Math.sqrt(a*a+b*b+c*c);ok(near(area3(sec),S,1e-6),"pp1a");
 const fq=poly3(V,F4,{names:BN,sec,dims:[[0,1,String(a)],[1,2,String(b),-14],[1,5,String(c)]]}).out("Prostopadłościan z przekrojem ACC₁A₁");
 const Dn=a*a+b*b+c*c;
 return{fq,q:`Prostopadłościan ABCDA₁B₁C₁D₁ ma krawędzie |AB| = ${a}, |BC| = ${b} i |AA₁| = ${c}. Płaszczyzna przechodząca przez krawędź AA₁ i wierzchołek C przecina prostopadłościan (przekrój ACC₁A₁ – rysunek). Oblicz pole tego przekroju oraz długość jego przekątnej.`,
 s:[`Przekrój ACC₁A₁ jest prostokątem: jego boki to przekątna podstawy AC oraz krawędź boczna CC₁ = ${c}.`,`Z twierdzenia Pitagorasa w podstawie: |AC| = √(${a}² + ${b}²) = √${a*a+b*b} = ${N(d)}.`,`Pole przekroju: P = |AC|·|CC₁| = ${N(d)}·${c} = ${N(S)}.`,`Przekątna przekroju jest przekątną prostopadłościanu: |AC₁| = √(|AC|² + |CC₁|²) = √(${a*a+b*b} + ${c*c}) = √${Dn}${(()=>{const t=Number.isInteger(Math.sqrt(Dn))?String(Math.sqrt(Dn)):rt(Dn);return t==="√"+Dn?"":" = "+t})()}.`],
 a:`P = ${N(S)}, przekątna = ${Number.isInteger(Math.sqrt(Dn))?Math.sqrt(Dn):rt(Dn)}`,sc:sc("Stwierdzenie, że przekrój jest prostokątem o bokach AC i CC₁.","Obliczenie |AC| z twierdzenia Pitagorasa.","Obliczenie pola przekroju.","Obliczenie długości przekątnej przekroju."),
 c:{q:`Prostopadłościan ABCDA₁B₁C₁D₁ ma krawędzie |AB| = ${a}, |BC| = ${b} i |AA₁| = ${c}. Pole przekroju ACC₁A₁ (rysunek) jest równe`,a:N(S),w:[N(a*c),N(b*c),N((a+b)*c)]}}};
S3("p",gP1,true);

/* P2 sześcian: przekrój ABC₁D₁ */
const gP2=()=>{const a=ri(3,9),V=boxV(a,a,a),sec=section(V,F4,V[0],V[1],V[6]);ok(sec.length===4&&near(area3(sec),a*a*Math.sqrt(2),1e-6),"pp2");
 const fq=poly3(V,F4,{names:BN,sec,dims:[[0,1,String(a)]]}).out("Sześcian z przekrojem ABC₁D₁");
 return{fq,q:`Krawędź sześcianu ABCDA₁B₁C₁D₁ ma długość ${a}. Płaszczyzna przechodząca przez krawędź AB i wierzchołek C₁ przecina sześcian (rysunek). Oblicz pole i obwód przekroju oraz miarę kąta nachylenia płaszczyzny przekroju do płaszczyzny podstawy.`,
 s:[`Płaszczyzna zawiera AB i C₁, więc zawiera też D₁ (bo C₁D₁ ∥ AB). Przekrój to czworokąt ABC₁D₁; ma boki AB ∥ D₁C₁ równe ${a} oraz AD₁ ∥ BC₁, więc jest równoległobokiem. Ponieważ AB ⟂ BC₁ (AB ⟂ ścianie BCC₁B₁), jest prostokątem.`,`|BC₁| jest przekątną ściany: |BC₁| = ${a}√2. Zatem przekrój ma wymiary ${a} × ${a}√2.`,`Pole: P = ${a}·${a}√2 = ${fR(a*a,1,2)}. Obwód: 2·${a} + 2·${a}√2 = ${2*a}(1 + √2).`,`Kąt nachylenia płaszczyzny przekroju do podstawy to kąt między krawędzią BC (w podstawie, prostopadłą do AB) i BC₁ (w przekroju, prostopadłą do AB): w trójkącie BCC₁ jest |BC| = |CC₁| = ${a}, więc ten kąt ma miarę 45°.`],
 a:`P = ${fR(a*a,1,2)}, obwód = ${2*a}(1 + √2), kąt 45°`,sc:sc("Uzasadnienie, że przekrój jest prostokątem ABC₁D₁ i wyznaczenie jego wymiarów.","Obliczenie pola przekroju.","Obliczenie obwodu przekroju.","Wyznaczenie kąta nachylenia płaszczyzny przekroju do podstawy (45°)."),
 c:{q:`Krawędź sześcianu ABCDA₁B₁C₁D₁ ma długość ${a}. Pole przekroju sześcianu płaszczyzną ABC₁D₁ (rysunek) jest równe`,a:fR(a*a,1,2),w:[N(a*a),fR(a*a,1,3),fR(a*a,2,2)]}}};
S3("p",gP2,true);

/* P3 sześcian: przekrój AB₁D₁ */
const gP3=()=>{const a=pk([2,4,6,8,10]),V=boxV(a,a,a),sec=section(V,F4,V[0],V[5],V[7]);ok(sec.length===3&&near(area3(sec),a*a*Math.sqrt(3)/2,1e-6),"pp3");
 const fq=poly3(V,F4,{names:BN,sec,dims:[[0,1,String(a)]]}).out("Sześcian z przekrojem AB₁D₁");
 return{fq,q:`Krawędź sześcianu ABCDA₁B₁C₁D₁ ma długość ${a}. Płaszczyzna przechodząca przez wierzchołki A, B₁ i D₁ przecina sześcian (rysunek). Wykaż, że przekrój jest trójkątem równobocznym, i oblicz jego pole.`,
 s:[`Odcinki AB₁, AD₁ i B₁D₁ są przekątnymi ścian sześcianu (odpowiednio ściany ABB₁A₁, ADD₁A₁ i A₁B₁C₁D₁).`,`Przekątna ściany ma długość ${a}√2, więc |AB₁| = |AD₁| = |B₁D₁| = ${a}√2: trójkąt AB₁D₁ jest równoboczny.`,`Pole trójkąta równobocznego o boku s: P = s²√3/4. Tu s² = ${2*a*a}, więc P = ${2*a*a}·√3/4 = ${fR(a*a,2,3)}.`],
 a:`P = ${fR(a*a,2,3)}`,sc:sc("Zauważenie, że boki przekroju są przekątnymi ścian.","Wykazanie równości boków (trójkąt równoboczny) i długości boku ${a}√2.".replace("${a}",a),"Obliczenie pola przekroju."),
 c:{q:`Krawędź sześcianu ABCDA₁B₁C₁D₁ ma długość ${a}. Pole przekroju sześcianu płaszczyzną AB₁D₁ (rysunek) jest równe`,a:fR(a*a,2,3),w:[fR(a*a,1,3),fR(a*a,4,3),fR(a*a,2,2)]}}};
S3("p",gP3,true);

/* P4 prostopadłościan: przekrój ABKL, K,L środki CC₁, DD₁ */
const gP4=()=>{const t=pk([[3,8],[4,6],[6,16],[12,10],[5,24],[8,12]]),b=t[0],c=t[1],a=ri(3,8),ell=Math.sqrt(b*b+c*c/4);ok(Number.isInteger(ell),"pp4i");
 const V=boxV(a,b,c),Kp=[a,b,c/2],sec=section(V,F4,V[0],V[1],Kp);ok(sec.length===4&&near(area3(sec),a*ell,1e-6),"pp4");
 const fq=poly3(V,F4,{names:BN,sec,secNames:[[Kp,"K",10,0],[[0,b,c/2],"L",-10,0]],dims:[[0,1,String(a)],[1,2,String(b),-14],[1,5,String(c)]]}).out("Prostopadłościan z przekrojem ABKL");
 const tg=fr(c,2*b);
 return{fq,q:`Prostopadłościan ABCDA₁B₁C₁D₁ ma krawędzie |AB| = ${a}, |BC| = ${b} i |BB₁| = ${c}. Punkty K i L są środkami krawędzi CC₁ i DD₁. Płaszczyzna ABK przecina prostopadłościan (przekrój ABKL – rysunek). Oblicz pole przekroju i tangens kąta nachylenia płaszczyzny przekroju do płaszczyzny podstawy.`,
 s:[`Odcinek KL łączy środki krawędzi CC₁ i DD₁, więc KL ∥ CD ∥ AB oraz |KL| = ${a}. Przekrój ABKL jest prostokątem (AB ⟂ ścianie BCC₁B₁, więc AB ⟂ BK).`,`|CK| = ½|CC₁| = ${c/2}. Z twierdzenia Pitagorasa w trójkącie BCK: |BK| = √(${b}² + ${c/2}²) = √${b*b+c*c/4} = ${ell}.`,`Pole przekroju: P = |AB|·|BK| = ${a}·${ell} = ${a*ell}.`,`Kąt nachylenia płaszczyzny przekroju do podstawy to kąt KBC (BC ⟂ AB i BK ⟂ AB). W trójkącie prostokątnym BCK: tg∠KBC = |CK|/|BC| = ${c/2}/${b} = ${tg}.`],
 a:`P = ${a*ell}, tgα = ${tg}`,sc:sc("Uzasadnienie, że przekrój jest prostokątem ABKL i |KL| = |AB|.","Obliczenie |BK| z twierdzenia Pitagorasa.","Obliczenie pola przekroju.","Wyznaczenie tangensa kąta nachylenia."),
 c:{q:`Prostopadłościan ABCDA₁B₁C₁D₁ ma krawędzie |AB| = ${a}, |BC| = ${b} i |BB₁| = ${c}. K i L są środkami krawędzi CC₁ i DD₁. Pole przekroju ABKL (rysunek) jest równe`,a:N(a*ell),w:[N(a*(b+c/2)),N(a*b),N(a*c/2*ell/b)].filter(x=>x!==N(a*ell))}}};
S3("p",gP4,true);

/* P5 graniastosłup prawidłowy trójkątny: przekrój ABC₁ */
const prismV=(n,a,H)=>{let B;if(n===3)B=[[0,0],[a,0],[a/2,a*Math.sqrt(3)/2]];else B=[[-a/2,-a*Math.sqrt(3)/2],[a/2,-a*Math.sqrt(3)/2],[a,0],[a/2,a*Math.sqrt(3)/2],[-a/2,a*Math.sqrt(3)/2],[-a,0]];
 const V=[...B.map(p=>[p[0],p[1],0]),...B.map(p=>[p[0],p[1],H])],F=[B.map((_,i)=>i),B.map((_,i)=>i+n)];B.forEach((_,i)=>F.push([i,(i+1)%n,(i+1)%n+n,i+n]));return{V,F}};
const gP5=()=>{const a=pk([4,6,8,10]),H=ri(2,8),{V,F}=prismV(3,a,H),sec=section(V,F,V[0],V[1],V[5]);const h=Math.sqrt(H*H+3*a*a/4),S=a*h/2;ok(sec.length===3&&near(area3(sec),S,1e-6),"pp5");
 const fq=poly3(V,F,{names:["A","B","C","A₁","B₁","C₁"],sec,dims:[[0,1,String(a)],[1,4,String(H),-13]]}).out("Graniastosłup prawidłowy trójkątny z przekrojem ABC₁");
 const hh=4*H*H+3*a*a,areaS=fR(a,4,hh),tg=fR(2*H,3*a,3);
 return{fq,q:`Podstawą graniastosłupa prawidłowego trójkątnego ABCA₁B₁C₁ jest trójkąt równoboczny o boku ${a}, a wysokość graniastosłupa jest równa ${H}. Płaszczyzna przechodząca przez krawędź AB i wierzchołek C₁ przecina graniastosłup (rysunek). Oblicz pole przekroju oraz tangens kąta nachylenia płaszczyzny przekroju do płaszczyzny podstawy.`,
 s:[`Przekrój ABC₁ jest trójkątem równoramiennym (|AC₁| = |BC₁|). Niech M będzie środkiem krawędzi AB; wtedy CM jest wysokością podstawy: |CM| = ${a}√3/2.`,`Odcinek C₁M jest wysokością przekroju (C₁M ⟂ AB, bo AB ⟂ płaszczyźnie CC₁M). W trójkącie prostokątnym CC₁M: |C₁M|² = ${H}² + (${a}√3/2)² = ${H*H} + ${3*a*a/4} = ${H*H+3*a*a/4}, więc |C₁M| = ${rt(H*H+3*a*a/4)}.`,`Pole przekroju: P = ½·|AB|·|C₁M| = ½·${a}·√(${H*H+3*a*a/4}) = ${areaS}.`,`Kąt nachylenia płaszczyzny przekroju do podstawy to kąt C₁MC. tg∠C₁MC = |CC₁|/|CM| = ${H}/(${a}√3/2) = ${2*H}/(${a}√3) = ${tg}.`],
 a:`P = ${areaS}, tgα = ${tg}`,sc:sc("Wyznaczenie wysokości podstawy |CM| = a√3/2.","Obliczenie wysokości przekroju |C₁M| z twierdzenia Pitagorasa.","Obliczenie pola przekroju.","Wyznaczenie tangensa kąta nachylenia."),
 c:{q:`Podstawą graniastosłupa prawidłowego trójkątnego ABCA₁B₁C₁ jest trójkąt równoboczny o boku ${a}, a jego wysokość jest równa ${H}. Pole przekroju ABC₁ (rysunek) jest równe`,a:areaS,w:[fR(a*H,2,1),fR(a*a,4,3),fR(a,2,hh)]}}};
S3("p",gP5,true);

/* P6 graniastosłup prawidłowy czworokątny: przekrój przekątny */
const gP6=()=>{const t=pk([[2,1,3],[4,2,6],[4,7,9],[6,3,9],[6,7,11],[8,4,12],[8,14,18]]),a=t[0],H=t[1],Dg=t[2];ok(2*a*a+H*H===Dg*Dg,"pp6i");
 const V=boxV(a,a,H),sec=section(V,F4,V[0],V[2],V[4]);ok(sec.length===4&&near(area3(sec),a*Math.sqrt(2)*H,1e-6),"pp6");
 const fq=poly3(V,F4,{names:BN,sec,lines:[[V[0],V[6],K.ok,1]],dims:[[0,1,String(a)],[1,5,"H",-13]]}).out("Graniastosłup prawidłowy czworokątny z przekrojem przekątnym ACC₁A₁");
 return{fq,q:`Podstawą graniastosłupa prawidłowego czworokątnego ABCDA₁B₁C₁D₁ jest kwadrat o boku ${a}, a przekątna graniastosłupa ma długość ${Dg}. Oblicz wysokość graniastosłupa, pole przekroju ACC₁A₁ (rysunek) oraz objętość graniastosłupa.`,
 s:[`Przekątna podstawy: |AC| = ${a}√2. Przekątna graniastosłupa AC₁ jest przeciwprostokątną trójkąta ACC₁: |AC₁|² = |AC|² + H².`,`${Dg*Dg} = ${2*a*a} + H², więc H² = ${H*H} i H = ${H}.`,`Przekrój ACC₁A₁ jest prostokątem o bokach |AC| = ${a}√2 i H = ${H}: P = ${a}√2·${H} = ${fR(a*H,1,2)}.`,`Objętość: V = a²·H = ${a*a}·${H} = ${a*a*H}.`],
 a:`H = ${H}, P = ${fR(a*H,1,2)}, V = ${a*a*H}`,sc:sc("Zapisanie |AC| = a√2 i równania z twierdzenia Pitagorasa dla trójkąta ACC₁.","Obliczenie wysokości H.","Obliczenie pola przekroju.","Obliczenie objętości."),
 c:{q:`Podstawą graniastosłupa prawidłowego czworokątnego jest kwadrat o boku ${a}, a przekątna graniastosłupa ma długość ${Dg}. Pole przekroju przekątnego ACC₁A₁ (rysunek) jest równe`,a:fR(a*H,1,2),w:[N(a*H),fR(a*Dg,1,2),fR(a*a*H,1,2)]}}};
S3("p",gP6,true);

/* P7 ostrosłup prawidłowy czworokątny: przekrój SAC */
const pyrV=(a,H)=>({V:[[0,0,0],[a,0,0],[a,a,0],[0,a,0],[a/2,a/2,H]],F:[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]]});
const gP7=()=>{const a=pk([4,6,8,10]),H=ri(3,9),{V,F}=pyrV(a,H),sec=section(V,F,V[0],V[2],V[4]);const S=a*Math.sqrt(2)*H/2;ok(sec.length===3&&near(area3(sec),S,1e-6),"pp7");
 const fq=poly3(V,F,{names:["A","B","C","D","S"],sec,dims:[[0,1,String(a)]],lines:[[[a/2,a/2,0],V[4],K.ok,1]]}).out("Ostrosłup prawidłowy czworokątny z przekrojem SAC");
 const tg=fR(H,a,2);
 return{fq,q:`Podstawą ostrosłupa prawidłowego czworokątnego ABCDS jest kwadrat o boku ${a}, a wysokość ostrosłupa jest równa ${H}. Płaszczyzna przechodząca przez wierzchołek S i przekątną AC podstawy przecina ostrosłup (rysunek). Oblicz pole przekroju oraz tangens kąta nachylenia krawędzi bocznej do płaszczyzny podstawy.`,
 s:[`Przekrój SAC jest trójkątem równoramiennym o podstawie AC (przekątna podstawy) i wysokości SO = ${H}, gdzie O jest środkiem podstawy (spodkiem wysokości ostrosłupa leżącym na AC).`,`|AC| = ${a}√2.`,`Pole przekroju: P = ½·|AC|·|SO| = ½·${a}√2·${H} = ${fR(a*H,2,2)}.`,`Kąt nachylenia krawędzi bocznej SA do podstawy to kąt SAO. |AO| = ½|AC| = ${a}√2/2, więc tg∠SAO = |SO|/|AO| = ${H}/(${a}√2/2) = ${2*H}/(${a}√2) = ${tg}.`],
 a:`P = ${fR(a*H,2,2)}, tgα = ${tg}`,sc:sc("Wskazanie, że przekrój SAC jest trójkątem o podstawie AC i wysokości SO.","Obliczenie |AC| = a√2.","Obliczenie pola przekroju.","Obliczenie tangensa kąta SAO."),
 c:{q:`Podstawą ostrosłupa prawidłowego czworokątnego ABCDS jest kwadrat o boku ${a}, a wysokość ostrosłupa jest równa ${H}. Pole przekroju SAC (rysunek) jest równe`,a:fR(a*H,2,2),w:[fR(a*H,1,2),N(a*H/2),fR(a*H,4,2)].filter((x,i,ar)=>ar.indexOf(x)===i)}}};
S3("p",gP7,true);

/* P8 ostrosłup: przekrój SMN, M,N środki AB i CD */
const gP8=()=>{const t=pk([[3,4],[4,3],[5,12],[6,8],[12,5]]),h2=t[0],H=t[1],a=2*h2,m=Math.sqrt(H*H+h2*h2);ok(Number.isInteger(m),"pp8i");
 const {V,F}=pyrV(a,H),Mp=[a/2,0,0],Np=[a/2,a,0],sec=section(V,F,V[4],Mp,Np);ok(sec.length===3&&near(area3(sec),a*H/2,1e-6),"pp8");
 const fq=poly3(V,F,{names:["A","B","C","D","S"],sec,secNames:[[Mp,"M",0,16],[Np,"N",0,-10]]}).out("Ostrosłup prawidłowy czworokątny z przekrojem SMN");
 return{fq,q:`Podstawą ostrosłupa prawidłowego czworokątnego ABCDS jest kwadrat o boku ${a}, a wysokość ostrosłupa jest równa ${H}. Punkty M i N są środkami krawędzi AB i CD. Oblicz pole i obwód przekroju SMN (rysunek) oraz tangens kąta nachylenia ściany bocznej do płaszczyzny podstawy.`,
 s:[`Odcinek MN przechodzi przez środek O kwadratu podstawy i jest do boku równoległy: |MN| = ${a}. Wysokość SO = ${H} jest prostopadła do MN, więc trójkąt SMN jest równoramienny z wysokością SO.`,`|OM| = ${a}/2 = ${h2}. Z twierdzenia Pitagorasa w trójkącie SOM: |SM| = √(${H}² + ${h2}²) = √${H*H+h2*h2} = ${m} (to wysokość ściany bocznej), |SN| = ${m}.`,`Pole przekroju: P = ½·${a}·${H} = ${a*H/2}. Obwód: ${a} + 2·${m} = ${a+2*m}.`,`Kąt nachylenia ściany bocznej ABS do podstawy to kąt SMO (OM ⟂ AB, SM ⟂ AB). tg∠SMO = |SO|/|OM| = ${H}/${h2} = ${fr(H,h2)}.`],
 a:`P = ${a*H/2}, obwód = ${a+2*m}, tgα = ${fr(H,h2)}`,sc:sc("Stwierdzenie, że |MN| = a oraz SO ⟂ MN (trójkąt SMN równoramienny).","Obliczenie |SM| = |SN| z twierdzenia Pitagorasa.","Obliczenie pola i obwodu przekroju.","Wyznaczenie tangensa kąta SMO."),
 c:{q:`Podstawą ostrosłupa prawidłowego czworokątnego ABCDS jest kwadrat o boku ${a}, a wysokość jest równa ${H}. Punkty M i N są środkami krawędzi AB i CD. Obwód przekroju SMN (rysunek) jest równy`,a:N(a+2*m),w:[N(a+2*H),N(a+m),N(2*m+h2)]}}};
S3("p",gP8,true);

/* P9 walec: przekrój osiowy */
const gP9=()=>{const t=pk([[6,8,10],[8,6,10],[10,24,26],[12,16,20],[12,5,13],[8,15,17],[16,12,20],[24,10,26]]),d2=t[0],H=t[1],l=t[2],r=d2/2;ok(d2*d2+H*H===l*l,"pp9i");
 const P=cylS(r,H,(Q,ph)=>{if(ph==="front"){const R=[[-r,0,0],[r,0,0],[r,0,H],[-r,0,H]].map(p=>orth(...p));Q.poly(R,{fill:"rgba(251,191,36,.28)",c:K.g,w:2.2});seg2(Q,orth(-r,0,0),orth(r,0,H),{c:K.g,w:1.5,dash:1});Q.px(Q.X(orth(0,0,0)[0]),Q.Y(orth(0,0,0)[1])+16,String(d2),{c:K.g,b:1});Q.px(Q.X(orth(r,0,H/2)[0])+12,Q.Y(orth(r,0,H/2)[1])+4,"H",{c:K.g,b:1,a:"start"});Q.px(Q.X(orth(-r*0.35,0,H/2)[0]),Q.Y(orth(-r*0.35,0,H/2)[1])-6,String(l),{c:K.ok,b:1})}});
 const fq=P.out("Walec z przekrojem osiowym");
 const V=Math.PI*r*r*H,Pc=2*r*r+2*r*H;
 return{fq,q:`Przekrój osiowy walca jest prostokątem o szerokości ${d2} (średnica podstawy) i przekątnej długości ${l} (rysunek). Oblicz objętość i pole powierzchni całkowitej walca.`,
 s:[`Przekrój osiowy to prostokąt o bokach 2r = ${d2} oraz H (wysokość walca). Z twierdzenia Pitagorasa dla przekątnej: ${d2}² + H² = ${l}².`,`H² = ${l*l} − ${d2*d2} = ${H*H}, więc H = ${H}. Promień podstawy: r = ${r}.`,`Objętość: V = πr²H = π·${r*r}·${H} = ${pi(r*r*H)}.`,`Pole powierzchni całkowitej: P = 2πr² + 2πrH = ${pi(2*r*r)} + ${pi(2*r*H)} = ${pi(Pc)}.`],
 a:`V = ${pi(r*r*H)}, Pc = ${pi(Pc)}`,sc:sc("Zapisanie, że przekrój osiowy jest prostokątem 2r × H.","Obliczenie wysokości H z twierdzenia Pitagorasa.","Obliczenie objętości.","Obliczenie pola powierzchni całkowitej."),
 c:{q:`Przekrój osiowy walca jest prostokątem o szerokości ${d2} i przekątnej ${l} (rysunek). Objętość tego walca jest równa`,a:pi(r*r*H),w:[pi(d2*d2*H/4*2),pi(r*H),pi(r*r*H/3)].filter(x=>x!==pi(r*r*H))}}};
S3("p",gP9,true);

/* P10 walec: przekrój równoległy do osi */
const gP10=()=>{const t=pk([[5,3,4],[13,5,12],[10,6,8],[5,4,3],[10,8,6],[13,12,5]]),r=t[0],d=t[1],hw=t[2],H=ri(4,12);const Sx=2*hw*H;
 const P=cylS(r,H,(Q,ph)=>{if(ph==="front"){const y=-d,R=[[-hw,y,0],[hw,y,0],[hw,y,H],[-hw,y,H]].map(p=>orth(...p));Q.poly(R,{fill:"rgba(251,191,36,.30)",c:K.g,w:2.2});
  Q.px(Q.X(orth(0,y,0)[0]),Q.Y(orth(0,y,0)[1])+15,"2x",{c:K.g,b:1});Q.px(Q.X(orth(r,0,H/2)[0])+10,Q.Y(orth(r,0,H/2)[1]),"H",{c:K.ok,b:1,a:"start"})}},{extra:[[0,0,0]]});
 const fq=P.out("Walec z przekrojem równoległym do osi, w odległości d od osi");
 return{fq,q:`Walec ma promień podstawy ${r} i wysokość ${H}. Płaszczyzna równoległa do osi walca, odległa od niej o ${d}, przecina walec (rysunek). Oblicz pole otrzymanego przekroju.`,
 s:[`Przekrój jest prostokątem o wysokości H = ${H} i podstawie równej cięciwie podstawy walca odległej o ${d} od środka okręgu.`,`Połowa cięciwy x spełnia: x² + ${d}² = ${r}² (trójkąt prostokątny o przeciwprostokątnej r), więc x² = ${r*r} − ${d*d} = ${hw*hw}, x = ${hw}.`,`Cięciwa ma długość 2x = ${2*hw}.`,`Pole przekroju: P = ${2*hw}·${H} = ${Sx}.`],
 a:`P = ${Sx}`,sc:sc("Stwierdzenie, że przekrój jest prostokątem o wysokości H i podstawie równej cięciwie.","Obliczenie połowy cięciwy z twierdzenia Pitagorasa.","Obliczenie długości cięciwy.","Obliczenie pola przekroju."),
 c:{q:`Walec ma promień podstawy ${r} i wysokość ${H}. Pole przekroju walca płaszczyzną równoległą do osi i odległą od niej o ${d} jest równe`,a:N(Sx),w:[N(2*r*H),N(hw*H),N(2*(r-d)*H)].filter(x=>x!==N(Sx))}}};
S3("p",gP10,true);

/* P11 stożek: przekrój osiowy */
const gP11=()=>{const t=pk([[3,5],[6,10],[5,13],[8,17],[12,13],[4,5],[9,15]]),r=t[0],l=t[1],H=Math.round(Math.sqrt(l*l-r*r));ok(r*r+H*H===l*l,"pp11i");
 const P=coneS(r,H,(Q,ph)=>{if(ph==="front"){const A=orth(-r,0,0),B=orth(r,0,0),S=orth(0,0,H);Q.poly([A,B,S],{fill:"rgba(251,191,36,.28)",c:K.g,w:2.2});seg2(Q,orth(0,0,0),S,{c:K.ok,w:1.6,dash:1});Q.px(Q.X(orth(0,0,H/2)[0])-7,Q.Y(orth(0,0,H/2)[1]),"H",{c:K.ok,b:1,a:"end"});Q.px(Q.X(orth(r/2,0,0)[0]),Q.Y(orth(r/2,0,0)[1])+15,"r",{c:K.g,b:1});Q.px(Q.X(orth(r*0.55,0,H*0.5)[0])+8,Q.Y(orth(r*0.55,0,H*0.5)[1]),"l",{c:K.g,b:1,a:"start"})}});
 const fq=P.out("Stożek z przekrojem osiowym");
 return{fq,q:`Promień podstawy stożka jest równy ${r}, a tworząca ma długość ${l}. Płaszczyzna zawierająca oś stożka przecina go (przekrój osiowy – rysunek). Oblicz pole i obwód przekroju osiowego oraz objętość stożka.`,
 s:[`Przekrój osiowy jest trójkątem równoramiennym o podstawie 2r = ${2*r} i ramionach równych tworzącej l = ${l}.`,`Wysokość stożka z twierdzenia Pitagorasa: H = √(${l}² − ${r}²) = √${l*l-r*r} = ${H}.`,`Pole przekroju: P = ½·2r·H = ${r}·${H} = ${r*H}. Obwód: 2r + 2l = ${2*r} + ${2*l} = ${2*r+2*l}.`,`Objętość stożka: V = ⅓πr²H = ⅓·π·${r*r}·${H} = ${fr(r*r*H,3)==String(r*r*H/3)?pi(r*r*H/3):`(${r*r*H}/3)π`.replace("(","").replace(")","")}.`.replace("//","/")],
 a:`P = ${r*H}, obwód = ${2*r+2*l}, V = ${(r*r*H)%3===0?pi(r*r*H/3):`${r*r*H}π/3`}`,sc:sc("Zauważenie, że przekrój osiowy jest trójkątem równoramiennym o podstawie 2r i ramionach l.","Obliczenie wysokości stożka H.","Obliczenie pola i obwodu przekroju.","Obliczenie objętości stożka."),
 c:{q:`Promień podstawy stożka jest równy ${r}, a tworząca ma długość ${l}. Pole przekroju osiowego tego stożka (rysunek) jest równe`,a:N(r*H),w:[N(r*l),N(2*r*H),N(r*(H+l)/2*2/2+r)].filter((x,i,ar)=>x!==N(r*H)&&ar.indexOf(x)===i)}}};
S3("p",gP11,true);

/* P12 kula */
const gP12=()=>{const t=pk([[5,3,4],[13,5,12],[10,6,8],[17,8,15],[25,7,24],[5,4,3],[15,9,12]]),R=t[0],d=t[1],rho=t[2];ok(rho*rho+d*d===R*R,"pp12i");
 const P=sphS(R,Q=>{const cy=d*CS,rx=rho,ry=rho*SN;const f=ptsC(80,rho,0,0,d,PI,2*PI).map(p=>orth(...p)),b=ptsC(80,rho,0,0,d,0,PI).map(p=>orth(...p));
  Q.poly(f.concat(b.slice().reverse()).concat([]),{fill:"rgba(251,191,36,.28)",c:"rgba(0,0,0,0)",w:0});Q.poly(f,{open:1,fill:"none",c:K.g,w:2.2});Q.poly(b,{open:1,fill:"none",c:K.g,w:1.6,dash:1});
  const O=orth(0,0,0),Cc=orth(0,0,d),E=orth(rho,0,d);seg2(Q,O,Cc,{c:K.ok,w:1.7,dash:1});seg2(Q,O,E,{c:K.mut,w:1.5,dash:1});seg2(Q,Cc,E,{c:K.g,w:1.7});Q.pt(O[0],O[1],"O",{dx:-8,dy:14,a:"end"});
  Q.px(Q.X(Cc[0])-8,Q.Y((O[1]+Cc[1])/2)+4,"d",{c:K.ok,b:1,a:"end"});Q.px(Q.X((Cc[0]+E[0])/2),Q.Y(Cc[1])+16,"ρ",{c:K.g,b:1});Q.px(Q.X(E[0]*0.45)+12,Q.Y(E[1]*0.5)-8,"R",{c:K.mut,b:1,a:"start"})});
 const fq=P.out("Kula i jej przekrój płaszczyzną odległą o d od środka");
 return{fq,q:`Kula ma promień ${R}. Płaszczyzna odległa od środka kuli o ${d} przecina kulę (rysunek). Oblicz promień i pole otrzymanego przekroju oraz objętość kuli.`,
 s:[`Przekrój kuli płaszczyzną jest kołem. Jeśli ρ jest jego promieniem, to ρ, d i R są bokami trójkąta prostokątnego (R – przeciwprostokątna, bo łączy środek kuli z punktem na brzegu koła).`,`ρ² = R² − d² = ${R*R} − ${d*d} = ${rho*rho}, więc ρ = ${rho}.`,`Pole przekroju: P = πρ² = ${pi(rho*rho)}.`,`Objętość kuli: V = (4/3)πR³ = (4/3)·π·${R**3} = ${R**3*4%3===0?pi(R**3*4/3):`${4*R**3}π/3`}.`],
 a:`ρ = ${rho}, P = ${pi(rho*rho)}, V = ${R**3*4%3===0?pi(R**3*4/3):`${4*R**3}π/3`}`,sc:sc("Zapisanie zależności ρ² + d² = R² (trójkąt prostokątny).","Obliczenie promienia przekroju.","Obliczenie pola przekroju.","Obliczenie objętości kuli."),
 c:{q:`Kula o promieniu ${R} została przecięta płaszczyzną odległą od jej środka o ${d} (rysunek). Pole otrzymanego przekroju jest równe`,a:pi(rho*rho),w:[pi(R*R-2*d),pi(R*R),pi(d*d)].filter(x=>x!==pi(rho*rho))}}};
S3("p",gP12,true);

/* ================= ROZSZERZENIE ================= */
/* R1 sześcian: sześciokąt foremny */
const gR1=()=>{const a=pk([2,4,6,8]),V=boxV(a,a,a),M1=[a,0,a/2],M2=[a/2,a,a],M3=[0,a/2,0],sec=section(V,F4,M1,M2,M3);const S=3*Math.sqrt(3)*a*a/4;ok(sec.length===6&&near(area3(sec),S,1e-6),"pr1");
 const sd=sec.map((p,i)=>dist3(p,sec[(i+1)%6]));ok(sd.every(x=>near(x,a*Math.sqrt(2)/2,1e-6)),"pr1s");
 const fq=poly3(V,F4,{names:BN,sec,dims:[[0,1,String(a)]]}).out("Sześcian z przekrojem w kształcie sześciokąta foremnego");
 return{fq,q:`Krawędź sześcianu ABCDA₁B₁C₁D₁ ma długość ${a}. Płaszczyzna przechodzi przez środki krawędzi BB₁, C₁D₁ i AD (rysunek). Wykaż, że przekrojem jest sześciokąt foremny, i oblicz jego pole.`,
 s:[`Wprowadźmy układ współrzędnych: A = (0, 0, 0), B = (${a}, 0, 0), D = (0, ${a}, 0), A₁ = (0, 0, ${a}). Dane punkty to (${a}, 0, ${a/2}), (${a/2}, ${a}, ${a}) i (0, ${a/2}, 0). Każdy z nich spełnia równanie x + y − z = ${a/2}, więc jest to równanie płaszczyzny przekroju.`,`Płaszczyzna przecina jeszcze krawędzie AB, DD₁ i B₁C₁ w ich środkach: (${a/2}, 0, 0), (0, ${a}, ${a/2}), (${a}, ${a/2}, ${a}). Na pozostałych krawędziach sześcianu wartość x + y − z przyjmuje na końcach wartości po tej samej stronie liczby ${a/2}, więc przekrój ma dokładnie sześć wierzchołków – środki sześciu krawędzi.`,`Kolejne wierzchołki leżą na sąsiednich ścianach i są środkami krawędzi tej ściany, więc każdy bok jest połową przekątnej ściany: |bok| = ${a}√2/2 = ${fR(a,2,2)}. Wszystkie sześć boków jest równych, a przekrój jest symetryczny względem środka sześcianu i przy obrocie o 120° wokół przekątnej prostopadłej do płaszczyzny przechodzi na siebie (płaszczyzna jest prostopadła do przekątnej sześcianu), więc jest sześciokątem foremnym.`,`Pole sześciokąta foremnego o boku s: P = 3s²√3/2. Tu s² = ${a*a/2}, więc P = 3·${a*a/2}·√3/2 = ${fR(3*a*a,4,3)}.`],
 a:`P = ${fR(3*a*a,4,3)}`,sc:sc("Wyznaczenie wszystkich sześciu wierzchołków przekroju (środki krawędzi).","Obliczenie długości boku przekroju: s = a√2/2.","Uzasadnienie, że sześciokąt jest foremny (równe boki i kąty).","Obliczenie pola sześciokąta foremnego."),
 c:{q:`Krawędź sześcianu ma długość ${a}. Płaszczyzna przechodząca przez środki krawędzi BB₁, C₁D₁ i AD (rysunek) przecina sześcian w sześciokącie foremnym. Pole tego sześciokąta jest równe`,a:fR(3*a*a,4,3),w:[fR(3*a*a,2,3),fR(a*a,2,3),fR(3*a*a,4,2)]}}};
S3("r",gR1,true);

/* R2 sześcian: romb AMC₁N */
const gR2=()=>{const a=pk([2,4,6,8,10]),V=boxV(a,a,a),Mp=[a,0,a/2],Np=[0,a,a/2],sec=section(V,F4,V[0],V[6],Mp);const S=a*a*Math.sqrt(6)/2;ok(sec.length===4&&near(area3(sec),S,1e-6),"pr2");
 const sd=sec.map((p,i)=>dist3(p,sec[(i+1)%4]));ok(sd.every(x=>near(x,a*Math.sqrt(5)/2,1e-6)),"pr2s");
 const fq=poly3(V,F4,{names:BN,sec,secNames:[[Mp,"M",10,0],[Np,"N",-10,0]],dims:[[0,1,String(a)]]}).out("Sześcian z przekrojem AMC₁N (romb)");
 return{fq,q:`Krawędź sześcianu ABCDA₁B₁C₁D₁ ma długość ${a}. Punkty M i N są środkami krawędzi BB₁ i DD₁. Płaszczyzna przechodząca przez punkty A, M i C₁ przecina sześcian (przekrój AMC₁N – rysunek). Wykaż, że przekrój jest rombem, i oblicz jego pole oraz obwód.`,
 s:[`Płaszczyzna AMC₁ zawiera też punkt N (środek DD₁), bo ścianę ADD₁A₁ i BCC₁B₁ przecina wzdłuż odcinków równoległych (AN ∥ MC₁).`,`|AM| = |MC₁| = |C₁N| = |NA| = √(${a}² + (${a}/2)²) = ${a}√5/2 (przekątne połówek ścian), więc AMC₁N jest rombem o boku ${a}√5/2.`,`Przekątne rombu: |AC₁| = ${a}√3 (przekątna sześcianu) oraz |MN| = |BD| = ${a}√2 (przekątna podstawy, bo MN ∥ BD i |MN| = |BD|).`,`Pole rombu: P = ½·|AC₁|·|MN| = ½·${a}√3·${a}√2 = ${fR(a*a,2,6)}. Obwód: 4·${a}√5/2 = ${2*a}√5.`],
 a:`P = ${fR(a*a,2,6)}, obwód = ${2*a}√5`,sc:sc("Uzasadnienie, że przekrój jest czworokątem AMC₁N.","Wykazanie równości czterech boków (romb) i obliczenie obwodu.","Wyznaczenie długości przekątnych rombu.","Obliczenie pola rombu."),
 c:{q:`Krawędź sześcianu ma długość ${a}, a M i N są środkami krawędzi BB₁ i DD₁. Pole przekroju AMC₁N (rysunek) jest równe`,a:fR(a*a,2,6),w:[fR(a*a,2,3),fR(a*a,1,6),fR(a*a,2,5)]}}};
S3("r",gR2,true);

/* R3 prostopadłościan: przekrój ACD₁ */
const gR3=()=>{const t=pk([[3,4],[4,3],[6,8],[5,12]]),a=t[0],b=t[1],c=pk([2,4,6,12]),V=boxV(a,b,c),sec=section(V,F4,V[0],V[2],V[7]);const S2=a*a*b*b+b*b*c*c+c*c*a*a;ok(sec.length===3&&near(area3(sec),Math.sqrt(S2)/2,1e-6),"pr3");
 const d=Math.sqrt(a*a+b*b),tg=fr(c*d,a*b);const fq=poly3(V,F4,{names:BN,sec,dims:[[0,1,String(a)],[1,2,String(b),-14],[1,5,String(c)]]}).out("Prostopadłościan z przekrojem ACD₁");
 return{fq,q:`Prostopadłościan ABCDA₁B₁C₁D₁ ma krawędzie |AB| = ${a}, |BC| = ${b} i |AA₁| = ${c}. Płaszczyzna przechodząca przez wierzchołki A, C i D₁ przecina prostopadłościan (rysunek). Oblicz pole przekroju oraz tangens kąta nachylenia płaszczyzny przekroju do płaszczyzny podstawy.`,
 s:[`Przekrój ACD₁ jest trójkątem, którego boki są przekątnymi trzech ścian: |AC| = √(${a}² + ${b}²) = ${N(d)}, |AD₁| = √(${b}² + ${c}²) = ${rt(b*b+c*c)}, |CD₁| = √(${a}² + ${c}²) = ${rt(a*a+c*c)}.`,`Pole przekroju: poprowadźmy wysokość z D₁ na AC. Niech E będzie spodkiem prostopadłej z D na AC w podstawie; wtedy D₁E ⟂ AC (twierdzenie o trzech prostych prostopadłych).`,`W trójkącie prostokątnym ACD: |DE| = |AD|·|DC|/|AC| = ${b}·${a}/${N(d)} = ${fr(a*b,d)===""?"":""}${N(a*b/d)}.`,`W trójkącie DED₁ (kąt prosty przy D): |D₁E| = √(${c}² + (${N(a*b/d)})²) = √(${S2}/${a*a+b*b}). Pole: P = ½·|AC|·|D₁E| = ½·√${a*a+b*b}·√(${S2}/${a*a+b*b}) = ½·√${S2} = ${fR(1,2,S2)}.`,`Kąt nachylenia płaszczyzny przekroju do podstawy to kąt D₁ED: tg∠D₁ED = |DD₁|/|DE| = ${c}/${N(a*b/d)} = ${tg}.`],
 a:`P = ${fR(1,2,S2)}, tgα = ${tg}`,sc:sc("Wyznaczenie długości |AC| i wysokości DE trójkąta ACD.","Zastosowanie twierdzenia o trzech prostych prostopadłych: D₁E ⟂ AC.","Obliczenie |D₁E| i pola przekroju.","Obliczenie tangensa kąta nachylenia."),
 c:{q:`Prostopadłościan ABCDA₁B₁C₁D₁ ma krawędzie |AB| = ${a}, |BC| = ${b} i |AA₁| = ${c}. Tangens kąta nachylenia płaszczyzny ACD₁ do płaszczyzny podstawy (rysunek) jest równy`,a:tg,w:[fr(c,a),fr(c*d*1,a*b)===fr(c*(a+b),a*b)?"1":fr(c*(a+b),a*b),fr(a*b,c*d)].filter((x,i,ar)=>x!==tg&&ar.indexOf(x)===i)}}};
S3("r",gR3,true);

/* R4 czworościan foremny: trójkąt SMC */
const gR4=()=>{const a=pk([2,4,6,8]),h=a*Math.sqrt(3)/2,V=[[0,0,0],[a,0,0],[a/2,h,0],[a/2,h/3,a*Math.sqrt(2/3)]],F=[[0,1,2],[0,1,3],[1,2,3],[2,0,3]],Mp=[a/2,0,0],sec=section(V,F,V[3],V[2],Mp);const S=a*a*Math.sqrt(2)/4;ok(sec.length===3&&near(area3(sec),S,1e-6),"pr4");
 const fq=poly3(V,F,{names:["A","B","C","S"],sec,secNames:[[Mp,"M",0,16]]}).out("Czworościan foremny z przekrojem SMC");
 return{fq,q:`Krawędź czworościanu foremnego ABCS ma długość ${a}. Punkt M jest środkiem krawędzi AB. Oblicz pole przekroju SMC (rysunek) oraz cosinus kąta nachylenia ściany bocznej do płaszczyzny podstawy.`,
 s:[`Odcinki SM i CM są wysokościami ścian równobocznych ABS i ABC: |SM| = |CM| = ${a}√3/2. Trójkąt SMC jest równoramienny, jego podstawa to |SC| = ${a}.`,`Wysokość trójkąta SMC poprowadzona z M na SC: h² = (${a}√3/2)² − (${a}/2)² = ${3*a*a/4} − ${a*a/4} = ${a*a/2}, więc h = ${a}√2/2.`,`Pole przekroju: P = ½·${a}·${a}√2/2 = ${fR(a*a,4,2)}.`,`Kąt nachylenia ściany bocznej ABS do podstawy ABC to kąt SMC (SM ⟂ AB i CM ⟂ AB). Z twierdzenia cosinusów w trójkącie SMC: ${a}² = 2·(${3*a*a/4}) − 2·(${3*a*a/4})·cos∠SMC, więc cos∠SMC = (${3*a*a/2} − ${a*a})/${3*a*a/2} = 1/3.`],
 a:`P = ${fR(a*a,4,2)}, cos α = 1/3`,sc:sc("Wyznaczenie |SM| = |CM| = a√3/2 (wysokości ścian).","Obliczenie wysokości trójkąta SMC i pola przekroju.","Wskazanie kąta SMC jako kąta nachylenia ściany do podstawy.","Obliczenie cos α = 1/3 z twierdzenia cosinusów."),
 c:{q:`Krawędź czworościanu foremnego ma długość ${a}. Punkt M jest środkiem krawędzi AB. Pole przekroju SMC (rysunek) jest równe`,a:fR(a*a,4,2),w:[fR(a*a,4,3),fR(a*a,2,2),fR(a*a,4,6)]}}};
S3("r",gR4,true);

/* R5 ostrosłup: trapez ABKL */
const gR5=()=>{const k=pk([1,2]),a=4*k,H=8*k,{V,F}=pyrV(a,H),Kp=[3*a/4,3*a/4,H/2].map(x=>x),Mc=V2.mid([a,a],[a/2,a/2]);const Kk=[(a+a/2)/2,(a+a/2)/2,H/2],Ll=[(0+a/2)/2,(a+a/2)/2,H/2];
 const sec=section(V,F,V[0],V[1],Kk);const h=Math.sqrt(9*a*a/16+H*H/4),S=0.5*(a+a/2)*h;ok(sec.length===4&&near(area3(sec),S,1e-6)&&Number.isInteger(S*2)&&near(h,5*k,1e-9),"pr5");
 const fq=poly3(V,F,{names:["A","B","C","D","S"],sec,secNames:[[Kk,"K",10,0],[Ll,"L",-10,0]],dims:[[0,1,String(a)],[2,4,"",0]].slice(0,1)}).out("Ostrosłup prawidłowy czworokątny z przekrojem ABKL");
 const e2=Math.round(10*a*a/16+H*H/4),ell=Math.sqrt(e2);
 return{fq,q:`Podstawą ostrosłupa prawidłowego czworokątnego ABCDS jest kwadrat o boku ${a}, a wysokość ostrosłupa jest równa ${H}. Punkty K i L są środkami krawędzi SC i SD. Płaszczyzna przechodząca przez punkty A, B i K przecina ostrosłup (przekrój ABKL – rysunek). Wykaż, że przekrój jest trapezem równoramiennym, i oblicz jego pole.`,
 s:[`Odcinek KL łączy środki boków SC i SD trójkąta SCD, więc KL ∥ CD ∥ AB oraz |KL| = ½|CD| = ${a/2}. Przekrój ABKL jest więc trapezem o podstawach |AB| = ${a} i |KL| = ${a/2}.`,`Ramiona AL i BK są równe z symetrii ostrosłupa względem płaszczyzny przechodzącej przez S i środki AB, CD. Wprowadźmy układ współrzędnych: A = (0, 0, 0), B = (${a}, 0, 0), S = (${a/2}, ${a/2}, ${H}), D = (0, ${a}, 0). Wtedy L = (${a/4}, ${3*a/4}, ${H/2}) i |AL|² = ${a*a/16} + ${9*a*a/16} + ${H*H/4} = ${e2}, |AL| = ${rt(e2)}.`,`Wysokość trapezu: h² = |AL|² − ((a − a/2)/2)² = ${e2} − ${(a/4)**2} = ${Math.round(h*h)}, więc h = ${h}.`,`Pole trapezu: P = ½(|AB| + |KL|)·h = ½(${a} + ${a/2})·${h} = ${S}.`],
 a:`P = ${S}`,sc:sc("Wykazanie KL ∥ AB i |KL| = a/2.","Obliczenie długości ramienia |AL|.","Obliczenie wysokości trapezu.","Obliczenie pola trapezu."),
 c:{q:`Podstawą ostrosłupa prawidłowego czworokątnego ABCDS jest kwadrat o boku ${a}, a wysokość jest równa ${H}. Punkty K i L są środkami krawędzi SC i SD. Pole przekroju ABKL (rysunek) jest równe`,a:N(S),w:[N(a*h),N(S+k*k),N(a*a/2)].filter(x=>x!==N(S))}}};
S3("r",gR5,true);

/* R6 ostrosłup: przekrój równoległy do podstawy */
const gR6=()=>{const t=pk([[12,6,1,2],[12,9,2,3],[8,8,1,2],[12,12,3,4],[6,9,1,3],[10,10,2,5]]),a=t[0],H=t[1],p=t[2],q=t[3],k=p/q,hh=H*(1-k);
 // przekrój w odległości d od podstawy = H(1-k): k=(H-d)/H
 const d=H-k*H;ok(near(d,H*(1-k),1e-9)&&Number.isInteger(d*q),"pr6i");const {V,F}=pyrV(a,H),dd=H*(1-k),sec=section(V,F,[0,0,dd],[a,0,dd],[0,a,dd]);ok(sec.length===4&&near(area3(sec),(k*a)**2,1e-6),"pr6");
 const fq=poly3(V,F,{names:["A","B","C","D","S"],sec,dims:[[0,1,String(a)]],lines:[[[a/2,a/2,0],V[4],K.ok,1]]}).out("Ostrosłup prawidłowy czworokątny przecięty płaszczyzną równoległą do podstawy");
 const pole=fr(p*p*a*a,q*q),Vt=fr(a*a*H*p*p*p,3*q*q*q);
 return{fq,q:`Podstawą ostrosłupa prawidłowego czworokątnego jest kwadrat o boku ${a}, a wysokość ostrosłupa jest równa ${H}. Płaszczyzną równoległą do podstawy ostrosłup przecięto tak, że pole przekroju (rysunek) jest równe ${pole}. Oblicz odległość tej płaszczyzny od podstawy oraz objętość ostrosłupa odciętego (górnej części, zawierającej wierzchołek S).`,
 s:[`Przekrój jest kwadratem podobnym do podstawy (ostrosłup odcięty jest podobny do danego). Niech k będzie skalą podobieństwa.`,`Stosunek pól figur podobnych jest równy k²: k² = ${pole}/${a*a} = ${fr(p*p,q*q)}, więc k = ${fr(p,q)}.`,`Wysokość odciętego ostrosłupa: k·H = ${fr(p,q)}·${H} = ${fr(p*H,q)}. Odległość płaszczyzny od podstawy: ${H} − ${fr(p*H,q)} = ${N(d)}.`,`Objętość odciętego ostrosłupa: V₁ = ⅓·${pole}·${fr(p*H,q)} = ${Vt}. (Sprawdzenie: V₁ = k³·V = ${fr(p**3,q**3)}·${fr(a*a*H,3)}.)`],
 a:`odległość = ${N(d)}, V₁ = ${Vt}`,sc:sc("Zauważenie podobieństwa ostrosłupów i oznaczenie skali k.","Wyznaczenie k z równości stosunku pól k² = ${p*p}/${q*q}.".replace("${p*p}/${q*q}",fr(p*p,q*q)),"Obliczenie odległości płaszczyzny od podstawy.","Obliczenie objętości odciętego ostrosłupa."),
 c:{q:`Podstawą ostrosłupa prawidłowego czworokątnego jest kwadrat o boku ${a}, a wysokość jest równa ${H}. Płaszczyzna równoległa do podstawy przecina ostrosłup w kwadracie o polu ${pole} (rysunek). Odległość tej płaszczyzny od podstawy jest równa`,a:N(d),w:[N(k*H),N(H/2),N(H*k*k)].filter((x,i,ar)=>x!==N(d)&&ar.indexOf(x)===i)}}};
S3("r",gR6,true);

/* R7 graniastosłup prawidłowy sześciokątny */
const gR7=()=>{const al=pk([45,60]),a=pk([2,3,4,5]),H=al===45?2*a:2*a*Math.sqrt(3),{V,F}=prismV(6,a,H),sec=section(V,F,V[2],V[5],V[8]);ok(sec.length===4&&near(area3(sec),2*a*H,1e-6),"pr7");
 const fq=poly3(V,F,{names:["A","B","C","D","E","F","A₁","B₁","C₁","D₁","E₁","F₁"].map((x,i)=>x),sec,lines:[[V[2],V[11],K.ok,1]],dims:[[0,1,String(a)]]}).out("Graniastosłup prawidłowy sześciokątny z przekrojem przez dłuższą przekątną podstawy");
 const Hs=al===45?String(2*a):`${2*a}√3`,S1=al===45?String(4*a*a):fR(4*a*a,1,3),S2=al===45?fR(2*a*a,1,3):`${3*a*a*2}`;
 const sh=al===45?fR(a*2*a,1,3):N(a*Math.sqrt(3)*H);
 return{fq,q:`Podstawą graniastosłupa prawidłowego sześciokątnego ABCDEFA₁B₁C₁D₁E₁F₁ jest sześciokąt foremny o boku ${a}. Najdłuższa przekątna graniastosłupa (rysunek) tworzy z płaszczyzną podstawy kąt ${al}°. Oblicz wysokość graniastosłupa oraz pola dwóch przekrojów: przekroju płaszczyzną zawierającą dłuższą przekątną podstawy i krawędzie boczne (rysunek) oraz przekroju płaszczyzną zawierającą krótszą przekątną podstawy i krawędzie boczne.`,
 s:[`Najdłuższa przekątna podstawy sześciokąta foremnego o boku ${a} ma długość 2·${a} = ${2*a}; krótsza ma długość ${a}√3.`,`Najdłuższa przekątna graniastosłupa i jej rzut na podstawę (najdłuższa przekątna podstawy) tworzą kąt ${al}°, więc tg ${al}° = H/${2*a}.`,`H = ${2*a}·tg ${al}° = ${2*a}·${al===45?"1":"√3"} = ${Hs}.`,`Przekrój przez dłuższą przekątną podstawy to prostokąt ${2*a} × H: P₁ = ${2*a}·${Hs} = ${S1}.`,`Przekrój przez krótszą przekątną podstawy to prostokąt ${a}√3 × H: P₂ = ${a}√3·${Hs} = ${al===45?fR(2*a*a,1,3):6*a*a}.`],
 a:`H = ${Hs}, P₁ = ${S1}, P₂ = ${al===45?fR(2*a*a,1,3):6*a*a}`,sc:sc("Wyznaczenie długości przekątnych podstawy: 2a i a√3.","Obliczenie wysokości z kąta nachylenia przekątnej bryły.","Obliczenie pola przekroju przez dłuższą przekątną podstawy.","Obliczenie pola przekroju przez krótszą przekątną podstawy."),
 c:{q:`Podstawą graniastosłupa prawidłowego sześciokątnego jest sześciokąt foremny o boku ${a}, a jego najdłuższa przekątna tworzy z płaszczyzną podstawy kąt ${al}°. Wysokość tego graniastosłupa jest równa`,a:Hs,w:al===45?[String(a),fR(2*a,1,3),String(a*2+a)]:[String(2*a),fR(2*a,3,3),String(a*3)]}}};
S3("r",gR7,true);

/* R8 walec: przekrój płaszczyzną nachyloną */
const gR8=()=>{const al=pk([30,45,60]),r=pk([2,3,4,6]),tn=Math.tan(al*PI/180),H=Math.ceil(r*tn)+1,ca=Math.cos(al*PI/180);const S=PI*r*r/(2*ca);
 const P=cylS(r,H,(Q,ph)=>{if(ph==="front"){const cv=ptsC(80,r,0,0,0,0,PI).map(p=>[p[0],p[1],p[1]*tn]).map(p=>orth(...p));Q.poly(cv.concat([orth(-r,0,0)]),{fill:"rgba(251,191,36,.28)",c:K.g,w:2.2});seg2(Q,orth(-r,0,0),orth(r,0,0),{c:K.g,w:2.2});const O=orth(0,0,0);Q.pt(O[0],O[1],"O",{dx:-8,dy:14,a:"end"});Q.px(Q.X(O[0])+34,Q.Y(O[1])+16,"α",{c:K.g,b:1});Q.px(Q.X(orth(r,0,H/2)[0])+10,Q.Y(orth(r,0,H/2)[1]),"H",{c:K.ok,b:1,a:"start"})}});
 const fq=P.out(`Walec przecięty płaszczyzną nachyloną pod kątem ${al}° do podstawy, przechodzącą przez średnicę podstawy`);
 const sR=al===60?pi(r*r):al===45?`${fR(r*r,1,2)}π/2`.replace("√2π","√2π"):`${fR(r*r,1,3)}π/3`;
 const rs=al===60?`${r*r}π`:al===45?`${r*r}√2π/2`:`${r*r}√3π/3`;
 return{fq,q:`Walec o promieniu podstawy ${r} i wysokości ${H} przecięto płaszczyzną, która zawiera średnicę dolnej podstawy i tworzy z płaszczyzną podstawy kąt ${al}° (rysunek). Płaszczyzna przecina powierzchnię boczną walca (nie dotyka górnej podstawy). Oblicz pole powstałego przekroju.`,
 s:[`Przekrój jest połową elipsy: jej osią większą (lub mniejszą) jest średnica podstawy 2r = ${2*r}, a drugą półosią – odcinek b, który jest „wysokością” krzywej nachylonej o kąt α = ${al}°. Rzut tego przekroju na płaszczyznę podstawy jest półkolem.`,`Rzut prostokątny figury płaskiej na płaszczyznę nachyloną do niej pod kątem α zmienia jej pole w stosunku cos α. Zatem P_półkola = P_przekroju · cos α.`,`Pole półkola: ½πr² = ${r*r}π/2.`,`P_przekroju = (½πr²)/cos ${al}° = ${r*r}π/(2·${al===60?"½":al===45?"√2/2":"√3/2"}) = ${rs}.`],
 a:`P = ${rs}`,sc:sc("Zauważenie, że rzut przekroju na podstawę jest półkolem.","Zapisanie zależności P_rzutu = P_przekroju · cos α.","Obliczenie pola półkola.","Obliczenie pola przekroju."),
 c:{q:`Walec o promieniu podstawy ${r} i wysokości ${H} przecięto płaszczyzną zawierającą średnicę dolnej podstawy i nachyloną do niej pod kątem ${al}° (rysunek; płaszczyzna przecina tylko powierzchnię boczną). Pole przekroju jest równe`,a:rs,w:al===60?[`${r*r}π/2`,`${2*r*r}π`,`${r*r}√3π/2`]:al===45?[`${r*r}π/2`,`${r*r}√2π`,`${r*r}π`]:[`${r*r}π/2`,`${r*r}√3π/2`,`${2*r*r}π/3`]}}};
S3("r",gR8,true);

/* R9 stożek: przekrój nieosiowy */
const gR9=()=>{const t=pk([[5,3,4],[13,5,12],[10,6,8],[17,8,15],[5,4,3]]),r=t[0],e=t[1],H=t[2],w=Math.sqrt(r*r-e*e),sl=Math.sqrt(H*H+e*e);ok(Number.isInteger(w)&&Number.isInteger(sl),"pr9i");
 const S=w*sl,tg=fr(H,e);
 const P=coneS(r,H,(Q,ph)=>{if(ph==="front"){const Sa=orth(0,0,H),Pa=orth(-w,-e,0),Qa=orth(w,-e,0);Q.poly([Sa,Pa,Qa],{fill:"rgba(251,191,36,.30)",c:K.g,w:2.2});const M=orth(0,-e,0),O=orth(0,0,0);seg2(Q,Sa,M,{c:K.ok,w:1.6,dash:1});seg2(Q,O,M,{c:K.mut,w:1.5,dash:1});Q.pt(O[0],O[1],"O",{dx:8,dy:14});
  Q.px(Q.X(Sa[0])+4,Q.Y(Sa[1])-8,"S",{c:K.ink,b:1});Q.px(Q.X(Pa[0])-6,Q.Y(Pa[1])+4,"P",{c:K.ink,b:1,a:"end"});Q.px(Q.X(Qa[0])+8,Q.Y(Qa[1])+4,"Q",{c:K.ink,b:1,a:"start"});Q.px(Q.X(M[0])+8,Q.Y(M[1])+14,"M",{c:K.ink,b:1})}},{extra:[[-w,-e,0],[w,-e,0]]});
 const fq=P.out("Stożek przecięty płaszczyzną przechodzącą przez wierzchołek i cięciwę PQ podstawy");
 return{fq,q:`Promień podstawy stożka jest równy ${r}, a wysokość stożka jest równa ${H}. Płaszczyzna przechodząca przez wierzchołek S stożka przecina podstawę wzdłuż cięciwy PQ odległej od środka podstawy O o ${e} (rysunek). Oblicz pole przekroju SPQ oraz tangens kąta nachylenia płaszczyzny przekroju do płaszczyzny podstawy.`,
 s:[`Przekrój SPQ jest trójkątem równoramiennym (|SP| = |SQ| – tworzące). Niech M będzie środkiem cięciwy PQ; wtedy OM ⟂ PQ i |OM| = ${e}.`,`Z trójkąta prostokątnego OMP: |PM| = √(${r}² − ${e}²) = √${r*r-e*e} = ${w}, więc |PQ| = ${2*w}.`,`Wysokość przekroju SM: SO ⟂ podstawy, więc z twierdzenia Pitagorasa w trójkącie SOM: |SM| = √(${H}² + ${e}²) = √${H*H+e*e} = ${sl}.`,`Pole przekroju: P = ½·|PQ|·|SM| = ½·${2*w}·${sl} = ${S}.`,`Kąt nachylenia płaszczyzny przekroju do podstawy to kąt SMO (OM ⟂ PQ, SM ⟂ PQ): tg∠SMO = |SO|/|OM| = ${H}/${e} = ${tg}.`],
 a:`P = ${S}, tgα = ${tg}`,sc:sc("Wyznaczenie |PM| = √(r² − e²) i długości cięciwy PQ.","Wyznaczenie wysokości SM przekroju z twierdzenia Pitagorasa.","Obliczenie pola przekroju.","Wyznaczenie tangensa kąta SMO."),
 c:{q:`Promień podstawy stożka jest równy ${r}, a wysokość jest równa ${H}. Płaszczyzna przechodząca przez wierzchołek stożka przecina podstawę wzdłuż cięciwy odległej od środka podstawy o ${e} (rysunek). Pole przekroju jest równe`,a:N(S),w:[N(r*H),N(w*H),N(S+r),N(S/2),N(2*S)].filter(x=>x!==N(S))}}};
S3("r",gR9,true);

/* R10 kula wpisana w stożek: przekrój osiowy */
const gR10=()=>{const t=pk([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[12,5,13],[4,3,5]]),r=t[0],H=t[1],l=t[2],rho=r*H/(r+l);ok(near(rho,2*(r*H)/(2*r+2*l),1e-9),"pr10i");
 // rysunek: trójkąt osiowy z okręgiem wpisanym
 const P=D.geo([[-r,0],[r,0],[0,H],[0,-0.001]],{w:340,h:290,pad:34});
 P.poly([[-r,0],[r,0],[0,H]],{c:K.f,w:2});P.circ(0,rho,rho,{c:K.g,w:2});P.pt(0,rho,"",{r:2.8});P.seg(0,0,0,H,{c:K.mut,dash:1,w:1.3});P.seg(0,rho,rho*0,0,{c:K.g,w:0});
 P.px(P.X(0)+8,P.Y(rho)-4,"ρ",{c:K.g,b:1,a:"start"});P.px(P.X(-r/2),P.Y(0)+17,"r",{c:K.ink,b:1});P.px(P.X(-r/2)-12,P.Y(H/2)-4,"l",{c:K.ink,b:1,a:"end"});P.px(P.X(0)-6,P.Y(H*0.8),"H",{c:K.ink,b:1,a:"end"});P.px(P.X(0),P.Y(H)-8,"S",{c:K.ink,b:1});
 const fq=P.out("Przekrój osiowy stożka z okręgiem wielkim kuli wpisanej");const rs=fr(r*H,r+l);
 return{fq,q:`Promień podstawy stożka jest równy ${r}, a wysokość jest równa ${H}. W stożek wpisano kulę (styczną do podstawy i do powierzchni bocznej). Na rysunku przedstawiono przekrój osiowy stożka z okręgiem wielkim kuli. Oblicz promień kuli oraz pole jej powierzchni.`,
 s:[`Przekrój osiowy stożka płaszczyzną przez oś jest trójkątem równoramiennym o podstawie ${2*r} i wysokości ${H}. Kula wpisana w stożek daje w tym przekroju okrąg wpisany w ten trójkąt, więc ρ to promień okręgu wpisanego.`,`Tworząca: l = √(${r}² + ${H}²) = ${l}. Pole trójkąta: P = ½·${2*r}·${H} = ${r*H}, połowa obwodu: p = (${2*r} + 2·${l})/2 = ${r+l}.`,`Ze wzoru P = p·ρ: ρ = ${r*H}/${r+l} = ${rs}.`,`Pole powierzchni kuli: 4πρ² = 4π·(${rs})² = ${fr(4*(r*H)**2,(r+l)**2)}π.`],
 a:`ρ = ${rs}, pole = ${fr(4*(r*H)**2,(r+l)**2)}π`,sc:sc("Zauważenie, że w przekroju osiowym kula daje okrąg wpisany w trójkąt.","Obliczenie tworzącej l oraz pola i półobwodu trójkąta.","Obliczenie promienia ρ ze wzoru P = p·ρ.","Obliczenie pola powierzchni kuli."),
 c:{q:`Promień podstawy stożka jest równy ${r}, a wysokość jest równa ${H}. Promień kuli wpisanej w ten stożek (rysunek przedstawia przekrój osiowy) jest równy`,a:rs,w:[fr(r*H,2*r+l),fr(r*H,r+H),fr(r+H-l,1)].filter((x,i,ar)=>x!==rs&&ar.indexOf(x)===i)}}};
S3("r",gR10,true);

/* R11 kula wpisana w ostrosłup (przekrój SMN) */
const gR11=()=>{const t=pk([[3,4],[6,8],[5,12],[4,3],[12,5],[8,6]]),h2=t[0],H=t[1],a=2*h2,m=Math.sqrt(H*H+h2*h2);ok(Number.isInteger(m),"pr11i");
 const {V,F}=pyrV(a,H),Mp=[a/2,0,0],Np=[a/2,a,0],sec=section(V,F,V[4],Mp,Np),rho=h2*H/(h2+m);
 const fq=poly3(V,F,{names:["A","B","C","D","S"],sec,secNames:[[Mp,"M",0,16],[Np,"N",0,-10]],lines:[[[a/2,a/2,0],V[4],K.ok,1]]}).out("Ostrosłup prawidłowy czworokątny z przekrojem SMN");
 const rs=fr(h2*H,h2+m),Vp=fr(a*a*H,3);
 return{fq,q:`Podstawą ostrosłupa prawidłowego czworokątnego ABCDS jest kwadrat o boku ${a}, a wysokość jest równa ${H}. Punkty M i N są środkami krawędzi AB i CD. W ostrosłup wpisano kulę (styczną do wszystkich pięciu ścian). Oblicz promień tej kuli oraz objętość ostrosłupa, korzystając z przekroju SMN (rysunek).`,
 s:[`Płaszczyzna SMN jest płaszczyzną symetrii ostrosłupa i zawiera środek kuli wpisanej. Przekrój kuli tą płaszczyzną to koło wielkie, które jest styczne do boków trójkąta SMN (do podstawy MN oraz do ścian bocznych w odcinkach SM i SN), czyli jest okręgiem wpisanym w trójkąt SMN.`,`Trójkąt SMN jest równoramienny: |MN| = ${a}, |SM| = |SN| = √(${H}² + ${h2}²) = ${m}, a wysokość SO = ${H}. Pole: P = ½·${a}·${H} = ${a*H/2}, półobwód: p = (${a} + 2·${m})/2 = ${(a+2*m)/2}.`,`Promień okręgu wpisanego: ρ = P/p = ${a*H/2}/${(a+2*m)/2} = ${rs}.`,`Objętość ostrosłupa: V = ⅓·${a}²·${H} = ${Vp}.`],
 a:`ρ = ${rs}, V = ${Vp}`,sc:sc("Zauważenie, że koło wielkie kuli jest wpisane w trójkąt SMN.","Obliczenie |SM| oraz pola i półobwodu trójkąta SMN.","Obliczenie promienia kuli ρ = P/p.","Obliczenie objętości ostrosłupa."),
 c:{q:`Podstawą ostrosłupa prawidłowego czworokątnego jest kwadrat o boku ${a}, a wysokość jest równa ${H}. Promień kuli wpisanej w ten ostrosłup jest równy`,a:rs,w:[fr(h2*H,h2+H),fr(a*H,a+2*m),fr(H*m,h2+m)].filter((x,i,ar)=>x!==rs&&ar.indexOf(x)===i)}}};
S3("r",gR11,true);

/* R12 sześcian: przekrój BDM */
const gR12=()=>{const a=pk([2,4,6,8]),V=boxV(a,a,a),Mp=[a,a,a/2],sec=section(V,F4,V[1],V[3],Mp);const S=a*a*Math.sqrt(6)/4;ok(sec.length===3&&near(area3(sec),S,1e-6),"pr12");
 const fq=poly3(V,F4,{names:BN,sec,secNames:[[Mp,"M",10,0]],dims:[[0,1,String(a)]]}).out("Sześcian z przekrojem BDM");
 return{fq,q:`Krawędź sześcianu ABCDA₁B₁C₁D₁ ma długość ${a}. Punkt M jest środkiem krawędzi CC₁. Płaszczyzna przechodząca przez punkty B, D i M przecina sześcian (rysunek). Oblicz pole przekroju BDM oraz tangens kąta nachylenia płaszczyzny przekroju do płaszczyzny podstawy.`,
 s:[`Przekrój BDM jest trójkątem równoramiennym: |BM| = |DM| = √(${a}² + (${a}/2)²) = ${a}√5/2, a |BD| = ${a}√2 (przekątna podstawy).`,`Wysokość trójkąta BDM opuszczona z M na BD: h² = (${a}√5/2)² − (${a}√2/2)² = ${5*a*a/4} − ${a*a/2} = ${3*a*a/4}, więc h = ${a}√3/2.`,`Pole: P = ½·|BD|·h = ½·${a}√2·${a}√3/2 = ${fR(a*a,4,6)}.`,`Niech E będzie środkiem BD. CE ⟂ BD (przekątne kwadratu) i |CE| = ${a}√2/2; ponadto ME ⟂ BD. Kąt nachylenia płaszczyzny przekroju do podstawy to kąt MEC: tg∠MEC = |CM|/|CE| = (${a}/2)/(${a}√2/2) = 1/√2 = √2/2.`],
 a:`P = ${fR(a*a,4,6)}, tgα = √2/2`,sc:sc("Wyznaczenie boków trójkąta BDM.","Obliczenie wysokości trójkąta BDM i jego pola.","Wskazanie kąta MEC jako kąta nachylenia płaszczyzny przekroju.","Obliczenie tangensa tego kąta."),
 c:{q:`Krawędź sześcianu ABCDA₁B₁C₁D₁ ma długość ${a}, a punkt M jest środkiem krawędzi CC₁. Pole przekroju BDM (rysunek) jest równe`,a:fR(a*a,4,6),w:[fR(a*a,2,6),fR(a*a,4,3),fR(a*a,2,5)]}}};
S3("r",gR12,true);
})();
