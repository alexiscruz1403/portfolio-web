mount((t) => {
  const L = t.projects.labels;
  const e = (x) => `<div class="e"><strong>${x.title}</strong>${x.place ? `<span>${x.place}</span>` : ''}<span>${x.when}</span>${x.text ? `<p>${x.text}</p>` : ''}</div>`;
  return `
<div class="board"><header class="wrap bar"><a class="brand" href="#main">Alexis Cruz</a><nav aria-label="${t.ui.menu}">${['projects', 'about', 'skills', 'path', 'contact'].map((k) => `<a href="#${k}">${t.nav[k]}</a>`).join('')}</nav>${controls(t)}</header></div>
<main id="main"><div class="board"><div class="wrap hero"><svg class="route" viewBox="0 0 1180 128" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" vector-effect="non-scaling-stroke" d="M1006 0 V26 L978 54 H46 L12 88 V128"/><path pathLength="1" vector-effect="non-scaling-stroke" d="M1030 0 V38 L996 72 H66 L38 100 V128"/><path pathLength="1" vector-effect="non-scaling-stroke" d="M1054 0 V50 L1014 90 H86 L64 112 V128"/></svg>
<div><h1><span class="hi">${t.hero.hi}</span><span>${t.hero.role}</span></h1><p>${t.hero.text}</p><div class="actions"><a class="btn solid" href="#projects">${t.hero.projects}</a><a class="btn" href="#contact">${t.hero.contact}</a></div></div>
<div class="chip"><div class="photo" role="img" aria-label="${t.ui.photo}">${ICON.person}</div></div></div></div>
<section id="projects" class="wrap"><h2>${t.projects.title}</h2><p class="lead">${t.projects.intro}</p>
${ORDER.map((id) => { const p = { ...PROJECT_META[id], ...t.projects.items[id] }; return `<article class="proj"><div class="top"><div><h3>${p.headline}</h3><p class="nm"><b>${p.name}.</b> ${p.tag}</p><p class="stack">${p.stack.join(', ')}</p><div class="actions"><a class="btn solid" href="${p.demo}" ${ext}>${t.ui.demo}${ICON.out}</a><a class="btn" href="${p.repo}" ${ext}>${t.ui.code}</a></div></div><div class="pic">${shot(id, t)}</div></div>
<dl class="steps">${['problem', 'thinking', 'decision', 'result'].map((k) => `<div class="step"><dt>${L[k]}</dt><dd>${p[k]}</dd></div>`).join('')}</dl></article>`; }).join('')}</section>
<section id="about" class="board about"><div class="wrap"><h2>${t.about.title}</h2><div>${t.about.paragraphs.map((p) => `<p>${p}</p>`).join('')}<p class="learn">${t.about.learning}<b>${t.about.learningItems}</b></p></div></div></section>
<section id="skills" class="wrap"><h2>${t.skills.title}</h2><div class="sk">${Object.keys(SKILLS).map((k) => `<div><h3>${t.skills.groups[k]}</h3><ul>${SKILLS[k].map((s) => `<li>${s}</li>`).join('')}</ul></div>`).join('')}</div></section>
<section id="path" class="wrap"><h2>${t.path.title}</h2><div class="path"><div><h3>${t.path.experience}</h3>${e(t.path.job)}</div><div><h3>${t.path.education}</h3>${t.path.edu.map(e).join('')}<h3>${t.path.certs}</h3>${t.path.cert.map(e).join('')}</div></div></section>
<section id="contact" class="board contact"><div class="wrap"><h2>${t.contact.title}</h2><p>${t.contact.text}</p><a class="mail" href="mailto:${LINKS.email}">${LINKS.email}</a><div class="ch"><a href="${LINKS.phoneHref}">${LINKS.phone}</a><a href="${LINKS.linkedin}" ${ext}>LinkedIn${ICON.out}</a><a href="${LINKS.github}" ${ext}>GitHub${ICON.out}</a></div><div class="actions"><a class="btn" href="#contact">${ICON.down}${t.contact.cv}</a></div></div></section>
</main>`;
}, (t, root) => {
  // One authored moment: the trace runs from the problem to the result the first time each case is seen.
  if (document.documentElement.classList.contains('swapped') || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.remove('pending'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -18% 0px' });
  root.querySelectorAll('.steps').forEach((s) => { if (s.getBoundingClientRect().top > innerHeight) { s.classList.add('pending'); io.observe(s); } });
});
