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
        copyHint.textContent = 'Copy unavailable';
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

// Market Cap display
const MARKET_CAP_THRESHOLD_USD = 20000000;

function formatMarketCapUSD(totalMarketCapUsd) {
  if (typeof totalMarketCapUsd !== 'number' || !isFinite(totalMarketCapUsd) || totalMarketCapUsd < 0) return '—';
  if (totalMarketCapUsd <= MARKET_CAP_THRESHOLD_USD) return '≤ $20,000,000';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(totalMarketCapUsd);
}

// You (or another script) can call: setMarketCapUSD(12345678)
function setMarketCapUSD(totalMarketCapUsd) {
  const el = document.getElementById('marketCapValue');
  if (!el) return;
  el.textContent = formatMarketCapUSD(totalMarketCapUsd);
}

// Use a verified value when one is supplied. Otherwise retain the owner-provided threshold label.
if (typeof window.totalMarketCapUsd === 'number') {
  setMarketCapUSD(window.totalMarketCapUsd);
}
