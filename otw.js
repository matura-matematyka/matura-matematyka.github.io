const OOLD=[
["Rozwiąż równanie x² − 4x − 5 = 0.",["Δ = 16 + 20 = 36, √Δ = 6.","x₁ = (4 − 6)/2 = −1, x₂ = (4 + 6)/2 = 5."],"x = −1 lub x = 5",[[1,"Obliczenie Δ."],[1,"Wyznaczenie obu pierwiastków."]],"kw"],
["Rozwiąż nierówność x² − 9 ≤ 0.",["x² − 9 = (x − 3)(x + 3). Miejsca zerowe: −3 i 3.","Parabola ma ramiona w górę, więc wartości ≤ 0 są między miejscami zerowymi."],"x ∈ ⟨−3, 3⟩",[[1,"Miejsca zerowe."],[1,"Zbiór rozwiązań."]],"rown"],
["W ciągu arytmetycznym a₃ = 7 i a₇ = 19. Oblicz a₁, r oraz S₁₀.",["a₇ − a₃ = 4r = 12, więc r = 3.","a₁ = a₃ − 2r = 7 − 6 = 1.","S₁₀ = (2a₁ + 9r)/2 · 10 = (2 + 27)/2 · 10 = 145."],"a₁ = 1, r = 3, S₁₀ = 145",[[1,"Wyznaczenie r."],[1,"Wyznaczenie a₁."],[1,"Obliczenie S₁₀."]],"ciagi"],
["Udowodnij, że dla każdej liczby całkowitej n liczba n² + n jest parzysta.",["n² + n = n(n + 1) to iloczyn dwóch kolejnych liczb całkowitych.","Jedna z nich jest parzysta, a iloczyn z czynnikiem parzystym jest parzysty. ∎"],"Dowód zakończony.",[[1,"Rozkład na czynniki."],[1,"Wniosek o parzystości."]],"alg"],
["Obwód prostokąta wynosi 28. Jakie wymiary ma prostokąt o największym polu?",["Boki a i b: a + b = 14, więc b = 14 − a.","P(a) = a(14 − a) = −a² + 14a. To parabola ramionami w dół, maksimum w wierzchołku: a = 7.","Wtedy b = 7 i P = 49."],"kwadrat 7 × 7, pole 49",[[1,"Funkcja pola."],[1,"Wierzchołek paraboli."],[1,"Wymiary i pole."]],"kw"],
["Rzucamy dwa razy symetryczną kostką. Oblicz prawdopodobieństwo, że iloczyn oczek jest nieparzysty.",["Iloczyn jest nieparzysty tylko wtedy, gdy oba wyniki są nieparzyste.","Nieparzyste na kostce: 1, 3, 5, więc takich par jest 3·3 = 9.","|Ω| = 36, więc P = 9/36 = 1/4."],"1/4",[[1,"Wyznaczenie |Ω|."],[1,"Wyznaczenie liczby wyników sprzyjających."],[1,"Obliczenie prawdopodobieństwa."]],"kombi"]
].map(z=>({t:TOP[z[4]],q:z[0],s:z[1],a:z[2],sc:z[3],pts:z[3].reduce((x,y)=>x+y[0],0),classic:true}));
const OP=[...OOLD,...buildOpen("p",7,0)];
const OR=buildOpen("r",6,0);
const OSt={p:{open:{}},r:{open:{}}};
let olvl="p",olim=15;
const OL=()=>olvl==="p"?OP:OR;
function oTopics(){const sel=document.getElementById("ot"),cur=sel.value,ts=[...new Set(OL().map(x=>x.t))].sort((a,b)=>a.localeCompare(b,"pl"));
 sel.innerHTML='<option value="">Wszystkie tematy</option>'+ts.map(t=>`<option>${t}</option>`).join("");if(ts.includes(cur))sel.value=cur}
function setO(l){olvl=l;olim=15;document.getElementById("obp").classList.toggle("on",l==="p");document.getElementById("obr").classList.toggle("on",l==="r");oTopics();renderO()}
function oReset(){olim=15;renderO()}
function oMore(){olim+=15;renderO(true)}
function oToggle(i){const o=OSt[olvl].open;o[i]=!o[i];renderO(true)}
function renderO(keep){
 const y=window.scrollY,q=document.getElementById("oq").value.trim().toLowerCase(),t=document.getElementById("ot").value;
 const all=OL().map((it,i)=>({it,i})).filter(o=>(!t||o.it.t===t)&&(!q||strip(o.it.q+" "+o.it.s.join(" ")).includes(q))),vis=all.slice(0,olim);
 document.getElementById("ol").innerHTML=vis.map(({it,i})=>{const op=OSt[olvl].open[i];
  const sol=op?`<div class="sol show"><b>Rozwiązanie krok po kroku</b><ol class="steps">${it.s.map(s=>`<li>${s}</li>`).join("")}</ol><div class="fin"><b>Odpowiedź:</b> ${it.a}</div><div class="scheme"><b>Schemat punktowania (${it.pts} pkt)</b><table>${it.sc.map(x=>`<tr><td class="pt">${x[0]} pkt</td><td>${x[1]}</td></tr>`).join("")}</table></div></div>`:"";
  return `<div class="card"><h3><span class="num">${i+1}</span><span class="tag">${it.t}</span> <span class="tag pts">${it.pts} pkt</span></h3><p>${it.q}</p><button class="act" onclick="oToggle(${i})">${op?"Ukryj rozwiązanie":"Pokaż rozwiązanie"}</button>${sol}</div>`}).join("")||'<div class="card">Brak wyników.</div>';
 document.getElementById("omore").style.display=all.length>vis.length?"block":"none";
 document.getElementById("ocount").textContent=`Zadań: ${OL().length} (po filtrze: ${all.length}). Łączna punktacja w puli: ${OL().reduce((x,y)=>x+y.pts,0)} pkt.`;
 if(keep)window.scrollTo(0,y)}
function oKey(){return `<h3 style='margin-top:14px'>Zadania otwarte</h3><p class="mut">Zadań otwartych jest ${OP.length} na poziomie podstawowym i ${OR.length} na rozszerzonym. Każde ma pełne rozwiązanie krok po kroku, odpowiedź i schemat punktowania, dostępne w zakładce Zadania otwarte po kliknięciu „Pokaż rozwiązanie” (klucz z wszystkimi rozwiązaniami byłby zbyt ciężki dla tej strony).</p>`}
