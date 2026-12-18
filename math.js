/* math.js: skład wzorów jak w arkuszu CKE. Centralny konwerter zapisu liniowego (Unicode) na LaTeX i renderowanie przez KaTeX (pliki lokalne, bez CDN).
   Zasada: gdy parser nie ma pewności, tekst zostaje bez zmian. Liczby, znaki i kolejność symboli nie są zmieniane (patrz MF.sig). */
(function(root){
"use strict";
const SUP={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁺":"+","⁻":"-","⁼":"=","⁽":"(","⁾":")","ⁿ":"n","ˣ":"x","ᵗ":"t","ʸ":"y","ᵃ":"a","ᵇ":"b","ᶜ":"c","ᵈ":"d","ᵉ":"e","ᶠ":"f","ᵍ":"g","ʰ":"h","ⁱ":"i","ʲ":"j","ᵏ":"k","ˡ":"l","ᵐ":"m","ᵒ":"o","ᵖ":"p","ʳ":"r","ˢ":"s","ᵘ":"u","ᵛ":"v","ʷ":"w","ᶻ":"z"};
const SUB={"₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","₊":"+","₋":"-","₌":"=","₍":"(","₎":")","ₐ":"a","ₑ":"e","ₕ":"h","ᵢ":"i","ⱼ":"j","ₖ":"k","ₗ":"l","ₘ":"m","ₙ":"n","ₒ":"o","ₚ":"p","ᵣ":"r","ₛ":"s","ₜ":"t","ᵤ":"u","ᵥ":"v","ₓ":"x"};
const GREEK={"α":"\\alpha","β":"\\beta","γ":"\\gamma","δ":"\\delta","ε":"\\varepsilon","ζ":"\\zeta","η":"\\eta","θ":"\\theta","λ":"\\lambda","μ":"\\mu","ν":"\\nu","ξ":"\\xi","π":"\\pi","ρ":"\\rho","σ":"\\sigma","τ":"\\tau","φ":"\\varphi","χ":"\\chi","ψ":"\\psi","ω":"\\omega","Γ":"\\Gamma","Δ":"\\Delta","Θ":"\\Theta","Λ":"\\Lambda","Π":"\\Pi","Φ":"\\Phi","Ψ":"\\Psi","Ω":"\\Omega"};
const OPS={"+":"+","−":"-","-":"-","=":"=","<":"<",">":">","≤":"\\leqslant","≥":"\\geqslant","≠":"\\neq","≈":"\\approx","·":"\\cdot","*":"\\cdot","×":"\\times","÷":"\\div","±":"\\pm","∓":"\\mp","∈":"\\in","∉":"\\notin","∪":"\\cup","∩":"\\cap","∖":"\\setminus","\\":"\\setminus","⇔":"\\Leftrightarrow","⟺":"\\Longleftrightarrow","⇒":"\\Rightarrow","→":"\\to","↔":"\\leftrightarrow","∘":"\\circ","∥":"\\parallel","⟂":"\\perp","∼":"\\sim","≅":"\\cong","⊂":"\\subset","⊆":"\\subseteq","⊃":"\\supset","∣":"\\mid"};
const SETS={"ℝ":"\\mathbb{R}","ℕ":"\\mathbb{N}","ℤ":"\\mathbb{Z}","ℚ":"\\mathbb{Q}","ℂ":"\\mathbb{C}"};
const VULG={"½":[1,2],"⅓":[1,3],"⅔":[2,3],"¼":[1,4],"¾":[3,4],"⅕":[1,5],"⅖":[2,5],"⅗":[3,5],"⅘":[4,5],"⅙":[1,6],"⅛":[1,8],"⅜":[3,8],"⅝":[5,8],"⅞":[7,8]};
const FUNCS={sin:"\\sin",cos:"\\cos",tg:"\\operatorname{tg}",ctg:"\\operatorname{ctg}",tan:"\\tan",cot:"\\cot",log:"\\log",ln:"\\ln",lim:"\\lim",max:"\\max",min:"\\min",arcsin:"\\arcsin",arccos:"\\arccos",arctg:"\\operatorname{arctg}",arcctg:"\\operatorname{arcctg}",NWD:"\\operatorname{NWD}",NWW:"\\operatorname{NWW}",sgn:"\\operatorname{sgn}",det:"\\det"};
const FNAMES=Object.keys(FUNCS).sort((a,b)=>b.length-a.length);
const UNITS=new Set(["rad","cm","mm","km","dm","kg","dag","mg","ml","dl","hl","ha","min","godz","sek"]);
const WEAKLET=new Set("abcdefghklmnpqrstuvxy".split(""));
const AMBIG=new Set(["a","i","o","u","w","z"]);
const NOUNS=/^(trójk|przekr|płaszczyzn|czworok|kąt|kąta|kąty|kąci|odcin|prost|okr|punkt|wierzcho|ostros|granias|kwadrat|prostok|romb|trapez|równoleg|przekątn|bok|boku|boki|stożk|walc|sfer|kul|promie|środk|cięciw|styczn|symetral|dwusieczn|podstaw|krawęd|ściany|ścian|wysokoś|czworośc|sześcian|wielok|wielokąt|łuk|łuku|cięciwa)/i;
const POLISH=/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/;
const SENT=/[.,;:!?…”"»’'„“«]/;

/* ---------- leksykon ---------- */
function T(t,v,x){const o={t,v};if(x)Object.assign(o,x);return o}
function lex(s,mode){mode=mode||{}; // mode: {sub:true} ASCII minus allowed
 const toks=[];let i=0;const n=s.length;let sp=false;let weak=false,strong=false,ok=true;
 const push=(tk)=>{const pv=toks[toks.length-1];if(sp){tk.sp=true;sp=false}
  else if(pv&&((pv.t==="NUM"&&(tk.t==="VAR"||tk.t==="FN"||tk.t==="SQRT"||tk.t==="SUM"||tk.t==="ANGLE"||(tk.t==="BR"&&tk.open)))||(pv.t==="VAR"&&pv.single&&tk.t==="BR"&&tk.open)))strong=true;
  toks.push(tk);return tk};
 while(i<n){
  const c=s[i];
  if(c===" "||c==="\u00a0"||c==="\t"||c==="\n"){sp=true;i++;continue}
  if(/\d/.test(c)){const m=s.slice(i).match(/^\d+(?:[,.]\d+)?/);let v=m[0];
   /* wypis „1,2,3” bez spacji: nie traktuj jako ułamka dziesiętnego, jeśli po cyfrze po przecinku znów jest przecinek+cyfra */
   push(T("NUM",v));i+=v.length;continue}
  if(/[a-ząćęłńóśźż]/.test(c)){const wm=s.slice(i).match(/^([a-ząćęłńóśźż]{4,})\/([a-ząćęłńóśźż]{4,})(?![a-ząćęłńóśźż])/);
   const pv=toks[toks.length-1];
   if(wm&&(pv?(pv.t==="OP"&&pv.raw==="="):mode.afterEq)){push(T("WFRAC",[wm[1],wm[2]]));strong=true;i+=wm[0].length;continue}}
  if(/[A-Za-z]/.test(c)){let j=i;while(j<n&&/[A-Za-z]/.test(s[j]))j++;let run=s.slice(i,j);const next=s[j];
   if(j<n&&POLISH.test(s[j])||i>0&&POLISH.test(s[i-1])){ok=false;break}
   let done=false;
   for(const f of FNAMES){if(run.startsWith(f)&&(run.length===f.length||run.length-f.length<=1)){
     const prevNum=toks.length&&toks[toks.length-1].t==="NUM";
     if((f==="min")&&prevNum&&run.length===3){push(T("UNIT","min"));strong=true;done=true;break}
     push(T("FN",FUNCS[f],{name:f}));strong=true;
     if(run.length>f.length){push(T("VAR",run[run.length-1]))}
     done=true;break}}
   if(done){i=j;continue}
   if(UNITS.has(run)){push(T("UNIT",run));strong=true;i=j;continue}
   if(run.length>1){
     if((run.length>5&&!(/^[A-Z]+$/.test(run)&&run.length<=8))||/^[A-Z][a-z]{2,}$/.test(run)||(STOP.has(run.toLowerCase())&&!(j<n&&(SUB[s[j]]!==undefined||SUP[s[j]]!==undefined)))){ok=false;break}
     if(/[a-z]/.test(run)&&![...run].every(ch=>!/[a-z]/.test(ch)||WEAKLET.has(ch))){ok=false;break}
     if(/^[a-z]+$/.test(run)&&![...run].every(ch=>WEAKLET.has(ch))){ok=false;break}
     weak=true;for(const ch of run)push(T("VAR",ch,{run:run.length}));
   }else push(T("VAR",run,{single:true}));
   i=j;continue}
  if(c==="ā"){push(T("VAR","\\bar{a}",{single:true}));strong=true;i++;continue}
  if(c==="Σ"){push(T("SUM","\\sum"));strong=true;i++;continue}
  if(GREEK[c]){push(T("VAR",GREEK[c],{greek:true,single:true}));i++;continue}
  if(SETS[c]){push(T("VAR",SETS[c],{set:true}));strong=true;i++;continue}
  if(VULG[c]){push(T("VULG",VULG[c]));strong=true;i++;continue}
  if(SUP[c]!==undefined){let v="";while(i<n&&SUP[s[i]]!==undefined){v+=SUP[s[i]];i++}push(T("SUP",v));strong=true;continue}
  if(SUB[c]!==undefined){let v="";while(i<n&&(SUB[s[i]]!==undefined||(s[i]===","&&SUB[s[i+1]]!==undefined&&v))){v+=s[i]===","?",":SUB[s[i]];i++}push(T("SUB",v));strong=true;continue}
  if(c==="^"||c==="_"){const op=s[i+1];if((op==="("||op==="{")&&!grab(s,i+1)){push(T("SUP","",{pseudo:true}));toks.pop();i+=2;toks.push(T("BR",op,{open:true,pseudo:true}));strong=true;continue}}
  if(c==="^"){i++;const r=grab(s,i);if(!r){ok=false;break}push(T("SUP",r.v,{raw:true}));i=r.i;strong=true;continue}
  if(c==="_"){i++;const r=grab(s,i,true);if(!r){ok=false;break}push(T("SUB",r.v,{raw:true}));i=r.i;strong=true;continue}
  if(c==="\u20d7"||c==="\u0304"){
   const vs=[];let k=toks.length-1;
   while(k>=0&&toks[k].t==="VAR"&&/^[A-Za-z]$/.test(toks[k].v)){
    if(vs.length&&!/^[A-Z]$/.test(toks[k].v))break;
    vs.unshift(toks[k]);const had=toks[k].sp;k--;
    if(c==="\u0304"||had||!/^[A-Z]$/.test(vs[0].v))break}
   if(!vs.length){ok=false;break}
   toks.splice(k+1,vs.length);const inner=vs.map(v=>v.v).join("");
   const tk=T("VAR",c==="\u20d7"?(vs.length>1?"\\overrightarrow{"+inner+"}":"\\vec{"+inner+"}"):"\\bar{"+inner+"}",{single:vs.length===1,run:vs.length});if(vs[0].sp)tk.sp=true;toks.push(tk);strong=true;i++;continue}
  if(OPS[c]!==undefined){push(T("OP",OPS[c],{raw:c}));if(c!=="-"&&c!=="+"&&c!=="*")strong=true;i++;continue}
  if(c==="/"){push(T("SLASH","/"));strong=true;i++;continue}
  if(c==="–"){push(T("DASH","\\text{--}"));i++;continue}
  if("([{⟨".includes(c)){push(T("BR",c,{open:true}));i++;continue}
  if(")]}⟩".includes(c)){push(T("BR",c,{open:false}));i++;continue}
  if(c==="|"){push(T("BAR","|"));strong=true;i++;continue}
  if(c===","||c===";"||c===":"){push(T("PUNCT",c));i++;continue}
  if(c==="!"){push(T("BANG","!"));strong=true;i++;continue}
  if(c==="?"&&mode.svg){push(T("TEXT","?"));i++;continue}
  if(c==="°"){push(T("DEG","°"));strong=true;i++;continue}
  if(c==="′"||c==="″"){push(T("PRIME",c==="′"?1:2));strong=true;i++;continue}
  if(c==="%"){push(T("PCT","%"));i++;continue}
  if(c==="…"){push(T("DOTS","\\ldots"));i++;continue}
  if(c==="."&&s[i+1]==="."){let j=i;while(s[j]===".")j++;push(T("DOTS","\\ldots"));i=j;continue}
  if(c==="√"){push(T("SQRT","√"));strong=true;i++;continue}
  if(c==="∞"){push(T("VAR","\\infty",{sym:true}));strong=true;i++;continue}
  if(c==="∠"){push(T("ANGLE","\\angle"));strong=true;i++;continue}
  if(c==="∡"){push(T("ANGLE","\\measuredangle"));strong=true;i++;continue}
  if(c==="△"){push(T("ANGLE","\\triangle"));strong=true;i++;continue}
  if(c==="⌒"){push(T("ARC","⌒"));strong=true;i++;continue}
  ok=false;break}
 for(let k=0;k+2<toks.length;k++){if(toks[k].t==="SUP"&&toks[k+1].t==="SLASH"&&toks[k+2].t==="SUP"&&!toks[k+1].sp&&!toks[k+2].sp){toks[k]=T("SUP",toks[k].v+"/"+toks[k+2].v,{sp:toks[k].sp});toks.splice(k+1,2)}}
 return {toks,ok,strong,weak}}
/* argument po ^ lub _ : (…), {…}, liczba, litera(y) */
function grab(s,i,sub){
 if(i>=s.length)return null;
 if(s[i]==="|"){const j=s.indexOf("|",i+1);if(j<0)return null;return {v:s.slice(i,j+1),i:j+1}}
 if(s[i]==="("||s[i]==="{"){const o=s[i],cl=o==="("?")":"}";let d=0,j=i;for(;j<s.length;j++){if(s[j]===o)d++;else if(s[j]===cl){d--;if(d===0)break}}if(d!==0)return null;return {v:s.slice(i+1,j),i:j+1}}
 let m=s.slice(i).match(sub?/^[A-Za-z0-9ąćęłńóśźż]+/:/^[−-]?(?:\d+(?:[,.]\d+)?|[A-Za-z]|[α-ω])[₀-₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ]*/);
 if(!m)return null;return {v:m[0],i:i+m[0].length}}

/* ---------- parser ---------- */
const OPEN_T={"(":"(","[":"[","{":"\\{","⟨":"\\langle"},CLOSE_T={")":")","]":"]","}":"\\}","⟩":"\\rangle"};
function fail(){throw FAIL}const FAIL={f:1};
function cat(arr){let r="";for(const p of arr){if(r&&/\\[A-Za-z]+$/.test(r)&&/^[A-Za-z]/.test(p))r+=" ";r+=p}return r}
function atom(tex,x){return Object.assign({tex,base:tex,sup:"",sub:"",tall:false},x||{})}
function comp(a){let s=a.base;if(a.sub)s+="_{"+a.sub+"}";if(a.sup)s+="^{"+a.sup+"}";return s}
function numTex(v){return v.replace(",","{,}")}
function subTex(src,raw){if(/^[a-ząćęłńóśźż]{3,}$/.test(src)&&!/^[abcdefghkmnpqrstxy]+$/.test(src))return "\\text{"+src+"}";const r=lex(src);if(!r.ok)fail();const P={T:r.toks,p:0};const e=parseExpr(P,{});if(P.p<P.T.length)fail();return e.tex}
function parseFactor(P){
 const t=P.T[P.p];if(!t)fail();let a;
 switch(t.t){
  case "NUM":a=atom(numTex(t.v),{isnum:true});P.p++;break;
  case "VAR":a=atom(t.v);P.p++;if(t.set)a.set=true;if(t.binom)a.tall=true;break;
  case "VULG":a=atom("\\frac{"+t.v[0]+"}{"+t.v[1]+"}",{tall:true});P.p++;break;
  case "UNIT":a=atom((P.T[P.p-1]&&P.T[P.p-1].t==="NUM"?"\\,":"")+"\\mathrm{"+t.v+"}");a.unit=true;P.p++;break;
  case "DEG":a=atom("{}");a.sup="\\circ";a.deg=true;P.p++;break;
  case "DOTS":a=atom("\\ldots");P.p++;break;
  case "DASH":a=atom(t.v);P.p++;break;
  case "WFRAC":a=mkFrac("\\text{"+t.v[0]+"}","\\text{"+t.v[1]+"}");P.p++;break;
  case "BAR":a=parseAbs(P);break;
  case "ANGLE":a=atom(t.v);P.p++;break;
  case "ARC":{P.p++;let s="";while(P.T[P.p]&&P.T[P.p].t==="VAR"&&/^[A-Z]$/.test(P.T[P.p].v)){s+=P.T[P.p].v;P.p++}if(!s)fail();a=atom("\\overset{\\frown}{"+s+"}");break}
  case "SUM":a=atom("\\sum");a.lim=true;P.p++;break;
  case "FN":a=atom(t.v);a.fn=t.name;a.lim=t.name==="lim";P.p++;break;
  case "BR":{if(!t.open)fail();a=parseGroup(P);break}
  case "SQRT":{P.p++;a=parseSqrt(P,null);break}
  case "SUP":{ // wskaźnik pierwiastka: ⁿ√a
   const nx=P.T[P.p+1];if(!nx||nx.t!=="SQRT")fail();const idx=subTex(t.v);P.p+=2;a=parseSqrt(P,idx);break}
  default:fail()}
 for(;;){const q=P.T[P.p];if(!q)break;
  if(q.t==="SUP"){if(a.sup||a.deg)break;a.sup=subTex(q.v);P.p++}
  else if(q.t==="SUB"){if(a.sub)break;a.sub=subTex(q.v);P.p++;
   if(a.lim&&/\.\./.test(q.v)&&a.base==="\\sum"){const parts=q.v.split("..");if(parts.length===2){a.sub=subTex(parts[0]);a.sup=subTex(parts[1])}}}
  else if(q.t==="PRIME"){a.base+="'".repeat(q.v);a.post=true;P.p++}
  else if(q.t==="BANG"){a.base=comp(a)+"!";a.sub="";a.sup="";a.post=true;P.p++}
  else if(q.t==="DEG"){if(a.sup)break;a.sup="\\circ";a.deg=true;P.p++;
   const nx=P.T[P.p];if(nx&&nx.t==="VAR"&&nx.v==="C"&&!nx.sp){a.after="\\mathrm{C}";P.p++}}
  else if(q.t==="PCT"){a.base=comp(a)+"\\%";a.sub="";a.sup="";a.post=true;P.p++}
  else break}
 a.tex=comp(a)+(a.after||"");
 if(a.lim&&(a.sub||a.sup))a.tex=a.base+"\\limits"+(a.sub?"_{"+a.sub+"}":"")+(a.sup?"^{"+a.sup+"}":"")+(a.after||"")
 return a}
function parseSqrt(P,idx){
 const t=P.T[P.p];if(!t)fail();let inner,a;
 if(t.t==="BR"&&t.open&&t.v==="("){const g=parseGroup(P,true);inner=g.inner;}
 else if(t.t==="NUM"){inner=numTex(t.v);P.p++}
 else if(t.t==="VAR"&&!t.set){let tk=atom(t.v);P.p++;for(;;){const q=P.T[P.p];if(q&&q.t==="SUP"&&!tk.sup){tk.sup=subTex(q.v);P.p++}else if(q&&q.t==="SUB"&&!tk.sub){tk.sub=subTex(q.v);P.p++}else break}inner=comp(tk)}
 else fail();
 a=atom("\\sqrt"+(idx?"["+idx+"]":"")+"{"+inner+"}",{tall:true,sqrt:true});return a}
function parseAbs(P){
 P.p++;const e=parseExpr(P,{bar:true});const c=P.T[P.p];if(!c||c.t!=="BAR")fail();P.p++;
 const a=atom("\\left|"+e.tex+"\\right|",{group:true,abs:true,tall:e.tall,innerTall:e.tall});
 for(;;){const q=P.T[P.p];if(q&&q.t==="SUP"&&!a.sup){a.sup=subTex(q.v);P.p++}else if(q&&q.t==="SUB"&&!a.sub){a.sub=subTex(q.v);P.p++}else break}
 a.tex=comp(a);return a}
function isCloser(t){return t&&t.t==="BR"&&!t.open}
function parseGroup(P,rawInner){
 const o=P.T[P.p];P.p++;
 const e=parseExpr(P,{g:true});const c=P.T[P.p];if(!isCloser(c))fail();P.p++;
 /* binom (n k) */
 const tall=e.tall;
 const L=OPEN_T[o.v],R=CLOSE_T[c.v];
 const tex=tall?"\\left"+L+" "+e.tex+" \\right"+R:cat([L,e.tex,R]);
 return atom(tex,{group:true,inner:e.tex,paren:o.v==="("&&c.v===")",tall:tall,innerTall:e.tall,items:e.n})}
function mkFrac(num,den){return atom("\\frac{"+num+"}{"+den+"}",{tall:true,frac:true})}
function unwrap(nodes){if(nodes.length===1&&nodes[0].group&&nodes[0].paren&&!nodes[0].sup&&!nodes[0].sub&&!nodes[0].post&&nodes[0].base===nodes[0].tex)return nodes[0].inner;return cat(nodes.map(x=>x.tex))}
function parseExpr(P,ctx){
 const items=[];let cur=[];let tall=false;let n=0;
 const flush=()=>{if(cur.length){for(const x of cur)if(x.tall)tall=true;items.push(cat(cur.map(x=>x.tex)));cur=[]}};
 for(;;){
  const t=P.T[P.p];if(!t||isCloser(t))break;
  if(t.t==="BAR"){
   if(ctx.bar&&cur.length)break;
   if(cur.length){flush();items.push("\\mid ");P.p++;continue}
   cur.push(parseAbs(P));continue}
  if(t.t==="OP"){
   flush();
   // „R \ {…}”: R -> ℝ
   items.push(t.v);P.p++;n++;continue}
  if(t.t==="PUNCT"){flush();{const nx=P.T[P.p+1];items.push(t.v===":"?"\\mathpunct{:}":ctx.g||!nx?t.v:t.v+(nx.sp?"\\ ":"\\,"))}P.p++;n++;continue}
  if(t.t==="SLASH"){
   if(!cur.length)fail();P.p++;
   const prevFrac=cur.length===1&&cur[0].frac&&!cur[0].sup;
   let sgn="";{const nx=P.T[P.p];if(nx&&nx.t==="OP"&&(nx.raw==="−"||nx.raw==="-"||nx.raw==="+")){sgn=nx.v==="+"?"+":"-";P.p++}}
   let den=parseFactor(P);if(sgn)den=atom(sgn+den.tex);
   if(den.fn&&!den.lim){const nx=P.T[P.p];if(nx&&(nx.t==="VAR"||nx.t==="NUM"||nx.t==="BR"&&nx.open)){const ar=parseFactor(P);den=atom(cat([den.tex,ar.tex]))}}
   if(P.T[P.p]&&P.T[P.p].t==="SLASH"){ // N/N/N/N
    const t1=P.T[P.p+1],t2=P.T[P.p+2],t3=P.T[P.p+3];
    if(cur.length===1&&cur[0].isnum&&den.isnum&&t1&&t1.t==="NUM"&&t2&&t2.t==="SLASH"&&t3&&t3.t==="NUM"){P.p+=4;
     cur=[mkFrac(mkFrac(cur[0].tex,den.tex).tex,mkFrac(numTex(t1.v),numTex(t3.v)).tex)];tall=true;continue}
    fail()}
   const num=prevFrac?cur[0].tex:unwrap(cur);
   const d=den.frac?den.tex:unwrap([den]);
   cur=[mkFrac(num,d)];tall=true;continue}
  {const f=parseFactor(P);if(f.lim&&!f.sup){flush();items.push(f.tex)}else cur.push(f)}
 }
 flush();
 return {tex:cat(items),tall,n:items.length}}
function parse(toks){const P={T:toks,p:0};const e=parseExpr(P,{});if(P.p<P.T.length)fail();return e}

/* ---------- segmentacja tekstu ---------- */
const STOP=new Set(["dla","lub","gdy","ale","tym","nam","nas","by","ku","kat","sam","eta","ama","ala","dak","kaq","kk","ma","na","ta","te","ten","tam","sam","pan","nad","dna","dar","set","rak","kat","tak","rama","dane","bada","kara","sta","ste","kran","ram","pas","pat","ksd"]);
const TRAIL=/[.,;:!?…”"»’'“]+$/;
const LEAD=/^[„"“«‘'’]+/;
const TRAILCH=".,;:?…”\"»’'“!";
function splitWord(w){
 let lead="",core=w,trail="";
 if(/^(…|\.\.\.)$/.test(w))return {lead,core:w,trail};
 const m=core.match(LEAD);if(m){lead=m[0];core=core.slice(m[0].length)}
 const cnt=(str,set)=>{let n=0;for(const c of str)if(set.includes(c))n++;return n};
 for(;;){
  const last=core[core.length-1];if(!last)break;
  if(last==="!"){const before=core.slice(0,-1);
   const keep=/(^|[^A-Za-zĄ-ż\d])[A-Za-z\d]{1,2}$/.test(before)&&before.length<=3||/\)$/.test(before)||/ₙ$/.test(before);
   if(keep)break;trail=last+trail;core=before;continue}
  if(TRAILCH.includes(last)){trail=last+trail;core=core.slice(0,-1);continue}
  if(")]}⟩".includes(last)&&core.length>1&&TRAILCH.includes(core[core.length-2])&&cnt(core,")]}⟩")>cnt(core,"([{⟨")){trail=last+trail;core=core.slice(0,-1);continue}
  break}
 return {lead,core,trail}}
function classify(w,idx,ctx){
 const sw=splitWord(w);const core=sw.core;const o={w,idx,lead:sw.lead,core,trail:sw.trail,kind:"WORD",toks:[]};
 if(!core)return o;
 if(!ctx.strict&&idx===0&&(/^[a-z]\)$|^\d+\)$/.test(core)))return o;
 if(/^(km|m|cm|mm|dm|kg|g|dag|l|ml|zł)\/(h|s|min|m|dm|cm|l|kg|dag|dl|godz)$/.test(core))return o;
 const r=lex(core,{afterEq:ctx.prevOp});
 if(!r.ok||!r.toks.length)return o;
 if(!ctx.strict&&r.weak&&!/[₀-₉ₐ-ₜ⁰-⁹_^]/.test(core)&&STOP.has(core.replace(/[^A-Za-z]/g,"").toLowerCase()))return o;
 o.toks=r.toks;o.strong=r.strong;o.weak=r.weak;
 const tk=r.toks;
 if(tk.length===1&&tk[0].t==="OP"&&tk[0].raw!=="-"&&tk[0].raw!=="*"){o.kind="OP";return o}
 if(tk.length===1&&tk[0].t==="DOTS"){o.kind="OP";return o}
 if(tk.every(x=>x.t==="NUM"||x.t==="PCT")||(tk.length===2&&tk[0].t==="OP"&&(tk[0].raw==="−"||tk[0].raw==="-"||tk[0].raw==="+")&&tk[1].t==="NUM")){o.kind="NUM";return o}
 if(tk.length===1&&tk[0].t==="VAR"&&tk[0].single&&!tk[0].sym&&!tk[0].set){o.kind="VAR";o.ch=core;return o}
 if(r.strong)o.kind="MATH";else if(r.weak)o.kind="LETTERS";
 else o.kind=tk.some(x=>x.t==="VAR"||x.t==="NUM")?"WEAKGROUP":"WORD";
 if(o.kind==="MATH"&&tk.every(x=>x.t==="OP"&&(x.raw==="-"||x.raw==="*")))o.kind="WORD";
 return o}
const CAP=new Set(["MATH","NUM","OP","VAR","LETTERS","POINT","WEAKGROUP"]);
function isOperand(k){return k!=="OP"}
function anchored(r){for(const w of r){if(w.kind==="MATH"||w.kind==="OP")return true}return false}
function trimBrackets(src,s){
 const O="([{⟨",C=")]}⟩";let a=0,b=src.length;
 for(let guard=0;guard<6;guard++){
  const st=[],un=[];
  for(let i=a;i<b;i++){const c=src[i];if(O.includes(c))st.push(i);else if(C.includes(c)){if(st.length)st.pop();else un.push(i)}}
  const bad=[...un,...st].sort((x,y)=>x-y);
  if(!bad.length)break;
  const i=bad[0];
  if(un.includes(i)){if(/^[\s)\]}⟩]*$/.test(src.slice(i,b)))b=i;else a=i+1}
  else if(i===a){a=i+1}
  else b=i;
  while(a<b&&/\s/.test(src[a]))a++;while(b>a&&/\s/.test(src[b-1]))b--;
  if(a>=b)return null}
 const out=src.slice(a,b);if(!out.trim())return null;
 return {s:s+a,src:out}}
function depthOf(w){let d=0;for(const t of w.toks)if(t.t==="BR")d+=t.open?1:-1;return d}
/* segmentuje tekst: lista {s,e,tex,src} – s,e to indeksy w text */
function scan(text,opts){
 opts=opts||{};const strict=!!opts.strict;const ctx={strict};
 const words=[];const re=/\S+/g;let m;while((m=re.exec(text))){ctx.prevOp=words.length&&words[words.length-1].kind==="OP"&&words[words.length-1].core==="=";const c=classify(m[0],words.length,ctx);c.s=m.index;c.e=m.index+m[0].length;words.push(c)}
 const N=words.length;if(!N)return[];
 const isOpw=i=>words[i]&&words[i].kind==="OP";
 for(let i=0;i<N;i++){const w=words[i];
  if(w.kind==="VAR"){
   const ch=w.core;const nb=isOpw(i-1)||isOpw(i+1);w.nbop=nb;
   if(!strict&&!nb){
    if(w.toks[0].greek){}
    else if(/^[A-Z]$/.test(ch)){const pv=words[i-1];w.kind=(pv&&(NOUNS.test(pv.core)||pv.kind==="POINT"))?"POINT":"WORD"}
    else if(AMBIG.has(ch))w.kind="WORD";
    else if(w.trail==="."&&!"xyknt".includes(ch))w.kind="WORD";
    else if(words[i-1]&&words[i-1].kind==="NUM"&&!words[i-1].trail)w.kind="WORD"; // „2 h”, „3 m”
   }}
  if(w.kind==="LETTERS"){const nb=isOpw(i-1)||isOpw(i+1);
   if(!(strict||nb))w.kind="WORD"}}
 /* punkty po rzeczowniku geometrycznym: „odcinek AB”, „punkty A, B, C” */
 for(let i=0;i<N-1;i++){const w=words[i];
  if(w.kind==="WORD"&&NOUNS.test(w.core)&&!w.toks.length){
   let j=i+1;
   while(j<N){const x=words[j];const letters=x.core.replace(/[^A-Za-z]/g,"");
    if(!x.toks.length||!/^[A-Z]{1,5}$/.test(x.core)||!(x.kind==="WORD"||x.kind==="POINT"||x.kind==="VAR"||x.kind==="LETTERS"))break;
    x.kind="POINT";
    const lw=words[j].trail;if(lw===","&&words[j+1]&&/^[A-Z]{1,5}$/.test(words[j+1].core)){j++;continue}
    if(words[j+1]&&(words[j+1].core==="i"||words[j+1].core==="oraz")&&words[j+2]&&/^[A-Z]{1,5}$/.test(words[j+2].core)&&!lw){j+=2;continue}
    break}}}
 /* serie */
 const runs=[];let i=0;
 while(i<N){
  if(!CAP.has(words[i].kind)){i++;continue}
  let j=i,depth=0,prev=null;const sel=[];
  while(j<N){const x=words[j];if(!CAP.has(x.kind))break;const inb=depth>0;
   if(prev){
    if(prev.trail&&!inb)break;
    if(!inb&&prev.kind!=="OP"&&x.kind!=="OP"){
     const lt=prev.toks[prev.toks.length-1];
     let q=prev.toks.length-1;while(q>=0&&(prev.toks[q].t==="SUB"||prev.toks[q].t==="SUP"))q--;
     const fnArg=q>=0&&prev.toks[q].t==="FN"&&!prev.trail;
     const unit=x.toks.length&&x.toks[0].t==="UNIT"&&prev.kind==="NUM";
     const sq=lt&&lt.t==="SQRT";
     const sumOp=sel.some(w=>w.toks.some(t=>t.t==="SUM"))&&!prev.trail;
     const isSl=w=>w.toks.length===1&&w.toks[0].t==="SLASH", isVar=w=>w.toks.some(k=>k.t==="VAR"||k.t==="FN"||k.t==="SUB"||k.t==="SUP");
     const slashOp=(isSl(x)&&isVar(prev))||(isSl(prev)&&isVar(x));
     if(!fnArg&&!unit&&!sq&&!sumOp&&!slashOp)break}}
   depth+=depthOf(x);sel.push(x);prev=x;j++}
  runs.push(sel);i=Math.max(j,i+1)}
 /* złączenie serii rozdzielonych przecinkiem: „x = 2, y = 3” */
 const merged=[];
 for(const r of runs){const last=merged[merged.length-1];
  if(last){const lw=last[last.length-1],fw=r[0];
   if(lw.trail===","&&words[lw.idx+1]===fw&&anchored(last)&&anchored(r)){last.push(...r);continue}}
  merged.push(r)}
 const out=[];
 const onfail=opts.onfail;
 const emit=(r)=>{
  const first=r[0],last=r[r.length-1];
  let s=first.s+first.lead.length,e=last.s+last.lead.length+last.core.length;
  const tb=trimBrackets(text.slice(s,e),s);if(!tb)return;
  const src=tb.src;if(!src.trim())return;
  let tex=null;try{tex=convert(src,strict)}catch(err){if(err!==FAIL)throw err}
  if(tex==null){if(onfail)onfail(src);return}
  out.push({s:tb.s,e:tb.s+src.length,tex,src})};
 for(const r0 of merged){
  const r=r0.slice();
  if(r.length===1&&r[0].kind==="OP"&&/^[≤≥≠≈∈∉∪∩⇔⇒⟺→↔∥⟂∼≅∘⊂⊆]$/.test(r[0].core)){emit(r);continue}
  const edge=w=>w.kind==="OP"&&/^[+−\-·×±∓*]$/.test(w.core);
  while(r.length&&edge(r[0]))r.shift();
  while(r.length&&edge(r[r.length-1]))r.pop();
  if(!r.length)continue;
  if(!anchored(r)){
   if(r.length===1){const w=r[0];if(w.kind==="VAR"||w.kind==="POINT"||strict&&(w.kind==="LETTERS"||w.kind==="WEAKGROUP"||w.kind==="NUM"&&false)||w.kind==="WEAKGROUP"&&w.toks.length===3&&w.toks[1].greek)emit(r)}
   else if(r.every(w=>w.kind==="VAR"||w.kind==="POINT"))for(const w of r)emit([w]);
   continue}
  emit(r)}
 return out}
function convert(src,strict){
 const mC=src.match(/^C\((\d+|[a-z]),(\d+|[a-z])\)$/);
 if(mC)return "\\binom{"+mC[1]+"}{"+mC[2]+"}";
 const binoms=[];let s2=src;
 s2=s2.replace(/(^|[^A-Za-z])C\((\d+|[a-z]),(\d+|[a-z])\)/g,(m,p,a,b)=>{binoms.push("\\binom{"+a+"}{"+b+"}");return p+"\uE000"+(binoms.length-1)+"\uE001"});
 s2=s2.replace(/\(([a-z]) ([a-z]|\d+)\)/g,(m,a,b)=>{binoms.push("\\binom{"+a+"}{"+b+"}");return "\uE000"+(binoms.length-1)+"\uE001"});
 const toks=lexSrc(s2,binoms);
 for(let k=0;k<toks.length-1;k++){if(toks[k].t==="VAR"&&toks[k].v==="R"&&toks[k+1].t==="OP"&&toks[k+1].raw==="\\")toks[k]=T("VAR","\\mathbb{R}",{set:true})}
 return parse(toks).tex}
function lexSrc(s,binoms){
 const parts=s.split(/\uE000(\d+)\uE001/);const toks=[];
 for(let i=0;i<parts.length;i++){
  if(i%2){toks.push(T("VAR",binoms[+parts[i]],{binom:true}));continue}
  if(!parts[i].trim())continue;
  const r=lex(parts[i]);if(!r.ok)fail();toks.push(...r.toks)}
 return toks}

/* ---------- podpis (kontrola identyczności treści) ---------- */
function sigSrc(s){return s.replace(/\bR(?=\s*\\)/g,"ℝ").replace(/C\((\w+),(\w+)\)/g,"$1$2").replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅛⅜⅝⅞]/g,c=>VULG[c].join("")).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣᵗʸᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐᵒᵖʳˢᵘᵛʷᶻ₀-₉₊₋ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ]/g,c=>SUP[c]!==undefined?SUP[c]:SUB[c]).replace(/[\s\u00a0\^_(){}\[\]⟨⟩\/√|]/g,"").replace(/[−-]/g,"-").replace(/\*/g,"·").replace(/\u20d7|\u0304/g,"").replace(/″/g,"′′").replace(/\\/g,"∖").replace(/[,;:]/g,"").replace(/\.\.|…/g,"…").replace(/[⟨⟩]/g,"")}
function sigTex(t){
 const M={"\\cdot":"·","\\leqslant":"≤","\\geqslant":"≥","\\neq":"≠","\\infty":"∞","\\pi":"π","\\to":"→","\\in":"∈","\\cup":"∪","\\cap":"∩","\\times":"×","\\pm":"±","\\mp":"∓","\\approx":"≈","\\Leftrightarrow":"⇔","\\Rightarrow":"⇒","\\parallel":"∥","\\perp":"⟂","\\angle":"∠","\\Delta":"Δ","\\alpha":"α","\\beta":"β","\\gamma":"γ","\\delta":"δ","\\rho":"ρ","\\sigma":"σ","\\varphi":"φ","\\setminus":"∖","\\ldots":"…","\\sum":"Σ","\\notin":"∉","\\Longleftrightarrow":"⟺","\\leftrightarrow":"↔","\\div":"÷","\\sim":"∼","\\cong":"≅","\\theta":"θ","\\lambda":"λ","\\mu":"μ","\\varepsilon":"ε","\\omega":"ω","\\Omega":"Ω","\\measuredangle":"∡","\\triangle":"△","\\mid":"|","\\circ":"∘","\\subset":"⊂","\\subseteq":"⊆","\\sin":"sin","\\cos":"cos","\\tan":"tan","\\log":"log","\\ln":"ln","\\lim":"lim","\\max":"max","\\min":"min","\\det":"det","\\arcsin":"arcsin","\\arccos":"arccos","\\frown":"⌒","\\mathbb{R}":"ℝ","\\mathbb{N}":"ℕ","\\mathbb{Z}":"ℤ","\\mathbb{Q}":"ℚ","\\mathbb{C}":"ℂ"};
 let x=t.replace(/\^\{\\circ\}/g,"°").replace(/\\text\{--\}/g,"–").replace(/\\mathbb\{[RNZQC]\}/g,m=>M[m]).replace(/\\binom\{([^{}]*)\}\{([^{}]*)\}/g,"$1$2");
 x=x.replace(/\\(left|right|limits|mathrm|operatorname|text|mathpunct|bar|vec|overrightarrow|overset|binom|frac|sqrt|langle|rangle|dfrac)(?![A-Za-z])|\\\{|\\\}|\\%|\\,|\\;|\\ /g,m=>m==="\\%"?"%":m==="\\{"?"":m==="\\}"?"":"");
 x=x.replace(/\\[A-Za-z]+/g,m=>M[m]!==undefined?M[m]:m);
 return x.replace(/[\s^_(){}\[\]|\/]/g,"").replace(/[−-]/g,"-").replace(/'/g,"′").replace(/[,;:]/g,"").replace(/\.\.|…/g,"…")}
function sigNorm(s){return s}

/* ---------- renderowanie ---------- */
function dfracTop(t){let d=0,o="";for(let i=0;i<t.length;i++){const c=t[i];
  if(c==="\\"){const m=t.slice(i).match(/^\\[A-Za-z]+|^\\./);if(m[0]==="\\frac"&&d===0){o+="\\dfrac";i+=m[0].length-1;continue}o+=m[0];i+=m[0].length-1;continue}
  if(c==="{")d++;else if(c==="}")d--;o+=c}return o}
const cache=new Map();
function renderTex(tex0,dfrac){
 if(!root.katex)return null;
 const tex=dfrac?dfracTop(tex0):tex0;
 const key=tex;let h=cache.get(key);if(h!==undefined)return h;
 try{h=root.katex.renderToString(tex,{throwOnError:true,output:"html",strict:"ignore",displayMode:false,trust:false,maxSize:20,maxExpand:200})}catch(e){h=null}
 cache.set(key,h);return h}

const MF={dfracTop,SUP,SUB,lex,scan,parse,convert,sigSrc,sigTex,sigNorm,renderTex,classify,cache,FAIL};
if(typeof module!=="undefined"&&module.exports)module.exports=MF;
root.MF=MF;
})(typeof window!=="undefined"?window:globalThis);
