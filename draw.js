/* draw.js: mała biblioteka rysunków SVG (ciemny motyw). Wszystkie rysunki liczone ze współrzędnych podanych w zadaniu.
   D.plot  – układ współrzędnych (wykresy, geometria analityczna)
   D.geo   – rysunek bez osi (planimetria, bryły w rzucie aksonometrycznym)
   D.bars / D.hist / D.pie / D.tree / D.nl – statystyka, drzewka, oś liczbowa */
const D=(()=>{
const C={ax:"#9aa3b5",grid:"#2b3447",ink:"#e6e9f0",f:"#6ea8ff",g:"#fbbf24",ok:"#4ade80",bad:"#f87171",vio:"#a78bfa",bg:"#171c27",mut:"#c4cad8",
 fill:"rgba(110,168,255,.18)",pal:["#6ea8ff","#fbbf24","#4ade80","#f87171","#a78bfa","#38bdf8","#fb923c","#f472b6"]};
let uid=0;
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const r2=v=>Math.round(v*100)/100;
const num=v=>String(Math.round(v*1e4)/1e4).replace("-","−").replace(".",",");
const pstr=a=>a.map((p,i)=>(i?"L":"M")+p[0]+" "+p[1]).join("");
function wrap(w,h,body,alt){
 return `<span class="fig"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${esc(alt||"Rysunek do zadania")}" font-family="system-ui,Segoe UI,sans-serif" font-size="13"><rect width="${w}" height="${h}" fill="${C.bg}"/>${body}</svg></span>`}
function tx(x,y,s,o){o=o||{};
 return `<text x="${r2(x)}" y="${r2(y)}" text-anchor="${o.a||"middle"}" fill="${o.c||C.ink}"${o.s?` font-size="${o.s}"`:""}${o.i?' font-style="italic"':""}${o.b?' font-weight="700"':""} ${o.nh?"":`stroke="${C.bg}" stroke-width="3" stroke-linejoin="round" paint-order="stroke"`}>${esc(s)}</text>`}

/* ---- silnik rysunku: układ współrzędnych albo swobodny rysunek ---- */
function plot(o){
 const noax=!!o.noaxes,pad=o.pad||(noax?24:0);
 let w=o.w||380,h=o.h||270;
 const L=noax?pad:(o.L||32),R=noax?pad:(o.R||18),T=noax?pad:(o.T||14),B=noax?pad:(o.B||26);
 const dx=o.x1-o.x0,dy=o.y1-o.y0;
 let sx=(w-L-R)/dx,sy=(h-T-B)/dy;
 if(o.eq||noax){const s=Math.min(sx,sy);sx=sy=s;w=Math.round(L+R+dx*s);h=Math.round(T+B+dy*s)}
 const X=x=>r2(L+(x-o.x0)*sx),Y=y=>r2(h-B-(y-o.y0)*sy);
 const cid="c"+(++uid),out=[];
 const clip=`<clipPath id="${cid}"><rect x="${L}" y="${T}" width="${w-L-R}" height="${h-T-B}"/></clipPath>`;
 const P={X,Y,w,h,sx,sy,o};
 const st=(c,wd,d)=>`stroke="${c}" stroke-width="${wd||1.6}"${d?' stroke-dasharray="5 4"':""} fill="none"`;
 P.grid=()=>{const tx_=o.tx||1,ty_=o.ty||1;
  for(let x=Math.ceil(o.x0/tx_)*tx_;x<=o.x1+1e-9;x+=tx_)out.push(`<line x1="${X(x)}" y1="${T}" x2="${X(x)}" y2="${h-B}" stroke="${C.grid}" stroke-width="1"/>`);
  for(let y=Math.ceil(o.y0/ty_)*ty_;y<=o.y1+1e-9;y+=ty_)out.push(`<line x1="${L}" y1="${Y(y)}" x2="${w-R}" y2="${Y(y)}" stroke="${C.grid}" stroke-width="1"/>`);return P};
 P.axes=()=>{
  const ax=Math.min(Math.max(0,o.x0),o.x1),ay=Math.min(Math.max(0,o.y0),o.y1),xa=X(ax),ya=Y(ay);
  out.push(`<line x1="${L-4}" y1="${ya}" x2="${w-R+8}" y2="${ya}" stroke="${C.ax}" stroke-width="1.4"/><path d="M${w-R+8} ${ya}l-7 -3.5v7z" fill="${C.ax}"/>`);
  out.push(`<line x1="${xa}" y1="${h-B+4}" x2="${xa}" y2="${T-8}" stroke="${C.ax}" stroke-width="1.4"/><path d="M${xa} ${T-8}l-3.5 7h7z" fill="${C.ax}"/>`);
  out.push(tx(w-R+4,ya+16,o.xn||"x",{i:1,c:C.mut,a:"end"}),tx(xa+10,T-2,o.yn||"y",{i:1,c:C.mut,a:"start"}));
  const tx_=o.tx||1,ty_=o.ty||1,lx=o.lx||tx_,ly=o.ly||ty_;
  if(!o.nolabels){
   const xs=o.xt||range(o.x0,o.x1,lx),ys=o.yt||range(o.y0,o.y1,ly);
   xs.forEach(x=>{if(Math.abs(x)<1e-9)return;out.push(`<line x1="${X(x)}" y1="${ya-3}" x2="${X(x)}" y2="${ya+3}" stroke="${C.ax}"/>`,tx(X(x),ya+16,o.xf?o.xf(x):num(x),{c:C.mut,s:12}))});
   ys.forEach(y=>{if(Math.abs(y)<1e-9)return;out.push(`<line x1="${xa-3}" y1="${Y(y)}" x2="${xa+3}" y2="${Y(y)}" stroke="${C.ax}"/>`,tx(xa-7,Y(y)+4,o.yf?o.yf(y):num(y),{c:C.mut,s:12,a:"end"}))});
   out.push(tx(xa-6,ya+15,"0",{c:C.mut,s:12,a:"end"}));
  }
  return P};
 P.fn=(f,q)=>{q=q||{};const a=Math.max(o.x0,q.a===undefined?o.x0:q.a),b=Math.min(o.x1,q.b===undefined?o.x1:q.b),n=q.n||260;let d="",pen=false,py=0;
  for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);if(!isFinite(y)||Math.abs(y)>1e6){pen=false;continue}
   if(pen&&Math.abs(y-py)>dy*1.2)pen=false;
   d+=(pen?"L":"M")+X(x)+" "+Y(y);pen=true;py=y}
  out.push(`<path d="${d}" clip-path="url(#${cid})" ${st(q.c||C.f,q.w||2.2,q.dash)} stroke-linejoin="round"/>`);return P};
 P.line=(a,b,q)=>P.fn(x=>a*x+b,q);
 P.seg=(x1,y1,x2,y2,q)=>{q=q||{};out.push(`<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="${q.c||C.ax}" stroke-width="${q.w||1.6}"${q.dash?' stroke-dasharray="5 4"':""} stroke-linecap="round"/>`);return P};
 P.vl=(x,q)=>P.seg(x,o.y0,x,o.y1,Object.assign({dash:1,c:C.ax,w:1.2},q));
 P.hl=(y,q)=>P.seg(o.x0,y,o.x1,y,Object.assign({dash:1,c:C.ax,w:1.2},q));
 P.poly=(pts,q)=>{q=q||{};const d=pstr(pts.map(p=>[X(p[0]),Y(p[1])]))+(q.open?"":"Z");
  out.push(`<path d="${d}" ${noax?"":`clip-path="url(#${cid})"`} fill="${q.fill||"none"}" stroke="${q.c||C.f}" stroke-width="${q.w||2}"${q.dash?' stroke-dasharray="5 4"':""} stroke-linejoin="round"/>`);return P};
 P.circ=(cx,cy,r,q)=>{q=q||{};out.push(`<ellipse cx="${X(cx)}" cy="${Y(cy)}" rx="${r2(r*sx)}" ry="${r2(r*sy)}" fill="${q.fill||"none"}" stroke="${q.c||C.f}" stroke-width="${q.w||2}"${q.dash?' stroke-dasharray="5 4"':""} ${noax?"":`clip-path="url(#${cid})"`}/>`);return P};
 P.pt=(x,y,l,q)=>{q=q||{};out.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="${q.r||3.8}" fill="${q.hollow?C.bg:(q.c||C.g)}" stroke="${q.c||C.g}" stroke-width="2"/>`);
  if(l!==undefined&&l!==""){let ddx=q.dx===undefined?7:q.dx,an=q.a||"start";const ew=String(l).length*6.6;if(an==="start"&&X(x)+ddx+ew>w-2){an="end";ddx=-Math.abs(ddx)}else if(an==="end"&&X(x)+ddx-ew<2){an="start";ddx=Math.abs(ddx)}out.push(tx(X(x)+ddx,Y(y)+(q.dy===undefined?-8:q.dy),l,{a:an,c:q.tc||C.ink,i:q.i}))}return P};
 P.txt=(x,y,s,q)=>{q=q||{};out.push(tx(X(x)+(q.dx||0),Y(y)+(q.dy||0),s,q));return P};
 /* kąt: łuk przy wierzchołku v między półprostymi do a i b (współrzędne w jednostkach rysunku), etykieta l */
 P.ang=(vx,vy,ax,ay,bx,by,l,q)=>{q=q||{};const r=q.r||20;
  let a1=Math.atan2(-(ay-vy)*sy,(ax-vx)*sx),a2=Math.atan2(-(by-vy)*sy,(bx-vx)*sx);
  let da=a2-a1;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;
  const px=X(vx),py=Y(vy),p1=[px+r*Math.cos(a1),py+r*Math.sin(a1)],p2=[px+r*Math.cos(a1+da),py+r*Math.sin(a1+da)],sw=da>0?1:0;
  out.push(`<path d="M${r2(p1[0])} ${r2(p1[1])}A${r} ${r} 0 0 ${sw} ${r2(p2[0])} ${r2(p2[1])}" fill="none" stroke="${q.c||C.g}" stroke-width="1.8"/>`);
  if(l){const m=a1+da/2,rr=r+(q.lr||12);out.push(tx(px+rr*Math.cos(m),py+rr*Math.sin(m)+4,l,{c:q.c||C.g,b:1}))}return P};
 P.rang=(vx,vy,ax,ay,bx,by)=>{const s=9,px=X(vx),py=Y(vy);
  const u=[X(ax)-px,Y(ay)-py],v=[X(bx)-px,Y(by)-py],lu=Math.hypot(...u),lv=Math.hypot(...v);
  const ux=u[0]/lu*s,uy=u[1]/lu*s,vx_=v[0]/lv*s,vy_=v[1]/lv*s;
  out.push(`<path d="M${r2(px+ux)} ${r2(py+uy)}L${r2(px+ux+vx_)} ${r2(py+uy+vy_)}L${r2(px+vx_)} ${r2(py+vy_)}" fill="none" stroke="${C.g}" stroke-width="1.4"/>`);return P};
 /* podpis boku: k>0 po lewej stronie kierunku 1→2 (w układzie rysunku), k<0 po prawej */
 P.side=(x1,y1,x2,y2,s,q)=>{q=q||{};const a=[X(x1),Y(y1)],b=[X(x2),Y(y2)],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
  const dxp=b[0]-a[0],dyp=b[1]-a[1],l=Math.hypot(dxp,dyp)||1,k=q.k===undefined?13:q.k;
  out.push(tx(mx+dyp/l*k,my-dxp/l*k+4,s,{c:q.c||C.ink,b:q.b}));return P};
 P.px=(x,y,s,q)=>{out.push(tx(x,y,s,q));return P};
 P.raw=s=>{out.push(s);return P};
 P.out=alt=>wrap(w,h,clip+out.join(""),alt);
 return P}
function range(a,b,s){const r=[];for(let x=Math.ceil(a/s-1e-9)*s;x<=b+1e-9;x+=s)r.push(Math.round(x*1e6)/1e6);return r}

/* rysunek swobodny na podstawie punktów (jednostki modelu, oś y w górę) */
function geo(pts,o){o=o||{};
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
 let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 if(x1-x0<1e-6)x1=x0+1;if(y1-y0<1e-6)y1=y0+1;
 return plot({x0,x1,y0,y1,noaxes:1,w:o.w||360,h:o.h||260,pad:o.pad||26})}

/* rzut aksonometryczny (kawaleryjski): oś y w głąb */
const KX=0.46,KY=0.27;
const pr=(x,y,z)=>[x+KX*y,z+KY*y];

/* ---- bryły ---- */
function box(a,b,c,lab,o){o=o||{};lab=lab||{};
 const V=[[0,0,0],[a,0,0],[a,b,0],[0,b,0],[0,0,c],[a,0,c],[a,b,c],[0,b,c]].map(p=>pr(...p));
 const P=geo(V,o);const Q=i=>V[i];
 [[0,3],[3,2],[3,7]].forEach(e=>P.seg(...Q(e[0]),...Q(e[1]),{dash:1,w:1.3}));
 [[0,1],[1,2],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6]].forEach(e=>P.seg(...Q(e[0]),...Q(e[1]),{c:C.f,w:2}));
 if(lab.a)P.side(...Q(0),...Q(1),lab.a,{k:-14});
 if(lab.b)P.side(...Q(1),...Q(2),lab.b,{k:-12});
 if(lab.c)P.side(...Q(1),...Q(5),lab.c,{k:-13});
 (lab.v||[]).forEach(([i,s])=>P.px(P.X(V[i][0])+(i>3?0:0),P.Y(V[i][1])+(i<4?18:-8),s,{c:C.g,b:1}));
 if(o.diag){P.seg(...Q(0),...Q(6),{c:C.g,w:1.8,dash:1});if(lab.d)P.px((P.X(Q(0)[0])+P.X(Q(6)[0]))/2-12,(P.Y(Q(0)[1])+P.Y(Q(6)[1]))/2-8,lab.d,{c:C.g,b:1})}
 return P}
/* ostrosłup prawidłowy czworokątny: podstawa a×a, wysokość H */
function pyr(a,H,lab,o){o=o||{};lab=lab||{};
 const B=[[0,0,0],[a,0,0],[a,a,0],[0,a,0]].map(p=>pr(...p)),S=pr(a/2,a/2,H),O=pr(a/2,a/2,0);
 const P=geo([...B,S],o);
 P.seg(...B[0],...B[3],{dash:1,w:1.3});P.seg(...B[3],...B[2],{dash:1,w:1.3});P.seg(...S,...B[3],{dash:1,w:1.3});
 P.seg(...B[0],...B[1],{c:C.f,w:2});P.seg(...B[1],...B[2],{c:C.f,w:2});
 [0,1,2].forEach(i=>P.seg(...S,...B[i],{c:C.f,w:2}));
 P.seg(...S,...O,{c:C.g,w:1.8,dash:1});P.pt(...O,"",{r:2.5});
 if(lab.a)P.side(...B[0],...B[1],lab.a,{k:-14});
 if(lab.H)P.px(P.X(O[0])+6,(P.Y(S[1])+P.Y(O[1]))/2+4,lab.H,{c:C.g,b:1,a:"start"});
 if(lab.S)P.px(P.X(S[0]),P.Y(S[1])-8,lab.S,{c:C.g,b:1});
 if(lab.al){/* kąt nachylenia krawędzi bocznej do podstawy w wierzchołku 0 */P.ang(...B[0],...O,...S,lab.al,{r:24})}
 return P}
/* graniastosłup prawidłowy trójkątny: podstawa trójkąt równoboczny o boku a, wysokość H */
function prism3(a,H,lab,o){o=o||{};lab=lab||{};
 const B=[[0,0],[a,0],[a*0.62,a*0.5]],T=B.map(p=>[p[0],p[1]+H]);
 const P=geo([...B,...T],o);
 P.seg(...B[0],...B[2],{dash:1,w:1.3});P.seg(...B[1],...B[2],{dash:1,w:1.3});P.seg(...B[2],...T[2],{dash:1,w:1.3});
 P.seg(...B[0],...B[1],{c:C.f,w:2});[[0,1],[1,2],[2,0]].forEach(e=>P.seg(...T[e[0]],...T[e[1]],{c:C.f,w:2}));
 P.seg(...B[0],...T[0],{c:C.f,w:2});P.seg(...B[1],...T[1],{c:C.f,w:2});
 if(lab.a)P.side(...B[0],...B[1],lab.a,{k:-14});if(lab.H)P.side(...B[1],...T[1],lab.H,{k:-13});return P}
/* elipsa podstawy w rzucie: półoś pozioma r, pionowa r*KY*2 (okrąg w płaszczyźnie poziomej widziany pod kątem) */
function ell(P,cx,cy,r,rye,q){q=q||{};const X=P.X(cx),Y=P.Y(cy),rx=r2(r*P.sx),ry=r2(rye*P.sy);
 const back=`<path d="M${r2(X-rx)} ${Y}A${rx} ${ry} 0 0 1 ${r2(X+rx)} ${Y}" fill="none" stroke="${C.ax}" stroke-width="1.3" stroke-dasharray="5 4"/>`;
 const front=`<path d="M${r2(X-rx)} ${Y}A${rx} ${ry} 0 0 0 ${r2(X+rx)} ${Y}" fill="none" stroke="${C.f}" stroke-width="2"/>`;
 P.raw((q.full?`<ellipse cx="${X}" cy="${Y}" rx="${rx}" ry="${ry}" fill="none" stroke="${C.f}" stroke-width="2"/>`:back+front))}
function cyl(r,H,lab,o){o=o||{};lab=lab||{};const ry=r*0.32;
 const P=geo([[-r,-ry],[r,H+ry],[-r,H+ry],[r,-ry]],o);
 ell(P,0,H,r,ry,{full:1});ell(P,0,0,r,ry);
 P.seg(-r,0,-r,H,{c:C.f,w:2});P.seg(r,0,r,H,{c:C.f,w:2});
 P.seg(0,0,r,0,{c:C.g,w:1.8});P.pt(0,0,"",{r:2.5});
 if(lab.r)P.px(P.X(r/2),P.Y(0)+16,lab.r,{c:C.g,b:1});
 if(lab.H)P.side(r,0,r,H,lab.H,{k:-14});return P}
function cone(r,H,lab,o){o=o||{};lab=lab||{};const ry=r*0.32;
 const P=geo([[-r,-ry],[r,ry],[0,H],[0,-ry]],o);
 ell(P,0,0,r,ry);P.seg(-r,0,0,H,{c:C.f,w:2});P.seg(r,0,0,H,{c:C.f,w:2});
 P.seg(0,0,0,H,{c:C.g,w:1.8,dash:1});P.seg(0,0,r,0,{c:C.g,w:1.8});P.pt(0,0,"",{r:2.5});
 if(lab.r)P.px(P.X(r/2),P.Y(0)+16,lab.r,{c:C.g,b:1});
 if(lab.H)P.px(P.X(0)-6,P.Y(H/2)+4,lab.H,{c:C.g,b:1,a:"end"});
 if(lab.l)P.side(r,0,0,H,lab.l,{k:14});if(lab.al)P.ang(r,0,0,0,0,H,lab.al,{r:26});return P}
function sphere(r,lab,o){o=o||{};lab=lab||{};
 const P=geo([[-r,-r],[r,r]],o);P.circ(0,0,r,{w:2});ell(P,0,0,r,r*0.3);
 P.seg(0,0,r,0,{c:C.g,w:1.8});P.pt(0,0,"O",{dx:-4,dy:-8,a:"end"});
 if(lab.r)P.px(P.X(r/2),P.Y(0)+15,lab.r,{c:C.g,b:1});return P}

/* ---- statystyka ---- */
function niceStep(m){const s=[1,2,5,10,20,25,50,100,200,500,1000];for(const x of s)if(m/x<=7)return x;return 1000}
function bars(v,l,o){o=o||{};const n=v.length,w=o.w||Math.max(300,Math.min(520,60+n*50)),h=o.h||250,mx=Math.max(...v)*1.12,st=o.step||niceStep(mx);
 const top=Math.ceil(mx/st)*st,L=40,R=14,T=22,B=o.xt?44:34,pw=w-L-R,ph=h-T-B,bw=pw/n,Y=y=>r2(T+ph-y/top*ph);
 let b=`<line x1="${L}" y1="${T+ph}" x2="${w-R}" y2="${T+ph}" stroke="${C.ax}" stroke-width="1.4"/><line x1="${L}" y1="${T}" x2="${L}" y2="${T+ph}" stroke="${C.ax}" stroke-width="1.4"/>`;
 for(let y=0;y<=top+1e-9;y+=st){b+=`<line x1="${L}" y1="${Y(y)}" x2="${w-R}" y2="${Y(y)}" stroke="${C.grid}"/>`+tx(L-6,Y(y)+4,num(y),{a:"end",c:C.mut,s:12})}
 v.forEach((x,i)=>{const gap=o.gap===undefined?0.22:o.gap,x0=L+i*bw+bw*gap/2,ww=bw*(1-gap),col=(o.hl&&o.hl.includes(i))?C.g:(o.col||C.f);
  b+=`<rect x="${r2(x0)}" y="${Y(x)}" width="${r2(ww)}" height="${r2(T+ph-Y(x))}" fill="${col}" fill-opacity=".85" stroke="${col}"/>`+tx(x0+ww/2,Y(x)-5,o.fmt?o.fmt(x):num(x),{s:12})+tx(x0+ww/2,T+ph+16,l[i],{c:C.mut,s:12})});
 if(o.xt)b+=tx(L+pw/2,h-6,o.xt,{c:C.mut,s:12});if(o.yt)b+=tx(L+2,12,o.yt,{c:C.mut,s:12,a:"start"});
 return wrap(w,h,b,o.alt)}
/* histogram: krawędzie klas e[0..n], liczności v[0..n-1] */
function hist(e,v,o){o=o||{};const n=v.length,w=o.w||420,h=o.h||250,mx=Math.max(...v)*1.15,st=o.step||niceStep(mx),top=Math.ceil(mx/st)*st,L=40,R=14,T=22,B=40,pw=w-L-R,ph=h-T-B,Y=y=>r2(T+ph-y/top*ph),bw=pw/n;
 let b=`<line x1="${L}" y1="${T+ph}" x2="${w-R}" y2="${T+ph}" stroke="${C.ax}" stroke-width="1.4"/><line x1="${L}" y1="${T}" x2="${L}" y2="${T+ph}" stroke="${C.ax}" stroke-width="1.4"/>`;
 for(let y=0;y<=top+1e-9;y+=st)b+=`<line x1="${L}" y1="${Y(y)}" x2="${w-R}" y2="${Y(y)}" stroke="${C.grid}"/>`+tx(L-6,Y(y)+4,num(y),{a:"end",c:C.mut,s:12});
 v.forEach((x,i)=>{b+=`<rect x="${r2(L+i*bw)}" y="${Y(x)}" width="${r2(bw)}" height="${r2(T+ph-Y(x))}" fill="${C.f}" fill-opacity=".8" stroke="${C.bg}" stroke-width="1.5"/>`+tx(L+i*bw+bw/2,Y(x)-5,num(x),{s:12})});
 e.forEach((x,i)=>{b+=tx(L+i*bw,T+ph+16,num(x),{c:C.mut,s:12})});
 if(o.xt)b+=tx(L+pw/2,h-6,o.xt,{c:C.mut,s:12});if(o.yt)b+=tx(L+2,12,o.yt,{c:C.mut,s:12,a:"start"});
 return wrap(w,h,b,o.alt)}
/* wykres kołowy: v – liczności lub procenty, l – etykiety */
function pie(v,l,o){o=o||{};const w=o.w||400,h=o.h||260,cx=w/2,cy=h/2+4,r=Math.min(w,h)/2-48,S=v.reduce((a,b)=>a+b,0);let a0=-Math.PI/2,b="";
 v.forEach((x,i)=>{const a1=a0+x/S*2*Math.PI,big=a1-a0>Math.PI?1:0,col=C.pal[i%C.pal.length];
  const p0=[cx+r*Math.cos(a0),cy+r*Math.sin(a0)],p1=[cx+r*Math.cos(a1),cy+r*Math.sin(a1)];
  b+=v.length===1?`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}"/>`:`<path d="M${cx} ${cy}L${r2(p0[0])} ${r2(p0[1])}A${r} ${r} 0 ${big} 1 ${r2(p1[0])} ${r2(p1[1])}Z" fill="${col}" fill-opacity=".85" stroke="${C.bg}" stroke-width="2"/>`;
  const m=(a0+a1)/2,lx=cx+(r+16)*Math.cos(m),ly=cy+(r+16)*Math.sin(m);
  b+=tx(lx,ly+4,l[i]+(o.pct===false?"":` ${num(Math.round(x/S*1000)/10)}%`),{a:Math.cos(m)>0.15?"start":Math.cos(m)<-0.15?"end":"middle",s:12});a0=a1});
 return wrap(w,h,b,o.alt)}
/* drzewko: węzeł {l:"etykieta", k:[{e:"prawdopodobieństwo", l:"B", k:[...]}]} */
function tree(root,o){o=o||{};
 const depth=t=>t.k&&t.k.length?1+Math.max(...t.k.map(depth)):0,d=depth(root);
 const w=o.w||(d>=3?500:420),L=26,R=o.R||44,pw=w-L-R;let leaves=0;
 const cnt=t=>t.k&&t.k.length?t.k.reduce((a,c)=>a+cnt(c),0):1,nl=cnt(root),gap=o.gap||(nl>6?30:40),h=Math.max(150,nl*gap+30);
 let e="",nd="";
 const lay=(t,lv)=>{t.x=L+lv/d*pw;if(t.k&&t.k.length){t.k.forEach(c=>lay(c,lv+1));t.y=(t.k[0].y+t.k[t.k.length-1].y)/2}else{t.y=20+(leaves+0.5)*(h-40)/nl;leaves++}};
 lay(root,0);
 const draw=t=>{(t.k||[]).forEach(c=>{e+=`<line x1="${r2(t.x)}" y1="${r2(t.y)}" x2="${r2(c.x)}" y2="${r2(c.y)}" stroke="${C.ax}" stroke-width="1.5"/>`;
   const mx=(t.x+c.x)/2,my=(t.y+c.y)/2,up=c.y<t.y?-1:c.y>t.y?1:-1;
   if(c.e!==undefined)e+=tx(mx+(c.y<t.y?-4:4),my+(c.y<t.y?-6:14),c.e,{c:C.g,s:12});draw(c)});
  nd+=`<circle cx="${r2(t.x)}" cy="${r2(t.y)}" r="${t.k&&t.k.length?4:5}" fill="${C.f}" stroke="${C.bg}" stroke-width="1.5"/>`;
  if(t.l!==undefined&&t.l!=="")nd+=tx(t.x+(t.k&&t.k.length?-4:9),t.y+(t.k&&t.k.length?-9:4),t.l,{a:t.k&&t.k.length?"end":"start",b:1})};
 draw(root);return wrap(w,h,e+nd,o.alt)}
/* oś liczbowa: from,to – zakres; marks:[{x,t:"o"|"c",l}]; segs:[[a,b]] (±Infinity = strzałka) */
function nl(from,to,marks,segs,o){o=o||{};const w=o.w||380,h=72,L=22,R=22,pw=w-L-R,X=x=>r2(L+(x-from)/(to-from)*pw),y=34;
 let b=`<line x1="${L-10}" y1="${y}" x2="${w-R+10}" y2="${y}" stroke="${C.ax}" stroke-width="1.4"/><path d="M${w-R+10} ${y}l-7 -3.5v7z" fill="${C.ax}"/>`;
 const st=o.step||1;for(let x=Math.ceil(from/st)*st;x<=to+1e-9;x+=st)b+=`<line x1="${X(x)}" y1="${y-4}" x2="${X(x)}" y2="${y+4}" stroke="${C.ax}"/>`+tx(X(x),y+20,num(Math.round(x*1e6)/1e6),{c:C.mut,s:12});
 (segs||[]).forEach(s=>{const a=Math.max(s[0],from-0.4),c=Math.min(s[1],to+0.4);b+=`<line x1="${X(a)}" y1="${y}" x2="${X(c)}" y2="${y}" stroke="${C.g}" stroke-width="5" stroke-linecap="round"/>`});
 (marks||[]).forEach(m=>{b+=`<circle cx="${X(m.x)}" cy="${y}" r="5.5" fill="${m.t==="o"?C.bg:C.g}" stroke="${C.g}" stroke-width="2.2"/>`;if(m.l)b+=tx(X(m.x),y-12,m.l,{c:C.g,b:1})});
 return wrap(w,h,b,o.alt)}
/* tabela liczb (np. trójkąt Pascala): wiersze to tablice napisów */
function rows(rs,o){o=o||{};const w=o.w||360,lh=26,h=rs.length*lh+14;let b="";rs.forEach((r,i)=>{b+=tx(w/2,20+i*lh,r.join("   "),{s:14,c:i===o.hl?C.g:C.ink,b:i===o.hl})});return wrap(w,h,b,o.alt)}
/* siatka 6x6 wyników rzutu dwiema kostkami; pred(i,j) → czy zaznaczyć */
function dice(pred,o){o=o||{};const s=32,L=40,T=34,w=L+6*s+14,h=T+6*s+14;let b=tx(L+3*s,16,"druga kostka",{c:C.mut,s:12})+tx(14,T+3*s,"I",{c:C.mut,s:12});
 for(let i=1;i<=6;i++){b+=tx(L+(i-.5)*s,T-6,i,{c:C.mut,s:12})+tx(L-10,T+(i-.5)*s+4,i,{c:C.mut,s:12})}
 for(let i=1;i<=6;i++)for(let j=1;j<=6;j++){const on=pred(i,j);b+=`<rect x="${L+(j-1)*s+1}" y="${T+(i-1)*s+1}" width="${s-2}" height="${s-2}" rx="4" fill="${on?C.g:"#232a39"}" fill-opacity="${on?.9:1}" stroke="${C.grid}"/>`+tx(L+(j-.5)*s,T+(i-.5)*s+4,(i+"")+","+j,{c:on?"#0b1220":C.mut,s:11,nh:1})}
 return wrap(w,h,b,o.alt)}
return {C,esc,num,wrap,tx,plot,geo,pr,box,pyr,prism3,cyl,cone,sphere,ell,bars,hist,pie,tree,nl,rows,dice,range}
})();
/* trójkąt o bokach a,b,c: A=(0,0), B=(c,0), C nad osią; zwraca [A,B,C] */
D.tri=(a,b,c)=>{const x=(b*b+c*c-a*a)/(2*c),y=Math.sqrt(Math.max(0,b*b-x*x));return[[0,0],[c,0],[x,y]]};
