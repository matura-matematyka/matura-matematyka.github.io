/* gdow.js: dowody geometryczne w stylu CKE (podstawa: 12, rozszerzenie: 12). Każde zadanie ma rysunek liczony ze współrzędnych
   (kształt figury jest losowy, a twierdzenie sprawdzane liczbowo w check()), pełne rozwiązanie w krokach i schemat punktowania. */
(()=>{
const {K,LT,GT,reg,gf,V2,dist,ang,area2,foot,inter,circum,incenter,polar,near,rf}=G5;
const T="dow",D2R=Math.PI/180;
const ok=(c,m)=>check(c,m);
const unit=v=>{const l=V2.len(v);return[v[0]/l,v[1]/l]};
const bis=(V,a,b)=>V2.add(V,V2.add(unit(V2.sub(a,V)),unit(V2.sub(b,V))));
const dd=x=>Math.round(x*10)/10;
const sc3=(a,b,c)=>mkSc([[a,1],[b,1],[c,1]]);
const fS=(pts,o)=>gf(pts,o).out("Rysunek pomocniczy do rozwiązania");
const stp=(extra)=>extra;
const fq=(pts,o,alt)=>gf(pts,o).out(alt||"Rysunek do zadania");
const gold={c:K.g,w:2},dash={c:K.mut,dash:1,w:1.5};

/* ============ PODSTAWA ============ */
/* P1 dwusieczne kątów przy ramieniu trapezu */
reg("p",T,()=>{const w=rf(4.4,5.4),dx=rf(.2,1.2),h=rf(2.4,3.2),u=rf(2,3.2),A=[0,0],B=[w,0],D=[dx,h],C=[dx+u,h];
 const S=inter(A,bis(A,B,D),D,bis(D,C,A));ok(near(ang(S,A,D),90,1e-6),"dp1");
 const o={segs:[["A","B"],["B","C"],["C","D"],["D","A"],["A","S",gold],["D","S",gold]],angs:[["A","B","S","α"],["A","S","D","α"],["D","C","S","β"],["D","S","A","β"]],rang:[["S","A","D"]]};
 const fg=fq({A,B,C,D,S},o,"Trapez ABCD z dwusiecznymi kątów A i D przecinającymi się w punkcie S");
 return{q:`Dany jest trapez ABCD o podstawach AB i CD. Dwusieczne kątów DAB i ADC przecinają się w punkcie S. Udowodnij, że kąt ASD jest prosty.${fg}`,
 s:[`Oznaczmy |∠DAB| = 2α i |∠ADC| = 2β. Dwusieczne dzielą te kąty na połowy: |∠SAD| = α oraz |∠SDA| = β.`,`Odcinki AB i CD są równoległe, a AD jest ich wspólną sieczną, więc kąty DAB i ADC są kątami wewnętrznymi jednostronnymi: 2α + 2β = 180°.`,`Stąd α + β = 90°.`,`W trójkącie ASD: |∠ASD| = 180° − α − β = 180° − 90° = 90°. To kończy dowód. ∎`],
 a:"Dowód zakończony: |∠ASD| = 90°.",sc:sc3("Oznaczenie kątów i wykorzystanie dwusiecznych.","Zapisanie 2α + 2β = 180° (kąty jednostronne przy równoległych) i wyznaczenie α + β = 90°.","Obliczenie |∠ASD| z sumy kątów w trójkącie i wniosek.")}},1);

/* P2 równoramienny: równe dwusieczne kątów przy podstawie */
reg("p",T,()=>{const c=rf(4.4,5.6),hh=rf(2.8,4),A=[0,0],B=[c,0],C=[c/2,hh],I=incenter(A,B,C),Dd=inter(A,I,B,C),E=inter(B,I,A,C);
 ok(near(dist(A,Dd),dist(B,E),1e-6),"dp2");
 const o={segs:[["A","B"],["B","C"],["C","A"],["A","D",gold],["B","E",gold]]};
 o.angs=[["A","B","D","½α"],["B","A","E","½α"]];
 const fg=fq({A,B,C,D:Dd,E},o,"Trójkąt równoramienny ABC z dwusiecznymi AD i BE");
 return{q:`W trójkącie ABC dane są |AC| = |BC|. Punkty D i E leżą odpowiednio na bokach BC i AC, przy czym AD i BE są dwusiecznymi kątów BAC i ABC. Udowodnij, że |AD| = |BE|.${fg}`,
 s:[`Trójkąt ABC jest równoramienny (|AC| = |BC|), więc kąty przy podstawie są równe: |∠BAC| = |∠ABC| = α.`,`Dwusieczne dzielą te kąty na połowy: |∠BAD| = |∠ABE| = α/2.`,`Rozpatrzmy trójkąty ABD i BAE: bok AB jest wspólny, |∠BAD| = |∠ABE| = α/2 oraz |∠ABD| = |∠BAE| = α.`,`Trójkąty ABD i BAE są przystające (cecha kbk), więc odpowiednie boki są równe: |AD| = |BE|. ∎`],
 a:"Dowód zakończony: |AD| = |BE|.",sc:sc3("Zapisanie równości kątów przy podstawie i ich połówek.","Wskazanie dwóch trójkątów i trzech par równych elementów (bok wspólny AB i dwa kąty).","Zastosowanie cechy przystawania kbk i wniosek |AD| = |BE|.")}},1);

/* P3 trójkąt równoboczny: AD=BE=CF => DEF równoboczny */
reg("p",T,()=>{const a=rf(5,5.8),A=[0,0],B=[a,0],C=[a/2,a*Math.sqrt(3)/2],t=rf(.28,.42),Dd=V2.lerp(A,B,t),E=V2.lerp(B,C,t),F=V2.lerp(C,A,t);
 ok(near(dist(Dd,E),dist(E,F),1e-6)&&near(dist(E,F),dist(F,Dd),1e-6),"dp3");
 const o={segs:[["A","B"],["B","C"],["C","A"],["D","E",gold],["E","F",gold],["F","D",gold]],ticks:[["A","D",1],["B","E",1],["C","F",1]]};
 const fg=fq({A,B,C,D:Dd,E,F},o,"Trójkąt równoboczny ABC i trójkąt DEF wpisany w niego");
 return{q:`Na bokach AB, BC i CA trójkąta równobocznego ABC wybrano punkty D, E i F tak, że |AD| = |BE| = |CF|. Udowodnij, że trójkąt DEF jest równoboczny.${fg}`,
 s:[`Niech |AB| = |BC| = |CA| = a oraz |AD| = |BE| = |CF| = x. Wtedy |DB| = |EC| = |FA| = a − x.`,`Rozpatrzmy trójkąty ADF, BED i CFE. W każdym z nich dwa boki mają długości x oraz a − x, a kąt między nimi ma miarę 60° (kąt trójkąta równobocznego).`,`Z cechy bkb trójkąty ADF, BED i CFE są przystające.`,`Stąd |DF| = |ED| = |FE|, czyli trójkąt DEF jest równoboczny. ∎`],
 a:"Dowód zakończony: |DE| = |EF| = |FD|.",sc:sc3("Wyznaczenie |DB| = |EC| = |FA| = a − x.","Wskazanie trzech trójkątów z równymi bokami i kątem 60° między nimi.","Zastosowanie cechy bkb i wniosek o równości boków DEF.")}},1);

/* P4 kąt oparty na średnicy */
reg("p",T,()=>{const O=[0,0],r=2,A=[-r,0],B=[r,0],th=rf(40,140),C=polar(O,r,th);ok(near(ang(C,A,B),90,1e-6),"dp4");
 const o={segs:[["A","B"],["A","C"],["C","B"],["O","C",{c:K.mut,dash:1,w:1.5}]],circ:[[0,0,r]],lo:{O:[9,16]},angs:[["A","B","C","α"],["B","A","C","β"]]};
 const fg=fq({A,B,C,O},o,"Okrąg o środku O, średnica AB i punkt C na okręgu");
 const o2=Object.assign({},o,{angs:[["A","B","C","α"],["B","A","C","β"],["C","A","O","α",{r:16}],["C","O","B","β",{r:16}]]});
 return{q:`Punkty A i B są końcami średnicy okręgu o środku O, a punkt C (różny od A i B) leży na tym okręgu. Udowodnij, że kąt ACB jest prosty.${fg}`,
 s:[`Odcinki OA, OB i OC są promieniami okręgu, więc |OA| = |OB| = |OC|. Trójkąty AOC i BOC są równoramienne.`,`Oznaczmy |∠OAC| = |∠OCA| = α (kąty przy podstawie trójkąta AOC) oraz |∠OBC| = |∠OCB| = β.`,`W trójkącie ABC suma kątów jest równa 180°: α + β + (α + β) = 180°, bo |∠ACB| = |∠OCA| + |∠OCB| = α + β.`,`Zatem 2(α + β) = 180°, czyli |∠ACB| = α + β = 90°. ∎`],
 a:"Dowód zakończony: |∠ACB| = 90°.",sc:sc3("Zauważenie, że trójkąty AOC i BOC są równoramienne (promienie) i oznaczenie kątów.","Zapisanie sumy kątów trójkąta ABC: α + β + (α + β) = 180°.","Obliczenie |∠ACB| = 90°.")}},1);

/* P5 styczne z jednego punktu */
reg("p",T,()=>{const O=[0,0],r=1.6,d=rf(3.6,4.6),th=rf(-25,25),Pp=polar(O,d,th),ph=Math.acos(r/d)/D2R,A=polar(O,r,th+ph),B=polar(O,r,th-ph);
 ok(near(dist(Pp,A),dist(Pp,B),1e-6)&&near(V2.dot(V2.sub(A,O),V2.sub(Pp,A)),0,1e-6),"dp5");
 const o={segs:[["P","A"],["P","B"],["O","A",{c:K.mut,dash:1,w:1.5}],["O","B",{c:K.mut,dash:1,w:1.5}],["O","P",{c:K.mut,dash:1,w:1.5}]],circ:[[0,0,r]],rang:[["A","O","P"],["B","O","P"]],lo:{O:[-9,16]}};
 const fg=fq({O,A,B,P:Pp},o,"Okrąg o środku O i dwie styczne poprowadzone z punktu P");
 return{q:`Z punktu P leżącego poza okręgiem o środku O poprowadzono dwie styczne do tego okręgu, dotykające go w punktach A i B. Udowodnij, że |PA| = |PB| oraz że półprosta PO jest dwusieczną kąta APB.${fg}`,
 s:[`Styczna jest prostopadła do promienia poprowadzonego do punktu styczności, więc |∠OAP| = |∠OBP| = 90°.`,`Trójkąty OAP i OBP są prostokątne, mają wspólną przeciwprostokątną OP oraz równe przyprostokątne |OA| = |OB| = r (promienie).`,`Z cechy przystawania (przeciwprostokątna i przyprostokątna) trójkąty OAP i OBP są przystające.`,`Stąd |PA| = |PB| oraz |∠APO| = |∠BPO|, czyli PO jest dwusieczną kąta APB. ∎`],
 a:"Dowód zakończony: |PA| = |PB| i |∠APO| = |∠BPO|.",sc:sc3("Uzasadnienie kątów prostych (styczna ⟂ promień).","Wskazanie dwóch trójkątów prostokątnych z równymi przyprostokątnymi i wspólną przeciwprostokątną.","Wniosek o równości |PA| = |PB| i równości kątów (dwusieczna).")}},1);

/* P6 środkowa do przeciwprostokątnej */
reg("p",T,()=>{const a=rf(2.6,3.6),b=rf(3.8,5),C=[0,0],A=[b,0],B=[0,a],M=V2.mid(A,B),Dd=[b,a];ok(near(dist(C,M),dist(A,B)/2,1e-9),"dp6");
 const base={segs:[["A","B"],["A","C"],["C","B"],["C","M",gold]],rang:[["C","A","B"]],lo:{C:[-12,14],M:[12,-8]}};
 const fg=fq({A,B,C,M},base,"Trójkąt prostokątny ABC z kątem prostym przy wierzchołku C i środkiem M przeciwprostokątnej");
 const fsol=fS({A,B,C,M,D:Dd},{segs:[["A","B"],["A","C"],["C","B"],["C","M",gold],["A","D",dash],["B","D",dash],["C","D",dash]],rang:[["C","A","B"]],lo:{C:[-12,14],M:[-12,-6]}});
 return{q:`W trójkącie prostokątnym ABC kąt przy wierzchołku C jest prosty, a punkt M jest środkiem przeciwprostokątnej AB. Udowodnij, że |CM| = ½|AB|.${fg}`,
 s:[`Uzupełniamy trójkąt do prostokąta ACBD (punkt D jest czwartym wierzchołkiem, rysunek). Czworokąt ACBD ma trzy kąty proste (przy C oraz z konstrukcji), więc jest prostokątem.${fsol}`,`Przekątne prostokąta są równej długości i dzielą się na połowy: |AB| = |CD| oraz przecinają się w punkcie M, który jest środkiem każdej z nich.`,`Zatem |CM| = ½|CD| = ½|AB|. ∎`],
 a:"Dowód zakończony: |CM| = ½|AB|.",sc:sc3("Uzupełnienie trójkąta do prostokąta ACBD (uzasadnienie, że to prostokąt).","Własność przekątnych prostokąta: równe i dzielą się na połowy w punkcie M.","Wniosek |CM| = ½|CD| = ½|AB|.")}},1);

/* P7 odcinek łączący środki boków */
reg("p",T,()=>{const A=[0,0],B=[rf(5,6),0],C=[rf(1.2,3.6),rf(3.2,4.4)],Dd=V2.mid(A,C),E=V2.mid(B,C);ok(near(dist(Dd,E),dist(A,B)/2,1e-9),"dp7");
 const fg=fq({A,B,C,D:Dd,E},{segs:[["A","B"],["B","C"],["C","A"],["D","E",gold]],ticks:[["A","D",1],["D","C",1],["B","E",2],["E","C",2]]},"Trójkąt ABC i odcinek DE łączący środki boków AC i BC");
 return{q:`W trójkącie ABC punkty D i E są środkami boków AC i BC. Udowodnij, że odcinek DE jest równoległy do boku AB oraz |DE| = ½|AB|.${fg}`,
 s:[`Z założenia |CD| = ½|CA| oraz |CE| = ½|CB|, więc |CD|/|CA| = |CE|/|CB| = ½.`,`Trójkąty CDE i CAB mają wspólny kąt przy wierzchołku C, a boki tego kąta są proporcjonalne (skala ½). Z cechy bkb trójkąty są podobne w skali ½.`,`Z podobieństwa: |DE|/|AB| = ½, czyli |DE| = ½|AB|.`,`Odpowiadające sobie kąty są równe: |∠CDE| = |∠CAB|. Są to kąty odpowiadające przy prostych DE i AB oraz siecznej AC, więc DE ∥ AB. ∎`],
 a:"Dowód zakończony: DE ∥ AB i |DE| = ½|AB|.",sc:sc3("Wykazanie proporcjonalności boków |CD|/|CA| = |CE|/|CB| = ½.","Uzasadnienie podobieństwa trójkątów CDE i CAB (cecha bkb) i wniosek |DE| = ½|AB|.","Wykazanie równoległości z równości kątów odpowiadających.")}},1);

/* P8 czworokąt Varignona */
reg("p",T,()=>{const A=[0,0],B=[rf(5,6),rf(-.4,.3)],C=[rf(4,5.2),rf(3.4,4.4)],Dd=[rf(.2,1.2),rf(2.8,4)];const Kk=V2.mid(A,B),L=V2.mid(B,C),M=V2.mid(C,Dd),Nn=V2.mid(Dd,A);
 ok(near(Kk[0]+M[0],L[0]+Nn[0],1e-9)&&near(Kk[1]+M[1],L[1]+Nn[1],1e-9),"dp8");
 const mk=(ex)=>({segs:[["A","B"],["B","C"],["C","D"],["D","A"],["K","L",gold],["L","M",gold],["M","N",gold],["N","K",gold]].concat(ex||[])});
 const P={A,B,C,D:Dd,K:Kk,L,M,N:Nn};
 return{q:`W dowolnym czworokącie wypukłym ABCD punkty K, L, M i N są środkami boków AB, BC, CD i DA. Udowodnij, że czworokąt KLMN jest równoległobokiem.${fq(P,mk(),"Czworokąt ABCD i czworokąt KLMN utworzony ze środków jego boków")}`,
 s:[`Narysujmy przekątną AC (rysunek).${fS(P,mk([["A","C",dash]]))}`,`W trójkącie ABC odcinek KL łączy środki boków AB i BC, więc KL ∥ AC oraz |KL| = ½|AC| (odcinek łączący środki boków).`,`W trójkącie ACD odcinek NM łączy środki boków AD i CD, więc NM ∥ AC oraz |NM| = ½|AC|.`,`Zatem KL ∥ NM i |KL| = |NM|. Czworokąt, którego dwa boki są równoległe i równej długości, jest równoległobokiem. ∎`],
 a:"Dowód zakończony: KLMN jest równoległobokiem.",sc:sc3("Poprowadzenie przekątnej AC i wskazanie dwóch trójkątów (ABC oraz ACD).","Zastosowanie własności odcinka łączącego środki boków: KL ∥ AC, NM ∥ AC, |KL| = |NM| = ½|AC|.","Wniosek: KLMN jest równoległobokiem (para boków równoległych i równych).")}},1);

/* P9 punkt wewnątrz równoległoboku: pola */
reg("p",T,()=>{const w=rf(5,6),sh=rf(.6,1.6),h=rf(3,3.8),A=[0,0],B=[w,0],C=[w+sh,h],Dd=[sh,h],Pp=[rf(sh+1.6,w-.4),rf(.8,h-.8)];
 const F1=[Pp[0],0],F2=[Pp[0],h];const S1=area2([A,B,Pp]),S2=area2([C,Dd,Pp]),S=area2([A,B,C,Dd]);ok(near(S1+S2,S/2,1e-9),"dp9");
 const P={A,B,C,D:Dd,P:Pp};const mk=(ex)=>({segs:[["A","B"],["B","C"],["C","D"],["D","A"],["P","A",{c:K.g,w:1.6}],["P","B",{c:K.g,w:1.6}],["P","C",{c:K.g,w:1.6}],["P","D",{c:K.g,w:1.6}]].concat(ex||[]),fill2:[["A","B","P"],["C","D","P"]]});
 const P2=Object.assign({},P,{F1,F2});
 return{q:`Punkt P leży wewnątrz równoległoboku ABCD. Udowodnij, że suma pól trójkątów ABP i CDP jest równa połowie pola równoległoboku ABCD.${fq(P,mk(),"Równoległobok ABCD z punktem P w środku i czterema odcinkami PA, PB, PC, PD")}`,
 s:[`Przez punkt P prowadzimy prostą prostopadłą do AB i CD; przecina ona AB w punkcie F₁, a CD w F₂ (rysunek). Oznaczmy h₁ = |PF₁|, h₂ = |PF₂|.${fS(P2,Object.assign(mk([["F1","F2",dash]]),{rang:[["F1","B","P"]],lo:{F1:[0,16],F2:[0,-8]}}))}`,`Ponieważ AB ∥ CD, a punkt P leży między tymi prostymi, h₁ + h₂ = h, gdzie h jest wysokością równoległoboku (odległością prostych AB i CD).`,
  `Pola trójkątów: P(ABP) = ½|AB|·h₁ oraz P(CDP) = ½|CD|·h₂. Wiemy, że |AB| = |CD|.`,`Suma: P(ABP) + P(CDP) = ½|AB|·(h₁ + h₂) = ½|AB|·h = ½·P(ABCD). ∎`],
 a:"Dowód zakończony: P(ABP) + P(CDP) = ½·P(ABCD).",sc:sc3("Wprowadzenie wysokości h₁, h₂ trójkątów ABP i CDP i zauważenie h₁ + h₂ = h.","Zapisanie pól trójkątów i skorzystanie z |AB| = |CD|.","Wniosek: suma pól to ½|AB|·h = ½·P(ABCD).")}},1);

/* P10 środek okręgu wpisanego: kąt AIB */
reg("p",T,()=>{const A=[0,0],B=[rf(5.4,6.2),0],C=[rf(1.6,4.4),rf(3.2,4.4)];const I=incenter(A,B,C);const g=ang(C,A,B);ok(near(ang(I,A,B),90+g/2,1e-6),"dp10");
 const fg=fq({A,B,C,I},{segs:[["A","B"],["B","C"],["C","A"],["A","I",gold],["B","I",gold]],angs:[["A","B","I","α/2",{r:24}],["B","A","I","β/2",{r:24}]],lo:{I:[2,18]}},"Trójkąt ABC z dwusiecznymi kątów A i B przecinającymi się w punkcie I");
 return{q:`W trójkącie ABC dwusieczne kątów przy wierzchołkach A i B przecinają się w punkcie I. Udowodnij, że |∠AIB| = 90° + ½|∠ACB|.${fg}`,
 s:[`Oznaczmy |∠BAC| = α, |∠ABC| = β, |∠ACB| = γ. Wtedy α + β + γ = 180°, czyli α + β = 180° − γ.`,`Dwusieczne dzielą kąty na połowy: |∠IAB| = α/2 oraz |∠IBA| = β/2.`,`W trójkącie ABI: |∠AIB| = 180° − α/2 − β/2 = 180° − ½(α + β).`,`Podstawiamy α + β = 180° − γ: |∠AIB| = 180° − ½(180° − γ) = 180° − 90° + ½γ = 90° + ½γ. ∎`],
 a:"Dowód zakończony: |∠AIB| = 90° + ½|∠ACB|.",sc:sc3("Oznaczenia kątów i zapis α + β + γ = 180°.","Zapisanie |∠AIB| = 180° − α/2 − β/2 w trójkącie ABI.","Podstawienie α + β = 180° − γ i otrzymanie wyniku.")}},1);

/* P11 suma odległości od boków trójkąta równobocznego */
reg("p",T,()=>{const a=rf(5.4,6),A=[0,0],B=[a,0],C=[a/2,a*Math.sqrt(3)/2];let Pp;do Pp=[rf(.9,a-.9),rf(.7,a*.8)];while(area2([A,B,Pp])+area2([B,C,Pp])+area2([C,A,Pp])-area2([A,B,C])>1e-6);
 const f1=foot(Pp,A,B),f2=foot(Pp,B,C),f3=foot(Pp,C,A);const h=a*Math.sqrt(3)/2;ok(near(dist(Pp,f1)+dist(Pp,f2)+dist(Pp,f3),h,1e-6),"dp11");
 const P={A,B,C,P:Pp},P2={A,B,C,P:Pp,K:f1,L:f2,M:f3};
 return{q:`Punkt P leży wewnątrz trójkąta równobocznego ABC o boku a i wysokości h. Odległości punktu P od boków AB, BC i CA są równe odpowiednio d₁, d₂ i d₃. Udowodnij, że d₁ + d₂ + d₃ = h.${fq(P,{segs:[["A","B"],["B","C"],["C","A"],["P","A",{c:K.mut,dash:1,w:1.4}],["P","B",{c:K.mut,dash:1,w:1.4}],["P","C",{c:K.mut,dash:1,w:1.4}]]},"Trójkąt równoboczny ABC i punkt P wewnątrz niego")}`,
 s:[`Prowadzimy z punktu P prostopadłe do boków: ich długości to d₁, d₂, d₃ (rysunek). Odcinki PA, PB i PC dzielą trójkąt ABC na trójkąty ABP, BCP i CAP.${fS(P2,{segs:[["A","B"],["B","C"],["C","A"],["P","K",gold],["P","L",gold],["P","M",gold],["P","A",dash],["P","B",dash],["P","C",dash]],rang:[["K","A","P"],["L","B","P"],["M","C","P"]],lo:{K:[0,16],L:[10,0],M:[-10,0]}})}`,`Pola tych trójkątów: P(ABP) = ½a·d₁, P(BCP) = ½a·d₂, P(CAP) = ½a·d₃ (wszystkie boki mają długość a).`,`Suma pól jest równa polu trójkąta ABC: ½a·d₁ + ½a·d₂ + ½a·d₃ = ½a·h.`,`Dzielimy obie strony przez ½a (a ≠ 0): d₁ + d₂ + d₃ = h. ∎`],
 a:"Dowód zakończony: d₁ + d₂ + d₃ = h.",sc:sc3("Podział trójkąta ABC na trzy trójkąty o wspólnym wierzchołku P i wysokościach d₁, d₂, d₃.","Zapisanie pól trzech trójkątów i równości sumy pól z polem ABC.","Przekształcenie do d₁ + d₂ + d₃ = h.")}},1);

/* P12 wysokość na przeciwprostokątną */
reg("p",T,()=>{const a=rf(2.8,3.4),b=rf(4.2,5),C=[0,0],A=[b,0],B=[0,a],Dd=foot(C,A,B);ok(near(dist(C,Dd)**2,dist(A,Dd)*dist(B,Dd),1e-9),"dp12");
 const fg=fq({A,B,C,D:Dd},{segs:[["A","B"],["A","C"],["C","B"],["C","D",gold]],rang:[["C","A","B"],["D","C","A"]],angs:[["A","C","D","α"]],lo:{C:[-12,14]}},"Trójkąt prostokątny ABC z wysokością CD poprowadzoną do przeciwprostokątnej");
 return{q:`W trójkącie prostokątnym ABC kąt przy wierzchołku C jest prosty, a punkt D jest spodkiem wysokości poprowadzonej z wierzchołka C na przeciwprostokątną AB. Udowodnij, że |CD|² = |AD|·|DB|.${fg}`,
 s:[`Niech |∠ACD| = α. Ponieważ |∠ACB| = 90°, to |∠DCB| = 90° − α.`,`W trójkącie prostokątnym ADC: |∠CAD| = 90° − α. W trójkącie prostokątnym CDB: |∠CBD| = 90° − |∠DCB| = α.`,`Trójkąty ADC i CDB mają zatem kąty: ADC = CDB = 90° oraz |∠DAC| = 90° − α = |∠DCB|. Są podobne (cecha kk).`,`Z podobieństwa (odpowiadające boki: AD ↔ CD oraz CD ↔ DB): |AD|/|CD| = |CD|/|DB|.`,`Stąd |CD|² = |AD|·|DB|. ∎`],
 a:"Dowód zakończony: |CD|² = |AD|·|DB|.",sc:sc3("Obliczenie kątów w trójkątach ADC i CDB (z sumy kątów).","Uzasadnienie podobieństwa trójkątów ADC i CDB (cecha kk).","Zapisanie proporcji odpowiednich boków i wniosek |CD|² = |AD|·|DB|.")}},1);

/* ============ ROZSZERZENIE ============ */
const sc4=(a,b,c,d)=>mkSc([[a,1],[b,1],[c,1],[d,1]]);
const onc=(O,r,deg)=>polar(O,r,deg);
/* R1 czworokąt wpisany */
reg("r",T,()=>{const O=[0,0],r=2,a0=rf(10,40),g=[rf(60,100),rf(70,100),rf(60,100)];const t=[a0,a0+g[0],a0+g[0]+g[1],a0+g[0]+g[1]+g[2]];ok(360-t[3]+t[0]>40,"dr1a");
 const A=onc(O,r,t[0]),B=onc(O,r,t[1]),C=onc(O,r,t[2]),Dd=onc(O,r,t[3]);ok(near(ang(A,B,Dd)+ang(C,B,Dd),180,1e-6),"dr1");
 const fg=fq({A,B,C,D:Dd,O},{segs:[["A","B"],["B","C"],["C","D"],["D","A"]],circ:[[0,0,r]],angs:[["A","D","B","α",{r:17}],["C","B","D","β",{r:17}]],lo:{O:[9,16]}},"Czworokąt ABCD wpisany w okrąg");
 return{q:`Czworokąt wypukły ABCD jest wpisany w okrąg. Udowodnij, że |∠BAD| + |∠BCD| = 180°.${fg}`,
 s:[`Oznaczmy przez α = |∠BAD| i β = |∠BCD|. Kąt BAD jest kątem wpisanym opartym na łuku BCD (tym, który nie zawiera punktu A), a kąt BCD – kątem wpisanym opartym na łuku BAD (nie zawierającym C).`,`Kąt wpisany ma miarę równą połowie miary łuku, na którym jest oparty: α = ½·|łuk BCD|, β = ½·|łuk BAD|.`,`Łuki BCD i BAD razem tworzą cały okrąg, więc |łuk BCD| + |łuk BAD| = 360°.`,`Zatem α + β = ½·360° = 180°. ∎`],
 a:"Dowód zakończony: |∠BAD| + |∠BCD| = 180°.",sc:sc3("Wskazanie łuków, na których oparte są kąty BAD i BCD.","Zapisanie α = ½|łuk BCD| i β = ½|łuk BAD| (twierdzenie o kącie wpisanym).","Wykorzystanie |łuk BCD| + |łuk BAD| = 360° i wniosek.")}},1);

/* R2 czworokąt opisany na okręgu */
reg("r",T,()=>{const r=1.5,O=[0,0];let t;do{const g=[rf(60,120),rf(60,120),rf(60,120)],s=g[0]+g[1]+g[2],g4=360-s;if(g4>55&&g4<125&&g.every(x=>x>55)){t=[20,20+g[0],20+g[0]+g[1],20+s];break}}while(true);
 const T4=t.map(x=>onc(O,r,x));const V=[0,1,2,3].map(i=>{const a=t[i],b=t[(i+1)%4]+(i===3?360:0);return onc(O,r/Math.cos((b-a)*D2R/2),(a+b)/2)});
 // wierzchołki: V[i] leży między punktami styczności i oraz i+1
 const A=V[3],B=V[0],C=V[1],Dd=V[2];const Kp=T4[0],Lp=T4[1],Mp=T4[2],Np=T4[3];
 ok(near(dist(A,B)+dist(C,Dd),dist(B,C)+dist(Dd,A),1e-6),"dr2");
 // K na AB (między A i B): punkt styczności t0 leży między V[3] i V[0]
 const P={A,B,C,D:Dd,K:Kp,L:Lp,M:Mp,N:Np};
 const fg=fq({A,B,C,D:Dd,O},{segs:[["A","B"],["B","C"],["C","D"],["D","A"]],circ:[[0,0,r]],lo:{O:[8,16]}},"Czworokąt ABCD opisany na okręgu");
 return{q:`Na okręgu opisano czworokąt wypukły ABCD (okrąg jest styczny do wszystkich czterech boków). Udowodnij, że |AB| + |CD| = |BC| + |DA|.${fg}`,
 s:[`Oznaczmy punkty styczności: K ∈ AB, L ∈ BC, M ∈ CD, N ∈ DA (rysunek).${fS(P,{segs:[["A","B"],["B","C"],["C","D"],["D","A"]],circ:[[0,0,r]],lo:{O:[8,16]},nodot:{}})}`,`Odcinki stycznych poprowadzone z jednego punktu do okręgu mają równe długości. Niech |AK| = |AN| = a, |BK| = |BL| = b, |CL| = |CM| = c, |DM| = |DN| = d.`,
  `Wtedy |AB| = a + b, |BC| = b + c, |CD| = c + d, |DA| = d + a.`,`Zatem |AB| + |CD| = a + b + c + d oraz |BC| + |DA| = b + c + d + a. Obie sumy są równe: |AB| + |CD| = |BC| + |DA|. ∎`],
 a:"Dowód zakończony: |AB| + |CD| = |BC| + |DA|.",sc:sc3("Oznaczenie punktów styczności i wykorzystanie równości odcinków stycznych z jednego punktu.","Zapisanie długości czterech boków jako sum a + b, b + c, c + d, d + a.","Porównanie sum przeciwległych boków i wniosek.")}},1);

/* R3 kąt między styczną a cięciwą */
reg("r",T,()=>{const O=[0,0],r=2,A=onc(O,r,270),thB=rf(300,355)-0,B=onc(O,r,thB),Cc=onc(O,r,rf(60,140)),Tp=[1.2*r+.6,-r];
 const al=ang(A,Tp,B),gm=ang(Cc,A,B);
 ok(Math.abs(al-gm)<1e-6,"dr3");
 const fg=fq({A,B,C:Cc,T:Tp,O},{segs:[["A","B"],["A","C"],["C","B"],["A","T"]],circ:[[0,0,r]],angs:[["A","T","B","α",{r:20}],["C","A","B","α",{r:17}]],lo:{O:[9,-9],T:[4,18]}},"Okrąg, styczna AT w punkcie A i cięciwa AB");
 const fs=fS({A,B,C:Cc,T:Tp,O},{segs:[["A","B"],["A","C"],["C","B"],["A","T"],["O","A",dash],["O","B",dash]],circ:[[0,0,r]],angs:[["A","T","B","α",{r:20}],["A","O","B","90°−α",{r:30,lr:8}]],lo:{O:[9,-9],T:[4,18]}});
 return{q:`Prosta AT jest styczna do okręgu w punkcie A, a AB jest cięciwą tego okręgu. Punkt C leży na okręgu po przeciwnej stronie cięciwy AB niż punkt T (rysunek). Udowodnij, że kąt między styczną AT a cięciwą AB jest równy kątowi wpisanemu ACB: |∠TAB| = |∠ACB|.${fg}`,
 s:[`Niech |∠TAB| = α. Promień OA jest prostopadły do stycznej, więc |∠OAT| = 90°.`,`Ponieważ B leży po tej samej stronie stycznej co środek O, |∠OAB| = 90° − α.`,`Trójkąt AOB jest równoramienny (|OA| = |OB| = r), więc |∠OBA| = |∠OAB| = 90° − α.${fs}`,`Kąt środkowy AOB ma miarę |∠AOB| = 180° − 2(90° − α) = 2α.`,`Kąt ACB jest kątem wpisanym opartym na tym samym łuku AB co kąt środkowy AOB, więc |∠ACB| = ½·|∠AOB| = α = |∠TAB|. ∎`],
 a:"Dowód zakończony: |∠TAB| = |∠ACB|.",sc:sc4("Wykorzystanie prostopadłości OA ⟂ AT i wyznaczenie |∠OAB| = 90° − α.","Uzasadnienie, że trójkąt AOB jest równoramienny i |∠OBA| = 90° − α.","Obliczenie |∠AOB| = 2α.","Zastosowanie twierdzenia o kącie wpisanym i wniosek |∠ACB| = α.")}},1);

/* R4 twierdzenie o dwusiecznej */
reg("r",T,()=>{const A=[0,0],B=[rf(5.6,6.4),0],C=[rf(1.4,3),rf(3.4,4.4)],Dd=inter(A,B,C,V2.add(C,V2.add(unit(V2.sub(A,C)),unit(V2.sub(B,C))))),h=C[1];
 ok(near(dist(A,Dd)/dist(Dd,B),dist(A,C)/dist(B,C),1e-6),"dr4");
 const fg=fq({A,B,C,D:Dd},{segs:[["A","B"],["B","C"],["C","A"],["C","D",gold]],angs:[["A","C","D","γ/2",{r:22}],["D","C","B","γ/2",{r:22}]],lo:{D:[0,17]}},"Trójkąt ABC z dwusieczną CD kąta przy wierzchołku C");
 const H=[C[0],0],fs=fS({A,B,C,D:Dd,H},{segs:[["A","B"],["B","C"],["C","A"],["C","D",gold],["C","H",dash]],rang:[["H","A","C"]],lo:{D:[4,17],H:[-4,17]}});
 return{q:`W trójkącie ABC punkt D leży na boku AB, a odcinek CD jest dwusieczną kąta ACB. Udowodnij, że |AD|/|DB| = |AC|/|BC|.${fg}`,
 s:[`Trójkąty ACD i BCD mają wspólną wysokość poprowadzoną z wierzchołka C na prostą AB (oznaczmy ją h).${fs}`,`Stąd stosunek ich pól jest równy stosunkowi podstaw: P(ACD)/P(BCD) = (½|AD|·h)/(½|DB|·h) = |AD|/|DB|.`,`Policzmy te same pola wzorem z sinusem: niech |∠ACD| = |∠DCB| = γ/2. Wtedy P(ACD) = ½|AC|·|CD|·sin(γ/2) oraz P(BCD) = ½|BC|·|CD|·sin(γ/2).`,`Zatem P(ACD)/P(BCD) = |AC|/|BC|.`,`Porównując oba wyrażenia na ten sam stosunek pól: |AD|/|DB| = |AC|/|BC|. ∎`],
 a:"Dowód zakończony: |AD|/|DB| = |AC|/|BC|.",sc:sc4("Zauważenie wspólnej wysokości trójkątów ACD i BCD.","Zapisanie P(ACD)/P(BCD) = |AD|/|DB|.","Zapisanie pól wzorem ½ab·sinγ' z kątami γ/2 i skrócenie do |AC|/|BC|.","Porównanie i wniosek.")}},1);

/* R5 twierdzenie o siecznych */
reg("r",T,()=>{const O=[0,0],r=1.6,Pp=[-r*2.7,rf(-.2,.2)],dir1=polar([0,0],1,rf(10,16)),dir2=polar([0,0],1,rf(-16,-10));
 const hit=(P0,d)=>{const f=V2.sub(P0,O),b=2*V2.dot(f,d),c=V2.dot(f,f)-r*r,disc=Math.sqrt(b*b-4*c);return[V2.add(P0,V2.mul(d,(-b-disc)/2)),V2.add(P0,V2.mul(d,(-b+disc)/2))]};
 const [A,B]=hit(Pp,dir1),[Cc,Dd]=hit(Pp,dir2);ok(near(dist(Pp,A)*dist(Pp,B),dist(Pp,Cc)*dist(Pp,Dd),1e-6),"dr5");
 const fg=fq({P:Pp,A,B,C:Cc,D:Dd,O},{segs:[["P","B"],["P","D"]],circ:[[0,0,r]],lo:{O:[8,16]}},"Dwie sieczne poprowadzone z punktu P poza okręgiem");
 const fs=fS({P:Pp,A,B,C:Cc,D:Dd,O},{segs:[["P","B"],["P","D"],["A","C",gold],["B","D",gold]],circ:[[0,0,r]],angs:[["P","A","C","φ",{r:30}]],lo:{O:[8,16]}});
 return{q:`Z punktu P leżącego poza okręgiem poprowadzono dwie sieczne: pierwszą przecinającą okrąg w punktach A i B (A leży między P i B), drugą w punktach C i D (C leży między P i D). Udowodnij, że |PA|·|PB| = |PC|·|PD|.${fg}`,
 s:[`Rozpatrzmy trójkąty PAC i PDB (rysunek). Mają wspólny kąt przy wierzchołku P.${fs}`,`Czworokąt ABDC jest wpisany w okrąg, więc |∠CAB| + |∠CDB| = 180°.`,`Kąt PAC jest kątem przyległym do kąta CAB, więc |∠PAC| = 180° − |∠CAB| = |∠CDB| = |∠PDB|.`,`Trójkąty PAC i PDB mają więc dwie pary równych kątów (przy P oraz |∠PAC| = |∠PDB|), a zatem są podobne (cecha kk).`,`Z podobieństwa |PA|/|PD| = |PC|/|PB|, czyli |PA|·|PB| = |PC|·|PD|. ∎`],
 a:"Dowód zakończony: |PA|·|PB| = |PC|·|PD|.",sc:sc4("Wskazanie trójkątów PAC i PDB i wspólnego kąta P.","Wykorzystanie własności czworokąta wpisanego do równości |∠PAC| = |∠PDB|.","Uzasadnienie podobieństwa (cecha kk).","Zapisanie proporcji i wniosek.")}},1);

/* R6 pole trójkąta P = abc/(4R) */
reg("r",T,()=>{const O=[0,0],R=2,t=[rf(200,225),rf(318,345),rf(70,110)],A=onc(O,R,t[0]),B=onc(O,R,t[1]),C=onc(O,R,t[2]);const a=dist(B,C),b=dist(A,C),c=dist(A,B),S=area2([A,B,C]);ok(near(S,a*b*c/(4*R),1e-6),"dr6");
 const fg=fq({A,B,C,O},{segs:[["A","B"],["B","C"],["C","A"],["O","A",dash]],circ:[[0,0,R]],lo:{O:[9,16]},txt:[[(A[0])/2,(A[1])/2,"R",-5,-5]]},"Trójkąt ABC wpisany w okrąg o promieniu R");
 return{q:`Trójkąt ABC o bokach |BC| = a, |CA| = b, |AB| = c jest wpisany w okrąg o promieniu R. Udowodnij, że pole trójkąta wyraża się wzorem P = abc/(4R).${fg}`,
 s:[`Z twierdzenia sinusów dla trójkąta ABC: c/sin γ = 2R, gdzie γ = |∠ACB|.`,`Stąd sin γ = c/(2R).`,`Pole trójkąta liczymy wzorem P = ½·a·b·sin γ.`,`Podstawiamy sin γ = c/(2R): P = ½·a·b·c/(2R) = abc/(4R). ∎`],
 a:"Dowód zakończony: P = abc/(4R).",sc:sc3("Zastosowanie twierdzenia sinusów: c/sin γ = 2R.","Wyznaczenie sin γ = c/(2R) i zapisanie P = ½ab·sin γ.","Podstawienie i otrzymanie P = abc/(4R).")}},1);

/* R7 środkowe: stosunek 2:1 */
reg("r",T,()=>{const A=[0,0],B=[rf(5.6,6.6),0],C=[rf(1.6,4),rf(3.6,4.6)],Dd=V2.mid(B,C),E=V2.mid(A,C),G=inter(A,Dd,B,E);ok(near(dist(A,G),2*dist(G,Dd),1e-9)&&near(dist(B,G),2*dist(G,E),1e-9),"dr7");
 const F=V2.mid(A,G),H=V2.mid(B,G);
 const fg=fq({A,B,C,D:Dd,E,G},{segs:[["A","B"],["B","C"],["C","A"],["A","D",gold],["B","E",gold]],lo:{G:[6,17]}},"Trójkąt ABC i środkowe AD oraz BE przecinające się w punkcie G");
 const fs=fS({A,B,C,D:Dd,E,G,F,H},{segs:[["A","B"],["B","C"],["C","A"],["A","D",gold],["B","E",gold],["F","H",dash],["E","D",dash]],lo:{G:[6,17],F:[-8,-6],H:[8,-6]}});
 return{q:`W trójkącie ABC punkty D i E są środkami boków BC i CA, a środkowe AD i BE przecinają się w punkcie G. Udowodnij, że |AG| = 2|GD| oraz |BG| = 2|GE|.${fg}`,
 s:[`Niech F i H będą środkami odcinków AG i BG (rysunek).${fs}`,`W trójkącie ABC odcinek ED łączy środki boków CA i CB, więc ED ∥ AB oraz |ED| = ½|AB|.`,`W trójkącie ABG odcinek FH łączy środki boków AG i BG, więc FH ∥ AB oraz |FH| = ½|AB|.`,`Zatem FH ∥ ED i |FH| = |ED|, więc czworokąt FHDE jest równoległobokiem. Jego przekątne FD i HE przecinają się w punkcie G (G leży na prostych AD i BE), który jest środkiem każdej z nich.`,`Stąd |FG| = |GD|, a ponieważ F jest środkiem AG, to |AG| = 2|FG| = 2|GD|. Analogicznie |BG| = 2|HG| = 2|GE|. ∎`],
 a:"Dowód zakończony: |AG| = 2|GD| i |BG| = 2|GE|.",sc:sc4("Wprowadzenie środków F i H odcinków AG i BG.","Wykazanie ED ∥ AB, |ED| = ½|AB| oraz FH ∥ AB, |FH| = ½|AB|.","Wniosek, że FHDE jest równoległobokiem i przekątne dzielą się na połowy w punkcie G.","Obliczenie |AG| = 2|GD| i analogicznie |BG| = 2|GE|.")}},1);

/* R8 wspólna styczna zewnętrzna */
reg("r",T,()=>{const R=pk([2.4,2.8]),r=pk([.8,1.0,1.2]),d=R+r,O1=[0,0],O2=[d,0],nx=(R-r)/d,ny=Math.sqrt(1-nx*nx),A=V2.add(O1,[R*nx,R*ny]),B=V2.add(O2,[r*nx,r*ny]);ok(near(dist(A,B),2*Math.sqrt(R*r),1e-9),"dr8");
 const Dq=V2.sub(A,[r*nx,r*ny]);ok(near(dist(Dq,O1),R-r,1e-9)&&near(dist(Dq,O2),dist(A,B),1e-9),"dr8c");
 const fg=fq({O1,O2,A,B},{segs:[["O1","O2"],["A","B",gold],["O1","A",dash],["O2","B",dash]],circ:[[O1[0],O1[1],R],[O2[0],O2[1],r]],rang:[["A","O1","B"],["B","O2","A"]],lo:{O1:[-6,16],O2:[8,16]}},"Dwa okręgi styczne zewnętrznie i ich wspólna styczna zewnętrzna AB");
 const fs=fS({O1,O2,A,B,D:Dq},{segs:[["O1","O2"],["A","B",gold],["O1","A",dash],["O2","B",dash],["D","O2",dash]],circ:[[O1[0],O1[1],R],[O2[0],O2[1],r]],rang:[["A","O1","B"],["B","O2","A"],["D","A","O2"]],lo:{O1:[-6,16],O2:[8,16],D:[-14,6]}});
 return{q:`Dwa okręgi o promieniach R i r (R ${GT} r) są styczne zewnętrznie. Prosta AB jest ich wspólną styczną zewnętrzną (A i B – punkty styczności; rysunek). Udowodnij, że |AB| = 2√(R·r).${fg}`,
 s:[`Środki okręgów oznaczmy O₁ i O₂. Okręgi są styczne zewnętrznie, więc |O₁O₂| = R + r. Promienie poprowadzone do punktów styczności są prostopadłe do stycznej AB: O₁A ⟂ AB i O₂B ⟂ AB, więc O₁A ∥ O₂B.`,`Na promieniu O₁A zaznaczmy punkt D taki, że |AD| = r. Wtedy ADO₂B jest prostokątem (AD ∥ BO₂, |AD| = |BO₂| = r, kąty proste), więc |DO₂| = |AB| oraz DO₂ ⟂ O₁A.${fs}`,`Trójkąt O₁DO₂ jest prostokątny (kąt prosty przy D) z przeciwprostokątną |O₁O₂| = R + r i przyprostokątną |O₁D| = R − r.`,`Z twierdzenia Pitagorasa: |AB|² = |DO₂|² = (R + r)² − (R − r)² = 4Rr.`,`Stąd |AB| = 2√(R·r). ∎`],
 a:"Dowód zakończony: |AB| = 2√(Rr).",sc:sc4("Zapisanie |O₁O₂| = R + r i prostopadłości promieni do stycznej.","Konstrukcja punktu D i uzasadnienie, że ADO₂B jest prostokątem (|DO₂| = |AB|, |O₁D| = R − r).","Zastosowanie twierdzenia Pitagorasa w trójkącie O₁DO₂.","Obliczenie (R + r)² − (R − r)² = 4Rr i wniosek.")}},1);

/* R9 promień okręgu wpisanego w trójkąt prostokątny */
reg("r",T,()=>{const a=rf(3.4,4),b=rf(4.6,5.4),C=[0,0],A=[b,0],B=[0,a],c=dist(A,B),r=(a+b-c)/2,I=[r,r],Kp=[r,0],Lp=[0,r],Mp=foot(I,A,B);ok(near(area2([A,B,C])/((a+b+c)/2),r,1e-9)&&near(dist(I,Mp),r,1e-9),"dr9");
 const P={A,B,C,I,K:Kp,L:Lp,M:Mp};
 const fg=fq({A,B,C},{segs:[["A","B"],["B","C"],["C","A"]],rang:[["C","A","B"]],circ:[[r,r,r]],lo:{C:[-12,14]},txt:[[r,r,"r",5,-4]]},"Trójkąt prostokątny z okręgiem wpisanym o promieniu r");
 const fs=fS(P,{segs:[["A","B"],["B","C"],["C","A"],["I","K",dash],["I","L",dash],["I","M",dash]],circ:[[r,r,r]],rang:[["C","A","B"]],lo:{C:[-12,14],I:[8,-8],K:[0,16],L:[-12,4],M:[10,-6]}});
 return{q:`W trójkącie prostokątnym o przyprostokątnych a, b i przeciwprostokątnej c okrąg wpisany ma promień r. Udowodnij, że r = (a + b − c)/2.${fg}`,
 s:[`Niech okrąg wpisany ma środek I i dotyka boków w punktach K, L, M (rysunek). Czworokąt CKIL ma trzy kąty proste (przy C, K i L), więc jest prostokątem, a ponieważ |IK| = |IL| = r, jest kwadratem o boku r.${fs}`,`Zatem |CK| = |CL| = r, więc |AK| = b − r oraz |BL| = a − r (zakładamy |CA| = b, |CB| = a).`,
  `Odcinki stycznych z jednego punktu są równe: |AM| = |AK| = b − r oraz |BM| = |BL| = a − r.`,`Przeciwprostokątna: c = |AM| + |MB| = (b − r) + (a − r) = a + b − 2r.`,`Stąd 2r = a + b − c, czyli r = (a + b − c)/2. ∎`],
 a:"Dowód zakończony: r = (a + b − c)/2.",sc:sc4("Uzasadnienie, że CKIL jest kwadratem o boku r.","Wyznaczenie |AK| = b − r i |BL| = a − r.","Wykorzystanie równości odcinków stycznych: c = (b − r) + (a − r).","Przekształcenie do r = (a + b − c)/2.")}},1);

/* R10 długość środkowej */
reg("r",T,()=>{const A=[0,0],B=[rf(5.6,6.4),0],C=[rf(1.6,3.2),rf(3.2,4.2)],M=V2.mid(A,B),a=dist(B,C),b=dist(A,C),c=dist(A,B),m=dist(C,M);ok(near(m*m,(2*a*a+2*b*b-c*c)/4,1e-9),"dr10");
 const fg=fq({A,B,C,M},{segs:[["A","B"],["B","C"],["C","A"],["C","M",gold]],angs:[["A","M","C","φ",{r:18}],["C","M","B","180°−φ",{r:30,lr:6}]].slice(0,1),lo:{M:[0,17]}},"Trójkąt ABC i środkowa CM poprowadzona do boku AB");
 return{q:`W trójkącie ABC niech a = |BC|, b = |CA|, c = |AB|, a punkt M będzie środkiem boku AB. Udowodnij, że długość środkowej CM jest równa m, gdzie 4m² = 2a² + 2b² − c².${fg}`,
 s:[`Niech |CM| = m oraz |∠AMC| = φ. Wtedy |∠BMC| = 180° − φ, a |AM| = |MB| = c/2.`,`Z twierdzenia cosinusów w trójkącie AMC: b² = m² + (c/2)² − 2·m·(c/2)·cos φ.`,`Z twierdzenia cosinusów w trójkącie BMC: a² = m² + (c/2)² − 2·m·(c/2)·cos(180° − φ) = m² + (c/2)² + 2·m·(c/2)·cos φ.`,`Dodajemy stronami: a² + b² = 2m² + 2·(c²/4) = 2m² + c²/2.`,`Stąd 2m² = a² + b² − c²/2, czyli 4m² = 2a² + 2b² − c². ∎`],
 a:"Dowód zakończony: 4m² = 2a² + 2b² − c².",sc:sc4("Zauważenie, że kąty AMC i BMC są przyległe, oraz |AM| = |MB| = c/2.","Zapisanie twierdzenia cosinusów w trójkątach AMC i BMC (z cos(180° − φ) = −cos φ).","Dodanie równań stronami (skrócenie wyrazów z cos φ).","Przekształcenie do 4m² = 2a² + 2b² − c².")}},1);

/* R11 trapez: pola trójkątów przy przekątnych */
reg("r",T,()=>{const w=rf(5.6,6.6),sh=rf(.5,1.4),h=rf(3,3.8),u=rf(2.4,3.4),A=[0,0],B=[w,0],Dd=[sh,h],C=[sh+u,h],S=inter(A,C,B,Dd);
 const S1=area2([A,S,Dd]),S2=area2([B,S,C]),S3=area2([A,S,B]),S4=area2([C,S,Dd]);ok(near(S1,S2,1e-9)&&near(S3*S4,S1*S1,1e-9),"dr11");
 const P={A,B,C,D:Dd,S};
 const fg=fq(P,{segs:[["A","B"],["B","C"],["C","D"],["D","A"],["A","C",gold],["B","D",gold]],fill:[["A","S","D"]],fill2:[["B","S","C"]],lo:{S:[0,-12]}},"Trapez ABCD z przekątnymi AC i BD przecinającymi się w punkcie S");
 return{q:`W trapezie ABCD (AB ∥ CD) przekątne przecinają się w punkcie S. Udowodnij, że: a) pola trójkątów ASD i BSC są równe, b) P(ASD)² = P(ASB)·P(CSD).${fg}`,
 s:[`a) Trójkąty ABD i ABC mają wspólną podstawę AB, a ich wysokości są równe odległości prostych równoległych AB i CD. Zatem P(ABD) = P(ABC).`,`Odejmijmy od obu pól pole trójkąta ABS: P(ASD) = P(ABD) − P(ABS) oraz P(BSC) = P(ABC) − P(ABS). Stąd P(ASD) = P(BSC) =: Q.`,
  `b) Trójkąty ASB i ASD mają wspólny wierzchołek A, a ich podstawy SB i SD leżą na jednej prostej BD, więc P(ASB)/P(ASD) = |SB|/|SD|.`,`Trójkąty CSD i CSB mają wspólny wierzchołek C i podstawy SD, SB na prostej BD, więc P(CSD)/P(CSB) = |SD|/|SB|.`,`Zatem P(ASB) = Q·|SB|/|SD| oraz P(CSD) = Q·|SD|/|SB|. Mnożymy: P(ASB)·P(CSD) = Q² = P(ASD)². ∎`],
 a:"Dowód zakończony: P(ASD) = P(BSC) oraz P(ASD)² = P(ASB)·P(CSD).",sc:sc4("Wykazanie P(ABD) = P(ABC) (wspólna podstawa i równe wysokości).","Odjęcie P(ABS) i wniosek P(ASD) = P(BSC).","Wyrażenie P(ASB) i P(CSD) przez Q i stosunek |SB|/|SD|.","Pomnożenie i wniosek P(ASB)·P(CSD) = P(ASD)².")}},1);

/* R12 kąt między cięciwami */
reg("r",T,()=>{const O=[0,0],r=2,t=[rf(10,30),rf(90,130),rf(190,225),rf(270,330)],A=onc(O,r,t[0]),B=onc(O,r,t[1]),C=onc(O,r,t[2]),Dd=onc(O,r,t[3]),Pp=inter(A,C,B,Dd);
 const arcAB=t[1]-t[0],arcCD=t[3]-t[2];ok(near(ang(Pp,A,B),(arcAB+arcCD)/2,1e-6),"dr12");
 const fg=fq({A,B,C,D:Dd,P:Pp,O},{segs:[["A","C"],["B","D"],["A","B",dash],["C","D",dash]],circ:[[0,0,r]],angs:[["A","P","B","φ",{r:15}]],lo:{O:[9,16],P:[10,-8]}},"Okrąg i dwie cięciwy AC oraz BD przecinające się w punkcie P");
 const fs=fS({A,B,C,D:Dd,P:Pp,O},{segs:[["A","C"],["B","D"],["B","C",dash]],circ:[[0,0,r]],angs:[["A","P","B","φ",{r:15}],["B","C","D","β",{r:17}],["C","B","A","α",{r:17}]],lo:{O:[9,16],P:[10,-8]}});
 return{q:`Cięciwy AC i BD okręgu przecinają się w punkcie P leżącym wewnątrz okręgu, przy czym punkty A, B, C, D leżą na okręgu w tej kolejności (rysunek). Udowodnij, że |∠APB| = ½(|⌒AB| + |⌒CD|), gdzie |⌒AB| i |⌒CD| są miarami łuków (nie zawierających pozostałych punktów).${fg}`,
 s:[`Narysujmy odcinek BC (rysunek). Kąt APB jest kątem zewnętrznym trójkąta BPC (przy wierzchołku P), więc jest równy sumie dwóch kątów wewnętrznych tego trójkąta niesąsiadujących z nim.${fs}`,`|∠APB| = |∠PBC| + |∠PCB| = |∠DBC| + |∠ACB|.`,`Kąt DBC jest kątem wpisanym opartym na łuku CD, więc |∠DBC| = ½|⌒CD|. Kąt ACB jest wpisany i oparty na łuku AB, więc |∠ACB| = ½|⌒AB|.`,`Zatem |∠APB| = ½|⌒CD| + ½|⌒AB| = ½(|⌒AB| + |⌒CD|). ∎`],
 a:"Dowód zakończony: |∠APB| = ½(|⌒AB| + |⌒CD|).",sc:sc3("Rozpatrzenie trójkąta BPC i kąta zewnętrznego APB.","Zapisanie |∠APB| = |∠DBC| + |∠ACB|.","Zastosowanie twierdzenia o kącie wpisanym do obu składników i wniosek.")}},1);
})();
