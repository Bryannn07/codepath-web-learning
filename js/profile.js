// Base Reset & Accessibility

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    let user = CODEPATH.auth.requireAuth();
    if (!user) return;

    const avatarImg = document.getElementById('profile-avatar-img');
    const dispName = document.getElementById('profile-display-name');
    const dispUser = document.getElementById('profile-display-username');
    const dispEmail = document.getElementById('profile-display-email');
    const dispBio = document.getElementById('profile-display-bio');
    const dispJoined = document.getElementById('profile-joined');

    const inName = document.getElementById('edit-fullname');
    const inUser = document.getElementById('edit-username');
    const inEmail = document.getElementById('edit-email');
    const inBio = document.getElementById('edit-bio');

    const avatarBtns = document.querySelectorAll('[data-avatar-file]');

    function renderIdentity() {
      user = CODEPATH.auth.getCurrentUser();
      const stats = CODEPATH.progress.getStats();

      if (avatarImg) {
        avatarImg.src = CODEPATH.resolve('assets/images/profile/' + (user.avatar || 'avatar-1.svg'));
      }
      if (dispName) dispName.textContent = user.fullName;
      if (dispUser) dispUser.textContent = '@' + user.username;
      if (dispEmail) dispEmail.textContent = user.email;
      if (dispBio) dispBio.textContent = user.bio || 'Web development learner on CODEPATH.';
      if (dispJoined) dispJoined.textContent = 'Member since ' + (user.joinedAt || '2026');

      if (inName) inName.value = user.fullName;
      if (inUser) inUser.value = user.username;
      if (inEmail) inEmail.value = user.email;
      if (inBio) inBio.value = user.bio || '';

      const sProg = document.getElementById('prof-stat-pct');
      const sChap = document.getElementById('prof-stat-chap');
      const sQuiz = document.getElementById('prof-stat-quiz');
      if (sProg) sProg.textContent = stats.overallPercent + '%';
      if (sChap) sChap.textContent = `${stats.completedCount}/${stats.totalChapters}`;
      if (sQuiz) sQuiz.textContent = String(stats.totalQuizzes);

      avatarBtns.forEach((btn) => {
        const file = btn.getAttribute('data-avatar-file');
        btn.setAttribute('aria-pressed', String(file === (user.avatar || 'avatar-1.svg')));
      });
    }

    // User Profile
    avatarBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const file = btn.getAttribute('data-avatar-file');
        CODEPATH.auth.updateProfile({ avatar: file });
        renderIdentity();
        CODEPATH.toast('Profile avatar updated!', 'success');
      });
    });

    // Forms & Inputs
    const editForm = document.getElementById('profile-edit-form');
    if (editForm) {
      editForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const res = CODEPATH.auth.updateProfile({
          fullName: inName.value,
          username: inUser.value,
          email: inEmail.value,
          bio: inBio.value
        });
        if (!res.ok) {
          CODEPATH.toast(res.message, 'error');
          return;
        }
        renderIdentity();
        CODEPATH.refreshNav();
        CODEPATH.toast('Profile information saved!', 'success');
      });
    }

    const pwForm = document.getElementById('password-change-form');
    if (pwForm) {
      pwForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const cur = document.getElementById('pw-current').value;
        const nxt = document.getElementById('pw-new').value;
        const res = CODEPATH.auth.changePassword(cur, nxt);
        if (!res.ok) {
          CODEPATH.toast(res.message, 'error');
          return;
        }
        pwForm.reset();
        CODEPATH.toast(res.message, 'success');
      });
    }

    // Base Reset & Accessibility
    const resetBtn = document.getElementById('reset-progress-btn');
    let armReset = false;
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (!armReset) {
          armReset = true;
          resetBtn.textContent = '⚠ Click again within 4s to confirm reset';
          setTimeout(() => {
            armReset = false;
            resetBtn.textContent = 'Reset Learning Progress';
          }, 4000);
          return;
        }
        CODEPATH.progress.resetCurrent();
        armReset = false;
        resetBtn.textContent = 'Reset Learning Progress';
        renderIdentity();
        CODEPATH.toast('Your progress for this account has been reset to 0%.', 'brand');
      });
    }

    renderIdentity();
  });
})();

