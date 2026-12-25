/* Stellas kit v1: поведение богатого урока (data-rich): первый экран, появление блоков, картина с предметами, схемы,
   сцены диалогов, всплеск за верный ответ. Разметку собирает scripts/rich.ts. Без скрипта всё видно и читается.
   Урок добавляет своё в media/design.js через window.LX: gsap, calm, burst(x, y), enter(элемент, функция), tab(ключ, функция). */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap;
  const gsap = window.gsap;
  const ui = (s, ...a) => (window.LX_EN?.[s] ?? s).replace(/\{(\d)\}/g, (_, n) => a[n]);
  const say = (t) => window.LessonKit?.speak(t);
  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };
  const phone = matchMedia('(max-width: 699px)');

  /* ---------- появление: функция срабатывает один раз, когда элемент доехал до экрана ---------- */
  const waiting = new Map();
  const io = new IntersectionObserver((list) => {
    const ready = list.filter((e) => e.isIntersecting).map((e) => e.target);
    ready.forEach((el, i) => { io.unobserve(el); const f = waiting.get(el); waiting.delete(el); f?.(el, i); });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  const enter = (el, f) => { waiting.set(el, f); io.observe(el); };
  const CLEAR = 'transform,opacity,visibility,clipPath';
  /* блоки входят с шагом 50 мс: спрятать до экрана, показать по мере прокрутки */
  function reveal(list, from = {}) {
    if (calm) return;
    list.forEach((el) => {
      gsap.set(el, { y: 26, autoAlpha: 0, ...from });
      enter(el, (x, i) => gsap.to(x, { y: 0, x: 0, scale: 1, rotation: 0, autoAlpha: 1, duration: 0.5, delay: i * 0.05, ease: 'power3.out', clearProps: CLEAR }));
    });
  }

  /* ---------- первый экран: предметы сцены собираются один раз, дальше лёгкий параллакс ---------- */
  function hero() {
    const box = $('.lx-hero');
    const scene = $('.lx-scene', box);
    if (!scene) return;
    $$('svg[data-phone]', scene).forEach((svg) => {
      /* data-phone="x y w h": на телефоне сцена показывает свой кусок крупно */
      const wide = svg.getAttribute('viewBox');
      const set = () => svg.setAttribute('viewBox', phone.matches ? svg.dataset.phone : wide);
      phone.addEventListener('change', set); set();
    });
    new IntersectionObserver(([e]) => scene.classList.toggle('is-away', !e.isIntersecting)).observe(scene);
    if (calm) return;
    const FROM = { drop: { y: -160 }, rise: { y: 160 }, left: { x: -200 }, right: { x: 200 }, pop: { scale: 0.2, transformOrigin: '50% 60%' }, swing: { rotation: -14, transformOrigin: '50% 0%' }, fade: {} };
    const tl = gsap.timeline({ onComplete: parallax });
    const marked = $$('[data-in]', scene);
    marked.forEach((el, i) => {
      const [kind, t] = el.dataset.in.split(' ');
      tl.from(el, { ...(FROM[kind] || FROM.rise), opacity: 0, duration: 0.7, ease: kind === 'pop' || kind === 'drop' ? 'back.out(1.5)' : 'power3.out', clearProps: CLEAR }, t ? Number(t) : i * 0.06);
    });
    tl.from($$('.lx-hero__body > *', box), { y: 22, opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out', clearProps: CLEAR }, 0.25);
    LX.hero = tl;
    function parallax() {
      const layers = $$('[data-depth]', scene).map((el) => ({ d: Number(el.dataset.depth) || 1, x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power2.out' }), y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power2.out' }) }));
      if (!layers.length) return;
      let px = 0; let sy = 0;
      const go = () => layers.forEach((l) => { l.x(-px * l.d * 7); l.y(sy * l.d * 9); });
      if (matchMedia('(hover: hover)').matches) box.addEventListener('pointermove', (e) => { px = (e.clientX / innerWidth - 0.5) * 2; go(); });
      window.ScrollTrigger?.create({ trigger: box, start: 'top top', end: 'bottom top', onUpdate: (s) => { sy = s.progress; go(); } });
    }
  }

  /* ---------- линии схем: считаются по местам блоков, поэтому стоят верно на любой ширине ---------- */
  const rel = (el, root) => { const a = el.getBoundingClientRect(); const b = root.getBoundingClientRect(); return { l: a.left - b.left, t: a.top - b.top, r: a.right - b.left, b: a.bottom - b.top, x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2, w: a.width, h: a.height }; };
  const smooth = (p) => p.reduce((d, [x, y], i) => {
    if (!i) return `M${x} ${y}`;
    const [px, py] = p[i - 1];
    return Math.abs(x - px) >= Math.abs(y - py) ? `${d}C${(px + x) / 2} ${py} ${(px + x) / 2} ${y} ${x} ${y}` : `${d}C${px} ${(py + y) / 2} ${x} ${(py + y) / 2} ${x} ${y}`;
  }, '');
  function link(a, b, side) {
    const G = 7;
    if (side) { const s = side === 'l' ? -1 : 1; const x1 = s < 0 ? a.l : a.r; const x2 = s < 0 ? b.r : b.l; return `M${x1 + s * G} ${a.y}C${(x1 + x2) / 2} ${a.y} ${(x1 + x2) / 2} ${b.y} ${x2 - s * G} ${b.y}`; }
    const row = Math.min(a.b, b.b) - Math.max(a.t, b.t) > Math.min(a.h, b.h) * 0.4;
    if (row) { const s = b.x > a.x ? 1 : -1; const y = a.py ?? a.y; const y2 = b.py ?? b.y; return `M${(s > 0 ? a.r : a.l) + s * 3} ${y}C${(a.x + b.x) / 2} ${y} ${(a.x + b.x) / 2} ${y2} ${(s > 0 ? b.l : b.r) - s * 5} ${y2}`; }
    const y1 = a.b + 4; const y2 = b.t - 7; const m = (y1 + y2) / 2;
    return `M${a.x} ${y1}C${a.x} ${m} ${b.x} ${m} ${b.x} ${y2}`;
  }
  function draw(root) {
    const line = $(':scope > .lx-line', root);
    if (!line || !root.offsetWidth) return [];
    line.replaceChildren();
    line.setAttribute('viewBox', `0 0 ${root.offsetWidth} ${root.offsetHeight}`);
    const paths = [];
    const add = (d, arrow, cls = '') => {
      const p = svgEl('path', { d, class: `lx-line__p ${cls}`, pathLength: 1 });
      line.append(p); paths.push(p);
      if (arrow) { const len = p.getTotalLength(); const e = p.getPointAtLength(len); const q = p.getPointAtLength(Math.max(0, len - 6)); const a = (Math.atan2(e.y - q.y, e.x - q.x) * 180) / Math.PI; line.append(svgEl('path', { d: 'M-10 -7L2 0L-10 7Z', class: 'lx-line__a', transform: `translate(${e.x} ${e.y}) rotate(${a})` })); }
      return p;
    };
    if (root.matches('.lx-route')) {
      const pts = $$('[data-dot]', root).map((d) => { const r = rel(d, root); return [r.x, r.y]; });
      const d = smooth(pts);
      line.append(svgEl('path', { d, class: 'lx-line__base' }));
      root._track = add(d, false);
    } else if (root.matches('.lx-ana')) {
      if (getComputedStyle(root).getPropertyValue('--leaders').trim() !== '0') $$('li[data-for]', root).forEach((li) => {
        const pin = $(`.lx-pin[data-pin="${li.dataset.for}"]`, root); if (!pin) return;
        const a = rel($('.lx-ana__n', li), root); const b = rel(pin, root); const left = a.x < b.x;
        const x1 = left ? a.r + 4 : a.l - 4;
        const box = rel($('.lx-ana__obj', root), root); const bend = left ? box.l - 14 : box.r + 14;
        const start = left ? Math.max(x1, rel(li, root).r + 2) : Math.min(x1, a.l - 4);
        add(`M${start} ${a.y}L${bend} ${a.y}L${b.x + (left ? -b.w / 2 : b.w / 2)} ${b.y}`, false).dataset.for = li.dataset.for;
      });
    } else {
      const by = (id) => $(`[data-id="${id}"]`, root);
      const info = (el) => { const r = rel(el, root); const pic = $('.lx-n__pic', el); if (pic && el.matches('.lx-n')) { const q = rel(pic, root); r.py = q.y; } return r; };
      $$('[data-to]', root).forEach((a) => a.dataset.to.split(' ').forEach((id) => {
        const b = by(id); if (!b) return;
        const side = root.matches('.lx-map') && getComputedStyle(root).getPropertyValue('--sides').trim() === '1' ? b.dataset.side : '';
        add(link(info(a), info(b), side), !root.matches('.lx-map'));
      }));
    }
    return paths;
  }
  const LINED = '.lx-route, .lx-flow, .lx-map, .lx-ana';
  const ro = new ResizeObserver((list) => list.forEach((e) => { if (e.target.offsetWidth) { if (e.target.matches('.lx-ana')) pins(e.target); draw(e.target); } }));

  /* ---------- схемы оживают при появлении ---------- */
  const strokes = (list, tl, at = 0, step = 0.18) => list.forEach((p, i) => tl.fromTo(p, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45, ease: 'power1.inOut', onComplete: () => { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; } }, at + i * step));
  const POP = { scale: 0.55, autoAlpha: 0, duration: 0.5, ease: 'back.out(1.8)', clearProps: CLEAR };
  const RISE = { y: 20, autoAlpha: 0, duration: 0.45, ease: 'power3.out', clearProps: CLEAR };
  const PLAY = {
    route(el, tl) {
      const r = $('.lx-route', el); const n = $$('.lx-stop', r).length; const p = r._track; const mover = $('.lx-mover', r); const T = 0.5 * n;
      if (p) tl.fromTo(p, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: T, ease: 'none', onComplete: () => { p.style.strokeDasharray = ''; } }, 0.1);
      $$('.lx-stop', r).forEach((s, i) => tl.from($('.lx-stop__pic', s), POP, 0.1 + (i * T) / Math.max(1, n - 1)).from($('.lx-n__t', s), RISE, 0.2 + (i * T) / Math.max(1, n - 1)));
      if (mover && p) tl.fromTo(mover, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.1).to(mover, { motionPath: { path: p, align: p, alignOrigin: [0.5, 0.92] }, duration: T, ease: 'none' }, 0.1).to(mover, { autoAlpha: 0, scale: 0.5, duration: 0.3 }, T + 0.4);
    },
    flow(el, tl) {
      const steps = $$('.lx-n, .lx-fork__q, .lx-fork__l', el); const lines = $$('.lx-line__p, .lx-ringline path[pathLength]', el);
      steps.forEach((s, i) => tl.from(s, s.matches('.lx-n') ? POP : RISE, i * 0.2));
      strokes(lines, tl, 0.25, 0.2);
      const tips = $$('.lx-line__a, .lx-tip-arrow, .lx-flow__again', el); if (tips.length) tl.from(tips, { autoAlpha: 0, duration: 0.25, stagger: 0.2, clearProps: CLEAR }, 0.55);
    },
    scale(el, tl) {
      const box = $('[data-scale]', el);
      tl.from($$('.lx-scale__h', box), RISE, 0).from($$('.lx-scale__i', box), { ...RISE, stagger: 0.07 }, 0.15);
      const w = $$('.lx-bal__w', box); tl.from(w, { y: -150, autoAlpha: 0, duration: 0.45, stagger: 0.09, ease: 'bounce.out', clearProps: CLEAR }, 0.2);
      box._swing?.(0, 0); tl.call(() => box._swing?.(), null, 0.3 + w.length * 0.09);
    },
    map(el, tl) { tl.from($('.lx-map__c', el), POP, 0); strokes($$('.lx-line__p', el), tl, 0.25, 0.1); tl.from($$('.lx-map__b', el), { ...POP, stagger: 0.1 }, 0.4).from($$('.lx-map__b li', el), { ...RISE, y: 10, stagger: 0.03 }, 0.7); },
    timeline(el, tl) { $$('.lx-time > li', el).forEach((li, i) => tl.from($('.lx-time__dot', li), POP, i * 0.22).from([$('.lx-time__at', li), $('.lx-time__b', li)], RISE, 0.1 + i * 0.22)); tl.fromTo($('.lx-time', el), { '--draw': 0 }, { '--draw': 1, duration: 0.25 * $$('.lx-time > li', el).length, ease: 'none' }, 0); },
    compare(el, tl) { tl.from($('.lx-cmp__h--l', el), { ...RISE, y: 0, x: -50 }, 0).from($('.lx-cmp__h--r', el), { ...RISE, y: 0, x: 50 }, 0.08); $$('.lx-cmp__row', el).forEach((r, i) => tl.from(r, RISE, 0.25 + i * 0.12)); },
    anatomy(el, tl) { tl.from($('.lx-ana__obj', el), { y: 40, rotation: -2.5, autoAlpha: 0, duration: 0.6, ease: 'power3.out', clearProps: CLEAR }, 0).from($$('.lx-pin', el), { ...POP, stagger: 0.08 }, 0.45).from($$('.lx-ana li', el), { ...RISE, stagger: 0.08 }, 0.5); strokes($$('.lx-line__p', el), tl, 0.6, 0.08); },
    meter(el, tl) { const m = $('[data-meter]', el); tl.from($$('.lx-meter__end', m), RISE, 0).from($$('.lx-meter__m', m), { ...RISE, stagger: 0.12 }, 0.15); m._set?.(0); $$('.lx-meter__m', m).forEach((_, i) => tl.call(() => m._set?.(i), null, 0.4 + i * 0.22)); },
  };
  function diagrams(panel) {
    $$(LINED, panel).forEach((r) => { if (r._on) return; r._on = true; if (r.matches('.lx-ana')) pins(r); draw(r); ro.observe(r); });
    if (calm) return;
    $$('.lx-dia', panel).forEach((el) => {
      if (el._on) return; el._on = true;
      gsap.set(el, { autoAlpha: 0 });
      enter(el, () => { gsap.set(el, { clearProps: 'opacity,visibility' }); const tl = gsap.timeline(); const cap = $('figcaption', el); if (cap) tl.from(cap, RISE, 0); PLAY[el.dataset.dia]?.(el, tl); });
    });
  }

  /* весы: гиря снимается и кладётся обратно, коромысло ищет новое равновесие */
  function scales() {
    $$('[data-scale]').forEach((box) => {
      const beam = $('.lx-bal__beam', box); const L = $('.lx-bal__pan--l', box); const R = $('.lx-bal__pan--r', box);
      const btns = $$('.lx-scale__i', box);
      const now = { t: 0 };
      const paint = () => {
        const a = (now.t * Math.PI) / 180;
        beam.setAttribute('transform', `rotate(${now.t} 320 74)`);
        L.setAttribute('transform', `translate(${320 - 216 * Math.cos(a)} ${74 - 216 * Math.sin(a)})`);
        R.setAttribute('transform', `translate(${320 + 216 * Math.cos(a)} ${74 + 216 * Math.sin(a)})`);
      };
      box._swing = (to, d = 1.6) => {
        const sum = (k) => btns.filter((b) => b.dataset.w[0] === k && b.getAttribute('aria-pressed') === 'true').reduce((s, b) => s + Number(b.dataset.v), 0);
        const t = to ?? Math.max(-11, Math.min(11, (sum('r') - sum('l')) * 2.6));
        if (calm || !d) { now.t = t; paint(); return; }
        gsap.to(now, { t, duration: d, ease: 'elastic.out(1, .4)', onUpdate: paint, overwrite: true });
      };
      btns.forEach((b) => b.addEventListener('click', () => {
        const on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', String(on));
        $(`.lx-bal__w[data-w="${b.dataset.w}"]`, box).classList.toggle('is-off', !on);
        box._swing();
      }));
      box._swing(undefined, 0);
    });
  }

  /* анатомия: номера стоят на местах data-point рисунка, нажатие связывает номер, место и строку */
  function pins(box) {
    const obj = $('.lx-ana__obj', box);
    $$('li[data-for]', box).forEach((li, i) => {
      const at = $(`[data-point="${li.dataset.for}"]`, obj);
      if (!at) return;
      let pin = $(`.lx-pin[data-pin="${li.dataset.for}"]`, obj);
      if (!pin) { pin = document.createElement('button'); pin.type = 'button'; pin.className = 'lx-pin'; pin.dataset.pin = li.dataset.for; pin.textContent = String(i + 1); pin.setAttribute('aria-hidden', 'true'); pin.tabIndex = -1; obj.append(pin); }
      const r = rel(at, obj);
      const side = at.dataset.pinAt || (r.x < obj.offsetWidth / 2 ? 'l' : 'r');
      const x = side === 'l' ? r.l - 13 : side === 'r' ? r.r + 13 : r.x; const y = side === 't' ? r.t : side === 'b' ? r.b : r.y;
      pin.style.left = `${(100 * Math.max(4, Math.min(obj.offsetWidth - 4, x))) / obj.offsetWidth}%`; pin.style.top = `${(100 * Math.max(12, Math.min(obj.offsetHeight - 12, y))) / obj.offsetHeight}%`;
    });
  }
  function anatomies() {
    $$('[data-ana]').forEach((box) => {
      const pick = (id, speak) => {
        $$('li[data-for], .lx-pin, .lx-line__p', box).forEach((x) => x.classList.toggle('is-on', (x.dataset.for || x.dataset.pin) === id));
        $$('[data-point]', box).forEach((x) => x.classList.toggle('is-on', x.dataset.point === id));
        const li = $(`li[data-for="${id}"]`, box);
        if (speak) say($('b', li).textContent);
        if (!calm) { gsap.fromTo($(`.lx-pin[data-pin="${id}"]`, box), { scale: 1.7 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' }); gsap.fromTo($$(`[data-point="${id}"]`, box), { scale: 1.05, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.5, ease: 'power2.out', clearProps: 'transform' }); }
      };
      box.addEventListener('click', (e) => {
        const li = e.target.closest('li[data-for]'); const pin = e.target.closest('.lx-pin'); const at = e.target.closest('[data-point]');
        const id = pin?.dataset.pin || li?.dataset.for || (at && $(`li[data-for="${at.dataset.point}"]`, box) ? at.dataset.point : '');
        if (id) pick(id, !e.target.closest('[data-say]'));
      });
    });
  }

  /* шкала: стрелка переезжает на ступень */
  function meters() {
    $$('[data-meter]').forEach((m) => {
      const marks = $$('.lx-meter__m', m); const n = marks.length;
      m._set = (i) => { m.style.setProperty('--v', String(i / (n - 1))); m.style.setProperty('--at', String(i)); marks.forEach((b, k) => { b.classList.toggle('is-on', k === i); b.classList.toggle('is-past', k < i); }); };
      marks.forEach((b, i) => b.addEventListener('click', () => m._set(i)));
      m._set(n - 1);
    });
  }

  /* ---------- картина: предметы называют себя, игра “найди” ---------- */
  function picture() {
    const box = $('[data-bild]');
    if (!box) return;
    const wrap = $('.lx-bild__wrap', box); const view = $('.lx-bild__view', box); const svg = $('svg', view);
    const task = $('.lx-bild__task', box); const count = $('.lx-bild__count b', box); const play = $('[data-bild-game]', box);
    const chips = $$('[data-bild-word]', box); const words = chips.map((c) => c.dataset.bildWord);
    const chip = (w) => chips.find((c) => c.dataset.bildWord === w);
    const found = new Set(); let game = null;
    const [bx, by, bw, bh] = svg.getAttribute('viewBox').split(/[\s,]+/).map(Number);
    const split = Number(box.dataset.split) || 0;
    /* на телефоне сцена делится на две части, каждая крупная и видна целиком */
    let second = null;
    const layout = () => {
      if (split && phone.matches) {
        svg.setAttribute('viewBox', `${bx} ${by} ${split - bx} ${bh}`);
        if (!second) { second = view.cloneNode(true); second.classList.add('lx-bild__view--2'); view.after(second); }
        $('svg', second).setAttribute('viewBox', `${split} ${by} ${bx + bw - split} ${bh}`);
      } else { svg.setAttribute('viewBox', `${bx} ${by} ${bw} ${bh}`); second?.remove(); second = null; }
      arm(); hide();
    };
    /* предмет может попасть в обе половины: берём ту, где он виден целиком */
    const spots = (w) => $$('.lx-bild__view', wrap).flatMap((v) => $$(`[data-word="${CSS.escape(w)}"]`, v).map((el) => ({ el, r: rel(el, wrap), v: rel(v, wrap) }))).filter(({ r, v }) => r.x > v.l && r.x < v.r && r.y > v.t && r.y < v.b);
    const arm = () => $$('[data-word]', wrap).forEach((el) => { const c = chip(el.dataset.word); if (!c) return; el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0'); el.setAttribute('aria-label', c.dataset.say); el.classList.toggle('is-found', found.has(el.dataset.word)); });
    const tag = document.createElement('div'); tag.className = 'lx-bild__tag'; tag.hidden = true; wrap.append(tag);
    const ring = document.createElement('i'); ring.className = 'lx-bild__ring'; ring.hidden = true; wrap.append(ring);
    const hide = () => { tag.hidden = ring.hidden = true; ring.classList.remove('is-hint'); };
    const frame = (w) => {
      const s = spots(w)[0]; if (!s) return null;
      const g = 8; const l = Math.max(0, s.r.l - g); const t = Math.max(0, s.r.t - g); const r = Math.min(wrap.offsetWidth, s.r.r + g); const b = Math.min(s.v.b, s.r.b + g);
      Object.assign(ring.style, { left: `${l}px`, top: `${t}px`, width: `${r - l}px`, height: `${b - t}px` }); ring.hidden = false;
      return s;
    };
    const name = (w) => {
      const s = frame(w); if (!s) return;
      const c = chip(w); tag.replaceChildren($('b', c).cloneNode(true), Object.assign(document.createElement('span'), { textContent: c.dataset.ru })); tag.hidden = false;
      const x = Math.max(6, Math.min(wrap.offsetWidth - tag.offsetWidth - 6, s.r.x - tag.offsetWidth / 2)); const top = s.r.t - tag.offsetHeight - 16;
      tag.style.left = `${x}px`; tag.style.top = `${top < 4 ? Math.min(wrap.offsetHeight - tag.offsetHeight - 4, s.r.b + 14) : top}px`;
      if (!calm) { gsap.fromTo(tag, { scale: 0.7, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.3, ease: 'back.out(2)' }); gsap.fromTo(s.el, { scale: 1.09, transformOrigin: '50% 60%' }, { scale: 1, duration: 0.5, ease: 'back.out(3)', clearProps: 'transform' }); }
    };
    const mark = (w) => { found.add(w); chip(w).classList.add('is-found'); arm(); count.textContent = String(found.size); };
    const line = (html) => { task.replaceChildren(...html); };
    const span = (t, cls = '') => Object.assign(document.createElement('span'), { textContent: t, className: cls });
    const ask = () => {
      const w = game.left[0]; hide(); game.miss = 0;
      const b = $('b', chip(w)).cloneNode(true); const again = document.createElement('button'); again.type = 'button'; again.className = 'lx-bild__say'; again.dataset.say = chip(w).dataset.say; again.setAttribute('aria-label', ui('Послушать слово')); again.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
      line([span(ui('Найди:')), b, again]); say(chip(w).dataset.say);
      if (!calm) gsap.from(task.children, { y: 10, autoAlpha: 0, duration: 0.3, stagger: 0.05, clearProps: CLEAR });
    };
    const stop = () => { game = null; box.classList.remove('is-game'); play.textContent = ui('Играть: найди предмет'); };
    const tap = (w, x, y) => {
      if (!chip(w)) return;
      if (!game) { mark(w); name(w); say(chip(w).dataset.say); return; }
      if (w === game.left[0]) {
        if (!game.miss) game.first++;
        mark(w); name(w); LX.burst(x, y); game.left.shift();
        if (game.left.length) setTimeout(() => game && ask(), calm ? 60 : 900);
        else { const t = ui('Всё найдено! С первого раза: {0} из {1}.', game.first, words.length); stop(); line([span(t)]); }
        return;
      }
      game.miss++;
      line([span(`${ui('Это')} ${chip(w).dataset.say}.`), span(`${ui('Найди:')} ${chip(game.left[0]).dataset.say}`, 'is-again')]);
      if (!calm) gsap.fromTo(wrap, { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, .3)', clearProps: 'transform' });
      if (game.miss >= 2) { frame(game.left[0]); ring.classList.add('is-hint'); line([span(ui('Подсказка: смотри туда, где мигает рамка.')), span(chip(game.left[0]).dataset.say, 'is-again')]); }
    };
    wrap.addEventListener('click', (e) => { const el = e.target.closest('[data-word]'); if (el) tap(el.dataset.word, e.clientX, e.clientY); else if (!game) hide(); });
    wrap.addEventListener('keydown', (e) => { const el = e.target.closest?.('[data-word]'); if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const r = el.getBoundingClientRect(); tap(el.dataset.word, r.left + r.width / 2, r.top + r.height / 2); } });
    chips.forEach((c) => c.addEventListener('click', () => { const w = c.dataset.bildWord; if (game) return; mark(w); const s = spots(w)[0]; if (s && phone.matches) s.el.closest('.lx-bild__view').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); name(w); }));
    play.addEventListener('click', () => {
      if (game) { stop(); hide(); line([span(ui('Нажимай на предметы: они назовут себя.'))]); return; }
      const left = words.slice(); for (let i = left.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [left[i], left[j]] = [left[j], left[i]]; }
      found.clear(); chips.forEach((c) => c.classList.remove('is-found')); count.textContent = '0'; arm();
      game = { left, first: 0, miss: 0 }; box.classList.add('is-game'); play.textContent = ui('Закончить игру'); ask();
    });
    phone.addEventListener('change', layout); addEventListener('resize', hide); layout();
    /* для автопроверки: пройти игру верными нажатиями */
    box._solve = async () => { play.click(); while (game) { const s = spots(game.left[0])[0]; if (!s) throw new Error(`предмет ${game.left[0]} не виден`); s.el.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 50, clientY: 300 })); await new Promise((r) => setTimeout(r, calm ? 90 : 950)); } return found.size; };
  }

  /* ---------- сцена диалога: кто говорит, тот выходит вперёд ---------- */
  function stages() {
    const talk = (stage, who) => $$('.lx-stage__p', stage).forEach((p) => {
      const on = p.dataset.who === String(who); p.classList.toggle('is-talk', on);
      if (on && !calm) gsap.fromTo($('.lx-pic', p), { y: -9, rotation: p.matches('.lx-stage__p--me') ? 2 : -2 }, { y: 0, rotation: 0, duration: 0.6, ease: 'elastic.out(1, .4)' });
    });
    $$('.lx-dlg--stage').forEach((b) => talk($('.lx-stage', b), $('.lx-msg', b).dataset.who));
    addEventListener('lx:line', ({ detail: d }) => { const st = d.box && $('.lx-stage', d.box); if (st) talk(st, d.line ? d.line.dataset.who : d.side === 'me' ? 1 : 0); });
  }

  /* ---------- всплеск из предметов темы ---------- */
  const PICS = JSON.parse($('#lx-burst')?.textContent || '[]');
  function burst(x, y, { pics = PICS, n = 12 } = {}) {
    if (calm || !pics.length) return;
    const fx = document.createElement('div'); fx.className = 'lx-burst'; fx.setAttribute('aria-hidden', 'true'); document.body.append(fx);
    const tl = gsap.timeline({ onComplete: () => fx.remove() });
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i'); p.innerHTML = pics[i % pics.length]; p.style.left = `${x}px`; p.style.top = `${y}px`; fx.append(p);
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.5; const d = 70 + Math.random() * 100;
      tl.fromTo(p, { x: 0, y: 0, scale: 0, rotation: 0 }, { x: Math.cos(a) * d, y: Math.sin(a) * d - 50, scale: 0.7 + Math.random() * 0.5, rotation: Math.random() * 160 - 80, duration: 0.5, ease: 'power3.out' }, 0).to(p, { y: '+=170', opacity: 0, rotation: '+=60', duration: 0.7, ease: 'power1.in' }, 0.42);
    }
  }
  let last = [innerWidth / 2, innerHeight / 2];
  addEventListener('pointerdown', (e) => { last = [e.clientX, e.clientY]; }, { passive: true, capture: true });
  addEventListener('lx:answer', ({ detail: d }) => {
    if (!d.ok) return;
    const r = d.el.getBoundingClientRect(); const near = last[0] >= r.left - 40 && last[0] <= r.right + 40 && last[1] >= r.top - 80 && last[1] <= r.bottom + 80;
    burst(...(near ? last : [r.left + r.width / 2, Math.min(innerHeight - 160, Math.max(120, r.top + r.height / 2))]));
  });

  /* ---------- вкладки: блоки входят при первом открытии ---------- */
  const tabFns = {};
  const REVEAL = { woerter: '.lx-group, .lx-card', saetze: '.lx-way__step', uebung: '.lx-tasks > *', merkzettel: '.lx-sheet li', argumente: '.lx-thesis, .lx-args__row, .lx-links__box, .lx-model__part' };
  const seen = new Set();
  function open(key, panel) {
    diagrams(panel); if (seen.has(key)) return; seen.add(key);
    (tabFns[key] || []).forEach((f) => f(panel));
    if (calm) return;
    const pic = $('.lx-top__pic', panel); if (pic) gsap.from(pic, { scale: 0.6, rotation: -12, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.8)', delay: 0.1, clearProps: CLEAR });
    if (REVEAL[key]) reveal($$(REVEAL[key], panel).filter((x) => !x.hidden));
    if (key === 'geschichte') $$('.lx-frame', panel).forEach((f, i) => {
      const [art, text] = [$('.lx-frame__art', f), $('p', f)]; gsap.set(f, { autoAlpha: 0 });
      enter(f, () => { gsap.set(f, { clearProps: 'opacity,visibility' }); gsap.timeline().from(art, { clipPath: i % 2 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', duration: 0.65, ease: 'power3.inOut', clearProps: 'clipPath' }).from(art.firstElementChild, { scale: 1.14, duration: 0.9, ease: 'power2.out', clearProps: 'transform' }, 0).from(text, { y: 18, autoAlpha: 0, duration: 0.45, ease: 'power3.out', clearProps: CLEAR }, 0.35); });
    });
    if (key === 'bild') { const v = $('.lx-bild__view', panel); gsap.from(v, { scale: 0.96, autoAlpha: 0, duration: 0.5, ease: 'power3.out', clearProps: CLEAR }); gsap.from($$('[data-word]', v), { scale: 0.6, opacity: 0, transformOrigin: '50% 100%', duration: 0.5, stagger: 0.05, delay: 0.25, ease: 'back.out(1.6)', clearProps: CLEAR }); }
  }

  /* лист итога и переход к шагу разговора */
  function small() {
    const sec = $('[data-section="merkzettel"]'); const sheet = $('.lx-sheet', sec || document);
    if (sheet) { $('[data-hide-ru]', sec).addEventListener('change', (e) => { sheet.classList.toggle('no-ru', e.target.checked); $$('.peek', sheet).forEach((x) => x.classList.remove('peek')); }); sheet.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && sheet.classList.contains('no-ru')) b.classList.toggle('peek'); }); }
    document.addEventListener('click', (e) => { const g = e.target.closest('[data-go]'); if (!g) return; const to = document.getElementById(g.dataset.go); if (!to) return; scrollTo({ top: to.getBoundingClientRect().top + scrollY - ($('.lx-tabs')?.offsetHeight || 0) - 16, behavior: calm ? 'auto' : 'smooth' }); });
  }

  const LX = window.LX = { gsap, calm, burst, enter, reveal, tab: (key, f) => { (tabFns[key] ||= []).push(f); if (seen.has(key)) f($(`#p-${key}`)); }, hero: null };
  /* рисунки во вкладке аргументов: LX.argPics({ tabelle: ['laterne', …], links: […], rede: […], brief: […], top: 'waage' }), имена из media/pics.svg по порядку строк */
  LX.argPics = (map) => {
    const panel = $('#p-argumente'); if (!panel) return;
    const pic = (id, cls) => { const s = document.createElement('span'); s.className = `lx-apic ${cls}`; s.innerHTML = `<svg viewBox="0 0 200 200" aria-hidden="true"><use href="#${id}"/></svg>`; return s; };
    const put = (key, sel, cls, into = (el) => el) => panel.querySelectorAll(`[data-seg-box="${key}"] ${sel}`).forEach((el, i) => { if (map[key]?.[i]) into(el).prepend(pic(map[key][i], cls)); });
    put('tabelle', '.lx-args__row', 'lx-apic--row', (el) => el.querySelector('p')); put('links', '.lx-links__box', 'lx-apic--box');
    for (const key of ['rede', 'brief']) put(key, '.lx-model__part', 'lx-apic--part');
    if (map.top && !panel.querySelector('.lx-ph .lx-apic--top, .lx-ph .lx-top__pic')) panel.querySelector('.lx-ph')?.append(pic(map.top, 'lx-apic--top'));
    if (!calm) panel.addEventListener('click', (e) => { if (e.target.closest('.lx-chip')) requestAnimationFrame(() => { const now = [...panel.querySelectorAll('.lx-apic')].filter((el) => el.getClientRects().length && !el.matches('.lx-apic--top')); if (now.length) gsap.from(now, { scale: .55, rotation: -7, duration: .5, stagger: .05, ease: 'back.out(2)', overwrite: true, clearProps: 'all' }); }); });
  };
  scales(); anatomies(); meters(); picture(); stages(); small(); hero();
  addEventListener('lx:tab', ({ detail: d }) => open(d.key, d.panel));
  const now = $('.lx-panel.is-active'); if (now) open(now.dataset.section, now);
  document.fonts?.ready.then(() => $$(LINED).forEach((r) => { if (r._on && r.offsetWidth) { if (r.matches('.lx-ana')) pins(r); if (!r.closest('.lx-dia')?._playing) draw(r); } }));
})();
