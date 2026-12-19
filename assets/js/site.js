/* Shared behaviour: image paths, smooth scrolling, parallax, pinned sections,
   page transitions, text and image reveals, the marquee tape, and the footer.
   Used by every page. Timings and easings follow loketdesign.com. */
(() => {
  const html = document.documentElement;
  const ROOT = html.dataset.root || '';
  const CDN = 'https://mir-s3-cdn-cf.behance.net/';
  const DIRS = { m: 'project_modules/1400', c: 'projects/max_808', o: 'projects/original' };
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SITE = window.SITE || {};

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Images ---------- */
  // 'm/file.png|788' -> { k: 'm', file: 'file.png', h: 788 }
  const ref = r => { const [file, h] = r.slice(2).split('|'); return { k: r[0], file, h: +h || 0 }; };
  // Local copy in assets/img/ (default), or Behance only if localImages is switched off.
  const src = r => {
    const { k, file } = ref(r);
    if (SITE.localImages !== false) return ROOT + 'assets/img/' + k + '-' + file.replace(/\.\w+$/, '') + '.webp';
    return CDN + DIRS[k] + '_webp/' + file;
  };
  const fallback = r => SITE.localImages === false ? (({ k, file }) => CDN + DIRS[k] + '/' + file)(ref(r)) : '';
  const dims = (r, w) => { const { k, h } = ref(r); const W = w || (k === 'm' ? 1400 : 808); return h ? `width="${W}" height="${h}"` : ''; };
  const img = (r, alt = '', extra = '') => {
    const fb = fallback(r);
    return `<img src="${esc(src(r))}"${fb ? ` data-fb="${esc(fb)}"` : ''} alt="${esc(alt)}" ${dims(r)} loading="lazy" decoding="async" ${extra}>`;
  };
  addEventListener('error', e => {
    const t = e.target;
    if (t && t.tagName === 'IMG' && t.dataset.fb && t.src !== t.dataset.fb) t.src = t.dataset.fb;
  }, true);
  // Static images written in the HTML as <img data-ref="m/...">
  const hydrate = (scope = document) => scope.querySelectorAll('img[data-ref]').forEach(el => {
    const r = el.dataset.ref, fb = fallback(r);
    if (fb) el.dataset.fb = fb;
    el.src = src(r);
    el.removeAttribute('data-ref');
  });

  /* ---------- Smooth scrolling ---------- */
  const lenis = !RM && window.Lenis ? new window.Lenis({ lerp: 0.1, wheelMultiplier: 0.7, smoothWheel: true }) : null;
  if (lenis) html.classList.add('lenis');

  const plx = [], pins = [], ticks = [];
  let vh = innerHeight, vw = innerWidth, dirty = true, last = performance.now();
  const pointer = { x: 0, y: 0 };
  const addParallax = (el, depth, scale = 0) => { if (el) { plx.push({ el, d: depth, s: scale }); dirty = true; } };
  const addPin = (el, fn) => { if (el) { pins.push({ el, fn }); dirty = true; } };
  const onFrame = fn => { ticks.push(fn); };

  addEventListener('resize', () => { vh = innerHeight; vw = innerWidth; dirty = true; });
  addEventListener('scroll', () => { dirty = true; }, { passive: true });
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    pointer.x = e.clientX / vw - 0.5; pointer.y = e.clientY / vh - 0.5; dirty = true;
  }, { passive: true });

  const nav = document.querySelector('.nav');
  function update() {
    if (nav) nav.classList.toggle('solid', scrollY > 40);
    if (!RM) for (const p of plx) {
      const r = p.el.parentElement.getBoundingClientRect();
      if (r.bottom < -300 || r.top > vh + 300) continue;
      const off = r.top + r.height / 2 - vh / 2;
      p.el.style.transform = `translate3d(0,${(-off * p.d).toFixed(1)}px,0)` + (p.s ? ` scale(${1 + p.s})` : '');
    }
    for (const p of pins) {
      const r = p.el.getBoundingClientRect();
      const total = r.height - vh;
      p.fn(total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0, r, vh, vw);
    }
  }
  function frame(t) {
    if (lenis) lenis.raf(t);
    const dt = Math.min(64, t - last); last = t;
    if (dirty) { dirty = false; update(); }
    for (const fn of ticks) fn(dt, lenis ? lenis.velocity : 0);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- Text splitting ---------- */
  // Wrap every word in .w > .wi so it can flip up. Keeps <br> and inline elements.
  function splitWords(el) {
    if (el.dataset.split) return el.querySelectorAll('.wi');
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'w';
            const wi = document.createElement('span'); wi.className = 'wi'; wi.textContent = part;
            w.appendChild(wi); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR' && !n.classList.contains('w')) walk(n);
      });
    };
    walk(el);
    el.dataset.split = '1';
    el.classList.add('fx');
    const words = el.querySelectorAll('.wi');
    words.forEach((w, i) => w.style.setProperty('--d', Math.min(1.5, 0.8 + i * 0.1).toFixed(2) + 's'));
    return words;
  }
  // Break a paragraph into masked lines by measuring where words wrap.
  function splitLines(el) {
    const text = el.textContent.trim().replace(/\s+/g, ' ');
    el.innerHTML = text.split(' ').map(w => `<span class="tw">${esc(w)}</span>`).join(' ');
    const lines = [];
    let top = null;
    el.querySelectorAll('.tw').forEach(s => {
      const t = Math.round(s.offsetTop);
      if (t !== top) { lines.push([]); top = t; }
      lines[lines.length - 1].push(s.textContent);
    });
    el.innerHTML = lines.map((l, i) => `<span class="ln"><span class="lni" style="--dl:${(i * 0.06).toFixed(2)}s">${esc(l.join(' '))}</span></span>`).join('');
    el.classList.add('lines');
    el.dataset.text = text;
  }
  const unsplitLines = el => { if (el.dataset.text) { el.textContent = el.dataset.text; el.classList.remove('lines'); } };

  /* ---------- Reveals ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px' }) : null;
  const watch = el => { if (RM || !io) el.classList.add('in'); else io.observe(el); };

  // Image reveal: inset size and travel are capped so very tall images behave too.
  const reveal = (el, delay = 0) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--iy', Math.min(r.height * 0.1, 90).toFixed(0) + 'px');
    el.style.setProperty('--ix', Math.min(r.width * 0.1, 120).toFixed(0) + 'px');
    el.style.setProperty('--ty', Math.min(r.height * 0.2, 140).toFixed(0) + 'px');
    if (delay) el.style.setProperty('--dl', delay + 's');
    el.classList.add('rv');
    watch(el);
  };
  const flip = el => { if (el) { splitWords(el); watch(el); } };
  // Wait for the web font so lines are measured with the final letter widths.
  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  const lines = (el, after = 1600) => {
    if (!el || RM) return;
    el.style.visibility = 'hidden';
    fontsReady.then(() => {
      el.classList.remove('in'); splitLines(el); el.style.visibility = '';
      requestAnimationFrame(() => watch(el));
      setTimeout(() => unsplitLines(el), after);
    });
  };
  const rise = (el, delay = 0) => { if (el) { el.classList.add('rise'); if (delay) el.style.setProperty('--dl', delay + 's'); watch(el); } };

  /* ---------- Page transitions ---------- */
  const arrive = () => requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove('entering')));
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', arrive); else arrive();
  setTimeout(() => html.classList.remove('entering'), 1500); // safety net
  addEventListener('pageshow', e => { if (e.persisted) { html.classList.remove('leaving', 'entering'); if (lenis) lenis.start(); } });

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = a.getAttribute('href');
    // In-page anchors scroll smoothly
    if (href.startsWith('#')) {
      const target = href.length > 1 && document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 }); else target.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
      history.replaceState(null, '', href);
      return;
    }
    // Other pages on this site fade out first
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || /^(mailto|tel):/.test(href)) return;
    if (url.pathname === location.pathname && url.hash) return;
    if (RM) return;
    e.preventDefault();
    if (lenis) lenis.stop();
    html.classList.add('leaving');
    setTimeout(() => { location.href = url.href; }, 600);
  });

  /* ---------- Marquee tape: drifts on its own, runs faster as you scroll ---------- */
  const tapes = [...document.querySelectorAll('.tape')].map(t => {
    const track = t.querySelector('.tape-track');
    const first = track.firstElementChild;
    return { track, first, x: 0, dir: +(t.dataset.dir || -1), boost: 0 };
  });
  if (tapes.length && !RM) onFrame((dt, vel) => {
    for (const t of tapes) {
      const w = t.first.offsetWidth;
      if (!w) continue;
      t.boost += (Math.min(40, Math.abs(vel)) - t.boost) * 0.08;
      t.x += t.dir * (0.06 + t.boost * 0.05) * dt;
      if (t.x <= -w) t.x += w;
      if (t.x > 0) t.x -= w;
      t.track.style.transform = `translate3d(${t.x.toFixed(1)}px,0,0)`;
    }
  });

  /* ---------- Footer and contact links ---------- */
  const projects = window.PROJECTS || [];
  const fw = document.getElementById('foot-work');
  if (fw) fw.innerHTML = projects.map(p => `<li><a href="${ROOT}work/${esc(p.slug)}/">${esc(p.title)}</a></li>`).join('');
  const fe = document.getElementById('foot-else');
  if (fe) {
    const items = [['Behance', SITE.behance], ['GitHub', SITE.github], ['LinkedIn', SITE.linkedin]].filter(x => x[1]);
    if (SITE.email) items.unshift(['Email', 'mailto:' + SITE.email]); // opens the visitor's mail app; the address itself isn't shown
    fe.innerHTML = items.map(([t, u]) => `<li><a href="${esc(u)}" ${u.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${esc(t)}</a></li>`).join('');
  }
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
  document.querySelectorAll('[data-contact]').forEach(a => {
    a.href = SITE.email ? 'mailto:' + SITE.email : SITE.behance;
    if (!SITE.email) { a.target = '_blank'; a.rel = 'noopener'; }
  });
  // Headings marked data-flip in the HTML flip up when they scroll into view
  document.querySelectorAll('[data-flip]').forEach(flip);
  document.querySelectorAll('[data-rise]').forEach(el => rise(el));

  hydrate();

  window.IK = { ROOT, RM, esc, ref, src, fallback, img, hydrate, reveal, flip, lines, rise, splitWords, watch, addParallax, addPin, onFrame, pointer, lenis, refresh: () => { dirty = true; } };
})();
