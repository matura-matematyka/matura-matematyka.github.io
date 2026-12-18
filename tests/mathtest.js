/* Test składu wzorów. Uruchomienie (Node + playwright-core + zainstalowana przeglądarka Chrome/Edge):
     node tests/mathtest.js            (całość)
     node tests/mathtest.js gen        (tylko generatory)
     node tests/mathtest.js click      (klik-test wszystkich zakładek, 28 wersji sprawdzianu, Powtórki, Klucz)
   Wymaga: npm i playwright-core. Zmienna CHANNEL (domyślnie msedge) wybiera przeglądarkę. */
const {chromium}=require("playwright-core");const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=path.resolve(__dirname,"..");const MODE=process.argv[2]||"all";
const MIME={".html":"text/html;charset=utf-8",".js":"text/javascript;charset=utf-8",".css":"text/css",".woff2":"font/woff2",".md":"text/plain"};
const srv=http.createServer((q,r)=>{let f=path.join(ROOT,decodeURIComponent(q.url.split("?")[0]));if(f.endsWith(path.sep))f+="index.html";fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{"Content-Type":MIME[path.extname(f)]||"application/octet-stream"});r.end(d)})});
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[\s\u200b\u00a0]/g,"").replace(/[()\[\]{}⟨⟩|\/√^_]/g,"").replace(/[−–-]/g,"-").replace(/[,;:]/g,"").replace(/[⋅]/g,"·").replace(/∣/g,"").replace(/⩽/g,"≤").replace(/⩾/g,"≥").replace(/°/g,"∘").replace(/[\u0338\uE000-\uF8FF]/g,"").replace(/≠/g,"=").replace(/⊥/g,"⟂").replace(/⌒/g,"⌢").replace(/[˛ˊ´ˇ˙¨˜ˆ]/g,"").replace(/ℝ/g,"R").replace(/ℕ/g,"N").replace(/ℤ/g,"Z").replace(/ℚ/g,"Q").replace(/ℂ/g,"C").replace(/\*/g,"·").replace(/…|\.\./g,"…").replace(/[∖\\]/g,"∖").replace(/[⃗̄]/g,"").replace(/″/g,"′′");
(async()=>{
 await new Promise(r=>srv.listen(0,r));const port=srv.address().port;const URL="http://localhost:"+port+"/index.html";
 const b=await chromium.launch({channel:process.env.CHANNEL||"msedge"});
 const p=await b.newPage({viewport:{width:1200,height:900}});
 const errs=[];p.on("pageerror",e=>errs.push("pageerror: "+e.message));p.on("console",m=>{if(m.type()==="error")errs.push("console: "+m.text())});
 await p.goto(URL);await p.waitForTimeout(600);
 let fail=0;const report=[];
 if(MODE==="all"||MODE==="gen"){
  const res=await p.evaluate(({norm})=>{
   const N=new Function("s","return ("+norm+")(s)");
   const issues=[];let exprs=0,items=0,svgs=0;
   const sigOf=s=>{const t=MF.sigSrc(s);return t};
   MF.pause();const holder=document.createElement("div");document.body.appendChild(holder);
   const check=(tag,html)=>{
    holder.innerHTML=html;MF.walk(holder,{n:1e9});holder.querySelectorAll(".mf:not(.mfr):not(.mfx)").forEach(MF.renderSpan);
    const spans=holder.querySelectorAll(".mf");exprs+=spans.length;
    for(const sp of spans){
     const src=sp.getAttribute("aria-label");
     if(sp.classList.contains("mfx")){issues.push([tag,"KaTeX nie wyrenderował",src]);continue}
     const kh=sp.querySelector(".katex-html");if(!kh||!kh.textContent.trim()){issues.push([tag,"pusty wzór",src]);continue}
     const rendered=N(kh.textContent),exp=N(MF.sigSrc(src));
     const srt=x=>[...x].sort().join("");
     if(rendered!==exp&&srt(rendered)!==srt(exp))issues.push([tag,"różnica treści",src+" → "+kh.textContent]);
     if(/NaN|undefined/.test(src))issues.push([tag,"NaN/undefined",src])}
    // tekst poza wzorami (osobno każdy blok)
    for(const ch of holder.children){
     const clone=ch.cloneNode(true);clone.querySelectorAll(".mf").forEach(e=>e.replaceWith(document.createTextNode("\u0001")));clone.querySelectorAll("svg").forEach(e=>e.remove());
     const rest=clone.textContent;
     if(/NaN|undefined/.test(rest))issues.push([tag,"NaN/undefined w tekście",rest.slice(0,80)]);
     for(const x of rest.matchAll(/.{0,14}(?:^|[^A-Za-z\u00C0-\u017F])(?:\d[\d,]*|[A-Za-z]|\)|ₙ)\/(?:\d|\(|√|[A-Za-z](?![A-Za-z\u00C0-\u017F])).{0,14}/g)){if(!/km\/h|m\/s|\/min/.test(x[0]))issues.push([tag,"ukośnik poza wzorem",x[0]])}
     let dep=0,bad=false;for(let i=0;i<rest.length;i++){const ch=rest[i];
      if(/[(\[⟨]/.test(ch))dep++;else if(/[)\]⟩]/.test(ch)){if(dep===0){if(i>0&&/[a-z0-9]/.test(rest[i-1])&&(i<2||/[\s;:.,\u0001]/.test(rest[i-2])))continue;bad=true;break}dep--}}
     const r2=rest;if((bad||dep!==0)&&!/…/.test(r2))issues.push([tag,"niedomknięte nawiasy",r2.slice(0,100)])}
    if(!holder.querySelector(".katex-html")&&spans.length)issues.push([tag,"brak .katex-html",""]);
    svgs+=holder.querySelectorAll("svg").length;
    holder.querySelectorAll("svg").forEach(s=>{s.__mf=1;try{MF.fixAllSvgOne?0:0}catch(e){}});
    holder.querySelectorAll("svg text").forEach(t=>{if(/NaN|undefined/.test(t.textContent))issues.push([tag,"NaN w SVG",t.textContent])});
   };
   for(const [kind,T] of [["CT",CT],["OT",OT]])for(const L of ["p","r"])T[L].forEach((t,ti)=>{for(let s=1;s<=12;s++){
     let it;try{seedR(s*1013+ti*7+1);it=t.f()}catch(e){issues.push([kind+L+ti,"wyjątek generatora",e.message]);continue}
     items++;
     const parts=[];const add=x=>{if(typeof x==="string")parts.push("<div>"+x+"</div>");else if(Array.isArray(x))x.forEach(add);else if(x&&typeof x==="object")Object.values(x).forEach(add)};add(it);
     check(kind+L+"#"+ti+"s"+s,parts.join(""))}});
   holder.remove();
   return {issues,exprs,items,svgs,stats:MF.stats}},{norm:norm.toString()});
  console.log("GENERATORY: pozycji",res.items,"wyrażeń",res.exprs,"rysunków",res.svgs,"problemów",res.issues.length);
  const byType={};res.issues.forEach(i=>{(byType[i[1]]=byType[i[1]]||[]).push(i)});
  for(const k in byType){console.log("  ",k,byType[k].length);byType[k].slice(0,+process.env.SHOW||6).forEach(i=>console.log("      ",i[0],"|",i[2]))}
  report.push(["generatory",res.issues.length]);fail+=res.issues.length;
 }
 if(MODE==="all"||MODE==="click"){
  const before=errs.length;
  const info=await p.evaluate(async()=>{
   const out={tabs:0,versions:0,pw:0,errors:[]};
   const wait=ms=>new Promise(r=>setTimeout(r,ms));
   for(const L of ["p","r"]){setGlobalLevel(L,true);
    for(const t of tabs.map(t=>t[0])){show(t);await wait(60);out.tabs++;
     if(t==="powt"){for(const s of PW){pwShow(s.id);await wait(30);out.pw++}}
     if(t==="wzory"){try{setWz(2);await wait(40);setWz(1)}catch(e){}}
     if(t==="spr"){setS(L);for(let v=1;v<=NV;v++){const sel=document.getElementById("sv");sel.value=String(v);spStart();await wait(25);
       document.querySelectorAll("#sprbody button").forEach(b=>{if(/Pokaż|rozwi/i.test(b.textContent)){}});out.versions++}}
     const more=[...document.querySelectorAll("button")].filter(b=>/Pokaż więcej/.test(b.textContent)&&b.offsetParent);more.forEach(b=>b.click());await wait(40)}}
   MF.flushAll();
   out.bad=[...document.querySelectorAll(".mf.mfx")].map(e=>e.getAttribute("aria-label")).slice(0,20);
   out.mf=document.querySelectorAll(".mf").length;out.rendered=document.querySelectorAll(".mf.mfr").length;
   return out});
  console.log("KLIK-TEST: zakładek",info.tabs,"wersji sprawdzianu",info.versions,"podrozdziałów Powtórek",info.pw,"wzorów w DOM",info.mf,"zrenderowanych",info.rendered,"nieudanych",info.bad.length,info.bad);
  const ne=errs.length-before;console.log("  błędy JS w klik-teście:",ne);if(ne)console.log(errs.slice(before));fail+=ne+info.bad.length;report.push(["klik",ne+info.bad.length]);
 }
 console.log(fail?"WYNIK: BŁĘDY "+fail:"WYNIK: OK");
 await b.close();srv.close();process.exit(fail?1:0)})();
