let current = 0;
mount((t) => {
  const P = ORDER.map((id) => ({ id, ...PROJECT_META[id], ...t.projects.items[id] }));
  const L = t.projects.labels;
  const row = (k, v, c = '') => `<div class="${c}"><dt>${k}</dt><dd>${v}</dd></div>`;
  const entry = (e) => `<div><dt><time>${e.when}</time></dt><dd><strong>${e.title}</strong>${e.place ?? e.text}</dd></div>`;
  return `
<header><div class="wrap bar"><nav aria-label="${t.ui.menu}"><a class="keep" href="#projects">${t.nav.projects}</a><a href="#about">${t.nav.about}</a><a href="#path">${t.nav.path}</a><a class="keep" href="#contact">${t.nav.contact}</a></nav>${controls(t)}</div></header>
<main id="main">
<section class="wrap hero"><div class="photo" role="img" aria-label="${t.ui.photo}">${ICON.person}</div>
<h1><span class="hi">${t.hero.hi}</span><span class="role">${t.hero.role}</span></h1><p>${t.hero.text}</p>
<div class="actions"><a class="btn solid" href="#projects">${t.hero.projects}</a><a class="btn" href="#contact">${t.hero.contact}</a></div></section>
<section id="projects"><div class="wrap"><h2>${t.projects.title}</h2><p class="intro">${t.projects.intro}</p></div>
<div class="stage"><div class="tabs" role="tablist" aria-label="${t.projects.title}" style="--i:${current}">${P.map((p, i) => `<button class="tab" role="tab" id="tab-${p.id}" aria-controls="panel-${p.id}" aria-selected="${i === current}" tabindex="${i === current ? 0 : -1}">${p.name}</button>`).join('')}<div class="tabs-on" aria-hidden="true">${P.map((p) => `<span>${p.name}</span>`).join('')}</div></div>
<div class="frames">${P.map((p, i) => `<div class="frame ${i === current ? 'on' : ''}">${shot(p.id, t, i === 0)}</div>`).join('')}</div>
${P.map((p, i) => `<div class="panel" role="tabpanel" id="panel-${p.id}" aria-labelledby="tab-${p.id}" ${i === current ? '' : 'hidden'}><h3>${p.headline}</h3><p class="tag">${p.tag}</p><dl class="why">${row(L.problem, p.problem)}${row(L.thinking, p.thinking)}${row(L.decision, p.decision)}${row(L.result, p.result, 'res')}</dl><div class="foot"><p class="stack">${p.stack.join(', ')}</p><div class="actions"><a class="btn solid" href="${p.demo}" ${ext}>${t.ui.demo}${ICON.out}</a><a class="btn" href="${p.repo}" ${ext}>${t.ui.code}</a></div></div></div>`).join('')}</div></section>
<section class="wrap about" id="about"><h2>${t.about.title}</h2>${t.about.paragraphs.map((p) => `<p>${p}</p>`).join('')}<div class="learn"><span>${t.about.learning}</span><b>${t.about.learningItems}</b></div></section>
<section class="wrap" id="skills"><h2>${t.skills.title}</h2><dl class="rows">${Object.keys(SKILLS).map((k) => row(t.skills.groups[k], SKILLS[k].join(', '))).join('')}</dl></section>
<section class="wrap path" id="path"><h2>${t.path.title}</h2><h3>${t.path.experience}</h3><dl class="rows">${entry(t.path.job)}</dl><h3>${t.path.education}</h3><dl class="rows">${t.path.edu.map(entry).join('')}</dl><h3>${t.path.certs}</h3><dl class="rows">${t.path.cert.map(entry).join('')}</dl></section>
<section class="wrap contact" id="contact"><h2>${t.contact.title}</h2><p class="intro">${t.contact.text}</p><ul class="links">
<li><span class="k">${t.contact.email}</span><a href="mailto:${LINKS.email}">${LINKS.email}</a><button class="copy" type="button" data-copy="${LINKS.email}"><span class="a">${t.ui.copy}</span><span class="b" aria-hidden="true">${t.ui.copied}</span></button></li>
<li><span class="k">${t.contact.phone}</span><a href="${LINKS.phoneHref}">${LINKS.phone}</a></li>
<li><span class="k">LinkedIn</span><a href="${LINKS.linkedin}" ${ext}>jr-alexis-cruz</a></li><li><span class="k">GitHub</span><a href="${LINKS.github}" ${ext}>alexiscruz1403</a></li></ul>
<div class="actions"><a class="btn solid" href="#contact">${ICON.down}${t.contact.cv}</a></div></section>
</main>`;
}, (t, root) => {
  const list = root.querySelector('.tabs'), tabs = [...root.querySelectorAll('.tab')], stage = root.querySelector('.stage');
  const go = (i, keyboard) => {
    current = i;
    stage.classList.toggle('instant', !!keyboard); // keyboard moves are never animated
    list.style.setProperty('--i', i);
    tabs.forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; });
    root.querySelectorAll('.frame').forEach((f, n) => f.classList.toggle('on', n === i));
    root.querySelectorAll('.panel').forEach((p, n) => { p.hidden = n !== i; });
  };
  tabs.forEach((b, i) => {
    b.onclick = (e) => go(i, e.detail === 0);
    b.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (i + d + 3) % 3; go(n, true); tabs[n].focus(); };
  });
  root.querySelectorAll('[data-copy]').forEach((b) => { b.onclick = async () => { await navigator.clipboard.writeText(b.dataset.copy); b.classList.add('done'); b.setAttribute('aria-label', t.ui.copied); setTimeout(() => { b.classList.remove('done'); b.removeAttribute('aria-label'); }, 1600); }; });
});
