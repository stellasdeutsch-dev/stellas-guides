/* ============================================================
   STELLAS: man & es
   ============================================================ */

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Reveal-on-scroll only exists when JS + IO are available, so content can
   never get stuck invisible. */
const HAS_IO = 'IntersectionObserver' in window;
if (HAS_IO && !reduce) document.documentElement.classList.add('rv');

document.getElementById('yr').textContent = new Date().getFullYear();

/* ---------- reading progress ---------- */
const bar = document.getElementById('progress');
const topbar = document.getElementById('topbar');
let ticking = false;

function onScroll(){
  const h = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${h > 0 ? Math.min(scrollY / h, 1) : 0})`;

  // topbar color inversion over dark sections
  const probe = topbar.offsetHeight / 2;
  let dark = false;
  document.querySelectorAll('.sec--dark, .marquee--dark').forEach(s => {
    const r = s.getBoundingClientRect();
    if (r.top <= probe && r.bottom >= probe) dark = true;
  });
  topbar.classList.toggle('is-dark', dark);
  ticking = false;
}
addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
onScroll();

/* ---------- hero intro ---------- */
requestAnimationFrame(() => document.getElementById('hero').classList.add('is-in'));

/* ---------- marquee: duplicate for seamless loop ---------- */
document.querySelectorAll('.marquee__track').forEach(t => {
  t.innerHTML += t.innerHTML;
});

/* ---------- reveal + one-shot animations ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    io.unobserve(e.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

if (HAS_IO && !reduce) {
  document.querySelectorAll('[data-rv]').forEach((el, i) => {
    el.style.transitionDelay = (Math.min(i % 5, 4) * 0.06) + 's';
    io.observe(el);
    el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
  });
}

/* ---------- counters ---------- */
function animateCount(el){
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  if (reduce) { el.textContent = target.toLocaleString('ru-RU') + suffix; return; }
  const dur = 1500, t0 = performance.now();
  const step = (now) => {
    const p = Math.min((now - t0) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString('ru-RU') + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const ioCount = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    animateCount(e.target);
    ioCount.unobserve(e.target);
  });
}, { threshold: 0.6 });
if (HAS_IO) document.querySelectorAll('[data-count]').forEach(el => ioCount.observe(el));
else document.querySelectorAll('[data-count]').forEach(animateCount);

/* ============================================================
   WORD ORDER MACHINE
   ============================================================ */
const WO = [
  {
    slots: [
      { t: 'Viele Autos', k: '' },
      { t: 'fahren', k: 'v' }
    ],
    verdict: '<b>It works, but it sounds dry.</b> Subject first, verb second. All correct, just flat, like a line from a textbook.'
  },
  {
    slots: [
      { t: 'Hier', k: '' },
      { t: 'fahren', k: 'v' },
      { t: 'viele Autos', k: '' }
    ],
    verdict: '<b>Inversion allowed.</b> <i>hier</i>, a place, took first position. The verb stayed second, the subject moved to the back. That\'s how real people talk.'
  },
  {
    slots: [
      { t: 'Es', k: 'es' },
      { t: 'fahren', k: 'v' },
      { t: 'viele Autos', k: '' }
    ],
    verdict: '<b>Now for the trick.</b> There\'s no time or place, but first position can\'t stay empty. We put in <i>es</i>. It isn\'t translated and means nothing. It just holds the seat so the verb stays second.'
  }
];

const woSlots = document.getElementById('woSlots');
const woVerdict = document.getElementById('woVerdict');
const woBtns = [...document.querySelectorAll('[data-wo]')];

function renderWO(i){
  const d = WO[i];
  woSlots.innerHTML = '';
  d.slots.forEach((s, idx) => {
    const el = document.createElement('span');
    el.className = 'wo__slot' + (s.k === 'v' ? ' wo__slot--v' : s.k === 'es' ? ' wo__slot--es' : '') + ' is-new';
    el.textContent = s.t;
    el.style.animationDelay = (idx * 0.07) + 's';
    woSlots.appendChild(el);
  });
  woVerdict.innerHTML = d.verdict;
  woBtns.forEach((b, bi) => b.classList.toggle('is-on', bi === i));
  if (window.woStage) window.woStage(i);
}
woBtns.forEach((b, i) => b.addEventListener('click', () => renderWO(i)));
renderWO(0);

/* auto-advance once when scrolled into view */
let woAuto = true;
const ioWo = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting || !woAuto || reduce) return;
    woAuto = false;
    setTimeout(() => renderWO(1), 1400);
    setTimeout(() => renderWO(2), 4200);
  });
}, { threshold: 0.5 });
if (HAS_IO) ioWo.observe(document.getElementById('wo'));

/* ============================================================
   QUIZ
   ============================================================ */
const QUESTIONS = [
  {
    q: '___ sagt, dass das Wetter morgen schön wird.',
    o: ['Man', 'Es', 'Einem'],
    a: 0,
    f: 'There\'s an action, “saying”, so you need a doer, even an invisible one. That\'s <b>man</b>. Es doesn\'t fit: weather or no weather, someone is still doing the saying.'
  },
  {
    q: '___ regnet den ganzen Tag.',
    o: ['Man', 'Es', 'Einen'],
    a: 1,
    f: 'Nobody makes the rain. There\'s no doer and there can\'t be one, so it\'s the impersonal <b>es</b>. Same as “it\'s raining”.'
  },
  {
    q: 'Wie spät ist ___?',
    o: ['man', 'einem', 'es'],
    a: 2,
    f: 'Time: a classic impersonal sentence. <b>Es ist 7 Uhr.</b> Literally “it is seven o\'clock”.'
  },
  {
    q: 'Man kann nicht nur das tun, was ___ Spaß macht.',
    o: ['man', 'einem', 'einen'],
    a: 1,
    f: 'The question is “fun for whom?” That\'s Dativ. So <b>einem</b>. Man doesn\'t survive outside Nominativ.'
  },
  {
    q: 'Wenn man ihn mal braucht, lässt er ___ im Stich.',
    o: ['einen', 'einem', 'man'],
    a: 0,
    f: '“He leaves whom hanging?” That\'s Akkusativ. So <b>einen</b>. The chain is simple: man → einen → einem.'
  },
  {
    q: '___ hier in der Nähe eine Bushaltestelle?',
    o: ['Hat es', 'Gibt es', 'Ist man'],
    a: 1,
    f: 'The phrase <b>es gibt</b>: “there is”. In a question it flips: Gibt es…? And it\'s always followed by Akkusativ.'
  },
  {
    q: 'How do you say “A lot of cars are going by” with no time or place?',
    o: ['Fahren viele Autos.', 'Es fahren viele Autos.', 'Man fährt viele Autos.'],
    a: 1,
    f: 'The verb can\'t come first in a statement. We slip in <b>es</b> as a prop, and the verb is second again.'
  },
  {
    q: 'Wie geht ___ Ihnen?',
    o: ['man', 'es', 'einen'],
    a: 1,
    f: 'Literally: “how goes <b>it</b> to you?” German describes how you feel with the impersonal es. The answer has it too: Es geht.'
  }
];

const qText = document.getElementById('qText');
const qOpts = document.getElementById('qOpts');
const qFb = document.getElementById('qFb');
const qCount = document.getElementById('qCount');
const qScore = document.getElementById('qScore');
const qFill = document.getElementById('qFill');
const qLive = document.getElementById('qLive');
const qDone = document.getElementById('qDone');
const qFinal = document.getElementById('qFinal');
const qVerdict = document.getElementById('qVerdict');

let qi = 0, score = 0, locked = false;
const KEYS = ['A', 'B', 'C', 'D'];

function paintQuiz(){
  const d = QUESTIONS[qi];
  locked = false;
  qText.innerHTML = d.q.replace(/___/g, '<code>___</code>');
  qOpts.innerHTML = '';
  d.o.forEach((opt, i) => {
    const b = document.createElement('button');
    b.className = 'opt';
    b.innerHTML = `<span>${opt}</span><span class="opt__k">${KEYS[i]}</span>`;
    b.addEventListener('click', () => answer(i, b));
    qOpts.appendChild(b);
  });
  qFb.innerHTML = '';
  qCount.textContent = `Question ${qi + 1} of ${QUESTIONS.length}`;
  qScore.textContent = `Correct: ${score}`;
  qFill.style.width = (qi / QUESTIONS.length * 100) + '%';
}

function answer(i, btn){
  if (locked) return;
  locked = true;
  const d = QUESTIONS[qi];
  const buttons = [...qOpts.children];
  buttons.forEach((b, bi) => {
    b.disabled = true;
    if (bi === d.a) b.classList.add('is-right');
    else if (bi === i) b.classList.add('is-wrong');
  });
  if (i === d.a) score++;
  qScore.textContent = `Correct: ${score}`;
  qFill.style.width = ((qi + 1) / QUESTIONS.length * 100) + '%';
  qFb.innerHTML = (i === d.a ? '' : '<b>Not quite. </b>') + d.f;

  const next = document.createElement('button');
  next.className = 'btn qnext';
  next.setAttribute('aria-label', 'Weiter');
  next.innerHTML = '<span>Weiter</span><span class="btn__ico" aria-hidden="true">→</span>';
  next.addEventListener('click', () => {
    qi++;
    if (qi < QUESTIONS.length) paintQuiz();
    else finish();
  });
  qFb.appendChild(next);
}

function finish(){
  qLive.style.display = 'none';
  qDone.classList.add('is-on');
  qFinal.textContent = `${score}/${QUESTIONS.length}`;
  qCount.textContent = 'Done';
  const v = score === QUESTIONS.length
    ? 'Perfect. Topic closed: man and es won\'t confuse you again.'
    : score >= 6
      ? 'Good. Now make it automatic. You understand it already, it just takes repetition.'
      : score >= 4
        ? 'A normal result for a first try. Scroll up and take it again: the second round almost always gives 7–8.'
        : 'Don\'t be upset. This is what a topic looks like when a course explains it once and moves on. Reread the lesson, it isn\'t going anywhere.';
  qVerdict.textContent = v;
}

document.getElementById('qRetry').addEventListener('click', () => {
  qi = 0; score = 0;
  qDone.classList.remove('is-on');
  qLive.style.display = '';
  paintQuiz();
});

paintQuiz();

/* ============================================================
   MAGNETIC BUTTONS (pointer-fine only)
   ============================================================ */
if (matchMedia('(pointer:fine)').matches && !reduce) {
  document.querySelectorAll('.btn').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.16;
      const y = (e.clientY - r.top - r.height / 2) * 0.28;
      b.style.transform = `translate(${x}px, ${y}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

/* ---------- smooth anchor with topbar offset ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#' || id.length < 2) return;
    const t = document.querySelector(id);
    if (!t) return;
    e.preventDefault();
    const y = t.getBoundingClientRect().top + scrollY - topbar.offsetHeight - 8;
    scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  });
});
