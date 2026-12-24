/* Language and theme state plus small helpers. Each proposal only provides its own markup. */
const qs = new URLSearchParams(location.search);
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
let lang = qs.get('lang') || store.get('pf-lang') || 'es';
let theme = qs.get('theme') || store.get('pf-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.documentElement.dataset.theme = theme;
const ORDER = ['ruta', 'tano', 'mesa'];
const svg = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: svg('<path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7Z"/>'),
  out: svg('<path d="M7 17 17 7M8 7h9v9"/>'),
  down: svg('<path d="M12 4v12M6 11l6 6 6-6M5 21h14"/>'),
  person: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="46" r="21" fill="currentColor"/><path d="M18 120c2-29 18-42 42-42s40 13 42 42Z" fill="currentColor"/></svg>',
};
const shot = (id, t, eager) => { const m = PROJECT_META[id]; const a = `alt="${t.ui.shot} ${m.name}" width="${m.w}" height="${m.h}" ${eager ? '' : 'loading="lazy"'}`;
  return `<img class="on-light" src="shared/shots/${id}-light.png" ${a}><img class="on-dark" src="shared/shots/${id}-dark.png" ${a}>`; };
const controls = (t) => `<div class="controls"><button type="button" class="lang" data-lang title="${t.ui.langLabel}" lang="${lang === 'es' ? 'en' : 'es'}">${t.ui.lang}</button><button type="button" class="theme" data-theme-btn aria-label="${t.ui.theme}"><span class="i-sun">${ICON.sun}</span><span class="i-moon">${ICON.moon}</span></button></div>`;
const ext = 'target="_blank" rel="noopener"';
function mount(render, after) {
  const root = document.getElementById('root');
  const draw = () => {
    const t = CONTENT[lang];
    document.documentElement.lang = lang;
    document.title = `Alexis Cruz | ${t.hero.role}`;
    root.innerHTML = `<a class="skip" href="#main">${t.ui.skip}</a>` + render(t);
    after?.(t, root);
  };
  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-lang]')) { const y = scrollY; lang = lang === 'es' ? 'en' : 'es'; store.set('pf-lang', lang); document.documentElement.classList.add('swapped'); draw(); scrollTo(0, y); root.querySelector('[data-lang]').focus({ preventScroll: true }); }
    if (e.target.closest('[data-theme-btn]')) { theme = theme === 'dark' ? 'light' : 'dark'; store.set('pf-theme', theme); document.documentElement.dataset.theme = theme; }
  });
  draw();
}
