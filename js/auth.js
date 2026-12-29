// Forms & Inputs

(function () {
  'use strict';

  const ICON_EYE_OPEN =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />' +
    '<circle cx="12" cy="12" r="3" />' +
    '</svg>';

  const ICON_EYE_OFF =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />' +
    '<path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />' +
    '<line x1="1" y1="1" x2="23" y2="23" />' +
    '</svg>';

  document.addEventListener('DOMContentLoaded', () => {
    initPasswordToggles();
    initForgotPassword();
    initFillDemoButton();
    initLoginForm();
    initSignupForm();
    initDemoButtons();
    checkQueryNotices();
  });

  // SUIS IKON MATA SHOW / HIDE KATA LALUAN
  function initPasswordToggles() {
    document.querySelectorAll('[data-toggle-pw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const inputId = btn.getAttribute('data-toggle-pw');
        const input = document.getElementById(inputId);
        if (!input) return;

        const willShow = input.type === 'password';
        input.type = willShow ? 'text' : 'password';
        btn.innerHTML = willShow ? ICON_EYE_OPEN : ICON_EYE_OFF;
        btn.setAttribute('aria-pressed', String(willShow));
        btn.setAttribute('aria-label', willShow ? 'Hide password' : 'Show password');
      });
    });
  }

  function initForgotPassword() {
    const forgotBtn = document.getElementById('forgot-pw-btn');
    if (!forgotBtn) return;

    forgotBtn.addEventListener('click', () => {
      const alertBox = document.getElementById('auth-alert');
      showAlert(
        alertBox,
        'CODEPATH saves accounts locally in your browser. Use demo@codepath.edu / password123, or click Demo below for 1-click access.',
        'info'
      );
    });
  }

  // Buttons & Interactions
  function initFillDemoButton() {
    const fillBtn = document.getElementById('fill-demo-btn');
    if (!fillBtn) return;

    fillBtn.addEventListener('click', () => {
      const emailInput = document.getElementById('login-email');
      const pwInput = document.getElementById('login-password');
      const alertBox = document.getElementById('auth-alert');

      if (emailInput) emailInput.value = 'demo@codepath.edu';
      if (pwInput) pwInput.value = 'password123';
      showAlert(
        alertBox,
        'Demo credentials filled! Press "Get Started" to sign in as Bryan Jailis.',
        'info'
      );
      if (emailInput) emailInput.focus();
    });
  }

  // Forms & Inputs
  function initLoginForm() {
    const form = document.getElementById('login-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;
      const alertBox = document.getElementById('auth-alert');

      const res = CODEPATH.auth.login(email, password);
      if (!res.ok) {
        showAlert(alertBox, res.message, 'error');
        return;
      }

      showAlert(alertBox, 'Welcome back! Redirecting to your Dashboard...', 'success');
      setTimeout(() => {
        window.location.href = CODEPATH.resolve('pages/dashboard/dashboard.html');
      }, 420);
    });
  }

  function initSignupForm() {
    const form = document.getElementById('signup-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = document.getElementById('signup-name').value;
      const email = document.getElementById('signup-email').value;
      const password = document.getElementById('signup-password').value;
      const confirmPw = document.getElementById('signup-confirm').value;
      const alertBox = document.getElementById('auth-alert');

      if (password !== confirmPw) {
        showAlert(alertBox, 'Passwords do not match. Please double-check both fields.', 'error');
        return;
      }

      const res = CODEPATH.auth.register({ fullName, email, password });
      if (!res.ok) {
        showAlert(alertBox, res.message, 'error');
        return;
      }

      showAlert(alertBox, 'Account created! Opening your Student Dashboard...', 'success');
      setTimeout(() => {
        window.location.href = CODEPATH.resolve('pages/dashboard/dashboard.html');
      }, 480);
    });
  }

  // Buttons & Interactions
  function initDemoButtons() {
    document.querySelectorAll('[data-demo-login]').forEach((btn) => {
      btn.addEventListener('click', () => {
        CODEPATH.auth.loginDemo();
        const alertBox = document.getElementById('auth-alert');
        showAlert(alertBox, 'Signed in as Bryan Jailis (Demo Student)! Opening Dashboard...', 'success');
        setTimeout(() => {
          window.location.href = CODEPATH.resolve('pages/dashboard/dashboard.html');
        }, 380);
      });
    });
  }

  // Authentication
  function checkQueryNotices() {
    const params = new URLSearchParams(window.location.search);
    const alertBox = document.getElementById('auth-alert');

    if (params.get('auth') === 'required') {
      showAlert(
        alertBox,
        'Please sign in (or click Demo) to access your personal Dashboard & Progress.',
        'info'
      );
    }
  }

  function showAlert(el, msg, type) {
    if (!el) return;
    el.className = 'auth-alert is-' + type;
    el.textContent = msg;
    el.hidden = false;
  }
})();

