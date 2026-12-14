const root = document.documentElement;

export function initTheme(button) {
  const meta = document.querySelector('meta[name="theme-color"]');
  const apply = (theme, persist) => {
    root.dataset.theme = theme;
    meta?.setAttribute('content', theme === 'dark' ? '#0b1020' : '#f7f8fc');
    if (persist) { try { localStorage.setItem('theme', theme); } catch { /* ignore */ } }
  };
  apply(root.dataset.theme || 'dark', false);
  button?.addEventListener('click', () => apply(root.dataset.theme === 'dark' ? 'light' : 'dark', true));
}
