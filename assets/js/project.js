/* Case study page. Each work/<slug>/index.html sets data-project on <body>;
   everything else comes from data.js. */
(() => {
  const { ROOT, RM, esc, img, src, fallback, ref, reveal, flip, lines, rise, splitWords, addParallax } = window.IK;
  const P = window.PROJECTS || [];
  const slug = document.body.dataset.project;
  const i = P.findIndex(p => p.slug === slug);
  const main = document.getElementById('cs');
  if (!main) return;

  if (i < 0) {
    main.innerHTML = `<section class="missing"><div><h1 class="display" style="font-size:clamp(36px,6vw,80px)">Project not found</h1>
      <p>This page has no matching entry in assets/js/data.js.</p><a class="btn pri" href="${ROOT}#index">See all work</a></div></section>`;
    return;
  }

  const p = P[i];
  const next = P[(i + 1) % P.length];
  const url = x => `${ROOT}work/${x.slug}/`;
  const heroImg = (r, alt, pos, w, extra = '') => {
    const { h, k } = ref(r), fb = fallback(r);
    return `<img src="${esc(src(r))}"${fb ? ` data-fb="${esc(fb)}"` : ''} alt="${esc(alt)}" width="${w || (k === 'm' ? 1400 : 808)}" height="${h}" style="object-position:${esc(pos || 'center')}" ${extra}>`;
  };

  let film = '';
  if (p.film && p.film.type === 'youtube') {
    film = `<section class="film wrap"><div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${esc(p.film.id)}?rel=0" title="${esc(p.title)} film" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div></section>`;
  } else if (p.film && p.film.type === 'behance') {
    film = `<section class="film wrap"><a class="btn sec" href="${esc(p.behance)}" target="_blank" rel="noopener">${esc(p.film.label || 'Watch the film on Behance')}</a></section>`;
  }
  const team = p.specs.find(s => s[0] === 'Team');

  main.innerHTML = `
    <section class="cs-hero">
      <div class="bg"><div class="frame">${heroImg(p.hero, p.title, p.heroPos, p.heroW, 'fetchpriority="high"')}</div></div>
      <div class="wrap">
        <div class="crumbs"><a href="${ROOT}#index"><span class="wipe" data-text="All work">All work</span></a><span>${esc(p.kind)}</span><span>${esc(p.year)}</span></div>
        <h1 class="display">${esc(p.title)}</h1>
        <p class="sub">${esc(p.sub)}</p>
      </div>
    </section>

    <section class="wrap">
      <div class="specs">${p.specs.map(([k, v]) => `<div class="spec"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>
      <div class="br">
        <div><span class="tag o">The brief</span><p>${esc(p.brief)}</p></div>
        <div><span class="tag b">The response</span><p>${esc(p.response)}</p></div>
      </div>
      ${p.note ? `<p class="note"><b>Please note</b><span>${esc(p.note)}</span></p>` : ''}
    </section>

    ${film}

    <section class="seq" aria-label="Project images">
      ${p.images.map((r, n) => img(r, `${p.title}, image ${n + 1} of ${p.images.length}`)).join('')}
    </section>

    <section class="wrap credits">
      <p>${team ? 'Team: ' + esc(team[1]) + '.' : 'Designed by Isha Kaydalwar.'}</p>
      <a class="btn sec sm" href="${esc(p.behance)}" target="_blank" rel="noopener">View on Behance</a>
    </section>

    <a class="next" href="${url(next)}">
      <div class="bg">${heroImg(next.hero, '', next.heroPos, next.heroW, 'loading="lazy"')}</div>
      <div class="wrap">
        <span class="tag b">Next project</span>
        <h2 class="display">${esc(next.title)}</h2>
        <p class="sub">${esc(next.sub)}</p>
      </div>
    </a>`;

  // Opening: the hero image grows out of a rounded frame while the title flips up.
  const h1 = main.querySelector('.cs-hero h1');
  splitWords(h1);
  reveal(main.querySelector('.cs-hero .frame'));
  rise(main.querySelector('.crumbs'), 0.3);
  rise(main.querySelector('.cs-hero .sub'), 0.5);
  if (RM) h1.classList.add('in'); else setTimeout(() => h1.classList.add('in'), 200);

  // On scroll: facts, brief and response, every image, and the next project.
  main.querySelectorAll('.spec').forEach((s, n) => rise(s, n * 0.06));
  main.querySelectorAll('.br .tag').forEach(t => rise(t));
  main.querySelectorAll('.br p').forEach(el => lines(el, 3000));
  rise(main.querySelector('.note'));
  rise(main.querySelector('.film'));
  main.querySelectorAll('.seq img').forEach(el => reveal(el));
  flip(main.querySelector('.next h2'));

  addParallax(main.querySelector('.cs-hero .bg'), 0.28);
  addParallax(main.querySelector('.next .bg'), 0.2);
})();
