// Badges

(function () {
  'use strict';

  const CHALLENGES = [
    { cat: 'HTML', prompt: 'Semantic tag for the unique primary content of a webpage:', correct: '<main>', choices: ['<main>', '<div class="top">', '<head>', '<caption>'] },
    { cat: 'CSS', prompt: 'Include padding & border inside declared element width:', correct: 'box-sizing: border-box;', choices: ['box-sizing: border-box;', 'overflow: hidden;', 'display: inline;', 'margin: auto;'] },
    { cat: 'JS', prompt: 'Attach a click handler cleanly in modern JavaScript:', correct: "btn.addEventListener('click', fn)", choices: ["btn.addEventListener('click', fn)", "btn.onPress('click')", 'document.click(btn)', 'btn.style.click = fn'] },
    { cat: 'CSS', prompt: 'Spread flex items to opposite left and right edges:', correct: 'justify-content: space-between;', choices: ['justify-content: space-between;', 'align-items: baseline;', 'float: center;', 'text-align: justify;'] },
    { cat: 'HTML', prompt: 'Attribute linking a <label> to <input id="email">:', correct: 'for="email"', choices: ['for="email"', 'target="#email"', 'name="email"', 'bind="email"'] },
    { cat: 'JS', prompt: 'Convert a JS object into a string before saving to localStorage:', correct: 'JSON.stringify(obj)', choices: ['JSON.stringify(obj)', 'JSON.parse(obj)', 'Object.toText(obj)', 'String.raw(obj)'] },
    { cat: 'CSS', prompt: 'Create a frosted Glassmorphism background blur:', correct: 'backdrop-filter: blur(18px);', choices: ['backdrop-filter: blur(18px);', 'opacity: 0.05;', 'box-shadow: inset 0 0;', 'text-shadow: blur;'] },
    { cat: 'HTML', prompt: 'Attribute required on every <img> for screen-reader accessibility:', correct: 'alt="..."', choices: ['alt="..."', 'caption="..."', 'role="link"', 'href="..."'] },
    { cat: 'JS', prompt: 'Safely update plain text inside an element without XSS risk:', correct: 'el.textContent = msg;', choices: ['el.textContent = msg;', 'el.outerHTML = msg;', 'document.write(msg);', 'eval(msg);'] },
    { cat: 'CSS', prompt: 'Pseudo-class showing focus rings specifically for keyboard users:', correct: ':focus-visible', choices: [':focus-visible', ':hover-key', ':visited', ':first-line'] }
  ];

  document.addEventListener('DOMContentLoaded', () => {
    initCodeBlitzGame();
    initExternalGameFilter();
  });

  // Game Zone
  function initCodeBlitzGame() {
    const startTimedBtn = document.getElementById('blitz-start-timed');
    const startRelaxedBtn = document.getElementById('blitz-start-relaxed');
    const scoreEl = document.getElementById('blitz-score');
    const streakEl = document.getElementById('blitz-streak');
    const timerEl = document.getElementById('blitz-timer');
    const bestEl = document.getElementById('blitz-best');
    const stage = document.getElementById('blitz-stage');

    if (!stage || !startTimedBtn) return;

    let score = 0;
    let streak = 0;
    let timeLeft = 45;
    let timerId = null;
    let untimed = false;
    let deck = [];
    let roundIdx = 0;

    function updateHud() {
      if (scoreEl) scoreEl.textContent = String(score);
      if (streakEl) streakEl.textContent = streak + 'x';
      if (timerEl) timerEl.textContent = untimed ? '∞ Relaxed' : timeLeft + 's';
      if (bestEl) bestEl.textContent = String(CODEPATH.progress.getStats().gameHighScore);
    }

    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
      }
      return a;
    }

    function startGame(isRelaxed) {
      clearInterval(timerId);
      untimed = isRelaxed;
      score = 0;
      streak = 0;
      timeLeft = 45;
      deck = shuffle(CHALLENGES);
      roundIdx = 0;
      updateHud();

      if (!untimed) {
        timerId = setInterval(() => {
          timeLeft--;
          updateHud();
          if (timeLeft <= 0) {
            endGame();
          }
        }, 1000);
      }
      renderRound();
    }

    function renderRound() {
      if (roundIdx >= deck.length) {
        deck = shuffle(CHALLENGES);
        roundIdx = 0;
      }
      const item = deck[roundIdx];
      const options = shuffle(item.choices);

      stage.innerHTML = `
        <div class="blitz-prompt-box">
          <span class="badge" style="margin-bottom:0.45rem;">${CODEPATH.escapeHtml(item.cat)} CHALLENGE</span>
          <h3 style="margin:0; font-size:1.25rem;">${CODEPATH.escapeHtml(item.prompt)}</h3>
        </div>
        <div class="blitz-choices-grid">
          ${options
            .map(
              (c) =>
                `<button type="button" class="brutal-choice-btn" data-ans="${CODEPATH.escapeHtml(
                  c
                )}">${CODEPATH.escapeHtml(c)}</button>`
            )
            .join('')}
        </div>
      `;

      stage.querySelectorAll('.brutal-choice-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = btn.getAttribute('data-ans');
          stage.querySelectorAll('.brutal-choice-btn').forEach((b) => (b.disabled = true));

          if (picked === item.correct) {
            btn.classList.add('is-hit');
            streak++;
            score += 10 + Math.min(streak * 2, 10);
          } else {
            btn.classList.add('is-miss');
            streak = 0;
            stage.querySelectorAll('.brutal-choice-btn').forEach((b) => {
              if (b.getAttribute('data-ans') === item.correct) b.classList.add('is-hit');
            });
          }

          const isNewHigh = CODEPATH.progress.recordGameScore(score);
          updateHud();
          if (isNewHigh && score >= 50) {
            CODEPATH.toast('50+ pts reached! "Game Zone Challenger" badge unlocked!', 'success');
          }

          roundIdx++;
          setTimeout(() => {
            if (!untimed && timeLeft <= 0) return;
            renderRound();
          }, 520);
        });
      });
    }

    function endGame() {
      clearInterval(timerId);
      const isRecord = CODEPATH.progress.recordGameScore(score);
      updateHud();
      if (score >= 50) CODEPATH.confetti();

      stage.innerHTML = `
        <div class="blitz-prompt-box" style="text-align:center;">
          <span class="sticker-tag" style="margin-bottom:0.75rem;">TIME UP · FINAL SCORE</span>
          <h3 style="font-size:2rem; margin:0.35rem 0;">${score} Points!</h3>
          <p style="margin:0 0 1rem; color:var(--color-ink-muted);">
            ${
              score >= 50
                ? 'Awesome! You unlocked the Game Zone Challenger badge in My Progress!'
                : 'Score 50+ points to unlock the Game Zone Challenger badge!'
            }
            ${isRecord ? ' (New Personal Best!)' : ''}
          </p>
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.65rem;">
            <button type="button" class="btn" id="blitz-replay-btn">▶ Play Again</button>
            <a class="btn btn-brand" href="../user/progress.html">View My Badges →</a>
          </div>
        </div>
      `;

      const replay = document.getElementById('blitz-replay-btn');
      if (replay) replay.addEventListener('click', () => startGame(false));
    }

    startTimedBtn.addEventListener('click', () => startGame(false));
    if (startRelaxedBtn) startRelaxedBtn.addEventListener('click', () => startGame(true));
    updateHud();
  }

  // PENAPIS KOLEKSI PERMAINAN KODING LUAR
  function initExternalGameFilter() {
    const filterBtns = document.querySelectorAll('[data-game-filter]');
    const cards = document.querySelectorAll('[data-game-cat]');
    if (!filterBtns.length) return;

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-game-filter');
        filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        cards.forEach((card) => {
          card.hidden = cat !== 'all' && card.getAttribute('data-game-cat') !== cat;
        });
      });
    });
  }
})();

