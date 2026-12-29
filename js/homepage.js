// Buttons & Interactions

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    initTicker();
    initQuickStartBar();
    initLivingBrowser();
    initHouseAnalogy();
    initLanguageCards();
    initLearningPathTrack();
    initBugFixChallenge();
  });

  // Tip Ticker
  function initTicker() {
    const track = document.getElementById('ticker-track');
    const btn = document.getElementById('ticker-pause-btn');
    if (!track || !btn) return;

    btn.addEventListener('click', () => {
      const paused = track.classList.toggle('is-paused');
      btn.textContent = paused ? '▶ Play tips' : '⏸ Pause tips';
    });
  }

  function initQuickStartBar() {
    const form = document.getElementById('quickstart-form');
    const modSelect = document.getElementById('qs-module');
    const modeSelect = document.getElementById('qs-mode');
    const levelSelect = document.getElementById('qs-level');
    if (!form || !modSelect || !modeSelect || !levelSelect) return;

    try {
      const savedLevel = localStorage.getItem('codepath_preferred_level');
      if (savedLevel && ['beginner', 'refresher', 'builder'].includes(savedLevel)) {
        levelSelect.value = savedLevel;
      }
    } catch (_) {
      // Abaikan jika storan disekat
    }

    const tutorialRoutes = {
      html: 'pages/learning/html/html-tutorial.html',
      css: 'pages/learning/css/css-tutorial.html',
      javascript: 'pages/learning/javascript/js-tutorial.html',
      project: 'pages/learning/project/build-website-tutorial.html'
    };

    const playgroundRoutes = {
      html: 'pages/playground/html-playground.html',
      css: 'pages/playground/css-playground.html',
      javascript: 'pages/playground/js-playground.html',
      project: 'pages/playground/html-playground.html'
    };

    const quizRoutes = {
      html: 'pages/quiz/html-quiz.html',
      css: 'pages/quiz/css-quiz.html',
      javascript: 'pages/quiz/js-quiz.html',
      project: 'pages/quiz/html-quiz.html'
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const mod = modSelect.value;
      const mode = modeSelect.value;
      const level = levelSelect.value;

      try {
        localStorage.setItem('codepath_preferred_level', level);
      } catch (_) {
        // Abaikan
      }

      let target = tutorialRoutes[mod] || 'pages/learning/modules.html';
      if (mode === 'playground') {
        target = playgroundRoutes[mod] || 'pages/playground/html-playground.html';
      } else if (mode === 'quiz') {
        target = quizRoutes[mod] || 'pages/quiz/html-quiz.html';
      } else if (mode === 'game') {
        target = 'pages/games/game-zone.html';
      }

      window.location.href = CODEPATH.resolve(target);
    });
  }

  // Interactive Layer Demo
  function initLivingBrowser() {
    const stage = document.getElementById('living-stage');
    const codeView = document.getElementById('living-code-view');
    const codePre = document.getElementById('living-code-pre');
    const captionText = document.getElementById('living-caption-text');
    const modeBtn = document.getElementById('living-mode-btn');
    const tabs = Array.from(document.querySelectorAll('.layer-tab'));

    if (!stage || !tabs.length) return;

    let currentLayer = 'css';
    let showingCode = false;
    let demoClicks = 0;

    const layerData = {
      html: {
        caption: 'Layer 1 (HTML only): Raw semantic skeleton — headings, paragraphs, and unstyled controls.',
        title: 'My First Web Portfolio',
        tag: '[HTML Skeleton]',
        body: 'Right now only HTML exists. The browser renders plain Times New Roman text with zero custom colors or layout.',
        btnLabel: 'Click Counter (Needs JS)',
        code: `<!-- Layer 1: Pure Semantic HTML -->
<article class="profile-card">
  <span>Student Developer</span>
  <h2>My First Web Portfolio</h2>
  <p>HTML gives meaning and structure.</p>
  <button type="button">Click Counter</button>
</article>`
      },
      css: {
        caption: 'Layer 2 (+ CSS): Pastel design tokens, Space Grotesk typography, 2px ink borders & hard shadows!',
        title: 'My First Web Portfolio',
        tag: 'CSS STYLED · TEMA A',
        body: 'Adding CSS transforms the exact same HTML tags into a crisp pastel Neo-Brutalist card with clear visual hierarchy.',
        btnLabel: 'Interactive Button (Add JS next)',
        code: `/* Layer 2: Styling with CSS Tokens */
.profile-card {
  background: #FFFFFF;
  border: 2px solid #111827;
  border-radius: 14px;
  box-shadow: 4px 4px 0 #111827;
  padding: 1.1rem;
}`
      },
      js: {
        caption: 'Layer 3 (+ JavaScript): Try clicking the yellow button inside the preview — events update the DOM live!',
        title: 'My First Web Portfolio',
        tag: 'JS INTERACTIVE · DOM LIVE',
        body: 'JavaScript listens for user clicks and updates the counter in real time without reloading the webpage.',
        btnLabel: ' Applaud Project (0)',
        code: `// Layer 3: Adding Live Interactivity
let count = 0;
btn.addEventListener('click', () => {
  count += 1;
  btn.textContent = \`Applaud Project (\${count})\`;
});`
      },
      ship: {
        caption: 'Layer 4 (Shipped!): Responsive, keyboard-accessible, and ready to publish to the world!',
        title: 'Bryan’s Live Portfolio · v1.0',
        tag: '✓ LIVE · 100/100 ACCESSIBLE',
        body: 'HTML structure + CSS aesthetics + JavaScript logic combine into a complete website you built from scratch!',
        btnLabel: 'Celebrate Launch! 🎉',
        code: `// Layer 4: Production Checklist Passed
const audit = {
  semanticHTML: true,
  responsiveCSS: true,
  interactiveJS: true,
  wcagContrast: 'AAA (14.8:1)'
}; // Ready to zip & deploy!`
      }
    };

    function scrambleText(el, finalStr) {
      if (!el) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = finalStr;
        return;
      }
      const glyphs = '<>/{}[]#*=+~';
      let step = 0;
      const total = 8;
      const timer = setInterval(() => {
        step++;
        if (step >= total) {
          el.textContent = finalStr;
          clearInterval(timer);
          return;
        }
        const revealCount = Math.floor((step / total) * finalStr.length);
        let out = finalStr.slice(0, revealCount);
        for (let i = revealCount; i < Math.min(finalStr.length, revealCount + 8); i++) {
          out += finalStr[i] === ' ' ? ' ' : glyphs[Math.floor(Math.random() * glyphs.length)];
        }
        el.textContent = out;
      }, 28);
    }

    function renderStage(triggerCelebration) {
      const info = layerData[currentLayer];
      stage.setAttribute('data-layer', currentLayer);
      captionText.textContent = info.caption;

      stage.innerHTML = `
        <div class="demo-mini-card">
          <span class="demo-mini-tag" id="demo-mini-tag">${CODEPATH.escapeHtml(info.tag)}</span>
          <h3 id="demo-mini-heading" style="margin:0.25rem 0 0.45rem; font-size:1.25rem;">${CODEPATH.escapeHtml(
            info.title
          )}</h3>
          <p style="margin:0 0 1rem; font-size:0.9rem; color:#374151;">${CODEPATH.escapeHtml(info.body)}</p>
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.5rem;">
            <button type="button" class="demo-mini-btn" id="demo-stage-btn">${
              currentLayer === 'js' ? `👏 Applaud Project (${demoClicks})` : CODEPATH.escapeHtml(info.btnLabel)
            }</button>
            <span style="font-family:var(--font-mono); font-size:0.75rem; color:#4B5563;">${
              currentLayer === 'html'
                ? '0 CSS rules · 0 JS events'
                : currentLayer === 'css'
                ? 'Tema A CSS active'
                : currentLayer === 'js'
                ? 'Event listener bound'
                : 'Deployed & responsive'
            }</span>
          </div>
        </div>
      `;

      codePre.textContent = info.code;

      const innerBtn = document.getElementById('demo-stage-btn');
      if (innerBtn) {
        innerBtn.addEventListener('click', () => {
          if (currentLayer === 'html') {
            CODEPATH.toast('Pure HTML buttons need JavaScript to run logic — click "3. + JS"!', 'brand');
          } else if (currentLayer === 'css') {
            CODEPATH.toast('Looking sharp! Now toggle "3. + JS" to wire up the click event.', 'brand');
          } else if (currentLayer === 'js') {
            demoClicks++;
            innerBtn.textContent = `👏 Applaud Project (${demoClicks})`;
            CODEPATH.toast(`DOM updated live! Counter is now ${demoClicks}.`, 'success');
          } else {
            CODEPATH.confetti();
            CODEPATH.toast('Website shipped! Ready to build yours on CODEPATH!', 'success');
          }
        });
      }

      if (triggerCelebration && currentLayer === 'ship') {
        CODEPATH.confetti();
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        currentLayer = tab.getAttribute('data-layer-btn');
        tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
        renderStage(true);
        const h = document.getElementById('demo-mini-heading');
        if (h && !showingCode) scrambleText(h, layerData[currentLayer].title);
      });
    });

    if (modeBtn) {
      modeBtn.addEventListener('click', () => {
        showingCode = !showingCode;
        stage.hidden = showingCode;
        codeView.hidden = !showingCode;
        modeBtn.textContent = showingCode ? '👁 Preview UI' : '</> Inspect Code';
        modeBtn.setAttribute('aria-pressed', String(showingCode));
      });
    }

    renderStage(false);
  }

  // ANALOGI RUMAH PEMBANGUNAN WEB INTERAKTIF
  function initHouseAnalogy() {
    const buttons = document.querySelectorAll('[data-analogy]');
    const statusBox = document.getElementById('analogy-explanation');
    const roof = document.getElementById('svg-house-structure');
    const paint = document.getElementById('svg-house-paint');
    const lights = document.getElementById('svg-house-lights');

    if (!buttons.length || !statusBox) return;

    const copy = {
      html: {
        title: 'HTML = Concrete Walls, Roof & Rooms',
        text: 'Without HTML, there is nowhere to hang paintings or wire switches. Semantic tags (<header>, <main>, <footer>) define every room clearly for users and screen readers.'
      },
      css: {
        title: 'CSS = Pastel Paint, Architecture & Furniture Arrangement',
        text: 'CSS decides whether rooms sit side-by-side (Flexbox/Grid), paints the walls (#FED8EC & #B7EDF7), and adapts the furniture smoothly from wide desktops to mobile screens.'
      },
      js: {
        title: 'JavaScript = Electricity, Smart Lamps & Working Doors',
        text: 'Flip a switch and the lamp glows! JavaScript responds to clicks, validates forms, checks quiz answers, and remembers your progress.'
      }
    };

    function activate(part) {
      buttons.forEach((b) => {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-analogy') === part));
      });
      const item = copy[part];
      statusBox.innerHTML = `<strong style="display:block; font-family:var(--font-heading); margin-bottom:0.25rem;">${item.title}</strong><span>${item.text}</span>`;

      if (roof && paint && lights) {
        roof.style.opacity = part === 'html' ? '1' : '0.45';
        paint.style.fill = part === 'css' ? '#B7EDF7' : '#FFF4FA';
        lights.style.fill = part === 'js' ? '#FFF1C2' : '#D1D5DB';
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => activate(btn.getAttribute('data-analogy')));
    });
    activate('html');
  }

  // Cards
  function initLanguageCards() {
    document.querySelectorAll('[data-flip-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.lang-card');
        if (!card) return;
        const front = card.querySelector('.lang-front');
        const back = card.querySelector('.lang-back');
        const showingBack = !back.hidden;
        front.hidden = !showingBack;
        back.hidden = showingBack;
        btn.textContent = showingBack ? '</> Peek Sample Code' : '← Back to Overview';
      });
    });
  }

  function initLearningPathTrack() {
    const stepBtns = Array.from(document.querySelectorAll('[data-track-module]'));
    const detailHost = document.getElementById('track-detail-host');
    if (!stepBtns.length || !detailHost) return;

    function selectStep(index, moveFocus) {
      const safeIdx = (index + stepBtns.length) % stepBtns.length;
      const btn = stepBtns[safeIdx];
      const modKey = btn.getAttribute('data-track-module');
      const mod = CODEPATH.MODULES[modKey];
      if (!mod) return;

      stepBtns.forEach((b, i) => {
        const active = i === safeIdx;
        b.setAttribute('aria-selected', String(active));
        b.tabIndex = active ? 0 : -1;
      });
      if (moveFocus) btn.focus();

      const chaptersHtml = mod.chapters
        .map(
          (ch, idx) =>
            `<li><span class="badge badge-white" style="padding:0.1rem 0.45rem;">0${idx + 1}</span><span>${CODEPATH.escapeHtml(
              ch.title
            )}</span></li>`
        )
        .join('');

      detailHost.innerHTML = `
        <div>
          <div style="display:flex; align-items:center; gap:0.65rem; margin-bottom:0.75rem;">
            <img src="${CODEPATH.resolve(mod.logoPath)}" alt="" width="40" height="40" />
            <span class="badge" style="background:${mod.badgeColor};">Stage ${mod.number} · ${CODEPATH.escapeHtml(
              mod.tagline
            )}</span>
          </div>
          <h3 style="font-size:1.6rem; margin-bottom:0.5rem;">${CODEPATH.escapeHtml(mod.title)}</h3>
          <p style="color:var(--color-ink-muted); margin-bottom:1.1rem;">${CODEPATH.escapeHtml(mod.summary)}</p>
          <div class="visual-glass-frame" style="margin-bottom:1.15rem; max-width:440px;">
            <img src="${CODEPATH.resolve(mod.bannerPath)}" alt="${CODEPATH.escapeHtml(mod.title)} visual preview" width="640" height="360" loading="lazy" />
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:0.75rem;">
            <a class="btn" href="${CODEPATH.resolve(mod.tutorialPath)}">Start ${CODEPATH.escapeHtml(
              mod.title
            )} <span class="btn-arrow" aria-hidden="true">→</span></a>
            <a class="btn btn-component" href="${CODEPATH.resolve(mod.playgroundPath)}">Open Playground</a>
          </div>
        </div>
        <div>
          <p style="font-family:var(--font-mono); font-size:0.78rem; font-weight:700; text-transform:uppercase; margin:0 0 0.55rem;">
            5 Interactive Chapters Included:
          </p>
          <ol class="chapter-pill-list">${chaptersHtml}</ol>
        </div>
      `;
    }

    stepBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => selectStep(idx, false));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          selectStep(idx + 1, true);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          selectStep(idx - 1, true);
        }
      });
    });

    selectStep(0, false);
  }

  // MINI CABARAN "FIX THE CSS BUG!"
  function initBugFixChallenge() {
    const fixBtns = document.querySelectorAll('[data-bug-choice]');
    const targetBtn = document.getElementById('buggy-target-btn');
    const codeSlot = document.getElementById('bugfix-code-slot');
    const feedback = document.getElementById('bugfix-feedback');

    if (!fixBtns.length || !targetBtn) return;

    fixBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const choice = btn.getAttribute('data-bug-choice');
        if (choice === 'correct') {
          targetBtn.classList.add('is-fixed');
          codeSlot.textContent = 'background: #FFF1C2; padding: 12px 20px; border: 2px solid #111827;';
          feedback.className = 'status-banner is-success';
          feedback.hidden = false;
          feedback.textContent = 'Spot on! High-contrast background, generous padding, and a crisp border make the button accessible and tactile!';
          CODEPATH.confetti();
        } else {
          targetBtn.classList.remove('is-fixed');
          codeSlot.textContent =
            choice === 'lowcontrast'
              ? 'color: #FFF9EE; background: #FFF1C2; padding: 2px;'
              : 'display: none; padding: 0px;';
          feedback.className = 'status-banner is-error';
          feedback.hidden = false;
          feedback.textContent =
            choice === 'lowcontrast'
              ? 'Not quite — pale text on a pale yellow button fails WCAG contrast! Try the Tema A button fix.'
              : 'Oops! display: none hides the button completely from users and screen readers. Try another rule!';
        }
      });
    });
  }
})();

