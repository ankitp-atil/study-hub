# 📚 StudyHub

A minimal, clean, dependency-free website for students with **100% original
content — no external links**. Timed practice tests (Maths, Physics,
Chemistry, Biology, English) with score analysis, plus in-site study tools:
Pomodoro timer, percentage/CGPA calculator, and flashcards. Full
landing-page sections at a professional level: hero with phone mockup,
comparison table, features grid, student reviews, pricing, FAQ, contact
form, Terms & Privacy pages. Sister site to FreeTools Hub and PlayTV Hub.

## How to open it

Double-click **`index.html`** — no server, no install. The in-site tools work
offline; the linked study sites need internet.

Optional local server (from this folder):

```powershell
py -m http.server 8000
# then open http://localhost:8000
```

## Features

- 🚀 Hero banner with phone mockup + CTAs to the test & tools
- 📝 **Practice Tests** — 98 questions (46 practice + 52 PYQ-pattern, tagged
  by exam/year from previous-year weightage research), subject + chapter
  picker, question palette, exam/relaxed/no timer, JEE-style +4/−1 marking
- 📖 **Theory tab** — 10 high-weightage chapters explained in English,
  Hinglish (Hindi+English) and Hindi (Devanagari): key points, formulas,
  exam tricks and common mistakes
- 📊 **Score analysis** — accuracy, time used, subject-wise bars, weak-topic
  tips, full answer review with explanations, best-score history (localStorage)
- ⏱️ **Pomodoro timer** — 25 min focus / 5 min break, session counter, beep
- 🧮 **Percentage & CGPA calculator** — marks → %, grade, CGPA × 9.5 → %
- 🃏 **Flashcards** — built-in science/general deck, flip, prev/next, shuffle
- ☀️🌙 Light / dark theme toggle · 📱 responsive · ♿ keyboard accessible
- 🏆 Pro landing sections: Why StudyHub comparison table, 6-feature grid,
  student love cards, Free-vs-Paid pricing, FAQ accordion, contact form,
  Terms & Privacy pages, scroll-reveal animations

## Structure

```text
study-hub/
├── index.html          # page, hero, test, in-site tools, sections
├── assets/
│   ├── style.css       # minimal & clean styling (dark + light)
│   ├── quiz.js         # practice + PYQ banks, test engine, analysis
│   ├── theory.js       # chapter theory in English / Hinglish / Hindi
│   ├── tools.js        # Pomodoro, calculator, flashcards logic
│   └── page.js         # scroll reveal, contact form, footer year
├── terms.html          # Terms of Service
├── privacy.html        # Privacy Policy
└── README.md
```

## Adding an original question

Add one object to the `BANK` array in `assets/quiz.js`:

```js
{s:"Physics", q:"Your question?", o:["Option A","Option B","Option C","Option D"], a:1,
 e:"One-line explanation of the correct answer."}
```

`s` is the subject (`Maths`, `Physics`, `Chemistry`, `Biology`, `English`).
`a` is the 0-based index of the correct option. Options are shuffled
automatically at test start.
