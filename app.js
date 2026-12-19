// Aktien-Swipe: App-Logik (läuft nach data.js, data2.js und extra.js)
{
const I={
cloud:'<path d="M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 10.6 3.8 3.8 0 0 0 7 18z"/>',
chip:'<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4M10 10h4v4h-4z"/>',
car:'<path d="M3.5 14l2-5.5A2 2 0 0 1 7.4 7h9.2a2 2 0 0 1 1.9 1.5l2 5.5v4h-17zM3.5 14h17M6 18v2M18 18v2"/><circle cx="7.5" cy="16" r=".6"/><circle cx="16.5" cy="16" r=".6"/>',
bag:'<path d="M5 8h14l-1.2 12H6.2zM9 8V6.5a3 3 0 0 1 6 0V8"/>',
cup:'<path d="M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10.5h1a2.2 2.2 0 0 1 0 4.4h-1.2M8 3.5v2.5M11 3.5v2.5M14 3.5v2.5"/>',
card:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M6.5 14.5h4"/>',
shield:'<path d="M12 3l8 3v6c0 4.6-3.4 7.8-8 9-4.6-1.2-8-4.4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
pill:'<path d="M4.6 19.4a4 4 0 0 1 0-5.7l9.1-9.1a4 4 0 0 1 5.7 5.7l-9.1 9.1a4 4 0 0 1-5.7 0zM9.2 9.2l5.6 5.6"/>',
crane:'<path d="M3 21h18M7 21V4M7 4l13 4M7 4L4 8h3M7 8h13M17 8v5M15 13h4v3h-4zM7 12l4-4M7 16l4-4"/>',
bolt:'<path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12z"/>',
signal:'<path d="M5 20v-4M10 20v-8M15 20V8M20 20V4"/>',
play:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9v6l5-3z"/>',
mine:'<path d="M2.5 20L9 9l3.5 5.5L15 11l6.5 9zM9 9l1.6 4.2M15 11l1 3"/>',
gem:'<path d="M6.5 4h11L21 9l-9 11L3 9zM3 9h18M9.5 4L12 9l2.5-5M12 9v11"/>',
plane:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>'};
const SEC={
tech:["Software & Internet","#0a5cff","#fff","cloud"],
chip:["Halbleiter","#00a05a","#fff","chip"],
auto:["Autos & Fahrzeuge","#e6261f","#fff","car"],
retail:["Handel & Konsum","#ffb400","#111418","bag"],
food:["Essen & Trinken","#e6261f","#fff","cup"],
fin:["Banken & Zahlungen","#0a5cff","#fff","card"],
ins:["Versicherung","#0a5cff","#fff","shield"],
pharma:["Gesundheit","#00a05a","#fff","pill"],
ind:["Industrie, Bau & Immobilien","#ffb400","#111418","crane"],
energy:["Energie","#ffb400","#111418","bolt"],
tel:["Telekom","#e6261f","#fff","signal"],
media:["Medien & Gaming","#e6261f","#fff","play"],
lux:["Mode & Luxus","#111418","#fff","gem"],
travel:["Reisen & Logistik","#0a5cff","#fff","plane"],
raw:["Rohstoffe & Bergbau","#e6261f","#fff","mine"]};
const REG=[["all","Alle"],["de","Deutschland"],["eu","Europa"],["us","Nordamerika"],["asia","Asien"],["row","Weitere Länder"]];
const svg=(k,w)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w||1.8}" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
const BM={abo:"Abos & Software",ads:"Werbung",hw:"Geräte & Hardware",fee:"Provisionen & Gebühren",brand:"Markenprodukte",retail:"Handel",fin:"Zinsen & Kapital",ins:"Versicherungsbeiträge",mach:"Maschinen & Anlagen",raw:"Rohstoffe & Energie",ip:"Patente & Lizenzen",svc:"Dienstleistungen & Service",infra:"Netze, Infrastruktur & Mieten"};
const RC={de:"#e6261f",eu:"#0a5cff",us:"#00a05a",asia:"#ffb400",row:"#5b6270"};
const X=window.EXTRA||{};
const S=window.STOCKS.map(a=>{const s=SEC[a[4]],e=Object.assign({},X[a[0]]||{});if(!Array.isArray(e.sh)||e.sh.length!==a[6].length)e.sh=null;e.bm=(e.bm||[]).filter(k=>BM[k]);return{t:a[0],n:a[1],l:a[2],r:a[3],sk:a[4],s:s[0],c:s[1],f:s[2],ic:s[3],p:a[5],src:a[6],fz:a[7],m:a[8]===undefined?0:a[8],x:e}});
const BY=Object.fromEntries(S.map(x=>[x.t,x]));
const KEY="aktienSwipe.v2";
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const fmt=n=>Number(n).toLocaleString("de-DE");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let st=null;
try{st=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!st||!Array.isArray(st.queue)){
  st={reg:"all",sec:"all",seen:{},liked:[],hist:[],queue:null};
  try{const o=JSON.parse(localStorage.getItem("aktienSwipe.v1"));if(o&&Array.isArray(o.liked))st.liked=o.liked.map(k=>S[k]&&S[k].t).filter(Boolean),st.liked.forEach(t=>st.seen[t]=1)}catch(e){}
}
st.liked=st.liked.filter(t=>BY[t]);st.queue=(st.queue||[]).filter(t=>BY[t]);
st.notes=st.notes||{};st.quiz=st.quiz||{n:0,ok:0,streak:0,best:0};if(st.quiz.xp==null)st.quiz.xp=st.quiz.ok*10;st.quiz.rd=st.quiz.rd||{i:0,ok:0,xp:0};st.quiz.bestRd=st.quiz.bestRd||0;st.mode=st.mode==="quiz"?"quiz":"swipe";
const match=x=>(st.reg==="all"||x.r===st.reg)&&(st.sec==="all"||x.sk===st.sec);
const build=()=>{st.queue=shuffle(S.filter(x=>match(x)&&!(x.t in st.seen)).map(x=>x.t))};
if(!st.queue.length)build();else{const q=new Set(st.queue),ex=S.filter(x=>match(x)&&!(x.t in st.seen)&&!q.has(x.t)).map(x=>x.t);if(ex.length)st.queue=shuffle(st.queue.concat(ex))}
const $=i=>document.getElementById(i),deck=$("deck"),stage=$("stage");
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}if(typeof devDirty==="function")devDirty()};
const vars=x=>`--c:${x.c};--f:${x.f};--cc:${x.c==="#ffb400"?"#c98a00":x.c==="#111418"?"var(--ink)":x.c}`;
const pct=p=>p<3?"unter 5 %":`ca. ${p} %`;

const facts=x=>{const e=x.x,a=[e.g&&"Gegr. "+e.g,e.ma&&"ca. "+fmt(e.ma)+" Beschäftigte",e.hq,e.ix,e.dv===1?"zahlt Dividende":e.dv===0?"keine Dividende":""].filter(Boolean);
  return a.length?`<div class="facts">${a.map(v=>`<span>${esc(v)}</span>`).join("")}</div>`:""};
const srcItems=x=>x.src.map((r,k)=>{const p=x.x.sh?x.x.sh[k]:null;
  return`<li class="${k===x.m?"main":""}"><div><div class="row"><strong>${r[0]}</strong>${p!=null?`<em>${pct(p)}</em>`:""}</div>${p!=null?`<i class="bar"><b style="width:${Math.max(p,2)}%"></b></i>`:""}<span>${r[1]}</span></div></li>`}).join("");
const front=x=>`<div class="face front" style="${vars(x)}"><div class="band"><div class="ghost">${Array(25).fill(svg(x.ic,1.5)).join("")}</div><span class="tick">${x.t}</span><span class="flag">${x.l}</span><div class="hero">${svg(x.ic,1.6)}</div><span class="sect">${x.s}</span></div>
<div class="body"><h2>${x.n}</h2><p class="pitch">${x.p}</p><div class="hint"><span class="dots">${x.src.map(()=>"<i></i>").join("")}</span><span class="cn">${x.src.length} Einnahmequelle${x.src.length>1?"n":""}</span><span>Umdrehen ↻</span></div></div>
<div class="stamp yes">MERKEN</div><div class="stamp no">NÖ</div></div>`;
const back=x=>`<div class="face back" style="${vars(x)}"><div class="top"><small>${x.t} · ${x.s}</small><h3>So verdient ${x.n} Geld</h3></div>${facts(x)}
<ol class="srcs">${srcItems(x)}</ol>
<div class="foot">${x.fz}</div><button class="biob" data-bio="${x.t}">Mehr über ${x.n} <span>Live-Steckbrief ›</span></button></div>`;

let top=null,busy=false;
function stats(){
  const pool=S.filter(match),seen=pool.filter(x=>x.t in st.seen).length,pc=pool.length?seen/pool.length*100:0;
  $("sSeen").textContent=Object.keys(st.seen).length;$("sLike").textContent=st.liked.length;$("sLeft").textContent=st.queue.length;
  $("fill").style.width=pc+"%";$("fill").style.setProperty("--full",(pc?100/pc*100:100)+"%");$("stn").style.left=`clamp(10px,${pc}%,calc(100% - 10px))`;
}
function render(enter){
  deck.innerHTML="";
  const rest=st.queue.slice(0,3);
  if(!rest.length){
    const any=S.some(match);
    deck.innerHTML=`<div class="empty"><h2>${any?"Alles durchgewischt":"Keine Aktien in diesem Filter"}</h2><p>${any?"In diesem Filter gibt es nichts Neues mehr.":"Wähle eine andere Region oder Branche."}</p>${any?'<button class="btn" id="again">Diesen Filter nochmal zeigen</button>':""}</div>`;
    if(any)$("again").onclick=()=>{S.filter(match).forEach(x=>{if(!st.liked.includes(x.t))delete st.seen[x.t]});build();save();render(true)};
  }
  rest.slice().reverse().forEach((t,ri)=>{
    const x=BY[t],d=rest.length-1-ri,el=document.createElement("div");
    el.className="card";el.innerHTML=`<div class="inner">${front(x)}${back(x)}</div>`;
    el.style.zIndex=10-d;el.style.transform=`translateY(${d*16}px) scale(${1-d*.05})`;
    if(d===2||(enter&&d===rest.length-1&&d>0)||(enter&&rest.length===1)){el.classList.add("enter");requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.remove("enter")))}
    if(d)el.setAttribute("aria-hidden","true");else{el.tabIndex=0;el.setAttribute("role","button");el.setAttribute("aria-label",x.n+". Antippen zum Umdrehen")}
    deck.appendChild(el);
  });
  const last=deck.lastElementChild;top=last&&last.classList.contains("card")?last:null;
  if(top)bind(top);
  $("undo").disabled=!st.hist.length;
  list();stats();
}

/* Merkliste, Vergleich, Notizen */
const sel=new Set();
function list(){
  $("wn").textContent=st.liked.length;
  [...sel].forEach(t=>{if(!st.liked.includes(t))sel.delete(t)});
  if(st.lp0)Object.keys(st.lp0).forEach(t=>{if(!st.liked.includes(t))delete st.lp0[t]});
  // Zeitpunkt des Merkens (für den Verlauf seit dem Merken)
  st.la=st.la||{};Object.keys(st.la).forEach(t=>{if(!st.liked.includes(t))delete st.la[t]});st.liked.forEach(t=>{if(!st.la[t])st.la[t]=(st.lp0&&st.lp0[t]&&st.lp0[t].at)||Date.now()});
  $("watch").innerHTML=st.liked.length?st.liked.slice().reverse().map(t=>{const x=BY[t],nt=st.notes[t];
    return`<li><label class="cmp" title="Zum Vergleich auswählen"><input type="checkbox" data-c="${t}" ${sel.has(t)?"checked":""} ${!sel.has(t)&&sel.size>=3?"disabled":""} aria-label="${x.n} vergleichen"></label><button class="open" data-t="${t}" style="${vars(x)}"><span class="mi">${svg(x.ic,2)}</span><span><b>${x.n}</b><small>${x.t} · ${x.s}</small>${nt?`<small class="nt">„${esc(nt.length>60?nt.slice(0,60)+"…":nt)}“</small>`:""}</span></button>${LQ[t]?`<span class="pz ${LQ[t].change>0?"up":LQ[t].change<0?"dn":""}" title="Stand ${esc(clock(LQ[t].time))}">${esc(money(LQ[t].price,LQ[t].currency))}<small>${LQ[t].changePct!=null?esc(signed(LQ[t].changePct,1))+" %":""}</small>${sinceHTML(t)}</span>`:""}<button class="x" data-x="${t}" aria-label="${x.n} entfernen">✕</button></li>`}).join(""):`<li class="none">Nach rechts wischen, um Aktien zu merken.</li>`;
  const cb=$("cmpb");cb.disabled=sel.size<2;cb.textContent=sel.size>=2?`Vergleichen (${sel.size})`:"2–3 abhaken zum Vergleichen";
  analyze();
}
$("watch").onclick=e=>{
  const o=e.target.closest("[data-t]"),r=e.target.closest("[data-x]");
  if(r){st.liked=st.liked.filter(t=>t!==r.dataset.x);save();list();stats()}
  else if(o)openDetail(o.dataset.t);
};
$("watch").onchange=e=>{const c=e.target.closest("[data-c]");if(!c)return;c.checked?sel.add(c.dataset.c):sel.delete(c.dataset.c);list();const n=document.querySelector(`[data-c="${CSS.escape(c.dataset.c)}"]`);if(n)n.focus()};
let lastFocus=null;
function openOv(html,wide){lastFocus=document.activeElement;const sh=$("sheet");sh.className="sheet"+(wide?" "+(wide===true?"wide":wide):"");sh.innerHTML=`<button class="close" id="cl" aria-label="Schließen">✕</button>${html}`;$("ov").hidden=false;$("ov").scrollTop=0;$("cl").onclick=closeOv;$("cl").focus()}
const closeOv=()=>{$("ov").hidden=true;if(lastFocus&&lastFocus.isConnected)lastFocus.focus()};
$("ov").onclick=e=>{if(e.target===$("ov"))closeOv()};
function openDetail(t){
  const x=BY[t];
  openOv(`<div class="cardbox">${back(x)}</div><div class="notebox"><label for="note">Deine Notiz zu ${x.n}</label><textarea id="note" placeholder="Warum hast du sie gemerkt? Worauf willst du achten?">${esc(st.notes[t]||"")}</textarea><small>Wird automatisch in diesem Browser gespeichert.</small></div><div class="dacts"><button class="btn" id="dlike" aria-pressed="${st.liked.includes(t)}"></button></div><div class="sincebox" id="sincebox" hidden></div><div class="livebox" style="${vars(x)}"><button class="btn pri" data-live="${t}">Live-Kurs & News laden</button></div>`);
  const dl=$("dlike"),dlu=()=>{const on=st.liked.includes(t);dl.setAttribute("aria-pressed",on);dl.textContent=on?"♥ Gemerkt":"♡ Merken"};dlu();
  dl.onclick=()=>{if(st.liked.includes(t))st.liked=st.liked.filter(k=>k!==t);else{st.liked.push(t);st.seen[t]=1;st.queue=st.queue.filter(k=>k!==t)}save();list();stats();if(typeof renderFriends==="function")renderFriends();dlu();loadSince(t)};
  loadSince(t);
  $("note").oninput=e=>{const v=e.target.value;if(v.trim())st.notes[t]=v;else delete st.notes[t];save();list()};
}
function openCompare(){
  const xs=[...sel].map(t=>BY[t]).filter(Boolean);if(xs.length<2)return;
  const lab=(t,same)=>`<div class="lab">${t}${same?`<span class="same">${same}</span>`:""}</div>`;
  const cells=f=>xs.map(x=>{const v=f(x);return v?`<div class="v">${v}</div>`:`<div class="v nil">–</div>`}).join("");
  const allSame=f=>{const v=xs.map(f);return v[0]!=null&&v[0]!==""&&v.every(y=>y===v[0])};
  const best=(f,pick)=>{const v=xs.map(f).filter(y=>y!=null&&!isNaN(y));if(v.length<2||Math.min(...v)===Math.max(...v))return null;return pick(...v)};
  const year=x=>{const m=String(x.x.g||"").match(/\d{3,4}/);return m?+m[0]:null};
  const oldest=best(year,Math.min),most=best(x=>x.x.ma||null,Math.max);
  const bmAll=k=>xs.every(x=>x.x.bm.includes(k));
  const dv=x=>x.x.dv===1?"ja":x.x.dv===0?"nein":"";
  const hasLive=xs.some(x=>LQ[x.t]);
  const head=`<div class="cmh">${xs.map(x=>`<div class="cmhd" style="${vars(x)}">${svg(x.ic,1.8)}<span><b>${x.n}</b><small>${x.t}</small></span></div>`).join("")}</div>`;
  let h="";
  if(hasLive)h+=lab("Kurs (live)")+cells(x=>{const q=LQ[x.t];if(!q)return"";return`${esc(money(q.price,q.currency))}${q.changePct!=null?`<small class="${q.change>0?"up":q.change<0?"dn":""}">${esc(signed(q.changePct,1))} % heute</small>`:""}${sinceHTML(x.t)}`});
  h+=lab("Branche",allSame(x=>x.s)&&"gleich")+cells(x=>x.s);
  h+=lab("Geschäftsmodell",xs.some(x=>x.x.bm.some(bmAll))&&"Gemeinsamkeiten grün")+cells(x=>`<div class="bmc">${x.x.bm.map(k=>`<span class="${bmAll(k)?"both":""}">${BM[k]}</span>`).join("")}</div>`);
  const mainOf=x=>{if(x.m>=0)return x.m;const sh=x.x.sh;if(!sh)return-1;const mx=Math.max(...sh);return mx>=40?sh.indexOf(mx):-1};
  h+=lab("Haupteinnahmequelle")+cells(x=>{const m=mainOf(x);if(m<0)return"breit verteilt";const p=x.x.sh?x.x.sh[m]:null;return`${x.src[m][0]}${p!=null?`<small>${pct(p)} vom Umsatz</small>`:""}`});
  h+=lab("Gegründet")+cells(x=>x.x.g?`${esc(x.x.g)}${oldest!=null&&year(x)===oldest?`<br><span class="best">${xs.length>2?"am ältesten":"älter"}</span>`:""}`:"");
  h+=lab("Beschäftigte")+cells(x=>x.x.ma?`ca. ${fmt(x.x.ma)}${most!=null&&x.x.ma===most?`<br><span class="best">${xs.length>2?"die meisten":"mehr"}</span>`:""}`:"");
  h+=lab("Sitz",allSame(x=>x.l)&&"gleiches Land")+cells(x=>x.x.hq?`${esc(x.x.hq)}<small>${x.l}</small>`:x.l);
  h+=lab("Index")+cells(x=>x.x.ix?esc(x.x.ix):"");
  h+=lab("Dividende",allSame(dv)&&"gleich")+cells(dv);
  h+=lab("So verteilt sich der Umsatz")+cells(x=>`<ol class="mix" style="${vars(x)}">${x.src.map((r,k)=>{const p=x.x.sh?x.x.sh[k]:null;return`<li class="${k===x.m?"main":""}">${r[0]}${p!=null?` <em>${pct(p)}</em><i><b style="width:${Math.max(p,2)}%"></b></i>`:""}</li>`}).join("")}</ol>`);
  h+=lab("Kurz gesagt")+cells(x=>`<div class="fz">${x.fz}</div>`);
  if(xs.some(x=>st.notes[x.t]))h+=lab("Deine Notizen")+cells(x=>st.notes[x.t]?`<div class="cnote">${esc(st.notes[x.t])}</div>`:"");
  openOv(`<div style="--n:${xs.length}"><div class="cmtop"><h2 class="ch">Vergleich</h2>${head}</div><div class="cmpt">${h}</div></div><p class="disc">Zahlen gerundet, aus Modellwissen (Stand ca. 2024/25), nicht geprüft. Keine Anlageberatung.</p>`,"wide cmpw full");
}
$("cmpb").onclick=openCompare;
/* Suche über alle Firmen */
const norm=v=>String(v).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function openSearch(){
  openOv(`<h2 class="ch">Firma suchen</h2><input id="sq" class="sq" type="search" enterkeyhint="search" placeholder="Name, Kürzel, Branche oder Land" autocomplete="off" aria-label="Suchbegriff"><p class="disc" id="sinfo"></p><ul class="srl" id="srl"></ul>`,"wide srw full");
  const q=$("sq"),run=()=>{const v=norm(q.value.trim());
    const hits=v?S.map(x=>{const n=norm(x.n),tk=norm(x.t);const sc=tk===v?0:n.startsWith(v)?1:n.split(/[\s\-&.]+/).some(w=>w.startsWith(v))?2:n.includes(v)||tk.startsWith(v)?3:norm(x.s).includes(v)||norm(x.l).includes(v)?4:9;return[sc,x]}).filter(h=>h[0]<9).sort((a,b)=>a[0]-b[0]||a[1].n.localeCompare(b[1].n,"de")).map(h=>h[1]):[];
    $("sinfo").textContent=v?(hits.length?`${hits.length} Treffer`:"Nichts gefunden. Versuch es mit einem anderen Begriff."):`${S.length} Firmen im Stapel. Tippe einen Namen ein, z. B. Tesla oder Allianz.`;
    $("srl").innerHTML=hits.slice(0,40).map(x=>`<li><button data-sr="${x.t}" style="${vars(x)}"><span class="mi">${svg(x.ic,2)}</span><span><b>${x.n}</b><small>${x.t} · ${x.s} · ${x.l}</small></span>${st.liked.includes(x.t)?`<em class="lk">♥</em>`:""}</button></li>`).join("")};
  q.oninput=run;run();setTimeout(()=>q.focus(),50);
}
$("srchb").onclick=openSearch;
$("copy").onclick=async e=>{const b=e.currentTarget,txt=st.liked.map(t=>`${BY[t].n} (${t})${st.notes[t]?" – "+st.notes[t].replace(/\s+/g," "):""}`).join("\n");try{await navigator.clipboard.writeText(txt||"Merkliste ist leer");b.textContent="Kopiert ✓"}catch(err){b.textContent="Kopieren nicht möglich"}setTimeout(()=>b.textContent="Liste kopieren",1800)};
let armed=false;
$("reset").onclick=e=>{const b=e.currentTarget;if(!armed){armed=true;b.textContent="Wirklich? Nochmal tippen";setTimeout(()=>{armed=false;b.textContent="Alles neu starten"},3000);return}
  armed=false;b.textContent="Alles neu starten";Object.assign(st,{seen:{},liked:[],hist:[],queue:[]});sel.clear();build();save();render(true)};

/* Auswertung */
function bars(rows,total){return rows.map(([l,n,c])=>`<div class="brow"><span>${l}</span><i><b style="width:${n/total*100}%;background:${c}"></b></i><em>${n}</em></div>`).join("")}
function count(arr,key){const m=new Map();arr.forEach(x=>{const k=key(x);(Array.isArray(k)?k:[k]).forEach(v=>v&&m.set(v,(m.get(v)||0)+1))});return[...m].sort((a,b)=>b[1]-a[1])}
function analyze(){
  const L=st.liked.map(t=>BY[t]),n=L.length,el=$("anb");
  if(!n){el.innerHTML=`<p class="empty2">Merke dir ein paar Aktien. Dann siehst du hier, wie deine Auswahl nach Branche, Region und Geschäftsmodell verteilt ist.</p>`;return}
  const secs=count(L,x=>x.sk),regs=count(L,x=>x.r),bms=count(L,x=>x.x.bm);
  const [ts,tn]=secs[0],share=Math.round(tn/n*100);
  const missing=Object.keys(SEC).filter(k=>!secs.some(s=>s[0]===k)).map(k=>SEC[k][0]);
  const dvK=L.filter(x=>x.x.dv!=null),dv=dvK.filter(x=>x.x.dv===1).length;
  const ys=L.filter(x=>x.x.g).map(x=>new Date().getFullYear()-x.x.g),age=ys.length?Math.round(ys.reduce((a,b)=>a+b,0)/ys.length):null;
  const oldest=L.filter(x=>x.x.g).sort((a,b)=>a.x.g-b.x.g)[0];
  let ins=n>=3&&secs.length>1&&secs[1][1]===tn?`Breit gestreut: ${secs.length} Branchen bei ${n} Aktien.`:`${share} % deiner Merkliste ${tn===1?"ist":"sind"} <b>${SEC[ts][0]}</b>.`;
  if(bms.length)ins+=` Häufigstes Geschäftsmodell: <b>${BM[bms[0][0]]}</b>.`;
  if(n>=3&&missing.length)ins+=` Noch gar nicht dabei: ${missing.slice(0,4).join(", ")}${missing.length>4?" und weitere":""}.`;
  el.innerHTML=`<p class="ins">${ins}</p>
<div class="kpis"><div><b>${n}</b>Aktien</div><div><b>${dvK.length?dv+"/"+dvK.length:"–"}</b>zahlen Dividende</div><div><b>${age!=null?age:"–"}</b>Jahre Ø Firmenalter</div></div>
<div><h4>Nach Branche</h4>${bars(secs.slice(0,6).map(([k,c])=>[SEC[k][0],c,SEC[k][1]==="#111418"?"var(--ink)":SEC[k][1]]),n)}</div>
<div><h4>Nach Region</h4>${bars(regs.map(([k,c])=>[REG.find(r=>r[0]===k)[1],c,RC[k]]),n)}</div>
${bms.length?`<div><h4>Nach Geschäftsmodell</h4>${bars(bms.slice(0,6).map(([k,c])=>[BM[k],c,"var(--blue)"]),n)}</div>`:""}
${oldest?`<p class="small">Älteste Firma: ${oldest.n} (gegründet ${oldest.x.g}).</p>`:""}`;
}

/* Wischen */
function go(dir){
  if(!top||busy)return;busy=true;
  const t=st.queue[0];
  top.style.transition="transform .4s ease-in,opacity .4s";
  top.style.transform=`translateX(${dir*150}%) rotate(${dir*28}deg)`;top.style.opacity="0";
  stage.classList.remove("y","n");stage.classList.add(dir>0?"y":"n");
  if(dir>0&&!st.liked.includes(t))st.liked.push(t);
  try{navigator.vibrate&&navigator.vibrate(dir>0?14:8)}catch(e){}
  st.seen[t]=dir>0?1:0;if(st.met)st.met.sw++;st.hist.push([t,dir>0]);if(st.hist.length>50)st.hist.shift();st.queue.shift();save();
  setTimeout(()=>{busy=false;stage.classList.remove("y","n");render(true)},320);
}
$("yes").onclick=()=>go(1);$("no").onclick=()=>go(-1);
$("undo").onclick=()=>{const h=st.hist.pop();if(!h)return;const[t,like]=h;delete st.seen[t];if(like)st.liked=st.liked.filter(k=>k!==t);st.queue.unshift(t);save();render()};

/* Quiz */
let Q=null;
// Quiz: Level über Punkte, Runden zu je 10 Fragen, Fragetypen werden mit dem Level freigeschaltet
const LV=[[0,"Börsen-Neuling"],[60,"Einsteiger"],[160,"Mitleser"],[320,"Kenner"],[550,"Analyst"],[850,"Profi"],[1250,"Börsen-Fuchs"],[1800,"Börsen-Legende"]];
const RD=10;
const lvl=xp=>{let i=0;while(i<LV.length-1&&xp>=LV[i+1][0])i++;return i};
const PRAISE=["Richtig!","Genau!","Stark!","Sauber!","Volltreffer!","Bingo!","Spitze!"];
const others=(x,n,f)=>shuffle(S.filter(y=>y!==x&&(!f||f(y)))).slice(0,n);
const first=n=>n.split(/[\s-]/)[0].toLowerCase();
const isNum=t=>/^\d+$/.test(t);
const YN=ok=>shuffle([{t:"Ja",ok},{t:"Nein",ok:!ok}]).sort((a,b)=>a.t==="Ja"?-1:1);
// Jeder Typ: [Name, ab Level, Gewicht, Generator]. Generator gibt null zurück, wenn er für diese Aktie nicht passt.
const QT=[
 ["land",0,3,x=>{if(/\/|Lateinamerika/.test(x.l))return null;const ls=shuffle([...new Set(S.map(y=>y.l).filter(l=>l!==x.l&&!/\/|Lateinamerika/.test(l)))]).slice(0,2);
   return{q:`Aus welchem Land kommt ${x.n}?`,opts:shuffle([{t:x.l,ok:true},...ls.map(t=>({t,ok:false}))]),info:x.x.hq?`Der Hauptsitz ist in ${x.x.hq}.`:""}}],
 ["branche",0,3,x=>{const ss=shuffle(Object.keys(SEC).filter(k=>k!==x.sk)).slice(0,2);
   return{q:`In welcher Branche ist ${x.n} unterwegs?`,opts:shuffle([{t:x.s,ok:true},...ss.map(k=>({t:SEC[k][0],ok:false}))]),info:x.p}}],
 ["kuerzel",0,2,x=>{if(isNum(x.t))return null;
   return{hide:"kuerzel",q:`Welche Firma handelt an der Börse unter dem Kürzel ${x.t}?`,opts:shuffle([{t:x.n,ok:true},...others(x,2,y=>y.sk!==x.sk).map(y=>({t:y.n,ok:false}))]),info:`${x.t} steht für ${x.n}.`}}],
 ["dividende",0,1,x=>{if(x.x.dv!==0&&x.x.dv!==1)return null;
   return{q:`Zahlt ${x.n} seinen Aktionären eine Dividende?`,opts:YN(x.x.dv===1),info:x.x.dv===1?"Ein Teil des Gewinns wird regelmäßig ausgeschüttet.":"Der Gewinn wird lieber ins Wachstum gesteckt."}}],
 ["desc",1,3,x=>{const right=x.src[x.m>=0?x.m:Math.floor(Math.random()*x.src.length)];
   return{q:`Womit verdient ${x.n} Geld?`,opts:shuffle([{t:right[1],ok:true},...others(x,2,y=>y.sk!==x.sk).map(y=>({t:pick(y.src)[1],ok:false}))])}}],
 ["wer",1,3,x=>{if(x.p.toLowerCase().includes(first(x.n)))return null;
   return{hide:"wer",q:`„${x.p.replace(/\.$/,"")}“ – wer ist gemeint?`,opts:shuffle([{t:x.n,ok:true},...others(x,2,y=>y.sk!==x.sk&&y.r===x.r).map(y=>({t:y.n,ok:false}))])}}],
 ["stimmt",1,2,x=>{const ok=Math.random()<.5,src=ok?pick(x.src):pick(others(x,1,y=>y.sk!==x.sk)[0].src);
   return{q:`Stimmt das? ${x.n} verdient Geld mit: ${src[0]} – ${src[1].replace(/\.$/,"")}.`,opts:YN(ok),info:ok?"":`Stattdessen: ${x.src.map(s=>s[0]).join(", ")}.`}}],
 ["aelter",1,2,x=>{if(!x.x.g)return null;const y=others(x,1,y=>y.x.g&&Math.abs(y.x.g-x.x.g)>=20)[0];if(!y)return null;const a=x.x.g<y.x.g?x:y;
   return{duel:[x,y],q:"Welche Firma ist älter?",opts:shuffle([x,y]).map(z=>({t:z.n,ok:z===a})),info:`${x.n}: gegründet ${x.x.g} · ${y.n}: gegründet ${y.x.g}.`}}],
 ["main",2,3,x=>{if(x.m<0||x.src.length<2)return null;const o=shuffle(x.src.map((s,i)=>i).filter(i=>i!==x.m)).slice(0,2);
   return{q:`Was ist die größte Einnahmequelle von ${x.n}?`,opts:shuffle([x.m,...o]).map(i=>({t:x.src[i][0],ok:i===x.m})),info:x.x.sh?`${x.src[x.m][0]}: ${pct(x.x.sh[x.m])} vom Umsatz.`:""}}],
 ["bm",2,2,x=>{if(!x.x.bm.length)return null;const w=shuffle(Object.keys(BM).filter(k=>!x.x.bm.includes(k))).slice(0,2);
   return{q:`Welches Geschäftsmodell passt am besten zu ${x.n}?`,opts:shuffle([x.x.bm[0],...w]).map(k=>({t:BM[k],ok:k===x.x.bm[0]})),info:`Alle Merkmale: ${x.x.bm.map(k=>BM[k]).join(", ")}.`}}],
 ["mehr",2,2,x=>{if(!x.x.ma)return null;const y=others(x,1,y=>y.x.ma&&Math.max(y.x.ma,x.x.ma)/Math.min(y.x.ma,x.x.ma)>=3)[0];if(!y)return null;const a=x.x.ma>y.x.ma?x:y;
   return{duel:[x,y],q:"Welche Firma hat mehr Beschäftigte?",opts:shuffle([x,y]).map(z=>({t:z.n,ok:z===a})),info:`${x.n}: ca. ${fmt(x.x.ma)} · ${y.n}: ca. ${fmt(y.x.ma)}.`}}],
 ["sitz",3,2,x=>{if(!x.x.hq)return null;const hs=shuffle([...new Set(S.filter(y=>y.x.hq&&y.x.hq!==x.x.hq&&y.l===x.l).map(y=>y.x.hq))]);
   if(hs.length<2)S.forEach(y=>{if(y.x.hq&&y.x.hq!==x.x.hq&&!hs.includes(y.x.hq))hs.push(y.x.hq)});
   return{q:`Wo hat ${x.n} seinen Hauptsitz?`,opts:shuffle([{t:x.x.hq,ok:true},...shuffle(hs.slice(0,6)).slice(0,2).map(t=>({t,ok:false}))])}}],
];
function quizPool(){const z=st.quiz;if(z.src==="list"){const l=st.liked.map(t=>BY[t]).filter(Boolean);if(l.length>=3)return l}return S.filter(match)}
function newQ(){
  const z=st.quiz;
  if(z.rd.i>=RD){Q={sum:true,a:1};renderQuiz();return}
  const pool=quizPool();if(!pool.length){Q=null;renderQuiz();return}
  const L=lvl(z.xp),types=QT.filter(t=>t[1]<=L),last=Q&&Q.ty;
  for(let tries=0;tries<40;tries++){
    let x=pick(pool);if(Q&&Q.x===x&&pool.length>1)continue;
    // Gewichtetes Ziehen; leichte Typen werden mit steigendem Level seltener, aber nie ganz verdrängt
    const w=types.map(t=>t[0]===last?0:t[2]*(t[1]===0&&L>=3?.5:1)),sum=w.reduce((a,b)=>a+b,0);let r=Math.random()*sum,k=0;while(r>w[k]){r-=w[k];k++}
    const t=types[k],g=t[3](x);
    if(g&&g.opts.length>=2&&new Set(g.opts.map(o=>o.t)).size===g.opts.length){Q={x,ty:t[0],...g,a:null};renderQuiz();return}
  }
  Q=null;renderQuiz();
}
function quizHead(){
  const z=st.quiz,L=lvl(z.xp),lo=LV[L][0],hi=L<LV.length-1?LV[L+1][0]:lo,w=hi>lo?Math.round((z.xp-lo)/(hi-lo)*100):100;
  const canList=st.liked.length>=3;
  return `<div class="qtop"><div class="qlv"><div class="qlvt"><b>Level ${L+1} · ${LV[L][1]}</b><span>${z.xp} Punkte${hi>lo?` · noch ${hi-z.xp} bis Level ${L+2}`:""}</span></div><i class="qxp"><b style="width:${w}%"></b></i></div>
<div class="qchips"><span>Runde <b>${Math.min(z.rd.i+(Q&&Q.a===null&&!Q.sum?1:0),RD)}/${RD}</b></span><span>Serie <b>${z.streak}</b></span><span class="rk">Rekord <b>${z.best}</b></span>
<span class="qsrc" role="group" aria-label="Fragen über"><button data-qs="all" aria-pressed="${z.src!=="list"}">Alle</button><button data-qs="list" aria-pressed="${z.src==="list"}" ${canList?"":`disabled title="Merke dir mindestens 3 Aktien"`}>Merkliste</button></span></div></div>`;
}
function renderQuiz(){
  const z=st.quiz,el=$("quiz");
  if(Q&&Q.sum){const n=z.rd.ok,stars=n>=9?3:n>=7?2:n>=4?1:0,best=n>z.bestRd;
    const msg=n===RD?"Perfekte Runde!":n>=8?"Richtig stark!":n>=6?"Gut gemacht!":n>=4?"Solide – du lernst dazu.":"Jede Runde macht dich schlauer.";
    el.innerHTML=quizHead()+`<div class="qcard qsum"><div class="qbody"><div class="stars" aria-label="${stars} von 3 Sternen">${[1,2,3].map(i=>`<span class="${i<=stars?"on":""}">★</span>`).join("")}</div>
<h2>${msg}</h2><p class="big2"><b>${n}</b> von ${RD} richtig</p><p class="small">+${z.rd.xp} Punkte in dieser Runde${best?" · neue Bestleistung!":z.bestRd?` · Bestleistung: ${z.bestRd} von ${RD}`:""}</p></div></div>
<div class="qnav"><button class="btn pri" id="qround">Neue Runde starten →</button><button class="btn" id="qduel">Freund herausfordern</button></div>`;
    $("qduel").onclick=()=>openDuel(newSeed());
    $("qround").onclick=()=>{z.bestRd=Math.max(z.bestRd||0,n);z.rd={i:0,ok:0,xp:0};save();Q=null;newQ()};return}
  if(!Q){el.innerHTML=quizHead()+`<div class="empty2">Keine Aktien in diesem Filter.</div>`;return}
  const x=Q.x,done=Q.a!==null,liked=st.liked.includes(x.t);
  let head;
  if(Q.duel&&!done)head=`<div class="qhead duel">${svg("gem",1.8)}<div><small>Duell</small><h2>${Q.q}</h2></div></div>`;
  else if(Q.hide&&!done)head=`<div class="qhead">${svg(x.ic,1.8)}<div><small>${Q.hide==="kuerzel"?"Börsenkürzel":`${x.s} · ${x.l}`}</small><h2>${Q.hide==="kuerzel"?x.t:"Wer bin ich?"}</h2></div></div>`;
  else head=`<div class="qhead">${svg(x.ic,1.8)}<div><small>${x.t} · ${x.s} · ${x.l}</small><h2>${x.n}</h2></div></div>`;
  let res="";
  if(done){const ok=Q.opts[Q.a].ok,c=Q.opts.find(o=>o.ok);
    const top=ok?`<b class="ok">${Q.praise}</b>${z.streak>=3?` <span class="streak">${z.streak} in Folge!</span>`:""}`:`<b class="bad">Knapp daneben.</b> Richtig: ${c.t.replace(/\.$/,"")}.`;
    const NEW={desc:"Womit verdient …?",wer:"Wer bin ich?",stimmt:"Stimmt das?",aelter:"Duelle",main:"Größte Einnahmequelle",bm:"Geschäftsmodelle",mehr:"Duelle",sitz:"Hauptsitz"};
    const unl=Q.up!=null?[...new Set(QT.filter(t=>t[1]===Q.up).map(t=>NEW[t[0]]))]:[];
    const up=Q.up!=null?`<div class="lvup">Level ${Q.up+1} erreicht: <b>${LV[Q.up][1]}</b>${unl.length?`<br><small>Neu freigeschaltet: ${unl.join(", ")}</small>`:""}</div>`:"";
    res=up+`<div class="qres" role="status">${top}${Q.info?`<br>${Q.info}`:""}<br><span class="fz">${Q.duel?"":x.fz}</span></div>`}
  el.innerHTML=quizHead()+`<div class="qcard${done?(Q.opts[Q.a].ok?" good":" miss"):""}" style="${Q.duel&&!done?"--c:var(--night);--f:#fff":vars(x)}">${head}
<div class="qbody">${Q.duel&&!done?"":`<h3>${Q.q}</h3>`}<div class="opts${Q.opts.length===2?" two":""}">${Q.opts.map((o,i)=>`<button class="opt${done&&o.ok?" ok":""}${done&&i===Q.a&&!o.ok?" bad":""}" data-o="${i}" ${done?"disabled":""}><b>${i+1}</b> ${o.t}</button>`).join("")}</div>${res}</div></div>
<div class="qnav">${done?`<button class="btn" id="qcard">Karte ansehen</button><button class="btn" id="qlive">Live</button><button class="btn" id="qlike">${liked?"Gemerkt ✓":"♥ Merken"}</button><button class="btn pri" id="qnext">${z.rd.i>=RD?"Runde auswerten →":"Nächste Frage →"}</button>`:`<button class="btn" id="qskip">Überspringen</button>`}</div>`;
  if(done){$("qnext").onclick=newQ;$("qcard").onclick=()=>openDetail(x.t);$("qlive").onclick=()=>openLive(x.t);$("qlike").onclick=()=>{if(!st.liked.includes(x.t)){st.liked.push(x.t);st.seen[x.t]=1;st.queue=st.queue.filter(t=>t!==x.t)}else st.liked=st.liked.filter(t=>t!==x.t);save();list();stats();renderQuiz();$("qlike").focus()}}
  else $("qskip").onclick=newQ;
}
$("quiz").onclick=e=>{
  const s=e.target.closest("[data-qs]");if(s){st.quiz.src=s.dataset.qs;save();Q=null;newQ();return}
  const b=e.target.closest("[data-o]");if(b)answer(+b.dataset.o)};
function answer(i){
  if(!Q||Q.a!==null||Q.sum)return;Q.a=i;const z=st.quiz,ok=Q.opts[i].ok;
  const L0=lvl(z.xp);z.n++;z.rd.i++;if(st.met)st.met.q++;
  if(ok){z.ok++;z.streak++;z.best=Math.max(z.best,z.streak);const pts=10+(z.streak>=3?5:0);z.xp+=pts;z.rd.ok++;z.rd.xp+=pts;Q.praise=pick(PRAISE)+` +${pts}`}
  else z.streak=0;
  const L1=lvl(z.xp);if(L1>L0)Q.up=L1;
  save();renderQuiz();$("qnext").focus();
}
function setMode(m){
  st.mode=m;stage.dataset.m=m;if(st.tab!=="list"&&st.tab!=="stats"&&st.tab!=="friends")setTabUI(m);document.querySelectorAll("[data-m]").forEach(b=>b.tagName==="BUTTON"&&b.setAttribute("aria-pressed",b.dataset.m===m));
  if(m==="quiz"&&!Q)newQ();save();requestAnimationFrame(fitDeck);
}
$("mode").onclick=e=>{const b=e.target.closest("button[data-m]");if(b)setMode(b.dataset.m)};

addEventListener("keydown",e=>{
  if(!$("ov").hidden){if(e.key==="Escape")closeOv();return}
  if(e.target.closest&&e.target.closest("aside,.filters,textarea"))return;
  if(st.mode==="quiz"){if(/^[1-3]$/.test(e.key)&&Q&&Q.a===null&&Q.opts[+e.key-1])answer(+e.key-1);else if((e.key==="n"||e.key==="ArrowRight")&&Q&&Q.a!==null)newQ();return}
  if(e.key==="ArrowRight")go(1);else if(e.key==="ArrowLeft")go(-1);
  else if((e.key===" "||e.key==="Enter")&&top&&!(document.activeElement instanceof HTMLButtonElement)){e.preventDefault();top.classList.toggle("flip")}});

const refilter=()=>{build();save();render(true);if(st.mode==="quiz")newQ()};
$("regions").innerHTML=REG.map(r=>`<button class="chip" data-r="${r[0]}" aria-pressed="${st.reg===r[0]}">${r[1]}</button>`).join("");
$("regions").onclick=e=>{const b=e.target.closest("[data-r]");if(!b)return;st.reg=b.dataset.r;document.querySelectorAll("[data-r]").forEach(c=>c.setAttribute("aria-pressed",c===b));refilter()};
$("sector").innerHTML=`<option value="all">Alle Branchen</option>`+Object.entries(SEC).sort((a,b)=>a[1][0].localeCompare(b[1][0],"de")).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join("");
$("sector").value=st.sec;
$("sector").onchange=e=>{st.sec=e.target.value;refilter()};

function bind(el){
  let sx=0,sy=0,dx=0,dy=0,down=false,t0=0,maxd=0;
  const yes=el.querySelector(".stamp.yes"),no=el.querySelector(".stamp.no");
  // Fingerwackeln bis 12px zählt noch als Tippen (Umdrehen); erst danach bewegt sich die Karte.
  // Auf der Rückseite dreht nur ein kurzes, ruhiges Antippen zurück: Ziehen, Wischen oder langes Drücken lassen sie offen.
  let moving=false;
  el.addEventListener("pointerdown",e=>{if(busy||e.target.closest("[data-bio]"))return;down=true;moving=false;sx=e.clientX;sy=e.clientY;dx=dy=0;t0=performance.now();maxd=0;el.setPointerCapture(e.pointerId)});
  el.addEventListener("pointermove",e=>{if(!down)return;dx=e.clientX-sx;dy=e.clientY-sy;maxd=Math.max(maxd,Math.hypot(dx,dy));
    if(!moving&&maxd>12)moving=true;
    if(moving){el.classList.add("drag");el.style.transform=`translate(${dx}px,${dy*.3}px) rotate(${dx/18}deg)`;
      const a=Math.min(Math.abs(dx)/110,1);yes.style.opacity=dx>0?a:0;no.style.opacity=dx<0?a:0;
      stage.classList.toggle("y",dx>40);stage.classList.toggle("n",dx<-40)}});
  const end=e=>{if(!down)return;down=false;el.classList.remove("drag");
    if(!moving){if(e.type==="pointerup"&&(!el.classList.contains("flip")||(maxd<8&&performance.now()-t0<400)))el.classList.toggle("flip");return}
    if(e.type==="pointercancel")dx=0;
    if(Math.abs(dx)>110)go(dx>0?1:-1);
    else{el.style.transform="";yes.style.opacity=no.style.opacity=0;stage.classList.remove("y","n")}};
  el.addEventListener("pointerup",end);el.addEventListener("pointercancel",end);
}
/* Live-Daten über den eigenen Mini-Dienst */
const YS={"BRK.B":"BRK-B","MRK US":"MRK","TUI":"TUI1.DE","SHA":"SHA0.DE",
MC:"MC.PA",ASML:"ASML.AS","NOVO B":"NOVO-B.CO",NESN:"NESN.SW",NOVN:"NOVN.SW",ROG:"ROG.SW",ULVR:"ULVR.L",SHEL:"SHEL.L",OR:"OR.PA",RMS:"RMS.PA",RACE:"RACE.MI",ITX:"ITX.MC",SU:"SU.PA",DG:"DG.PA",AZN:"AZN.L",RYA:"RYA.IR",HEIA:"HEIA.AS",LISN:"LISN.SW",AIR:"AIR.PA",SAN:"SAN.PA",GSK:"GSK.L",ABBN:"ABBN.SW",UBSG:"UBSG.SW",ZURN:"ZURN.SW",CFR:"CFR.SW",UHR:"UHR.SW",HSBA:"HSBA.L",BP:"BP.L",TTE:"TTE.PA",ENEL:"ENEL.MI",IBE:"IBE.MC",SAF:"SAF.PA",RR:"RR.L",DGE:"DGE.L",ABI:"ABI.BR",RI:"RI.PA",ADYEN:"ADYEN.AS",NOKIA:"NOKIA.HE","ERIC-B":"ERIC-B.ST","VOLV-B":"VOLV-B.ST","ATCO-A":"ATCO-A.ST","MAERSK-B":"MAERSK-B.CO",VWS:"VWS.CO",DSV:"DSV.CO",STLAM:"STLAM.MI",REL:"REL.L",AD:"AD.AS",PHIA:"PHIA.AS",AI:"AI.PA",CS:"CS.PA",KER:"KER.PA",MONC:"MONC.MI",EL:"EL.PA",DSY:"DSY.PA",LOGN:"LOGN.SW",ORSTED:"ORSTED.CO",
BYD:"1211.HK",TSM:"2330.TW","005930":"005930.KS","7203":"7203.T","6758":"6758.T","7974":"7974.T","0700":"0700.HK",INFY:"INFY.NS",RELIANCE:"RELIANCE.NS","9984":"9984.T","6861":"6861.T","7267":"7267.T","9983":"9983.T","3690":"3690.HK","1810":"1810.HK","000660":"000660.KS","2317":"2317.TW",BHP:"BHP.AX"};
const ysym=x=>YS[x.t]||(x.r==="de"?x.t+".DE":x.t);
const LQ=st.lq||(st.lq={});
// Kurs beim ersten Live-Abruf nach dem Merken, für "seit ♥"
const LP0=st.lp0||(st.lp0={});
function setLQ(t,q){LQ[t]=Object.assign({at:Date.now()},q);if(st.liked.includes(t)&&!LP0[t]&&q.price!=null)LP0[t]={p:q.price,c:q.currency,at:Date.now()}}
const sinceHTML=t=>{const a=LP0[t],q=LQ[t];if(!a||!q||q.currency!==a.c||!a.p)return"";const d=(q.price/a.p-1)*100;return`<small class="since ${d>0.05?"up":d<-0.05?"dn":""}" title="Seit dem ersten Kursabruf nach dem Merken am ${esc(new Date(a.at).toLocaleDateString("de-DE"))}">seit ♥ ${esc(signed(d,1))} %</small>`};
// Nur Protokoll und Host verwenden, falls jemand eine Adresse mit Pfad (z. B. /news?...) einträgt
const baseUrl=v=>{try{const u=new URL(v);return u.protocol==="https:"||u.hostname==="localhost"?u.origin:""}catch(e){return""}};
const liveUrl=()=>baseUrl(st.liveUrl||"");
async function api(path){
  const base=liveUrl();if(!base)throw new Error("setup");
  let r;try{r=await fetch(base+path)}catch(e){throw new Error("Keine Verbindung zum Live-Dienst. Prüfe die Adresse in den Einstellungen und deine Internetverbindung.")}
  let d=null;try{d=await r.json()}catch(e){}
  if(!r.ok)throw new Error((d&&d.error)||"Live-Dienst antwortet mit Fehler "+r.status);
  return d;
}
const money=(v,c)=>{if(v==null||isNaN(v))return"–";try{return new Intl.NumberFormat("de-DE",{style:"currency",currency:c||"EUR",maximumFractionDigits:v<10?3:2}).format(v)}catch(e){return fmt(Math.round(v*100)/100)+" "+(c||"")}};
const signed=(v,d=2)=>(v>0?"+":v<0?"−":"±")+Math.abs(v).toLocaleString("de-DE",{minimumFractionDigits:d,maximumFractionDigits:d});
const ago=t=>{if(!t)return"";const m=Math.round((Date.now()-t)/60000);if(m<1)return"gerade eben";if(m<60)return`vor ${m} Min.`;const h=Math.round(m/60);if(h<24)return`vor ${h} Std.`;const d=Math.round(h/24);return d===1?"gestern":`vor ${d} Tagen`};
const clock=t=>t?new Date(t).toLocaleString("de-DE",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):"";
function sparkSVG(q){
  const a=q.spark||[];if(a.length<2)return"";
  const all=q.prev!=null?a.concat(q.prev):a,lo=Math.min(...all),hi=Math.max(...all),rg=hi-lo||1,W=300,H=64;
  const y=v=>(H-4-(v-lo)/rg*(H-8)).toFixed(1),pts=a.map((v,i)=>`${(i/(a.length-1)*W).toFixed(1)},${y(v)}`).join(" ");
  const col=q.change>=0?"var(--green)":"var(--red)";
  return`<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Kursverlauf des letzten Handelstags">${q.prev!=null?`<line x1="0" x2="${W}" y1="${y(q.prev)}" y2="${y(q.prev)}" stroke="var(--mut)" stroke-dasharray="4 4" stroke-width="1"/>`:""}<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
}
function quoteHTML(q){
  if(!q)return"";if(q.error)return`<p class="lerr">Kurs: ${esc(q.error)}</p>`;
  const cls=q.change>0?"up":q.change<0?"dn":"";
  return`<div class="lq"><div class="lp">${esc(money(q.price,q.currency))}</div>${q.change!=null?`<div class="lc ${cls}">${esc(signed(q.change))} (${esc(signed(q.changePct))} %)</div>`:""}</div>${sparkSVG(q)}<p class="lmeta">Stand ${esc(clock(q.time))}${q.exchange?" · "+esc(q.exchange):""} · Vortag gestrichelt · ggf. verzögert</p>`;
}
function newsHTML(n){
  if(!n)return"";if(n.error)return`<p class="lerr">News: ${esc(n.error)}</p>`;
  if(!n.items||!n.items.length)return`<p class="lmeta">Keine aktuellen News gefunden.</p>`;
  return`<ul class="news">${n.items.map(i=>`<li><a href="${esc(i.link)}" target="_blank" rel="noopener noreferrer">${esc(i.title)}</a><small>${esc(i.source||"")}${i.time?" · "+esc(ago(i.time)):""}</small></li>`).join("")}</ul>`;
}
const setupHTML=`<div class="lsetup"><b>Live-Dienst noch nicht eingerichtet.</b> Trage in den Einstellungen die Adresse deines Live-Dienstes ein.<button class="btn" data-open-settings>Einstellungen öffnen</button></div>`;
async function loadLive(t,box){
  const x=BY[t];if(!liveUrl()){box.innerHTML=setupHTML;return}
  box.innerHTML=`<p class="lmeta" role="status">Lade Kurs und News für ${esc(x.n)} …</p>`;
  const [q,n]=await Promise.all([api("/quote?s="+encodeURIComponent(ysym(x))).then(d=>d.quotes[ysym(x)]).catch(e=>({error:e.message})),api("/news?q="+encodeURIComponent(`"${x.n}" Aktie`)).catch(e=>({error:e.message}))]);
  if(q&&!q.error){setLQ(t,q);save();list()}
  if(!box.isConnected)return;
  box.innerHTML=`<div class="lhead"><h4>Kurs</h4><button class="btn sm" data-reload="${esc(t)}">Aktualisieren</button></div>${quoteHTML(q)}<h4>Börsennews</h4>${newsHTML(n)}<p class="disc">Kurse von Yahoo Finance, News über Google News, Bing oder Yahoo, abgerufen über deinen Live-Dienst. Keine Anlageberatung.</p>`;
}
function openLive(t){
  const x=BY[t];
  openOv(`<div class="livebox" style="${vars(x)}"><div class="qhead sm">${svg(x.ic,1.8)}<div><small>${esc(x.t)}${ysym(x)!==x.t?" · "+esc(ysym(x)):""} · ${esc(x.l)}</small><h3>${x.n} live</h3></div></div><div class="lbody" id="lbody"></div></div>`);
  loadLive(t,$("lbody"));
}
/* Live-Steckbrief: Wikipedia + Wikidata, direkt aus dem Browser (beide erlauben das), 7 Tage zwischengespeichert */
const BIO_KEY="aktienSwipe.bio",BIO_TTL=7*864e5;
const bioCache=()=>{try{return JSON.parse(localStorage.getItem(BIO_KEY))||{}}catch(e){return{}}};
function bioStore(t,d){const c=bioCache();c[t]={at:Date.now(),d};const ks=Object.keys(c).sort((a,b)=>c[b].at-c[a].at);ks.slice(80).forEach(k=>delete c[k]);try{localStorage.setItem(BIO_KEY,JSON.stringify(c))}catch(e){}}
const WD="https://www.wikidata.org/w/api.php?format=json&origin=*&";
async function getJSON(u,again){let r;try{r=await fetch(u)}catch(e){throw new Error("net")}
  if(r.status===429||r.status===503){if(!again){await new Promise(z=>setTimeout(z,1500));return getJSON(u,true)}throw new Error("busy")}
  if(!r.ok)throw new Error("http "+r.status);return r.json()}
const CUR={Q4916:"EUR",Q4917:"USD",Q25224:"GBP",Q8146:"JPY",Q25344:"CHF",Q39099:"CNY",Q31015:"HKD",Q202040:"KRW",Q208526:"TWD",Q80524:"INR",Q122922:"SEK",Q25417:"DKK",Q259502:"AUD",Q132643:"NOK",Q1104069:"CAD",Q173117:"BRL"};
const BIZ=new Set(["Q4830453","Q891723","Q6881511","Q783794","Q167037","Q2005696","Q219577","Q1589009","Q658255","Q18388277","Q1631111","Q270791"]);
const okClaims=(e,p)=>((e.claims||{})[p]||[]).filter(c=>c.rank!=="deprecated"&&c.mainsnak&&c.mainsnak.snaktype==="value");
const qTime=c=>{const q=c.qualifiers&&(c.qualifiers.P585||c.qualifiers.P580);const v=q&&q[0].datavalue&&q[0].datavalue.value.time;return v?+v.slice(1,5):0};
// Aktuelle Angaben: ohne Enddatum (P582), bevorzugte zuerst, jüngster Beginn zuerst
function curIds(e,p,n){const a=okClaims(e,p).filter(c=>!(c.qualifiers&&c.qualifiers.P582));const st=c=>{const q=c.qualifiers&&c.qualifiers.P580;const v=q&&q[0].datavalue&&q[0].datavalue.value.time;return v?+v.slice(1,5):0};
  return a.sort((x,y)=>(y.rank==="preferred")-(x.rank==="preferred")||st(y)-st(x)).map(c=>c.mainsnak.datavalue.value.id).filter(Boolean).slice(0,n)}
function bestClaim(e,p){const a=okClaims(e,p);if(!a.length)return null;const pr=a.filter(c=>c.rank==="preferred");const pool=pr.length?pr:a;return pool.slice().sort((x,y)=>qTime(y)-qTime(x))[0]}
const ids=(e,p,n=8)=>okClaims(e,p).map(c=>c.mainsnak.datavalue.value.id).filter(Boolean).filter((v,i,a)=>a.indexOf(v)===i).slice(0,n);
const normT=v=>String(v||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
function scoreEnt(e,x){
  let sc=0;const ex=okClaims(e,"P414");
  if(ex.length||okClaims(e,"P946").length)sc+=5;
  const tk=normT(x.t),ys=normT(ysym(x).split(".")[0]);
  if(ex.some(c=>((c.qualifiers||{}).P249||[]).some(q=>{const v=normT(q.datavalue&&q.datavalue.value);return v&&(v===tk||v===ys)})))sc+=6;
  if(ids(e,"P31",20).some(q=>BIZ.has(q)))sc+=2;
  if(okClaims(e,"P452").length)sc+=1;if(okClaims(e,"P1128").length)sc+=1;
  if((e.sitelinks||{}).dewiki)sc+=1;
  return sc;
}
async function findEntity(x){
  const pick=async lang=>{
    const sr=await getJSON(WD+"action=wbsearchentities&type=item&limit=7&language="+lang+"&uselang=de&search="+encodeURIComponent(x.n));
    const cand=(sr.search||[]).map(r=>r.id);if(!cand.length)return null;
    const en=await getJSON(WD+"action=wbgetentities&props=claims|sitelinks|labels|descriptions&languages=de|en&sitefilter=dewiki|enwiki&ids="+cand.join("|"));
    let best=null,bs=0;cand.forEach(id=>{const e=en.entities&&en.entities[id];if(!e||e.missing!==undefined)return;const v=scoreEnt(e,x);if(v>bs){bs=v;best=e}});
    return bs>=4?best:null};
  return await pick("de")||await pick("en");
}
const lbl=(L,id)=>{const e=L[id];if(!e||!e.labels)return"";return(e.labels.de||e.labels.en||{}).value||""};
async function fetchBio(x){
  const e=await findEntity(x);if(!e)throw new Error("notfound");
  const ref=[...ids(e,"P112",4),...curIds(e,"P159",1),...curIds(e,"P169",1),...ids(e,"P452",3),...ids(e,"P414",4),...ids(e,"P1716",10),...ids(e,"P1056",8),...ids(e,"P17",1)];
  const units=["P2139","P2295"].map(p=>{const c=bestClaim(e,p);const u=c&&c.mainsnak.datavalue.value.unit;return u&&u.split("/").pop()}).filter(u=>u&&u.startsWith("Q")&&!CUR[u]);
  const want=[...new Set([...ref,...units])];let L={};
  for(let i=0;i<want.length;i+=50){const r=await getJSON(WD+"action=wbgetentities&props=labels&languages=de|en&ids="+want.slice(i,i+50).join("|"));Object.assign(L,r.entities||{})}
  const names=(p,n)=>ids(e,p,n).map(q=>lbl(L,q)).filter(Boolean);
  const year=p=>{const c=bestClaim(e,p);const t=c&&c.mainsnak.datavalue.value.time;return t?+t.slice(1,5):null};
  const qty=p=>{const c=bestClaim(e,p);if(!c)return null;const v=c.mainsnak.datavalue.value;const u=(v.unit||"").split("/").pop();return{v:+v.amount,cur:CUR[u]||(u.startsWith("Q")?lbl(L,u):""),y:qTime(c)||null}};
  const str=p=>{const c=bestClaim(e,p);return c?String(c.mainsnak.datavalue.value):""};
  const brands=names("P1716",10);
  const d={q:e.id,desc:((e.descriptions||{}).de||(e.descriptions||{}).en||{}).value||"",
    founded:year("P571"),founders:names("P112",4),hq:lbl(L,curIds(e,"P159",1)[0])||"",ceo:lbl(L,curIds(e,"P169",1)[0])||"",
    ind:names("P452",3),ex:names("P414",4),emp:qty("P1128"),rev:qty("P2139"),inc:qty("P2295"),
    web:str("P856"),isin:str("P946"),brands:brands.length?brands:names("P1056",8),brandKind:brands.length?"Marken":"Produkte"};
  const sl=e.sitelinks||{},wl=sl.dewiki?["de",sl.dewiki.title]:sl.enwiki?["en",sl.enwiki.title]:null;
  if(wl){try{const w=await getJSON(`https://${wl[0]}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wl[1].replace(/ /g,"_"))}`);
    d.lang=wl[0];d.title=w.title||wl[1];d.ext=w.extract||"";d.img=w.thumbnail&&w.thumbnail.source||"";
    d.url=(w.content_urls&&(w.content_urls.mobile||w.content_urls.desktop)||{}).page||`https://${wl[0]}.wikipedia.org/wiki/${encodeURIComponent(wl[1].replace(/ /g,"_"))}`;
    if(!d.desc&&w.description)d.desc=w.description}catch(err){d.lang=wl[0];d.url=`https://${wl[0]}.wikipedia.org/wiki/${encodeURIComponent(wl[1].replace(/ /g,"_"))}`}}
  return d;
}
const big=(n,cur)=>{if(n==null||isNaN(n))return"";const a=Math.abs(n),f=(v,u)=>v.toLocaleString("de-DE",{maximumFractionDigits:v<100?1:0})+" "+u;
  const s=a>=1e12?f(n/1e12,"Bio."):a>=1e9?f(n/1e9,"Mrd."):a>=1e6?f(n/1e6,"Mio."):fmt(Math.round(n));return s+(cur?" "+cur:"")};
const safeUrl=u=>/^https?:\/\//i.test(u||"")?u:"";
const hostOf=u=>{try{return new URL(u).hostname.replace(/^www\./,"")}catch(e){return u}};
function bioHTML(x,d,at){
  const row=(k,v)=>v?`<dt>${k}</dt><dd>${v}</dd>`:"";
  const yr=q=>q&&q.y?` <small>(${q.y})</small>`:"";
  const web=safeUrl(d.web),wiki=safeUrl(d.url);
  return`${d.img||d.ext?`<div class="biointro">${d.img?`<img class="bioimg" src="${esc(safeUrl(d.img))}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:""}${d.ext?`<p>${esc(d.ext)}</p>`:""}</div>`:""}
<dl class="biofacts">${row("Gegründet",d.founded&&esc(d.founded))}${row("Gründer",d.founders.length&&esc(d.founders.join(", ")))}${row("Sitz",esc(d.hq))}${row("Chef/in",esc(d.ceo))}${row("Beschäftigte",d.emp&&"ca. "+esc(fmt(Math.round(d.emp.v)))+yr(d.emp))}${row("Umsatz",d.rev&&esc(big(d.rev.v,d.rev.cur))+yr(d.rev))}${row("Gewinn",d.inc&&esc(big(d.inc.v,d.inc.cur))+yr(d.inc))}${row("Branche",d.ind.length&&esc(d.ind.join(", ")))}${row("Börse",d.ex.length&&esc(d.ex.join(", ")))}${row("ISIN",esc(d.isin))}${row("Website",web&&`<a href="${esc(web)}" target="_blank" rel="noopener">${esc(hostOf(web))}</a>`)}</dl>
${dataCheck(x,d)}${d.brands.length?`<div class="biobr"><h4>Bekannte ${d.brandKind}</h4><div>${d.brands.map(b=>`<span>${esc(b)}</span>`).join("")}</div></div>`:""}
<div class="biolinks">${wiki?`<a class="btn pri" href="${esc(wiki)}" target="_blank" rel="noopener">Ganzen Artikel lesen${d.lang==="en"?" (englisch)":""} ↗</a>`:""}<button class="btn" data-card="${x.t}">Karte & Notiz</button><button class="btn" data-live="${x.t}">Kurs & News live</button></div>
<p class="disc">Live geladen aus Wikipedia und Wikidata (frei, CC BY-SA), Stand ${esc(new Date(at).toLocaleDateString("de-DE"))}. Angaben können veraltet oder unvollständig sein.</p>`;
}
// Eingebaute Zahlen (Modellwissen) neben Wikidata stellen und Abweichungen markieren
function dataCheck(x,d){
  const rows=[];const m=String(x.x.g||"").match(/\d{3,4}/),gy=m?+m[0]:null;
  if(gy&&d.founded){const diff=Math.abs(gy-d.founded);rows.push([diff<=1,`Gründungsjahr: App ${gy} · Wikidata ${d.founded}`,diff<=1?"":` (${diff} Jahre Unterschied – oft zählt eine Quelle eine Vorgängerfirma mit)`])}
  if(x.x.ma&&d.emp&&d.emp.v){const dev=Math.abs(d.emp.v-x.x.ma)/Math.max(x.x.ma,1)*100;rows.push([dev<=15,`Beschäftigte: App ca. ${fmt(x.x.ma)} · Wikidata ${fmt(Math.round(d.emp.v))}${d.emp.y?" ("+d.emp.y+")":""}`,` (${dev<1?"unter 1":Math.round(dev)} % Abweichung)`])}
  if(x.x.hq&&d.hq){const a=norm(x.x.hq),b=norm(d.hq);rows.push([a.includes(b)||b.includes(a),`Sitz: App ${esc(x.x.hq)} · Wikidata ${esc(d.hq)}`,""])}
  if(!rows.length)return"";const bad=rows.filter(r=>!r[0]).length;
  return`<div class="dchk"><h4>Datencheck: App und Wikidata ${bad?`<span class="warn">${bad} Abweichung${bad>1?"en":""}</span>`:`<span class="ok">passt</span>`}</h4><ul>${rows.map(r=>`<li class="${r[0]?"ok":"warn"}"><span aria-hidden="true">${r[0]?"✓":"⚠"}</span> ${r[1]}<small>${r[2]}</small></li>`).join("")}</ul><p class="disc">Die Zahlen auf den Karten sind gerundet (Stand ca. 2024/25). Bis 15 % Abweichung gilt als passend.</p></div>`;
}
async function openBio(t,force){
  const x=BY[t];if(!x)return;
  openOv(`<div class="bio"><div class="qhead" style="${vars(x)}">${svg(x.ic,1.8)}<div><small>${esc(x.t)} · ${esc(x.l)} · ${esc(x.s)}</small><h2>${x.n}</h2><small class="biodesc" id="biodesc"></small></div></div><div class="biobody" id="biobody"><div class="bioload" role="status"><i></i><i></i><i></i><span>Steckbrief wird live geladen …</span></div></div></div>`,"wide biow full");
  const box=$("biobody"),show=(d,at)=>{if(!box.isConnected)return;box.innerHTML=bioHTML(x,d,at);const dd=$("biodesc");if(dd)dd.textContent=d.desc||""};
  const c=bioCache()[t];
  if(c&&!force&&Date.now()-c.at<BIO_TTL){show(c.d,c.at);return}
  try{const d=await fetchBio(x);bioStore(t,d);show(d,Date.now())}
  catch(err){if(!box.isConnected)return;
    if(c){show(c.d,c.at);box.insertAdjacentHTML("afterbegin",`<p class="fmsg err">Gerade keine Verbindung, das ist der gespeicherte Stand.</p>`);return}
    box.innerHTML=`<p class="fmsg err">${err.message==="notfound"?`Zu ${esc(x.n)} wurde kein passender Eintrag gefunden.`:err.message==="busy"?"Wikipedia ist gerade ausgelastet. Versuch es in ein paar Sekunden nochmal.":"Der Steckbrief konnte nicht geladen werden. Bist du online?"}</p><div class="biolinks"><button class="btn pri" data-bio-retry="${x.t}">Nochmal versuchen</button><a class="btn" href="https://de.wikipedia.org/w/index.php?search=${encodeURIComponent(x.n)}" target="_blank" rel="noopener">Auf Wikipedia suchen ↗</a><button class="btn" data-card="${x.t}">Karte & Notiz</button></div>`}
}
$("sheet").addEventListener("click",e=>{
  const r=e.target.closest("[data-reload]");if(r){loadLive(r.dataset.reload,r.closest(".lbody"));return}
  const l=e.target.closest("[data-live]");if(l){const b=document.createElement("div");b.className="lbody";l.replaceWith(b);loadLive(l.dataset.live,b);return}
  if(e.target.closest("[data-open-settings]"))openSettings();
  const bi=e.target.closest("[data-bio]");if(bi){openBio(bi.dataset.bio);return}
  const bd=e.target.closest("[data-bio-retry]");if(bd){openBio(bd.dataset.bioRetry,true);return}
  const dc=e.target.closest("[data-card]");if(dc){openDetail(dc.dataset.card);return}
  if(e.target.closest("[data-intro]")){openIntro();return}
  const sr=e.target.closest("[data-sr]");if(sr){openDetail(sr.dataset.sr);return}
});
$("deck").addEventListener("click",e=>{const b=e.target.closest("[data-bio]");if(b){e.stopPropagation();openBio(b.dataset.bio)}});
$("live").onclick=()=>{if(st.queue[0])openLive(st.queue[0])};
async function loadListQuotes(btn){
  if(!liveUrl()){openSettings();return}
  if(!st.liked.length)return;
  btn.disabled=true;btn.textContent="Lade Kurse …";
  try{
    const m=new Map(st.liked.map(t=>[ysym(BY[t]),t]));const syms=[...m.keys()];
    for(let i=0;i<syms.length;i+=40){const d=await api("/quote?s="+encodeURIComponent(syms.slice(i,i+40).join(",")));
      for(const [s,q] of Object.entries(d.quotes||{}))if(q&&!q.error)setLQ(m.get(s),q)}
    save();list();btn.textContent="Kurse aktualisiert ✓";
  }catch(e){btn.textContent=e.message==="setup"?"Live-Kurse laden":"Fehler beim Laden";if(e.message!=="setup")alertBox(e.message)}
  setTimeout(()=>{btn.disabled=false;btn.textContent="Live-Kurse laden"},2000);
}
function alertBox(msg){openOv(`<div class="setbox"><h2 class="ch">Hinweis</h2><p>${esc(msg)}</p></div>`)}
$("lqb").onclick=e=>loadListQuotes(e.currentTarget);
function openSettings(open){
  const lu=liveUrl();open=typeof open==="string"?open:lu?"":"live";
  openOv(`<div class="setbox sets"><h2 class="ch">Einstellungen</h2>
<details class="sopt" id="so-live"><summary><b>Live-Dienst</b><span id="so-live-s">${lu?"verbunden":"nicht eingerichtet"}</span></summary><div class="sbody">
<label for="liveurl">Adresse deines Live-Dienstes</label>
<input id="liveurl" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://aktien-swipe.DEIN-NAME.workers.dev" value="${esc(st.liveUrl||"")}">
<div class="row2"><button class="btn pri" id="lsave">Speichern & testen</button></div>
<p id="lres" class="lmeta" role="status"></p>
<details><summary>So richtest du den Live-Dienst ein (ca. 10 Min.)</summary><ol>
<li>Kostenloses Konto bei <a href="https://dash.cloudflare.com/sign-up" target="_blank" rel="noopener">Cloudflare</a> anlegen.</li>
<li>Im Dashboard: <i>Workers &amp; Pages</i> → <i>Create</i> → <i>Create Worker</i>, Name z. B. <code>aktien-swipe-live</code> → <i>Deploy</i>.</li>
<li><i>Edit code</i> öffnen, den gesamten Inhalt der Datei <code>worker.js</code> aus dem GitHub-Repository einfügen → <i>Deploy</i>.</li>
<li>Die angezeigte Adresse (<code>…workers.dev</code>) kopieren und hier eintragen.</li></ol>
<p>Der Dienst antwortet nur dieser App. Läuft die App unter einer anderen Adresse, trage sie oben in <code>worker.js</code> bei <code>ALLOWED_ORIGINS</code> ein.</p></details></div></details>
<details class="sopt" id="so-rec"><summary><b>App an Freunde schicken</b></summary><div class="sbody" id="recbox"></div></details>
<details class="sopt" id="so-dev"><summary><b>Geräte abgleichen</b><span id="so-dev-s"></span></summary><div class="sbody" id="devbox"></div></details>
<details class="sopt" id="so-bak"><summary><b>Sicherung als Datei</b></summary><div class="sbody" id="bakbox"></div></details>
<details class="sopt" id="so-met"><summary><b>Nutzungszählung</b><span id="so-met-s"></span></summary><div class="sbody" id="metbox"></div></details>
<button class="slink" data-intro><b>Einführung nochmal zeigen</b></button></div>`);
  renderDev();renderBak();renderRec();renderMet();
  if(open&&$("so-"+open))$("so-"+open).open=true;
  $("lsave").onclick=async()=>{
    const v=$("liveurl").value.trim();
    if(v&&!/^https:\/\/[^\s/]+/.test(v)){$("lres").textContent="Bitte eine vollständige Adresse mit https:// eingeben.";return}
    st.liveUrl=v?baseUrl(v):"";save();if(v)$("liveurl").value=st.liveUrl;$("so-live-s").textContent=st.liveUrl?"verbunden":"nicht eingerichtet";renderDev();renderRec();renderMet();
    if(!v){$("lres").textContent="Gelöscht.";return}
    $("lres").textContent="Teste Verbindung …";
    try{const d=await api("/quote?s=SAP.DE");if(!d||!d.quotes)throw new Error("Unter dieser Adresse läuft kein Aktien-Swipe-Live-Dienst.");const q=d.quotes["SAP.DE"];$("lres").textContent=q&&!q.error?`Verbindung klappt ✓ SAP: ${money(q.price,q.currency)}`:"Dienst erreichbar, aber kein Kurs: "+((q&&q.error)||"unbekannt")}
    catch(e){$("lres").textContent=e.message}
  };
}
$("gear").onclick=openSettings;
function setTabUI(t){st.tab=t;document.body.dataset.tab=t;document.querySelectorAll("#tabs [data-tab]").forEach(b=>b.dataset.tab===t?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"))}
function setTab(t){setTabUI(t);if(t==="swipe"||t==="quiz")setMode(t);else save();if(t==="friends")loadFriends();scrollTo(0,0)}
// Handy: Kartenhöhe so wählen, dass Karte und Knöpfe genau zwischen Kopfzeile und Tab-Leiste passen
const MQ=matchMedia("(max-width:899px)");
function fitDeck(){
  const d=$("deck");
  if(!MQ.matches){d.style.removeProperty("--dh");return}
  if(!d.offsetParent)return;
  const top=d.getBoundingClientRect().top+scrollY,ctrl=document.querySelector(".ctrl").offsetHeight,tabs=$("tabs").offsetHeight;
  // 14 px Luft für den Kartenstapel unter der obersten Karte; höchstens 1,5-mal so hoch wie breit
  const h=Math.round(Math.min(innerHeight-top-ctrl-tabs-24-10-10,d.offsetWidth*1.5));
  d.style.setProperty("--dh",Math.max(250,Math.min(h,700))+"px");
}
addEventListener("resize",fitDeck);addEventListener("orientationchange",()=>setTimeout(fitDeck,300));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitDeck);
$("tabs").onclick=e=>{const b=e.target.closest("[data-tab]");if(b)setTab(b.dataset.tab)};
// ---------- Freunde: eigene Merkliste über den Live-Dienst teilen und Listen von Freunden ansehen ----------
st.friends=(st.friends||[]).filter(f=>f&&/^[A-HJ-NP-Z2-9]{8}$/.test(f.id));st.fcache=st.fcache||{};
const ALPH="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const newCode=()=>[...rnd(8)].map(b=>ALPH[b%32]).join("");
const newToken=()=>[...rnd(16)].map(b=>b.toString(16).padStart(2,"0")).join("");
const fmtCode=c=>c.slice(0,4)+" "+c.slice(4);
const AVC=["#e6261f","#0a5cff","#c98a00","#00a05a","#7a3cff","#0e1116"];
const avColor=n=>AVC[[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%AVC.length];
const withU=()=>liveUrl()?"&u="+encodeURIComponent(liveUrl()):"";
const shareLink=()=>location.origin+location.pathname+"#f="+st.share.id+withU();
let fState={busy:false,msg:"",err:false},syncT=null,syncMsg="";
async function apiPost(path,body){
  const base=liveUrl();if(!base)throw new Error("setup");
  let r;try{r=await fetch(base+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)})}catch(e){throw new Error("Keine Verbindung zum Live-Dienst.")}
  let d=null;try{d=await r.json()}catch(e){}
  if(!r.ok)throw new Error((d&&d.error)||"Live-Dienst antwortet mit Fehler "+r.status);
  return d;
}
// Änderungen sammeln und nach 3 Sekunden einmal speichern (schont das Schreib-Kontingent)
function queueSync(){
  const sig=JSON.stringify([st.share.name,st.liked]);if(sig===st.share.sig)return;
  clearTimeout(syncT);syncT=setTimeout(syncNow,3000);
}
async function syncNow(){
  if(!st.share)return;const sig=JSON.stringify([st.share.name,st.liked]);
  try{await apiPost("/list",{id:st.share.id,token:st.share.token,name:st.share.name,liked:st.liked});st.share.sig=sig;st.share.at=Date.now();syncMsg="";save()}
  catch(e){syncMsg=e.message==="setup"?"Live-Dienst nicht eingerichtet.":e.message}
  renderFriends();
}
async function startShare(){
  const name=($("fname").value||"").trim().slice(0,24);if(!name){fMsg("Bitte gib einen Spitznamen ein.",true);$("fname").focus();return}
  if(!liveUrl()){openSettings();return}
  st.share={id:newCode(),token:newToken(),name};save();fState.busy=true;renderFriends();
  try{await apiPost("/list",{id:st.share.id,token:st.share.token,name,liked:st.liked});st.share.sig=JSON.stringify([name,st.liked]);st.share.at=Date.now();save();fMsg("Deine Merkliste wird jetzt geteilt. Schick deinen Code oder Link an Freunde.")}
  catch(e){st.share=null;save();fMsg(e.message==="setup"?"Bitte zuerst den Live-Dienst einrichten.":e.message,true)}
  fState.busy=false;renderFriends();
}
async function stopShare(){
  if(!st.share||!confirm("Deine Merkliste nicht mehr teilen? Freunde sehen sie dann nicht mehr. Dein Code wird gelöscht."))return;
  try{await apiPost("/list",{id:st.share.id,token:st.share.token,remove:true});st.share=null;save();fMsg("Teilen beendet, deine Liste wurde gelöscht.")}
  catch(e){fMsg(e.message,true)}
  renderFriends();
}
function addFriend(code,fromLink){
  code=(code||"").toUpperCase().replace(/[\s-]/g,"");
  if(!/^[A-HJ-NP-Z2-9]{8}$/.test(code)){fMsg("Ein Freundescode hat 8 Zeichen, z. B. K7M2 QX9P.",true);return}
  if(st.share&&st.share.id===code){fMsg("Das ist dein eigener Code.",true);return}
  if(st.friends.some(f=>f.id===code)){fMsg("Diese Person ist schon in deiner Liste.");if(fromLink)setTab("friends");return}
  if(st.friends.length>=40){fMsg("Maximal 40 Freunde.",true);return}
  st.friends.push({id:code,added:Date.now()});save();if($("fcode"))$("fcode").value="";fMsg(fromLink?"Einladung angenommen, Freund hinzugefügt.":"Freund hinzugefügt.");
  if(fromLink)setTab("friends");else loadFriends();
}
async function loadFriends(){
  if(!st.friends.length||!liveUrl()){renderFriends();return}
  fState.busy=true;renderFriends();
  try{const d=await api("/lists?ids="+st.friends.map(f=>f.id).join(","));for(const f of st.friends)st.fcache[f.id]=d.lists[f.id]||null;st.fload=Date.now();save();fState.loadErr=""}
  catch(e){fState.loadErr=e.message==="setup"?"":e.message}
  fState.busy=false;renderFriends();
}
function fMsg(t,err){fState.msg=t;fState.err=!!err;renderFriends()}
function renderFriends(){
  const el=$("frb");if(!el)return;$("fn").textContent=st.friends.length;
  // Eingaben, Fokus und aufgeklappte Freunde über das Neuzeichnen hinweg erhalten
  const keep={fname:$("fname")&&$("fname").value,fcode:$("fcode")&&$("fcode").value},foc=document.activeElement&&el.contains(document.activeElement)?document.activeElement.id:"";
  const open=new Set([...el.querySelectorAll("details.friend[open] [data-fx]")].map(b=>b.dataset.fx));
  const mine=new Set(st.liked),msg=fState.msg?`<p class="fmsg ${fState.err?"err":"ok"}" role="status">${esc(fState.msg)}</p>`:"";
  let share;
  if(!liveUrl())share=`<p class="small">Für Freundeslisten braucht die App deinen Live-Dienst. Trag ihn über das Zahnrad ein.</p><div class="frrow"><button class="btn" data-fa="settings">Einstellungen öffnen</button></div>`;
  else if(!st.share)share=`<p class="small">Teile deine Merkliste mit Freunden. Sie sehen nur einen Spitznamen und die gemerkten Firmen, keine Notizen.</p>
<div class="frrow"><input id="fname" maxlength="24" placeholder="Dein Spitzname" autocomplete="nickname" aria-label="Dein Spitzname"><button class="btn pri" data-fa="start" ${fState.busy?"disabled":""}>Teilen starten</button></div>`;
  else share=`<p class="small">Dein Freundescode · Spitzname „${esc(st.share.name)}“</p><div class="fcode">${fmtCode(st.share.id)}</div>
<p class="small">${syncMsg?`<span style="color:var(--red)">Nicht synchronisiert: ${esc(syncMsg)}</span>`:st.share.at?`Merkliste geteilt, zuletzt aktualisiert ${ago(st.share.at)}.`:"Wird geteilt …"}</p>
<div class="frrow" style="margin-top:8px"><button class="btn pri" data-fa="link">Einladungslink teilen</button><button class="btn" data-fa="copy">Code kopieren</button><button class="btn" data-fa="stop">Nicht mehr teilen</button></div>`;
  const fl=st.friends.map(f=>{const d=st.fcache[f.id];
    if(d===undefined)return`<div class="friend"><summary><span class="av" style="background:var(--mut)">?</span><span class="who"><b>${fmtCode(f.id)}</b><small>${fState.busy?"Wird geladen …":"Noch nicht geladen"}</small></span><button class="x" data-fx="${f.id}" aria-label="Entfernen">✕</button></summary></div>`;
    if(d===null)return`<div class="friend"><summary><span class="av" style="background:var(--mut)">–</span><span class="who"><b>${fmtCode(f.id)}</b><small>Diese Liste wird nicht (mehr) geteilt.</small></span><button class="x" data-fx="${f.id}" aria-label="Entfernen">✕</button></summary></div>`;
    const ts=d.liked.filter(t=>BY[t]),both=ts.filter(t=>mine.has(t)).length;
    return`<details class="friend"><summary><span class="av" style="background:${avColor(d.name)}">${esc([...d.name][0].toUpperCase())}</span><span class="who"><b>${esc(d.name)}</b><small>${ts.length} Aktien${both?` · <b style="display:inline;color:var(--green)">${both} gemeinsam</b>`:""} · ${ago(d.upd)}</small></span><button class="x" data-fx="${f.id}" aria-label="${esc(d.name)} entfernen">✕</button></summary>
<div class="tk">${ts.length?ts.slice().reverse().map(t=>`<button data-ft="${t}" class="${mine.has(t)?"both":""}" title="${esc(BY[t].s)}">${mine.has(t)?"♥ ":""}${esc(BY[t].n)}</button>`).join(""):`<span class="none">Noch nichts gemerkt.</span>`}</div></details>`}).join("");
  // Beliebt bei Freunden: Firmen, die mehrere Freunde gemerkt haben (oder die häufigsten)
  const cnt={};st.friends.forEach(f=>{const d=st.fcache[f.id];if(d)d.liked.forEach(t=>{if(BY[t])cnt[t]=(cnt[t]||0)+1})});
  const pop=Object.entries(cnt).sort((a,b)=>b[1]-a[1]||BY[a[0]].n.localeCompare(BY[b[0]].n)).slice(0,6);
  const popH=pop.length?`<div><h4>Beliebt bei deinen Freunden</h4><ul class="popl">${pop.map(([t,n])=>{const x=BY[t];return`<li><button class="open" data-ft="${t}"><span class="mi" style="${vars(x)}">${svg(x.ic,2)}</span><span><b>${esc(x.n)}</b><small>${n} ${n===1?"Freund":"Freunde"}${mine.has(t)?" · auch bei dir ♥":""}</small></span></button>${mine.has(t)?"":`<button class="btn sm add" data-fl="${t}">♥ Merken</button>`}</li>`}).join("")}</ul></div>`:"";
  el.innerHTML=msg+duelSection()+`<div><h4>Deine Merkliste teilen</h4>${share}</div>
<div><h4>Freund hinzufügen</h4><div class="frrow"><input id="fcode" maxlength="9" placeholder="Code, z. B. K7M2 QX9P" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-label="Freundescode"><button class="btn" data-fa="add">Hinzufügen</button></div></div>
${st.friends.length?`<div><div class="frrow" style="justify-content:space-between;margin-bottom:8px"><h4 style="margin:0">Deine Freunde</h4><button class="btn sm" data-fa="reload" ${fState.busy?"disabled":""}>${fState.busy?"Lädt …":"Aktualisieren"}</button></div>${fState.loadErr?`<p class="fmsg err">${esc(fState.loadErr)}</p>`:""}<div style="display:grid;gap:8px">${fl}</div></div>`:`<p class="small">Noch keine Freunde. Lass dir einen Code schicken oder schick deinen Einladungslink.</p>`}
${popH}`;
  for(const k in keep)if(keep[k]&&$(k))$(k).value=keep[k];
  if(foc&&$(foc))$(foc).focus();
  el.querySelectorAll("details.friend").forEach(d=>{const x=d.querySelector("[data-fx]");if(x&&open.has(x.dataset.fx))d.open=true});
}
$("frb").addEventListener("click",async e=>{
  const a=e.target.closest("[data-fa]"),x=e.target.closest("[data-fx]"),t=e.target.closest("[data-ft]"),l=e.target.closest("[data-fl]");
  if(x){e.preventDefault();const id=x.dataset.fx;st.friends=st.friends.filter(f=>f.id!==id);delete st.fcache[id];save();fState.msg="";renderFriends();return}
  if(t){openDetail(t.dataset.ft);return}
  if(l){const k=l.dataset.fl;if(!st.liked.includes(k)){st.liked.push(k);st.seen[k]=1;st.queue=st.queue.filter(q=>q!==k)}save();list();stats();return}
  if(!a)return;const act=a.dataset.fa;fState.msg="";
  if(act==="settings")openSettings();
  else if(act==="start")startShare();
  else if(act==="stop")stopShare();
  else if(act==="add")addFriend($("fcode").value);
  else if(act==="reload")loadFriends();
  else if(act==="copy"){try{await navigator.clipboard.writeText(fmtCode(st.share.id));fMsg("Code kopiert.")}catch(err){fMsg("Dein Code: "+fmtCode(st.share.id))}}
  else if(act==="link"){const url=shareLink(),text=`Schau dir meine Aktien-Merkliste an („${st.share.name}“):`;
    if(navigator.share){try{await navigator.share({title:"Aktien-Swipe",text,url})}catch(err){}}
    else{try{await navigator.clipboard.writeText(url);fMsg("Einladungslink kopiert: "+url)}catch(err){fMsg("Dein Einladungslink: "+url)}}}
});
$("frb").addEventListener("keydown",e=>{if(e.key==="Enter"){if(e.target.id==="fcode")addFriend(e.target.value);if(e.target.id==="fname")startShare()}});
const _list=list;list=function(){_list();const bd=$("tbd");bd.hidden=!st.liked.length;bd.textContent=st.liked.length;if(st.share)queueSync();renderFriends()};
setTabUI(["swipe","quiz","list","stats","friends"].includes(st.tab)?st.tab:st.mode);
render(true);setMode(st.mode);
// Links können die Adresse des Live-Dienstes mitbringen (&u=… oder nur #u=…). Übernommen wird sie nur, wenn noch keine eingetragen ist.
function liveFromHash(){
  const m=location.hash.match(/^(#.*?)(?:^#|&)u=([^&]+)$/)||location.hash.match(/^()#u=([^&]+)$/);if(!m)return;
  let u="";try{u=baseUrl(decodeURIComponent(m[2]))}catch(e){}
  if(u&&!liveUrl()){st.liveUrl=u;save();if(typeof metPing==="function")setTimeout(metPing,1500)}
  history.replaceState(null,"",location.pathname+location.search+(m[1]&&m[1]!=="#"?m[1]:""));
}
liveFromHash();addEventListener("hashchange",liveFromHash);
// Einladungslink: …/#f=CODE fügt den Freund hinzu
function inviteFromHash(){const m=location.hash.match(/^#f=([A-Za-z0-9]{8})$/);if(m){history.replaceState(null,"",location.pathname+location.search);addFriend(m[1].toUpperCase(),true)}}
inviteFromHash();addEventListener("hashchange",inviteFromHash);
renderFriends();if(st.tab==="friends"||matchMedia("(min-width:900px)").matches)loadFriends();

// ---------- Geräte-Abgleich: gleiche Daten auf Handy und Computer ----------
// Die Daten werden in der App mit AES-GCM verschlüsselt. Schlüssel und Speicherort leiten sich aus dem 16-stelligen Code ab;
// der Live-Dienst sieht nur einen unlesbaren Block. Zusammengeführt wird als 3-Wege-Abgleich gegen den zuletzt gemeinsamen Stand.
const BASE_KEY="aktienSwipe.syncbase";
const J=v=>JSON.stringify(v);
const canon=o=>{const r={};Object.keys(o||{}).sort().forEach(k=>{if(o[k]!==undefined)r[k]=o[k]});return r};
function snap(){return{liked:st.liked.slice(),notes:canon(st.notes),seen:canon(st.seen),quiz:st.quiz,friends:st.friends.map(f=>f.id),
  share:st.share?{id:st.share.id,token:st.share.token,name:st.share.name}:null,lp0:canon(st.lp0),la:canon(st.la),daily:st.daily||null,liveUrl:st.liveUrl||""}}
function set3(b,l,r){b=new Set(b||[]);const L=new Set(l||[]),R=new Set(r||[]);
  const gone=new Set([...b].filter(t=>!L.has(t)||!R.has(t)));
  const out=(r||[]).filter(t=>!gone.has(t));(l||[]).forEach(t=>{if(!gone.has(t)&&!out.includes(t))out.push(t)});return out}
function map3(b,l,r){b=b||{};l=l||{};r=r||{};const o={};
  [...new Set([...Object.keys(l),...Object.keys(r),...Object.keys(b)])].sort().forEach(k=>{const v=J(l[k])!==J(b[k])?l[k]:r[k];if(v!==undefined)o[k]=v});return o}
const val3=(has,b,l,r)=>has?(J(l)!==J(b)?l:r):(l!=null&&l!==""?l:r);
function merge(b,l,r){const has=k=>b&&k in b;return{
  liked:set3(b.liked,l.liked,r.liked),notes:map3(b.notes,l.notes,r.notes),seen:map3(b.seen,l.seen,r.seen),
  quiz:((l.quiz&&l.quiz.xp)||0)>=((r.quiz&&r.quiz.xp)||0)?l.quiz:r.quiz,
  friends:set3(b.friends,l.friends,r.friends),share:val3(has("share"),b.share,l.share,r.share),
  lp0:map3(b.lp0,l.lp0,r.lp0),la:map3(b.la,l.la,r.la),daily:newerDaily(l.daily,r.daily),liveUrl:val3(has("liveUrl"),b.liveUrl,l.liveUrl,r.liveUrl)}}
const newerDaily=(a,b)=>!a?b||null:!b?a:((a.last||"")+String(a.streak||0).padStart(5,"0"))>=((b.last||"")+String(b.streak||0).padStart(5,"0"))?a:b;
function applySnap(m){
  const top0=st.queue[0];
  st.liked=(m.liked||[]).filter(t=>BY[t]);st.notes=m.notes||{};st.seen=m.seen||{};st.lp0=m.lp0||{};st.la=m.la||st.la||{};if(m.daily)st.daily=m.daily;
  for(const k in LP0)delete LP0[k];Object.assign(LP0,st.lp0);st.lp0=LP0;
  if(m.quiz&&typeof m.quiz==="object")st.quiz=Object.assign({n:0,ok:0,streak:0,best:0,xp:0,bestRd:0},m.quiz,{rd:m.quiz.rd||{i:0,ok:0,xp:0}});
  const old=new Map(st.friends.map(f=>[f.id,f]));st.friends=(m.friends||[]).filter(id=>/^[A-HJ-NP-Z2-9]{8}$/.test(id)).map(id=>old.get(id)||{id,added:Date.now()});
  if(J(m.share)!==J(st.share?{id:st.share.id,token:st.share.token,name:st.share.name}:null))st.share=m.share?{...m.share,sig:"",at:Date.now()}:null;
  if(m.liveUrl&&baseUrl(m.liveUrl))st.liveUrl=baseUrl(m.liveUrl);
  // Stapel: Gesehenes raus, neu Freigewordenes dazu, oberste Karte möglichst behalten
  const q=st.queue.filter(t=>!(t in st.seen)),qs=new Set(q);const ex=S.filter(x=>match(x)&&!(x.t in st.seen)&&!qs.has(x.t)).map(x=>x.t);
  st.queue=q.concat(shuffle(ex));
  if(st.queue[0]!==top0)render();
  list();stats();renderFriends();dayDot();if(st.mode==="quiz"&&Q)renderQuiz();
}
const b64=u=>btoa(String.fromCharCode(...u));
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const sha=async s=>new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)));
let devK=null;
async function devKeys(code){if(devK&&devK.code===code)return devK;
  const id=[...await sha("aktien-swipe|id|"+code)].map(b=>b.toString(16).padStart(2,"0")).join("");
  const key=await crypto.subtle.importKey("raw",await sha("aktien-swipe|key|"+code),"AES-GCM",false,["encrypt","decrypt"]);
  return devK={code,id,key}}
async function enc(key,txt){const iv=rnd(12);const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,new TextEncoder().encode(txt));return b64(iv)+"."+b64(new Uint8Array(ct))}
async function dec(key,blob){const [iv,ct]=blob.split(".");const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:unb64(iv)},key,unb64(ct));return JSON.parse(new TextDecoder().decode(pt))}
const newDevCode=()=>[...rnd(16)].map(b=>ALPH[b%32]).join("");
const fmtDev=c=>c.match(/.{4}/g).join("-");
const cleanDev=v=>String(v||"").toUpperCase().replace(/[^A-Z0-9]/g,"").replace(/O/g,"0").replace(/I/g,"1");
const devLink=()=>location.origin+location.pathname+"#s="+st.dev.code+(liveUrl()?"&u="+encodeURIComponent(liveUrl()):"");
let dsBusy=false,dsAgain=false,dsT=null,dState={msg:"",err:false};
const getBase=()=>{try{return JSON.parse(localStorage.getItem(BASE_KEY))}catch(e){return null}};
const setBase=m=>{try{localStorage.setItem(BASE_KEY,J(m))}catch(e){}};
function devDirty(){if(!st.dev||dsBusy)return;const b=localStorage.getItem(BASE_KEY);if(b&&b===J(snap()))return;clearTimeout(dsT);dsT=setTimeout(()=>devSync(),6000)}
async function syncPost(body){const base=liveUrl();let r;try{r=await fetch(base+"/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:J(body)})}catch(e){throw new Error("Keine Verbindung zum Live-Dienst.")}
  let d=null;try{d=await r.json()}catch(e){}return{status:r.status,d:d||{}}}
// mode: undefined = normal, "join" = mit bestehendem Code verbinden (Daten müssen dort schon liegen)
async function devSync(mode){
  if(!st.dev||!liveUrl())return false;
  if(dsBusy){dsAgain=true;return false}
  dsBusy=true;clearTimeout(dsT);dState={msg:"Gleiche ab …",err:false};renderDev();
  let ok=false;
  try{
    const k=await devKeys(st.dev.code);
    let g=await api("/sync?id="+k.id);
    if(mode==="join"&&!g.blob)throw new Error("Unter diesem Code ist nichts gespeichert. Prüfe den Code oder richte den Abgleich zuerst auf dem anderen Gerät ein.");
    if(!g.blob&&st.dev.v>0){st.dev=null;localStorage.removeItem(BASE_KEY);throw new Error("Der Abgleich wurde auf einem anderen Gerät beendet und die Kopie gelöscht. Deine Daten hier bleiben erhalten.")}
    for(let i=0;i<4;i++){
      let remote=null;
      if(g.blob){try{remote=await dec(k.key,g.blob)}catch(e){throw new Error("Die Daten passen nicht zu diesem Code.")}}
      const merged=remote?merge(mode==="join"?{}:(getBase()||{}),snap(),remote):snap();
      const mj=J(merged);
      if(remote&&mj===J(remote)){applySnap(merged);setBase(merged);st.dev.v=g.v;ok=true;break}
      const r=await syncPost({id:k.id,v:g.v||0,blob:await enc(k.key,mj)});
      if(r.status===409){g=r.d;continue}
      if(r.status!==200)throw new Error(r.d.error||"Live-Dienst antwortet mit Fehler "+r.status);
      applySnap(merged);setBase(merged);st.dev.v=r.d.v;ok=true;break;
    }
    if(!ok)throw new Error("Das andere Gerät speichert gerade. Versuch es gleich nochmal.");
    st.dev.at=Date.now();dState={msg:"",err:false};
  }catch(e){dState={msg:e.message==="setup"?"Trag zuerst oben die Adresse deines Live-Dienstes ein.":e.message,err:true}}
  finally{dsBusy=false;save();renderDev();if(dsAgain){dsAgain=false;setTimeout(()=>devSync(),500)}}
  return ok;
}
async function devStart(){
  if(!liveUrl()){dState={msg:"Trag zuerst oben die Adresse deines Live-Dienstes ein.",err:true};renderDev();return}
  st.dev={code:newDevCode(),v:0,at:0};localStorage.removeItem(BASE_KEY);save();
  if(await devSync())dState={msg:"Abgleich ist eingerichtet. Öffne jetzt den Link auf deinem anderen Gerät oder gib dort den Code ein.",err:false};
  else{st.dev=null;save()}
  renderDev();
}
async function devJoin(code){
  code=cleanDev(code);
  if(!/^[A-HJ-NP-Z2-9]{16}$/.test(code)){dState={msg:"Der Code hat 16 Zeichen, z. B. ABCD-EFGH-JKLM-NPQR.",err:true};renderDev();return}
  if(!liveUrl()){dState={msg:"Trag zuerst oben die Adresse deines Live-Dienstes ein.",err:true};renderDev();return}
  const before=new Set(st.liked),prev=st.dev;
  st.dev={code,v:0,at:0};localStorage.removeItem(BASE_KEY);
  if(await devSync("join")){const n=st.liked.filter(t=>!before.has(t)).length;dState={msg:`Verbunden ✓ ${n?n+" Aktie"+(n>1?"n":"")+" vom anderen Gerät übernommen.":"Beide Geräte sind jetzt auf demselben Stand."}`,err:false}}
  else{const m=dState;st.dev=prev||null;save();dState=m}
  renderDev();
}
function devStop(del){
  if(!confirm(del?"Abgleich beenden und die verschlüsselte Kopie im Live-Dienst löschen? Deine anderen Geräte gleichen danach nicht mehr ab.":"Abgleich auf diesem Gerät beenden? Deine Daten bleiben hier erhalten."))return;
  const code=st.dev.code;st.dev=null;localStorage.removeItem(BASE_KEY);save();
  if(del)devKeys(code).then(k=>syncPost({id:k.id,remove:true})).catch(()=>{});
  dState={msg:del?"Abgleich beendet, Kopie gelöscht.":"Abgleich auf diesem Gerät beendet.",err:false};renderDev();
}
function renderDev(){
  const box=$("devbox");if(!box)return;
  const m=dState.msg?`<p class="fmsg ${dState.err?"err":"ok"}" role="status">${esc(dState.msg)}</p>`:"";
  const ss=$("so-dev-s");if(ss){ss.textContent=st.dev?"aktiv":"aus";ss.className=st.dev?"on":""}
  if(!st.dev){
    box.innerHTML=`<p class="lmeta">Merkliste, Notizen, Quiz-Fortschritt und Freunde auf Handy und Computer gleich halten. Alles wird vorher in der App verschlüsselt, der Live-Dienst kann nichts davon lesen.</p>${m}
${liveUrl()?`<button class="btn pri" data-dv="start">Abgleich einrichten</button>
<label for="dcode"><b>Schon auf einem anderen Gerät eingerichtet?</b></label><div class="row2"><input id="dcode" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Code, z. B. ABCD-EFGH-JKLM-NPQR" value="${esc(box.dataset.pending||"")}"><button class="btn" data-dv="join">Verbinden</button></div>`:`<p class="lmeta"><b>Dafür brauchst du deinen Live-Dienst.</b> Trag ihn oben unter „Live-Dienst“ ein.</p>`}`;
  }else{
    const ago=st.dev.at?(Date.now()-st.dev.at<60000?"gerade eben":"vor "+Math.round((Date.now()-st.dev.at)/60000)+" Min."):"noch nie";
    box.innerHTML=`<p class="lmeta">Zuletzt abgeglichen: ${ago}. Änderungen werden automatisch nach ein paar Sekunden übertragen.</p>${m}
<div class="dcode" aria-label="Dein Abgleich-Code">${fmtDev(st.dev.code)}</div>
<p class="lmeta">Behandle den Code wie ein Passwort: Wer ihn hat, sieht deine Merkliste und Notizen. Schick ihn nur an dich selbst.</p>
<div class="dbtns"><button class="btn pri" data-dv="link">Link fürs andere Gerät</button><button class="btn" data-dv="copy">Code kopieren</button><button class="btn" data-dv="now">Jetzt abgleichen</button></div>
<div class="dbtns"><button class="btn sm" data-dv="stop">Auf diesem Gerät beenden</button><button class="btn sm" data-dv="del">Beenden & Kopie löschen</button></div>`;
  }
  box.onclick=async e=>{const b=e.target.closest("[data-dv]");if(!b)return;const a=b.dataset.dv;
    if(a==="start")devStart();else if(a==="join")devJoin($("dcode").value);else if(a==="now")devSync();
    else if(a==="stop")devStop(false);else if(a==="del")devStop(true);
    else if(a==="copy"||a==="link"){const txt=a==="link"?devLink():fmtDev(st.dev.code);
      if(a==="link"&&navigator.share){try{await navigator.share({title:"Aktien-Swipe auf meinem anderen Gerät",text:"Öffne diesen Link auf deinem anderen Gerät:",url:txt});return}catch(err){if(err&&err.name==="AbortError")return}}
      try{await navigator.clipboard.writeText(txt);dState={msg:a==="link"?"Link kopiert. Öffne ihn auf deinem anderen Gerät.":"Code kopiert.",err:false}}catch(err){dState={msg:"Kopieren nicht möglich. "+txt,err:false}}renderDev()}};
  const di=$("dcode");if(di)di.onkeydown=e=>{if(e.key==="Enter")devJoin(di.value)};
}
// Einladungslink #s=CODE&u=LIVE-ADRESSE
function devFromHash(){
  const m=location.hash.match(/^#s=([A-Za-z0-9-]{16,24})(?:&u=([^&]+))?$/);if(!m)return;
  history.replaceState(null,"",location.pathname+location.search);
  const code=cleanDev(m[1]);
  if(m[2]&&!liveUrl()){const u=baseUrl(decodeURIComponent(m[2]));if(u){st.liveUrl=u;save()}}
  if(st.dev&&st.dev.code===code){openSettings("dev");dState={msg:"Dieses Gerät ist schon verbunden.",err:false};renderDev();return}
  openSettings("dev");const box=$("devbox");
  if(st.dev){dState={msg:"Dieses Gerät gleicht schon mit einem anderen Code ab. Beende das zuerst, um zu wechseln.",err:true};renderDev();return}
  box.dataset.pending=fmtDev(code);dState={msg:"Tippe auf „Verbinden“, um dieses Gerät mit deinem anderen zu verbinden. Merklisten werden zusammengeführt, nichts geht verloren.",err:false};renderDev();
}
devFromHash();addEventListener("hashchange",devFromHash);
if(st.dev)setTimeout(()=>devSync(),1500);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&st.dev&&Date.now()-(st.dev.at||0)>30000)devSync();
  else if(document.visibilityState==="hidden"&&st.dev&&dsT){clearTimeout(dsT);devSync()}});

// ---------- Zufall mit Startwert: gleiche Fragen auf allen Geräten ----------
const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function seeded(seed,fn){const R=Math.random;Math.random=mulberry(seed);try{return fn()}finally{Math.random=R}}
const validQ=g=>g&&g.opts.length>=2&&new Set(g.opts.map(o=>o.t)).size===g.opts.length;
const shareOrCopy=async(url,title,text)=>{if(navigator.share){try{await navigator.share({title,text,url});return"shared"}catch(e){if(e&&e.name==="AbortError")return"abort"}}
  try{await navigator.clipboard.writeText(url);return"copied"}catch(e){return"fail"}};

// ---------- Aktie des Tages (für alle gleich, wechselt um Mitternacht) ----------
const dayKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const dayNum=k=>Math.round(Date.UTC(+k.slice(0,4),+k.slice(5,7)-1,+k.slice(8,10))/864e5);
const DORDER=seeded(424242,()=>shuffle(S.map(x=>x.t).sort()));
const dailyStock=k=>BY[DORDER[dayNum(k)%DORDER.length]];
function dailyQ(x,k){return seeded(dayNum(k)*7919+13,()=>{for(const ty of["main","desc","branche","land","dividende"]){const T=QT.find(t=>t[0]===ty);const g=T&&T[3](x);if(validQ(g))return{...g,ty}}return null})}
function dayDot(){const d=st.daily,k=dayKey();$("daydot").hidden=!!(d&&d.day===k&&d.a!=null)}
function openDaily(){
  const k=dayKey(),x=dailyStock(k),q=dailyQ(x,k);
  if(!st.daily||st.daily.day!==k)st.daily=Object.assign({streak:0,best:0,last:""},st.daily||{},{day:k,a:null});
  const d=st.daily,done=d.a!=null;
  const fr=st.friends.filter(f=>{const c=st.fcache[f.id];return c&&c.liked.includes(x.t)}).map(f=>st.fcache[f.id].name);
  const date=new Date().toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"});
  const opts=q?q.opts.map((o,i)=>`<button class="opt ${done?(o.ok?"ok":i===d.a?"bad":"dim"):""}" data-da="${i}" ${done?"disabled":""}><b>${i+1}</b>${esc(o.t)}</button>`).join(""):"";
  const res=done&&q?`<p class="fmsg ${q.opts[d.a].ok?"ok":"err"}">${q.opts[d.a].ok?`Richtig! +10 Punkte im Quiz.`:`Knapp daneben. Richtig ist: ${esc(q.opts.find(o=>o.ok).t)}`}${q.info?" "+esc(q.info):""}</p>`:"";
  openOv(`<div class="daily" style="${vars(x)}"><div class="qhead">${svg(x.ic,1.8)}<div><small>Aktie des Tages · ${esc(date)}</small><h2>${x.n}</h2><small>${esc(x.t)} · ${esc(x.s)} · ${esc(x.l)}</small></div></div>
<div class="dbody"><div class="dmeta">${d.streak>=1?`<span class="streak">🔥 ${d.streak} Tag${d.streak>1?"e":""} in Folge</span>`:""}${fr.length?`<span>♥ gemerkt von ${esc(fr.slice(0,3).join(", "))}${fr.length>3?" und "+(fr.length-3)+" weiteren":""}</span>`:""}</div>
<p class="dpitch">${x.p}</p>
${q?`<h3>Frage des Tages</h3><p class="dq">${esc(q.q)}</p><div class="opts">${opts}</div>${res}`:""}
${done||!q?`<div class="cardbox">${back(x)}</div><div class="dacts"><button class="btn" id="dlike2" aria-pressed="${st.liked.includes(x.t)}">${st.liked.includes(x.t)?"♥ Gemerkt":"♡ Merken"}</button><button class="btn" data-live="${x.t}">Kurs & News live</button></div>`:`<p class="lmeta">Beantworte die Frage, dann siehst du die Rückseite der Karte. Morgen gibt es eine neue Aktie.</p>`}
</div></div>`,"wide dayw full");
  dayDot();
  $("sheet").querySelectorAll("[data-da]").forEach(b=>b.onclick=()=>{if(d.a!=null)return;d.a=+b.dataset.da;
    const y=new Date();y.setDate(y.getDate()-1);d.streak=d.last===dayKey(y)?(d.streak||0)+1:1;d.best=Math.max(d.best||0,d.streak);d.last=k;
    if(q.opts[d.a].ok){st.quiz.xp+=10;st.quiz.ok++;}st.quiz.n++;save();openDaily()});
  const l2=$("dlike2");if(l2)l2.onclick=()=>{if(st.liked.includes(x.t))st.liked=st.liked.filter(t=>t!==x.t);else{st.liked.push(x.t);st.seen[x.t]=1;st.queue=st.queue.filter(t=>t!==x.t)}save();list();stats();renderFriends();const on=st.liked.includes(x.t);l2.setAttribute("aria-pressed",on);l2.textContent=on?"♥ Gemerkt":"♡ Merken"};
}
$("dayb").onclick=openDaily;dayDot();
// Datum wechselt, während die App offen ist
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")dayDot()});

// ---------- Einführung beim ersten Öffnen ----------
function openIntro(){
  openOv(`<div class="intro"><h2 class="ch">Willkommen bei Aktien-Swipe</h2>
<ol class="isteps">
<li><span class="ii" style="background:var(--green)">♥</span><div><b>Wischen</b>Nach rechts merkst du dir eine Firma, nach links kommt die nächste.</div></li>
<li><span class="ii" style="background:var(--blue)">↻</span><div><b>Antippen</b>Die Karte dreht sich und zeigt, womit die Firma Geld verdient.</div></li>
<li><span class="ii" style="background:var(--amber);color:#111">★</span><div><b>Jeden Tag</b>Aktie des Tages ★, Quiz mit Levels und Duelle mit Freunden.</div></li>
<li><span class="ii" style="background:var(--night)">☰</span><div><b>Merkliste</b>Notizen, Vergleich, Live-Kurse und die Entwicklung seit dem Merken.</div></li>
</ol><button class="btn pri" id="igo">Los geht's</button><p class="disc">Keine Anlageberatung. Deine Daten bleiben auf deinem Gerät, solange du nichts teilst.</p></div>`,"wide introw");
  const done=()=>{st.intro=1;save()};$("igo").onclick=()=>{done();closeOv()};$("cl").addEventListener("click",done);
}
if(!st.intro&&!st.liked.length&&!Object.keys(st.seen).length&&!/^#[fsd]=/.test(location.hash))openIntro();
else if(!st.intro){st.intro=1;save()}

// ---------- Kursverlauf seit dem Merken ----------
async function loadSince(t){
  const box=$("sincebox");if(!box)return;
  if(!st.liked.includes(t)||!liveUrl()){box.hidden=true;return}
  const x=BY[t],la=st.la&&st.la[t]||Date.now(),age=(Date.now()-la)/864e5;
  const range=age<25?"1mo":age<85?"3mo":age<175?"6mo":age<360?"1y":age<720?"2y":"5y";
  box.hidden=false;box.innerHTML=`<h4>Seit du sie gemerkt hast</h4><p class="lmeta">Lade Verlauf …</p>`;
  let h;try{h=await api(`/history?s=${encodeURIComponent(ysym(x))}&range=${range}`)}catch(e){if(box.isConnected)box.innerHTML=`<h4>Seit du sie gemerkt hast</h4><p class="lerr">${esc(e.message==="setup"?"Live-Dienst fehlt.":e.message)}</p>`;return}
  if(!box.isConnected)return;
  const pts=(h&&h.points)||[];
  if(h.error||pts.length<2){box.innerHTML=`<h4>Seit du sie gemerkt hast</h4><p class="lerr">${esc(h.error||"Kein Verlauf verfügbar. Ist der Live-Dienst auf dem neuesten Stand?")}</p>`;return}
  // Startpunkt: letzter Schlusskurs am oder vor dem Merk-Tag
  let i0=0;for(let i=0;i<pts.length;i++){if(pts[i][0]<=la+12*36e5)i0=i;else break}
  const fresh=pts.length-1-i0<2,view=fresh?pts.slice(-22):pts.slice(i0),p0=pts[i0][1],p1=pts[pts.length-1][1],ch=(p1/p0-1)*100;
  const W=320,H=110,pad=8,vs=view.map(p=>p[1]),mn=Math.min(...vs),mx=Math.max(...vs),sp=mx-mn||1;
  const X=i=>pad+i*(W-2*pad)/(view.length-1),Y=v=>pad+(H-2*pad)*(1-(v-mn)/sp);
  const line=view.map((p,i)=>`${X(i).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(" ");
  const k0=fresh?view.length-1:0,col=ch>=0?"var(--green)":"var(--red)";
  const dt=v=>new Date(v).toLocaleDateString("de-DE");
  box.innerHTML=`<h4>Seit du sie gemerkt hast</h4>
<div class="sinc"><b class="${ch>0.05?"up":ch<-0.05?"dn":""}">${fresh?"gerade erst gemerkt":esc(signed(ch,1))+" %"}</b><small>${fresh?`Gemerkt am ${dt(la)}. Der Verlauf füllt sich mit jedem Handelstag, hier die letzten Wochen.`:`Gemerkt am ${dt(la)} bei ${esc(money(p0,h.currency))} · zuletzt ${esc(money(p1,h.currency))}`}</small></div>
<svg class="schart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Kursverlauf ${esc(x.n)}"><polygon points="${X(fresh?0:0).toFixed(1)},${H} ${line} ${X(view.length-1).toFixed(1)},${H}" fill="${col}" opacity=".12"/><polyline points="${line}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(k0).toFixed(1)}" cy="${Y(view[k0][1]).toFixed(1)}" r="5" fill="var(--card)" stroke="${col}" stroke-width="2.4"/><text x="${Math.min(Math.max(X(k0),14),W-14).toFixed(1)}" y="${Math.max(Y(view[k0][1])-10,12).toFixed(1)}" text-anchor="middle" font-size="13" fill="${col}">♥</text></svg>
<p class="disc">Tagesschlusskurse über deinen Live-Dienst (Yahoo Finance), ggf. verzögert. Keine Anlageberatung.</p>`;
}

// ---------- Quiz-Duell: gleiche 10 Fragen, Ergebnis per Link ----------
const DN=10;
const newSeed=()=>{const r=rnd(4);return((r[0]<<24|r[1]<<16|r[2]<<8|r[3])>>>0)||1};
function genDuel(seed){return seeded(seed,()=>{const out=[],used=new Set();let last=null,guard=0;
  while(out.length<DN&&guard++<500){const x=pick(S);if(used.has(x.t))continue;
    const ts=QT.filter(t=>t[0]!==last),w=ts.map(t=>t[2]),sum=w.reduce((a,b)=>a+b,0);let r=Math.random()*sum,k=0;while(r>w[k]){r-=w[k];k++}
    const g=ts[k][3](x);if(!validQ(g))continue;used.add(x.t);last=ts[k][0];out.push({t:x.t,q:g.q,opts:g.opts.map(o=>({t:o.t,ok:!!o.ok})),info:g.info||""})}
  return out})}
st.duels=st.duels||{};st.myName=st.myName||"";
let D=null;
const myName=()=>st.myName||(st.share&&st.share.name)||"";
const duelLink=(seed,score)=>location.origin+location.pathname+`#d=${seed.toString(36)}&p=${score}&n=${encodeURIComponent(myName()||"Jemand")}`+withU();
const verdict=(a,b,nb)=>a>b?"Du gewinnst!":a<b?`${esc(nb)} gewinnt.`:"Unentschieden!";
function openDuel(seed,from){
  const rec=st.duels[seed];
  if(from&&rec){rec.their=from;save();renderFriends()}
  if(rec&&rec.my!=null){duelResult(seed);return}
  D={seed,qs:genDuel(seed),i:0,ok:0,a:null,from:from||(rec&&rec.their)||null};
  const fr=D.from;
  openOv(`<div class="duel"><h2 class="ch">Quiz-Duell</h2>
${fr?`<p class="dchal"><b>${esc(fr.n)}</b> fordert dich heraus und hat <b>${fr.p} von ${DN}</b> richtig. Schaffst du mehr?</p>`:`<p class="lmeta">Du spielst ${DN} Fragen. Danach schickst du einem Freund den Link, und er bekommt genau dieselben Fragen.</p>`}
<label for="dname"><b>Dein Name</b> (sieht dein Gegner)</label><input id="dname" class="sq" maxlength="24" value="${esc(myName())}" placeholder="z. B. Anna" autocomplete="nickname">
<button class="btn pri" id="dgo">Los geht's</button></div>`,"wide duelw full");
  $("dgo").onclick=()=>{const n=$("dname").value.trim().replace(/[<>]/g,"").slice(0,24);if(!n){$("dname").focus();return}st.myName=n;save();duelQ()};
}
function duelQ(){
  const q=D.qs[D.i],done=D.a!=null,x=BY[q.t];
  openOv(`<div class="duel"><div class="dprog"><span>Frage ${D.i+1} von ${DN}</span><span>${D.ok} richtig</span></div><i class="dbar"><b style="width:${(D.i+(done?1:0))/DN*100}%"></b></i>
<p class="dq">${esc(q.q)}</p><div class="opts">${q.opts.map((o,i)=>`<button class="opt ${done?(o.ok?"ok":i===D.a?"bad":"dim"):""}" data-dq="${i}" ${done?"disabled":""}><b>${i+1}</b>${esc(o.t)}</button>`).join("")}</div>
${done?`<p class="fmsg ${q.opts[D.a].ok?"ok":"err"}">${q.opts[D.a].ok?pick(PRAISE):"Leider nicht."} ${esc(q.info||"")}${x&&!q.opts[D.a].ok?` <small>(${esc(x.n)})</small>`:""}</p><button class="btn pri" id="dnext">${D.i+1<DN?"Nächste Frage →":"Ergebnis ansehen"}</button>`:""}</div>`,"wide duelw full");
  $("sheet").querySelectorAll("[data-dq]").forEach(b=>b.onclick=()=>{if(D.a!=null)return;D.a=+b.dataset.dq;if(q.opts[D.a].ok)D.ok++;duelQ()});
  const nx=$("dnext");if(nx){nx.focus();nx.onclick=()=>{D.i++;D.a=null;if(D.i<DN)duelQ();else{const r=st.duels[D.seed]||{};st.duels[D.seed]=Object.assign(r,{my:D.ok,at:Date.now(),their:D.from||r.their||null});
    const ks=Object.keys(st.duels).sort((a,b)=>st.duels[b].at-st.duels[a].at);ks.slice(20).forEach(k=>delete st.duels[k]);save();renderFriends();duelResult(D.seed)}}}
}
function duelResult(seed){
  const r=st.duels[seed],th=r.their;
  const head=th?`<div class="dvs"><div><b>${r.my}</b><small>Du</small></div><span>:</span><div><b>${th.p}</b><small>${esc(th.n)}</small></div></div><p class="dverd">${verdict(r.my,th.p,th.n)}</p>`:`<div class="dvs"><div><b>${r.my}</b><small>von ${DN} richtig</small></div></div><p class="lmeta">Jetzt einen Freund herausfordern: Er bekommt dieselben ${DN} Fragen.</p>`;
  openOv(`<div class="duel"><h2 class="ch">Quiz-Duell</h2>${head}
<button class="btn pri" id="dshare">${th?"Ergebnis zurückschicken":"Freund herausfordern"}</button><button class="btn" id="dnew">Neues Duell</button><p class="fmsg" id="dmsg" hidden></p></div>`,"wide duelw full");
  $("dshare").onclick=async()=>{const url=duelLink(seed,r.my);const how=await shareOrCopy(url,"Aktien-Swipe Quiz-Duell",th?`Ich habe ${r.my} von ${DN}. Du hattest ${th.p}.`:`Ich habe ${r.my} von ${DN} richtig. Schaffst du mehr?`);
    const m=$("dmsg");if(how==="copied"){m.hidden=false;m.className="fmsg ok";m.textContent="Link kopiert. Schick ihn deinem Freund, z. B. per WhatsApp."}else if(how==="fail"){m.hidden=false;m.className="fmsg";m.textContent=url}};
  $("dnew").onclick=()=>openDuel(newSeed());
}
function duelSection(){
  // wird schon beim Start gezeichnet, bevor die Duell-Konstanten stehen
  const dl=st.duels||{},ks=Object.keys(dl).sort((a,b)=>dl[b].at-dl[a].at).slice(0,4);
  return`<div><h4>Quiz-Duell</h4><p class="small">Gleiche 10 Fragen für dich und einen Freund. Wer mehr richtig hat, gewinnt.</p><div class="frrow"><button class="btn pri" data-fa="duel">Duell starten</button></div>
${ks.length?`<ul class="dlist">${ks.map(k=>{const r=dl[k],th=r.their;return`<li><button data-dk="${k}"><span>${th?`gegen <b>${esc(th.n)}</b>`:"<b>Noch offen</b>"}</span><span class="${th&&r.my!=null?(r.my>th.p?"up":r.my<th.p?"dn":""):""}">${r.my!=null?r.my:"–"} : ${th?th.p:"?"}</span></button></li>`}).join("")}</ul>`:""}</div>`;
}
$("frb").addEventListener("click",e=>{const a=e.target.closest("[data-fa=duel]");if(a){openDuel(newSeed());return}const k=e.target.closest("[data-dk]");if(k)openDuel(+k.dataset.dk)});
function duelFromHash(){
  const m=location.hash.match(/^#d=([a-z0-9]{1,8})&p=(\d{1,2})&n=([^&]{0,80})$/i);if(!m)return;
  history.replaceState(null,"",location.pathname+location.search);
  const seed=parseInt(m[1],36),p=Math.min(+m[2],DN);let n="Freund";try{n=decodeURIComponent(m[3]).replace(/[<>]/g,"").slice(0,24)||"Freund"}catch(e){}
  if(!seed)return;openDuel(seed,{n,p});
}
duelFromHash();addEventListener("hashchange",duelFromHash);
renderFriends();

// ---------- Sicherung als Datei ----------
function renderBak(){
  const box=$("bakbox");if(!box)return;
  box.innerHTML=`<p class="lmeta">Speichert Merkliste, Notizen, Quiz-Fortschritt und Freunde in einer Datei. Beim Einspielen wird zusammengeführt, nichts wird gelöscht.${st.lastBak?` Letzte Sicherung: ${esc(new Date(st.lastBak).toLocaleDateString("de-DE"))}.`:""}</p>
<div class="dbtns"><button class="btn pri" data-bk="save">Sicherung speichern</button><button class="btn" data-bk="load">Sicherung einspielen</button></div>
<input type="file" id="bakfile" accept="application/json,.json" hidden><p id="bakmsg" class="fmsg" hidden role="status"></p>`;
  const msg=(t,err)=>{const p=$("bakmsg");p.hidden=false;p.className="fmsg "+(err?"err":"ok");p.textContent=t};
  box.onclick=async e=>{const b=e.target.closest("[data-bk]");if(!b)return;
    if(b.dataset.bk==="load"){$("bakfile").click();return}
    const d=new Date(),name=`aktien-swipe-sicherung-${d.toISOString().slice(0,10)}.json`;
    const blob=new Blob([JSON.stringify({app:"aktien-swipe",ver:1,at:d.toISOString(),data:snap()},null,1)],{type:"application/json"});
    let done=false;
    if(matchMedia("(pointer:coarse)").matches&&navigator.canShare){try{const f=new File([blob],name,{type:"application/json"});if(navigator.canShare({files:[f]})){await navigator.share({files:[f],title:"Aktien-Swipe Sicherung"});done=true}}catch(err){if(err&&err.name==="AbortError")return}}
    if(!done){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
    st.lastBak=Date.now();save();renderBak();$("bakmsg").hidden=false;$("bakmsg").className="fmsg ok";$("bakmsg").textContent="Sicherung erstellt: "+name;
  };
  $("bakfile").onchange=async e=>{const f=e.target.files[0];if(!f)return;
    try{const o=JSON.parse(await f.text());if(!o||o.app!=="aktien-swipe"||!o.data||!Array.isArray(o.data.liked))throw 0;
      const before=st.liked.length,nb=Object.keys(st.notes).length;
      applySnap(merge({},snap(),o.data));save();
      msg(`Eingespielt ✓ ${st.liked.length-before} neue Aktien, ${Object.keys(st.notes).length-nb} neue Notizen (Sicherung vom ${new Date(o.at).toLocaleDateString("de-DE")}).`)}
    catch(err){msg("Das ist keine gültige Aktien-Swipe-Sicherung.",true)}
    e.target.value=""};
}
if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&!/claude|anthropic/.test(location.hostname)){try{
  // updateViaCache "none": sw.js nie aus dem Browser-Zwischenspeicher holen, damit Updates sofort erkannt werden
  const had=!!navigator.serviceWorker.controller,t0=Date.now();let done=false;
  navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>r.update()).catch(()=>{});
  // Kommt direkt nach dem Start eine neue Fassung an, einmal neu laden, damit alle Dateien zusammenpassen
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had&&!done&&Date.now()-t0<15000&&$("ov").hidden){done=true;location.reload()}});
}catch(e){}}

// ---------- App weiterempfehlen (Link bringt die Live-Adresse mit) ----------
function renderRec(){
  const b=$("recbox");if(!b)return;
  const d=$("so-rec");if(d)d.hidden=!liveUrl();if(!liveUrl())return;
  b.innerHTML=`<p class="lmeta">Mit diesem Link haben Freunde gleich Live-Kurse, Freundeslisten und Geräte-Abgleich, ohne etwas einzutragen.</p><div class="dbtns"><button class="btn pri" id="recgo">Link teilen</button></div><p class="lmeta" id="recmsg" role="status"></p>`;
  $("recgo").onclick=async()=>{const url=location.origin+location.pathname+"#u="+encodeURIComponent(liveUrl());
    const how=await shareOrCopy(url,"Aktien-Swipe","Wisch dich durch 220 Aktien und finde heraus, womit die Firmen ihr Geld verdienen:");
    $("recmsg").textContent=how==="copied"?"Link kopiert ✓":how==="fail"?"Dein Link: "+url:""};
}

// ---------- Anonyme Nutzungszählung ----------
// Höchstens einmal am Tag: Startwoche, ob es die erste Meldung in Woche n ist, Wischer und Quizantworten seit der letzten Meldung.
// Keine Kennung, keine Aktien, keine Namen. Abschaltbar in den Einstellungen; bei „Do Not Track“ wird nichts gesendet.
const APPV="2026-12";
const dstr=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const dnum=s=>Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))/864e5;
const noTrack=()=>navigator.doNotTrack==="1"||navigator.globalPrivacyControl===true;
if(!st.met){const t=new Date(),m=new Date(t);m.setDate(t.getDate()-(t.getDay()+6)%7);st.met={s:dstr(t),c:dstr(m),last:"",wk:-1,sw:0,q:0};save()}
let metBusy=false;
async function metPing(){
  const M=st.met;if(metBusy||!M||M.off||noTrack()||!liveUrl())return;
  const t=dstr(new Date());if(M.last===t)return;
  const k=Math.floor((dnum(t)-dnum(M.s))/7),n=k>M.wk?k:-1;
  metBusy=true;
  try{const r=await fetch(liveUrl()+"/m",{method:"POST",headers:{"Content-Type":"application/json"},body:J({c:M.c,n,sw:M.sw,q:M.q,v:APPV}),keepalive:true});
    if(r.ok){M.last=t;if(n>=0)M.wk=n;M.sw=0;M.q=0;save()}}catch(e){}
  metBusy=false;
}
function renderMet(){
  const b=$("metbox");if(!b)return;const on=!st.met.off&&!noTrack();
  const ss=$("so-met-s");if(ss)ss.textContent=on?"an":"aus";
  b.innerHTML=`<p class="lmeta">Einmal am Tag meldet die App ${liveUrl()?"deinem Live-Dienst":"dem Live-Dienst"}, dass sie benutzt wurde: in welcher Woche du angefangen hast, wie oft seitdem gewischt und im Quiz geantwortet wurde, und die App-Version. Keine Kennung, keine Aktien, keine Namen. So sieht man, ob Leute wiederkommen.</p>
<label class="chk"><input type="checkbox" id="meton"${on?" checked":""}> Zählung erlauben</label>${noTrack()?`<p class="lmeta">Dein Browser bittet darum, nicht gezählt zu werden („Do Not Track“). Deshalb sendet die App nichts.</p>`:""}${liveUrl()?`<p class="lmeta"><a href="${esc(liveUrl())}/stats" target="_blank" rel="noopener">Auswertung ansehen ↗</a></p>`:""}`;
  $("meton").onchange=e=>{st.met.off=!e.target.checked;save();renderMet();if(!st.met.off)metPing()};
}
metPing();
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")metPing()});
}
