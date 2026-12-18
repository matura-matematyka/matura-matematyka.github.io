/* clean.js: końcowe czyszczenie zapisu w tekstach generowanych zadań (zbędne „− 0”, „·−5”, „+ −3”, współczynniki 1 przy literach, „(x)(x − 3)”, myślnik zamiast minusa, „−1·2ⁿ”, powtórzone ułamki). Opakowuje wszystkie generatory CT i OT; znaczniki HTML/SVG nie są ruszane. */
(()=>{
function fxs(t){
 t=t.replace(/(^|[\s(⟨,;·=<>|\/])-(?=\d)/g,"$1−");
 t=t.replace(/\(x [−+] 0\)(?=[²³])/g,"x").replace(/\(x [−+] 0\)\(/g,"x(").replace(/\)\(x [−+] 0\)/g,")x").replace(/\(x [−+] 0\)/g,"x");
 t=t.replace(/(?<![A-Za-z])([xy]) [−+] 0(?![\d]|[.,]\d)/g,"$1");
 t=t.replace(/\(y [−+] 0\)(?=[²³])/g,"y").replace(/\(y [−+] 0\)/g,"y");
 t=t.replace(/\((x|n|y|k|m|t)\)\(/g,"$1(").replace(/\)\((x|n|y)\)(?![²³\w])/g,")$1");
 t=t.replace(/\)·1(?![\d.,·\w])/g,")");
 t=t.replace(/([\dA-Za-zₙ)])·−(\d[\d.,]*)/g,"$1·(−$2)");
 t=t.replace(/ \+ −(\d)/g," − $1").replace(/ − −(\d)/g," + $1");
 t=t.replace(/(^|[^\d.,\/\w])1([nxykabmpt]|ₙ)(?![A-Za-zĄ-ż])/g,"$1$2").replace(/(\/)1([xy])(?![\w])/g,"$1$2");
 t=t.replace(/(^|[^\d.,\w)·\/])(−?)1·(?=[(\dA-Za-zπ√])/g,"$1$2");
 t=t.replace(/([a-zA-Zₙ])·1(?![\d.,·\w])/g,"$1");
 t=t.replace(/(\d+\/\d+) = \1(?![\d\/])/g,"$1");
 t=t.replace(/= ([^\s=]+) = \1(?![^\s,.;:)]|[.,]\d)/g,(m,a)=>"= "+a);
 return t}
function fx(s){if(typeof s!=="string")return s;return s.split(/(<[^>]*>)/).map((p,i)=>i%2?p:fxs(p)).join("")}
window.cleanFx=fx;
const fa=a=>Array.isArray(a)?a.map(x=>Array.isArray(x)?fa(x):fx(x)):fx(a);
function wrap(t){const f=t.f;t.f=function(){const it=f.apply(this,arguments);if(it&&typeof it==="object"){["q","a","s","w"].forEach(k=>{if(it[k]!==undefined)it[k]=fa(it[k])});if(Array.isArray(it.sc))it.sc=it.sc.map(r=>Array.isArray(r)?r.map(fx):r)}return it};return t}
["p","r"].forEach(L=>{(CT[L]||[]).forEach(wrap);(OT[L]||[]).forEach(wrap)});
})();
