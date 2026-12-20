/* Sprawdziany: 29 wersji na poziom (21–29: tematyczne – wartość bezwzględna, dowody, przekroje, mieszana, złożenia i monotoniczność, ciągi, prosta i parabola, układy równań, wzory Viète’a), nowe zadania generowane deterministycznie dla każdej wersji. */
const NV=29,SPKEY="matura_spr_v1",MINS={p:180,r:180};
function shufIdx(n,seed){seedR(seed);const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(_R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const THEME={21:["abs"],22:["dow"],23:["prz"],24:["abs","dow","prz"],25:["cmp","mof"],26:["moc"],27:["par"],28:["ukl","par","cmp","mof"],29:["viete"]};
function themed(arr,list,v,n,seed){if(!THEME[v])return list.slice(0,n);const nm=THEME[v].map(k=>TOP[k]),pr=shufIdx(arr.length,seed+v).filter(i=>nm.includes(arr[i].t));return pr.concat(list.filter(i=>!pr.includes(i))).slice(0,n)}
function buildVersion(L,v){
 const V={L,v,tf:[],cl:[],op:[]};
 if(L==="p"){
  V.tf=shufIdx(TF.p.length,7000+v*13).slice(0,3).map(i=>({i,t:TF.p[i]}));
  const ti=themed(CT.p,shufIdx(CT.p.length,8000+v*17),v,8,8100);seedR(60000+v);const pos=[...blockPerm(),...blockPerm()];
  V.cl=ti.map((t,k)=>{seedR(50000+v*977+k*31);const it=CT.p[t].f();it.t=CT.p[t].t;it.c=pos[k];it.o=mkOpts(it,it.c);return it});
 }
 const OTL=OT[L],oi=themed(OTL,shufIdx(OTL.length,(L==="p"?9000:9500)+v*19),v,L==="p"?4:5,9700);
 V.op=oi.map((t,k)=>{let it=null,tr=0;while(!it&&tr<10){seedR(70000+v*911+k*29+tr*7+(L==="r"?333:0));try{it=OTL[t].f()}catch(e){tr++}}it.t=OTL[t].t;it.pts=it.sc.reduce((x,y)=>x+y[0],0);return it});
 V.max=V.tf.length+V.cl.length+V.op.reduce((x,y)=>x+y.pts,0);
 V.sig=V.tf.map(x=>"T"+x.i).join("")+V.cl.map(x=>x.q).join("|")+V.op.map(x=>x.q).join("|");
 return V}
let SPlvl="p",SP=null,SPtimer=null;
function spLoad(){try{return JSON.parse(localStorage.getItem(SPKEY)||"[]")}catch(e){return[]}}
function spSave(r){try{const a=spLoad();a.unshift(r);localStorage.setItem(SPKEY,JSON.stringify(a.slice(0,60)))}catch(e){}}
function setS(l){SPlvl=l;document.getElementById("sbp").classList.toggle("on",l==="p");document.getElementById("sbr").classList.toggle("on",l==="r");document.getElementById("stl").textContent=`Licznik czasu (3,6 min na punkt, jak na maturze: 180 min na 50 pkt)`;stopTimer();SP=null;document.getElementById("sprbody").innerHTML="";document.getElementById("sprbar").innerHTML="";document.getElementById("sprres").style.display="none";renderHist()}
function spInit(){const sel=document.getElementById("sv");sel.innerHTML=Array.from({length:NV},(_,i)=>`<option value="${i+1}">Wersja ${i+1}</option>`).join("");setS("p")}
function stopTimer(){if(SPtimer){clearInterval(SPtimer);SPtimer=null}}
function fmtT(s){s=Math.max(0,s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),c=s%60;return `${h?h+":":""}${String(m).padStart(h?2:1,"0")}:${String(c).padStart(2,"0")}`}
function spStart(){const v=+document.getElementById("sv").value;SP={V:buildVersion(SPlvl,v),tf:{},cl:{},op:{},rev:{},done:false,start:Date.now(),timed:document.getElementById("stm").checked};
 document.getElementById("sprres").style.display="none";stopTimer();
 if(SP.timed){SP.end=Date.now()+Math.ceil(SP.V.max*MINS[SPlvl]/50)*60000;SPtimer=setInterval(spTick,1000)}
 renderSP();window.scrollTo(0,document.getElementById("sprbar").offsetTop-60)}
function spTick(){if(!SP||SP.done){stopTimer();return}const left=Math.round((SP.end-Date.now())/1000);const el=document.getElementById("sptime");if(el)el.textContent=fmtT(left);if(left<=0){stopTimer();spFinish(true)}}
function spAnswered(){const V=SP.V;let n=0;V.tf.forEach((t,i)=>{if(t.t.s.every((_,j)=>SP.tf[i+"_"+j]!==undefined))n++});V.cl.forEach((_,i)=>{if(SP.cl[i]!==undefined)n++});V.op.forEach((_,i)=>{if(SP.op[i]!==undefined&&SP.op[i]!=="")n++});return n}
function spPickTF(i,j,v){if(SP.done)return;SP.tf[i+"_"+j]=v;renderSP(true)}
function spPickCl(i,j){if(SP.done)return;SP.cl[i]=j;renderSP(true)}
function spRev(i){SP.rev[i]=!SP.rev[i];renderSP(true)}
function spPts(i,val){SP.op[i]=val;const V=SP.V,tot=V.tf.length+V.cl.length+V.op.length;updBar()}
function updBar(){const V=SP.V,tot=V.tf.length+V.cl.length+V.op.length,n=spAnswered();const b=document.getElementById("spfill");if(b)b.style.width=(100*n/tot)+"%";const c=document.getElementById("spcnt");if(c)c.textContent=`${n}/${tot}`}
function renderSP(keep){
 if(!SP)return;const y=window.scrollY,V=SP.V,d=SP.done;let h="";const tot=V.tf.length+V.cl.length+V.op.length;
 document.getElementById("sprbar").innerHTML=`<div class="spbar"><div><b>Wersja ${V.v}</b> · poziom ${V.L==="p"?"podstawowy":"rozszerzony"} · max ${V.max} pkt</div><div class="progress"><div id="spfill" style="width:${100*spAnswered()/tot}%"></div></div><div>Zadania: <b id="spcnt">${spAnswered()}/${tot}</b>${SP.timed&&!d?` · Pozostało: <b id="sptime">${fmtT(Math.round((SP.end-Date.now())/1000))}</b>`:""}</div>${d?"":'<button class="act" onclick="spFinish()">Zakończ i oceń</button>'}</div>`;
 let n=0;
 if(V.tf.length){h+="<h3>Część I. Prawda / Fałsz</h3>";V.tf.forEach((t,i)=>{n++;h+=`<div class="card"><h3>Zadanie ${n} <span class="tag">1 pkt</span></h3><p>${t.t.c}</p>${t.t.fig||""}`+t.t.s.map((s,j)=>{const a=SP.tf[i+"_"+j];let cl="";let why="";if(d){cl=a===s[1]?"good":"badr";why=`<div class="why">${a===undefined?"Brak odpowiedzi. ":""}Prawidłowo: <b>${s[1]?"P":"F"}</b>. ${s[2]}</div>`}return `<div class="st ${cl}"><div class="stt">${j+1}. ${s[0]}</div><div class="pf"><button class="${a===true?"sel":""}" ${d?"disabled":""} onclick="spPickTF(${i},${j},true)">P</button><button class="${a===false?"sel":""}" ${d?"disabled":""} onclick="spPickTF(${i},${j},false)">F</button></div>${why}</div>`}).join("")+`<div class="mut">Punkt otrzymasz, jeśli wszystkie stwierdzenia są ocenione poprawnie.</div></div>`})}
 if(V.cl.length){h+="<h3>Część II. Zadania zamknięte</h3>";V.cl.forEach((it,i)=>{n++;const a=SP.cl[i];
  const opts=it.o.map((t,j)=>{let c="opt";if(a===j)c+=" sel";if(d){if(j===it.c)c+=" ok";else if(a===j)c+=" bad"}return `<button class="${c}" ${d?"disabled":""} onclick="spPickCl(${i},${j})"><b>${LET[j]}.</b> ${t}</button>`}).join("");
  h+=`<div class="card"><h3>Zadanie ${n} <span class="tag">1 pkt</span> <span class="tag">${it.t}</span></h3><p>${it.q}</p><div class="opts">${opts}</div>${d?`<div class="sol show"><b>Poprawna odpowiedź: ${LET[it.c]}.</b> ${it.o[it.c]}<ol class="steps">${it.s.map(s=>`<li>${s}</li>`).join("")}</ol></div>`:""}</div>`})}
 if(V.op.length){h+="<h3>"+(V.tf.length?"Część III. ":"")+"Zadania otwarte</h3><p class='mut'>Rozwiąż na kartce, odsłoń rozwiązanie i schemat, a następnie wpisz przyznane sobie punkty.</p>";V.op.forEach((it,i)=>{n++;const rev=SP.rev[i]||d;
  h+=`<div class="card"><h3>Zadanie ${n} <span class="tag pts">${it.pts} pkt</span> <span class="tag">${it.t}</span></h3><p>${it.q}</p><button class="act" onclick="spRev(${i})" ${d?"disabled":""}>${rev?"Ukryj rozwiązanie":"Pokaż rozwiązanie i schemat"}</button> <label class="ptin">Twoje punkty (0–${it.pts}): <input type="number" min="0" max="${it.pts}" value="${SP.op[i]===undefined?"":SP.op[i]}" ${d?"disabled":""} oninput="spPts(${i},this.value)"></label>${rev?`<div class="sol show"><b>Rozwiązanie krok po kroku</b><ol class="steps">${it.s.map(s=>`<li>${s}</li>`).join("")}</ol><div class="fin"><b>Odpowiedź:</b> ${it.a}</div><div class="scheme"><b>Schemat punktowania</b><table>${it.sc.map(x=>`<tr><td class="pt">${x[0]} pkt</td><td>${x[1]}</td></tr>`).join("")}</table></div></div>`:""}</div>`})}
 document.getElementById("sprbody").innerHTML=h;if(keep)window.scrollTo(0,y)}
function spFinish(auto){if(!SP||SP.done)return;stopTimer();const V=SP.V;
 let tfp=0,clp=0,opp=0,opmax=0;
 V.tf.forEach((t,i)=>{if(t.t.s.every((s,j)=>SP.tf[i+"_"+j]===s[1]))tfp++});
 V.cl.forEach((it,i)=>{if(SP.cl[i]===it.c)clp++});
 V.op.forEach((it,i)=>{opmax+=it.pts;let v=parseFloat(String(SP.op[i]).replace(",","."));if(isNaN(v))v=0;opp+=Math.min(it.pts,Math.max(0,Math.round(v)))});
 const pts=tfp+clp+opp,pct=Math.round(1000*pts/V.max)/10,mins=Math.round((Date.now()-SP.start)/60000);
 SP.done=true;spSave({ts:Date.now(),lvl:V.L,ver:V.v,pts,max:V.max,pct,mins});
 renderSP();const r=document.getElementById("sprres");r.style.display="block";
 r.innerHTML=`<h3>Wynik${auto?" (czas minął)":""}</h3><div class="big">${pts} / ${V.max} pkt (${String(pct).replace(".",",")}%)</div><ul>${V.tf.length?`<li>Prawda/Fałsz: ${tfp}/${V.tf.length}</li>`:""}${V.cl.length?`<li>Zamknięte: ${clp}/${V.cl.length}</li>`:""}<li>Otwarte (samoocena): ${opp}/${opmax}</li></ul><p class="mut">Czas pracy: ${mins} min. Wynik zapisano w przeglądarce.</p>`;renderHist();window.scrollTo(0,r.offsetTop-80)}
function renderHist(){const a=spLoad().filter(x=>x.lvl===SPlvl);document.getElementById("sprhist").innerHTML=a.length?`<table><tr><th>Data</th><th>Wersja</th><th>Punkty</th><th>%</th><th>Czas</th></tr>${a.slice(0,15).map(x=>`<tr><td>${new Date(x.ts).toLocaleString("pl-PL")}</td><td>${x.ver}</td><td>${x.pts}/${x.max}</td><td>${String(x.pct).replace(".",",")}%</td><td>${x.mins} min</td></tr>`).join("")}</table><button class="act sec" onclick="spClear()">Wyczyść historię</button>`:'<span class="mut">Brak zapisanych wyników na tym poziomie.</span>'}
function spClear(){try{localStorage.removeItem(SPKEY)}catch(e){}renderHist()}
