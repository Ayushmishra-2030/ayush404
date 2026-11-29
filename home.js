(() => {
  const form = document.getElementById('route-launcher-form');
  const input = document.getElementById('missing-path-input');
  const badge = document.getElementById('recovery-badge');
  const summary = document.getElementById('recovery-summary');

  try {
    const raw = localStorage.getItem('ayush404_the_line_v1');
    if (raw) {
      const state = JSON.parse(raw);
      if (state && state.completedStages && state.completedStages.includes(9)) {
        const eggs = Array.isArray(state.easterEggs) ? state.easterEggs.length : 0;
        summary.textContent = `Discoveries logged: ${eggs} / 7.`;
        badge.hidden = false;
      }
    }
  } catch {
    // Storage unavailable; ignore gracefully
  }

  if (form && input) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let path = input.value.trim() || '/station/forgotten-relay';
      if (!path.startsWith('/')) {
        path = '/' + path;
      }
      if (path === '/') {
        path = '/station/forgotten-relay';
      }
      window.location.href = path;
    });
  }
})();
