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
