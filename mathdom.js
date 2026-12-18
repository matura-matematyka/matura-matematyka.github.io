/* mathdom.js: warstwa DOM dla składu wzorów. Obserwuje dokument i zamienia zapis liniowy w tekstach na wzory KaTeX (lokalnie, bez CDN),
   leniwie (tylko widoczne), bez migotania (zamiana w mikrozadaniu przed malowaniem). Etykiety rysunków SVG: indeksy, kursywa, minus, ułamki. */
(function(){
"use strict";
const MF=window.MF;if(!MF)return;
const SKIP_TAGS=new Set(["SCRIPT","STYLE","TEXTAREA","INPUT","SELECT","OPTION","NOSCRIPT","TITLE","svg","SVG","CODE_X"]);
const QUICK=/[\d=+−·×≤≥≠≈<>…^_|\/!%°′″√∞π²³¹⁰⁴-⁹ⁿˣᵗ₀-₉ₐ-ₜ½⅓⅔¼¾⅛∈∉∪∩∖⇔⇒⟺→↔∥⟂∼≅∘∠△⌒ℝℕℤℚℂΣΔα-ωΓΘΛΠΦΨΩ\u0304\u20d7]|(?:^|[\s(])[A-Za-z](?:$|[\s.,;:)!?])/;
const IO_MARGIN="700px";
let skipSec=false;let io=null;const pendingHidden=new Map();let stats={segs:0,rendered:0,skipped:0};
function hiddenSection(el){const s=el.closest&&el.closest("section");return s&&!s.classList.contains("on")?s:null}
function renderSpan(el){
 if(el.__r)return;const tex=el.dataset.tex;const h=MF.renderTex(tex,el.dataset.d==="1");el.__r=1;
 if(h){el.innerHTML=h;el.classList.add("mfr");stats.rendered++}else{el.classList.add("mfx");stats.skipped++}
 if(io)io.unobserve(el)}
function observe(el){
 if(!io)io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)renderSpan(e.target)},{rootMargin:IO_MARGIN});
 io.observe(el)}
function isStrict(el){return !!(el.closest&&el.closest(".f,[data-math=strict]"))}
function convertText(node,budget){
 const txt=node.nodeValue;if(!txt||!QUICK.test(txt))return 0;
 const par=node.parentNode;if(!par)return 0;
 const strict=isStrict(par);const segs=MF.scan(txt,{strict});if(!segs.length)return 0;
 const whole=segs.length===1&&!txt.slice(0,segs[0].s).trim()&&!/[^\s.,;:]/.test(txt.slice(segs[0].e));
 const frag=document.createDocumentFragment();let last=0;
 for(const g of segs){
  if(g.s>last)frag.appendChild(document.createTextNode(txt.slice(last,g.s)));
  const sp=document.createElement("span");sp.className="mf";sp.dataset.tex=g.tex;if((strict||whole)&&g.tex.indexOf("\\frac")>=0)sp.dataset.d="1";sp.setAttribute("role","math");sp.setAttribute("aria-label",g.src);sp.textContent=g.src;
  frag.appendChild(sp);last=g.e;stats.segs++;
  if(budget.n>0){budget.n--;renderSpan(sp)}else observe(sp)}
 if(last<txt.length)frag.appendChild(document.createTextNode(txt.slice(last)));
 par.replaceChild(frag,node);return segs.length}
function walk(root,budget){
 if(root.nodeType===1&&root.closest&&root.tagName!=="svg"&&root.closest("svg"))return;
 if(root.nodeType===3){convertText(root,budget);return}
 if(root.nodeType!==1)return;
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode(n){
  if(n.nodeType===1){if(SKIP_TAGS.has(n.tagName)||(skipSec&&n.tagName==="SECTION")||n.classList.contains("mf")||n.classList.contains("katex")||n.hasAttribute("data-nomath"))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_SKIP}
  return NodeFilter.FILTER_ACCEPT}});
 const list=[];let n;while((n=tw.nextNode()))list.push(n);
 for(const t of list)convertText(t,budget);
 // SVG
 if(root.querySelectorAll){const svgs=root.matches&&root.matches("svg")?[root]:[...root.querySelectorAll("svg")];for(const sv of svgs)queueSvg(sv)}}
/* ---------- zarządzanie ukrytymi sekcjami ---------- */
function handleAdded(node,budget){
 if(node.nodeType===1&&(node.classList.contains("mf")||node.closest(".mf,.katex")||(node.closest("svg")&&node.tagName!=="svg")))return;
 if(node.nodeType===3&&node.parentNode&&node.parentNode.closest&&node.parentNode.closest(".mf,.katex,svg,script,style,textarea"))return;
 const el=node.nodeType===1?node:node.parentNode;
 const hs=el&&hiddenSection(el);
 if(hs){let a=pendingHidden.get(hs);if(!a){a=new Set();pendingHidden.set(hs,a)}a.add(node);scheduleIdle();return}
 walk(node,budget)}
function flushSection(sec,budget){const a=pendingHidden.get(sec);if(!a)return;pendingHidden.delete(sec);for(const n of a){if(n.isConnected)walk(n,budget)}}
let idleT=0;
function scheduleIdle(){if(idleT)return;const f=()=>{idleT=0;const t0=performance.now();
  for(const [sec,set] of pendingHidden){for(const n of set){if(n.isConnected)walk(n,{n:0});set.delete(n);if(performance.now()-t0>10)break}if(!set.size)pendingHidden.delete(sec);if(performance.now()-t0>10)break}
  if(pendingHidden.size)scheduleIdle();mo.takeRecords()};
 idleT=(window.requestIdleCallback?requestIdleCallback(f,{timeout:1500}):setTimeout(f,60))}
let mo=null;
function onMut(recs){
 const budget={n:150};
 mo.disconnect();
 try{for(const r of recs){for(const n of r.addedNodes)handleAdded(n,budget)}}finally{observeAll()}
 }
function onAttr(recs){for(const r of recs){const t=r.target;if(t.tagName==="SECTION"&&t.classList.contains("on")&&pendingHidden.has(t)){mo.disconnect();try{flushSection(t,{n:150})}finally{observeAll()}}}
 if(svgQueue.size)flushSvg()}
let mo2=null;
function observeAll(){mo.observe(document.body,{childList:true,subtree:true})}
/* ---------- SVG ---------- */
const svgQueue=new Set();let svgIO=null;
function queueSvg(sv){if(sv.__mf)return;sv.__mf=1;
 if(!svgIO)svgIO=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){svgIO.unobserve(e.target);try{fixSvg(e.target)}catch(err){}}},{rootMargin:"500px"});
 svgIO.observe(sv)}
function flushSvg(){}
const NS="http://www.w3.org/2000/svg";
const SUBSUP=0.62;
function fixSvg(sv){
 const texts=sv.querySelectorAll("text");
 for(const t of texts){
  if(t.__mf)continue;t.__mf=1;
  const raw=t.textContent;if(!raw||t.children.length&&t.children[0].tagName!=="tspan")continue;
  if(/^[\d−-]+(?:[,.]\d+)?$/.test(raw)){if(raw.indexOf("-")>=0&&!/^\d/.test(raw)||/^-/.test(raw))t.textContent=raw.replace(/-/g,"−");continue}
  labelize(t,raw)}}
function pieces(src){
 // zwraca listę {s,it,dy,sz} albo null
 const r=MF.lex(src,{svg:true});if(!r.ok)return null;
 const out=[];let dy=0;const em=1;
 const add=(s,it,sz,d)=>out.push({s,it:!!it,sz:sz||1,d:d||0});
 const toks=r.toks;let prevVar=false;
 const fmt=str=>str.replace(/-/g,"−");
 for(let i=0;i<toks.length;i++){const t=toks[i];
  const sp=t.sp?" ":"";
  switch(t.t){
   case "NUM":add(sp+t.v);break;
   case "VAR":{ if(t.set||t.sym){add(sp+(t.set?{"\\mathbb{R}":"ℝ","\\mathbb{N}":"ℕ","\\mathbb{Z}":"ℤ","\\mathbb{Q}":"ℚ"}[t.v]||"ℝ":"∞"));break}
    const ch=GREEKBACK[t.v]||t.v;if(/^\\/.test(ch))return null;add(sp+ch,true);break}
   case "FN":add(sp+(t.name),false);break;
   case "UNIT":add(sp+t.v);break;
   case "OP":{const raw=t.raw;const g=raw==="-"?"−":raw==="*"?"·":raw;add(" "+g+" ");break}
   case "PUNCT":add(t.v+" ");break;
   case "BR":add(sp+t.v);break;
   case "BAR":add(sp+"|");break;
   case "DEG":add("°");break;
   case "PRIME":add(t.v===1?"′":"″");break;
   case "SQRT":add(sp+"√");break;
   case "TEXT":add(sp+t.v);break;
   case "DOTS":add("…");break;
   case "BANG":add("!");break;
   case "PCT":add("%");break;
   case "VULG":add(sp+"½⅓⅔¼¾"[ 0]&&({"1/2":"½","1/3":"⅓","2/3":"⅔","1/4":"¼","3/4":"¾"}[t.v.join("/")])||t.v.join("/"));break;
   case "SUB":case "SUP":{const sup=t.t==="SUP";const sub=subStr(t.v);if(sub==null)return null;
    out.push({s:sub.replace(/-/g,"−"),it:/[A-Za-z]/.test(sub)&&sub.length<=2,sz:SUBSUP,d:sup?-0.38:0.26,back:true});break}
   case "ANGLE":add(sp+(t.v==="\\angle"?"∠":t.v==="\\triangle"?"△":"∡"));break;
   case "SLASH":add("/");break;
   default:return null}}
 return out}
const GREEKBACK={"\\alpha":"α","\\beta":"β","\\gamma":"γ","\\delta":"δ","\\varepsilon":"ε","\\theta":"θ","\\lambda":"λ","\\mu":"μ","\\pi":"π","\\rho":"ρ","\\sigma":"σ","\\varphi":"φ","\\omega":"ω","\\Delta":"Δ","\\Omega":"Ω","\\Gamma":"Γ","\\Phi":"Φ"};
function subStr(v){if(/^[A-Za-z0-9+\-=(),α-ωΑ-Ω ]+$/.test(v))return v;return null}
function labelize(t,raw){
 // ułamek jako cała etykieta: licznik / mianownik
 const fm=raw.match(/^(−?)(\d*[π√]?\d*|[α-ωA-Za-z]|\d+√\d+|√\d+|\d*π)\/(\d+|[α-ωA-Za-z])$/);
 if(fm&&fm[2]&&/^[^\/]+$/.test(fm[2])){fracLabel(t,fm[1],fm[2],fm[3]);return}
 // wyłącznie tekst bez matematyki → zostaw (poza minusem)
 const strict=!/^(I|II|III|IV)$/.test(raw)&&/^[A-Za-zα-ωΑ-Ω][A-Za-z]?[′″']?[₀-₉ₐ-ₜ]*$|^[A-Z]{2,4}[′″']?[₀-₉]*$/.test(raw);
 let src=raw;
 const sc=MF.scan(src,{strict:strict||false,svg:true});
 if(!sc.length&&!/[A-Za-z]/.test(src))return;
 // spróbuj pocięcia na części; fragmenty poza segmentami zostają zwykłym tekstem
 const parts=[];let last=0;
 const addPlain=s=>{if(s)parts.push({s:s.replace(/(^|[\s(\[⟨,;=<>·+])-(?=\d)/g,"$1−"),it:false,sz:1,d:0})};
 for(const g of sc){addPlain(src.slice(last,g.s));const pc=pieces(g.src);if(!pc){addPlain(g.src)}else parts.push(...pc);last=g.e}
 addPlain(src.slice(last));
 // ułamek wewnątrz segmentu: zostaw poprawny tekst z ukośnikiem
 if(!parts.some(p=>p.it||p.d))return;
 build(t,parts)}
function build(t,parts){
 for(let i=1;i<parts.length;i++){if(/ $/.test(parts[i-1].s)&&/^ /.test(parts[i].s))parts[i].s=parts[i].s.replace(/^ +/,"")}
 while(t.firstChild)t.removeChild(t.firstChild);
 let pendingBack=0;
 for(const p of parts){
  const ts=document.createElementNS(NS,"tspan");
  if(p.it){ts.setAttribute("font-style","italic");ts.setAttribute("class","mfv")}
  if(p.sz!==1){ts.setAttribute("font-size",(p.sz*100)+"%")}
  let dy=0;if(p.d){dy=p.d;pendingBack=-p.d}else if(pendingBack){dy=pendingBack;pendingBack=0}
  if(dy)ts.setAttribute("dy",dy+"em");
  ts.setAttributeNS("http://www.w3.org/XML/1998/namespace","xml:space","preserve");
  ts.textContent=p.s;t.appendChild(ts)}
 if(pendingBack){const ts=document.createElementNS(NS,"tspan");ts.setAttribute("dy",pendingBack+"em");ts.textContent="\u200b";t.appendChild(ts)}
}
function fracLabel(t,sign,num,den){
 const g=document.createElementNS(NS,"g");g.setAttribute("class","mffrac");
 const fs=parseFloat(t.getAttribute("font-size"))||parseFloat(getComputedStyle(t).fontSize)||13;
 const x=parseFloat(t.getAttribute("x"))||0,y=parseFloat(t.getAttribute("y"))||0;
 const anchor=t.getAttribute("text-anchor")||"start";
 const mk=(s,dy)=>{const e=t.cloneNode(false);e.removeAttribute("x");e.removeAttribute("y");e.removeAttribute("text-anchor");e.setAttribute("text-anchor","middle");e.__mf=1;e.textContent=s;e.setAttribute("y",y+dy*fs);return e};
 const sm=Math.max(10,fs*0.9);
 const nE=mk(num.replace(/√/g,"√"),-0.52),dE=mk(den,0.62);
 nE.setAttribute("font-size",sm);dE.setAttribute("font-size",sm);
 g.appendChild(nE);g.appendChild(dE);
 const bar=document.createElementNS(NS,"line");
 const stroke=t.getAttribute("fill")||"currentColor";bar.setAttribute("stroke",stroke);bar.setAttribute("stroke-width","1.1");bar.setAttribute("y1",y-0.26*fs);bar.setAttribute("y2",y-0.26*fs);
 t.parentNode.insertBefore(g,t);g.appendChild(bar);
 // sign
 let signE=null;if(sign){signE=t.cloneNode(false);signE.removeAttribute("x");signE.setAttribute("text-anchor","end");signE.__mf=1;signE.textContent="−";signE.setAttribute("y",y);g.appendChild(signE)}
 const w=Math.max(nE.getComputedTextLength?nE.getComputedTextLength():0,dE.getComputedTextLength?dE.getComputedTextLength():0)+4;
 let cx=x;if(anchor==="start")cx=x+w/2;else if(anchor==="end")cx=x-w/2;
 nE.setAttribute("x",cx);dE.setAttribute("x",cx);bar.setAttribute("x1",cx-w/2);bar.setAttribute("x2",cx+w/2);
 if(signE)signE.setAttribute("x",cx-w/2-1);
 if(sign&&anchor==="middle"){const sh=3;nE.setAttribute("x",cx+sh);dE.setAttribute("x",cx+sh);bar.setAttribute("x1",cx-w/2+sh);bar.setAttribute("x2",cx+w/2+sh);signE.setAttribute("x",cx-w/2+sh-1)}
 t.parentNode.removeChild(t)}
/* ---------- start ---------- */
function start(){
 mo=new MutationObserver(onMut);
 mo2=new MutationObserver(onAttr);
 const budget={n:150};
 skipSec=true;walk(document.body,budget);skipSec=false;
 document.querySelectorAll("section").forEach(sec=>handleAdded(sec,budget));
 observeAll();
 mo2.observe(document.body,{attributes:true,attributeFilter:["class"],subtree:true});
 }
MF.pause=function(){mo&&mo.disconnect()};MF.start=start;MF.stats=stats;MF.renderSpan=renderSpan;MF.walk=walk;MF.flushAll=function(){mo&&mo.disconnect();try{for(const sec of [...pendingHidden.keys()])flushSection(sec,{n:0});document.querySelectorAll(".mf:not(.mfr):not(.mfx)").forEach(renderSpan)}finally{observeAll()}};
MF.fixSvg=fixSvg;MF.fixAllSvg=function(){document.querySelectorAll("svg").forEach(s=>{s.__mf=1;try{fixSvg(s)}catch(e){}})};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
