/* StudyHub — catalogue + search/filter/favourites (no dependencies, works offline) */
// p: "free" = truly 100% free · "tier" = free tier/freemium with limits
const TOOLS = [
 // ---------- NOTES & PDFs ----------
 {n:"NCERT Books (Official)",u:"https://ncert.nic.in/textbook.php",c:"Notes & PDFs",t:"Online + Download",p:"free",i:"📄",d:"Official NCERT textbooks as free PDFs for Classes 1–12, in Hindi and English. The book every board exam follows.",tags:["NCERT","PDF","textbooks","CBSE"],plat:"Web · PDF download",best:"Board study, chapter-wise PDFs"},
 {n:"OpenStax",u:"https://openstax.org",c:"Notes & PDFs",t:"Online + Download",p:"free",i:"📚",d:"Free peer-reviewed textbooks from Rice University — physics, chemistry, maths, economics and more. PDF download, no cost.",tags:["textbooks","PDF","college"],plat:"Web · PDF",best:"Free college-level textbooks"},
 {n:"Internet Archive Textbooks",u:"https://archive.org/details/textbooks",c:"Notes & PDFs",t:"Online + Download",p:"free",i:"🗄️",d:"Millions of free books and textbooks scanned by the Internet Archive. Borrow or download in many subjects.",tags:["books","PDF","library"],plat:"Web browser",best:"Old & rare textbooks free"},
 {n:"Project Gutenberg",u:"https://www.gutenberg.org",c:"Notes & PDFs",t:"Online + Download",p:"free",i:"📖",d:"70,000+ free English books — literature, history and science classics. Download as PDF, ePub or Kindle format.",tags:["books","English","classics"],plat:"Web · PDF · ePub",best:"Free English books for reading"},

 // ---------- VIDEO LECTURES ----------
 {n:"Khan Academy",u:"https://www.khanacademy.org",c:"Video Lectures",t:"Online",p:"free",i:"🎬",d:"World-class free lessons and practice for maths, science, economics and test prep (SAT etc.). Personalised by level.",tags:["video lessons","practice","maths","science"],plat:"Web · iOS · Android",best:"Concept learning + practice, free forever"},
 {n:"Physics Wallah (YouTube)",u:"https://www.youtube.com/@PhysicsWallah",c:"Video Lectures",t:"Online",p:"free",i:"⚛️",d:"India's beloved free YouTube teaching for JEE, NEET and boards — full chapters, one-shots and revision marathons.",tags:["JEE","NEET","one-shot","Hindi"],plat:"Web · YouTube app",best:"Free JEE/NEET/board one-shot lectures"},
 {n:"MIT OpenCourseWare",u:"https://ocw.mit.edu",c:"Video Lectures",t:"Online",p:"free",i:"🎓",d:"Actual MIT course materials — lecture videos, notes and problem sets from MIT, free to everyone.",tags:["MIT","college","lectures"],plat:"Web browser",best:"University-level lectures, free"},
 {n:"CrashCourse",u:"https://www.youtube.com/@crashcourse",c:"Video Lectures",t:"Online",p:"free",i:"💥",d:"Fast, fun 10-minute animated lessons on physics, chemistry, biology, history, economics and more.",tags:["YouTube","animated","quick lessons"],plat:"Web · YouTube app",best:"Quick concept revision in 10 minutes"},

 // ---------- MATHS & SCIENCE ----------
 {n:"PhET Simulations",u:"https://phet.colorado.edu",c:"Maths & Science",t:"Online",p:"free",i:"🔬",d:"Free interactive science & maths simulations from the University of Colorado — play with physics, chemistry and biology.",tags:["simulations","physics","interactive"],plat:"Web browser",best:"Learning science by doing experiments"},
 {n:"Desmos Calculator",u:"https://www.desmos.com/calculator",c:"Maths & Science",t:"Online",p:"free",i:"📈",d:"Beautiful free graphing calculator: plot equations, sliders, geometry and scientific calculator in the browser.",tags:["graphing","calculator","geometry"],plat:"Web · iOS · Android",best:"Graphs & maths visualisation"},
 {n:"GeoGebra",u:"https://www.geogebra.org",c:"Maths & Science",t:"Online + Download",p:"free",i:"📐",d:"Free maths playground: geometry, algebra, 3D graphs and probability simulations, with ready-made classroom activities.",tags:["geometry","algebra","3D graphs"],plat:"Web · Windows · Mac · Linux",best:"Interactive geometry & algebra"},
 {n:"CK-12",u:"https://www.ck12.org",c:"Maths & Science",t:"Online",p:"free",i:"🧪",d:"Free adaptive textbooks and practice for maths and science (K–12 and college), with videos and real-world examples.",tags:["adaptive","practice","K-12"],plat:"Web · iOS · Android",best:"Adaptive maths & science practice"},

 // ---------- ENGLISH & EXAMS ----------
 {n:"British Council LearnEnglish",u:"https://learnenglish.britishcouncil.org",c:"English & Exams",t:"Online",p:"free",i:"✏️",d:"Free English lessons, grammar, vocabulary games and level tests from the British Council — A1 to C1.",tags:["English","grammar","vocabulary"],plat:"Web · iOS · Android",best:"Improving English, free structured levels"},
 {n:"Vocab.com",u:"https://www.vocab.com",c:"English & Exams",t:"Online",p:"tier",i:"🔤",d:"Learn words adaptively: the site learns which words you know and quizzes you smarter. Free basic use, dictionary included.",tags:["vocabulary","words","dictionary"],plat:"Web browser",best:"Building strong vocabulary daily"},
 {n:"IndiaBIX",u:"https://www.indiabix.com",c:"English & Exams",t:"Online",p:"free",i:"🏆",d:"Free aptitude tests and MCQs for campus placements and govt exams — quantitative, reasoning, verbal, with answers.",tags:["aptitude","placement","MCQ practice"],plat:"Web browser",best:"Placement & aptitude practice"},
 {n:"Merriam-Webster Dictionary",u:"https://www.merriam-webster.com",c:"English & Exams",t:"Online",p:"free",i:"📕",d:"The trusted free dictionary & thesaurus: meanings, pronunciation, example sentences and word of the day.",tags:["dictionary","meanings","pronunciation"],plat:"Web · iOS · Android",best:"Word meanings, instantly"},

 // ---------- STUDY APPS ----------
 {n:"Anki",u:"https://apps.ankiweb.net",c:"Study Apps",t:"Online + Download",p:"free",i:"🃏",d:"The gold-standard spaced-repetition flashcard app. Desktop app is 100% free; make your own decks or download shared decks.",tags:["flashcards","memory","spaced repetition"],plat:"Windows · Mac · Linux · Web",best:"Remembering anything, long-term"},
 {n:"Quizlet",u:"https://quizlet.com",c:"Study Apps",t:"Online + Download",p:"tier",i:"🧠",d:"Flashcards, games and AI study modes made by millions of students. Free flashcards work; some AI features are paid.",tags:["flashcards","games","study sets"],plat:"Web · iOS · Android",best:"Fun flashcards & study games"},
 {n:"WolframAlpha",u:"https://www.wolframalpha.com",c:"Study Apps",t:"Online",p:"tier",i:"➗",d:"Ask maths/science questions in plain words and get step-by-step answers. Free basic answers; Pro unlocks full solutions.",tags:["maths","step-by-step","answers"],plat:"Web · iOS · Android",best:"Checking maths steps & answers"},
];

const $ = s => document.querySelector(s);
const grid = $("#grid"), empty = $("#empty");
const state = { cat:"All", type:"all", q:"", favOnly:false, sort:"featured" };
const favs = new Set(JSON.parse(localStorage.getItem("st-favs") || "[]"));
const saveFavs = () => localStorage.setItem("st-favs", JSON.stringify([...favs]));

const esc = s => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const matchesType = t => state.type === "all" ? true : state.type === "100% Free" ? t.p === "free" : true;

function filtered(){
  const q = state.q.trim().toLowerCase();
  let list = TOOLS.filter(t =>
    (state.cat === "All" || t.c === state.cat) && matchesType(t) &&
    (!state.favOnly || favs.has(t.n)) &&
    (!q || [t.n,t.d,t.c,t.best, ...(t.tags||[])].join(" ").toLowerCase().includes(q)));
  if (state.sort === "az") list.sort((a,b)=>a.n.localeCompare(b.n));
  if (state.sort === "free") list.sort((a,b)=>(b.p==="free"?1:0)-(a.p==="free"?1:0));
  return list;
}

function cardHTML(t){
  const fav = favs.has(t.n);
  return `<article class="card" data-name="${esc(t.n)}" tabindex="0" role="button" aria-label="Details for ${esc(t.n)}">
    <div class="card-top"><div class="icon" aria-hidden="true">${t.i}</div>
      <div><div class="cat">${esc(t.c)}</div><h3>${esc(t.n)}</h3></div>
      <button class="fav ${fav?"on":""}" data-fav="${esc(t.n)}" type="button" aria-label="${fav?"Remove":"Save"} ${esc(t.n)} ${fav?"from":"to"} favourites" aria-pressed="${fav}">${fav?"★":"☆"}</button></div>
    <p>${esc(t.d)}</p>
    <div class="tags">${(t.tags||[]).slice(0,4).map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div>
    <div class="badges"><span class="badge ${t.p==="free"?"b-free":"b-tier"}">${t.p==="free"?"🆓 100% Free":"Free tier"}</span>
      <span class="badge b-type">${esc(t.t)}</span></div>
    <div class="card-actions"><a class="btn primary visit" href="${t.u}" target="_blank" rel="noopener noreferrer">Open ↗</a></div>
  </article>`;
}

function render(){
  const list = filtered();
  grid.innerHTML = list.map(cardHTML).join("");
  empty.classList.toggle("hidden", list.length > 0);
  $("#resultCount").textContent = `Showing ${list.length} of ${TOOLS.length}` +
    (state.q ? ` for “${state.q}”` : "") + (favs.size ? ` · ⭐ ${favs.size} saved` : "");
}
function renderCats(){
  const cats = ["All", ...new Set(TOOLS.map(t=>t.c))];
  $("#categoryBar").innerHTML = cats.map(c=>{
    const n = c==="All" ? TOOLS.length : TOOLS.filter(t=>t.c===c).length;
    return `<button class="pill ${state.cat===c?"active":""}" data-cat="${esc(c)}" type="button" role="tab" aria-selected="${state.cat===c}">${esc(c)}<span class="n">${n}</span></button>`;
  }).join("");
}
function renderStats(){
  const free = TOOLS.filter(t=>t.p==="free").length;
  $("#stats").innerHTML = `<span class="stat">📚 <span>${TOOLS.length}</span> free study sites</span><span class="stat">🆓 <span>${free}</span> truly 100% free</span><span class="stat">⏱️ <span>3</span> tools on this page</span>`;
}
function toggleFav(name){
  favs.has(name) ? favs.delete(name) : favs.add(name);
  saveFavs(); render();
}

// Modal
const modal = $("#detailModal");
function openTool(name){
  const t = TOOLS.find(x=>x.n===name); if(!t) return;
  const fav = favs.has(t.n);
  $("#modalBody").innerHTML = `<div class="modal-head"><div class="icon" style="font-size:2rem;width:64px;height:64px">${t.i}</div>
    <div><div class="cat">${esc(t.c)}</div><h2 id="modalTitle">${esc(t.n)}</h2></div></div>
    <p>${esc(t.d)}</p>
    <dl class="kv"><dt>Price</dt><dd>${t.p==="free"?"🆓 100% free":"Free tier — paid extras exist"}</dd>
    <dt>Type</dt><dd>${esc(t.t)}</dd><dt>Platform</dt><dd>${esc(t.plat)}</dd>
    <dt>Best for</dt><dd>${esc(t.best)}</dd><dt>Tags</dt><dd>${esc((t.tags||[]).join(", "))}</dd></dl>
    <div style="display:flex;gap:.6rem;flex-wrap:wrap"><a class="btn primary" href="${t.u}" target="_blank" rel="noopener noreferrer">Open official site ↗</a>
    <button class="btn" type="button" id="modalFav">${fav?"★ Saved":"☆ Save to favourites"}</button></div>`;
  $("#modalFav").onclick = () => { toggleFav(t.n); openTool(t.n); };
  modal.showModal();
}

// Events
document.addEventListener("click", e => {
  const fav = e.target.closest("[data-fav]");
  if (fav){ e.stopPropagation(); toggleFav(fav.dataset.fav); return; }
  const pill = e.target.closest("[data-cat]");
  if (pill){ state.cat = pill.dataset.cat; renderCats(); render(); return; }
  const chip = e.target.closest("[data-type]");
  if (chip){ state.type = chip.dataset.type; document.querySelectorAll("[data-type]").forEach(c=>c.classList.toggle("active", c===chip)); render(); return; }
  const quick = e.target.closest("[data-quick]");
  if (quick){ state.cat = quick.dataset.quick; renderCats(); render(); }
  if (e.target.closest(".card") && !e.target.closest("a")){
    openTool(e.target.closest(".card").dataset.name);
  }
});
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && document.activeElement?.classList.contains("card")){
    openTool(document.activeElement.dataset.name);
  }
});
$("#heroSearch").addEventListener("input", e => { state.q = e.target.value; render(); });
$("#sortSel").addEventListener("change", e => { state.sort = e.target.value; render(); });
$("#favToggle").addEventListener("click", e => {
  state.favOnly = !state.favOnly; e.currentTarget.setAttribute("aria-pressed", state.favOnly); render();
});
$("#clearBtn").addEventListener("click", () => {
  Object.assign(state,{cat:"All",type:"all",q:"",favOnly:false});
  $("#heroSearch").value=""; $("#favToggle").setAttribute("aria-pressed","false");
  document.querySelectorAll("[data-type]").forEach(c=>c.classList.toggle("active", c.dataset.type==="all"));
  renderCats(); render();
});
$("#surpriseBtn").addEventListener("click", () => { const pool = filtered(); if (pool.length) openTool(pool[Math.floor(Math.random()*pool.length)].n); });
$("#modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
$("#themeBtn").addEventListener("click", () => {
  const light = document.body.classList.toggle("light");
  localStorage.setItem("st-theme", light ? "light" : "dark");
  $("#themeBtn").textContent = light ? "🌙 Theme" : "☀️ Theme";
});
if (localStorage.getItem("st-theme") === "light"){ document.body.classList.add("light"); $("#themeBtn").textContent = "🌙 Theme"; }

renderStats(); renderCats(); render();
