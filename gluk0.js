/* gluk0.js: wspólne narzędzia dla zestawów zamykających luki (złożenia funkcji, monotoniczność z definicji, prosta i parabola, układy równań):
   wielomiany (współczynniki rosnąco), zapis wyrażeń bez zbędnych "− 0" i "·−", wykresy z automatycznym zakresem osi, etykiety krzywych. */
window.GL=(()=>{
const G=G5,K=G.K,LT=G.LT,GT=G.GT;
TOP.cmp="Złożenia funkcji";TOP.mof="Monotoniczność funkcji z definicji";TOP.moc="Monotoniczność ciągu";TOP.par="Prosta i parabola: punkty wspólne";TOP.ukl="Układy równań: prosta, okrąg, parabola";
/* wielomiany: tablica współczynników rosnąco, np. [c,b,a] = a x² + b x + c */
const trim=p=>{p=p.slice();while(p.length>1&&p[p.length-1]===0)p.pop();return p};
const PL={
 add:(p,q)=>trim(Array.from({length:Math.max(p.length,q.length)},(_,i)=>(p[i]||0)+(q[i]||0))),
 sc:(p,t)=>trim(p.map(c=>c*t)),
 mul:(p,q)=>{const r=Array(p.length+q.length-1).fill(0);p.forEach((a,i)=>q.forEach((b,j)=>{r[i+j]+=a*b}));return trim(r)},
 ev:(p,x)=>p.reduceRight((s,c)=>s*x+c,0),
 comp:(p,q)=>{let r=[0];for(let i=p.length-1;i>=0;i--)r=PL.add(PL.mul(r,q),[p[i]]);return r},
 str:(p,v)=>{v=v||"x";p=trim(p);const d=p.slice().reverse(),vs=d.map((_,i)=>{const e=p.length-1-i;return e===0?"":e===1?v:v+sup(e)});return poly(d,vs)},
 fn:p=>x=>PL.ev(p,x)
};
/* a·(u) + b zapisane czytelnie: sl(2,−3,"x + 1") = "2(x + 1) − 3" */
const sl=(a,b,u)=>{const t=a===1?`(${u})`:a===-1?`−(${u})`:`${N(a)}(${u})`;return t+(b===0?"":sg(b))};
/* wielomian p(x) z podstawionym wyrażeniem u: spoly([2,-3,1],"2x + 1") = "(2x + 1)² − 3(2x + 1) + 2" */
const spoly=(p,u)=>{let s="";for(let e=p.length-1;e>=0;e--){const c=p[e];if(c===0)continue;const body=e===0?"":(e===1?`(${u})`:`(${u})${sup(e)}`);const ac=Math.abs(c),cs=(ac===1&&e>0)?"":N(ac),t=cs+body;
 if(s==="")s=(c<0?"−":"")+t;else s+=(c<0?" − ":" + ")+t}return s||"0"};
/* (x − p) bez zbędnego zera */
const xm=(p,v)=>{v=v||"x";return p===0?v:p>0?`${v} − ${p}`:`${v} + ${-p}`};
const bw=s=>/[ +−]/.test(s.replace(/^−/,""))?`(${s})`:s;
/* liczba całkowita doskonale kwadratowa? */
const isSq=n=>n>=0&&Number.isInteger(Math.sqrt(n));
/* wykres z automatycznym zakresem osi y: fns=[[f,kolor,grubość,kreskowana]] */
function gpa(x0,x1,fns,extra,alt,o){let lo=Infinity,hi=-Infinity;o=o||{};
 fns.forEach(f=>{for(let i=0;i<=240;i++){const v=f[0](x0+(x1-x0)*i/240);if(isFinite(v)&&Math.abs(v)<1e4){lo=Math.min(lo,v);hi=Math.max(hi,v)}}});
 if(o.ylo!==undefined)lo=o.ylo;if(o.yhi!==undefined)hi=o.yhi;
 lo=Math.max(lo,o.ymin===undefined?-40:o.ymin);hi=Math.min(hi,o.ymax===undefined?40:o.ymax);lo=Math.min(lo,0);hi=Math.max(hi,0);lo=Math.floor(lo-0.6);hi=Math.ceil(hi+0.6);
 const rg=hi-lo,st=o.st||(rg>60?10:rg>30?5:rg>13?2:1);lo=Math.floor(lo/st)*st;hi=Math.ceil(hi/st)*st;
 return G.gp(x0,x1,lo,hi,fns,extra,alt,Object.assign({ty:st,ly:st,tx:1,lx:x1-x0>13?2:1},o))}
/* podpis krzywej w widocznym miejscu */
function lbl(P,f,t,c,fromLeft,dx){const o=P.o,a=o.x0+0.5,b=o.x1-0.5;
 for(let i=0;i<=40;i++){const x=fromLeft?a+(b-a)*i/40:b-(b-a)*i/40,y=f(x);if(isFinite(y)&&y>o.y0+(o.y1-o.y0)*0.08&&y<o.y1-(o.y1-o.y0)*0.08){P.txt(x,y,t,{c:c,dx:dx||(fromLeft?8:-4),dy:-8,a:fromLeft?"start":"end",b:1});return P}}
 return P}
/* punkty rozwiązań (kółka) na osi lub krzywej */
const dots=(P,pts,c)=>pts.forEach(p=>P.pt(p[0],p[1],"",{c:c||K.g}));
/* liczba pierwiastków ciągłej funkcji w przedziale */
const roots=(h,lo,hi)=>G.cnt(h,lo,hi);
/* ułamek zwykły z licznika i mianownika, bez "a/b = a/b" */
const fq=(n,d)=>fr(n,d);
/* pierwiastek kwadratowy z liczby całkowitej: tekst √n po uproszczeniu k√m */
const rt=n=>{const [k,m]=G.sq(n);return m===1?String(k):(k===1?"":String(k))+"√"+m};
/* tabelka HTML */
const tbl=(head,rows)=>`<table><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
/* wykres punktowy funkcji dyskretnej (przyporządkowanie liczb całkowitych) */
function dpl(map,xs,x0,x1,y0,y1,alt,c){const P=D.plot({x0,x1,y0,y1,tx:1,ty:1,lx:1,ly:1,w:230,h:200});P.grid().axes();xs.forEach(x=>P.pt(x,map[x],"",{c:c||K.f,r:4.2}));return P.out(alt)}
return {PL,spoly,sl,xm,bw,isSq,gpa,lbl,dots,roots,fq,rt,tbl,dpl,G,K,LT,GT}
})();
