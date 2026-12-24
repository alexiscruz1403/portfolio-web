mount((t) => {
  const L = t.projects.labels;
  const it = (e) => `<div class="it"><p>${e.when}</p><div><strong>${e.title}</strong>${e.place ? `<p>${e.place}</p>` : `<p class="t">${e.text}</p>`}</div></div>`;
  return `
<header><div class="wrap bar"><a class="brand" href="#main">Alexis Cruz</a><nav aria-label="${t.ui.menu}">${['projects', 'about', 'skills', 'path', 'contact'].map((k) => `<a href="#${k}">${t.nav[k]}</a>`).join('')}</nav>${controls(t)}</div></header>
<main id="main" class="wrap">
<section class="hero"><div><h1><span class="hi">${t.hero.hi}</span><span class="role">${t.hero.role}</span></h1><p>${t.hero.text}</p><div class="actions"><a class="btn solid" href="#projects">${t.hero.projects}</a><a class="btn" href="#contact">${t.hero.contact}</a></div></div><div class="photo" role="img" aria-label="${t.ui.photo}">${ICON.person}</div></section>
<section class="sec projects" id="projects"><div class="head"><h2>${t.projects.title}</h2><p>${t.projects.intro}</p></div>
${ORDER.map((id) => { const p = { ...PROJECT_META[id], ...t.projects.items[id] }; return `<article class="proj"><div class="pic">${shot(id, t)}</div><div class="meta"><h3>${p.headline}</h3><p class="name">${p.name}</p><p>${p.tag}</p><p class="stack">${p.stack.join(', ')}</p><div class="actions"><a class="btn solid" href="${p.demo}" ${ext}>${t.ui.demo}${ICON.out}</a><a class="btn" href="${p.repo}" ${ext}>${t.ui.code}</a></div></div>
<dl class="grid4"><div><dt>${L.problem}</dt><dd>${p.problem}</dd></div><div><dt>${L.thinking}</dt><dd>${p.thinking}</dd></div><div><dt>${L.decision}</dt><dd>${p.decision}</dd></div><div class="res"><dt>${L.result}</dt><dd>${p.result}</dd></div></dl></article>`; }).join('')}</section>
<section class="sec about" id="about"><h2>${t.about.title}</h2><div class="body">${t.about.paragraphs.map((p) => `<p>${p}</p>`).join('')}<div class="learn"><span>${t.about.learning}</span><strong>${t.about.learningItems}</strong></div></div></section>
<section class="sec" id="skills"><h2>${t.skills.title}</h2><div class="body sk">${Object.keys(SKILLS).map((k) => `<div><h3>${t.skills.groups[k]}</h3><ul>${SKILLS[k].map((s) => `<li>${s}</li>`).join('')}</ul></div>`).join('')}</div></section>
<section class="sec" id="path"><h2>${t.path.title}</h2><div class="body tl"><h3>${t.path.experience}</h3>${it(t.path.job)}<h3>${t.path.education}</h3>${t.path.edu.map(it).join('')}<h3>${t.path.certs}</h3>${t.path.cert.map(it).join('')}</div></section>
<section class="sec contact" id="contact"><h2>${t.contact.title}</h2><div class="body"><p>${t.contact.text}</p><a class="big" href="mailto:${LINKS.email}">${LINKS.email}</a><div class="ch"><a href="${LINKS.phoneHref}">${LINKS.phone}</a><a href="${LINKS.linkedin}" ${ext}>LinkedIn${ICON.out}</a><a href="${LINKS.github}" ${ext}>GitHub${ICON.out}</a></div><div class="actions"><a class="btn" href="#contact">${ICON.down}${t.contact.cv}</a></div></div></section>
</main>`;
});
