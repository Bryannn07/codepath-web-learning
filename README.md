# CODEPATH — Interactive Web Development Academy

> **Build the modern web layer by layer.**  
> An interactive web platform for beginners to learn **HTML5, CSS3, and JavaScript** through guided tutorials, a live code playground, quizzes, and coding mini-games.  
> *Multimedia Web Programming Group Project*

**Live Website:** [https://warm-paprenjak-985143.netlify.app/](https://warm-paprenjak-985143.netlify.app/)

---

## About the Project

**CODEPATH** is a beginner-friendly web application designed to make learning web development hands-on and engaging. Instead of just reading static notes, learners can practice directly in an interactive playground, test their understanding with topic-based quizzes, play coding games, and track their learning progress on a personal dashboard.

## Key Features

- **Structured Learning Modules:** Beginner-friendly lessons covering **HTML5**, **CSS3**, and **JavaScript**.
- **Interactive Code Playground:** Write and preview code directly in the browser.
- **Topic Quizzes:** Multiple-choice question banks for HTML, CSS, and JavaScript (`data/*.json`).
- **Game Zone:** Fun mini-games to reinforce core web development concepts.
- **Dashboard & Progress Tracking:** Track completed lessons, quiz performance, and user profile progress.
- **Quick Tips Ticker & Accessibility:** Built-in web dev tips bar with pause controls and semantic landmarks.

## Built With

- **HTML5** — semantic multi-page structure
- **CSS3** — modular stylesheets and responsive layouts
- **Vanilla JavaScript** — interactive playground, quiz engine, game zone, and progress tracking
- **JSON** — structured quiz question datasets

## Project Structure

```text
.
├── index.html          # Homepage & feature showcase
├── css/                # Modular page and component stylesheets
├── js/                 # Application logic (tutorials, playground, quiz, games, progress)
├── data/               # Quiz question banks (HTML, CSS, JavaScript JSON files)
├── pages/
│   ├── auth/           # Login / registration views
│   ├── dashboard/      # Learner dashboard
│   ├── games/          # Interactive Game Zone
│   ├── learning/       # HTML, CSS & JS tutorials
│   ├── playground/     # Live code playground
│   ├── quiz/           # Interactive quizzes
│   └── user/           # User profile & progress
└── assets/             # Logos, icons, and media assets
```

## How to Run Locally

1. Clone or download this repository.
2. Open the folder in **VS Code** and start **Live Server**, **or** run a simple local server:
   ```bash
   npx serve .
   ```
3. Open `index.html` in your browser to explore CODEPATH.

---

*Multimedia Web Programming Group Project.*
