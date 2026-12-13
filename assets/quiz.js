/* StudyHub — Practice Test engine (100% original questions)
   Timed MCQ test · JEE-style marking (+4 / −1 / 0) · Score analysis · Answer review */
(function(){
"use strict";
const $ = s => document.querySelector(s);
const shuffle = arr => { const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const fmt = s => String(Math.floor(Math.max(0,s)/60)).padStart(2,"0") + ":" + String(Math.max(0,s)%60).padStart(2,"0");
const LETTERS = ["A","B","C","D"];

/* ---------------- Original question bank (written for StudyHub) ---------------- */
const BANK = [
 /* Maths */
 {s:"Maths",q:"If x² − 5x + 6 = 0, the roots are:",o:["1 and 6","2 and 3","5 and 6","−2 and −3"],a:1,e:"x² − 5x + 6 = (x−2)(x−3), so x = 2 or x = 3."},
 {s:"Maths",q:"Derivative of x³ + 2x at x = 2 is:",o:["10","12","14","16"],a:2,e:"d/dx (x³+2x) = 3x²+2. At x=2: 3(4)+2 = 14."},
 {s:"Maths",q:"sin²θ + cos²θ equals:",o:["0","1","tan θ","2"],a:1,e:"This is the fundamental Pythagorean identity — always 1."},
 {s:"Maths",q:"log₁₀(1000) =",o:["2","3","10","100"],a:1,e:"10³ = 1000, so log₁₀(1000) = 3."},
 {s:"Maths",q:"Sum of the first 10 natural numbers is:",o:["45","50","55","100"],a:2,e:"n(n+1)/2 = 10×11/2 = 55."},
 {s:"Maths",q:"Slope of the line through (1, 2) and (3, 6) is:",o:["1","2","3","4"],a:1,e:"Slope = (6−2)/(3−1) = 4/2 = 2."},
 {s:"Maths",q:"Area of a circle of radius 7 cm (use π = 22/7) is:",o:["44 cm²","77 cm²","154 cm²","308 cm²"],a:2,e:"πr² = (22/7)×49 = 154 cm²."},
 {s:"Maths",q:"12.5% of 640 equals:",o:["64","72","80","96"],a:2,e:"640 × 0.125 = 80. (12.5% = 1/8, and 640/8 = 80.)"},
 {s:"Maths",q:"Probability of drawing an ace from a 52-card deck is:",o:["1/52","1/13","1/4","4/13"],a:1,e:"4 aces out of 52 cards = 4/52 = 1/13."},
 {s:"Maths",q:"If f(x) = 2x + 3, then f(4) =",o:["8","10","11","14"],a:2,e:"f(4) = 2(4)+3 = 11."},
 /* Physics */
 {s:"Physics",q:"SI unit of force is:",o:["Joule","Newton","Watt","Pascal"],a:1,e:"Force is measured in newtons (N). Joule is energy, Watt is power, Pascal is pressure."},
 {s:"Physics",q:"A 2 kg object moving at 3 m/s has kinetic energy:",o:["3 J","6 J","9 J","12 J"],a:2,e:"KE = ½mv² = ½ × 2 × 3² = 9 J."},
 {s:"Physics",q:"A 12 V battery drives 3 A current. Resistance is:",o:["2 Ω","4 Ω","6 Ω","36 Ω"],a:1,e:"By Ohm's law, R = V/I = 12/3 = 4 Ω."},
 {s:"Physics",q:"Acceleration due to gravity on Earth is approximately:",o:["1.6 m/s²","9.8 m/s²","98 m/s²","3.8 m/s²"],a:1,e:"g ≈ 9.8 m/s² on Earth's surface."},
 {s:"Physics",q:"Speed of light in vacuum is approximately:",o:["3 × 10⁶ m/s","3 × 10⁸ m/s","3 × 10¹⁰ m/s","1.5 × 10⁸ m/s"],a:1,e:"c ≈ 3 × 10⁸ m/s in vacuum."},
 {s:"Physics",q:"Momentum of a 5 kg object moving at 4 m/s is:",o:["5 kg·m/s","20 kg·m/s","9 kg·m/s","1.25 kg·m/s"],a:1,e:"p = mv = 5 × 4 = 20 kg·m/s."},
 {s:"Physics",q:"An object in free fall from rest reaches speed ≈19.6 m/s after:",o:["1 s","2 s","4 s","5 s"],a:1,e:"v = gt = 9.8 × 2 = 19.6 m/s after 2 seconds."},
 {s:"Physics",q:"Which instrument measures electric current?",o:["Voltmeter","Ammeter","Thermometer","Barometer"],a:1,e:"An ammeter measures current in amperes, connected in series."},
 {s:"Physics",q:"Energy stored in a stretched spring is called:",o:["Kinetic energy","Heat energy","Elastic potential energy","Chemical energy"],a:2,e:"A stretched/compressed spring stores elastic potential energy."},
 {s:"Physics",q:"SI unit of frequency is:",o:["Second","Metre","Hertz","Joule"],a:2,e:"Frequency is measured in hertz (Hz) — cycles per second."},
 /* Chemistry */
 {s:"Chemistry",q:"Chemical symbol of gold is:",o:["Ag","Au","Gd","Go"],a:1,e:"Gold is Au, from the Latin 'aurum'."},
 {s:"Chemistry",q:"Atomic number of carbon is:",o:["4","6","8","12"],a:1,e:"Carbon has 6 protons, so its atomic number is 6."},
 {s:"Chemistry",q:"pH of a neutral solution at 25°C is:",o:["0","1","7","14"],a:2,e:"Pure water is neutral with pH 7."},
 {s:"Chemistry",q:"NaCl is commonly known as:",o:["Baking soda","Table salt","Washing soda","Baking powder"],a:1,e:"Sodium chloride (NaCl) is common table salt."},
 {s:"Chemistry",q:"The most abundant gas in Earth's atmosphere is:",o:["Oxygen","Carbon dioxide","Nitrogen","Argon"],a:2,e:"About 78% of air is nitrogen."},
 {s:"Chemistry",q:"Molar mass of H₂O is:",o:["10 g/mol","16 g/mol","18 g/mol","20 g/mol"],a:2,e:"2(1) + 16 = 18 g/mol."},
 {s:"Chemistry",q:"Burning wood needs which gas to continue?",o:["Carbon dioxide","Nitrogen","Oxygen","Hydrogen"],a:2,e:"Combustion needs oxygen to keep burning."},
 {s:"Chemistry",q:"An electron carries which charge?",o:["Positive","Negative","Neutral","No charge"],a:1,e:"Electrons are negatively charged particles."},
 {s:"Chemistry",q:"H₂SO₄ is:",o:["Hydrochloric acid","Sulfuric acid","Nitric acid","Acetic acid"],a:1,e:"H₂SO₄ is sulfuric acid, 'the king of chemicals'."},
 {s:"Chemistry",q:"Group 17 elements (F, Cl, Br, I) are called:",o:["Alkali metals","Halogens","Noble gases","Alkaline earth metals"],a:1,e:"Group 17 elements are the halogens."},
 /* Biology */
 {s:"Biology",q:"Site of photosynthesis in a plant cell is:",o:["Mitochondria","Chloroplast","Nucleus","Ribosome"],a:1,e:"Photosynthesis happens in chloroplasts, which contain chlorophyll."},
 {s:"Biology",q:"DNA stands for:",o:["Deoxyribonucleic acid","Diribonucleic acid","Deoxyribose nucleic atom","Dinucleic acid"],a:0,e:"DNA = deoxyribonucleic acid, the genetic material."},
 {s:"Biology",q:"Number of chambers in the human heart is:",o:["2","3","4","5"],a:2,e:"Two atria + two ventricles = 4 chambers."},
 {s:"Biology",q:"Insulin is secreted by:",o:["Liver","Pancreas","Kidney","Spleen"],a:1,e:"Beta cells of the pancreas secrete insulin."},
 {s:"Biology",q:"Largest organ of the human body is:",o:["Liver","Brain","Skin","Heart"],a:2,e:"The skin is the largest organ by area and weight."},
 {s:"Biology",q:"Universal donor blood group is:",o:["A+","O−","B+","AB+"],a:1,e:"O negative can be given to patients of any group in emergencies."},
 {s:"Biology",q:"In an ecosystem, producers are:",o:["Herbivores","Decomposers","Green plants","Carnivores"],a:2,e:"Green plants make their own food, so they are the producers."},
 {s:"Biology",q:"Vitamin made in skin with sunlight help is vitamin:",o:["A","B12","C","D"],a:3,e:"Sunlight helps skin make vitamin D for strong bones."},
 {s:"Biology",q:"Red blood cells mainly carry:",o:["Nutrients","Oxygen","Carbon dioxide only","Hormones"],a:1,e:"RBCs carry oxygen using haemoglobin."},
 {s:"Biology",q:"Blood is filtered by which organ?",o:["Liver","Lungs","Kidneys","Stomach"],a:2,e:"Kidneys filter waste from the blood to form urine."},
 /* English */
 {s:"English",q:"Synonym of 'rapid' is:",o:["Slow","Fast","Weak","Late"],a:1,e:"'Rapid' means fast or quick."},
 {s:"English",q:"Antonym of 'transparent' is:",o:["Clear","Opaque","Glass","Shiny"],a:1,e:"Opaque means light cannot pass through — the opposite of transparent."},
 {s:"English",q:"Plural of 'child' is:",o:["Childs","Childes","Children","Childrens"],a:2,e:"Child → children (irregular plural)."},
 {s:"English",q:"Past tense of 'go' is:",o:["Goed","Gone only","Went","Going"],a:2,e:"Go → went (past tense) → gone (past participle)."},
 {s:"English",q:"Correct spelling is:",o:["Occured","Occurred","Occuring","Ocured"],a:1,e:"'Occurred' — double c, double r, based on the Latin root."},
 {s:"English",q:"A group of lions is called a:",o:["Herd","Pack","Pride","Swarm"],a:2,e:"A group of lions is a pride."},
];

/* ---------------- State & elements ---------------- */
const setupBox = $("#quizSetup"), examBox = $("#quizExam"), resultBox = $("#quizResult");
const subjSel = $("#qSubject"), countSel = $("#qCount"), timerSel = $("#qTimer");
const MARK_CORRECT = 4, MARK_WRONG = -1;

let state = null;   /* {qs:[{...shuffled options, answer, chosen}], idx, timer, secondsLeft, startedAt} */

/* ---------------- Setup helpers ---------------- */
function poolFor(subject){
  return subject === "Mixed" ? [...BANK] : BANK.filter(q => q.s === subject);
}
function updatePoolInfo(){
  const n = poolFor(subjSel.value).length;
  $("#qPoolInfo").textContent = n + " original questions available for this subject.";
}
subjSel.addEventListener("change", updatePoolInfo);
updatePoolInfo();

/* History (best score / tests taken, stored only in the browser) */
function loadHistory(){
  try { return JSON.parse(localStorage.getItem("sh-test-history") || "[]"); } catch(e){ return []; }
}
function renderHistory(){
  const h = loadHistory();
  $("#qHistory").textContent = h.length
    ? "🏆 Tests taken: " + h.length + " · Best: " + Math.max(...h.map(x => x.pct)) + "%"
    : "No tests yet — your best score will appear here after your first test.";
}
renderHistory();

/* ---------------- Start test ---------------- */
$("#qStartBtn").addEventListener("click", () => {
  const pool = shuffle(poolFor(subjSel.value));
  const want = parseInt(countSel.value, 10);
  const picked = pool.slice(0, Math.min(want, pool.length));
  const qs = picked.map(q => {
    const order = shuffle(q.o.map((_, i) => i));
    return { s:q.s, q:q.q, e:q.e, options: order.map(i => q.o[i]), answer: order.indexOf(q.a), chosen: -1 };
  });
  let seconds = -1; /* -1 = no timer */
  if (timerSel.value === "exam") seconds = qs.length * 60;
  if (timerSel.value === "relaxed") seconds = qs.length * 120;
  state = { qs, idx: 0, secondsLeft: seconds, totalSeconds: seconds, timerId: null, startedAt: Date.now() };
  window.__quizState = state;
  setupBox.classList.add("hidden");
  resultBox.classList.add("hidden");
  examBox.classList.remove("hidden");
  renderQuestion();
  if (seconds > 0){
    state.timerId = setInterval(() => {
      state.secondsLeft--;
      updateTimerUI();
      if (state.secondsLeft <= 0){ finishTest(true); }
    }, 1000);
  }
  updateTimerUI();
  examBox.scrollIntoView({behavior:"smooth", block:"start"});
});

function updateTimerUI(){
  const el = $("#exTimer");
  if (!state || state.totalSeconds < 0){ el.textContent = "No timer"; el.classList.remove("danger"); return; }
  el.textContent = fmt(state.secondsLeft);
  el.classList.toggle("danger", state.secondsLeft <= 60);
}

/* ---------------- Exam screen ---------------- */
function renderQuestion(){
  const q = state.qs[state.idx];
  $("#exSubject").textContent = q.s;
  $("#exProgressText").textContent = "Question " + (state.idx+1) + " of " + state.qs.length;
  $("#exBar").style.width = ((state.idx) / state.qs.length * 100) + "%";
  $("#exQuestion").textContent = "Q" + (state.idx+1) + ". " + q.q;
  const box = $("#exOptions");
  box.innerHTML = "";
  q.options.forEach((opt, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "opt" + (q.chosen === i ? " selected" : "");
    b.setAttribute("aria-pressed", q.chosen === i ? "true" : "false");
    b.innerHTML = '<span class="opt-letter">' + LETTERS[i] + '</span><span></span>';
    b.children[1].textContent = opt;
    b.addEventListener("click", () => { q.chosen = i; renderQuestion(); });
    box.appendChild(b);
  });
  $("#exPrev").disabled = state.idx === 0;
  $("#exNext").textContent = (state.idx === state.qs.length-1) ? "Last question" : "Next →";
  renderPalette();
}
function renderPalette(){
  const pal = $("#exPalette");
  pal.innerHTML = "";
  state.qs.forEach((q, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = i+1;
    b.className = "pal-btn" + (q.chosen >= 0 ? " answered" : "") + (i === state.idx ? " current-btn" : "");
    b.addEventListener("click", () => { state.idx = i; renderQuestion(); });
    pal.appendChild(b);
  });
  const answered = state.qs.filter(q => q.chosen >= 0).length;
  $("#exAnswered").textContent = answered + " / " + state.qs.length + " answered";
}
$("#exPrev").addEventListener("click", () => { if (state.idx > 0){ state.idx--; renderQuestion(); } });
$("#exNext").addEventListener("click", () => { if (state.idx < state.qs.length-1){ state.idx++; renderQuestion(); } });
$("#exClear").addEventListener("click", () => { state.qs[state.idx].chosen = -1; renderQuestion(); });
$("#exSubmit").addEventListener("click", () => {
  const skipped = state.qs.filter(q => q.chosen < 0).length;
  if (skipped > 0 && !confirm("You have " + skipped + " unanswered question(s). Submit anyway?")) return;
  finishTest(false);
});

/* ---------------- Result & analysis ---------------- */
function finishTest(auto){
  if (!state) return;
  if (state.timerId) clearInterval(state.timerId);
  const qs = state.qs;
  let correct = 0, wrong = 0, skipped = 0;
  qs.forEach(q => {
    if (q.chosen < 0) skipped++;
    else if (q.chosen === q.answer) correct++;
    else wrong++;
  });
  const marks = correct*MARK_CORRECT + wrong*MARK_WRONG;
  const maxMarks = qs.length * MARK_CORRECT;
  const pct = Math.round(marks / maxMarks * 100);
  const accuracy = (correct+wrong) > 0 ? Math.round(correct/(correct+wrong)*100) : 0;
  const usedSec = state.totalSeconds > 0 ? Math.max(0, state.totalSeconds - state.secondsLeft) : Math.round((Date.now()-state.startedAt)/1000);

  /* subject-wise */
  const bySubj = {};
  qs.forEach(q => {
    bySubj[q.s] = bySubj[q.s] || {total:0, correct:0, attempted:0};
    bySubj[q.s].total++;
    if (q.chosen >= 0) bySubj[q.s].attempted++;
    if (q.chosen === q.answer) bySubj[q.s].correct++;
  });

  examBox.classList.add("hidden");
  resultBox.classList.remove("hidden");

  $("#resScore").textContent = marks + " / " + maxMarks + "  (" + pct + "%)" + (auto ? " · time up!" : "");
  $("#resAccuracy").textContent = accuracy + "%";
  $("#resCorrect").textContent = correct;
  $("#resWrong").textContent = wrong;
  $("#resSkipped").textContent = skipped;
  $("#resTime").textContent = fmt(usedSec);

  const subjBox = $("#resSubjects");
  subjBox.innerHTML = "";
  const weak = [];
  Object.keys(bySubj).forEach(s => {
    const d = bySubj[s];
    const p = d.total ? Math.round(d.correct/d.total*100) : 0;
    if (p < 70 && d.total >= 2) weak.push(s + " (" + p + "%)");
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = '<span class="bar-label"></span><span class="bar-track"><span class="bar-fill" style="width:' + p + '%"></span></span><span class="bar-val"></span>';
    row.children[0].textContent = s;
    row.children[2].textContent = d.correct + "/" + d.total;
    subjBox.appendChild(row);
  });
  $("#resWeak").textContent = weak.length
    ? "🎯 Focus next on: " + weak.join(", ") + " — practise these topics and retry."
    : "🎉 Great balance across subjects — keep this streak going!";

  const rev = $("#resReview");
  rev.innerHTML = "";
  qs.forEach((q, i) => {
    const status = q.chosen < 0 ? "skip" : (q.chosen === q.answer ? "ok" : "bad");
    const label = status === "ok" ? "✓ Correct (+4)" : status === "bad" ? "✕ Wrong (−1)" : "— Skipped (0)";
    const div = document.createElement("article");
    div.className = "review-item " + status;
    const your = q.chosen >= 0 ? LETTERS[q.chosen] + ". " + q.options[q.chosen] : "Not answered";
    div.innerHTML =
      '<p class="review-head"><b></b> <span class="review-badge ' + status + '">' + label + '</span></p>' +
      '<p class="review-line"></p><p class="review-line"></p><p class="review-line expl"></p>';
    div.querySelector("b").textContent = "Q" + (i+1) + " (" + q.s + ") " + q.q;
    const lines = div.querySelectorAll(".review-line");
    lines[0].textContent = "Your answer: " + your;
    lines[1].textContent = "Correct answer: " + LETTERS[q.answer] + ". " + q.options[q.answer];
    lines[2].textContent = "Why: " + q.e;
    rev.appendChild(div);
  });

  /* save history */
  const h = loadHistory();
  h.push({date:new Date().toISOString(), subject: subjSel.value, total: qs.length, correct, marks, pct});
  localStorage.setItem("sh-test-history", JSON.stringify(h.slice(-20)));
  renderHistory();

  resultBox.scrollIntoView({behavior:"smooth", block:"start"});
}
$("#resRetry").addEventListener("click", () => {
  resultBox.classList.add("hidden");
  examBox.classList.remove("hidden");
  state.qs.forEach(q => q.chosen = -1);
  state.idx = 0;
  state.secondsLeft = state.totalSeconds;
  state.startedAt = Date.now();
  if (state.timerId) clearInterval(state.timerId);
  if (state.totalSeconds > 0){
    state.timerId = setInterval(() => {
      state.secondsLeft--;
      updateTimerUI();
      if (state.secondsLeft <= 0){ finishTest(true); }
    }, 1000);
  }
  updateTimerUI(); renderQuestion();
  examBox.scrollIntoView({behavior:"smooth", block:"start"});
});
$("#resNew").addEventListener("click", () => {
  resultBox.classList.add("hidden");
  setupBox.classList.remove("hidden");
  setupBox.scrollIntoView({behavior:"smooth", block:"start"});
});
})();
