// Portuguese lives in the HTML (default, crawlable). English is applied on demand from this dictionary.
const en = {
  skip: 'Skip to content', navLabel: 'Main', menu: 'Open menu', langLabel: 'Mudar para português', langShort: 'PT', themeLabel: 'Toggle theme',
  'nav.about': 'About', 'nav.experience': 'Experience', 'nav.cases': 'Cases', 'nav.projects': 'Projects', 'nav.stack': 'Stack', 'nav.contact': 'Contact',
  'hero.status': 'Open to opportunities', 'hero.role': 'Full Stack Developer',
  'hero.lead': 'I build integrations and automations that put business systems into production: payments, documents, messaging and infrastructure, with a focus on security and reliability.',
  'hero.ctaContact': 'Get in touch', 'hero.ctaWork': 'See my work', 'hero.ctaCv': 'Download résumé (PDF)',
  'hero.fact1': 'everyday languages', 'hero.fact2': 'APIs integrated in production', 'hero.fact3': 'remote or hybrid',
  'about.title': 'About me',
  'about.p1': 'I am a Full Stack developer with a degree in Systems Analysis and Development from Fatec São Paulo. Today I work at SNET Soluções evolving eCRM360, a CRM platform used by companies across different industries.',
  'about.p2': 'My strength is connecting systems: issuing bank charges, generating documents, signing contracts, provisioning servers and delivering all of it to end customers in a simple and secure way. I like clear code, validating every input, logging what happens and keeping every change reversible.',
  'about.p3': 'I am looking for a team where I can grow in back-end and architecture, solving real business problems.',
  'about.k1t': 'Production first', 'about.k1d': 'I test in the real environment, with a backup and a way back before every change.',
  'about.k2t': 'Secure by default', 'about.k2d': 'Parameterized queries, CSRF protection, file validation and audit trails.',
  'about.k3t': 'Simple before clever', 'about.k3d': 'I reuse what already exists and write the least code that solves the problem well.',
  'exp.title': 'Experience', 'exp.now': 'Current', 'exp.job1.role': 'Full Stack Developer',
  'exp.job1.desc': 'Evolution and integrations of eCRM360, a PHP CRM platform (coreBOS based) on MariaDB, Apache and Linux.',
  'exp.job1.b1': 'Banco Inter API integration (OAuth with mTLS): issuing and querying boletos, Pix copy-and-paste codes and QR codes.',
  'exp.job1.b2': 'Customer-facing billing portal with receipt upload, antivirus scanning, finance-team validation and dual payment confirmation.',
  'exp.job1.b3': 'Automatic provisioning of demo environments on Vultr via API, with a job queue and a Python worker running as a systemd service.',
  'exp.job1.b4': 'Integrations with ZapSign (e-signature) and Z-API (WhatsApp), and document generation with GenDoc (ODT to PDF).',
  'exp.job1.b5': 'Production security fixes, such as blocking public exposure of private keys and hardening upload validation.',
  'exp.job2.role': 'Java Full Stack Developer Bootcamp', 'exp.job2.desc': 'Intensive training with team projects and agile methods.',
  'exp.job2.b1': 'REST APIs with Java and Spring Boot, persistence with JPA and MySQL.', 'exp.job2.b2': 'React front-ends with TypeScript consuming those APIs.',
  'cases.title': 'Production cases', 'cases.lead': 'Real work in private repositories. I describe the problem, the solution and the outcome.',
  'cases.problem': 'Problem', 'cases.solution': 'Solution', 'cases.result': 'Outcome',
  'cases.c1.t': 'Billing portal with Pix and boleto',
  'cases.c1.p': 'Customers had no single place to see charges, pay them and send payment receipts.',
  'cases.c1.s': 'Portal with a secure 30-day link, Pix QR code, boleto PDF straight from the bank, antivirus-scanned uploads and finance validation.',
  'cases.c1.r': 'Two separate confirmations (bank and finance team) and an audit trail of every access.',
  'cases.c2.t': 'On-demand demo environments',
  'cases.c2.p': 'Setting up a test CRM for each sales opportunity took hours of manual work.',
  'cases.c2.s': 'VM created from a Vultr snapshot, automatic customization and HTTPS publishing, all through a queue processed by a Python worker.',
  'cases.c2.r': 'Environment ready in minutes, cost shown before creation and passwords never stored in the database.',
  'cases.c3.t': 'Automated contracts and documents',
  'cases.c3.p': 'Contracts, receipts and charges were assembled and sent by hand.',
  'cases.c3.s': 'GenDoc templates filled with CRM data, e-signature via ZapSign and WhatsApp notifications with Z-API.',
  'cases.c3.r': 'Standardized, traceable documents that the company can customize on its own.',
  'projects.title': 'Open source projects', 'projects.lead': 'Selected from my GitHub, with live data from the GitHub API.', 'projects.all': 'See all',
  'projects.updated': 'updated', 'projects.offline': 'Live GitHub data unavailable right now. Showing a saved list.',
  'stack.title': 'Stack', 'stack.backend': 'Back-end', 'stack.frontend': 'Front-end', 'stack.data': 'Data', 'stack.infra': 'Infra and tools',
  'edu.title': 'Education', 'edu.e1.t': 'Systems Analysis and Development', 'edu.e1.d': 'Technology degree: software engineering, databases, networks and programming.',
  'edu.e2.t': 'Java Full Stack Developer', 'edu.e2.d': 'Intensive bootcamp: Java, Spring Boot, React, SQL and soft skills.',
  'contact.title': 'Contact', 'contact.lead': 'I am open to Full Stack or Back-end developer roles. I reply fast.', 'contact.copy': 'Copy e-mail', 'contact.copied': 'E-mail copied!',
  'footer.built': 'Handcrafted with HTML, CSS and JavaScript, no frameworks.', 'footer.top': 'Back to top',
};

const pt = {};
let current = 'pt';

function snapshotPortuguese() {
  document.querySelectorAll('[data-i18n]').forEach((el) => { pt[el.dataset.i18n] = el.textContent; });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(',').forEach((pair) => { const [attr, key] = pair.split(':'); pt[key] = el.getAttribute(attr); });
  });
  Object.assign(pt, { 'projects.updated': 'atualizado', 'projects.offline': 'Dados ao vivo do GitHub indisponíveis agora. Mostrando uma lista salva.', 'contact.copied': 'E-mail copiado!' });
}

export function t(key) { return (current === 'en' ? en : pt)[key] ?? pt[key] ?? key; }
export function lang() { return current; }

export function setLang(next, persist = true) {
  current = next === 'en' ? 'en' : 'pt';
  const dict = current === 'en' ? en : pt;
  document.documentElement.lang = current === 'en' ? 'en' : 'pt-BR';
  document.querySelectorAll('[data-i18n]').forEach((el) => { const v = dict[el.dataset.i18n]; if (v != null) el.textContent = v; });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(',').forEach((pair) => { const [attr, key] = pair.split(':'); if (dict[key] != null) el.setAttribute(attr, dict[key]); });
  });
  if (persist) { try { localStorage.setItem('lang', current); } catch { /* ignore */ } }
  document.dispatchEvent(new CustomEvent('langchange', { detail: current }));
}

export function initI18n(button) {
  snapshotPortuguese();
  if (document.documentElement.lang === 'en') setLang('en', false);
  button?.addEventListener('click', () => setLang(current === 'en' ? 'pt' : 'en'));
}
