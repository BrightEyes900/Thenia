"use strict";
const $=id=>document.getElementById(id);

// ---------- Notiz-Demo ----------
const DOW=["SO","MO","DI","MI","DO","FR","SA"], DOWL=["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const day0=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate());
function findDate(t,today){
  const m=t.match(/(\d{1,2})\.\s?(\d{1,2})\.?(?:\s?(\d{4}|\d{2}))?/); if(!m) return null;
  const d=+m[1], mo=+m[2]; let y=m[3]?+m[3]:today.getFullYear(); if(y<100) y+=2000;
  let dt=new Date(y,mo-1,d);
  if(dt.getMonth()!==mo-1||dt.getDate()!==d) return {bad:true,raw:m[0]};
  if(!m[3]&&dt<today) dt=new Date(y+1,mo-1,d);
  return {date:dt,raw:m[0],index:m.index};
}
function renderNote(){
  const t=$("noteInput").value, today=day0(new Date()), f=findDate(t,today), hasK=/klausur/i.test(t);
  let html=esc(t)||"&nbsp;";
  if(f&&!f.bad){html=esc(t.slice(0,f.index))+"<mark>"+esc(f.raw)+"</mark>"+esc(t.slice(f.index+f.raw.length))}
  $("noteText").innerHTML=html;
  const r=$("noteResult"); let out;
  if(!t.trim()) out='<p class="muted">Schreib oben eine Notiz, zum Beispiel mit Fach und Datum.</p>';
  else if(!hasK) out='<p class="muted">Thenia achtet auf das Wort <strong>Klausur</strong>. Schreib es dazu.</p>';
  else if(!f) out='<p class="muted">Jetzt fehlt noch das Datum, zum Beispiel <strong>am 3.12.</strong></p>';
  else if(f.bad) out='<p class="muted">Dieses Datum gibt es nicht. Schau noch einmal auf Tag und Monat.</p>';
  else{
    const days=Math.round((f.date-today)/864e5), start=new Date(f.date.getTime()-2*864e5);
    const when=days<0?"liegt in der Vergangenheit":days===0?"ist heute":days===1?"ist morgen":"in "+days+" Tagen";
    const sprint=days<0?"":days<=2?"Der Endspurt läuft schon.":"Endspurt ab "+DOWL[start.getDay()]+", "+start.getDate()+"."+(start.getMonth()+1)+".";
    out='<div class="tile pop"><b>'+DOW[f.date.getDay()]+'</b><span>'+f.date.getDate()+'</span></div><p><strong>Klausur erkannt</strong><span class="tag">PRO</span><br>Im Kalender, '+when+'. <span class="muted">'+sprint+'</span></p>';
  }
  r.innerHTML=out;
}
(function initNote(){
  const d=new Date(Date.now()+12*864e5);
  $("noteInput").value="Klausur Mathe am "+d.getDate()+"."+(d.getMonth()+1)+".";
  $("noteInput").addEventListener("input",renderNote); renderNote();
})();

// ---------- Bereiche ----------
document.querySelectorAll(".tabs button").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".tabs button").forEach(x=>x.setAttribute("aria-selected",x===b));
  const img=$("tourImg"); img.src="assets/img/"+b.dataset.img+".webp"; img.alt="Thenia: "+b.querySelector("b").textContent;
}));

// ---------- Karte ----------
const CARDS=[
 ["Warum darf man beim Addieren von Brüchen die Nenner nicht addieren?","Der Nenner sagt, wie groß die Teile sind. Ein Viertel plus ein Viertel sind zwei Viertel, nicht zwei Achtel."],
 ["Was gibt die Ableitung f′(x) an?","Die Steigung der Tangente an den Graphen von f an der Stelle x."],
 ["Wo in der Zelle läuft die Zellatmung ab?","Die Glykolyse im Zellplasma, Citratzyklus und Atmungskette in den Mitochondrien."],
 ["Was beschreibt der pH-Wert?","Wie sauer oder basisch eine Lösung ist: der negative dekadische Logarithmus der Konzentration der Oxonium-Ionen."]];
let queue=[], doneN=0;
function showCard(){
  if(!queue.length){$("stage").hidden=true;$("done").hidden=false;return}
  const [q,a]=CARDS[queue[0]]; $("flip").classList.remove("turned");
  $("q").textContent=q; setTimeout(()=>{$("a").textContent=a},$("a").textContent?260:0);
  $("turn").hidden=false; $("rate").hidden=true;
  $("barFill").style.width=(doneN/CARDS.length*100)+"%"; $("barText").textContent="Karte "+Math.min(doneN+1,CARDS.length)+" / "+CARDS.length;
}
function turn(){const t=$("flip").classList.toggle("turned"); $("turn").hidden=t; $("rate").hidden=!t}
function startRound(){queue=CARDS.map((_,i)=>i); doneN=0; $("a").textContent=""; $("stage").hidden=false; $("done").hidden=true; showCard()}
$("flipBtn").addEventListener("click",turn); $("turn").addEventListener("click",turn);
$("rate").addEventListener("click",e=>{const b=e.target.closest("button"); if(!b) return;
  const c=queue.shift(); if(b.dataset.r==="again") queue.push(c); else doneN++; showCard()});
$("again").addEventListener("click",startRound); startRound();

// ---------- Farbwelten ----------
const WELTEN={"salbei": {"bg": "#E3E8E1", "surface": "#FBF8EF", "raised": "#FFFFFF", "line": "#E6E0CF", "text": "#1E2622", "sub": "#5A5F6E", "accent": "#24466E", "on-accent": "#FFFFFF", "today": "#FFE04A", "on-today": "#1E2230", "subj-mathe": "#3E63DD"}, "tischgruen": {"bg": "#232A26", "surface": "#313733", "raised": "#3B413C", "line": "#434944", "text": "#EDEAE0", "sub": "#AEAFA6", "accent": "#FBF7EC", "on-accent": "#1E2230", "today": "#FFE04A", "on-today": "#1E2230", "subj-mathe": "#5D7CE2"}, "navy-orange": {"bg": "#092634", "surface": "#1A3542", "raised": "#27404C", "line": "#304954", "text": "#FFFFFF", "sub": "#B0BABE", "accent": "#FF6E42", "on-accent": "#1E2230", "today": "#FFE04A", "on-today": "#1E2230", "subj-mathe": "#5576E1"}, "waldgruen": {"bg": "#011207", "surface": "#112215", "raised": "#1C2D1F", "line": "#253627", "text": "#E2F0CC", "sub": "#9AA98D", "accent": "#8BC53D", "on-accent": "#011207", "today": "#FFE04A", "on-today": "#1E2230", "subj-mathe": "#3E63DD"}, "leder-petrol": {"bg": "#1C1714", "surface": "#2B2622", "raised": "#36302C", "line": "#3E3934", "text": "#F2EAD9", "sub": "#AEA69A", "accent": "#5FA3A0", "on-accent": "#1C1714", "today": "#FFE04A", "on-today": "#1E2230", "subj-mathe": "#4669DE"}, "black-bean": {"bg": "#3D1202", "surface": "#491F0B", "raised": "#522711", "line": "#582F16", "text": "#E8C581", "sub": "#BD9861", "accent": "#E58423", "on-accent": "#3D1202", "today": "#FFE04A", "on-today": "#1E2230", "subj-mathe": "#4D6FE0"}, "crimson": {"bg": "#161616", "surface": "#252525", "raised": "#303030", "line": "#393938", "text": "#F2F1ED", "sub": "#ACABA8", "accent": "#B38F6F", "on-accent": "#161616", "today": "#FFE04A", "on-today": "#1E2230", "subj-mathe": "#4669DE"}, "gold-slate": {"bg": "#112532", "surface": "#212F33", "raised": "#2C3634", "line": "#353B35", "text": "#F4B044", "sub": "#CA9641", "accent": "#E0680E", "on-accent": "#1E2230", "today": "#FFE04A", "on-today": "#1E2230", "subj-mathe": "#4D6FE0"}, "champagne": {"bg": "#34150F", "surface": "#41221A", "raised": "#4A2B22", "line": "#513328", "text": "#EACEAA", "sub": "#B5987C", "accent": "#D39858", "on-accent": "#34150F", "today": "#FFE04A", "on-today": "#1E2230", "subj-mathe": "#4D6FE0"}, "petrol-pfirsich": {"bg": "#0C3A3E", "surface": "#1D474A", "raised": "#295052", "line": "#335859", "text": "#FFF4E4", "sub": "#BABFB5", "accent": "#F4A08A", "on-accent": "#1E2230", "today": "#FFE04A", "on-today": "#1E2230", "subj-mathe": "#6C88E5"}}, NAMEN={"salbei": "Salbei", "tischgruen": "Tischgrün", "navy-orange": "Navy & Orange", "waldgruen": "Waldgrün", "leder-petrol": "Leder & Petrol", "black-bean": "Black Bean", "crimson": "Crimson", "gold-slate": "Gold & Slate", "champagne": "Champagne", "petrol-pfirsich": "Petrol & Pfirsich"};
(function(){
  const box=$("swatches"), mini=$("mini");
  const pick=k=>{const w=WELTEN[k]; const s=mini.style;
    s.setProperty("--w-bg",w.bg);s.setProperty("--w-surface",w.surface);s.setProperty("--w-text",w.text);s.setProperty("--w-sub",w.sub);s.setProperty("--w-line",w.line);s.setProperty("--w-accent",w.accent);s.setProperty("--w-on",w["on-accent"]);s.setProperty("--w-subj",w["subj-mathe"]);
    $("weltName").textContent=NAMEN[k]; box.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k))};
  for(const k in WELTEN){const b=document.createElement("button"); b.dataset.k=k; b.setAttribute("aria-label",NAMEN[k]); b.style.background=WELTEN[k].bg; b.style.setProperty("--b",WELTEN[k].accent); b.addEventListener("click",()=>pick(k)); box.appendChild(b)}
  pick("salbei");
})();

// ---------- Preise ----------
const FEIN_SEM="Verlängert sich automatisch alle 6 Monate. Kündbar in den Einstellungen deines Apple Accounts, spätestens 24 Stunden vor Ende des Zeitraums.",
      FEIN_MON="Verlängert sich automatisch jeden Monat. Kündbar in den Einstellungen deines Apple Accounts, spätestens 24 Stunden vor Ende des Zeitraums.";
(function(){
  const set=sem=>{$("pSem").setAttribute("aria-pressed",sem);$("pMon").setAttribute("aria-pressed",!sem);
    $("pName").firstChild.textContent=sem?"Pro Semester":"Pro"; $("pSave").hidden=!sem;
    $("pAmount").textContent=sem?"14,99 €":"3,99 €"; $("pUnit").textContent=sem?"alle 6 Monate":"pro Monat";
    $("pFine").textContent=sem?FEIN_SEM:FEIN_MON};
  $("pSem").addEventListener("click",()=>set(true)); $("pMon").addEventListener("click",()=>set(false));
})();
