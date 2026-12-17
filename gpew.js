/* gpew.js: po 4 pewniaki z każdej nowej kategorii na poziom (wartość bezwzględna, dowody geometryczne, przekroje brył).
   Zadania pochodzą z tych samych generatorów co zakładki Otwarte (stały seed), z rysunkami i pełnym rozwiązaniem. */
(()=>{
const defs=[["abs","Wykres z wartością bezwzględną",[0,3,6,9]],["dow","Dowód geometryczny",[0,3,6,9]],["prz","Przekrój bryły",[1,4,8,11]]];
TOPICS.unshift(...defs.map(d=>[TOP[d[0]],new RegExp("^"+d[1])]));
["p","r"].forEach(L=>defs.forEach(([k,pre,idx])=>{
 const tp=OT[L].filter(t=>t.t===TOP[k]);
 idx.forEach((i,n)=>{const tpl=tp[i];if(!tpl)return;seedR(7001+n*131+(L==="r"?17:3));
  let it;try{it=tpl.f()}catch(e){console.error("gpew",e.message);return}
  const title=`${pre}: ${String(it.q).replace(/<[^>]*>/g,"").replace(/&[a-z]+;/g," ").split(/[.?]/)[0].slice(0,52).trim()}…`;
  PEW[L].push([title,it.q,it.s.join("<br>")+`<br><b>Odp. ${it.a}</b>`]);
 });
}));
})();
