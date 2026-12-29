// Badges

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const user = CODEPATH.auth.requireAuth();
    if (!user) return;

    const stats = CODEPATH.progress.getStats();
    const badges = CODEPATH.progress.getAchievements();

    // Progress Tracking
    const circle = document.getElementById('radial-progress-circle');
    const pctText = document.getElementById('radial-progress-text');
    const subText = document.getElementById('radial-progress-sub');
    const circumference = 2 * Math.PI * 66; // r = 66 -> ~414.69

    if (circle) {
      circle.style.strokeDasharray = `${circumference}`;
      const offset = circumference - (stats.overallPercent / 100) * circumference;
      circle.style.strokeDashoffset = `${offset}`;
    }
    if (pctText) pctText.textContent = stats.overallPercent + '%';
    if (subText) {
      subText.textContent = `${stats.completedCount} of ${stats.totalChapters} chapters completed · ${stats.playgroundRuns} playground runs`;
    }

    // Pecahan Mengikut Modul
    const modListHost = document.getElementById('module-breakdown-list');
    if (modListHost) {
      modListHost.innerHTML = Object.keys(CODEPATH.MODULES)
        .map((k) => {
          const mod = CODEPATH.MODULES[k];
          const m = stats.byModule[k];
          return `
            <div>
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.35rem; font-size:0.92rem;">
                <strong>${CODEPATH.escapeHtml(mod.number + ' · ' + mod.title)}</strong>
                <span style="font-family:var(--font-mono); font-weight:700;">${m.done}/${m.total} (${m.percent}%)</span>
              </div>
              <div class="progress-track" aria-label="${CODEPATH.escapeHtml(mod.title)} ${m.percent}%">
                <div class="progress-fill" style="width:${m.percent}%; background:${mod.badgeColor};"></div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    // Badges
    const badgeHost = document.getElementById('achievements-grid');
    const unlockedCountEl = document.getElementById('unlocked-badge-count');
    const badgeFilterBtns = document.querySelectorAll('[data-badge-filter]');
    const unlockedTotal = badges.filter((b) => b.unlocked).length;
    if (unlockedCountEl) unlockedCountEl.textContent = `${unlockedTotal} / ${badges.length} Unlocked`;

    function renderBadges(filterMode) {
      if (!badgeHost) return;
      const visible = badges.filter((b) => {
        if (filterMode === 'unlocked') return b.unlocked;
        if (filterMode === 'locked') return !b.unlocked;
        return true;
      });

      if (!visible.length) {
        badgeHost.innerHTML = `
          <div class="glass-card" style="grid-column: 1 / -1; text-align:center; padding:1.5rem;">
            <p style="margin:0; color:var(--color-ink-muted);">
              ${filterMode === 'unlocked' ? 'No badges unlocked yet — complete a chapter or run the Playground!' : 'Amazing! You have unlocked every single badge!'}
            </p>
          </div>
        `;
        return;
      }

      badgeHost.innerHTML = visible
        .map(
          (b) => `
          <article class="glass-card glass-hover badge-card ${b.unlocked ? 'is-unlocked' : 'is-locked'}">
            <div style="display:flex; align-items:center; justify-content:space-between;">
              <span class="badge ${b.unlocked ? 'badge-success' : 'badge-white'}">
                ${b.unlocked ? '✓ Unlocked' : 'Locked'}
              </span>
              <span style="font-size:1.35rem;" aria-hidden="true">${b.unlocked ? '🏆' : '🔒'}</span>
            </div>
            <h3 style="font-size:1.08rem; margin:0.25rem 0 0;">${CODEPATH.escapeHtml(b.title)}</h3>
            <p style="margin:0; font-size:0.86rem; color:var(--color-ink-muted);">${CODEPATH.escapeHtml(b.desc)}</p>
          </article>
        `
        )
        .join('');
    }

    badgeFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        badgeFilterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderBadges(btn.getAttribute('data-badge-filter'));
      });
    });

    renderBadges('all');

    // Quiz Engine
    const quizTableBody = document.getElementById('quiz-history-tbody');
    if (quizTableBody) {
      if (!stats.quizAttempts.length) {
        quizTableBody.innerHTML = `
          <tr>
            <td colspan="4" style="text-align:center; padding:1.5rem; color:var(--color-ink-muted);">
              No quiz attempts recorded yet. <a href="../quiz/html-quiz.html" style="font-weight:700;">Take the HTML Quiz →</a>
            </td>
          </tr>
        `;
      } else {
        quizTableBody.innerHTML = stats.quizAttempts
          .map((a, idx) => {
            const modTitle = CODEPATH.MODULES[a.module]?.title || a.module.toUpperCase();
            const dateStr = new Date(a.date).toLocaleDateString('en-MY', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            });
            return `
              <tr>
                <td>#${stats.quizAttempts.length - idx}</td>
                <td><strong>${CODEPATH.escapeHtml(modTitle)}</strong></td>
                <td>${a.correct} / ${a.total}</td>
                <td><span class="badge ${a.score >= 60 ? 'badge-success' : 'badge-error'}">${a.score}%</span></td>
                <td>${CODEPATH.escapeHtml(dateStr)}</td>
              </tr>
            `;
          })
          .join('');
      }
    }
  });
})();

