/* Home page */
(() => {
  const { ROOT, RM, esc, img, src, fallback, ref, reveal, flip, lines, rise, splitWords, watch, addParallax, addPin, pointer, lenis } = window.IK;
  const P = window.PROJECTS || [];
  const bySlug = s => P.find(p => p.slug === s) || {};
  const url = p => `${ROOT}work/${p.slug}/`;

  /* ---------- Hero ---------- */
  // x, y = position in % of the screen, w = width in vw, d = depth (bigger moves more)
  const ORBIT = [
    { r: 'o/bd0ab7239048077.Y3JvcCw4MDgsNjMyLDE5OCwyMzA.png|1035', W: 1727, x: 3, y: 15, w: 20, d: .85, s: 'firststrings' },
    { r: 'm/bc4c56223210693.67f50a6ccd79b.jpg|788', x: 74, y: 13, w: 22, d: .55, s: 'product-semantics' },
    { r: 'm/e23bc6223194515.67f4d122bfd41.jpg|710', x: 71, y: 67, w: 24, d: 1.15, s: 'einfach' },
    { r: 'm/779b8c223191617.67f4cc78cbe81.jpg|788', x: 7, y: 66, w: 19, d: .5, s: 'packaging-design' },
    { r: 'm/21c1a4239324493.6926e0bfec0a6.png|771', x: 31, y: 90, w: 25, d: 1.3, s: 'tiny-treads' },
    { r: 'm/2456c6223191617.67f4c77c79f5c.jpg|788', x: 45, y: 11, w: 10, d: .3, s: 'packaging-design' },
    { r: 'c/8b2422239715517.Y3JvcCwyOTQ2LDIzMDUsNjQxLDA.jpg|632', x: 88, y: 40, w: 13, d: .7, s: 'bridging-the-vocal-gap' },
    { r: 'm/370f74223194515.67f4d122c1401.jpg|788', x: 1, y: 43, w: 12, d: .4, s: 'einfach' }
  ];
  const orbit = document.getElementById('orbit');
  const h1 = document.querySelector('.hero h1');
  const lede = document.querySelector('.hero .lede');
  const ctas = document.querySelector('.hero .ctas');
  if (orbit) {
    const grow = innerWidth < 761 ? 1.7 : 1; // larger objects on phones
    orbit.innerHTML = ORBIT.map(o => {
      const { h } = ref(o.r), fb = fallback(o.r);
      return `<figure style="left:${o.x}%;top:${o.y}%;width:${(o.w * grow).toFixed(1)}vw">
        <img src="${esc(src(o.r))}"${fb ? ` data-fb="${esc(fb)}"` : ''} alt="" width="${o.W || (o.r[0] === 'c' ? 808 : 1400)}" height="${h}">
        <figcaption>${esc(bySlug(o.s).title || '')}</figcaption></figure>`;
    }).join('');
    const figs = [...orbit.children];
    const copy = document.querySelector('.hero-copy');
    const cue = document.querySelector('.cue');

    // Opening sequence: objects grow into place, the headline flips up word by word,
    // the intro lines rise, then one word tips over and settles.
    figs.forEach((f, i) => reveal(f.querySelector('img'), 0.15 + i * 0.07));
    splitWords(h1);
    lines(lede, 2600);
    rise(ctas, 0.55);
    if (!RM) {
      setTimeout(() => {
        h1.classList.add('in');
      }, 250);
      const tipper = [...h1.querySelectorAll('.wi')].pop(); // the last word, "in", swings open like a door
      if (tipper && tipper.parentElement.animate) setTimeout(() => {
        tipper.parentElement.style.transformOrigin = '0% 100%';
        tipper.parentElement.animate([
          { transform: 'rotate(0deg)', easing: 'cubic-bezier(.32,0,.67,0)' },
          { transform: 'rotate(-14deg)', offset: .42, easing: 'cubic-bezier(.33,1,.68,1)' },
          { transform: 'rotate(-5deg)', offset: .64, easing: 'cubic-bezier(.32,0,.67,0)' },
          { transform: 'rotate(-14deg)', offset: .78, easing: 'cubic-bezier(.33,1,.68,1)' },
          { transform: 'rotate(-10deg)', offset: .86, easing: 'cubic-bezier(.32,0,.67,0)' },
          { transform: 'rotate(-13deg)', offset: .93, easing: 'cubic-bezier(.33,1,.68,1)' },
          { transform: 'rotate(-12deg)' }
        ], { duration: 1400, fill: 'forwards' });
      }, 2000);
    }

    addPin(document.querySelector('.hero'), (p, r, vh) => {
      if (RM) return;
      figs.forEach((f, i) => {
        const o = ORBIT[i];
        const y = -p * o.d * vh * 1.1 + pointer.y * o.d * -22;
        const x = pointer.x * o.d * -30;
        f.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${(1 + p * o.d * 0.35).toFixed(3)})`;
      });
      copy.style.transform = `translate3d(0,${(-p * vh * 0.18).toFixed(1)}px,0)`;
      copy.style.opacity = Math.max(0, 1 - p * 1.35).toFixed(3);
      if (cue) cue.style.opacity = Math.max(0, 1 - p * 6).toFixed(3);
    });
  }

  /* ---------- Selected work ---------- */
  const FEATURED = ['tiny-treads', 'firststrings', 'einfach'];
  const cards = document.getElementById('cards');
  if (cards) {
    cards.innerHTML = FEATURED.map(bySlug).map(p => `
      <article class="card">
        <a class="frame" href="${url(p)}" aria-label="${esc(p.title)}">
          <span class="zoom">${img(p.card || p.cover, p.title + ', ' + p.sub)}</span>
          <span class="label" aria-hidden="true">View project</span>
        </a>
        <h3><a href="${url(p)}"><span class="wipe" data-text="${esc(p.title)}">${esc(p.title)}</span></a></h3>
        <div class="spec"><b>${esc(p.spec[0])}</b><span>${esc(p.spec[1])}</span></div>
        <p>${esc(p.sub)}.</p>
        <a class="btn sec sm" href="${url(p)}">Explore<span class="sr"> ${esc(p.title)}</span></a>
      </article>`).join('');
    cards.querySelectorAll('.card').forEach((c, i) => {
      reveal(c.querySelector('.frame'), i * 0.12);
      addParallax(c.querySelector('.frame img'), 0.07);
    });
  }

  /* ---------- Figures count up once ---------- */
  const stats = document.querySelectorAll('.stat b[data-n]');
  document.querySelectorAll('.stat').forEach((s, i) => rise(s, i * 0.08));
  if (stats.length && !RM && 'IntersectionObserver' in window) {
    const so = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      so.unobserve(e.target);
      const el = e.target, n = +el.dataset.n, pad = el.textContent.length, t0 = performance.now();
      const step = t => {
        const k = Math.min(1, (t - t0) / 1100), v = Math.round(n * (1 - Math.pow(1 - k, 3)));
        el.textContent = String(v).padStart(pad, '0');
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }), { threshold: .6 });
    stats.forEach(s => so.observe(s));
  }

  /* ---------- Statements: words light up as the section scrolls ---------- */
  const stSec = document.querySelector('.statement');
  if (stSec) {
    const blocks = [...stSec.querySelectorAll('.st')].map(st => {
      const p = st.querySelector('p');
      const words = p.textContent.trim().split(/\s+/);
      p.innerHTML = words.map(w => `<span>${esc(w)}</span> `).join('');
      return { st, spans: [...p.children] };
    });
    addParallax(stSec.querySelector('.bg'), 0.12);
    addPin(stSec, prog => {
      const half = 1 / blocks.length;
      blocks.forEach((b, i) => {
        const local = (prog - i * half) / half;
        const active = i === blocks.length - 1 ? local >= 0 : local >= 0 && local < 1;
        b.st.classList.toggle('off', !active && !(i === 0 && prog === 0));
        const lit = RM ? b.spans.length : Math.round(Math.min(1, Math.max(0, local / 0.75)) * b.spans.length);
        b.spans.forEach((s, j) => s.classList.toggle('on', j < lit));
      });
    });
  }

  /* ---------- Process: one step per scroll ----------
     Desktop: the section is pinned. Each step gets a screen's worth of scrolling;
     the big image slides across and grows out of a rounded frame, the step's
     title flips up, and scrolling settles on the nearest step when you stop.
     Phones: the steps simply stack, image above text. */
  const proc = document.querySelector('.process');
  if (proc) {
    const steps = [...proc.querySelectorAll('.pc')];
    const figs = [...proc.querySelectorAll('.pf')];
    const items = [...proc.querySelectorAll('.psteps li')];
    const track = proc.querySelector('.ptrack');
    const count = proc.querySelector('.pcount');
    const bar = proc.querySelector('.bar i');
    const n = steps.length;
    const desktop = () => innerWidth > 900;
    const pad = k => String(k).padStart(2, '0');
    steps.forEach(s => splitWords(s.querySelector('h3')));
    if (!desktop()) steps.forEach(s => { watch(s.querySelector('h3')); reveal(s.querySelector('.mimg')); });

    let cur = -1;
    const show = i => {
      if (i === cur) return;
      cur = i;
      steps.forEach((s, k) => { s.classList.toggle('on', k === i); s.querySelector('h3').classList.toggle('in', k === i); });
      figs.forEach((f, k) => f.classList.toggle('on', k === i));
      items.forEach((li, k) => li.classList.toggle('on', k === i));
      track.style.transform = `translate3d(calc(${-i} * (100% + 24px)), 0, 0)`;
      if (count) count.textContent = `${pad(i + 1)} / ${pad(n)}`;
    };
    const stepTop = i => proc.getBoundingClientRect().top + scrollY + i * (proc.offsetHeight - innerHeight) / (n - 1);

    addPin(proc, p => {
      if (!desktop()) return;
      show(Math.min(n - 1, Math.round(p * (n - 1))));
      if (bar) bar.style.transform = `scaleX(${p.toFixed(3)})`;
    });

    // Click a step name to go to it
    items.forEach((li, k) => li.querySelector('button').addEventListener('click', () => {
      if (lenis) lenis.scrollTo(stepTop(k), { duration: 1.2 }); else scrollTo({ top: stepTop(k), behavior: RM ? 'auto' : 'smooth' });
    }));

    // When scrolling stops part-way between steps, settle on the nearest one
    if (lenis) {
      let idle;
      lenis.on('scroll', () => {
        clearTimeout(idle);
        idle = setTimeout(() => {
          if (!desktop()) return;
          const total = proc.offsetHeight - innerHeight;
          const p = -proc.getBoundingClientRect().top / total;
          if (p <= 0.02 || p >= 0.98) return;
          const target = stepTop(Math.round(p * (n - 1)));
          if (Math.abs(target - scrollY) > 4) lenis.scrollTo(target, { duration: 0.9 });
        }, 180);
      });
    }
  }

  /* ---------- Index of every project ---------- */
  const rows = document.getElementById('rows');
  if (rows) {
    rows.innerHTML = P.map((p, i) => `
      <a class="row" href="${url(p)}" data-i="${i}">
        ${img(p.card || p.cover, '', 'class="thumb"')}
        <div><div class="t"><span class="wipe" data-text="${esc(p.title)}">${esc(p.title)}</span></div><div class="d hide-lg">${esc(p.sub)}</div></div>
        <div class="d show-lg">${esc(p.sub)}</div>
        <div class="k">${esc(p.kind)}</div>
        <div class="y">${esc(p.year)}</div>
      </a>`).join('');
    rows.querySelectorAll('.row').forEach((r, i) => rise(r, Math.min(i, 6) * 0.05));
    const count = document.getElementById('count');
    if (count) count.textContent = `${P.length} projects from studio courses, team work and an internship.`;

    const peek = document.getElementById('peek');
    if (peek && matchMedia('(hover: hover) and (min-width: 761px)').matches) {
      const pi = peek.querySelector('img');
      let tx = 0, ty = 0, cx = 0, cy = 0, on = false, raf = 0;
      const loop = () => {
        cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
        peek.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0) rotate(${((tx - cx) * 0.04).toFixed(2)}deg)`;
        raf = on || Math.abs(tx - cx) > .5 ? requestAnimationFrame(loop) : 0;
      };
      rows.addEventListener('pointerover', e => {
        const row = e.target.closest('.row'); if (!row) return;
        const p = P[+row.dataset.i];
        const c = p.card || p.cover, s = src(c);
        if (pi.getAttribute('src') !== s) { pi.src = s; const fb = fallback(c); if (fb) pi.dataset.fb = fb; }
        on = true; peek.classList.add('on'); if (!raf) raf = requestAnimationFrame(loop);
      });
      rows.addEventListener('pointerleave', () => { on = false; peek.classList.remove('on'); });
      rows.addEventListener('pointermove', e => {
        tx = e.clientX + 24; ty = e.clientY - peek.offsetHeight / 2;
        if (tx + peek.offsetWidth > innerWidth - 12) tx = e.clientX - peek.offsetWidth - 24;
        if (!raf) raf = requestAnimationFrame(loop);
      });
    }
  }

  /* ---------- Made by hand: figures rise past the title at their own speed ---------- */
  const made = document.querySelector('.made');
  if (made) {
    const figs = [...made.querySelectorAll('figure')];
    figs.forEach((f, i) => reveal(f.querySelector('img'), (i % 4) * 0.08));
    addPin(made, p => {
      const vh = innerHeight;
      figs.forEach(f => {
        const d = +f.dataset.d || 1;
        f.style.transform = RM ? 'none' : `translate3d(0,${((0.5 - p) * d * vh * 1.6).toFixed(1)}px,0)`;
      });
    });
  }

  /* ---------- About and contact ---------- */
  lines(document.querySelector('.about .bio'), 2600);
  document.querySelectorAll('.lists li').forEach((li, i) => rise(li, (i % 8) * 0.04));
  addParallax(document.querySelector('.cta .bg'), 0.18);
})();
