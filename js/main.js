// Shared App Logic

(function () {
  'use strict';

  const STORAGE_USERS = 'codepath_users_v1';
  const STORAGE_SESSION = 'codepath_session_v1';
  const STORAGE_PROGRESS = 'codepath_progress_v1';
  const STORAGE_DASH_PREFS = 'codepath_dash_prefs_v1';

  const THEME_BG_PRESETS = {
    none: { path: '', lum: null },
    'it-hologram': { path: 'assets/images/homepage/hero-it-bg.jpg', lum: 0.2 },
    'coding-desk': { path: 'assets/images/banners/onboarding-desk.jpg', lum: 0.84 },
    'css-studio': { path: 'assets/images/banners/css-styling.jpg', lum: 0.8 },
    'js-launch': { path: 'assets/images/banners/capstone-launch.jpg', lum: 0.78 }
  };

  const DEFAULT_THEME_PREFS = {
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

  // Course Modules Data
  const MODULES = {
    html: {
      key: 'html',
      number: '01',
      title: 'HTML Basics',
      tagline: 'Learn Website Structure',
      badgeColor: '#FFD6A5',
      logoPath: 'assets/images/logos/html5-logo.svg',
      bannerPath: 'assets/images/banners/html-structure.jpg',
      summary: 'Master semantic tags, document hierarchy, accessible forms, and multimedia embeds.',
      tutorialPath: 'pages/learning/html/html-tutorial.html',
      playgroundPath: 'pages/playground/html-playground.html',
      quizPath: 'pages/quiz/html-quiz.html',
      chapters: [
        { id: 'html-1', title: 'Document Anatomy & the <head>' },
        { id: 'html-2', title: 'Semantic Landmarks & Headings' },
        { id: 'html-3', title: 'Links, Lists & Multimedia Embeds' },
        { id: 'html-4', title: 'Structured Tables & Captions' },
        { id: 'html-5', title: 'Accessible Forms & Validation' }
      ]
    },
    css: {
      key: 'css',
      number: '02',
      title: 'CSS Styling',
      tagline: 'Learn Website Styling',
      badgeColor: '#B7EDF7',
      logoPath: 'assets/images/logos/css3-logo.svg',
      bannerPath: 'assets/images/banners/css-styling.jpg',
      summary: 'Transform plain markup with colors, typography, the Box Model, Flexbox, Grid, and motion.',
      tutorialPath: 'pages/learning/css/css-tutorial.html',
      playgroundPath: 'pages/playground/css-playground.html',
      quizPath: 'pages/quiz/css-quiz.html',
      chapters: [
        { id: 'css-1', title: 'Selectors, Cascade & Design Tokens' },
        { id: 'css-2', title: 'The CSS Box Model & Spacing' },
        { id: 'css-3', title: 'Typography, Pastel Palettes & Contrast' },
        { id: 'css-4', title: 'Modern Layouts: Flexbox & CSS Grid' },
        { id: 'css-5', title: 'Responsive Media Queries & Transitions' }
      ]
    },
    javascript: {
      key: 'javascript',
      number: '03',
      title: 'JavaScript Fundamentals',
      tagline: 'Learn Website Functionality',
      badgeColor: '#FFF1C2',
      logoPath: 'assets/images/logos/javascript-logo.svg',
      bannerPath: 'assets/images/banners/js-interactivity.jpg',
      summary: 'Bring pages to life with variables, functions, DOM manipulation, events, and localStorage.',
      tutorialPath: 'pages/learning/javascript/js-tutorial.html',
      playgroundPath: 'pages/playground/js-playground.html',
      quizPath: 'pages/quiz/js-quiz.html',
      chapters: [
        { id: 'js-1', title: 'Variables, Data Types & Functions' },
        { id: 'js-2', title: 'Selecting & Updating the DOM' },
        { id: 'js-3', title: 'Event Listeners & Micro-Interactions' },
        { id: 'js-4', title: 'Arrays, Objects & localStorage State' },
        { id: 'js-5', title: 'Fetch API, JSON & Async Patterns' }
      ]
    },
    project: {
      key: 'project',
      number: '04',
      title: 'Build a Simple Website',
      tagline: 'Capstone Guided Project',
      badgeColor: '#CAFFBF',
      logoPath: 'assets/images/logos/netlify-deploy-logo.svg',
      bannerPath: 'assets/images/banners/capstone-launch.jpg',
      summary: 'Combine HTML, CSS, and JavaScript step-by-step to ship a complete interactive profile microsite.',
      tutorialPath: 'pages/learning/project/build-website-tutorial.html',
      playgroundPath: 'pages/playground/html-playground.html?preset=capstone',
      quizPath: 'pages/quiz/js-quiz.html',
      chapters: [
        { id: 'proj-1', title: 'Wireframing & Folder Setup' },
        { id: 'proj-2', title: 'Crafting Semantic HTML Sections' },
        { id: 'proj-3', title: 'Styling Cards, Buttons & Responsive Grid' },
        { id: 'proj-4', title: 'Wiring Interactive Theme & Project Filter' },
        { id: 'proj-5', title: 'Accessibility Audit & Publishing Online' }
      ]
    }
  };

  // Path Resolver
  function getRootPrefix() {
    const rootAttr = document.body && document.body.getAttribute('data-root');
    return rootAttr ? rootAttr.replace(/\/+$/, '') : '.';
  }

  function resolve(relativePath) {
    if (!relativePath) return getRootPrefix() + '/index.html';
    if (/^(https?:|mailto:|#)/i.test(relativePath)) return relativePath;
    const clean = relativePath.replace(/^\.?\//, '');
    return getRootPrefix() + '/' + clean;
  }

  // LocalStorage Helpers
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn('localStorage tidak dapat ditulis:', err);
    }
  }

  // Code Blocks & Progress Bars
  function ensureDemoAccount() {
    const users = readJSON(STORAGE_USERS, []);
    const demoEmail = 'demo@codepath.edu';
    let demo = users.find((u) => u.email.toLowerCase() === demoEmail);

    if (!demo) {
      demo = {
        id: 'usr_demo_student',
        fullName: 'Bryan Jailis',
        username: 'bryan_jailis',
        email: demoEmail,
        password: 'password123',
        avatar: 'avatar-1.svg',
        bio: 'Multimedia Web Programming student exploring HTML, CSS & JS!',
        joinedAt: '2026-11-15'
      };
      users.push(demo);
      writeJSON(STORAGE_USERS, users);
    } else if (demo.fullName === 'Aiman Hakimi' || demo.username === 'aiman_codes') {
      demo.fullName = 'Bryan Jailis';
      demo.username = 'bryan_jailis';
      writeJSON(STORAGE_USERS, users);
    }

    if (demo) {

      const allProgress = readJSON(STORAGE_PROGRESS, {});
      if (!allProgress[demo.id]) {
        allProgress[demo.id] = {
          completedChapters: ['html-1', 'html-2', 'html-3', 'css-1'],
          playgroundRuns: 4,
          playgroundModules: ['html', 'css'],
          gameHighScore: 70,
          lastChapter: {
            module: 'html',
            chapterId: 'html-4',
            title: 'Structured Tables & Captions',
            path: 'pages/learning/html/html-tutorial.html#html-4'
          },
          quizAttempts: [
            {
              module: 'html',
              score: 80,
              correct: 8,
              total: 10,
              date: '2026-12-08T14:30:00Z'
            }
          ]
        };
        writeJSON(STORAGE_PROGRESS, allProgress);
      }
    }
    return demo;
  }

  const auth = {
    getCurrentUser() {
      ensureDemoAccount();
      const session = readJSON(STORAGE_SESSION, null);
      if (!session || !session.userId) return null;
      const users = readJSON(STORAGE_USERS, []);
      const user = users.find((u) => u.id === session.userId);
      if (!user) return null;
      const copy = Object.assign({}, user);
      delete copy.password;
      return copy;
    },

    register({ fullName, username, email, password }) {
      ensureDemoAccount();
      const cleanEmail = String(email || '').trim().toLowerCase();
      const cleanName = String(fullName || '').trim();
      const cleanUser = String(username || cleanEmail.split('@')[0])
        .trim()
        .replace(/\s+/g, '_')
        .toLowerCase();

      if (!cleanName || !cleanEmail || !password) {
        return { ok: false, message: 'Please complete all required fields.' };
      }
      if (password.length < 6) {
        return { ok: false, message: 'Password must be at least 6 characters.' };
      }

      const users = readJSON(STORAGE_USERS, []);
      if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
        return { ok: false, message: 'An account with this email already exists. Try signing in.' };
      }

      const newUser = {
        id: 'usr_' + Date.now(),
        fullName: cleanName,
        username: cleanUser,
        email: cleanEmail,
        password: String(password),
        avatar: 'avatar-2.svg',
        bio: 'Web development learner on CODEPATH.',
        joinedAt: new Date().toISOString().slice(0, 10)
      };

      users.push(newUser);
      writeJSON(STORAGE_USERS, users);
      writeJSON(STORAGE_SESSION, { userId: newUser.id, loggedInAt: new Date().toISOString() });
      return { ok: true, user: newUser };
    },

    login(email, password) {
      ensureDemoAccount();
      const cleanEmail = String(email || '').trim().toLowerCase();
      const users = readJSON(STORAGE_USERS, []);
      const found = users.find(
        (u) =>
          (u.email.toLowerCase() === cleanEmail || u.username.toLowerCase() === cleanEmail) &&
          u.password === String(password)
      );

      if (!found) {
        return { ok: false, message: 'Invalid email or password. Try the Demo Student button below!' };
      }
      writeJSON(STORAGE_SESSION, { userId: found.id, loggedInAt: new Date().toISOString() });
      return { ok: true, user: found };
    },

    loginDemo() {
      const demo = ensureDemoAccount();
      writeJSON(STORAGE_SESSION, { userId: demo.id, loggedInAt: new Date().toISOString() });
      return { ok: true, user: demo };
    },

    logout() {
      localStorage.removeItem(STORAGE_SESSION);
    },

    updateProfile(updates) {
      const session = readJSON(STORAGE_SESSION, null);
      if (!session) return { ok: false, message: 'Not signed in.' };
      const users = readJSON(STORAGE_USERS, []);
      const idx = users.findIndex((u) => u.id === session.userId);
      if (idx < 0) return { ok: false, message: 'User account not found.' };

      const nextEmail = updates.email ? String(updates.email).trim().toLowerCase() : users[idx].email;
      if (
        nextEmail !== users[idx].email.toLowerCase() &&
        users.some((u, i) => i !== idx && u.email.toLowerCase() === nextEmail)
      ) {
        return { ok: false, message: 'That email is already used by another account.' };
      }

      users[idx] = Object.assign({}, users[idx], {
        fullName: updates.fullName ? String(updates.fullName).trim() : users[idx].fullName,
        username: updates.username
          ? String(updates.username).trim().replace(/\s+/g, '_')
          : users[idx].username,
        email: nextEmail,
        bio: updates.bio !== undefined ? String(updates.bio).trim() : users[idx].bio,
        avatar: updates.avatar || users[idx].avatar
      });
      writeJSON(STORAGE_USERS, users);
      return { ok: true, user: users[idx] };
    },

    changePassword(currentPassword, newPassword) {
      const session = readJSON(STORAGE_SESSION, null);
      if (!session) return { ok: false, message: 'Not signed in.' };
      const users = readJSON(STORAGE_USERS, []);
      const idx = users.findIndex((u) => u.id === session.userId);
      if (idx < 0) return { ok: false, message: 'User not found.' };

      if (users[idx].password !== String(currentPassword)) {
        return { ok: false, message: 'Current password does not match.' };
      }
      if (!newPassword || String(newPassword).length < 6) {
        return { ok: false, message: 'New password must be at least 6 characters.' };
      }
      users[idx].password = String(newPassword);
      writeJSON(STORAGE_USERS, users);
      return { ok: true, message: 'Password updated in this browser session.' };
    },

    requireAuth() {
      const user = this.getCurrentUser();
      if (!user) {
        const currentFile = window.location.pathname.split('/').slice(-2).join('/');
        window.location.href = resolve('pages/auth/login.html?auth=required&from=' + encodeURIComponent(currentFile));
        return null;
      }
      return user;
    }
  };

  // Shared App Logic
  function emptyProgressRecord() {
    return {
      completedChapters: [],
      playgroundRuns: 0,
      playgroundModules: [],
      gameHighScore: 0,
      lastChapter: null,
      quizAttempts: []
    };
  }

  function getActiveProgressKey() {
    const u = auth.getCurrentUser();
    return u ? u.id : 'guest_learner';
  }

  const progress = {
    getRecord() {
      const all = readJSON(STORAGE_PROGRESS, {});
      const key = getActiveProgressKey();
      if (!all[key]) {
        all[key] = emptyProgressRecord();
        writeJSON(STORAGE_PROGRESS, all);
      }
      return all[key];
    },

    saveRecord(rec) {
      const all = readJSON(STORAGE_PROGRESS, {});
      all[getActiveProgressKey()] = rec;
      writeJSON(STORAGE_PROGRESS, all);
    },

    isChapterCompleted(chapterId) {
      return this.getRecord().completedChapters.includes(chapterId);
    },

    toggleChapter(chapterId, meta) {
      const rec = this.getRecord();
      const idx = rec.completedChapters.indexOf(chapterId);
      let completed = false;
      if (idx >= 0) {
        rec.completedChapters.splice(idx, 1);
      } else {
        rec.completedChapters.push(chapterId);
        completed = true;
      }
      if (meta) {
        rec.lastChapter = meta;
      }
      this.saveRecord(rec);
      return completed;
    },

    setLastVisited(meta) {
      const rec = this.getRecord();
      rec.lastChapter = meta;
      this.saveRecord(rec);
    },

    recordPlaygroundRun(moduleKey) {
      const rec = this.getRecord();
      rec.playgroundRuns = (rec.playgroundRuns || 0) + 1;
      if (moduleKey && !rec.playgroundModules.includes(moduleKey)) {
        rec.playgroundModules.push(moduleKey);
      }
      this.saveRecord(rec);
      return rec.playgroundRuns;
    },

    recordQuizAttempt(moduleKey, scorePct, correctCount, totalCount) {
      const rec = this.getRecord();
      const entry = {
        module: moduleKey,
        score: Math.round(scorePct),
        correct: correctCount,
        total: totalCount,
        date: new Date().toISOString()
      };
      rec.quizAttempts.push(entry);
      this.saveRecord(rec);
      return entry;
    },

    recordGameScore(score) {
      const rec = this.getRecord();
      if (score > (rec.gameHighScore || 0)) {
        rec.gameHighScore = score;
        this.saveRecord(rec);
        return true;
      }
      return false;
    },

    resetCurrent() {
      this.saveRecord(emptyProgressRecord());
    },

    getStats() {
      const rec = this.getRecord();
      const moduleKeys = Object.keys(MODULES);
      let totalChapters = 0;
      const byModule = {};

      moduleKeys.forEach((k) => {
        const chs = MODULES[k].chapters;
        totalChapters += chs.length;
        const doneCount = chs.filter((c) => rec.completedChapters.includes(c.id)).length;
        const attempts = rec.quizAttempts.filter((a) => a.module === k);
        const bestQuiz = attempts.length ? Math.max.apply(null, attempts.map((a) => a.score)) : null;
        const latestQuiz = attempts.length ? attempts[attempts.length - 1].score : null;

        byModule[k] = {
          key: k,
          title: MODULES[k].title,
          done: doneCount,
          total: chs.length,
          percent: Math.round((doneCount / chs.length) * 100),
          quizAttempts: attempts.length,
          bestQuiz,
          latestQuiz
        };
      });

      const completedCount = rec.completedChapters.length;
      const overallPercent = totalChapters ? Math.round((completedCount / totalChapters) * 100) : 0;
      const totalQuizzes = rec.quizAttempts.length;
      const avgQuiz = totalQuizzes
        ? Math.round(rec.quizAttempts.reduce((sum, a) => sum + a.score, 0) / totalQuizzes)
        : 0;

      return {
        completedCount,
        totalChapters,
        overallPercent,
        totalQuizzes,
        avgQuiz,
        playgroundRuns: rec.playgroundRuns || 0,
        gameHighScore: rec.gameHighScore || 0,
        lastChapter: rec.lastChapter,
        quizAttempts: rec.quizAttempts.slice().reverse(),
        byModule
      };
    },

    getAchievements() {
      const stats = this.getStats();
      return [
        {
          id: 'first-step',
          title: 'First Line Written',
          desc: 'Complete your very first tutorial chapter.',
          unlocked: stats.completedCount >= 1
        },
        {
          id: 'html-master',
          title: 'HTML Architect',
          desc: 'Finish all 5 chapters in HTML Basics.',
          unlocked: stats.byModule.html.done === stats.byModule.html.total
        },
        {
          id: 'css-stylist',
          title: 'Pastel CSS Stylist',
          desc: 'Finish all 5 chapters in CSS Styling.',
          unlocked: stats.byModule.css.done === stats.byModule.css.total
        },
        {
          id: 'js-wizard',
          title: 'DOM & JS Scripter',
          desc: 'Finish all 5 chapters in JavaScript Fundamentals.',
          unlocked: stats.byModule.javascript.done === stats.byModule.javascript.total
        },
        {
          id: 'site-shipper',
          title: 'Website Shipper',
          desc: 'Complete the Build a Simple Website capstone module.',
          unlocked: stats.byModule.project.done === stats.byModule.project.total
        },
        {
          id: 'playground-pioneer',
          title: 'Playground Pioneer',
          desc: 'Execute live code in the Playground at least 3 times.',
          unlocked: stats.playgroundRuns >= 3
        },
        {
          id: 'quiz-ace',
          title: 'Quiz High Flyer',
          desc: 'Score 80% or above on any module quiz.',
          unlocked: stats.quizAttempts.some((a) => a.score >= 80)
        },
        {
          id: 'arcade-champ',
          title: 'Game Zone Challenger',
          desc: 'Score 50+ points in the built-in Code Blitz mini-game.',
          unlocked: stats.gameHighScore >= 50
        }
      ];
    }
  };

  // Header & Navigation
  function buildHeaderAndDrawer() {
    const headerHost = document.getElementById('site-header');
    if (!headerHost) return;

    const activePage = document.body.getAttribute('data-page') || '';
    const user = auth.getCurrentUser();

    const navItems = user
      ? [
          { id: 'dashboard', label: 'Dashboard', href: resolve('pages/dashboard/dashboard.html') },
          { id: 'modules', label: 'Learning Modules', href: resolve('pages/learning/modules.html') },
          { id: 'playground', label: 'Playground', href: resolve('pages/playground/html-playground.html') },
          { id: 'quiz', label: 'Quiz', href: resolve('pages/quiz/html-quiz.html') },
          { id: 'games', label: 'Game Zone', href: resolve('pages/games/game-zone.html') },
          { id: 'progress', label: 'My Progress', href: resolve('pages/user/progress.html') }
        ]
      : [
          { id: 'home', label: 'Home', href: resolve('index.html') },
          { id: 'modules', label: 'Learning Modules', href: resolve('pages/learning/modules.html') },
          { id: 'playground', label: 'Live Playground', href: resolve('pages/playground/html-playground.html') },
          { id: 'games', label: 'Game Zone', href: resolve('pages/games/game-zone.html') }
        ];

    const linksHtml = navItems
      .map((item) => {
        const isCurrent = item.id === activePage;
        return `<li><a class="nav-link${isCurrent ? ' is-active' : ''}" href="${item.href}"${
          isCurrent ? ' aria-current="page"' : ''
        }>${item.label}</a></li>`;
      })
      .join('');

    const initials = user
      ? user.fullName
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)
          .toUpperCase()
      : '';

    const actionsHtml = user
      ? `
        <a class="user-pill" href="${resolve('pages/user/profile.html')}"${
          activePage === 'profile' ? ' aria-current="page"' : ''
        }>
          <span class="user-pill-avatar" aria-hidden="true">${initials}</span>
          <span>${escapeHtml(user.fullName.split(' ')[0])}</span>
        </a>
        <button type="button" class="btn btn-sm btn-white" data-action="logout">Logout</button>
      `
      : `
        <a class="btn btn-sm btn-white" href="${resolve('pages/auth/login.html')}">Login</a>
        <a class="btn btn-sm" href="${resolve('pages/auth/signup.html')}">Sign Up <span class="btn-arrow" aria-hidden="true">→</span></a>
      `;

    headerHost.className = 'site-header';
    headerHost.innerHTML = `
      <div class="container nav-inner">
        <a class="brand-logo" href="${resolve('index.html')}" aria-label="CODEPATH Home">
          <span class="brand-mark" aria-hidden="true">&lt;/&gt;</span>
          <span>CODEPATH</span>
        </a>
        <nav aria-label="Primary">
          <ul class="nav-links" role="list">${linksHtml}</ul>
        </nav>
        <div class="nav-actions">${actionsHtml}</div>
        <button type="button" class="mobile-menu-btn" id="drawer-open-btn" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav-drawer">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          <span>Menu</span>
        </button>
      </div>
    `;

    let drawer = document.getElementById('mobile-nav-drawer');
    if (!drawer) {
      drawer = document.createElement('dialog');
      drawer.id = 'mobile-nav-drawer';
      drawer.className = 'nav-drawer';
      drawer.setAttribute('aria-label', 'Mobile navigation');
      document.body.appendChild(drawer);
    }

    const drawerLinksHtml = navItems
      .map((item) => {
        const isCurrent = item.id === activePage;
        return `<li><a href="${item.href}"${isCurrent ? ' aria-current="page"' : ''}><span>${
          item.label
        }</span><span aria-hidden="true">→</span></a></li>`;
      })
      .join('');

    const drawerActionsHtml = user
      ? `
        <a class="btn btn-brand" href="${resolve('pages/user/profile.html')}">My Profile (${escapeHtml(
          user.fullName.split(' ')[0]
        )})</a>
        <button type="button" class="btn btn-white" data-action="logout">Logout Safely</button>
      `
      : `
        <a class="btn btn-white" href="${resolve('pages/auth/login.html')}">Login</a>
        <a class="btn" href="${resolve('pages/auth/signup.html')}">Create Free Account →</a>
      `;

    drawer.innerHTML = `
      <div class="nav-drawer-sheet">
        <div class="nav-drawer-header">
          <span class="brand-logo"><span class="brand-mark" aria-hidden="true">&lt;/&gt;</span> CODEPATH</span>
          <button type="button" class="btn btn-sm btn-white" id="drawer-close-btn" aria-label="Close menu">✕ Close</button>
        </div>
        <nav aria-label="Mobile">
          <ul class="nav-drawer-list" role="list">${drawerLinksHtml}</ul>
        </nav>
        <div class="nav-drawer-actions">${drawerActionsHtml}</div>
      </div>
    `;

    const openBtn = document.getElementById('drawer-open-btn');
    const closeBtn = document.getElementById('drawer-close-btn');

    if (openBtn) {
      openBtn.addEventListener('click', () => {
        if (typeof drawer.showModal === 'function') {
          drawer.showModal();
        } else {
          drawer.setAttribute('open', '');
        }
        openBtn.setAttribute('aria-expanded', 'true');
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => drawer.close());
    }

    drawer.onclick = (e) => {
      if (e.target === drawer) drawer.close();
    };

    drawer.onclose = () => {
      const btnNow = document.getElementById('drawer-open-btn');
      if (btnNow) btnNow.setAttribute('aria-expanded', 'false');
    };

    // Pengendali klik butang Logout
    document.querySelectorAll('[data-action="logout"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        auth.logout();
        window.location.href = resolve('index.html?logged_out=1');
      });
    });
  }

  // Code Blocks & Progress Bars
  function buildMentoriShell() {
    if (document.body.getAttribute('data-shell') !== 'mentori') return false;

    const activePage = document.body.getAttribute('data-page') || '';
    const user = auth.getCurrentUser();
    const stats = progress.getStats();

    const icons = {
      dashboard: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/></svg>',
      modules: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      playground: '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
      quiz: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
      games: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="4"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15.5" cy="11" r="1"/><circle cx="17.5" cy="13" r="1"/></svg>',
      progress: '<svg viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
      profile: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
      home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
      logout: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>'
    };

    const groups = [
      {
        label: 'Learn',
        items: [
          { id: 'home', label: 'Home', href: resolve('index.html'), icon: icons.home },
          { id: 'dashboard', label: 'Dashboard', href: resolve('pages/dashboard/dashboard.html'), icon: icons.dashboard },
          { id: 'modules', label: 'Learning Modules', href: resolve('pages/learning/modules.html'), icon: icons.modules },
          { id: 'playground', label: 'Playground', href: resolve('pages/playground/html-playground.html'), icon: icons.playground }
        ]
      },
      {
        label: 'Practice',
        items: [
          { id: 'quiz', label: 'Quiz', href: resolve('pages/quiz/html-quiz.html'), icon: icons.quiz },
          { id: 'games', label: 'Game Zone', href: resolve('pages/games/game-zone.html'), icon: icons.games }
        ]
      },
      {
        label: 'Account',
        items: [
          { id: 'progress', label: 'My Progress', href: resolve('pages/user/progress.html'), icon: icons.progress },
          { id: 'profile', label: 'My Profile', href: resolve('pages/user/profile.html'), icon: icons.profile }
        ]
      }
    ];

    const navGroupsHtml = groups
      .map(
        (g) => `
        <div>
          <p class="mentori-group-label">${g.label}</p>
          <ul class="mentori-nav-list" role="list">
            ${g.items
              .map((item) => {
                const isActive = item.id === activePage;
                return `<li>
                  <a class="mentori-nav-link${isActive ? ' is-active' : ''}" href="${item.href}"${
                  isActive ? ' aria-current="page"' : ''
                }>
                    ${item.icon}
                    <span>${item.label}</span>
                  </a>
                </li>`;
              })
              .join('')}
          </ul>
        </div>
      `
      )
      .join('');

    const initials = user
      ? user.fullName
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)
          .toUpperCase()
      : 'CP';

    const userCardHtml = user
      ? `
        <div class="mentori-user-card">
          <a class="mentori-user-avatar" href="${resolve('pages/user/profile.html')}" aria-label="Open My Profile">${initials}</a>
          <a class="mentori-user-info" href="${resolve('pages/user/profile.html')}">
            <span class="mentori-user-name">${escapeHtml(user.fullName)}</span>
            <span class="mentori-user-meta">${stats.completedCount}/${stats.totalChapters} Chapters · ${stats.overallPercent}%</span>
          </a>
          <button type="button" class="mentori-logout-icon" data-action="logout" aria-label="Logout" title="Logout">
            ${icons.logout}
          </button>
        </div>
      `
      : `
        <div class="mentori-user-card">
          <span class="mentori-user-avatar" aria-hidden="true">CP</span>
          <div class="mentori-user-info">
            <span class="mentori-user-name">Guest Learner</span>
            <span class="mentori-user-meta">Sign in to save progress</span>
          </div>
          <a class="btn btn-sm" href="${resolve('pages/auth/login.html')}" style="min-height:32px; padding:0.25rem 0.65rem; font-size:0.75rem;">Login</a>
        </div>
      `;

    const sidebarInnerHtml = `
      <div>
        <div class="mentori-brand-row">
          <a class="brand-logo" href="${resolve('index.html')}" aria-label="CODEPATH Home">
            <span class="brand-mark" aria-hidden="true">&lt;/&gt;</span>
            <span>CODEPATH</span>
          </a>
        </div>
        <nav class="mentori-nav-groups" aria-label="Workspace navigation">
          ${navGroupsHtml}
        </nav>
      </div>
      ${userCardHtml}
    `;

    // Mentori Sidebar Shell
    const sidebarHost = document.getElementById('mentori-sidebar');
    if (sidebarHost) {
      sidebarHost.className = 'mentori-sidebar';
      sidebarHost.innerHTML = sidebarInnerHtml;
    }

    // Isi Mobile Top Bar
    const mobileBarHost = document.getElementById('mentori-mobile-bar');
    if (mobileBarHost) {
      mobileBarHost.className = 'mentori-mobile-bar';
      mobileBarHost.innerHTML = `
        <a class="brand-logo" href="${resolve('index.html')}" aria-label="CODEPATH Home">
          <span class="brand-mark" aria-hidden="true">&lt;/&gt;</span>
          <span>CODEPATH</span>
        </a>
        <button type="button" class="mentori-menu-btn" id="mentori-drawer-open" aria-label="Open workspace menu" aria-expanded="false" aria-controls="mentori-mobile-drawer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          <span>Menu</span>
        </button>
      `;
    }

    // Mobile Drawer
    let drawer = document.getElementById('mentori-mobile-drawer');
    if (!drawer) {
      drawer = document.createElement('dialog');
      drawer.id = 'mentori-mobile-drawer';
      drawer.className = 'mentori-drawer';
      drawer.setAttribute('aria-label', 'Workspace menu');
      document.body.appendChild(drawer);
    }

    drawer.innerHTML = `
      <div class="mentori-drawer-inner">
        <div>
          <div class="mentori-brand-row">
            <a class="brand-logo" href="${resolve('index.html')}">
              <span class="brand-mark" aria-hidden="true">&lt;/&gt;</span>
              <span>CODEPATH</span>
            </a>
            <button type="button" class="btn btn-sm btn-white" id="mentori-drawer-close" aria-label="Close menu" style="min-height:34px; padding:0.2rem 0.65rem;">✕</button>
          </div>
          <nav class="mentori-nav-groups" aria-label="Mobile workspace navigation">
            ${navGroupsHtml}
          </nav>
        </div>
        ${userCardHtml}
      </div>
    `;

    const openBtn = document.getElementById('mentori-drawer-open');
    const closeBtn = document.getElementById('mentori-drawer-close');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        if (typeof drawer.showModal === 'function') {
          drawer.showModal();
        } else {
          drawer.setAttribute('open', '');
        }
        openBtn.setAttribute('aria-expanded', 'true');
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', () => drawer.close());
    }
    drawer.onclick = (e) => {
      if (e.target === drawer) drawer.close();
    };
    drawer.onclose = () => {
      if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    };

    // Footer
    const footerHost = document.getElementById('mentori-footer');
    if (footerHost) {
      footerHost.className = 'mentori-workspace-footer';
      footerHost.innerHTML = `
        <span>© 2026 CODEPATH · IM22103 Multimedia Web Programming Group Project.</span>
        <span>Tip: Type <kbd style="background:#FFFFFF; border:1px solid rgba(17,24,39,0.16); padding:0.08rem 0.4rem; border-radius:6px;">codepath</kbd> anywhere for a pastel surprise!</span>
      `;
    }

    // Mentori Sidebar Shell
    document.querySelectorAll('[data-dismiss-banner]').forEach((btn) => {
      const key = btn.getAttribute('data-dismiss-banner');
      const banner = btn.closest('.mentori-banner');
      if (banner && key && sessionStorage.getItem('cp_banner_' + key) === '1') {
        banner.hidden = true;
      }
      btn.addEventListener('click', () => {
        if (banner) banner.hidden = true;
        if (key) sessionStorage.setItem('cp_banner_' + key, '1');
      });
    });

    // Pengendali Logout
    document.querySelectorAll('[data-action="logout"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        auth.logout();
        window.location.href = resolve('index.html?logged_out=1');
      });
    });

    return true;
  }

  function buildFooter() {
    const footerHost = document.getElementById('site-footer');
    if (!footerHost) return;

    footerHost.className = 'site-footer';
    footerHost.innerHTML = `
      <div class="container">
        <div class="footer-glass-shell">
          <div class="footer-grid">
            <div>
              <a class="brand-logo" href="${resolve('index.html')}" style="margin-bottom:0.75rem;">
                <span class="brand-mark" aria-hidden="true">&lt;/&gt;</span>
                <span>CODEPATH</span>
              </a>
              <p style="color:var(--color-ink-muted); font-size:0.92rem; max-width:34ch; margin:0.5rem 0 0.95rem;">
                An interactive multimedia educational microsite teaching modern HTML5, CSS3, and JavaScript step by step.
              </p>
              <div style="display:flex; align-items:center; gap:0.5rem;">
                <img src="${resolve('assets/images/logos/html5-logo.svg')}" alt="HTML5" width="32" height="32" />
                <img src="${resolve('assets/images/logos/css3-logo.svg')}" alt="CSS3" width="32" height="32" />
                <img src="${resolve('assets/images/logos/javascript-logo.svg')}" alt="JavaScript" width="32" height="32" />
                <img src="${resolve('assets/images/logos/w3c-a11y-logo.svg')}" alt="Accessible Web" width="32" height="32" />
              </div>
            </div>
            <div>
              <h2 class="footer-title">Tutorials</h2>
              <ul class="footer-links" role="list">
                <li><a href="${resolve('pages/learning/html/html-tutorial.html')}">01 · HTML Basics</a></li>
                <li><a href="${resolve('pages/learning/css/css-tutorial.html')}">02 · CSS Styling</a></li>
                <li><a href="${resolve('pages/learning/javascript/js-tutorial.html')}">03 · JavaScript Fundamentals</a></li>
                <li><a href="${resolve('pages/learning/project/build-website-tutorial.html')}">04 · Build a Simple Website</a></li>
              </ul>
            </div>
            <div>
              <h2 class="footer-title">Interactive Labs</h2>
              <ul class="footer-links" role="list">
                <li><a href="${resolve('pages/playground/html-playground.html')}">Live Code Playground</a></li>
                <li><a href="${resolve('pages/quiz/html-quiz.html')}">Knowledge Quizzes</a></li>
                <li><a href="${resolve('pages/games/game-zone.html')}">Coding Game Zone</a></li>
                <li><a href="${resolve('pages/user/progress.html')}">My Progress &amp; Badges</a></li>
              </ul>
            </div>
            <div>
              <h2 class="footer-title">Quick Start</h2>
              <ul class="footer-links" role="list">
                <li><a href="${resolve('pages/learning/modules.html')}">All Learning Modules</a></li>
                <li><a href="${resolve('pages/auth/login.html')}">Student Login (Lamp UI)</a></li>
                <li><a href="${resolve('pages/dashboard/dashboard.html')}">Student Dashboard</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026 CODEPATH · IM22103 Multimedia Web Programming Group Project.</span>
            <span>Easter Egg: Type <kbd style="background:rgba(255,255,255,0.85); border:1px solid rgba(17,24,39,0.18); padding:0.1rem 0.45rem; border-radius:6px;">codepath</kbd> anywhere on a page!</span>
          </div>
        </div>
      </div>
    `;
  }

  function injectAmbientOrbs() {
    if (
      document.body.classList.contains('lamp-body') ||
      document.body.classList.contains('auth-sky-body')
    ) return;
    if (document.querySelector('.ambient-glass-scene')) return;
    const scene = document.createElement('div');
    scene.className = 'ambient-glass-scene';
    scene.setAttribute('aria-hidden', 'true');
    scene.innerHTML = `
      <span class="liquid-orb liquid-orb-1"></span>
      <span class="liquid-orb liquid-orb-2"></span>
      <span class="liquid-orb liquid-orb-3"></span>
    `;
    document.body.prepend(scene);
  }

  // Notifikasi Toast Aksesibel
  function toast(message, variant) {
    let stack = document.getElementById('toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'toast-stack';
      stack.className = 'toast-stack';
      stack.setAttribute('role', 'status');
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }

    const item = document.createElement('div');
    item.className = 'toast' + (variant ? ' is-' + variant : '');
    item.textContent = message;
    stack.appendChild(item);

    setTimeout(() => {
      item.style.opacity = '0';
      item.style.transition = 'opacity 220ms ease';
      setTimeout(() => item.remove(), 240);
    }, 3200);
  }

  function confetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.className = 'confetti-canvas';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const colors = ['#B7EDF7', '#FED8EC', '#FFF1C2', '#CAFFBF', '#FFD6A5', '#111827'];
    const pieces = Array.from({ length: 75 }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 13,
      vy: -Math.random() * 12 - 4,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
        ctx.strokeStyle = '#111827';
        ctx.lineWidth = 1;
        ctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
        ctx.restore();
      });
      if (frame < 115) {
        requestAnimationFrame(tick);
      } else {
        canvas.remove();
      }
    }
    requestAnimationFrame(tick);
  }

  function wireCopyButtons(root) {
    (root || document).querySelectorAll('[data-copy-code]').forEach((btn) => {
      if (btn.dataset.wired) return;
      btn.dataset.wired = '1';
      btn.addEventListener('click', async () => {
        const targetId = btn.getAttribute('data-copy-code');
        const codeEl = targetId
          ? document.getElementById(targetId)
          : btn.closest('.code-window')?.querySelector('code, pre');
        if (!codeEl) return;

        const original = btn.textContent;
        try {
          await navigator.clipboard.writeText(codeEl.textContent);
        } catch (_) {
          const ta = document.createElement('textarea');
          ta.value = codeEl.textContent;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        btn.textContent = 'Copied ✓';
        toast('Code snippet copied to clipboard!', 'success');
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      });
    });
  }

  function wireSecretKeyword() {
    let buffer = '';
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-8);
      if (buffer === 'codepath') {
        document.body.classList.toggle('rainbow-mode');
        confetti();
        toast('Easter Egg unlocked: Pastel Rainbow Header Mode!', 'brand');
        buffer = '';
      }
    });
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Code Blocks & Progress Bars
  function hexToRgb(hex) {
    const clean = String(hex || '').replace('#', '');
    if (clean.length !== 6) return { r: 44, g: 110, b: 133 };
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function lightenHex(hex, amount) {
    const { r, g, b } = hexToRgb(hex);
    const mix = (c) => Math.min(255, Math.round(c + (255 - c) * amount));
    return '#' + [mix(r), mix(g), mix(b)].map((v) => v.toString(16).padStart(2, '0')).join('');
  }

  function readAllThemePrefs() {
    return readJSON(STORAGE_DASH_PREFS, {});
  }

  function resolveThemeUserId(explicitUserId) {
    if (explicitUserId) return explicitUserId;
    const current = auth.getCurrentUser();
    if (current && current.id) return current.id;
    return 'usr_demo_student';
  }

  function loadThemePrefs(userId) {
    const all = readAllThemePrefs();
    const uid = resolveThemeUserId(userId);
    const saved = all[uid] || all.__last__ || {};
    return Object.assign({}, DEFAULT_THEME_PREFS, saved);
  }

  function saveThemePrefs(userId, prefs) {
    try {
      const all = readAllThemePrefs();
      const uid = resolveThemeUserId(userId);
      all[uid] = prefs;
      all.__last__ = prefs;
      localStorage.setItem(STORAGE_DASH_PREFS, JSON.stringify(all));
      return true;
    } catch (e) {
      toast('Storage full — try a smaller background image.', 'error');
      return false;
    }
  }

  function resolveThemeLuminance(prefs) {
    if (prefs.bgPreset === 'custom' && typeof prefs.customBgLum === 'number') {
      return prefs.customBgLum;
    }
    if (prefs.bgPreset !== 'none' && THEME_BG_PRESETS[prefs.bgPreset]) {
      return THEME_BG_PRESETS[prefs.bgPreset].lum;
    }
    return prefs.theme === 'midnight-cyber' ? 0.14 : 0.86;
  }

  function ensureGlobalBgStage() {
    let stage = document.querySelector('.dash-bg-stage');
    if (!stage) {
      stage = document.createElement('div');
      stage.className = 'dash-bg-stage';
      stage.setAttribute('aria-hidden', 'true');
      stage.innerHTML = `
        <div class="dash-bg-photo" id="dash-bg-photo"></div>
        <div class="dash-bg-veil"></div>
        <div class="dash-bg-orbs">
          <span class="dash-orb dash-orb-1"></span>
          <span class="dash-orb dash-orb-2"></span>
          <span class="dash-orb dash-orb-3"></span>
        </div>
      `;
      document.body.prepend(stage);
    }
    return stage;
  }

  function isCustomizedPrefs(prefs) {
    if (!prefs) return false;
    return (
      (prefs.theme && prefs.theme !== 'codepath-pastel') ||
      (prefs.bgPreset && prefs.bgPreset !== 'none') ||
      (prefs.toneMode && prefs.toneMode !== 'auto') ||
      Boolean(prefs.customAccent)
    );
  }

  function applyGlobalTheme(prefs) {
    const activePrefs = Object.assign({}, DEFAULT_THEME_PREFS, prefs || loadThemePrefs());
    const body = document.body;
    const isDash = body.classList.contains('dash-bento-page');
    const customized = isCustomizedPrefs(activePrefs);

    body.setAttribute('data-dash-theme', activePrefs.theme || 'codepath-pastel');

    // Dark Glass Auto-Blend
    const lum = resolveThemeLuminance(activePrefs);
    let effectiveTone = 'light';
    let chipText = 'Auto: Light bg → Dark text';

    if (activePrefs.toneMode === 'dark') {
      effectiveTone = 'dark';
      chipText = 'Manual: Dark Glass';
    } else if (activePrefs.toneMode === 'light') {
      effectiveTone = 'light';
      chipText = 'Manual: Light Glass';
    } else {
      effectiveTone = lum < 0.48 ? 'dark' : 'light';
      chipText = effectiveTone === 'dark'
        ? 'Auto: Dark photo → Light text'
        : 'Auto: Light bg → Dark text';
    }
    body.setAttribute('data-dash-tone', effectiveTone);
    body.setAttribute('data-site-themed', (isDash || customized) ? 'true' : 'false');

    const chip = document.getElementById('autoblend-status-chip');
    if (chip) chip.textContent = chipText;

    // Kawalan Transparent Glass & Blur
    const cardAlpha = (Number(activePrefs.glassOpacity) || 76) / 100;
    const shellAlpha = Math.max(0.32, Math.min(0.84, cardAlpha - 0.18));
    body.style.setProperty('--dash-glass-alpha', cardAlpha.toFixed(2));
    body.style.setProperty('--dash-shell-alpha', shellAlpha.toFixed(2));
    body.style.setProperty('--dash-blur', (Number(activePrefs.blurPx) || 18) + 'px');
    body.style.setProperty('--dash-photo-opacity', ((Number(activePrefs.bgVisibility) || 65) / 100).toFixed(2));

    // Warna Accent Tersuai
    if (activePrefs.customAccent) {
      const { r, g, b } = hexToRgb(activePrefs.customAccent);
      body.style.setProperty('--dash-accent', activePrefs.customAccent);
      body.style.setProperty('--dash-accent-2', lightenHex(activePrefs.customAccent, 0.25));
      body.style.setProperty('--dash-accent-soft', `rgba(${r}, ${g}, ${b}, 0.20)`);
    } else {
      body.style.removeProperty('--dash-accent');
      body.style.removeProperty('--dash-accent-2');
      body.style.removeProperty('--dash-accent-soft');
    }

    // Dashboard
    if (isDash || customized) {
      ensureGlobalBgStage();
      const photoEl = document.getElementById('dash-bg-photo');
      if (photoEl) {
        let bgUrl = '';
        if (activePrefs.bgPreset === 'custom' && activePrefs.customBgData) {
          bgUrl = activePrefs.customBgData;
        } else if (activePrefs.bgPreset !== 'none' && THEME_BG_PRESETS[activePrefs.bgPreset]) {
          bgUrl = resolve(THEME_BG_PRESETS[activePrefs.bgPreset].path);
        }

        if (bgUrl) {
          photoEl.style.backgroundImage = `url("${bgUrl}")`;
          photoEl.classList.add('has-photo');
        } else {
          photoEl.style.backgroundImage = '';
          photoEl.classList.remove('has-photo');
        }
      }
    } else {
      const photoEl = document.getElementById('dash-bg-photo');
      if (photoEl) {
        photoEl.style.backgroundImage = '';
        photoEl.classList.remove('has-photo');
      }
    }

    return { prefs: activePrefs, effectiveTone, chipText };
  }

  document.addEventListener('DOMContentLoaded', () => {
    ensureDemoAccount();
    injectAmbientOrbs();
    const isMentori = buildMentoriShell();
    if (!isMentori) {
      buildHeaderAndDrawer();
      buildFooter();
    }
    applyGlobalTheme();
    wireCopyButtons(document);
    wireSecretKeyword();

    window.addEventListener('storage', (ev) => {
      if (ev.key === STORAGE_DASH_PREFS) {
        applyGlobalTheme();
      }
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get('logged_out') === '1') {
      toast('You have signed out safely.', 'brand');
    }
  });

  window.CODEPATH = {
    MODULES,
    resolve,
    escapeHtml,
    auth,
    progress,
    theme: {
      STORAGE_KEY: STORAGE_DASH_PREFS,
      BG_PRESETS: THEME_BG_PRESETS,
      DEFAULT_PREFS: DEFAULT_THEME_PREFS,
      loadPrefs: loadThemePrefs,
      savePrefs: saveThemePrefs,
      resolveLuminance: resolveThemeLuminance,
      apply: applyGlobalTheme
    },
    toast,
    confetti,
    wireCopyButtons,
    refreshNav: () => {
      if (!buildMentoriShell()) buildHeaderAndDrawer();
      applyGlobalTheme();
    }
  };
})();

