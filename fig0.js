/* fig0.js: budowniczowie rysunków (FG) i automatyczne rysunki do generatorów (FIG.wrap).
   Rysunek jest zawsze liczony z liczb zapisanych w treści zadania (parsowanie treści), więc jest z nią zgodny. */
const FG=(()=>{
const n=D.num,C=D.C,pn=s=>parseFloat(String(s).replace(/−/g,"-").replace(",","."));
const NUM="(−?\\d+(?:,\\d+)?)";
const co=(x,y)=>`(${n(x)}, ${n(y)})`;
const stp=s=>s<=10?1:s<=20?2:s<=50?5:s<=100?10:s<=200?20:50;
const A=a=>a;
/* układ współrzędnych obejmujący punkty (i początek układu) */
function pl(pts,o){o=o||{};const m=o.m===undefined?1:o.m,xs=pts.map(p=>p[0]).concat(o.zx===false?[]:[0]),ys=pts.map(p=>p[1]).concat(o.zy===false?[]:[0]);
 const x0=Math.floor(Math.min(...xs)-m),x1=Math.ceil(Math.max(...xs)+m),y0=Math.floor(Math.min(...ys)-m),y1=Math.ceil(Math.max(...ys)+m);
 return D.plot(Object.assign({x0,x1,y0,y1,tx:stp(x1-x0),ty:stp(y1-y0),w:360,h:270},o))}
/* parser wielomianu jednej zmiennej zapisanego tak jak w treściach zadań, np. "x² − 3x + 5" */
function parsePoly(s,v){v=v||"x";const t=String(s).replace(/\s+/g,"").replace(/−/g,"-"),c=[0,0,0,0,0];let ok=true;
 const terms=t.match(/[+-]?[^+-]+/g)||[];if(!terms.length)return null;
 terms.forEach(u=>{let sg=1;if(u[0]==="-"){sg=-1;u=u.slice(1)}else if(u[0]==="+")u=u.slice(1);
  const m=u.match(new RegExp("^(\\d+(?:,\\d+)?)?("+v+"(²|³)?)?$"));if(!m||(m[1]===undefined&&m[2]===undefined)){ok=false;return}
  const deg=m[2]?(m[3]==="²"?2:m[3]==="³"?3:1):0,k=m[1]!==undefined?pn(m[1]):1;c[deg]+=sg*k});
 return ok?c:null}
const evp=(c,x)=>c.reduce((s,k,i)=>s+k*Math.pow(x,i),0);
/* ---- wykresy ---- */
function lineThrough(x1,y1,x2,y2,o){o=o||{};const a=(y2-y1)/(x2-x1),b=y1-a*x1;
 const P=pl([[x1,y1],[x2,y2]],{m:2});P.grid().axes().line(a,b,{c:C.f});
 P.pt(x1,y1,co(x1,y1),{dx:8,dy:-9}).pt(x2,y2,co(x2,y2),{dx:8,dy:-9});
 return P.out(o.alt||`Prosta w układzie współrzędnych przechodząca przez punkty ${co(x1,y1)} i ${co(x2,y2)}`)}
function curve(f,xr,yr,o){o=o||{};const P=D.plot(Object.assign({x0:xr[0],x1:xr[1],y0:yr[0],y1:yr[1],tx:o.tx||stp(xr[1]-xr[0]),ty:o.ty||stp(yr[1]-yr[0]),w:o.w||360,h:o.h||270},o.plot||{}));
 P.grid().axes();(Array.isArray(f)?f:[f]).forEach((g,i)=>P.fn(g,{c:(o.cols||[C.f,C.g,C.ok])[i]}));return P}
/* ---- figury płaskie ---- */
function shape(pts,o){o=o||{};const P=D.geo(pts.concat(o.extra||[]),{w:o.w||360,h:o.h||260,pad:o.pad||30});
 let ar=0;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];ar+=p[0]*q[1]-q[0]*p[1]});const ccw=ar>0;
 if(!o.nopoly)P.poly(pts,{fill:o.fill||"rgba(110,168,255,.11)"});
 const cx=pts.reduce((s,p)=>s+p[0],0)/pts.length,cy=pts.reduce((s,p)=>s+p[1],0)/pts.length;
 pts.forEach((p,i)=>{if(o.names&&o.names[i]){let dx=P.X(p[0])-P.X(cx),dy=P.Y(p[1])-P.Y(cy);const l=Math.hypot(dx,dy)||1;P.px(P.X(p[0])+dx/l*14,P.Y(p[1])+dy/l*14+4,o.names[i],{b:1})}
  if(o.sides&&o.sides[i]){const q=pts[(i+1)%pts.length];P.side(p[0],p[1],q[0],q[1],o.sides[i],{k:ccw?-14:14,c:o.sc&&o.sc[i]||C.ink})}});
 return P}
function rightTri(a,b,o){o=o||{};/* kąt prosty w C=(0,0); A=(0,b); B=(a,0) */
 const Cc=[0,0],B=[a,0],Aa=[0,b],P=shape([Cc,B,Aa],{names:o.names||["C","B","A"],sides:[o.la===undefined?String(a):o.la,o.lc===undefined?"?":o.lc,o.lb===undefined?String(b):o.lb]});
 P.rang(0,0,a,0,0,b);
 if(o.h){const t=a*a+b*b,fx=a*b*b/t,fy=a*a*b/t;P.seg(0,0,fx,fy,{c:C.g,dash:1,w:1.6});P.pt(fx,fy,"",{r:2.5});P.px(P.X(fx*0.5)+12,P.Y(fy*0.5)+2,o.h,{c:C.g,b:1})}
 if(o.al){P.ang(0,b,0,0,a,0,o.al,{r:20})}
 return P}
function triBH(b,h){const t=0.34*b,P=shape([[0,0],[b,0],[t,h]],{names:["A","B","C"],sides:[String(b),"",""]});
 P.seg(t,0,t,h,{c:C.g,dash:1,w:1.6});P.rang(t,0,b,0,t,h);P.px(P.X(t)+12,P.Y(h/2)+4,String(h),{c:C.g,b:1,a:"start"});return P.out(`Trójkąt o podstawie ${b} i wysokości ${h} opuszczonej na tę podstawę`)}
/* trójkąt o kątach a (przy A) i b (przy B) */
function anglesTri(a,b){const r=Math.PI/180,AC=Math.sin(b*r)/Math.sin((a+b)*r),Cp=[AC*Math.cos(a*r),AC*Math.sin(a*r)];
 const P=shape([[0,0],[1,0],Cp],{names:["A","B","C"]});P.ang(0,0,1,0,Cp[0],Cp[1],a+"°",{r:22});P.ang(1,0,Cp[0],Cp[1],0,0,b+"°",{r:22});P.ang(Cp[0],Cp[1],0,0,1,0,"?",{r:20});
 return P.out(`Trójkąt ABC, w którym kąt przy wierzchołku A ma ${a}°, a kąt przy wierzchołku B ma ${b}°; trzeci kąt jest szukany`)}
/* kąt środkowy phi i wpisany oparty na tym samym łuku */
function inscribed(phi,o){o=o||{};const r=Math.PI/180,pa=(-90-phi/2)*r,pb=(-90+phi/2)*r,Aa=[Math.cos(pa),Math.sin(pa)],B=[Math.cos(pb),Math.sin(pb)],Cc=[0,1];
 const P=D.geo([[-1,-1],[1,1]],{w:300,h:300,pad:34});P.circ(0,0,1,{});
 P.seg(0,0,...Aa,{c:C.ax});P.seg(0,0,...B,{c:C.ax});P.seg(...Cc,...Aa,{c:C.f});P.seg(...Cc,...B,{c:C.f});
 P.pt(0,0,"O",{dx:-4,dy:14,a:"end",r:3});P.pt(...Aa,"A",{c:C.f,dx:-9,dy:14,a:"end",r:3}).pt(...B,"B",{c:C.f,dx:9,dy:14,r:3}).pt(...Cc,"C",{c:C.f,dy:-9,dx:0,a:"middle",r:3});
 P.ang(0,0,...Aa,...B,phi+"°",{r:20,lr:14});P.ang(...Cc,...Aa,...B,o.insc||"?",{r:26,lr:12});
 return P.out(o.alt||`Okrąg o środku O. Kąt środkowy AOB ma ${phi}°, a kąt wpisany ACB jest oparty na tym samym łuku`)}
/* trójkąt z kątem g między bokami a (CA) i b (CB) */
function sas(a,b,g,nm,o){o=o||{};nm=nm||["A","B","C"];const r=Math.PI/180,Cc=[0,0],B=[b,0],Aa=[a*Math.cos(g*r),a*Math.sin(g*r)];
 const P=shape([Cc,B,Aa],{names:[nm[2],nm[1],nm[0]],sides:[String(b),o.lc||"?",String(a)]});
 P.ang(0,0,b,0,Aa[0],Aa[1],g+"°",{r:24,lr:14});
 return P.out(o.alt||`Trójkąt ${nm.join("")}: boki ${a} i ${b} tworzą kąt ${g}°; trzeci bok jest szukany`)}
/* trójkąt z okręgiem opisanym; bok BC=a leży naprzeciw kąta al przy wierzchołku A */
function circum(a,al,o){o=o||{};const r=Math.PI/180,pb=(-90-al)*r,pc=(-90+al)*r,Bb=[Math.cos(pb),Math.sin(pb)],Cc=[Math.cos(pc),Math.sin(pc)],Aa=[Math.cos(115*r),Math.sin(115*r)];
 const P=D.geo([[-1,-1],[1,1]],{w:300,h:300,pad:34});P.circ(0,0,1,{c:C.ax,w:1.6});
 P.poly([Aa,Bb,Cc],{fill:"rgba(110,168,255,.12)"});
 P.pt(0,0,"O",{dx:2,dy:-8,a:"start",r:2.5,c:C.ax});
 P.pt(...Aa,"A",{c:C.f,dx:-6,dy:-9,a:"end",r:3}).pt(...Bb,"B",{c:C.f,dx:-8,dy:14,a:"end",r:3}).pt(...Cc,"C",{c:C.f,dx:8,dy:14,r:3});
 P.side(...Bb,...Cc,a===null?"":String(a),{k:-14,c:C.ink});
 P.ang(...Aa,...Cc,...Bb,al+"°",{r:22,lr:14});
 return P.out(o.alt||`Trójkąt ABC wpisany w okrąg. Bok BC długości ${a} leży naprzeciw kąta ${al}° przy wierzchołku A`)}
/* dwa trójkąty podobne */
function similar(k,Pa){const base=[[0,0],[4,0],[1.3,2.6]],big=base.map(p=>[5+p[0]*k,p[1]*k]);
 const P=D.geo(base.concat(big),{w:420,h:260,pad:28});
 P.poly(base,{});P.poly(big,{c:C.g,fill:"rgba(251,191,36,.10)"});
 [["A",0],["B",1],["C",2]].forEach(([s,i])=>P.px(P.X(base[i][0])+(i==2?-2:(i==0?-9:9)),P.Y(base[i][1])+(i==2?-8:15),s,{b:1}));
 [["D",0],["E",1],["F",2]].forEach(([s,i])=>P.px(P.X(big[i][0])+(i==2?-2:(i==0?-9:9)),P.Y(big[i][1])+(i==2?-8:15),s,{b:1,c:C.g}));
 P.px(P.X(1.9),P.Y(0.9),"P = "+Pa,{s:12});P.px(P.X(5+1.9*k),P.Y(0.9*k),"P = ?",{s:13,c:C.g});
 return P.out(`Dwa trójkąty podobne: ABC (pole ${Pa}) i większy DEF w skali ${k}`)}
function rectWall(S,lab){const P=D.geo([[0,0],[4,0],[4,2.2],[0,2.2]],{w:330,h:230,pad:30});
 P.poly([[0,0],[4,0],[4,2.2],[0,2.2]],{fill:"rgba(110,168,255,.1)"});
 P.seg(-0.3,2.2,4.3,2.2,{c:C.ax,w:5});P.px(P.X(2),P.Y(2.2)-12,"mur",{c:C.mut,s:12});
 P.px(P.X(2),P.Y(0)+17,lab.b,{c:C.g,b:1});P.px(P.X(0)-8,P.Y(1.1)+4,lab.x,{c:C.g,b:1,a:"end"});P.px(P.X(4)+8,P.Y(1.1)+4,lab.x,{c:C.g,b:1,a:"start"});
 return P.out(`Prostokątna działka przylegająca do muru. Siatka ogradza trzy boki: dwa prostopadłe do muru i jeden równoległy; łączna długość siatki to ${S} m`)}
/* ---- bryły (opakowania) ---- */
const solid={
 box:(a,b,c,o)=>D.box(a,b,c,{a:String(a),b:String(b),c:String(c),d:o&&o.d},o||{}).out((o&&o.alt)||`Prostopadłościan o krawędziach ${a}, ${b} i ${c}`),
 cube:(a,o)=>D.box(a,a,a,{a:String(a),b:String(a),c:String(a),d:o&&o.d},o||{}).out((o&&o.alt)||`Sześcian o krawędzi ${a}`),
 pyr:(a,H,al,alt)=>D.pyr(a,H,{a:String(a),H:String(H),al:al},{}).out(alt||`Ostrosłup prawidłowy czworokątny o krawędzi podstawy ${a} i wysokości ${H}`),
 cyl:(r,H)=>D.cyl(r,H,{r:String(r),H:String(H)}).out(`Walec o promieniu podstawy ${r} i wysokości ${H}`),
 cone:(r,H,l,alt,hl)=>D.cone(r,H,{r:String(r),H:hl!==undefined?hl:String(H),l:l===null?undefined:String(l)}).out(alt||`Stożek o promieniu podstawy ${r}, wysokości ${H} i tworzącej ${l}`),
 sphere:(r,lab)=>D.sphere(r,{r:lab||("r = "+r)}).out(`Kula o promieniu ${lab||r}`)};
/* ---- drzewka prawdopodobieństwa ---- */
function urnTree(w1,b1,w2,b2,alt){const f=(a,d)=>fr(a,d);
 return D.tree({l:"",k:[{e:"1/2",l:"I",k:[{e:f(w1,w1+b1),l:"B"},{e:f(b1,w1+b1),l:"C"}]},{e:"1/2",l:"II",k:[{e:f(w2,w2+b2),l:"B"},{e:f(b2,w2+b2),l:"C"}]}]},{alt:alt||"Drzewo: wybór urny I lub II (każdy z prawdopodobieństwem 1/2), potem wylosowanie kuli białej (B) lub czarnej (C)"})}
function twoStage(p1,p2,names,alt){/* p1: [P(X),P(Y)], p2: [[P(B|X),P(C|X)],[P(B|Y),P(C|Y)]] jako napisy */
 return D.tree({l:"",k:[{e:p1[0],l:names[0],k:[{e:p2[0][0],l:names[2]},{e:p2[0][1],l:names[3]}]},{e:p1[1],l:names[1],k:[{e:p2[1][0],l:names[2]},{e:p2[1][1],l:names[3]}]}]},{alt})}
function balls(b,c){const per=10,rows=Math.ceil((b+c)/per),w=Math.min(per,b+c)*30+30,h=rows*30+22;let s="";
 for(let i=0;i<b+c;i++){const x=30+(i%per)*30,y=26+Math.floor(i/per)*30,white=i<b;s+=`<circle cx="${x}" cy="${y}" r="11" fill="${white?"#e6e9f0":"#0b0e14"}" stroke="${white?"#9aa3b5":"#9aa3b5"}" stroke-width="1.6"/>`}
 return D.wrap(w,h,s,`Urna: ${b} kul białych (jasne koła) i ${c} kul czarnych (ciemne koła)`)}
function venn(a,b,inter,only1,only2,none,l1,l2){const P=`<rect x="10" y="10" width="300" height="170" rx="8" fill="none" stroke="${C.ax}"/><circle cx="125" cy="95" r="62" fill="rgba(110,168,255,.25)" stroke="${C.f}" stroke-width="2"/><circle cx="195" cy="95" r="62" fill="rgba(251,191,36,.22)" stroke="${C.g}" stroke-width="2"/>`;
 return D.wrap(320,190,P+D.tx(95,40,l1,{c:C.f,b:1})+D.tx(225,40,l2,{c:C.g,b:1})+D.tx(100,100,only1,{s:14})+D.tx(160,100,inter,{s:14})+D.tx(220,100,only2,{s:14})+D.tx(285,166,none,{s:14,a:"end"}),`Diagram Venna zdarzeń ${l1} i ${l2}`)}
return {n,pn,NUM,co,pl,parsePoly,evp,lineThrough,curve,shape,rightTri,triBH,anglesTri,inscribed,sas,circum,similar,rectWall,solid,urnTree,twoStage,balls,venn,stp}
})();

/* ---- automatyczne rysunki do generatorów: rozpoznanie po treści ---- */
const FIG={rules:[],cnt:{}},C=D.C;
const RX=(s)=>new RegExp(s.replace(/N\b/g,FG.NUM));
FIG.rules=[
 [/^Wykres funkcji liniowej przechodzi przez punkty \((N), (N)\) i \((N), (N)\)/,m=>FG.lineThrough(...m.slice(1,5).map(FG.pn))],
 [/^(Średnia arytmetyczna|Mediana) liczb ([\d, ]+) jest/,m=>{const v=m[2].split(",").map(Number);return D.bars(v,v.map((_,i)=>String(i+1)),{xt:"numer liczby w zestawie",alt:`Diagram słupkowy liczb: ${v.join(", ")}`})}],
 [/^W urnie jest \d+ kul: (\d+) białych i (\d+) czarnych\./,m=>FG.balls(+m[1],+m[2])],
 [/^Przyprostokątne trójkąta prostokątnego mają długości (\d+) i (\d+)\.( Oblicz długość przeciwprostokątnej, pole trójkąta oraz długość wysokości)?/,m=>{const a=+m[1],b=+m[2];return FG.rightTri(a,b,{h:m[3]?"h":null}).out(`Trójkąt prostokątny o przyprostokątnych ${a} i ${b}${m[3]?", z wysokością poprowadzoną z wierzchołka kąta prostego":""}`)}],
 [/^Podstawa trójkąta ma długość (\d+), a wysokość opuszczona na tę podstawę ma długość (\d+)\./,m=>FG.triBH(+m[1],+m[2])],
 [/^Obwód prostokąta wynosi (\d+), a jeden z jego boków ma długość (\d+)\./,m=>{const a=+m[2],b=+m[1]/2-a,P=FG.shape([[0,0],[a,0],[a,b],[0,b]],{sides:[String(a),"?","",""]});return P.out(`Prostokąt o obwodzie ${m[1]}; jeden bok ma długość ${a}, drugi jest szukany`)}],
 [/^Odległość punktów A = \((N), (N)\) i B = \((N), (N)\) wynosi/,m=>{const[x1,y1,x2,y2]=m.slice(1,5).map(FG.pn),P=FG.pl([[x1,y1],[x2,y2]],{m:1,eq:1});P.grid().axes().seg(x1,y1,x2,y2,{c:C.f,w:2.2}).seg(x1,y1,x2,y1,{dash:1,c:C.ax}).seg(x2,y1,x2,y2,{dash:1,c:C.ax}).pt(x1,y1,"A"+FG.co(x1,y1)).pt(x2,y2,"B"+FG.co(x2,y2));return P.out(`Punkty A${FG.co(x1,y1)} i B${FG.co(x2,y2)} w układzie współrzędnych i odcinek AB`)}],
 [/^Środkiem odcinka o końcach A = \((N), (N)\) i B = \((N), (N)\) jest/,m=>{const[x1,y1,x2,y2]=m.slice(1,5).map(FG.pn),P=FG.pl([[x1,y1],[x2,y2]],{m:1,eq:1});P.grid().axes().seg(x1,y1,x2,y2,{c:C.f,w:2.2}).pt(x1,y1,"A"+FG.co(x1,y1)).pt(x2,y2,"B"+FG.co(x2,y2));return P.out(`Odcinek o końcach A${FG.co(x1,y1)} i B${FG.co(x2,y2)} w układzie współrzędnych`)}],
 [/^W trójkącie prostokątnym przyprostokątne mają długości (\d+) i (\d+), a przeciwprostokątna (\d+)\. Kąt α leży naprzeciw boku długości (\d+)\./,m=>{const a=+m[4],b=+m[1]===+m[4]?+m[2]:+m[1],c=+m[3];/* α przy A: przyprostokątna przyległa b leży w poziomie */
   const P=FG.shape([[0,0],[b,0],[b,a]],{names:["A","C","B"],sides:[String(b),String(a),String(c)]});P.rang(b,0,0,0,b,a);P.ang(0,0,b,0,b,a,"α",{r:26,lr:14});return P.out(`Trójkąt prostokątny o przyprostokątnych ${a} i ${b} i przeciwprostokątnej ${c}; kąt α leży naprzeciw boku długości ${a}`)}],
 [/^Prostopadłościan ma krawędzie długości (\d+), (\d+) i (\d+)\.( Oblicz)?/,m=>FG.solid.box(+m[1],+m[2],+m[3],m[4]?{diag:1,d:"d"}:{})],
 [/^Pole powierzchni całkowitej sześcianu o krawędzi (\d+)/,m=>FG.solid.cube(+m[1])],
 [/^Walec ma promień podstawy (\d+) i wysokość (\d+)\./,m=>FG.solid.cyl(+m[1],+m[2])],
 [/^Stożek ma promień podstawy (\d+) i wysokość (\d+)\./,m=>FG.solid.cone(+m[1],+m[2],null,`Stożek o promieniu podstawy ${m[1]} i wysokości ${m[2]}`)],
 [/^Stożek ma promień podstawy (\d+) i tworzącą długości (\d+)\./,m=>{const r=+m[1],l=+m[2],H=Math.sqrt(l*l-r*r);return FG.solid.cone(r,H,l,`Stożek o promieniu podstawy ${r} i tworzącej ${l}`,"H")}],
 [/^W trójkącie dwa kąty mają miary (\d+)° i (\d+)°\./,m=>FG.anglesTri(+m[1],+m[2])],
 [/^Kąt środkowy oparty na łuku okręgu ma miarę (\d+)°\./,m=>FG.inscribed(+m[1])],
 [/^Trójkąty ABC i DEF są podobne w skali (\d+) \(DEF jest większy\)\. Pole trójkąta ABC wynosi (\d+)\./,m=>FG.similar(+m[1],m[2])],
 [/^W trójkącie dwa boki mają długości (\d+) i (\d+), a kąt między nimi ma miarę (\d+)°\./,m=>FG.sas(+m[1],+m[2],+m[3])],
 [/^Dwa boki trójkąta mają długości (\d+) i (\d+), a kąt między nimi ma miarę (\d+)°\./,m=>FG.sas(+m[1],+m[2],+m[3])],
 [/^W trójkącie ABC dane są długości boków AC = (\d+), BC = (\d+) oraz miara kąta ACB równa (\d+)°\./,m=>FG.sas(+m[1],+m[2],+m[3],["A","B","C"],{lc:"AB"})],
 [/^W trójkącie bok długości (\d+) leży naprzeciw kąta (\d+)°\./,m=>FG.circum(+m[1],+m[2])],
 [/^(?:W ostrosłupie prawidłowym czworokątnym krawędź podstawy ma długość|Podstawą ostrosłupa prawidłowego czworokątnego jest kwadrat o boku) (\d+), a wysokość ostrosłupa (?:wynosi )?(\d+)\./,m=>FG.solid.pyr(+m[1],+m[2])],
 [/^Promień kuli wynosi (\d+)\./,m=>FG.solid.sphere(+m[1])],
 [/^Urna I zawiera \d+ kul: (\d+) białych i (\d+) czarnych, a urna II zawiera \d+ kul: (\d+) białych i (\d+) czarnych\./,m=>FG.urnTree(+m[1],+m[2],+m[3],+m[4])],
 [/^(?:Styczna do wykresu funkcji|Wyznacz równanie stycznej do wykresu funkcji) f\(x\) = (.+?) w punkcie o odciętej x₀? = (N)/,m=>{const c=FG.parsePoly(m[1]);if(!c)return"";const x0=FG.pn(m[2]),f=x=>FG.evp(c,x),y0=f(x0);
   const pv=-c[1]/2/(c[2]||1),qv=f(pv),P=FG.pl([[Math.min(x0,pv)-3,Math.min(qv,0)],[Math.max(x0,pv)+3,Math.max(y0,qv)+2],[x0,y0]],{m:1});P.grid().axes().fn(f,{c:C.f}).pt(x0,y0,"("+FG.n(x0)+", "+FG.n(y0)+")",{dx:8,dy:-10});return P.out(`Wykres funkcji kwadratowej f(x) = ${m[1]} i punkt o odciętej ${FG.n(x0)} leżący na wykresie`)}],
 [/^Odległość punktu P = \((N), (N)\) od prostej (.+?) = 0 jest równa/,m=>{const x0=FG.pn(m[1]),y0=FG.pn(m[2]),t=m[3].replace(/\s+/g,"").replace(/−/g,"-");
   const mx=t.match(/([+-]?\d*)x/),my=t.match(/([+-]?\d*)y/),mc=t.replace(/[+-]?\d*[xy]/g,"");const g=s=>s===undefined||s===""||s==="+"?1:s==="-"?-1:+s;
   const Aa=g(mx&&mx[1]),B=g(my&&my[1]),Cc=mc===""?0:+mc;if(!Aa&&!B)return"";const d=(Aa*x0+B*y0+Cc)/(Aa*Aa+B*B),fx=x0-d*Aa,fy=y0-d*B;
   const P=FG.pl([[x0,y0],[fx,fy]],{m:3,eq:1});P.grid().axes();if(B!==0)P.line(-Aa/B,-Cc/B,{c:C.f});else P.vl(-Cc/Aa,{c:C.f,dash:0,w:2});P.seg(x0,y0,fx,fy,{dash:1,c:C.g,w:1.6});P.pt(x0,y0,"P"+FG.co(x0,y0),{dx:8,dy:-9});
   return P.out(`Punkt P${FG.co(x0,y0)} i prosta ${m[3]} = 0 w układzie współrzędnych`)}],
 [/^Dane są punkty A = \((N), (N)\), B = \((N), (N)\) i C = \((N), (N)\)\./,m=>{const v=m.slice(1,7).map(FG.pn),P=FG.pl([[v[0],v[1]],[v[2],v[3]],[v[4],v[5]]],{m:1,eq:1});
   const a=(v[3]-v[1])/(v[2]-v[0]);P.grid().axes().line(a,v[1]-a*v[0],{c:C.ax,w:1.4,dash:1}).seg(v[0],v[1],v[2],v[3],{c:C.f,w:2.4}).pt(v[0],v[1],"A").pt(v[2],v[3],"B").pt(v[4],v[5],"C",{c:C.ok});return P.out(`Punkty A${FG.co(v[0],v[1])}, B${FG.co(v[2],v[3])} i C${FG.co(v[4],v[5])} oraz prosta przez A i B`)}],
 [/^Firma I pobiera za kurs (\d+) zł opłaty początkowej i (\d+) zł za każdy kilometr\. Firma II pobiera (\d+) zł opłaty początkowej i (\d+) zł za każdy kilometr/,m=>{const[A1,B1,A2,B2]=m.slice(1,5).map(Number);let xm=Math.max(10,Math.ceil(Math.abs(A2-A1)/Math.max(1,Math.abs(B1-B2)))*2);const ym=Math.max(A1+B1*xm,A2+B2*xm);
   const P=D.plot({x0:0,x1:xm,y0:0,y1:Math.ceil(ym/10)*10,tx:FG.stp(xm),ty:FG.stp(ym),w:380,h:270,xn:"km",yn:"zł"});P.grid().axes().line(B1,A1,{c:C.f}).line(B2,A2,{c:C.g}).txt(xm*0.62,A1+B1*xm*0.62,"Firma I",{dy:-8,c:C.f}).txt(xm*0.62,A2+B2*xm*0.62,"Firma II",{dy:18,c:C.g});
   return P.out(`Wykresy kosztu kursu w zależności od liczby kilometrów: firma I y = ${A1} + ${B1}x oraz firma II y = ${A2} + ${B2}x`)}],
 [/^Dana jest funkcja f\(x\) = (.+?)\. Wyznacz miejsca zerowe funkcji, współrzędne wierzchołka paraboli/,m=>{const c=FG.parsePoly(m[1]);if(!c)return"";const f=x=>FG.evp(c,x),p=-c[1]/2,q=f(p),r=Math.max(3,Math.ceil(Math.sqrt(Math.abs(q)))+1);
   const x0=Math.floor(p-r),x1=Math.ceil(p+r),P=FG.pl([[x0,Math.min(q,0)-1],[x1,Math.min(16,Math.max(f(x0),f(x1),0)+1)]],{m:0});P.grid().axes().fn(f,{c:C.f});return P.out(`Wykres funkcji kwadratowej f(x) = ${m[1]} (parabola) w układzie współrzędnych`)}],
 [/^Rzucamy dwa razy symetryczną sześcienną kostką\. Oblicz prawdopodobieństwo zdarzenia, że suma wyrzuconych oczek jest równa (\d+)\./,m=>D.dice(()=>false,{alt:"Tabela 36 równo prawdopodobnych wyników rzutu dwiema kostkami (numer oczek na pierwszej kostce w wierszu, na drugiej w kolumnie)"})],
 [/^Masz (\d+) m siatki\. Chcesz ogrodzić z trzech stron/,m=>FG.rectWall(m[1],{x:"x",b:m[1]+" − 2x"})],
 [/^Wyznacz wszystkie punkty wspólne okręgu x² \+ y² = (\d+) i prostej y = x ?([+−-]) ?(\d+)\./,m=>{const R2=+m[1],R=Math.sqrt(R2),c=(m[2]==="+"?1:-1)*(+m[3]),e=Math.ceil(R)+1;
   const P=D.plot({x0:-e,x1:e,y0:-e,y1:e,eq:1,w:340,h:340,tx:FG.stp(2*e),ty:FG.stp(2*e)});P.grid().axes().circ(0,0,R,{}).line(1,c,{c:C.g});return P.out(`Okrąg x² + y² = ${R2} o środku w początku układu i prosta y = x ${m[2]==="+"?"+":"−"} ${m[3]}`)}]
];
/* parametry rozpoznane w regułach używają N jako liczby; konwertujemy wzorce z tekstu "N" na liczbę */
FIG.rules=FIG.rules.map(r=>[new RegExp(r[0].source.replace(/\(N\)/g,FG.NUM)),r[1]]);
FIG.counts={};
FIG.html=(q)=>{for(let i=0;i<FIG.rules.length;i++){const m=FIG.rules[i][0].exec(q);if(m){let s="";try{s=FIG.rules[i][1](m)}catch(e){console.error("FIG",i,e)}if(s){FIG.counts[i]=(FIG.counts[i]||0)+1;return s}}}return""};
/* dołącza rysunek do treści wygenerowanego zadania (it.q) */
FIG.wrap=it=>{if(!it||typeof it.q!=="string"||it.fig)return it;const s=it.figHtml!==undefined?it.figHtml:FIG.html(it.q);if(s){it.q=it.q+s;it.fig=true}return it};
