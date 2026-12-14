import { t, lang } from './i18n.js';

const USER = 'oyazigi';
const CACHE_KEY = 'gh-repos-v1';
const CACHE_TTL = 6 * 60 * 60 * 1000; // GitHub allows 60 unauthenticated calls/hour per IP; cache for 6h.

// Curated selection with fallback data, so the section never renders empty (offline, rate limit, API change).
const FEATURED = [
  { name: 'Youtube-AD-Skipper', lang: 'JavaScript', pt: 'Extensão do Chrome que pula anúncios e remove banners do YouTube, com opções configuráveis.', en: 'Chrome extension that skips ads and removes banners on YouTube, with configurable options.' },
  { name: 'Farmacia-frontend', lang: 'TypeScript', pt: 'Front-end em React e TypeScript de uma aplicação de farmácia, consumindo uma API REST própria.', en: 'React and TypeScript front-end for a pharmacy app, consuming its own REST API.' },
  { name: 'CRUD-Farmacia', lang: 'Java', pt: 'API REST de farmácia com Spring Boot, JPA e MySQL: produtos, categorias e validações.', en: 'Pharmacy REST API with Spring Boot, JPA and MySQL: products, categories and validation.' },
  { name: 'Loja_games', lang: 'Java', pt: 'API REST de e-commerce de games com Spring Boot e relacionamentos entre entidades.', en: 'Game store e-commerce REST API with Spring Boot and entity relationships.' },
  { name: 'Yu-gi-oh-game', lang: 'CSS', pt: 'Jogo de cartas no navegador contra o computador, em HTML, CSS e JavaScript puro.', en: 'Browser card game against the computer, in plain HTML, CSS and JavaScript.' },
  { name: 'VB.NET-PIZZA', lang: 'Visual Basic .NET', pt: 'Sistema completo de pizzaria em VB.NET com persistência em banco de dados.', en: 'Complete pizzeria management system in VB.NET with database persistence.' },
];

const LANG_COLORS = { JavaScript: '#f1e05a', TypeScript: '#3178c6', Java: '#b07219', CSS: '#663399', HTML: '#e34c26', Python: '#3572A5', 'Visual Basic .NET': '#945db7' };

function readCache() {
  try {
    const raw = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    return raw && Date.now() - raw.at < CACHE_TTL ? raw.data : null;
  } catch { return null; }
}

async function fetchRepos() {
  const cached = readCache();
  if (cached) return cached;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6000);
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`, { signal: ctrl.signal, headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const list = await res.json();
    const data = Object.fromEntries(list.map((r) => [r.name, { stars: r.stargazers_count, lang: r.language, updated: r.pushed_at, url: r.html_url }]));
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data })); } catch { /* ignore */ }
    return data;
  } finally { clearTimeout(timer); }
}

// Built with DOM APIs (never innerHTML with remote data) so API content can't inject markup.
function el(tag, props = {}, children = []) {
  const node = Object.assign(document.createElement(tag), props);
  for (const child of [].concat(children)) if (child != null) node.append(child);
  return node;
}

function card(p, live) {
  const info = live?.[p.name];
  const language = info?.lang || p.lang;
  const date = info?.updated ? new Date(info.updated).toLocaleDateString(lang() === 'en' ? 'en-US' : 'pt-BR', { month: 'short', year: 'numeric' }) : null;
  const dot = el('span', { className: 'lang-dot' });
  dot.style.setProperty('background', LANG_COLORS[language] || 'var(--accent)');
  const meta = el('div', { className: 'project-meta' }, [
    el('span', {}, [dot, language]),
    info?.stars ? el('span', { title: 'GitHub stars' }, `★ ${info.stars}`) : null,
    date ? el('span', {}, `${t('projects.updated')} ${date}`) : null,
  ]);
  const link = el('a', { href: info?.url || `https://github.com/${USER}/${p.name}`, rel: 'noopener', textContent: p.name.replace(/[-_]/g, ' ') });
  return el('article', { className: 'card project reveal in' }, [el('h3', {}, link), meta, el('p', { textContent: p[lang()] || p.pt })]);
}

export async function initProjects(container) {
  if (!container) return;
  container.replaceChildren(...FEATURED.map(() => el('div', { className: 'card skeleton', ariaHidden: 'true' })));
  let live = null;
  try { live = await fetchRepos(); } catch { live = null; }
  const render = () => {
    container.replaceChildren(...FEATURED.map((p) => card(p, live)));
    if (!live) container.append(el('p', { className: 'muted', textContent: t('projects.offline') }));
  };
  render();
  document.addEventListener('langchange', render);
}
