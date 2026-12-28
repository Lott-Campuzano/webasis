(() => {
  'use strict';
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-cycle');
  const themeLabel = document.getElementById('theme-label');

  function applyTheme(t) {
    const mode = t === 'dark' ? 'dark' : 'light';
    root.dataset.theme = mode;
    if (themeLabel) themeLabel.textContent = mode.toUpperCase();
  }

  try {
    const saved = localStorage.getItem('webasis-theme');
    if (saved === 'dark' || saved === 'light') applyTheme(saved);
  } catch {}

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('webasis-theme', next); } catch {}
    });
  }

  const helpFilter = document.getElementById('help-filter');
  const helpClear = document.getElementById('help-clear');
  const helpCount = document.getElementById('help-count');
  const helpEmpty = document.getElementById('help-empty');
  const helpItems = Array.from(document.querySelectorAll('[data-help-item]'));

  function update() {
    if (!helpFilter || !helpItems.length) return;
    const q = helpFilter.value.trim().toLowerCase();
    let visible = 0;
    helpItems.forEach((item) => {
      const ok = !q || item.textContent.toLowerCase().includes(q);
      item.hidden = !ok;
      if (ok) visible += 1;
      if (q && ok) item.open = true;
    });
    if (helpCount) {
      helpCount.textContent = visible === 1 ? '1 solución disponible' : `${visible} soluciones disponibles`;
    }
    if (helpEmpty) helpEmpty.hidden = visible > 0;
  }

  if (helpFilter && helpItems.length) {
    helpFilter.addEventListener('input', update);
    if (helpClear) {
      helpClear.addEventListener('click', () => {
        helpFilter.value = '';
        update();
        helpFilter.focus();
      });
    }
  }
})();
