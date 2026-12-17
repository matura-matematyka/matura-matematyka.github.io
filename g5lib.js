/* g5lib.js: wspólne narzędzia dla nowych zestawów zadań (wykresy z |f(x)|, dowody geometryczne, przekroje brył):
   rejestracja generatorów, wykresy funkcji, rysunki planimetryczne z danych (gf), bryły w rzucie aksonometrycznym z przekrojem (poly3),
   liczenie pól wielokątów w 3D, zapis pierwiastków. Wszystkie rysunki są liczone ze współrzędnych podanych w zadaniu. */
window.G5=(()=>{
const K=D.C,LT="&lt;",GT="&gt;";
TOP.abs="Wartość bezwzględna i przekształcenia wykresów";TOP.dow="Dowody geometryczne";TOP.prz="Przekroje brył";
const sgn=n=>n<0?` − ${-n}`:n>0?` + ${n}`:"";
const ax=(a,v)=>{v=v||"x";return a===0?`|${v}|`:`|${v} ${a>0?"−":"+"} ${Math.abs(a)}|`};
const ivl=(a,b,lc,rc)=>`${lc?"⟨":"("}${a}, ${b}${rc?"⟩":")"}`;
const rf=(a,b)=>a+_R()*(b-a);
const r2=v=>Math.round(v*100)/100;
/* rejestracja: otwarte (n wariantów liczbowych) i zamknięte */
const reg=(L,k,f,n)=>{OT[L].push({t:TOP[k],per:n||0,f:()=>{const it=f();it.fig=true;it.sc=it.sc||[];return it}})};
const regC=(L,k,f)=>{CT[L].push({t:TOP[k],f:()=>{const it=f();it.fig=true;const a=String(it.a),seen=new Set([a]),w=[];(it.w||[]).forEach(x=>{x=String(x);if(!seen.has(x)){seen.add(x);w.push(x)}});
 const m=a.match(/^(\d+(?:[.,]\d+)?)(.*)$/);if(w.length<3&&m){const v=parseFloat(m[1].replace(",",".")),s=m[2];[v*2,v/2,v+1,v-1,v*3,v+2,v-2,v*1.5,v+4].forEach(x=>{if(w.length<3&&x>0&&Number.isInteger(x*2)){const t=N(x)+s;if(!seen.has(t)){seen.add(t);w.push(t)}}})}
 it.w=w;return it}})};
/* wykres funkcji w układzie współrzędnych: fns=[[f,kolor,grubość,kreskowana]] */
function gp(x0,x1,y0,y1,fns,extra,alt,o){o=o||{};
 const P=D.plot(Object.assign({x0,x1,y0,y1,tx:1,ty:1,lx:(x1-x0>13?2:1),ly:(y1-y0>11?2:1),w:o.w||340,h:o.h||250},o));
 P.grid().axes();(fns||[]).forEach(f=>P.fn(f[0],{c:f[1]||K.f,w:f[2]||2.4,dash:f[3]}));if(extra)extra(P);return P.out(alt||"Wykres funkcji")}
function cnt(h,lo,hi){let c=0,prev=h(lo);const n=60000;for(let i=1;i<=n;i++){const x=lo+(hi-lo)*i/n,v=h(x);if(prev===0||prev*v<0)c++;else if(v===0&&i===n)c++;prev=v}return c}
/* pierwiastki: n = k²·m */
function sq(n){let k=1,m=n;for(let i=2;i*i<=m;i++)while(m%(i*i)===0){m/=i*i;k*=i}return [k,m]}
const gcd2=(a,b)=>b?gcd2(b,a%b):Math.abs(a);
/* (p/q)·√n w postaci uproszczonej, np. "3√2/2" */
function fR(p,q,n){const [k,m]=sq(n);let a=p*k,b=q;const g=gcd2(a,b)||1;a/=g;b/=g;if(b<0){a=-a;b=-b}
 if(m===1)return b===1?String(a).replace("-","−"):`${String(a).replace("-","−")}/${b}`;
 const c=a===1?"":a===-1?"−":String(a).replace("-","−");return `${c}√${m}`+(b===1?"":`/${b}`)}
const fV=(p,q,n)=>p/q*Math.sqrt(n);
/* wektory 3D */
const sub3=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],nm=a=>Math.sqrt(dt(a,a));
const dist3=(a,b)=>nm(sub3(a,b));
function area3(pts){let s=[0,0,0];for(let i=0;i<pts.length;i++){const c=cr(pts[i],pts[(i+1)%pts.length]);s=[s[0]+c[0],s[1]+c[1],s[2]+c[2]]}return nm(s)/2}
/* przekrój wielościanu wypukłego płaszczyzną przez trzy punkty: zwraca uporządkowane wierzchołki przekroju */
function section(V,F,p0,p1,p2){
 const n=cr(sub3(p1,p0),sub3(p2,p0)),d=dt(n,p0),nn=nm(n),eps=1e-7*nn;const side=p=>dt(n,p)-d;
 const E=new Set();F.forEach(f=>f.forEach((v,i)=>{const w=f[(i+1)%f.length];E.add(Math.min(v,w)+"_"+Math.max(v,w))}));
 const pts=[];const add=p=>{if(!pts.some(q=>dist3(p,q)<1e-6))pts.push(p)};
 V.forEach(v=>{if(Math.abs(side(v))<=eps)add(v)});
 E.forEach(e=>{const [i,j]=e.split("_").map(Number),a=V[i],b=V[j],da=side(a),db=side(b);if(da*db<-eps*eps){const t=da/(da-db);add([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]),a[2]+t*(b[2]-a[2])])}});
 const c=[0,1,2].map(i=>pts.reduce((s,p)=>s+p[i],0)/pts.length);let u=sub3(pts[0],c);const un=nm(u);u=u.map(x=>x/un);const w=cr(n,u).map(x=>x/nn);
 pts.sort((p,q)=>Math.atan2(dt(sub3(p,c),w),dt(sub3(p,c),u))-Math.atan2(dt(sub3(q,c),w),dt(sub3(q,c),u)));
 return pts}
/* wielościan: rzut kawalerski, krawędzie niewidoczne kreskowane, przekrój wyróżniony.
   o.names: nazwy wierzchołków; o.sec: wielokąt przekroju (3D); o.dims: [[i,j,tekst,k]]; o.hl: [[i,j]] wyróżnione odcinki; o.lines: [[p,q,kolor,kreska]] dodatkowe odcinki 3D */
function poly3(V,F,o){o=o||{};
 const pr=p=>D.pr(p[0],p[1],p[2]),Q=V.map(pr),cen=[0,1,2].map(i=>V.reduce((s,p)=>s+p[i],0)/V.length);
 const view=[0.46,-1,0.27],edges={};
 F.forEach(f=>{let nrm=cr(sub3(V[f[1]],V[f[0]]),sub3(V[f[2]],V[f[0]]));const fc=[0,1,2].map(i=>f.reduce((s,v)=>s+V[v][i],0)/f.length);if(dt(nrm,sub3(fc,cen))<0)nrm=nrm.map(x=>-x);
  const vis=dt(nrm,view)>1e-9;f.forEach((v,i)=>{const w=f[(i+1)%f.length],k=Math.min(v,w)+"_"+Math.max(v,w);edges[k]=edges[k]||vis;edges[k]=edges[k]||vis})});
 const all=Q.slice();(o.sec||[]).forEach(p=>all.push(pr(p)));(o.lines||[]).forEach(l=>{all.push(pr(l[0]),pr(l[1]))});
 const P=D.geo(all,{w:o.w||360,h:o.h||270,pad:o.pad||30});
 Object.keys(edges).forEach(k=>{const [i,j]=k.split("_").map(Number);if(!edges[k])P.seg(...Q[i],...Q[j],{dash:1,w:1.3})});
 Object.keys(edges).forEach(k=>{const [i,j]=k.split("_").map(Number);if(edges[k])P.seg(...Q[i],...Q[j],{c:K.f,w:2})});
 if(o.sec&&o.sec.length>2){const S=o.sec.map(pr);P.poly(S,{fill:"rgba(251,191,36,.30)",c:K.g,w:2.2});S.forEach(p=>P.pt(p[0],p[1],"",{r:3,c:K.g}))}
 (o.lines||[]).forEach(l=>P.seg(...pr(l[0]),...pr(l[1]),{c:l[2]||K.ok,w:1.8,dash:l[3]}));
 (o.hl||[]).forEach(h=>P.seg(...Q[h[0]],...Q[h[1]],{c:K.g,w:2.4}));
 const c2=[Q.reduce((s,p)=>s+p[0],0)/Q.length,Q.reduce((s,p)=>s+p[1],0)/Q.length];
 if(o.names)V.forEach((v,i)=>{if(!o.names[i])return;const dx=Q[i][0]-c2[0],dy=Q[i][1]-c2[1],l=Math.hypot(dx,dy)||1;P.px(P.X(Q[i][0])+dx/l*13,P.Y(Q[i][1])-dy/l*13+4,o.names[i],{c:K.mut,b:1})});
 (o.dims||[]).forEach(d=>P.side(...Q[d[0]],...Q[d[1]],d[2],{k:d[3]===undefined?-13:d[3],c:K.g,b:1}));
 (o.secNames||[]).forEach(s=>{const p=pr(s[0]);P.px(P.X(p[0])+(s[2]||10),P.Y(p[1])+(s[3]||-9),s[1],{c:K.g,b:1})});
 return P}
/* rysunek planimetryczny z danych: pts {A:[x,y],...}; o.segs [[A,B,{c,dash,w}]], o.circ [[cx,cy,r,{c,dash}]], o.fill [[A,B,C..]], o.angs [[V,A,B,"α"]], o.rang [[V,A,B]], o.ticks [[A,B,n]], o.lo {A:[dx,dy]}, o.hide{A:1} */
function gf(pts,o){o=o||{};const names=Object.keys(pts),all=names.map(n=>pts[n]);
 (o.circ||[]).forEach(c=>{all.push([c[0]-c[2],c[1]-c[2]],[c[0]+c[2],c[1]+c[2]])});
 const P=D.geo(all,{w:o.w||340,h:o.h||270,pad:o.pad||28});
 (o.fill||[]).forEach(f=>P.poly(f.map(n=>pts[n]),{fill:"rgba(110,168,255,.16)",c:"rgba(0,0,0,0)",w:0}));
 (o.fill2||[]).forEach(f=>P.poly(f.map(n=>pts[n]),{fill:"rgba(251,191,36,.26)",c:"rgba(0,0,0,0)",w:0}));
 (o.circ||[]).forEach(c=>P.circ(c[0],c[1],c[2],Object.assign({w:1.9},c[3]||{})));
 (o.segs||[]).forEach(s=>P.seg(...pts[s[0]],...pts[s[1]],Object.assign({c:K.f,w:2},s[2]||{})));
 (o.rang||[]).forEach(r=>P.rang(...pts[r[0]],...pts[r[1]],...pts[r[2]]));
 (o.angs||[]).forEach(a=>P.ang(...pts[a[0]],...pts[a[1]],...pts[a[2]],a[3],Object.assign({r:19},a[4]||{})));
 (o.ticks||[]).forEach(t=>{const a=[P.X(pts[t[0]][0]),P.Y(pts[t[0]][1])],b=[P.X(pts[t[1]][0]),P.Y(pts[t[1]][1])],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l,n=t[2]||1;
  for(let i=0;i<n;i++){const o2=(i-(n-1)/2)*5,cx=mx+ux*o2,cy=my+uy*o2;P.raw(`<line x1="${r2(cx-uy*5)}" y1="${r2(cy+ux*5)}" x2="${r2(cx+uy*5)}" y2="${r2(cy-ux*5)}" stroke="${K.ok}" stroke-width="2"/>`)}});
 const ce=[all.reduce((s,p)=>s+p[0],0)/all.length,all.reduce((s,p)=>s+p[1],0)/all.length];
 names.forEach(n=>{if(o.hide&&o.hide[n])return;const p=pts[n];if(!(o.nodot&&o.nodot[n]))P.pt(p[0],p[1],"",{r:3,c:K.f});
  let d=o.lo&&o.lo[n];if(!d){const dx=(p[0]-ce[0])*P.sx,dy=-(p[1]-ce[1])*P.sy,l=Math.hypot(dx,dy)||1;d=[dx/l*14,dy/l*14+5]}
  P.px(P.X(p[0])+d[0],P.Y(p[1])+d[1],n.replace(/1$/,"₁").replace(/2$/,"₂").replace(/'/g,"′"),{c:K.ink,b:1})});
 (o.txt||[]).forEach(t=>P.px(P.X(t[0])+(t[3]||0),P.Y(t[1])+(t[4]||0),t[2],{c:t[5]||K.g,b:1}));
 return P}
/* pomocnicze geometrii planarnej */
const V2={add:(a,b)=>[a[0]+b[0],a[1]+b[1]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1]],mul:(a,t)=>[a[0]*t,a[1]*t],len:a=>Math.hypot(a[0],a[1]),mid:(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],lerp:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]};
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const ang=(v,a,b)=>{const u=V2.sub(a,v),w=V2.sub(b,v);return Math.acos(Math.max(-1,Math.min(1,V2.dot(u,w)/(V2.len(u)*V2.len(w)))))*180/Math.PI};
const area2=p=>{let s=0;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];s+=p[i][0]*q[1]-q[0]*p[i][1]}return Math.abs(s)/2};
const foot=(p,a,b)=>{const d=V2.sub(b,a),t=V2.dot(V2.sub(p,a),d)/V2.dot(d,d);return V2.add(a,V2.mul(d,t))};
const inter=(a,b,c,d)=>{const r=V2.sub(b,a),s=V2.sub(d,c),den=r[0]*s[1]-r[1]*s[0],t=((c[0]-a[0])*s[1]-(c[1]-a[1])*s[0])/den;return V2.add(a,V2.mul(r,t))};
const circum=(a,b,c)=>{const d=2*(a[0]*(b[1]-c[1])+b[0]*(c[1]-a[1])+c[0]*(a[1]-b[1])),ux=((a[0]**2+a[1]**2)*(b[1]-c[1])+(b[0]**2+b[1]**2)*(c[1]-a[1])+(c[0]**2+c[1]**2)*(a[1]-b[1]))/d,uy=((a[0]**2+a[1]**2)*(c[0]-b[0])+(b[0]**2+b[1]**2)*(a[0]-c[0])+(c[0]**2+c[1]**2)*(b[0]-a[0]))/d;return[ux,uy]};
const incenter=(a,b,c)=>{const la=dist(b,c),lb=dist(a,c),lc=dist(a,b),s=la+lb+lc;return[(la*a[0]+lb*b[0]+lc*c[0])/s,(la*a[1]+lb*b[1]+lc*c[1])/s]};
const polar=(c,r,deg)=>[c[0]+r*Math.cos(deg*Math.PI/180),c[1]+r*Math.sin(deg*Math.PI/180)];
const near=(a,b,e)=>Math.abs(a-b)<(e||1e-6);
/* okręgi i bryły obrotowe (rzut ortogonalny z góry pod kątem φ) */
const PH=24*Math.PI/180,SN=Math.sin(PH),CS=Math.cos(PH);
const orth=(x,y,z)=>[x,z*CS+y*SN];
return {K,LT,GT,sgn,ax,ivl,rf,r2,reg,regC,gp,cnt,sq,fR,fV,sub3,cr,dt,nm,dist3,area3,section,poly3,gf,V2,dist,ang,area2,foot,inter,circum,incenter,polar,near,orth,SN,CS}
})();
