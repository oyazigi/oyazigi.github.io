import { initTheme } from './theme.js';
import { initI18n, t, lang } from './i18n.js';
import { initProjects } from './projects.js';

const $ = (sel) => document.querySelector(sel);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

initTheme($('#theme-toggle'));
initI18n($('#lang-toggle'));
initProjects($('#project-list'));
initNav();
initReveal();
initTerminal($('#terminal-code'));
initContact();
$('#year').textContent = String(new Date().getFullYear());
$('#print-cv')?.addEventListener('click', () => window.print());

function initNav() {
  const header = $('.site-header');
  const toggle = $('.nav-toggle');
  const menu = $('#menu');
  const close = () => { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Highlight the menu entry of the section currently in view.
  const links = new Map([...menu.querySelectorAll('a')].map((a) => [a.hash.slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((a) => a.removeAttribute('aria-current'));
      links.get(entry.target.id)?.setAttribute('aria-current', 'true');
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
}

function initReveal() {
  const targets = document.querySelectorAll('.section-title, .prose, .principles li, .timeline-item, .case, .stack-group, #formacao .card');
  if (reducedMotion || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
  }, { threshold: 0.12 });
  targets.forEach((node) => { node.classList.add('reveal'); io.observe(node); });
}

// Typed "code" in the hero. Tokens are [className, text]; rendered with textContent only.
function terminalScript() {
  const en = lang() === 'en';
  return [
    ['c', en ? '// what I do, in one function\n' : '// o que eu faço, em uma função\n'],
    ['k', 'async function '], ['f', 'ship'], ['', '(feature) {\n'],
    ['', '  '], ['k', 'const '], ['', 'plan = '], ['k', 'await '], ['f', 'understand'], ['', '(feature.'], ['s', 'business'], ['', ');\n'],
    ['', '  '], ['k', 'await '], ['f', 'integrate'], ['', '(['], ['s', "'Banco Inter'"], ['', ', '], ['s', "'ZapSign'"], ['', ', '], ['s', "'Vultr'"], ['', ']);\n'],
    ['', '  '], ['k', 'await '], ['f', 'secure'], ['', '({ '], ['s', 'csrf'], ['', ', '], ['s', 'antivirus'], ['', ', '], ['s', 'audit'], ['', ' });\n'],
    ['', '  '], ['k', 'return '], ['f', 'deploy'], ['', '(plan, { '], ['s', 'rollback'], ['', ': '], ['k', 'true'], ['', ' });\n'],
    ['', '}\n\n'],
    ['c', en ? '// > ship(nextFeature)\n' : '// > ship(proximaFeature)\n'],
    ['s', en ? "✔ in production, tested and reversible\n" : "✔ em produção, testado e reversível\n"],
  ];
}

function initTerminal(target) {
  if (!target) return;
  let timer = 0;
  const render = (tokens, upTo) => {
    const frag = document.createDocumentFragment();
    let left = upTo;
    for (const [cls, text] of tokens) {
      if (left <= 0) break;
      const piece = text.slice(0, left);
      left -= piece.length;
      frag.append(cls ? Object.assign(document.createElement('span'), { className: cls, textContent: piece }) : document.createTextNode(piece));
    }
    frag.append(Object.assign(document.createElement('span'), { className: 'caret' }));
    target.replaceChildren(frag);
  };
  const play = () => {
    clearTimeout(timer);
    const tokens = terminalScript();
    const total = tokens.reduce((n, [, s]) => n + s.length, 0);
    if (reducedMotion) { render(tokens, total); return; }
    let i = 0;
    const step = () => { i += 2; render(tokens, i); if (i < total) timer = setTimeout(step, 18); };
    step();
  };
  play();
  document.addEventListener('langchange', play);
}

function initContact() {
  const btn = $('#copy-email');
  const toast = $('#toast');
  btn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.email);
      toast.textContent = t('contact.copied');
    } catch {
      toast.textContent = btn.dataset.email;
    }
    setTimeout(() => { toast.textContent = ''; }, 2500);
  });
}
