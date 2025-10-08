// Theme persistence
(function initThemeFromStorage() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('theme-dark');
    } else if (saved === 'light') {
      document.documentElement.classList.remove('theme-dark');
    }
  } catch (_) {
    // ignore storage errors
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('primary-navigation');
  const themeToggle = document.getElementById('theme-toggle');
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  // Mobile nav toggle
  function setMenu(open) {
    navLinks.dataset.state = open ? 'opened' : 'closed';
    navToggle.setAttribute('aria-expanded', String(open));
  }
  navToggle?.addEventListener('click', () => {
    const isOpen = navLinks.dataset.state === 'opened';
    setMenu(!isOpen);
  });
  navLinks?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setMenu(false));
  });

  // Theme toggle
  themeToggle?.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('theme-dark');
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (_) {}
  });

  // Contact form validation
  function setError(id, message) {
    const el = document.getElementById('error-' + id);
    if (el) el.textContent = message || '';
  }
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('form-status');
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    let ok = true;
    if (!name.value || name.value.trim().length < 2) { setError('name', '이름을 2자 이상 입력해주세요.'); ok = false; } else { setError('name'); }
    if (!validateEmail(email.value)) { setError('email', '올바른 이메일 주소를 입력해주세요.'); ok = false; } else { setError('email'); }
    if (!message.value || message.value.trim().length < 10) { setError('message', '메시지를 10자 이상 입력해주세요.'); ok = false; } else { setError('message'); }

    if (!ok) return;

    submitBtn.disabled = true;
    status.textContent = '전송 중...';

    // Demo-only: simulate sending
    await new Promise((r) => setTimeout(r, 900));
    status.textContent = '메시지가 전송되었습니다. (데모)';
    contactForm.reset();
    submitBtn.disabled = false;
  });
});


