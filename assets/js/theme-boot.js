// Runs before first paint (render-blocking on purpose) to avoid a flash of the wrong theme.
(function () {
  try {
    var saved = localStorage.getItem('theme');
    var theme = saved || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.dataset.theme = theme;
    var lang = localStorage.getItem('lang');
    if (lang === 'en') document.documentElement.lang = 'en';
  } catch (e) { /* storage blocked: keep defaults */ }
  document.documentElement.classList.add('js');
})();
