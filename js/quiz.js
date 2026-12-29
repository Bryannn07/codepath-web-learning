// Code Blocks & Progress Bars

(function () {
  'use strict';

  const FALLBACK_BANKS = {
    html: [
      { id: 1, question: 'Which declaration must appear on the very first line of an HTML5 document to enable standards mode?', options: ['<!DOCTYPE html>', '<html version="5">', '<meta html5="true">', '<doctype xml>'], answer: 0, explanation: '<!DOCTYPE html> tells browsers to render the document in modern HTML5 standards mode instead of legacy quirks mode.' },
      { id: 2, question: 'Which semantic landmark element should wrap the unique primary content of a webpage (and appear only once per page)?', options: ['<section>', '<div id="content">', '<main>', '<article>'], answer: 2, explanation: 'A page should contain one <main> landmark so assistive technologies and skip links can jump straight to the primary content.' },
      { id: 3, question: 'Why should every <img> element include an alt attribute?', options: ['It makes the image file size smaller', 'Screen readers announce alt text to visually impaired users (and alt="" hides purely decorative graphics)', 'It converts PNG images into SVG automatically', 'Browsers refuse to render images without alt'], answer: 1, explanation: 'Informative images require descriptive alt text for screen-reader users, while decorative images use alt="" so they are skipped cleanly.' },
      { id: 4, question: 'How do you properly associate a <label> with an <input id="user-email"> for accessibility and voice control?', options: ['<label name="user-email">', '<label target="#user-email">', '<label for="user-email">', '<label aria-input="user-email">'], answer: 2, explanation: "Matching the label's for attribute with the input's id programmatically binds them and enlarges the clickable tap target." },
      { id: 5, question: 'Which <meta> tag in <head> ensures responsive layouts scale properly to a mobile phone\'s actual screen width?', options: ['<meta name="mobile" content="yes">', '<meta name="viewport" content="width=device-width, initial-scale=1.0">', '<meta charset="UTF-8">', '<meta http-equiv="responsive" content="1">'], answer: 1, explanation: 'The viewport meta tag instructs mobile browsers to match layout width to device-width rather than shrinking a 980px desktop canvas.' },
      { id: 6, question: 'Which element provides an accessible title and summary directly inside a <table>?', options: ['<caption>', '<figcaption>', '<legend>', '<summary>'], answer: 0, explanation: '<caption> must be the first child of <table> and gives screen readers an explicit title for the tabular data.' },
      { id: 7, question: 'When a page contains both a top site bar and a footer menu of links, how do you help screen readers distinguish the two <nav> landmarks?', options: ['Give each <nav> a distinct aria-label such as "Primary" and "Footer"', 'Replace the second <nav> with <table>', 'Put both inside <head>', 'Add tabindex="1" to the top nav'], answer: 0, explanation: 'Giving multiple <nav> landmarks unique aria-label values lets users distinguish them in landmark lists.' },
      { id: 8, question: 'Which input type automatically validates email syntax and brings up an @-friendly keyboard on smartphones?', options: ['type="text"', 'type="mail"', 'type="email"', 'type="address"'], answer: 2, explanation: '<input type="email"> provides built-in format checking and displays an email-optimized virtual keyboard on mobile devices.' },
      { id: 9, question: 'Which child element supplies synchronized text captions inside an HTML5 <video> element?', options: ['<subtitle>', '<caption src="...">', '<track kind="captions" ...>', '<audio-text>'], answer: 2, explanation: '<track kind="captions" src="captions.vtt" srclang="en"> attaches WebVTT closed captions to native HTML5 video.' },
      { id: 10, question: 'Which heading order follows accessible HTML hierarchy best?', options: ['<h1> Page Title -> <h4> Card Title -> <h2> Intro', '<h1> Page Title -> <h2> Section Heading -> <h3> Card Heading', '<h3> Page Title -> <h1> Big Quote -> <h5> Footer', 'Using <div class="heading"> everywhere instead of <h1-h6>'], answer: 1, explanation: 'Sequential headings (<h1> -> <h2> -> <h3>) build a logical document outline without skipped levels.' }
    ],
    css: [
      { id: 1, question: 'What does setting box-sizing: border-box; do to an element?', options: ['Adds an automatic 2px black border around every element', "Includes padding and border inside the element's declared width and height", 'Converts inline elements into Flexbox containers', 'Removes all outer margins'], answer: 1, explanation: 'With border-box, adding padding or borders never inflates an element beyond its specified width, keeping grids predictable.' },
      { id: 2, question: 'How do you declare and read a CSS Custom Property (design token) for a brand color?', options: ['$brand: #B7EDF7; and color: $brand;', '@brand: #B7EDF7; and color: use(@brand);', '--color-brand: #B7EDF7; on :root and background: var(--color-brand);', 'token(brand, #B7EDF7); and background: token(brand);'], answer: 2, explanation: 'Native CSS variables begin with two dashes (--color-brand) and are referenced anywhere via var(--color-brand).' },
      { id: 3, question: 'In the CSS Box Model, ordered from the innermost content outward, what is the correct sequence of layers?', options: ['Content -> Padding -> Border -> Margin', 'Content -> Margin -> Border -> Padding', 'Padding -> Content -> Margin -> Border', 'Border -> Padding -> Content -> Margin'], answer: 0, explanation: 'Padding cushions the Content inside the Border, while Margin pushes neighboring elements away outside the Border.' },
      { id: 4, question: 'According to WCAG AA accessibility standards, what is the minimum contrast ratio for normal body text against its background?', options: ['1.5 : 1', '2.0 : 1', '4.5 : 1', '21 : 1'], answer: 2, explanation: 'Normal body text needs at least a 4.5:1 contrast ratio (3:1 for large text and UI boundaries) so users can read comfortably.' },
      { id: 5, question: 'Which CSS Grid rule creates responsive columns that wrap automatically without media queries?', options: ['grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));', 'display: block; columns: auto;', 'flex-direction: grid-wrap;', 'grid-auto-flow: fixed-3;'], answer: 0, explanation: 'repeat(auto-fit, minmax(250px, 1fr)) packs as many >=250px columns as fit and stretches them evenly to fill remaining space.' },
      { id: 6, question: 'Which pseudo-class styles a clear focus ring for keyboard Tab navigation without showing outlines on mouse clicks?', options: [':hover-only', ':focus-visible', ':active-key', ':checked'], answer: 1, explanation: ':focus-visible displays focus indicators specifically when keyboard or assistive navigation is active.' },
      { id: 7, question: 'Which CSS properties are animated directly on the GPU compositor thread for smooth 60fps micro-interactions?', options: ['width, height, and top', 'margin-left and padding-top', 'transform and opacity', 'border-width and font-size'], answer: 2, explanation: 'Animating transform and opacity avoids expensive layout recalculations and keeps transitions silky smooth.' },
      { id: 8, question: 'How do you create a frosted Glassmorphism card effect over pastel background shapes?', options: ['Semi-transparent rgba() background paired with backdrop-filter: blur(18px);', 'opacity: 0.1; on the entire card including text', 'filter: grayscale(100%);', 'background: solid #000000;'], answer: 0, explanation: 'backdrop-filter: blur() blurs whatever sits behind a translucent rgba() surface while keeping the foreground text sharp.' },
      { id: 9, question: 'Which media query respects users who prefer minimal spatial motion or animations?', options: ['@media (animation: off)', '@media (prefers-reduced-motion: reduce)', '@media (screen-speed: slow)', '@media (no-transform)'], answer: 1, explanation: 'prefers-reduced-motion lets stylesheets disable or soften spatial movement for users sensitive to motion.' },
      { id: 10, question: 'In a horizontal Flexbox bar (flex-direction: row), which property spreads the logo to the left and action buttons to the right?', options: ['align-content: stretch;', 'justify-content: space-between;', 'float: both;', 'vertical-align: middle;'], answer: 1, explanation: 'justify-content controls distribution along the main axis; space-between places the first and last flex items at opposite ends.' }
    ],
    javascript: [
      { id: 1, question: 'Which keyword declares a block-scoped variable whose reference cannot be reassigned?', options: ['var', 'const', 'let', 'static'], answer: 1, explanation: 'const creates a block-scoped binding that cannot be reassigned, making it the safest default in modern ES6+ code.' },
      { id: 2, question: "Which DOM method returns the first element matching a CSS selector such as '#submit-btn' or '.card'?", options: ["document.getElement('#submit-btn')", "document.querySelector('#submit-btn')", "window.findCss('#submit-btn')", "document.selectNode('#submit-btn')"], answer: 1, explanation: 'document.querySelector() accepts any valid CSS selector and returns the first matching Element (or null).' },
      { id: 3, question: 'Why is element.textContent safer than element.innerHTML when displaying user-typed text?', options: ['textContent automatically translates text into Bahasa Melayu', 'textContent inserts plain text without parsing HTML tags, preventing XSS script injection', 'innerHTML only works inside tables', 'textContent changes the CSS font-family'], answer: 1, explanation: 'textContent escapes characters like <script> safely as literal text rather than executing injected HTML.' },
      { id: 4, question: 'What is the recommended modern way to run a function when a user clicks a button?', options: ["btn.addEventListener('click', handleClick);", '<div hover="handleClick()">', "document.listenAll('mouse', handleClick);", 'btn.clickNow = true;'], answer: 0, explanation: "addEventListener('click', fn) cleanly separates JavaScript logic from HTML and allows multiple listeners on one element." },
      { id: 5, question: 'Because localStorage stores strings only, how should you save a JavaScript object like { score: 90 }?', options: ["localStorage.setItem('quiz', { score: 90 });", "localStorage.setItem('quiz', JSON.stringify({ score: 90 }));", "localStorage.saveObject('quiz', 90);", "JSON.parse(localStorage.put('quiz'));"], answer: 1, explanation: 'JSON.stringify() serializes objects or arrays into a JSON string for storage, and JSON.parse() restores them when read back.' },
      { id: 6, question: "Inside a form's 'submit' event listener, what does event.preventDefault() do?", options: ['Clears every input field immediately', "Stops the browser's default page reload so JavaScript can validate and handle submission smoothly", 'Disables the keyboard', 'Deletes localStorage'], answer: 1, explanation: "event.preventDefault() cancels the browser's full-page form POST/GET navigation so client-side JS can process the data." },
      { id: 7, question: 'Which Array method transforms every item in an array and returns a brand-new array of the same length?', options: ['array.forEach()', 'array.map()', 'array.pop()', 'array.includes()'], answer: 1, explanation: 'Array.prototype.map() applies a callback to each element and returns a new array of transformed values.' },
      { id: 8, question: 'When using fetch() inside an async function, how do you parse a JSON response body?', options: ['const data = await response.json();', 'const data = response.toTextObject();', 'const data = JSON.fetch(response);', 'const data = response.body.parseXML();'], answer: 0, explanation: 'response.json() returns a Promise that resolves to the parsed JavaScript object or array.' },
      { id: 9, question: "How do you toggle a CSS class named 'is-open' on an element every time a button is pressed?", options: ["element.className.switch('is-open');", "element.classList.toggle('is-open');", "element.style.class = 'is-open';", "element.toggleAttribute('css-open');"], answer: 1, explanation: "classList.toggle('is-open') adds the class if missing, removes it if present, and returns the resulting boolean state." },
      { id: 10, question: 'What does `${userName} scored ${points}%` represent in modern JavaScript?', options: ['A regular expression', 'A template literal using backticks (`) for clean string interpolation', 'A CSS variable', 'An HTML comment'], answer: 1, explanation: 'Template literals enclosed in backticks (`...`) embed expressions cleanly with ${expression} without messy + concatenation.' }
    ]
  };

  document.addEventListener('DOMContentLoaded', async () => {
    const modKey = document.body.getAttribute('data-quiz-module') || 'html';
    const jsonFile = document.body.getAttribute('data-quiz-json') || 'html-questions.json';
    const host = document.getElementById('quiz-stage-host');
    if (!host) return;

    let questions = FALLBACK_BANKS[modKey] || FALLBACK_BANKS.html;

    try {
      const resp = await fetch(CODEPATH.resolve('data/' + jsonFile));
      if (resp.ok) {
        const parsed = await resp.json();
        if (Array.isArray(parsed) && parsed.length) {
          questions = parsed;
        }
      }
    } catch (_) {

    }

    let currentIdx = 0;
    let selectedOption = null;
    let isChecked = false;
    const userAnswers = [];

    const letters = ['A', 'B', 'C', 'D'];

    function renderQuestion() {
      const q = questions[currentIdx];
      const progressPct = Math.round(((currentIdx + (isChecked ? 1 : 0)) / questions.length) * 100);

      const optionsHtml = q.options
        .map((opt, i) => {
          let stateClass = '';
          if (isChecked) {
            if (i === q.answer) stateClass = ' is-correct';
            else if (i === selectedOption) stateClass = ' is-wrong';
          } else if (i === selectedOption) {
            stateClass = ' is-selected';
          }

          return `
            <button
              type="button"
              class="quiz-option-btn${stateClass}"
              data-opt-idx="${i}"
              ${isChecked ? 'disabled' : ''}
            >
              <span class="option-letter">${letters[i]}</span>
              <span>${CODEPATH.escapeHtml(opt)}</span>
            </button>
          `;
        })
        .join('');

      const explanationHtml = isChecked
        ? `
          <div class="quiz-explanation-box ${selectedOption === q.answer ? 'is-correct' : 'is-wrong'}" role="status">
            <strong>${selectedOption === q.answer ? '✓ Correct!' : '✕ Not quite.'}</strong>
            ${CODEPATH.escapeHtml(q.explanation)}
          </div>
        `
        : '';

      const primaryBtnHtml = !isChecked
        ? `<button type="button" class="btn" id="quiz-check-btn" ${
            selectedOption === null ? 'disabled' : ''
          }>Check Answer</button>`
        : `<button type="button" class="btn" id="quiz-next-btn">${
            currentIdx === questions.length - 1 ? 'Finish & View Score →' : 'Next Question →'
          }</button>`;

      host.innerHTML = `
        <div class="quiz-card">
          <div class="quiz-meta-row">
            <span class="badge badge-component">Question ${currentIdx + 1} of ${questions.length}</span>
            <span style="font-family:var(--font-mono); font-size:0.82rem; font-weight:700;">${progressPct}% Complete</span>
          </div>
          <div class="progress-track" aria-label="Quiz progress ${progressPct}%">
            <div class="progress-fill" style="width:${progressPct}%;"></div>
          </div>

          <h2 class="quiz-question-title">${CODEPATH.escapeHtml(q.question)}</h2>

          <div class="options-stack" role="group" aria-label="Answer choices">
            ${optionsHtml}
          </div>

          ${explanationHtml}

          <div class="quiz-controls-row">
            <span style="font-size:0.85rem; color:var(--color-ink-muted);">
              ${!isChecked ? 'Select an option (A–D), then press Check Answer.' : 'Read the explanation above before continuing.'}
            </span>
            ${primaryBtnHtml}
          </div>
        </div>
      `;

      host.querySelectorAll('[data-opt-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (isChecked) return;
          selectedOption = Number(btn.getAttribute('data-opt-idx'));
          renderQuestion();
        });
      });

      const checkBtn = document.getElementById('quiz-check-btn');
      if (checkBtn) {
        checkBtn.addEventListener('click', () => {
          if (selectedOption === null) return;
          isChecked = true;
          userAnswers[currentIdx] = selectedOption;
          renderQuestion();
        });
      }

      const nextBtn = document.getElementById('quiz-next-btn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (currentIdx < questions.length - 1) {
            currentIdx++;
            selectedOption = null;
            isChecked = false;
            renderQuestion();
          } else {
            renderResults();
          }
        });
      }
    }

    function renderResults() {
      let correctCount = 0;
      questions.forEach((q, idx) => {
        if (userAnswers[idx] === q.answer) correctCount++;
      });

      const scorePct = Math.round((correctCount / questions.length) * 100);
      CODEPATH.progress.recordQuizAttempt(modKey, scorePct, correctCount, questions.length);

      if (scorePct >= 60) {
        CODEPATH.confetti();
      }

      const reviewHtml = questions
        .map((q, idx) => {
          const picked = userAnswers[idx];
          const ok = picked === q.answer;
          return `
            <div class="review-item">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.35rem;">
                <strong>Q${idx + 1}. ${CODEPATH.escapeHtml(q.question)}</strong>
                <span class="badge ${ok ? 'badge-success' : 'badge-error'}">${ok ? '✓ Correct' : '✕ Review'}</span>
              </div>
              <p style="margin:0.25rem 0; font-size:0.88rem;">
                Your answer: <code>${CODEPATH.escapeHtml(q.options[picked] || '—')}</code>
                ${!ok ? `<br/>Correct answer: <strong><code>${CODEPATH.escapeHtml(q.options[q.answer])}</code></strong>` : ''}
              </p>
              <p style="margin:0.35rem 0 0; font-size:0.85rem; color:var(--color-ink-muted);">
                ${CODEPATH.escapeHtml(q.explanation)}
              </p>
            </div>
          `;
        })
        .join('');

      host.innerHTML = `
        <div class="quiz-card">
          <div class="results-score-banner">
            <span class="badge ${scorePct >= 60 ? 'badge-success' : 'badge-error'}" style="margin-bottom:0.6rem;">
              ${scorePct >= 80 ? '🏆 Distinction Unlocked!' : scorePct >= 60 ? '✓ Quiz Passed!' : 'Keep Practising!'}
            </span>
            <h2 style="font-size:2.4rem; margin:0.2rem 0;">You Scored ${scorePct}%</h2>
            <p style="margin:0.3rem 0 1.2rem; color:var(--color-ink-muted);">
              ${correctCount} out of ${questions.length} correct · Saved to your student progress record!
            </p>
            <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.65rem;">
              <button type="button" class="btn" id="quiz-retake-btn">↺ Retake Quiz</button>
              <a class="btn btn-brand" href="${CODEPATH.resolve('pages/user/progress.html')}">View My Progress &amp; Badges →</a>
              <a class="btn btn-white" href="${CODEPATH.resolve('pages/dashboard/dashboard.html')}">Back to Dashboard</a>
            </div>
          </div>

          <h3 style="font-size:1.25rem; margin-bottom:0.5rem;">Detailed Answer Review</h3>
          <div class="review-list">${reviewHtml}</div>
        </div>
      `;

      const retakeBtn = document.getElementById('quiz-retake-btn');
      if (retakeBtn) {
        retakeBtn.addEventListener('click', () => {
          currentIdx = 0;
          selectedOption = null;
          isChecked = false;
          userAnswers.length = 0;
          renderQuestion();
        });
      }
    }

    renderQuestion();
  });
})();

