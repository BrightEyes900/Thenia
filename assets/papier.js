"use strict";
// Papier und Tinte (Test): Icon-Netzwerk oben, Tintenlinie beim Scrollen, Kartenstapel, Textmarker am Ende.
(function(){
const ruhig=matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- 1. App-Icon-Netzwerk ----------
// Oben bildet es das App-Icon (Umrandung, Karte, gelber Streifen, T) und atmet: 3,6 s zu, 2 s auf.
// Beim Runterscrollen explodiert es und verteilt sich über die ganze Seite, bis hinter "Fünf Bereiche, ein Kasten".
// Scrollt man durch den Kartenstapel weiter, verblasst es. Hochscrollen setzt es wieder zusammen.
(function(){
  const cv=document.getElementById("netz"),platz=document.getElementById("netzPlatz"),bereiche=document.getElementById("bereiche"); if(!cv||!platz) return;
  const cx=cv.getContext("2d");
  const T_ZUG=[[347,340],[393,360],[638,360],[684,340],[700,482],[691,483],[635,383],[576,383],[576,678],[612,690],[612,700],[418,700],[418,690],[455,678],[455,383],[395,383],[340,483],[331,482]];
  const rahmen=(x0,y0,x1,y1,r)=>{const a=[];for(const[px,py,w0]of[[x1-r,y0+r,-90],[x1-r,y1-r,0],[x0+r,y1-r,90],[x0+r,y0+r,180]])
    for(let k=0;k<=8;k++){const w=(w0+k*90/8)*Math.PI/180;a.push([px+Math.cos(w)*r,py+Math.sin(w)*r])}return a};
  const aufLinie=(zug,n,zu=true)=>{const p=zu?[...zug,zug[0]]:zug,len=[0];for(let i=1;i<p.length;i++)len.push(len[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
    const L=len[len.length-1],a=[];let j=1;for(let k=0;k<n;k++){const d=zu?k/n*L:k/(n-1)*L;while(j<p.length-1&&len[j]<d)j++;const f=(d-len[j-1])/((len[j]-len[j-1])||1);
    a.push([p[j-1][0]+(p[j][0]-p[j-1][0])*f,p[j-1][1]+(p[j][1]-p[j-1][1])*f])}return a};
  // Wie das App-Icon: Rahmen, leicht gedrehte Karte, rote Linie, gelber Marker, T.
  const kipp=([x,y])=>{const w=-3.5*Math.PI/180,u=x-512,v=y-508;return [512+u*Math.cos(w)-v*Math.sin(w),508+u*Math.sin(w)+v*Math.cos(w)]};
  const N=innerWidth<700?120:168, ra=Math.round(N*.33),ka=Math.round(N*.24),rl=Math.round(N*.06),st=Math.round(N*.12),tt=N-ra-ka-rl-st,hh=Math.floor(st/2);
  const Z=[...aufLinie(rahmen(0,0,1024,1024,229),ra),...aufLinie(rahmen(184,216,840,800,60).map(kipp),ka),...aufLinie([[244,327],[752,291]],rl,false),
    ...aufLinie([[290,615],[750,585]],hh,false),...aufLinie([[300,706],[752,677]],st-hh,false),...aufLinie(T_ZUG,tt)].map(([x,y])=>[(x-512)/512,(y-512)/512]);
  let W=0,H=0,P=[],atem=1;
  // Verteilte Lage: über den ganzen Bildschirm gestreut, langsam treibend
  const groesse=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
    P=Z.map(()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.14,vy:(Math.random()-.5)*.14}))};
  const glatt=t=>t*t*(3-2*t);
  // Ruhiger Ablauf: Der Scrollwert wird weich nachgeführt (kein Ruckeln), die Explosion braucht den ganzen Weg bis "Fünf Bereiche"
  // und läuft als Welle von außen nach innen: äußere Punkte lösen sich zuerst. Oben atmet das Icon nur leicht.
  const weich=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const abst=Z.map(([x,y])=>Math.min(1,Math.hypot(x,y)/1.3));     // 0 Mitte, 1 Rand
  let xs=0;
  const bild=jetzt=>{requestAnimationFrame(bild); if(!W) return;
    const pr=platz.getBoundingClientRect(),bTop=bereiche.offsetTop,sy=scrollY;
    const ziel=Math.min(1,sy/Math.max(1,bTop));
    xs+=(ziel-xs)*(ruhig?1:.06);
    const blass=1-Math.min(1,Math.max(0,(sy-bTop)/(innerHeight*.8)));
    if(blass<=0){cx.clearRect(0,0,W,H);return}
    // Atmen: das Icon pulsiert nur leicht (±2,5 % Größe, ca. 8 s pro Zug), jeder Punkt schwebt minimal.
    const atem=ruhig?0:Math.sin(jetzt/1300), S=pr.width*.44*(1+.025*atem),mx=pr.left+pr.width/2,my=pr.top+pr.height/2,pos=[],es=[];
    for(let i=0;i<N;i++){const p=P[i];if(!ruhig){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
      const verz=(1-abst[i])*.35, xi=Math.min(1,Math.max(0,(xs-verz)/(1-.35))), e=1-weich(xi); es.push(e);
      const sw=ruhig?0:1.6, tx=mx+Z[i][0]*S+Math.sin(jetzt/900+i*1.7)*sw,ty=my+Z[i][1]*S+Math.cos(jetzt/1100+i*2.3)*sw;pos.push([p.x+(tx-p.x)*e,p.y+(ty-p.y)*e])}
    cx.clearRect(0,0,W,H);
    const eM=1-weich(xs), D=Math.min(W,H)*.13*(1-eM)+S*.17*eM, la=(.2+.3*eM)*blass; cx.lineWidth=1;
    for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const d=Math.hypot(pos[i][0]-pos[j][0],pos[i][1]-pos[j][1]);
      if(d<D){cx.strokeStyle=`rgba(36,70,110,${((1-d/D)*la).toFixed(3)})`;cx.beginPath();cx.moveTo(pos[i][0],pos[i][1]);cx.lineTo(pos[j][0],pos[j][1]);cx.stroke()}}
    for(let i=0;i<N;i++){const rot=i>=ra+ka&&i<ra+ka+rl,gelb=i>=ra+ka+rl&&i<ra+ka+rl+st,pa=(.6+.4*es[i])*blass;cx.fillStyle=gelb?`rgba(214,168,0,${pa})`:rot?`rgba(214,96,84,${pa})`:`rgba(36,70,110,${pa})`;
      cx.beginPath();cx.arc(pos[i][0],pos[i][1],gelb?2.8:2.3,0,6.283);cx.fill()}};
  addEventListener("resize",groesse); groesse(); requestAnimationFrame(bild);
})();

// ---------- 2. Kartenstapel (Bereiche) ----------
// Der Abschnitt bleibt stehen; beim Scrollen fächert sich Karte für Karte nach links auf. Bei "Bewegung reduzieren" bleibt es eine einfache Reihe.
(function(){
  const teil=document.getElementById("bereiche"), karten=[...document.querySelectorAll("#stapel .kk")];
  if(!teil||ruhig||!karten.length) return;
  document.documentElement.classList.add("stapel-an");
  // Karte 1 liegt schon da. Jede weitere kommt beim Herunterscrollen von unten herein und legt sich leicht gedreht obenauf;
  // beim Hochscrollen gleitet sie genauso wieder nach unten weg. Darunterliegende Karten rücken minimal zurück.
  const DREH=[-2.5,2,-1.2,2.6,-1.8], ease=t=>1-Math.pow(1-t,3);
  const lege=()=>{const r=teil.getBoundingClientRect(),weg=teil.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/weg))*(karten.length-1);
    karten.forEach((k,i)=>{const t=i===0?1:ease(Math.min(1,Math.max(0,p-(i-1)))),drueber=Math.max(0,Math.min(karten.length-1,p)-i);
      const y=(1-t)*(innerHeight*.95),rot=DREH[i%5]*t+(1-t)*8,sc=1-Math.min(drueber,3)*.035,dunkel=Math.min(drueber,2)*.04;
      k.style.transform=`translateX(-50%) translateY(${y.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      k.style.zIndex=String(10+i);k.style.filter=dunkel?`brightness(${(1-dunkel).toFixed(2)})`:"";k.style.visibility=t<=0?"hidden":"visible"})};
  addEventListener("scroll",()=>requestAnimationFrame(lege),{passive:true}); addEventListener("resize",lege); lege();
})();

// ---------- 3. Tintenlinie + Textmarker ----------
// Eine handgezogene Linie schlängelt sich durch die Ränder von Abschnitt zu Abschnitt und wird beim Scrollen gezogen.
// Kommt sie unten an, zieht der gelbe Textmarker unter "Klausur" auf.
(function(){
  const main=document.getElementById("top"),svg=document.getElementById("tinte"),pfad=document.getElementById("tintePfad"),spitze=document.getElementById("tinteSpitze"),
        marker=document.getElementById("endMarker"); if(!svg) return;
  let L=0,tab=[],oben=0;
  // Stift und Rollweg laufen gleich: oben auf der Seite steht er oben im Bild, unten auf der Seite unten im Bild.
  const RAND=30, weg=()=>Math.max(120,innerHeight-oben-2*RAND);
  const laenge=y=>{if(y<=tab[0]) return 0;let a=0,b=600;if(y>=tab[600]) return L;while(b-a>1){const m=(a+b)>>1;tab[m]<=y?a=m:b=m}return L*(a+(y-tab[a])/((tab[b]-tab[a])||1))/600};
  // Der Stift ist auch ein Griff: ziehen scrollt die Seite wie ein Rollbalken.
  const griff=document.getElementById("stiftGriff");
  if(griff){let y0=0,s0=0;
    const max=()=>document.documentElement.scrollHeight-innerHeight;
    griff.addEventListener("pointerdown",e=>{if(e.button) return;e.preventDefault();griff.setPointerCapture(e.pointerId);y0=e.clientY;s0=scrollY;griff.classList.add("zieht");zeichne()});
    griff.addEventListener("pointermove",e=>{if(!griff.classList.contains("zieht")) return;
      scrollTo({top:Math.max(0,Math.min(max(),s0+(e.clientY-y0)/weg()*max())),behavior:"instant"})});
    const los=()=>{griff.classList.remove("zieht");zeichne()};
    griff.addEventListener("pointerup",los);griff.addEventListener("pointercancel",los);griff.addEventListener("lostpointercapture",los)}
  const baue=()=>{const W=main.clientWidth,H=main.offsetHeight,mt=main.getBoundingClientRect().top+scrollY;svg.setAttribute("viewBox",`0 0 ${W} ${H}`);
    // Die Linie bleibt im linken Rand (neben der roten Randlinie) und schlängelt sich leicht; erst am Ende biegt sie zum Textmarker ab.
    const wr=document.querySelector(".wrap").getBoundingClientRect(),rand=Math.max(20,wr.left),xa=rand*.3,xb=rand*.72,mtop=main.getBoundingClientRect();
    const secs=[...main.querySelectorAll(":scope>section")];const pts=[];
    secs.forEach((s,i)=>{const r=s.getBoundingClientRect(),top=r.top+scrollY-mt;pts.push([i%2?xb:xa,top+30],[i%2?xa:xb,top+r.height*.6])});
    const ziel=marker.getBoundingClientRect(),panel=marker.closest(".wrap").getBoundingClientRect();
    pts.push([Math.max(4,panel.left-mtop.left-6),ziel.top+scrollY-mt+ziel.height*.5]);
    // weiche Kurve mit leichtem Zittern wie von Hand
    let d=`M${pts[0][0]},${pts[0][1]}`;
    for(let i=1;i<pts.length;i++){const[a0,b0]=pts[i-1],[a1,b1]=pts[i],my=(b0+b1)/2,w=Math.sin(i*1.7)*14;d+=` C${a0+w},${my} ${a1-w},${my} ${a1},${b1}`}
    pfad.setAttribute("d",d);L=pfad.getTotalLength();tab=[];for(let i=0,m=-1e9;i<=600;i++){m=Math.max(m,pfad.getPointAtLength(L*i/600).y);tab.push(m)}oben=mt;pfad.style.strokeDasharray=L;zeichne()};
  // Die Länge der Linie folgt dem Scrollweg: oben 0, ganz unten 100 %. So kommt der Stift sicher am Ende an.
  const zeichne=()=>{if(!L) return;const max=document.documentElement.scrollHeight-innerHeight,f=ruhig?1:Math.min(1,Math.max(0,max>0?scrollY/max:1));
    const l=ruhig||f>.985?L:laenge(scrollY+RAND+f*weg());pfad.style.strokeDashoffset=L-l;const p=pfad.getPointAtLength(l),q=pfad.getPointAtLength(l<6?l+6:l-6),vz=l<6?-1:1;
    const w=Math.atan2((p.y-q.y)*vz,(p.x-q.x)*vz)*180/Math.PI-90;spitze.setAttribute("transform",`translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) rotate(${(w*.35+20).toFixed(1)}) scale(${griff&&griff.classList.contains("zieht")?1.25:1})`);
    if(griff) griff.style.transform=`translate(${p.x.toFixed(1)}px,${(p.y-20).toFixed(1)}px)`;
    marker.classList.toggle("an",l>=L-1)};
  addEventListener("scroll",()=>requestAnimationFrame(zeichne),{passive:true});
  new ResizeObserver(()=>requestAnimationFrame(baue)).observe(main); addEventListener("load",baue); baue();
})();
})();
