(() => {
  const marketEnd = Date.parse('2026-12-06T18:00:00+08:00');

  function updateMarketStatus() {
    if (Date.now() < marketEnd) return;
    document.querySelectorAll('[data-market-after]').forEach(element => {
      element.textContent = element.dataset.marketAfter;
    });
    document.querySelectorAll('[data-market-hide-after]').forEach(element => {
      element.style.display = 'none';
    });
  }

  updateMarketStatus();
  window.addEventListener('pageshow', updateMarketStatus);
  const remaining = marketEnd - Date.now();
  if (remaining > 0 && remaining <= 2147483647) {
    window.setTimeout(updateMarketStatus, remaining);
  }
})();
