/* StudyHub — in-site study tools: Pomodoro timer, Percentage/CGPA calculator, Flashcards */
(function(){
"use strict";
const $ = s => document.querySelector(s);
const fmt = s => String(Math.floor(s/60)).padStart(2,"0") + ":" + String(s%60).padStart(2,"0");

/* ---------- Pomodoro Timer (25 min focus / 5 min break) ---------- */
const WORK = 25*60, BREAK = 5*60;
let mode = "work", remaining = WORK, timer = null, sessions = 0;
const pomoTime = $("#pomoTime"), pomoMode = $("#pomoMode"), pomoBar = $("#pomoBar"),
      pomoBtn = $("#pomoStartBtn"), pomoSessions = $("#pomoSessions");

function renderPomo(){
  pomoTime.textContent = fmt(remaining);
  const total = mode === "work" ? WORK : BREAK;
  pomoBar.style.width = ((total - remaining) / total * 100) + "%";
  document.title = fmt(remaining) + " — StudyHub";
}
function beep(){
  try{
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
    g.gain.setValueAtTime(0.15, ctx.currentTime);
    o.start(); o.stop(ctx.currentTime + 0.35);
  }catch(e){ /* audio not available — ignore */ }
}
function switchMode(){
  beep();
  if (mode === "work"){
    sessions++; pomoSessions.textContent = sessions;
    mode = "break"; remaining = BREAK;
    pomoMode.textContent = "☕ Break time";
  } else {
    mode = "work"; remaining = WORK;
    pomoMode.textContent = "Focus time";
  }
  renderPomo();
}
function stopTimer(btnText){
  clearInterval(timer); timer = null;
  if (btnText) pomoBtn.textContent = btnText;
}
pomoBtn.addEventListener("click", () => {
  if (timer){
    stopTimer("▶ Start");
  } else {
    pomoBtn.textContent = "⏸ Pause";
    timer = setInterval(() => {
      remaining--;
      if (remaining < 0){ switchMode(); }
      renderPomo();
    }, 1000);
  }
});
$("#pomoResetBtn").addEventListener("click", () => {
  stopTimer("▶ Start");
  mode = "work"; remaining = WORK;
  pomoMode.textContent = "Focus time";
  renderPomo();
});
renderPomo();

/* ---------- Percentage & CGPA Calculator ---------- */
const gradeOf = p =>
  p >= 90 ? "A+ · Outstanding" : p >= 80 ? "A · Excellent" :
  p >= 70 ? "B · Very good"    : p >= 60 ? "C · Good" :
  p >= 50 ? "D · Average"      : p >= 33 ? "E · Pass" : "Needs improvement — keep going!";

$("#pctBtn").addEventListener("click", () => {
  const obt = parseFloat($("#pctObt").value), tot = parseFloat($("#pctTotal").value);
  const out = $("#pctResult");
  if (isNaN(obt) || isNaN(tot) || tot <= 0){ out.textContent = "Please enter marks and total marks."; return; }
  if (obt > tot){ out.textContent = "Obtained marks cannot be more than total marks."; return; }
  const pct = obt / tot * 100;
  out.textContent = pct.toFixed(2) + "%  ·  Grade: " + gradeOf(pct);
});
$("#cgpaBtn").addEventListener("click", () => {
  const cg = parseFloat($("#cgpaInput").value);
  const out = $("#cgpaResult");
  if (isNaN(cg) || cg < 0 || cg > 10){ out.textContent = "Please enter a CGPA between 0 and 10."; return; }
  const pct = cg * 9.5;
  out.textContent = "≈ " + pct.toFixed(2) + "%  ·  Grade: " + gradeOf(pct) + "  (CGPA × 9.5)";
});
["pctObt","pctTotal"].forEach(id => $("#"+id).addEventListener("keydown", e => { if (e.key === "Enter") $("#pctBtn").click(); }));
$("#cgpaInput").addEventListener("keydown", e => { if (e.key === "Enter") $("#cgpaBtn").click(); });

/* ---------- Flashcards ---------- */
const DECK = [
  {q:"What is the chemical formula of water?", a:"H₂O — two hydrogen atoms and one oxygen atom."},
  {q:"Who wrote the theory of evolution by natural selection?", a:"Charles Darwin (On the Origin of Species, 1859)."},
  {q:"What is 15% of 200?", a:"30  (15 × 200 ÷ 100 = 30)."},
  {q:"Which planet is known as the Red Planet?", a:"Mars — its surface is rich in iron oxide (rust)."},
  {q:"What is the past tense of 'teach'?", a:"Taught."},
  {q:"What is the powerhouse of the cell?", a:"The mitochondria — it produces most of the cell's energy (ATP)."},
  {q:"Simplify: 3x + 5x − 2x", a:"6x"},
  {q:"What gas do plants absorb for photosynthesis?", a:"Carbon dioxide (CO₂)."},
  {q:"Which is bigger: 0.9 or 0.99?", a:"0.99 — hundredths place: 0.90 < 0.99."},
  {q:"What is the capital of Australia?", a:"Canberra (not Sydney!)."},
];
let idx = 0;
const flashCard = $("#flashCard"), flashQ = $("#flashQ"), flashA = $("#flashA"), flashCount = $("#flashCount");

function renderFlash(){
  flashCard.classList.remove("flipped");
  flashQ.textContent = DECK[idx].q;
  flashA.textContent = DECK[idx].a;
  flashCount.textContent = (idx+1) + " / " + DECK.length;
}
flashCard.addEventListener("click", () => flashCard.classList.toggle("flipped"));
flashCard.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); flashCard.classList.toggle("flipped"); } });
$("#flashNext").addEventListener("click", () => { idx = (idx+1) % DECK.length; renderFlash(); });
$("#flashPrev").addEventListener("click", () => { idx = (idx-1+DECK.length) % DECK.length; renderFlash(); });
$("#flashShuffle").addEventListener("click", () => {
  for (let i = DECK.length-1; i > 0; i--){
    const j = Math.floor(Math.random()*(i+1));
    [DECK[i], DECK[j]] = [DECK[j], DECK[i]];
  }
  idx = 0; renderFlash();
});
renderFlash();
})();
