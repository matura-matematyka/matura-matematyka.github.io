const LET="ABCD";
const strip=h=>String(h).replace(/<[^>]*>/g,"").toLowerCase();
const ZOLD=[
["Ile to 20% z 150?",["20","40","30","75"],2,["20% = 20/100 = 0,2.","0,2·150 = 30."],"liczby"],
["Rozwiązaniem równania 2x + 3 = 11 jest",["x = 4","x = 3","x = 7","x = 14"],0,["2x = 11 − 3 = 8.","x = 8/2 = 4."],"rown"],
["Pole koła o promieniu 3 jest równe",["6π","3π","18π","9π"],3,["P = πr² = π·3² = 9π."],"plan"],
["Dla f(x) = x² − 1 wartość f(3) wynosi",["5","8","9","10"],1,["f(3) = 3² − 1 = 9 − 1 = 8."],"fun"],
["Wartość wyrażenia 2³ · 2⁴ to",["2¹²","4⁷","2⁷","128 − 1"],2,["Przy mnożeniu potęg o tej samej podstawie wykładniki dodajemy: 3 + 4 = 7.","Wynik: 2⁷."],"potegi"],
["Dwa kąty trójkąta mają 50° i 60°. Trzeci ma",["70°","60°","80°","90°"],0,["Suma kątów trójkąta to 180°.","180° − 50° − 60° = 70°."],"plan"],
["Rzucamy dwa razy monetą. Prawdopodobieństwo dwóch orłów to",["1/2","1/3","1/8","1/4"],3,["Wszystkich wyników jest 4: OO, OR, RO, RR.","Sprzyja jeden, więc P = 1/4."],"kombi"],
["Liczba √50 jest równa",["25","5√2","10√5","2√5"],1,["50 = 25·2.","√50 = √25·√2 = 5√2."],"potegi"],
["Liczba rozwiązań równania x² + 2x + 1 = 0 to",["0","2","3","1"],3,["x² + 2x + 1 = (x + 1)².","Δ = 0, więc jest jedno rozwiązanie: x = −1."],"kw"],
["Objętość sześcianu o krawędzi 3 wynosi",["9","18","27","81"],2,["V = a³ = 3³ = 27."],"ster"]
].map(z=>({t:TOP[z[4]],q:z[0],o:z[1],c:z[2],s:z[3],a:z[1][z[2]],classic:true}));

const ZP=[...ZOLD,...buildClosed("p",3)];
const ZR=buildClosed("r",4);
const ZSt={p:{ans:{},chk:{}},r:{ans:{},chk:{}}};
let zlvl="p",zlim=20;
const ZL=()=>zlvl==="p"?ZP:ZR;
function zTopics(){const sel=document.getElementById("zt"),cur=sel.value,ts=[...new Set(ZL().map(x=>x.t))].sort((a,b)=>a.localeCompare(b,"pl"));
 sel.innerHTML='<option value="">Wszystkie tematy</option>'+ts.map(t=>`<option>${t}</option>`).join("");if(ts.includes(cur))sel.value=cur}
function setZ(l){zlvl=l;zlim=20;document.getElementById("zbp").classList.toggle("on",l==="p");document.getElementById("zbr").classList.toggle("on",l==="r");zTopics();renderZ()}
function zFilter(){const q=document.getElementById("zq").value.trim().toLowerCase(),t=document.getElementById("zt").value;
 return ZL().map((it,i)=>({it,i})).filter(o=>(!t||o.it.t===t)&&(!q||strip(o.it.q).includes(q)))}
function zReset(){zlim=20;renderZ()}
function zMore(){zlim+=20;renderZ(true)}
function zPick(i,j){if(ZSt[zlvl].chk[i])return;ZSt[zlvl].ans[i]=j;renderZ(true)}
function zCheck(i){if(ZSt[zlvl].ans[i]===undefined)return;ZSt[zlvl].chk[i]=true;renderZ(true)}
function zCheckAll(){Object.keys(ZSt[zlvl].ans).forEach(i=>ZSt[zlvl].chk[i]=true);renderZ(true)}
function zClear(){ZSt[zlvl]={ans:{},chk:{}};renderZ()}
function renderZ(keep){
 const y=window.scrollY,S=ZSt[zlvl],all=zFilter(),vis=all.slice(0,zlim);
 document.getElementById("zl").innerHTML=vis.map(({it,i})=>{const a=S.ans[i],d=S.chk[i];
  const opts=it.o.map((t,j)=>{let c="opt";if(a===j)c+=" sel";if(d){if(j===it.c)c+=" ok";else if(a===j)c+=" bad"}return `<button class="${c}" ${d?"disabled":""} onclick="zPick(${i},${j})"><b>${LET[j]}.</b> ${t}</button>`}).join("");
  const exp=d?`<div class="sol show${a===it.c?"":" wrongsol"}"><div><b>${a===it.c?'<span class="ok">✔ Dobrze.</span>':'<span class="bad">✘ Błąd.'+"</span>"}</b> Poprawna odpowiedź: <b>${LET[it.c]}. ${it.o[it.c]}</b></div><ol class="steps">${it.s.map(s=>`<li>${s}</li>`).join("")}</ol></div>`:`<button class="act" onclick="zCheck(${i})" ${a===undefined?"disabled":""}>Sprawdź</button>`;
  return `<div class="card"><h3><span class="num">${i+1}</span><span class="tag">${it.t}</span></h3><p>${it.q}</p><div class="opts">${opts}</div>${exp}</div>`}).join("")||'<div class="card">Brak wyników.</div>';
 document.getElementById("zmore").style.display=all.length>vis.length?"block":"none";
 let n=0,ok=0,ch=0;ZL().forEach((it,i)=>{if(S.ans[i]!==undefined)n++;if(S.chk[i]){ch++;if(S.ans[i]===it.c)ok++}});
 document.getElementById("zsum").innerHTML=`Zadań: <b>${ZL().length}</b> (po filtrze: ${all.length}). Z odpowiedzią: <b>${n}</b>. Sprawdzone: <b>${ch}</b>, poprawne: <b>${ok}</b>${ch?` (${Math.round(100*ok/ch)}%)`:""}.`;
 if(keep)window.scrollTo(0,y)}
function zKey(){return ["p","r"].map(L=>{const A=L==="p"?ZP:ZR;return `<h3 style='margin-top:14px'>Zamknięte: poziom ${L==="p"?"podstawowy":"rozszerzony"} (${A.length} zadań)</h3><p class="mut">Numer: poprawna litera. Pełne rozwiązanie pojawia się po kliknięciu „Sprawdź” w zakładce Zadania zamknięte.</p><div class="keygrid">${A.map((it,i)=>`<span><b>${i+1}</b>:${LET[it.c]}</span>`).join("")}</div>`}).join("")}
