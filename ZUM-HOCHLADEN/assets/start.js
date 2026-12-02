"use strict";
const $=id=>document.getElementById(id);

// ---------- Karte des Tages ----------
// Jeden Tag eine andere Karte, gewählt nur nach dem Datum: kein Konto, keine Cookies, nichts gespeichert.
const POOL=[
 ["Was ist die Ableitung von x²?","2x"],["Wie heißt die Hauptstadt von Australien?","Canberra."],["Welches Zellorganell liefert die meiste Energie?","Das Mitochondrium."],
 ["Was ist 12 × 13?","156"],["In welchem Jahr begann der Erste Weltkrieg?","1914."],["Wie lautet der Satz des Pythagoras?","a² + b² = c²"],
 ["Was ist das Gegenteil von „Oxidation“?","Reduktion."],["Wie viele Chromosomen hat eine menschliche Körperzelle?","46."],["Was ist 3/4 + 1/8?","7/8"],
 ["Welche Einheit hat die elektrische Spannung?","Volt."],["Wer formulierte die Relativitätstheorie?","Albert Einstein."],["Was ist der Plural von „das Lexikon“?","Die Lexika (oder Lexiken)."],
 ["Wie heißt „Schmetterling“ auf Englisch?","Butterfly."],["Was ist log₁₀(1000)?","3"],["Wie heißt das längste Gebirge der Welt an Land?","Die Anden."],
 ["Was gibt die Steigung einer Geraden an?","Wie stark sie pro Schritt nach rechts steigt oder fällt."],["Welches Element hat das Zeichen Fe?","Eisen."],
 ["Wann wurde das Grundgesetz verkündet?","1949."],["Wie viel ist 25 % von 160?","40"],["Welche Wortart ist „schnell“ in „Er läuft schnell“?","Ein Adverb (Adjektiv adverbial gebraucht)."],
 ["Wie heißt der Vorgang, bei dem Wasser verdunstet und wieder abregnet?","Der Wasserkreislauf."],["Was ist eine Primzahl?","Eine Zahl größer 1, die nur durch 1 und sich selbst teilbar ist."],
 ["Was bedeutet „carpe diem“?","Nutze den Tag."],["Wie viele Seiten hat ein Dodekaeder?","Zwölf."],["Welche Blutgruppe gilt als Universalspender?","0 negativ."],
 ["Was ist der pH-Wert von reinem Wasser?","7"],["Wer schrieb „Die Verwandlung“?","Franz Kafka."],["Wie lautet die Formel für den Kreisumfang?","U = 2πr"],
 ["Was ist die Hauptstadt von Kanada?","Ottawa."],["Wie heißt das Ergebnis einer Division?","Der Quotient."],["Welcher Planet hat die meisten bekannten Monde?","Saturn."],
 ["Was ist 2⁵?","32"],["Welches Gas macht den größten Teil der Luft aus?","Stickstoff."],["Was ist ein Synonym für „beginnen“?","Anfangen."],
 ["Wie heißt der größte Ozean?","Der Pazifik."],["Was ist die Lösung von 2x + 6 = 14?","x = 4"],["Wofür steht DNA?","Desoxyribonukleinsäure."],
 ["Wer malte die „Mona Lisa“?","Leonardo da Vinci."],["Wie viele Bundestagsabgeordnete wählt man mit der Erststimme direkt?","Je Wahlkreis einen."],
 ["Was ist der Unterschied zwischen Wetter und Klima?","Wetter ist kurzfristig, Klima der langjährige Durchschnitt."],["Was ist 15²?","225"],
 ["Welche Zeitform ist „ich war gegangen“?","Plusquamperfekt."],["Wie heißt die Hauptstadt der Schweiz?","Bern."],["Was misst ein Barometer?","Den Luftdruck."],
 ["Wie viele Ecken hat ein Würfel?","Acht."]];
(function(){
  const heute=new Date(), tagNr=Math.floor(Date.UTC(heute.getFullYear(),heute.getMonth(),heute.getDate())/864e5), [q,a]=POOL[tagNr%POOL.length];
  $("kdtDatum").textContent=heute.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  $("q").textContent=q; $("a").textContent=a;
  const dreh=()=>{const t=$("flip").classList.toggle("turned"); $("turn").textContent=t?"Zurückdrehen":"Umdrehen"; if(t) $("morgen").hidden=false};
  $("flipBtn").addEventListener("click",dreh); $("turn").addEventListener("click",dreh);
})();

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

