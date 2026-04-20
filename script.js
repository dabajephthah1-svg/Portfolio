/* =============================================
   DABA JEPHTHAN AKAM — PORTFOLIO SCRIPTS
   script.js
   ============================================= */

/* ── 1. Dark / Light Theme Toggle ── */
const html = document.documentElement;
const themeBtn = document.getElementById('themeBtn');

// Load saved theme from localStorage on page load
const savedTheme = localStorage.getItem('djapf-theme');
if (savedTheme) html.setAttribute('data-theme', savedTheme);

themeBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('djapf-theme', next);
});

/* ── 2. Hamburger / Mobile Menu ── */
const ham = document.getElementById('hamburger');
const mob = document.getElementById('mobileMenu');

ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mob.classList.toggle('open');
});

// Close menu when a link is clicked
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    ham.classList.remove('open');
    mob.classList.remove('open');
  });
});

/* ── 3. Scroll Reveal Animation ── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.11 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── 4. Skill Bar Animation ── */
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target.querySelector('.skill-bar');
      const level = entry.target.dataset.level || 50;
      if (bar) bar.style.width = level + '%';
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.28 });

document.querySelectorAll('.skill-card').forEach(card => barObserver.observe(card));

/* ── 5. Contact Form Submit ── */
function handleSubmit(e) {
  e.preventDefault();
  const msg = document.getElementById('fMsg');
  msg.style.display = 'block';
  e.target.reset();
  setTimeout(() => { msg.style.display = 'none'; }, 4000);
}

/* ── 6. Active Nav Link on Scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 90) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current
      ? 'var(--text)'
      : '';
  });
}, { passive: true });