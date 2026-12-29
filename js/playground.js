// Live Code Playground

(function () {
  'use strict';

  const PRESETS = {
    'html-default': {
      label: 'HTML Starter: Semantic Profile Card',
      html: `<main class="card">
  <span class="tag">HTML5 Semantic Card</span>
  <h1>Hello from CODEPATH!</h1>
  <p>Edit this HTML, switch tabs to tweak CSS or JS, and press <strong>Run Code</strong>.</p>
  <button type="button" id="greet-btn">Say Hi 👋</button>
</main>`,
      css: `body {
  font-family: system-ui, sans-serif;
  background: #FFF4FA;
  padding: 1.5rem;
  color: #111827;
}
.card {
  background: #FFFFFF;
  border: 2px solid #111827;
  border-radius: 14px;
  box-shadow: 4px 4px 0 #111827;
  padding: 1.25rem;
}
.tag {
  background: #B7EDF7;
  border: 1.5px solid #111827;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
}
button {
  background: #FFF1C2;
  border: 2px solid #111827;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  font-weight: 700;
  cursor: pointer;
}`,
      js: `const btn = document.querySelector('#greet-btn');
btn.addEventListener('click', () => {
  console.log('Button clicked inside HTML Playground!');
  btn.textContent = 'Hello Developer! ✓';
});`
    },
    'html-2': {
      label: 'HTML Ch.2: Landmarks & Headings',
      html: `<header>
  <strong>CODEPATH Blog</strong>
</header>
<main>
  <h1>Why Semantic HTML Matters</h1>
  <article>
    <h2>Screen Reader Navigation</h2>
    <p>Landmarks let assistive tech jump straight to main content.</p>
  </article>
</main>
<footer>© 2026 Web Student</footer>`,
      css: `body { font-family: system-ui, sans-serif; padding: 1rem; background: #FFF4FA; }
header, footer { background: #FED8EC; padding: 0.6rem 1rem; border: 2px solid #111827; border-radius: 8px; }
main { background: #FFF; margin: 0.8rem 0; padding: 1rem; border: 2px solid #111827; border-radius: 10px; }`,
      js: `console.log('Landmarks rendered:', document.querySelectorAll('header, main, footer').length);`
    },
    'html-5': {
      label: 'HTML Ch.5: Accessible Form Validation',
      html: `<form id="club-form">
  <label for="mail">Student Email</label>
  <input type="email" id="mail" required placeholder="name@uni.edu" />
  <button type="submit">Register</button>
</form>
<p id="msg"></p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 1.25rem; background: #FFF4FA; }
form { display: flex; flex-direction: column; gap: 0.6rem; max-width: 300px; }
input, button { padding: 0.55rem; border: 2px solid #111827; border-radius: 8px; }
button { background: #FFF1C2; font-weight: 700; cursor: pointer; }`,
      js: `document.querySelector('#club-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.querySelector('#mail').value;
  document.querySelector('#msg').textContent = 'Registered: ' + email;
  console.log('Form submitted:', email);
});`
    },
    'css-default': {
      label: 'CSS Starter: Responsive Pastel Bento Grid',
      html: `<section class="bento">
  <div class="tile cyan">01 · Flexbox</div>
  <div class="tile peach">02 · CSS Grid</div>
  <div class="tile mint">03 · Box Model</div>
</section>`,
      css: `* { box-sizing: border-box; }
body {
  font-family: system-ui, sans-serif;
  background: #FFF4FA;
  padding: 1.25rem;
}
.bento {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 0.9rem;
}
.tile {
  padding: 1.25rem;
  border: 2px solid #111827;
  border-radius: 12px;
  box-shadow: 4px 4px 0 #111827;
  font-weight: 800;
  transition: transform 160ms ease;
}
.tile:hover { transform: translate(-2px, -3px); }
.cyan  { background: #B7EDF7; }
.peach { background: #FFD6A5; }
.mint  { background: #CAFFBF; }`,
      js: `console.log('Hover any Bento tile in the preview!');`
    },
    'css-2': {
      label: 'CSS Ch.2: Box Model & border-box',
      html: `<div class="box">Try changing padding & border-radius in the CSS tab!</div>`,
      css: `* { box-sizing: border-box; }
body { font-family: system-ui, sans-serif; padding: 2rem; background: #FED8EC; }
.box {
  width: 260px;
  padding: 24px;
  background: #FFF1C2;
  border: 3px solid #111827;
  border-radius: 16px;
  box-shadow: 6px 6px 0 #111827;
  font-weight: 700;
}`,
      js: `console.log('Rendered box width:', document.querySelector('.box').offsetWidth + 'px');`
    },
    'js-default': {
      label: 'JS Starter: Interactive Task & XP Tracker',
      html: `<div class="app">
  <h2>Daily Coding Checklist</h2>
  <div class="row">
    <input id="task-in" placeholder="Add a coding goal..." />
    <button id="add-btn" type="button">Add +</button>
  </div>
  <ul id="task-list"></ul>
</div>`,
      css: `body { font-family: system-ui, sans-serif; background: #FFF4FA; padding: 1.2rem; color: #111827; }
.app { background: #FFF; border: 2px solid #111827; border-radius: 14px; padding: 1.1rem; box-shadow: 4px 4px 0 #111827; }
.row { display: flex; gap: 0.5rem; }
input { flex: 1; padding: 0.5rem; border: 2px solid #111827; border-radius: 8px; }
button { background: #FFF1C2; border: 2px solid #111827; border-radius: 8px; padding: 0.5rem 0.9rem; font-weight: 700; cursor: pointer; }
li { margin-top: 0.5rem; padding: 0.45rem 0.65rem; background: #CAFFBF; border: 1.5px solid #111827; border-radius: 8px; font-weight: 600; }`,
      js: `const input = document.querySelector('#task-in');
const list = document.querySelector('#task-list');
const goals = ['Master DOM Selectors', 'Build Pastel CSS Grid'];

function render() {
  list.innerHTML = goals.map((g) => '<li>✓ ' + g + '</li>').join('');
}

document.querySelector('#add-btn').addEventListener('click', () => {
  if (!input.value.trim()) return;
  goals.push(input.value.trim());
  console.log('Added goal:', input.value.trim());
  input.value = '';
  render();
});

render();`
    },
    capstone: {
      label: 'Capstone Starter: Complete Mini Portfolio Site',
      html: `<header class="top">
  <strong>MyPortfolio.dev</strong>
  <button id="filter-btn" type="button">Filter: All Projects</button>
</header>
<main class="grid" id="grid">
  <article class="card" data-type="ui"><h3>Pastel UI Kit</h3><p>Design tokens & accessible contrast.</p></article>
  <article class="card" data-type="js"><h3>Quiz Engine</h3><p>Async JSON loader & score tracker.</p></article>
</main>`,
      css: `* { box-sizing: border-box; }
body { font-family: system-ui, sans-serif; margin: 0; padding: 1rem; background: #FFF4FA; color: #111827; }
.top { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 1rem; background: #FED8EC; border: 2px solid #111827; border-radius: 10px; margin-bottom: 1rem; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 0.9rem; }
.card { background: #FFF; border: 2px solid #111827; border-radius: 12px; padding: 1rem; box-shadow: 4px 4px 0 #111827; }
button { background: #FFF1C2; border: 2px solid #111827; border-radius: 8px; padding: 0.4rem 0.8rem; font-weight: 700; cursor: pointer; }`,
      js: `let onlyJS = false;
const btn = document.querySelector('#filter-btn');
btn.addEventListener('click', () => {
  onlyJS = !onlyJS;
  btn.textContent = onlyJS ? 'Filter: JS Only' : 'Filter: All Projects';
  document.querySelectorAll('.card').forEach((c) => {
    c.hidden = onlyJS && c.dataset.type !== 'js';
  });
  console.log('Filter toggled. Showing JS only:', onlyJS);
});`
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    const focusModule = document.body.getAttribute('data-pg-module') || 'html';
    const editor = document.getElementById('pg-code-textarea');
    const tabBtns = document.querySelectorAll('[data-file-tab]');
    const presetSelect = document.getElementById('pg-preset-select');
    const runBtn = document.getElementById('pg-run-btn');
    const resetBtn = document.getElementById('pg-reset-btn');
    const clearConsoleBtn = document.getElementById('pg-clear-console');
    const downloadBtn = document.getElementById('pg-download-btn');
    const iframe = document.getElementById('pg-preview-iframe');
    const consoleOut = document.getElementById('pg-console-output');
    const runCounterEl = document.getElementById('pg-run-count');

    if (!editor || !iframe) return;

    let activeTab = focusModule === 'css' ? 'css' : focusModule === 'javascript' ? 'js' : 'html';
    const params = new URLSearchParams(window.location.search);
    const requestedEx = params.get('exercise') || params.get('preset');

    let currentPresetKey =
      requestedEx && PRESETS[requestedEx]
        ? requestedEx
        : focusModule === 'css'
        ? 'css-default'
        : focusModule === 'javascript'
        ? 'js-default'
        : 'html-default';

    const buffers = Object.assign({}, PRESETS[currentPresetKey]);

    // Isi dropdown latihan
    if (presetSelect) {
      presetSelect.innerHTML = Object.keys(PRESETS)
        .map(
          (k) =>
            `<option value="${k}"${k === currentPresetKey ? ' selected' : ''}>${CODEPATH.escapeHtml(
              PRESETS[k].label
            )}</option>`
        )
        .join('');

      presetSelect.addEventListener('change', () => {
        currentPresetKey = presetSelect.value;
        Object.assign(buffers, PRESETS[currentPresetKey]);
        editor.value = buffers[activeTab];
        executePreview(false);
        CODEPATH.toast('Loaded starter: ' + PRESETS[currentPresetKey].label, 'brand');
      });
    }

    function selectFileTab(tabName) {
      buffers[activeTab] = editor.value;
      activeTab = tabName;
      editor.value = buffers[activeTab];
      tabBtns.forEach((b) => {
        b.setAttribute('aria-selected', String(b.getAttribute('data-file-tab') === tabName));
      });
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => selectFileTab(btn.getAttribute('data-file-tab')));
    });

    editor.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        editor.value = editor.value.slice(0, start) + '  ' + editor.value.slice(end);
        editor.selectionStart = editor.selectionEnd = start + 2;
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        executePreview(true);
      }
    });

    window.addEventListener('message', (event) => {
      if (!event.data || event.data.source !== 'codepath-pg') return;
      const prefix = event.data.level === 'error' ? '✖ Error: ' : '> ';
      consoleOut.textContent += (consoleOut.textContent ? '\n' : '') + prefix + event.data.text;
    });

    function updateRunCountUI() {
      if (runCounterEl) {
        runCounterEl.textContent = `Runs: ${CODEPATH.progress.getStats().playgroundRuns}`;
      }
    }

    function executePreview(countAsUserRun) {
      buffers[activeTab] = editor.value;
      consoleOut.textContent = '';

      const bridgeScript = `
        <script>
          (function(){
            function send(level, args){
              parent.postMessage({
                source: 'codepath-pg',
                level: level,
                text: Array.prototype.slice.call(args).map(function(a){
                  return typeof a === 'object' ? JSON.stringify(a) : String(a);
                }).join(' ')
              }, '*');
            }
            const origLog = console.log;
            console.log = function(){ send('log', arguments); origLog.apply(console, arguments); };
            console.warn = function(){ send('log', arguments); };
            console.error = function(){ send('error', arguments); };
            window.onerror = function(msg, url, line){ send('error', [msg + ' (line ' + line + ')']); };
          })();
        <\/script>
      `;

      const srcdoc = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>${buffers.css}</style>
</head>
<body>
${buffers.html}
${bridgeScript}
<script>
try {
${buffers.js}
} catch (err) {
  console.error(err.message);
}
<\/script>
</body>
</html>`;

      iframe.srcdoc = srcdoc;

      if (countAsUserRun) {
        CODEPATH.progress.recordPlaygroundRun(focusModule);
        updateRunCountUI();
        CODEPATH.toast('Code executed in sandbox!', 'success');
      }
    }

    if (runBtn) runBtn.addEventListener('click', () => executePreview(true));

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        Object.assign(buffers, PRESETS[currentPresetKey]);
        editor.value = buffers[activeTab];
        executePreview(false);
        CODEPATH.toast('Editor reset to starter template.', 'brand');
      });
    }

    if (clearConsoleBtn) {
      clearConsoleBtn.addEventListener('click', () => {
        consoleOut.textContent = '';
      });
    }

    if (downloadBtn) {
      downloadBtn.addEventListener('click', () => {
        buffers[activeTab] = editor.value;
        const fullHtml = `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<title>My CODEPATH Export</title>\n<style>\n${buffers.css}\n</style>\n</head>\n<body>\n${buffers.html}\n<script>\n${buffers.js}\n</script>\n</body>\n</html>`;
        const blob = new Blob([fullHtml], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'codepath-project.html';
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    tabBtns.forEach((b) => {
      b.setAttribute('aria-selected', String(b.getAttribute('data-file-tab') === activeTab));
    });
    editor.value = buffers[activeTab];
    updateRunCountUI();
    executePreview(false);
  });
})();

