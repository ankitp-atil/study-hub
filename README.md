# 📚 StudyHub

A minimal, clean, dependency-free website for students: free study websites
(NCERT PDFs, Khan Academy, Physics Wallah, PhET…) **plus study tools that
work right inside the page** — Pomodoro timer, percentage/CGPA calculator,
and flashcards. Full landing-page sections at a professional level: hero
with phone mockup, comparison table, features grid, student reviews,
pricing, FAQ, contact form, Terms & Privacy pages. Sister site to
FreeTools Hub and PlayTV Hub.

## How to open it

Double-click **`index.html`** — no server, no install. The in-site tools work
offline; the linked study sites need internet.

Optional local server (from this folder):

```powershell
py -m http.server 8000
# then open http://localhost:8000
```

## Features

- 🚀 Hero banner with live search + “Surprise me”
- ⏱️ **Pomodoro timer** — 25 min focus / 5 min break, session counter, beep
- 🧮 **Percentage & CGPA calculator** — marks → %, grade, CGPA × 9.5 → %
- 🃏 **Flashcards** — built-in science/general deck, flip, prev/next, shuffle
- 🔍 Live search across names, descriptions, tags and “best for”
- 🗂️ Category filters: Notes & PDFs, Video Lectures, Maths & Science,
  English & Exams, Study Apps
- 🆓 “Truly 100% free” filter (some tools are labelled “Free tier”)
- ⭐ Favourites (localStorage), detail pop-ups, sort options
- ☀️🌙 Light / dark theme toggle · 📱 responsive · ♿ keyboard accessible
- 🏆 Pro landing sections: Why StudyHub comparison table, 6-feature grid,
  student love cards, Free-vs-Paid pricing, FAQ accordion, contact form,
  Terms & Privacy pages, scroll-reveal animations

## Structure

```text
study-hub/
├── index.html          # page, hero, in-site tools, catalogue
├── assets/
│   ├── style.css       # minimal & clean styling (dark + light)
│   ├── app.js          # catalogue data + search/filter/favourite logic
│   └── tools.js        # Pomodoro, calculator, flashcards logic
└── README.md
```

## Adding a study site

Add one object to the `TOOLS` array in `assets/app.js`:

```js
{n:"My Site", u:"https://official-site", c:"Notes & PDFs", t:"Online", p:"free", i:"🛠️",
 d:"One-sentence description.", tags:["tag1","tag2"],
 plat:"Web browser", best:"What it's best for"}
```

`c` must be one of the categories above. `p:"free"` = truly 100% free ·
`p:"tier"` = free tier/freemium.
