'use strict';

// Copy Address
const copyAddressButton = document.getElementById('copyAddress');
const copyStatus = document.getElementById('copyStatus');
const copyHint = document.getElementById('copyHint');

async function copyAddr() {
  const addr = copyAddressButton.querySelector('.address-value').textContent;
  try {
    await navigator.clipboard.writeText(addr);
    copyStatus.textContent = 'Contract address copied.';
    copyHint.textContent = 'Copied';
  } catch (error) {
    copyStatus.textContent = 'Copy failed. Select and copy the address manually.';
    const range = document.createRange();
    range.selectNodeContents(copyAddressButton.querySelector('.address-value'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyHint.textContent = 'Address selected — copy manually';
  }

  window.setTimeout(() => {
    copyHint.textContent = 'Copy address';
  }, 1800);
}

copyAddressButton.addEventListener('click', copyAddr);

// FAQ Logic
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const answer = document.getElementById(button.getAttribute('aria-controls'));
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isOpen));
    answer.hidden = isOpen;
    item.classList.toggle('active', !isOpen);
    button.querySelector('span').textContent = isOpen ? '+' : '-';
  });
});
