const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

function setMenuOpen(isOpen) {
  navLinks.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
}

navToggle.addEventListener('click', () => {
  setMenuOpen(!navLinks.classList.contains('open'));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navLinks.classList.contains('open')) {
    setMenuOpen(false);
    navToggle.focus();
  }
});

// Close Mobile Nav on Link Click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    setMenuOpen(false);
  });
});

document.addEventListener('click', event => {
  if (!event.target.closest('header') && navLinks.classList.contains('open')) setMenuOpen(false);
});
window.matchMedia('(max-width: 768px)').addEventListener('change', () => setMenuOpen(false));
document.getElementById('year').textContent = new Date().getFullYear();

// Keep the section indicator in sync with reading position, including deep links.
const sectionLinks = [...navLinks.querySelectorAll('a[href^="#"]')];
if (sectionLinks.length) {
  const sections = sectionLinks.map(link => document.querySelector(link.hash));
  let current;
  function updateSection() {
    // On tall screens the last heading can never reach the sticky header.
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
    const next = atEnd ? sectionLinks.at(-1) : sectionLinks.findLast((link, i) =>
      sections[i].getBoundingClientRect().top <= 100
    );
    if (current === next) return;
    current?.removeAttribute('aria-current');
    next?.setAttribute('aria-current', 'location');
    current = next;
  }
  window.addEventListener('scroll', updateSection, { passive: true });
  window.addEventListener('resize', updateSection);
  window.addEventListener('pageshow', updateSection);
  updateSection();
}

document.querySelector('header').addEventListener('focusout', event => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
});
