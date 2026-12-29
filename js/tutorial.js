// Buttons & Interactions

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const modKey = document.body.getAttribute('data-tutorial-module');
    if (!modKey || !CODEPATH.MODULES[modKey]) return;

    initChapterTracking(modKey);
    initVideoSwitcher();
    initHtmlInfographic();
    initCssBoxModelLab();
    initJsEventLab();
    initProjectBuilderLab();
  });

  // Mentori Sidebar Shell
  function initChapterTracking(modKey) {
    const mod = CODEPATH.MODULES[modKey];
    const sidebarList = document.getElementById('sidebar-chapter-list');
    const barFill = document.getElementById('sidebar-progress-fill');
    const pctLabel = document.getElementById('sidebar-progress-label');

    const hashId = window.location.hash.replace('#', '');
    const activeChapter = mod.chapters.find((c) => c.id === hashId) || mod.chapters[0];
    CODEPATH.progress.setLastVisited({
      module: modKey,
      chapterId: activeChapter.id,
      title: activeChapter.title,
      path: mod.tutorialPath + '#' + activeChapter.id
    });

    function refreshUI() {
      const stats = CODEPATH.progress.getStats();
      const modStat = stats.byModule[modKey];

      if (barFill) barFill.style.width = modStat.percent + '%';
      if (pctLabel) pctLabel.textContent = `${modStat.done}/${modStat.total} · ${modStat.percent}%`;

      if (sidebarList) {
        sidebarList.innerHTML = mod.chapters
          .map((ch, i) => {
            const done = CODEPATH.progress.isChapterCompleted(ch.id);
            return `
              <li>
                <a class="sidebar-chapter-link${done ? ' is-done' : ''}" href="#${ch.id}">
                  <span>0${i + 1}. ${CODEPATH.escapeHtml(ch.title)}</span>
                  <span class="check-dot${done ? ' is-done' : ''}" aria-hidden="true">${done ? '✓' : i + 1}</span>
                </a>
              </li>
            `;
          })
          .join('');
      }

      document.querySelectorAll('[data-complete-chapter]').forEach((btn) => {
        const chId = btn.getAttribute('data-complete-chapter');
        const done = CODEPATH.progress.isChapterCompleted(chId);
        btn.classList.toggle('is-completed', done);
        btn.setAttribute('aria-pressed', String(done));
        btn.textContent = done ? '✓ Chapter Completed' : '○ Mark Chapter Complete';
      });
    }

    document.querySelectorAll('[data-complete-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chId = btn.getAttribute('data-complete-chapter');
        const chObj = mod.chapters.find((c) => c.id === chId);
        const nowDone = CODEPATH.progress.toggleChapter(chId, {
          module: modKey,
          chapterId: chId,
          title: chObj ? chObj.title : mod.title,
          path: mod.tutorialPath + '#' + chId
        });

        refreshUI();

        const modStat = CODEPATH.progress.getStats().byModule[modKey];
        if (nowDone && modStat.done === modStat.total) {
          CODEPATH.confetti();
          CODEPATH.toast(`Congratulations! You completed all 5 chapters of ${mod.title}!`, 'success');
        } else if (nowDone) {
          CODEPATH.toast('Chapter marked complete & saved to your progress!', 'success');
        } else {
          CODEPATH.toast('Chapter marked as unfinished.', 'brand');
        }
      });
    });

    refreshUI();
  }

  // Cards
  function initVideoSwitcher() {
    const videoBtns = document.querySelectorAll('[data-video-embed]');
    const iframe = document.getElementById('tutorial-video-iframe');
    const titleEl = document.getElementById('tutorial-video-title');
    if (!iframe) return;

    const isLocalFile = window.location.protocol === 'file:';
    const aspectBox = iframe.closest('.video-aspect');

    function extractVideoId(embedUrl) {
      const m = /\/embed\/([A-Za-z0-9_-]+)/.exec(embedUrl || '');
      return m ? m[1] : '';
    }

    function renderFileProtocolPoster(embedUrl, captionText) {
      if (!aspectBox) return;
      const vid = extractVideoId(embedUrl);
      const watchUrl = vid ? `https://www.youtube.com/watch?v=${vid}` : embedUrl;
      const thumbUrl = vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : '';

      aspectBox.innerHTML = `
        <a
          href="${watchUrl}"
          target="_blank"
          rel="noopener noreferrer"
          style="position:relative; display:flex; flex-direction:column; align-items:center; justify-content:center; width:100%; height:100%; text-decoration:none; color:#FFFFFF; background:#111827; overflow:hidden;"
        >
          ${
            thumbUrl
              ? `<img src="${thumbUrl}" alt="${CODEPATH.escapeHtml(
                  captionText
                )}" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:0.48;" />`
              : ''
          }
          <div style="position:relative; z-index:2; text-align:center; padding:1.25rem;">
            <span class="btn btn-lg">▶ Watch Video Lesson on YouTube ↗</span>
          </div>
        </a>
      `;
    }

    if (isLocalFile) {
      renderFileProtocolPoster(
        iframe.getAttribute('src'),
        titleEl ? titleEl.textContent : 'Video Tutorial Lesson'
      );
    }

    videoBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        videoBtns.forEach((b) => {
          const active = b === btn;
          b.setAttribute('aria-pressed', String(active));
          b.classList.toggle('btn-white', !active);
        });
        const nextUrl = btn.getAttribute('data-video-embed');
        const nextCap = btn.getAttribute('data-video-caption') || btn.textContent;
        if (titleEl) titleEl.textContent = nextCap;

        if (isLocalFile) {
          renderFileProtocolPoster(nextUrl, nextCap);
        } else {
          iframe.src = nextUrl;
        }
      });
    });
  }

  // Interactive Infographic
  function initHtmlInfographic() {
    const btns = document.querySelectorAll('[data-html-tag]');
    const detail = document.getElementById('html-tag-detail');
    if (!btns.length || !detail) return;

    const tagInfo = {
      head: {
        syntax: '<head><meta charset="UTF-8"><title>Page Title</title></head>',
        purpose: 'Holds invisible document metadata: character encoding, responsive viewport settings, linked CSS files, and the browser tab title.'
      },
      header: {
        syntax: '<header><nav aria-label="Primary">...</nav></header>',
        purpose: 'Introduces the page or section with your brand logo and primary site navigation.'
      },
      main: {
        syntax: '<main id="main-content"><h1>...</h1></main>',
        purpose: 'Contains the unique primary content of the document. Use only ONE <main> per page so screen-reader skip links land accurately!'
      },
      article: {
        syntax: '<article><h2>Lesson Card</h2><p>...</p></article>',
        purpose: 'Wraps a self-contained composition (such as a blog post, tutorial card, or forum comment) that makes sense on its own.'
      },
      footer: {
        syntax: '<footer><p>© 2026 CODEPATH</p></footer>',
        purpose: 'Closes the page or section with authorship, copyright notices, and secondary navigation links.'
      }
    };

    function showTag(key) {
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-html-tag') === key)));
      const item = tagInfo[key];
      detail.innerHTML = `
        <code style="display:block; background:#181825; color:#B7EDF7; padding:0.55rem 0.8rem; border-radius:8px; margin-bottom:0.55rem; font-size:0.84rem;">${CODEPATH.escapeHtml(
          item.syntax
        )}</code>
        <p style="margin:0; font-size:0.93rem;">${CODEPATH.escapeHtml(item.purpose)}</p>
      `;
    }

    btns.forEach((b) => b.addEventListener('click', () => showTag(b.getAttribute('data-html-tag'))));
    showTag('main');
  }

  function initCssBoxModelLab() {
    const padInput = document.getElementById('bm-padding');
    const marInput = document.getElementById('bm-margin');
    const radInput = document.getElementById('bm-radius');
    const outer = document.getElementById('bm-outer');
    const inner = document.getElementById('bm-inner');
    const readout = document.getElementById('bm-code-readout');

    if (!padInput || !outer || !inner) return;

    function update() {
      const p = padInput.value;
      const m = marInput.value;
      const r = radInput.value;
      outer.style.padding = m + 'px';
      inner.style.padding = p + 'px';
      inner.style.borderRadius = r + 'px';
      if (readout) {
        readout.textContent = `.card { margin: ${m}px; padding: ${p}px; border-radius: ${r}px; border: 2px solid #111827; }`;
      }
    }

    [padInput, marInput, radInput].forEach((el) => el.addEventListener('input', update));
    update();
  }

  function initJsEventLab() {
    const btnClick = document.getElementById('js-sim-click');
    const btnColor = document.getElementById('js-sim-theme');
    const btnReset = document.getElementById('js-sim-reset');
    const previewBox = document.getElementById('js-sim-preview');
    const logEl = document.getElementById('js-sim-log');

    if (!btnClick || !previewBox || !logEl) return;

    let xp = 0;
    let pastelIdx = 0;
    const tones = ['#B7EDF7', '#CAFFBF', '#FFF1C2', '#FFD6A5', '#FED8EC'];

    function log(line) {
      logEl.textContent = `> ${line}\n` + logEl.textContent.split('\n').slice(0, 4).join('\n');
    }

    btnClick.addEventListener('click', () => {
      xp += 10;
      previewBox.querySelector('strong').textContent = `Learner XP: ${xp}`;
      log(`Event 'click' fired -> xp updated to ${xp} -> DOM textContent refreshed`);
    });

    btnColor.addEventListener('click', () => {
      pastelIdx = (pastelIdx + 1) % tones.length;
      previewBox.style.background = tones[pastelIdx];
      log(`element.style.background = '${tones[pastelIdx]}'`);
    });

    btnReset.addEventListener('click', () => {
      xp = 0;
      previewBox.style.background = '#FFFFFF';
      previewBox.querySelector('strong').textContent = 'Learner XP: 0';
      log('State reset to initial values (xp = 0)');
    });
  }

  function initProjectBuilderLab() {
    const checkboxes = document.querySelectorAll('[data-proj-feature]');
    const preview = document.getElementById('proj-live-card');
    if (!checkboxes.length || !preview) return;

    function sync() {
      const enabled = {};
      checkboxes.forEach((cb) => {
        enabled[cb.getAttribute('data-proj-feature')] = cb.checked;
      });

      preview.style.background = enabled.pastel ? '#B7EDF7' : '#FFFFFF';
      preview.style.border = enabled.brutal ? '2px solid #111827' : '1px solid #D1D5DB';
      preview.style.boxShadow = enabled.brutal ? '4px 4px 0 #111827' : 'none';
      preview.style.borderRadius = enabled.brutal ? '14px' : '0px';

      const badge = document.getElementById('proj-preview-badge');
      const btn = document.getElementById('proj-preview-btn');
      if (badge) badge.hidden = !enabled.badge;
      if (btn) {
        btn.style.background = enabled.pastel ? '#FFF1C2' : '#E5E7EB';
        btn.textContent = enabled.js ? 'Hire Me (Interactive ✓)' : 'Static Contact Button';
      }
    }

    checkboxes.forEach((cb) => cb.addEventListener('change', sync));
    const btn = document.getElementById('proj-preview-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const jsOn = document.querySelector('[data-proj-feature="js"]')?.checked;
        if (jsOn) {
          CODEPATH.confetti();
          CODEPATH.toast('Your mini-portfolio CTA works! Ready for the Playground!', 'success');
        } else {
          CODEPATH.toast('Tick "4. Wire JavaScript Event" to make this button interactive!', 'brand');
        }
      });
    }
    sync();
  }
})();

