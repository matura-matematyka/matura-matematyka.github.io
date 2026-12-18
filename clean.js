/* clean.js: końcowe czyszczenie zapisu w tekstach generowanych zadań (zbędne „− 0”, „·−5”, „+ −3”, „1x”, powtórzone ułamki „a/b = a/b”). Opakowuje wszystkie generatory CT i OT. */
(()=>{
const M="−";
function fx(s){if(typeof s!=="string")return s;
 let t=s;
 t=t.replace(/\(x [−+] 0\)(?=[²³])/g,"x").replace(/\(x [−+] 0\)\(/g,"x(").replace(/\)\(x [−+] 0\)/g,")x").replace(/\(x [−+] 0\)/g,"x");
  t=t.replace(/(?<![A-Za-z])([xy]) [−+] 0(?![\d]|[.,]\d)/g,"$1");
 t=t.replace(/\(y [−+] 0\)(?=[²³])/g,"y").replace(/\(y [−+] 0\)/g,"y");
 t=t.replace(/(\d|\))·−(\d[\d.,]*)/g,"$1·("+M+"$2)").replace(/(\d|\))·-(\d[\d.,]*)/g,"$1·("+M+"$2)");
 t=t.replace(/ \+ [−-](\d)/g," "+M+" $1").replace(/ [−-] [−-](\d)/g," + $1");
 t=t.replace(/ \+ \(−(\d)/g,m=>m);
 t=t.replace(/(^|[^\d.,\/\w])1([xy])(?![\w])/g,"$1$2").replace(/(\/)1([xy])(?![\w])/g,"$1$2");
 t=t.replace(/(\d+\/\d+) = \1(?![\d\/])/g,"$1");
 return t}
const fa=a=>Array.isArray(a)?a.map(x=>Array.isArray(x)?fa(x):fx(x)):fx(a);
function wrap(t){const f=t.f;t.f=function(){const it=f.apply(this,arguments);if(it&&typeof it==="object"){["q","a","s","w"].forEach(k=>{if(it[k]!==undefined)it[k]=fa(it[k])});if(Array.isArray(it.sc))it.sc=it.sc.map(r=>Array.isArray(r)?r.map(fx):r)}return it};return t}
["p","r"].forEach(L=>{(CT[L]||[]).forEach(wrap);(OT[L]||[]).forEach(wrap)});
})();
