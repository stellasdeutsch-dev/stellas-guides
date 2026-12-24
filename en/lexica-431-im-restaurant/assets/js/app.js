/* ============================================================
   LEXICA 431 - интерфейс, озвучка, тренажёр
   ============================================================ */
(function () {
'use strict';

const $  = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

/* ---------------- toast ---------------- */
const toastEl = $('#toast');
let toastT;
function toast(msg, ms) {
  toastEl.textContent = msg;
  toastEl.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove('on'), ms || 3200);
}

/* ---------------- Speech (de-DE) ---------------- */
const Speech = (function () {
  const synth = window.speechSynthesis;
  let voice = null, warned = false, rate = 0.9;

  function pick() {
    if (!synth) return;
    const vs = synth.getVoices();
    if (!vs.length) return;
    voice =
      vs.find(v => /de[-_]DE/i.test(v.lang) && /google|siri|anna|petra|markus|helena/i.test(v.name)) ||
      vs.find(v => /de[-_]DE/i.test(v.lang)) ||
      vs.find(v => /^de/i.test(v.lang)) || null;
  }
  if (synth) { pick(); synth.addEventListener('voiceschanged', pick); }

  function say(text, onStart, onEnd) {
    if (!synth) {
      if (!warned) { warned = true; toast('This browser can\'t speak. Try Chrome or Safari.'); }
      onEnd && onEnd(); return;
    }
    synth.cancel();
    if (!voice) pick();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE';
    u.rate = rate;
    u.pitch = 1;
    if (voice) u.voice = voice;
    else if (!warned) { warned = true; toast('No German voice found on your system, so it will only sound close.'); }
    u.onstart = () => onStart && onStart();
    u.onend   = () => onEnd && onEnd();
    u.onerror = () => onEnd && onEnd();
    synth.speak(u);
    return u;
  }
  return {
    say,
    stop() { synth && synth.cancel(); },
    setRate(r) { rate = r; }
  };
})();

/* кнопка “произнести” - общий обработчик */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (!b) return;
  const text = b.getAttribute('data-say');
  if (!text) return;
  e.preventDefault();
  $$('.say.is-playing').forEach(x => x.classList.remove('is-playing'));
  Speech.say(text, () => b.classList.add('is-playing'), () => b.classList.remove('is-playing'));
});

const SAY_ICON = '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8a5 5 0 0 1 0 8" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';

/* ---------------- nav ---------------- */
const nav = $('#nav'), burger = $('#burger'), drawer = $('#drawer');
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') === 'true';
  burger.setAttribute('aria-expanded', String(!open));
  drawer.classList.toggle('is-open', !open);
  document.body.style.overflow = !open ? 'hidden' : '';
});
$$('#drawer a').forEach(a => a.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', 'false');
  drawer.classList.remove('is-open');
  document.body.style.overflow = '';
}));

/* прогресс + прилипание */
const bar = $('#scrollbar-fill');
let ticking = false;
function onScroll() {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  nav.classList.toggle('is-stuck', window.scrollY > 40);
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
onScroll();

/* ---------------- reveal ---------------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
function observe(root) { $$('.reveal, .card, .line, .pcard', root || document).forEach(el => io.observe(el)); }

/* ---------------- заголовок по буквам ---------------- */
(function splitTitle() {
  const el = $('#heroTitle');
  if (!el) return;
  const words = el.textContent.trim().split(/\s+/);
  el.textContent = '';
  let n = 0;
  words.forEach((w, wi) => {
    const wrap = document.createElement('span');
    wrap.className = 'wd';
    w.split('').forEach(ch => {
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = ch;
      s.style.animationDelay = (0.22 + n++ * 0.035) + 's';
      wrap.appendChild(s);
    });
    el.appendChild(wrap);
    if (wi < words.length - 1) el.appendChild(document.createTextNode(' '));
  });
})();

/* ---------------- счётчики ---------------- */
const cio = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, to = +el.dataset.to, t0 = performance.now(), dur = 1400;
  (function step(t) {
    const p = Math.min(1, (t - t0) / dur);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  })(t0);
  cio.unobserve(el);
}), { threshold: 0.6 });
$$('.count').forEach(el => cio.observe(el));

/* ---------------- параллакс героя ---------------- */
const art = $('.hero__art');
if (art && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.2) art.style.transform =
      (window.innerWidth >= 900 ? 'translateY(calc(-50% + ' + (y * 0.12) + 'px))' : 'translateY(' + (y * 0.1) + 'px)');
  }, { passive: true });
}

/* ============================================================
   КАРТОЧКА ПРЕДМЕТА (связка с 3D-сценой)
   ============================================================ */
const oCard = $('#objCard');
const ocEls = { art: $('#ocArt'), de: $('#ocDe'), ru: $('#ocRu'), pl: $('#ocPl'), ex: $('#ocEx'), say: $('#ocSay') };

function showObject(id) {
  const o = TABLE.find(x => x.id === id);
  if (!o) return;
  oCard.removeAttribute('data-empty');
  ocEls.art.textContent = o.art;
  ocEls.art.style.color = 'var(--' + o.art + ')';
  ocEls.de.textContent = o.de;
  ocEls.ru.textContent = o.ru;
  ocEls.pl.textContent = o.pl;
  ocEls.ex.textContent = o.ex;
  ocEls.say.setAttribute('data-say', o.art + ' ' + o.de);
  $$('.hs').forEach(h => h.classList.toggle('is-active', h.dataset.id === id));
  Speech.say(o.art + ' ' + o.de,
    () => ocEls.say.classList.add('is-playing'),
    () => ocEls.say.classList.remove('is-playing'));
}
window.LEX = { showObject, TABLE };

/* чипсы-дубли предметов (и запасной вариант, если 3D не завелось) */
(function chips() {
  const ul = $('#tableChips');
  TABLE.forEach(o => {
    const li = document.createElement('li');
    li.innerHTML = '<b>' + o.art + ' ' + o.de + '</b> - ' + o.ru;
    li.addEventListener('click', () => showObject(o.id));
    ul.appendChild(li);
  });
})();

/* ============================================================
   SPEISEKARTE
   ============================================================ */
(function karte() {
  const tabs = $('#tabs'), cards = $('#cards');
  let active = KARTE[0].key;

  KARTE.forEach(g => {
    const b = document.createElement('button');
    b.className = 'tab' + (g.key === active ? ' is-on' : '');
    b.textContent = g.tab;
    b.dataset.key = g.key;
    b.addEventListener('click', () => {
      if (active === g.key) return;
      active = g.key;
      $$('.tab', tabs).forEach(t => t.classList.toggle('is-on', t.dataset.key === active));
      render();
    });
    tabs.appendChild(b);
  });

  function render() {
    const g = KARTE.find(x => x.key === active);
    cards.innerHTML = '';
    g.items.forEach((it, i) => {
      const el = document.createElement('article');
      el.className = 'card';
      el.style.setProperty('--g', 'var(--' + it.art + ')');
      el.style.transitionDelay = (i * 0.045) + 's';
      el.innerHTML =
        '<p class="card__art">' + it.art + '</p>' +
        '<h4 class="card__de">' + it.de + '</h4>' +
        '<p class="card__ru">' + it.ru + '</p>' +
        '<div class="card__foot"><span class="card__price">' + (it.p === '-' ? '' : it.p + ' €') + '</span>' +
        '<button class="say" data-say="' + it.art + ' ' + it.de + '" aria-label="Say it">' + SAY_ICON + '</button></div>';
      cards.appendChild(el);
      requestAnimationFrame(() => io.observe(el));
    });
  }
  render();
})();

/* ============================================================
   DIALOG
   ============================================================ */
(function dialog() {
  const box = $('#dialogBox');
  DIALOG.forEach((l, i) => {
    const el = document.createElement('div');
    el.className = 'line' + (l.who === 'G' ? ' line--g' : '');
    el.dataset.i = i;
    el.innerHTML =
      '<span class="line__who">' + (l.who === 'K' ? 'Kellner' : 'Gast') + '</span>' +
      '<div><p class="line__de">' + l.de + '</p><p class="line__ru">' + l.ru + '</p></div>';
    el.style.transitionDelay = (i * 0.04) + 's';
    el.addEventListener('click', () => { stopAll(); play(i, false); });
    box.appendChild(el);
  });

  const lines = $$('.line', box);
  let chain = false, idx = 0;

  function mark(i, on) {
    if (lines[i]) lines[i].classList.toggle('is-playing', on);
  }
  function play(i, continueChain) {
    if (i >= DIALOG.length) { chain = false; return; }
    idx = i;
    mark(i, true);
    if (continueChain) lines[i].scrollIntoView({ block: 'center', behavior: 'smooth' });
    Speech.say(DIALOG[i].de, null, () => {
      mark(i, false);
      if (continueChain && chain) setTimeout(() => play(i + 1, true), 380);
    });
  }
  function stopAll() {
    chain = false;
    Speech.stop();
    lines.forEach((_, i) => mark(i, false));
  }

  $('#playAll').addEventListener('click', () => { stopAll(); chain = true; play(0, true); });
  $('#stopAll').addEventListener('click', stopAll);
  $('#rate').addEventListener('input', e => Speech.setRate(+e.target.value));
})();

/* ============================================================
   PHRASEN
   ============================================================ */
(function phrasen() {
  const box = $('#phr');
  PHRASEN.forEach((p, i) => {
    const el = document.createElement('article');
    el.className = 'pcard';
    el.style.transitionDelay = (i % 2) * 0.06 + 's';
    el.innerHTML =
      '<span class="pcard__n">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<h4 class="pcard__de">' + p.de + '</h4>' +
      '<p class="pcard__ru">' + p.ru + '</p>' +
      '<p class="pcard__use">' + p.use + '</p>';
    el.addEventListener('click', () => {
      el.style.borderColor = 'var(--gold)';
      Speech.say(p.de.replace(/…/g, ''), null, () => { el.style.borderColor = ''; });
    });
    box.appendChild(el);
  });
})();

/* ============================================================
   QUIZ
   ============================================================ */
(function quiz() {
  const startBox = $('#quizStart'), playBox = $('#quizPlay'), endBox = $('#quizEnd');
  const qEl = $('#quizQ'), optsEl = $('#quizOpts'), numEl = $('#quizNum'),
        scoreEl = $('#quizScore'), barEl = $('#quizBar');
  const TOTAL = 10;

  const POOL = [];
  KARTE.forEach(g => g.items.forEach(it => POOL.push(it)));
  TABLE.forEach(o => POOL.push({ art: o.art, de: o.de, ru: o.ru }));

  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);

  let qs = [], i = 0, score = 0;

  function build() {
    const words = shuffle(POOL.slice());
    const list = [];
    for (let k = 0; k < TOTAL; k++) {
      const w = words[k % words.length];
      if (k % 3 === 2) {
        list.push({
          type: 'art',
          q: 'Which article goes with <em>' + w.de + '</em>?',
          say: w.art + ' ' + w.de,
          right: w.art,
          opts: shuffle(['der', 'die', 'das']).map(a => ({ label: a, sub: '', v: a }))
        });
      } else {
        const wrong = shuffle(POOL.filter(x => x.de !== w.de)).slice(0, 3);
        list.push({
          type: 'word',
          q: 'What\'s the German for “<em>' + w.ru + '</em>”?',
          say: w.art + ' ' + w.de,
          right: w.de,
          opts: shuffle([w].concat(wrong)).map(x => ({ label: x.de, sub: x.art, v: x.de }))
        });
      }
    }
    return list;
  }

  function render() {
    const q = qs[i];
    numEl.textContent = (i + 1) + ' / ' + TOTAL;
    scoreEl.textContent = score + ' ✦';
    barEl.style.width = (i / TOTAL * 100) + '%';
    qEl.innerHTML = q.q;
    optsEl.innerHTML = '';
    q.opts.forEach(o => {
      const b = document.createElement('button');
      b.className = 'opt';
      b.innerHTML = '<b>' + (q.type === 'art' ? o.label : o.label) + '</b>' +
                    (q.type === 'word' ? '<span style="font-size:11px;letter-spacing:.2em;color:var(--muted)">' + o.sub + '</span>' : '');
      b.addEventListener('click', () => answer(b, o.v, q));
      optsEl.appendChild(b);
    });
  }

  function answer(btn, val, q) {
    $$('.opt', optsEl).forEach(b => b.disabled = true);
    const ok = val === q.right;
    btn.classList.add(ok ? 'ok' : 'no');
    if (!ok) {
      $$('.opt', optsEl).forEach(b => {
        if (b.querySelector('b').textContent === q.right) b.classList.add('ok');
      });
    } else score++;
    Speech.say(q.say);
    scoreEl.textContent = score + ' ✦';
    setTimeout(() => {
      i++;
      if (i >= TOTAL) finish(); else render();
    }, ok ? 1500 : 2200);
  }

  function finish() {
    barEl.style.width = '100%';
    playBox.hidden = true;
    endBox.hidden = false;
    $('#endScore').textContent = score + '/' + TOTAL;
    const v = VERDICTS.filter(x => score >= x.min).pop();
    $('#endVerdict').textContent = v.t;
  }

  $('#quizGo').addEventListener('click', () => {
    qs = build(); i = 0; score = 0;
    startBox.hidden = true; endBox.hidden = true; playBox.hidden = false;
    render();
  });
  $('#quizAgain').addEventListener('click', () => {
    qs = build(); i = 0; score = 0;
    endBox.hidden = true; playBox.hidden = false;
    render();
  });
})();

/* ---------------- старт ---------------- */
observe();
window.addEventListener('beforeunload', () => Speech.stop());

})();
