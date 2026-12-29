// Base Reset & Accessibility

(function () {
  'use strict';

  const STORAGE_DASH_PREFS = 'codepath_dash_prefs_v1';

  const BG_PRESETS = {
    none: { path: '', lum: null },
    'it-hologram': { path: 'assets/images/homepage/hero-it-bg.jpg', lum: 0.2 },
    'coding-desk': { path: 'assets/images/banners/onboarding-desk.jpg', lum: 0.84 },
    'css-studio': { path: 'assets/images/banners/css-styling.jpg', lum: 0.8 },
    'js-launch': { path: 'assets/images/banners/capstone-launch.jpg', lum: 0.78 }
  };

  const DEFAULT_PREFS = {
    theme: 'codepath-pastel',
    customAccent: '',
    bgPreset: 'none',
    customBgData: '',
    customBgLum: null,
    toneMode: 'auto',
    glassOpacity: 76,
    blurPx: 18,
    bgVisibility: 65,
    customAvatarData: ''
  };

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.getAttribute('data-page');
    if (page === 'dashboard') {
      initDashboard();
    } else if (page === 'modules') {
      initModulesHub();
    }
  });

  // Dashboard
  function loadUserPrefs(userId) {
    if (window.CODEPATH && CODEPATH.theme) {
      return CODEPATH.theme.loadPrefs(userId);
    }
    return Object.assign({}, DEFAULT_PREFS);
  }

  function saveUserPrefs(userId, prefs) {
    if (window.CODEPATH && CODEPATH.theme) {
      return CODEPATH.theme.savePrefs(userId, prefs);
    }
    return false;
  }

  function applyDashboardPrefs(prefs) {
    if (window.CODEPATH && CODEPATH.theme) {
      CODEPATH.theme.apply(prefs);
    }
  }

  function processUploadedImage(file, maxDim, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);

        const sample = document.createElement('canvas');
        sample.width = 40;
        sample.height = 40;
        const sctx = sample.getContext('2d');
        sctx.drawImage(img, 0, 0, 40, 40);
        const pixels = sctx.getImageData(0, 0, 40, 40).data;
        let totalLum = 0;
        const count = pixels.length / 4;
        for (let i = 0; i < pixels.length; i += 4) {
          totalLum += (0.2126 * pixels[i] + 0.7152 * pixels[i + 1] + 0.0722 * pixels[i + 2]) / 255;
        }
        const avgLum = Number((totalLum / count).toFixed(3));
        callback(dataUrl, avgLum);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function findNextChapter(completedList) {
    const keys = Object.keys(CODEPATH.MODULES);
    for (const k of keys) {
      const mod = CODEPATH.MODULES[k];
      for (const ch of mod.chapters) {
        if (!completedList.includes(ch.id)) {
          return {
            moduleKey: k,
            moduleTitle: mod.title,
            chapterTitle: ch.title,
            href: CODEPATH.resolve(mod.tutorialPath + '#' + ch.id)
          };
        }
      }
    }
    return {
      moduleKey: 'project',
      moduleTitle: 'All 20 Chapters Completed!',
      chapterTitle: 'Review Capstone Project or Challenge a Quiz',
      href: CODEPATH.resolve('pages/learning/project/build-website-tutorial.html')
    };
  }

  function initDashboard() {
    const user = CODEPATH.auth.requireAuth();
    if (!user) return;

    const stats = CODEPATH.progress.getStats();
    const rec = CODEPATH.progress.getRecord();
    const badges = CODEPATH.progress.getAchievements();
    const unlockedCount = badges.filter((b) => b.unlocked).length;

    let prefs = loadUserPrefs(user.id);
    applyDashboardPrefs(prefs);

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    // Ucapan & Profil Pelajar
    setTxt('dash-user-name', user.fullName.split(' ')[0]);
    setTxt('dash-profile-fullname', user.fullName);
    setTxt('dash-profile-email', user.email);
    setTxt('profile-stat-chapters', String(stats.completedCount));
    setTxt('profile-stat-quizzes', String(stats.totalQuizzes));
    setTxt('profile-stat-badges', String(unlockedCount));
    setTxt('topbar-badge-count', String(unlockedCount));

    function refreshAvatars() {
      const src = prefs.customAvatarData
        ? prefs.customAvatarData
        : CODEPATH.resolve('assets/images/profile/' + (user.avatar || 'avatar-1.svg'));
      const railImg = document.getElementById('rail-user-avatar');
      const cardImg = document.getElementById('dash-profile-avatar');
      if (railImg) railImg.src = src;
      if (cardImg) cardImg.src = src;
    }
    refreshAvatars();

    // BARIS 1: 4 Kad KPI
    setTxt('kpi-overall', stats.overallPercent + '%');
    setTxt('kpi-chapters', `${stats.completedCount} / ${stats.totalChapters}`);
    setTxt('kpi-runs', String(stats.playgroundRuns));
    setTxt('kpi-avg-score', stats.totalQuizzes ? stats.avgQuiz + '%' : 'Start');

    const miniBars = document.getElementById('kpi-mini-bars');
    if (miniBars) {
      const barValues = [
        Math.max(22, stats.byModule.html.percent),
        Math.max(22, stats.byModule.css.percent),
        Math.max(22, stats.byModule.javascript.percent),
        Math.max(22, stats.byModule.project.percent),
        Math.max(22, stats.avgQuiz || 28)
      ];
      miniBars.querySelectorAll('span').forEach((bar, idx) => {
        bar.style.setProperty('--bar-h', barValues[idx] + '%');
      });
    }

    const statusPill = document.getElementById('dash-status-pill');
    if (statusPill) {
      statusPill.textContent =
        stats.overallPercent >= 75
          ? 'Almost done!'
          : stats.completedCount > 0
          ? 'On track'
          : 'Ready to start';
    }

    function renderActivityFocus(filterKey) {
      if (filterKey === 'all') {
        setTxt('submetric-1-label', 'Course Completion');
        setTxt('submetric-1-val', stats.overallPercent + '%');
        setTxt('submetric-1-pill', `${stats.completedCount}/${stats.totalChapters} ch`);
        setTxt('submetric-2-label', 'Game Blitz Best');
        setTxt('submetric-2-val', stats.gameHighScore + ' pts');
        setTxt('submetric-2-pill', `${stats.totalQuizzes} ${stats.totalQuizzes === 1 ? 'quiz' : 'quizzes'}`);
      } else {
        const modStat = stats.byModule[filterKey];
        setTxt('submetric-1-label', modStat.title);
        setTxt('submetric-1-val', modStat.percent + '%');
        setTxt('submetric-1-pill', `${modStat.done}/${modStat.total} ch`);
        setTxt('submetric-2-label', 'Best Module Quiz');
        setTxt('submetric-2-val', modStat.bestQuiz !== null ? modStat.bestQuiz + '%' : 'Not taken');
        setTxt('submetric-2-pill', `${modStat.quizAttempts} attempts`);
      }
      drawActivityWave(stats, filterKey);
    }

    const focusSelect = document.getElementById('dash-module-focus');
    if (focusSelect) {
      focusSelect.addEventListener('change', () => renderActivityFocus(focusSelect.value));
    }
    renderActivityFocus('all');

    const readiness = stats.totalQuizzes
      ? Math.round(stats.overallPercent * 0.65 + stats.avgQuiz * 0.35)
      : stats.overallPercent;
    setTxt('gauge-big-value', readiness + '%');
    setTxt('gauge-center-pct', readiness + '%');
    const gaugeNote = document.getElementById('gauge-note');
    if (gaugeNote) {
      gaugeNote.textContent =
        readiness >= 80
          ? 'Awesome! You are ready to ship your capstone website.'
          : readiness >= 35
          ? 'Great momentum — finish tutorials & score 80%+ in quizzes.'
          : 'Start Chapter 01 in HTML Basics to light up your gauge!';
    }
    const gaugeArc = document.getElementById('gauge-arc-fill');
    const gaugeNeedle = document.getElementById('gauge-needle');
    const arcLen = 270.18;
    if (gaugeArc) {
      const offset = arcLen - (arcLen * Math.min(100, Math.max(0, readiness))) / 100;
      requestAnimationFrame(() => {
        gaugeArc.style.strokeDashoffset = offset.toFixed(2);
      });
    }
    if (gaugeNeedle) {
      const angle = -90 + (180 * Math.min(100, Math.max(0, readiness))) / 100;
      requestAnimationFrame(() => {
        gaugeNeedle.style.transform = `rotate(${angle.toFixed(1)}deg)`;
      });
    }

    const resumeHost = document.getElementById('dash-continue-host');
    if (resumeHost) {
      const nextItem = findNextChapter(rec.completedChapters);
      const last = stats.lastChapter;
      const targetTitle = last ? last.title : nextItem.chapterTitle;
      const targetSub = last
        ? `Continue in ${CODEPATH.MODULES[last.module]?.title || 'Tutorial'} — auto-saved to your account.`
        : `Recommended next step in ${nextItem.moduleTitle}.`;
      const targetHref = last ? CODEPATH.resolve(last.path) : nextItem.href;

      resumeHost.innerHTML = `
        <span class="customize-eyebrow" style="margin-bottom:0.35rem;">Continue Learning</span>
        <h2>${CODEPATH.escapeHtml(targetTitle)}</h2>
        <p>${CODEPATH.escapeHtml(targetSub)}</p>
        <div class="continue-actions">
          <a class="bento-pill-btn bento-pill-accent" href="${targetHref}">Resume Lesson →</a>
          <a class="bento-text-link" href="${CODEPATH.resolve('pages/learning/modules.html')}">All 4 Modules</a>
        </div>
      `;
    }

    const deckHost = document.getElementById('dash-module-deck');
    if (deckHost) {
      const deckColors = {
        html: 'linear-gradient(135deg, rgba(255, 214, 165, 0.92), rgba(255, 241, 194, 0.9))',
        css: 'linear-gradient(135deg, rgba(183, 237, 247, 0.92), rgba(224, 247, 252, 0.92))',
        javascript: 'linear-gradient(135deg, rgba(255, 241, 194, 0.94), rgba(254, 216, 236, 0.88))',
        project: 'linear-gradient(135deg, rgba(202, 255, 191, 0.92), rgba(183, 237, 247, 0.88))'
      };
      deckHost.innerHTML = Object.keys(CODEPATH.MODULES)
        .map((k) => {
          const mod = CODEPATH.MODULES[k];
          const ms = stats.byModule[k];
          return `
            <a class="deck-card" href="${CODEPATH.resolve(mod.tutorialPath)}" style="background:${deckColors[k]};">
              <div class="deck-card-left">
                <img src="${CODEPATH.resolve(mod.logoPath)}" alt="" width="26" height="26" />
                <div>
                  <span class="deck-card-title">${CODEPATH.escapeHtml(mod.title)}</span>
                  <span class="deck-card-sub">${ms.done}/${ms.total} chapters</span>
                </div>
              </div>
              <span class="deck-card-pct">${ms.percent}%</span>
            </a>
          `;
        })
        .join('');
    }

    // BARIS 3B: Recent Quizzes Feed
    const quizHost = document.getElementById('dash-quiz-summary');
    if (quizHost) {
      if (!stats.quizAttempts.length) {
        const quickQuizzes = [
          { title: 'HTML Basics Quiz', sub: '10 questions · Structure & tags', path: 'pages/quiz/html-quiz.html' },
          { title: 'CSS Styling Quiz', sub: '10 questions · Box Model & Grid', path: 'pages/quiz/css-quiz.html' },
          { title: 'JavaScript Quiz', sub: '10 questions · DOM & Events', path: 'pages/quiz/js-quiz.html' }
        ];
        quizHost.innerHTML = quickQuizzes
          .map(
            (q) => `
            <a class="feed-row" href="${CODEPATH.resolve(q.path)}">
              <div>
                <span class="feed-row-title">${q.title}</span>
                <span class="feed-row-sub">${q.sub}</span>
              </div>
              <span class="delta-pill delta-warm">Start →</span>
            </a>
          `
          )
          .join('');
      } else {
        quizHost.innerHTML = stats.quizAttempts
          .slice(0, 3)
          .map((a) => {
            const mod = CODEPATH.MODULES[a.module];
            const pass = a.score >= 60;
            const prettyDate = a.date ? String(a.date).slice(0, 10) : 'Recent';
            return `
              <a class="feed-row" href="${CODEPATH.resolve(mod ? mod.quizPath : 'pages/quiz/html-quiz.html')}">
                <div>
                  <span class="feed-row-title">${CODEPATH.escapeHtml(mod ? mod.title : a.module.toUpperCase())} Quiz</span>
                  <span class="feed-row-sub">${a.correct}/${a.total} correct · ${CODEPATH.escapeHtml(prettyDate)}</span>
                </div>
                <span class="delta-pill ${pass ? 'delta-up' : 'delta-err'}">${a.score}%</span>
              </a>
            `;
          })
          .join('');
      }
    }

    initDashboardSearch();

    initMobileDrawer();
    document.querySelectorAll('[data-action="logout"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        CODEPATH.auth.logout();
        window.location.href = CODEPATH.resolve('pages/auth/login.html');
      });
    });

    initCustomizeStudio(user, prefs, (nextPrefs) => {
      prefs = nextPrefs;
      applyDashboardPrefs(prefs);
      saveUserPrefs(user.id, prefs);
      refreshAvatars();
    });
  }

  function drawActivityWave(stats, focusKey) {
    const areaEl = document.getElementById('dash-wave-area');
    const lineEl = document.getElementById('dash-wave-line');
    const ptsEl = document.getElementById('dash-wave-points');
    if (!areaEl || !lineEl || !ptsEl) return;

    const keys = ['html', 'css', 'javascript', 'project'];
    const rawVals = keys.map((k) => stats.byModule[k].percent);

    const vals = rawVals.map((v, idx) => Math.max(12 + (idx % 2) * 8, v));
    const xs = [30, 165, 300, 430];
    const ys = vals.map((v) => Math.round(104 - (v / 100) * 84));

    let d = `M ${xs[0]} ${ys[0]}`;
    for (let i = 0; i < xs.length - 1; i++) {
      const midX = Math.round((xs[i] + xs[i + 1]) / 2);
      d += ` C ${midX} ${ys[i]}, ${midX} ${ys[i + 1]}, ${xs[i + 1]} ${ys[i + 1]}`;
    }

    lineEl.setAttribute('d', d);
    areaEl.setAttribute('d', `${d} L ${xs[3]} 116 L ${xs[0]} 116 Z`);

    ptsEl.innerHTML = keys
      .map((k, i) => {
        const isFocus = focusKey === k;
        const r = isFocus ? 6.5 : 4.5;
        return `
          <circle cx="${xs[i]}" cy="${ys[i]}" r="${r}" fill="var(--dash-card-bg)" stroke="var(--dash-accent)" stroke-width="2.5">
            <title>${CODEPATH.MODULES[k].title}: ${rawVals[i]}%</title>
          </circle>
        `;
      })
      .join('');
  }

  function initDashboardSearch() {
    const input = document.getElementById('dash-search-input');
    const btn = document.getElementById('dash-search-btn');
    const list = document.getElementById('dash-search-results');
    if (!input || !list) return;

    const index = [
      { label: 'Code Playground (HTML / CSS / JS)', tag: 'Lab', href: CODEPATH.resolve('pages/playground/html-playground.html') },
      { label: 'Game Zone · Tag & Style Blitz', tag: 'Game', href: CODEPATH.resolve('pages/games/game-zone.html') },
      { label: 'My Progress & 8 Badges', tag: 'Badges', href: CODEPATH.resolve('pages/user/progress.html') },
      { label: 'My Profile & Password', tag: 'Account', href: CODEPATH.resolve('pages/user/profile.html') }
    ];

    Object.keys(CODEPATH.MODULES).forEach((k) => {
      const mod = CODEPATH.MODULES[k];
      index.push({ label: mod.title + ' Tutorial', tag: 'Module', href: CODEPATH.resolve(mod.tutorialPath) });
      index.push({ label: mod.title + ' Quiz', tag: 'Quiz', href: CODEPATH.resolve(mod.quizPath) });
      mod.chapters.forEach((ch) => {
        index.push({
          label: ch.title,
          tag: mod.key.toUpperCase(),
          href: CODEPATH.resolve(mod.tutorialPath + '#' + ch.id)
        });
      });
    });

    function runSearch() {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        list.hidden = true;
        list.innerHTML = '';
        return;
      }
      const matches = index.filter((item) => item.label.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q)).slice(0, 7);
      if (!matches.length) {
        list.innerHTML = `<div class="search-result-item"><span>No match for "${CODEPATH.escapeHtml(q)}"</span></div>`;
      } else {
        list.innerHTML = matches
          .map(
            (m) => `
            <a class="search-result-item" href="${m.href}" role="option">
              <span>${CODEPATH.escapeHtml(m.label)}</span>
              <span class="search-result-tag">${CODEPATH.escapeHtml(m.tag)}</span>
            </a>
          `
          )
          .join('');
      }
      list.hidden = false;
    }

    input.addEventListener('input', runSearch);
    if (btn) btn.addEventListener('click', runSearch);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        list.hidden = true;
        input.blur();
      }
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.bento-search-wrap')) {
        list.hidden = true;
      }
    });
  }

  // Laci Navigasi Mudah Alih (<dialog>)
  function initMobileDrawer() {
    const openBtn = document.getElementById('bento-mobile-menu-btn');
    const closeBtn = document.getElementById('bento-mobile-close-btn');
    const drawer = document.getElementById('bento-mobile-drawer');
    if (!openBtn || !drawer) return;

    openBtn.addEventListener('click', () => {
      drawer.showModal();
      openBtn.setAttribute('aria-expanded', 'true');
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => drawer.close());
    }

    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) drawer.close();
    });

    drawer.addEventListener('close', () => {
      openBtn.setAttribute('aria-expanded', 'false');
    });
  }

  // Dark Glass Auto-Blend
  function initCustomizeStudio(user, initialPrefs, onChange) {
    const dialog = document.getElementById('customize-dialog');
    if (!dialog) return;

    let state = Object.assign({}, initialPrefs);

    const openTriggers = [
      document.getElementById('open-customize-btn'),
      document.getElementById('rail-customize-btn'),
      document.getElementById('card-customize-btn'),
      document.getElementById('profile-avatar-trigger'),
      document.getElementById('mobile-customize-btn')
    ].filter(Boolean);

    const closeBtn = document.getElementById('close-customize-btn');
    const doneBtn = document.getElementById('done-customize-btn');
    const resetBtn = document.getElementById('reset-customize-btn');
    const colorInput = document.getElementById('custom-accent-picker');
    const colorHex = document.getElementById('custom-accent-hex');
    const bgUploadInput = document.getElementById('bg-upload-input');
    const clearBgBtn = document.getElementById('clear-bg-upload-btn');
    const avatarUploadInput = document.getElementById('avatar-upload-input');

    const sliderOpacity = document.getElementById('slider-glass-opacity');
    const sliderBlur = document.getElementById('slider-bg-blur');
    const sliderVis = document.getElementById('slider-bg-visibility');

    function syncControlsUI() {
      dialog.querySelectorAll('[data-theme-preset]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-preset') === state.theme));
      });
      dialog.querySelectorAll('[data-bg-preset]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-bg-preset') === state.bgPreset));
      });
      dialog.querySelectorAll('[data-tone-mode]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-tone-mode') === state.toneMode));
      });
      dialog.querySelectorAll('[data-avatar-choice]').forEach((b) => {
        const active = !state.customAvatarData && b.getAttribute('data-avatar-choice') === (user.avatar || 'avatar-1.svg');
        b.setAttribute('aria-pressed', String(active));
      });

      if (colorInput && colorHex) {
        const val = state.customAccent || '#2C6E85';
        colorInput.value = val;
        colorHex.textContent = state.customAccent ? state.customAccent.toUpperCase() : 'Theme Auto';
      }
      if (clearBgBtn) {
        clearBgBtn.hidden = !(state.bgPreset === 'custom' && state.customBgData);
      }
      if (sliderOpacity) {
        sliderOpacity.value = state.glassOpacity;
        const el = document.getElementById('val-glass-opacity');
        if (el) el.textContent = state.glassOpacity + '%';
      }
      if (sliderBlur) {
        sliderBlur.value = state.blurPx;
        const el = document.getElementById('val-bg-blur');
        if (el) el.textContent = state.blurPx + 'px';
      }
      if (sliderVis) {
        sliderVis.value = state.bgVisibility;
        const el = document.getElementById('val-bg-visibility');
        if (el) el.textContent = state.bgVisibility + '%';
      }
    }

    function commit(patch) {
      state = Object.assign({}, state, patch);
      onChange(state);
      syncControlsUI();
    }

    openTriggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mobileDrawer = document.getElementById('bento-mobile-drawer');
        if (mobileDrawer && mobileDrawer.open) mobileDrawer.close();
        syncControlsUI();
        dialog.showModal();
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
    if (doneBtn) {
      doneBtn.addEventListener('click', () => {
        dialog.close();
        CODEPATH.toast('Dashboard style saved!', 'success');
      });
    }
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });

    // Base Reset & Accessibility
    dialog.querySelectorAll('[data-theme-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        commit({ theme: btn.getAttribute('data-theme-preset'), customAccent: '' });
      });
    });

    // Pilih Warna Accent Tersuai
    if (colorInput) {
      colorInput.addEventListener('input', () => {
        commit({ customAccent: colorInput.value });
      });
    }

    // Base Reset & Accessibility
    dialog.querySelectorAll('[data-bg-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        commit({ bgPreset: btn.getAttribute('data-bg-preset') });
      });
    });

    if (bgUploadInput) {
      bgUploadInput.addEventListener('change', () => {
        const file = bgUploadInput.files && bgUploadInput.files[0];
        if (!file) return;
        processUploadedImage(file, 1400, (dataUrl, avgLum) => {
          commit({
            bgPreset: 'custom',
            customBgData: dataUrl,
            customBgLum: avgLum,
            toneMode: 'auto'
          });
          CODEPATH.toast(
            avgLum < 0.48
              ? 'Background applied — Auto-Blended to Light Text!'
              : 'Background applied — Auto-Blended to Dark Text!',
            'success'
          );
        });
        bgUploadInput.value = '';
      });
    }

    if (clearBgBtn) {
      clearBgBtn.addEventListener('click', () => {
        commit({ bgPreset: 'none', customBgData: '', customBgLum: null });
      });
    }

    // Dark Glass Auto-Blend
    dialog.querySelectorAll('[data-tone-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        commit({ toneMode: btn.getAttribute('data-tone-mode') });
      });
    });

    if (sliderOpacity) {
      sliderOpacity.addEventListener('input', () => commit({ glassOpacity: Number(sliderOpacity.value) }));
    }
    if (sliderBlur) {
      sliderBlur.addEventListener('input', () => commit({ blurPx: Number(sliderBlur.value) }));
    }
    if (sliderVis) {
      sliderVis.addEventListener('input', () => commit({ bgVisibility: Number(sliderVis.value) }));
    }

    // User Profile
    dialog.querySelectorAll('[data-avatar-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.getAttribute('data-avatar-choice');
        user.avatar = chosen;
        CODEPATH.auth.updateProfile({ avatar: chosen });
        commit({ customAvatarData: '' });
      });
    });

    if (avatarUploadInput) {
      avatarUploadInput.addEventListener('change', () => {
        const file = avatarUploadInput.files && avatarUploadInput.files[0];
        if (!file) return;
        processUploadedImage(file, 240, (dataUrl) => {
          commit({ customAvatarData: dataUrl });
          CODEPATH.toast('Profile photo updated!', 'success');
        });
        avatarUploadInput.value = '';
      });
    }

    // Base Reset & Accessibility
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        commit(Object.assign({}, DEFAULT_PREFS));
        CODEPATH.toast('Dashboard reset to CODEPATH Pastel default.', 'info');
      });
    }

    syncControlsUI();
  }

  // Cards
  function initModulesHub() {
    const stats = CODEPATH.progress.getStats();
    const rec = CODEPATH.progress.getRecord();
    const host = document.getElementById('modules-hub-grid');
    const filterBtns = document.querySelectorAll('[data-module-filter]');
    const viewBtns = document.querySelectorAll('[data-view-mode]');

    if (!host) return;

    const bannerStat = document.getElementById('modules-banner-stat');
    const bannerCta = document.getElementById('modules-banner-cta');
    const primaryCta = document.getElementById('modules-primary-cta');
    if (bannerStat) {
      bannerStat.textContent = `You have completed ${stats.completedCount} of ${stats.totalChapters} chapters (${stats.overallPercent}%).`;
    }
    const resumeHref = rec.lastChapter && rec.lastChapter.path
      ? CODEPATH.resolve(rec.lastChapter.path)
      : CODEPATH.resolve('pages/learning/html/html-tutorial.html');
    if (bannerCta) bannerCta.href = resumeHref;
    if (primaryCta) primaryCta.href = resumeHref;

    function render(filterKey) {
      const keys = Object.keys(CODEPATH.MODULES).filter((k) => {
        if (filterKey === 'all') return true;
        if (filterKey === 'core') return k === 'html' || k === 'css';
        if (filterKey === 'interactive') return k === 'javascript';
        if (filterKey === 'capstone') return k === 'project';
        return true;
      });

      host.innerHTML = keys
        .map((k) => renderModuleGlassCard(k, stats.byModule[k], rec.completedChapters, true))
        .join('');
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        render(btn.getAttribute('data-module-filter'));
      });
    });

    viewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-view-mode');
        viewBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        host.classList.toggle('is-list-view', mode === 'list');
      });
    });

    render('all');
  }

  function renderModuleGlassCard(modKey, modStat, completedList, showChapters) {
    const mod = CODEPATH.MODULES[modKey];
    const chaptersMarkup = showChapters
      ? `<details class="mentori-chapters-details">
          <summary>
            <span>Browse ${mod.chapters.length} Chapters</span>
            <span aria-hidden="true">▾</span>
          </summary>
          <ol class="chapter-checklist">
            ${mod.chapters
              .map((ch, idx) => {
                const done = completedList.includes(ch.id);
                return `<li>
                  <a href="${CODEPATH.resolve(mod.tutorialPath + '#' + ch.id)}">
                    <span>0${idx + 1}. ${CODEPATH.escapeHtml(ch.title)}</span>
                    <span class="check-dot${done ? ' is-done' : ''}" aria-label="${
                  done ? 'Completed' : 'Not completed'
                }">${done ? '✓' : '→'}</span>
                  </a>
                </li>`;
              })
              .join('')}
          </ol>
        </details>`
      : '';

    const quizLabel = modKey === 'project' ? 'Final Quiz' : `${mod.title.split(' ')[0]} Quiz`;
    let statusClass = 'mentori-status-new';
    let statusLabel = 'Not Started';
    if (modStat.done === modStat.total) {
      statusClass = 'mentori-status-done';
      statusLabel = 'Completed';
    } else if (modStat.done > 0) {
      statusClass = 'mentori-status-progress';
      statusLabel = 'In Progress';
    }

    return `
      <article class="mentori-course-card">
        <div class="mentori-course-cover">
          <img src="${CODEPATH.resolve(mod.bannerPath)}" alt="${CODEPATH.escapeHtml(
      mod.title
    )} 3D glass module banner" width="640" height="360" loading="lazy" />
          <span class="mentori-cover-pill">
            <img src="${CODEPATH.resolve(mod.logoPath)}" alt="" width="16" height="16" />
            <span>Module ${mod.number}</span>
          </span>
        </div>

        <div style="display:flex; flex-direction:column; flex:1; justify-content:space-between;">
          <div>
            <h3 class="mentori-course-title">${CODEPATH.escapeHtml(mod.title)}</h3>
            <p class="mentori-course-desc">${CODEPATH.escapeHtml(mod.summary)}</p>

            <div class="progress-track" aria-label="${CODEPATH.escapeHtml(mod.title)} completion ${modStat.percent}%" style="margin-bottom:0.85rem;">
              <div class="progress-fill" style="width:${modStat.percent}%; background:${mod.badgeColor};"></div>
            </div>

            <div class="mentori-meta-row">
              <div>
                <span class="mentori-meta-label">Chapters</span>
                <span class="mentori-meta-val">${modStat.done} / ${modStat.total}</span>
              </div>
              <div>
                <span class="mentori-meta-label">Best Quiz</span>
                <span class="mentori-meta-val">${modStat.bestQuiz !== null ? modStat.bestQuiz + '%' : '—'}</span>
              </div>
              <div>
                <span class="mentori-meta-label">Status</span>
                <span class="mentori-status-pill ${statusClass}">${statusLabel}</span>
              </div>
            </div>

            ${chaptersMarkup}
          </div>

          <div class="mentori-course-actions">
            <a class="btn btn-sm" href="${CODEPATH.resolve(mod.tutorialPath)}">Open Tutorial →</a>
            <a class="btn btn-sm btn-component" href="${CODEPATH.resolve(mod.playgroundPath)}">Playground</a>
            <a class="btn btn-sm btn-white" href="${CODEPATH.resolve(mod.quizPath)}">${CODEPATH.escapeHtml(
      quizLabel
    )}</a>
          </div>
        </div>
      </article>
    `;
  }
})();

