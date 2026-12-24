/* Stellas · Akkusativ vs Dativ – interactions & scroll animations */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const motion = hasGsap && !reduce;
  const root = document.documentElement;
  if (!motion) root.classList.add('no-motion');

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const css = (name) => getComputedStyle(root).getPropertyValue(name).trim();
  const esc = (t) => t.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  if (motion) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  /* ---------------- smooth scroll (Lenis) ---------------- */
  let lenis = null;
  if (motion && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -70 });
      else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  /* ---------------- nav + sticky CTA ---------------- */
  const nav = $('#nav');
  const sticky = $('#stickyCta');
  let ctaBlocked = false;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-compact', y > 260);
    if (sticky) sticky.classList.toggle('is-visible', y > window.innerHeight * 1.1 && !ctaBlocked);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  const blockers = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => (en.isIntersecting ? blockers.add(en.target) : blockers.delete(en.target)));
    ctaBlocked = blockers.size > 0;
    onScroll();
  }, { threshold: 0.05 });
  [$('#pricing'), $('.final'), $('.footer')].forEach((el) => el && io.observe(el));
  onScroll();

  /* ---------------- word splitting ---------------- */
  const splitWords = (el, wrapInner) => {
    const words = el.textContent.trim().split(' ');
    el.innerHTML = words
      .map((w) => (wrapInner ? `<span class="w"><span>${esc(w)}</span></span>` : `<span class="rw">${esc(w)}</span>`))
      .join(' ');
    return $$(wrapInner ? '.w > span' : '.rw', el);
  };

  /* =======================================================
     HERO
     ======================================================= */
  if (motion) {
    const titleWords = splitWords($('[data-split]'), true);
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro
      .from('.nav__pill', { y: -40, opacity: 0, duration: 0.8 })
      .from('.hero .tag', { y: 20, opacity: 0, duration: 0.6 }, '-=0.45')
      .from(titleWords, { yPercent: 115, duration: 1.05, ease: 'power4.out', stagger: 0.07 }, '-=0.35')
      .from('.hero__sub', { y: 24, opacity: 0, duration: 0.7 }, '-=0.7')
      .from('.hero__cta .btn', { y: 24, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.55')
      .from('.widget', { scale: 0.3, opacity: 0, duration: 0.9, ease: 'back.out(1.9)', stagger: 0.07 }, '-=0.8')
      .from('#heroScreen', { y: 140, opacity: 0, duration: 1.1 }, '-=0.9');

    $$('.widget').forEach((w, i) => {
      gsap.to(w, { y: i % 2 ? 12 : -12, duration: 2.6 + i * 0.35, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.4 + i * 0.1 });
      gsap.to(w, {
        yPercent: -60 - i * 22,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
    });

    gsap.fromTo('#heroScreen', { rotateX: 30, scale: 0.9 }, {
      rotateX: 0, scale: 1, ease: 'none',
      scrollTrigger: { trigger: '.screen-wrap', start: 'top 98%', end: 'top 22%', scrub: true },
    });
    gsap.from('.mini', {
      y: 40, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: '.screen-wrap', start: 'top 60%' },
    });
  }

  /* =======================================================
     WORD-BY-WORD REVEAL
     ======================================================= */
  if (motion) {
    $$('[data-reveal]').forEach((el) => {
      const words = splitWords(el, false);
      gsap.to(words, {
        color: css('--ink'), ease: 'none', stagger: 0.1,
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 42%', scrub: true },
      });
    });
  }

  /* =======================================================
     COUNTERS
     ======================================================= */
  const counters = $$('[data-count]');
  if (motion) {
    counters.forEach((el) => {
      const to = +el.dataset.count;
      if (!to) return;
      const obj = { v: 0 };
      el.textContent = '0';
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => gsap.to(obj, { v: to, duration: to > 50 ? 1.8 : 1.1, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(obj.v)) }),
      });
    });

    gsap.from('.stat', {
      y: 140, rotate: (i) => (i % 2 ? 12 : -12), opacity: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12,
      scrollTrigger: { trigger: '.stats__grid', start: 'top 88%' },
    });
  }

  /* =======================================================
     STEPS – sentence builder
     ======================================================= */
  const builder = $('.builder');
  const bubble = $('#bubble');
  const formula = $('#formula');
  const tiles = { nom: $('.tile[data-role="nom"]'), dat: $('.tile[data-role="dat"]'), akk: $('.tile[data-role="akk"]') };
  const arts = { dat: $('#artDat'), akk: $('#artAkk') };
  const stepTexts = $$('.step');
  const dots = $$('.builder__progress i');
  let currentStep = -1;
  let bubbleTarget = 'nom';

  const flip = (el, text, animate) => {
    if (el.textContent === text) return;
    if (!animate) { el.textContent = text; return; }
    gsap.to(el, {
      rotateX: 90, transformPerspective: 400, duration: 0.16, ease: 'power1.in',
      onComplete: () => {
        el.textContent = text;
        gsap.fromTo(el, { rotateX: -90 }, { rotateX: 0, duration: 0.45, ease: 'back.out(2.4)' });
      },
    });
  };

  const placeBubble = () => {
    const b = builder.getBoundingClientRect();
    if (bubbleTarget === 'all') {
      bubble.style.left = '50%';
      bubble.style.top = '18px';
      return;
    }
    const t = tiles[bubbleTarget].getBoundingClientRect();
    bubble.style.left = `${t.left - b.left + t.width / 2}px`;
    bubble.style.top = `${Math.max(12, t.top - b.top - bubble.offsetHeight - 12)}px`;
  };

  const STEPS = [
    { bubble: 'Wer? Who?', target: 'nom', cls: '', marks: { nom: 'is-nom' }, dat: 'der', akk: 'der' },
    { bubble: 'Was? What?', target: 'akk', cls: 'is-akk', marks: { nom: 'is-nom is-done', akk: 'is-akk' }, dat: 'der', akk: 'den' },
    { bubble: 'Wem? To whom?', target: 'dat', cls: 'is-dat', marks: { nom: 'is-nom is-done', akk: 'is-akk is-done', dat: 'is-dat' }, dat: 'dem', akk: 'den' },
    { bubble: 'Two questions and you\'re done', target: 'all', cls: '', marks: { nom: 'is-nom is-done', akk: 'is-akk is-done', dat: 'is-dat is-done' }, dat: 'dem', akk: 'den', formula: true },
  ];

  const setStep = (n, animate = motion) => {
    if (n === currentStep) return;
    currentStep = n;
    const s = STEPS[n];
    stepTexts.forEach((el, i) => el.classList.toggle('is-active', i === n));
    dots.forEach((d, i) => d.classList.toggle('is-on', i <= n));
    Object.entries(tiles).forEach(([role, el]) => {
      el.classList.remove('is-nom', 'is-akk', 'is-dat', 'is-done');
      if (s.marks[role]) el.classList.add(...s.marks[role].split(' '));
    });
    flip(arts.dat, s.dat, animate);
    flip(arts.akk, s.akk, animate);
    bubble.textContent = s.bubble;
    bubble.className = `builder__bubble ${s.cls}`;
    bubbleTarget = s.target;
    formula.classList.toggle('is-on', !!s.formula);
    requestAnimationFrame(placeBubble);
    if (animate) gsap.fromTo(bubble, { scale: 0.7 }, { scale: 1, duration: 0.5, ease: 'back.out(2.5)' });
  };

  if (motion) {
    setStep(0, false);
    ScrollTrigger.create({
      trigger: '#stepsPin',
      start: 'top top',
      end: '+=320%',
      pin: true,
      anticipatePin: 1,
      onUpdate: (self) => setStep(Math.min(3, Math.floor(self.progress * 4))),
      onRefresh: placeBubble,
    });
    gsap.from('.builder', {
      scale: 0.9, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '#stepsPin', start: 'top 80%' },
    });
  } else {
    setStep(3, false);
  }
  window.addEventListener('resize', () => requestAnimationFrame(placeBubble));

  /* =======================================================
     CHEAT SHEET – article morph
     ======================================================= */
  const MORPH = {
    def: {
      nom: [['der', 'Mann'], ['die', 'Frau'], ['das', 'Kind'], ['die', 'Kinder']],
      akk: [['den', 'Mann'], ['die', 'Frau'], ['das', 'Kind'], ['die', 'Kinder']],
      dat: [['dem', 'Mann'], ['der', 'Frau'], ['dem', 'Kind'], ['den', 'Kindern']],
    },
    indef: {
      nom: [['ein', 'Mann'], ['eine', 'Frau'], ['ein', 'Kind'], ['–', 'Kinder']],
      akk: [['einen', 'Mann'], ['eine', 'Frau'], ['ein', 'Kind'], ['–', 'Kinder']],
      dat: [['einem', 'Mann'], ['einer', 'Frau'], ['einem', 'Kind'], ['–', 'Kindern']],
    },
  };
  const NOTES = {
    def: {
      nom: 'The starting form. We count the changes from it.',
      akk: '1 article out of 4 changed: der → den. The rest stayed put.',
      dat: 'All 4 changed: dem, der, dem, den. In the plural there\'s an -n too: Kindern.',
    },
    indef: {
      nom: 'Same thing with ein. There\'s just no ein in the plural.',
      akk: 'Masculine only, again: ein → einen.',
      dat: 'Every gender: einem, einer, einem. The plural has no article, but gets an -n: Kindern.',
    },
  };
  const cells = $$('.cell');
  const note = $('#morphNote');
  const morphState = { c: 'nom', t: 'def' };
  let userTouchedMorph = false;

  const renderMorph = (animate = motion) => {
    const { c, t } = morphState;
    const rows = MORPH[t][c];
    const base = MORPH[t].nom;
    cells.forEach((cell, i) => {
      const [art, noun] = rows[i];
      const changed = c !== 'nom' && (art !== base[i][0] || noun !== base[i][1]);
      cell.classList.remove('is-akk', 'is-dat');
      if (changed) cell.classList.add(c === 'akk' ? 'is-akk' : 'is-dat');
      const artEl = $('.cell__art', cell);
      const nounEl = $('.cell__noun', cell);
      if (artEl.textContent !== art) {
        if (animate) {
          gsap.to(artEl, {
            rotateX: 90, y: -6, transformPerspective: 400, duration: 0.18, delay: i * 0.06, ease: 'power1.in',
            onComplete: () => {
              artEl.textContent = art;
              gsap.fromTo(artEl, { rotateX: -90, y: 6 }, { rotateX: 0, y: 0, duration: 0.5, ease: 'back.out(2.2)' });
            },
          });
        } else artEl.textContent = art;
      }
      nounEl.textContent = noun;
    });
    note.textContent = NOTES[t][c];
  };

  $$('.seg__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      userTouchedMorph = true;
      const group = btn.closest('.seg');
      $$('.seg__btn', group).forEach((b) => {
        b.classList.toggle('is-on', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      if (btn.dataset.case) morphState.c = btn.dataset.case;
      if (btn.dataset.type) morphState.t = btn.dataset.type;
      renderMorph();
    });
  });
  renderMorph(false);

  if (motion) {
    gsap.from('.cell', {
      y: 60, opacity: 0, rotateX: -30, duration: 0.9, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: '.morph__grid', start: 'top 85%' },
    });
    const pressCase = (c) => {
      if (userTouchedMorph) return;
      const btn = $(`.seg__btn[data-case="${c}"]`);
      $$('.seg__btn[data-case]').forEach((b) => {
        b.classList.toggle('is-on', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      morphState.c = c;
      renderMorph();
    };
    ScrollTrigger.create({
      trigger: '.morph__grid', start: 'top 60%', once: true,
      onEnter: () => {
        gsap.delayedCall(1.0, () => pressCase('akk'));
        gsap.delayedCall(3.2, () => pressCase('dat'));
      },
    });
  }

  /* =======================================================
     PREPOSITIONS
     ======================================================= */
  if (motion) {
    gsap.from('.preps .display', {
      yPercent: 60, opacity: 0, scale: 0.9, duration: 1.2, ease: 'power4.out',
      scrollTrigger: { trigger: '.preps', start: 'top 85%' },
    });
    $$('.pcard').forEach((card) => {
      gsap.from(card, {
        y: 100, opacity: 0, rotateX: 18, transformPerspective: 1000, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 90%' },
      });
    });

    /* Wo? / Wohin? scene */
    const phone = $('#phone');
    const arc = $('#arc');
    const label = $('#sceneLabel');
    const pill = $('#scenePill');
    const setLabel = (mode) => {
      if (mode === 'wohin') {
        label.innerHTML = '<span class="q">Wohin?</span> Ich lege das Handy auf <b class="c-akk">den</b> Tisch.';
        pill.className = 'pill pill--akk';
        pill.textContent = 'Akkusativ · movement';
      } else {
        label.innerHTML = '<span class="q">Wo?</span> Das Handy liegt auf <b class="c-dat">dem</b> Tisch.';
        pill.className = 'pill pill--dat';
        pill.textContent = 'Dativ · place';
      }
    };
    const sceneTl = gsap.timeline({ repeat: -1, paused: true, repeatDelay: 0.3 });
    sceneTl
      .call(() => setLabel('wohin'))
      .set(phone, { x: 4, y: 12, rotation: -22, opacity: 1, transformOrigin: '50% 50%' })
      .set(arc, { opacity: 0.7, strokeDashoffset: 60 })
      .fromTo([label, pill], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.05 })
      .to(arc, { strokeDashoffset: 0, duration: 1.2, ease: 'none' }, '<')
      .to(phone, { x: 78, y: -18, rotation: -8, duration: 0.6, ease: 'power1.out' }, '<0.2')
      .to(phone, { x: 143, y: 54, rotation: 0, duration: 0.6, ease: 'power2.in' })
      .to(phone, { y: 48, duration: 0.1, ease: 'power1.out' })
      .to(phone, { y: 54, duration: 0.2, ease: 'bounce.out' })
      .to(arc, { opacity: 0, duration: 0.3 })
      .to({}, { duration: 1.4 })
      .to([label, pill], { opacity: 0, y: -8, duration: 0.3 })
      .call(() => setLabel('wo'))
      .to([label, pill], { opacity: 1, y: 0, duration: 0.4, stagger: 0.05 })
      .to(phone, { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, '<')
      .to({}, { duration: 2.2 })
      .to(phone, { opacity: 0, duration: 0.35 })
      .to([label, pill], { opacity: 0, duration: 0.3 }, '<');
    ScrollTrigger.create({
      trigger: '#scene', start: 'top 85%', end: 'bottom 10%',
      onToggle: (self) => (self.isActive ? sceneTl.play() : sceneTl.pause()),
    });

    /* merge scene */
    const PAIRS = [['in', 'dem', 'im'], ['zu', 'dem', 'zum'], ['zu', 'der', 'zur'], ['von', 'dem', 'vom'], ['bei', 'dem', 'beim'], ['in', 'das', 'ins'], ['an', 'das', 'ans']];
    const mA = $('#mergeA'); const mB = $('#mergeB'); const mR = $('#mergeR');
    let pairIndex = 0;
    const mergeTl = gsap.timeline({ repeat: -1, paused: true });
    mergeTl
      .call(() => {
        const [a, b, r] = PAIRS[pairIndex % PAIRS.length];
        mA.textContent = a; mB.textContent = b; mR.textContent = r;
        mB.style.color = b === 'das' ? css('--akk') : css('--dat');
        pairIndex += 1;
      })
      .set([mA, mB], { clearProps: 'left,right,transform' })
      .set(mR, { opacity: 0, scale: 0.6 })
      .fromTo([mA, mB], { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: 'power3.out' })
      .to({}, { duration: 0.5 })
      .to(mA, { left: '50%', xPercent: -104, duration: 0.55, ease: 'power3.inOut' })
      .to(mB, { right: '50%', xPercent: 104, duration: 0.55, ease: 'power3.inOut' }, '<')
      .to([mA, mB], { scale: 0.4, opacity: 0, duration: 0.3, ease: 'power2.in' })
      .to(mR, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2.2)' }, '<0.1')
      .to({}, { duration: 1.2 })
      .to(mR, { opacity: 0, scale: 0.8, duration: 0.3 });
    ScrollTrigger.create({
      trigger: '#merge', start: 'top 90%', end: 'bottom 5%',
      onToggle: (self) => (self.isActive ? mergeTl.play() : mergeTl.pause()),
    });
  }

  /* =======================================================
     TRAPS slider
     ======================================================= */
  const track = $('.slider__track');
  const bar = $('#sliderBar');
  const updateBar = () => {
    const ratio = track.clientWidth / track.scrollWidth;
    const progress = track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth);
    bar.style.width = `${Math.max(12, ratio * 100)}%`;
    bar.style.transform = `translateX(${progress * (100 / Math.max(ratio, 0.12) - 100)}%)`;
  };
  track.addEventListener('scroll', updateBar, { passive: true });
  window.addEventListener('resize', updateBar);
  updateBar();
  const step = () => ($('.trap', track).getBoundingClientRect().width + 12);
  $('#prev').addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  $('#next').addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

  if (motion) {
    gsap.from('.trap', {
      x: 120, opacity: 0, rotate: 4, duration: 0.9, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: '.slider', start: 'top 85%' },
    });
    gsap.from('.pron__row', {
      y: 24, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'power2.out',
      scrollTrigger: { trigger: '.pron__table', start: 'top 85%' },
    });
  }

  /* =======================================================
     QUIZ
     ======================================================= */
  const QUESTIONS = [
    { pre: 'Ich helfe ', post: ' Mann.', opts: ['dem', 'den'], a: 0, e: 'helfen always takes Dativ. I give help to whom? To the man. der → dem.' },
    { pre: 'Ich sehe ', post: ' Hund.', opts: ['dem', 'den'], a: 1, e: 'sehen: I see whom? That\'s Akkusativ. der Hund → den Hund.' },
    { pre: 'Wir fahren mit ', post: ' Bus.', opts: ['den', 'dem'], a: 1, e: 'mit is forever Dativ. No thinking required.' },
    { pre: 'Das Geschenk ist für ', post: ' Mutter.', opts: ['die', 'der'], a: 0, e: 'für always takes Akkusativ. And die doesn\'t change in Akkusativ.' },
    { pre: 'Ich lege das Handy auf ', post: ' Tisch.', opts: ['den', 'dem'], a: 0, e: 'legen is movement, Wohin? So it\'s Akkusativ: auf den Tisch.' },
    { pre: 'Das Handy liegt auf ', post: ' Tisch.', opts: ['den', 'dem'], a: 1, e: 'liegen means it\'s already there, Wo? So it\'s Dativ: auf dem Tisch.' },
    { pre: 'Ich rufe ', post: ' morgen an.', opts: ['dir', 'dich'], a: 1, e: 'anrufen takes Akkusativ, even if in your head you\'re giving a call “to” someone. That\'s the trap.' },
  ];
  const qbox = $('#qbox');
  const qSentence = $('#qSentence');
  const qOpts = $('#qOpts');
  const qExpl = $('#qExpl');
  const qNext = $('#qNext');
  const qCount = $('#qCount');
  const qBar = $('#qBar');
  let qi = 0;
  let score = 0;

  const renderQuestion = () => {
    const q = QUESTIONS[qi];
    qCount.textContent = `${qi + 1} / ${QUESTIONS.length}`;
    qBar.style.width = `${(qi / QUESTIONS.length) * 100}%`;
    qSentence.innerHTML = `${esc(q.pre)}<span class="gap">?</span>${esc(q.post)}`;
    qOpts.innerHTML = q.opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('');
    qExpl.textContent = '';
    qNext.hidden = true;
    if (motion) gsap.from([qSentence, ...qOpts.children], { y: 18, opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out' });
  };

  const renderResult = () => {
    qBar.style.width = '100%';
    qCount.textContent = 'Done';
    const msg =
      score === QUESTIONS.length ? 'Perfect. You can explain this to a friend while he winces :)'
      : score >= 5 ? 'Good. A couple of traps still catch you, but you\'re already asking the question.'
      : score >= 3 ? 'Not bad for a start. Go back to steps 2 and 3, that\'s where the magic is.'
      : 'Easy now, everyone has bombed this quiz. Scroll through the guide one more time.';
    qSentence.innerHTML = '';
    qOpts.innerHTML = '';
    qNext.hidden = true;
    qExpl.innerHTML = `
      <div class="qbox__result">
        <p class="qbox__score">${score}<small> / ${QUESTIONS.length}</small></p>
        <p>${esc(msg)}</p>
        ${$('#pricing') ? `<p style="color:var(--muted)">On the platform every guide comes with exercises like this, with answers explained.</p>
        <a class="btn btn--accent" href="#pricing" data-jump>See the platform</a>` : ''}
        <button class="btn btn--light" type="button" data-restart>Take it again</button>
      </div>`;
    if (motion) gsap.from('.qbox__result > *', { y: 20, opacity: 0, stagger: 0.07, duration: 0.5, ease: 'power3.out' });
  };

  qOpts.addEventListener('click', (e) => {
    const btn = e.target.closest('.opt');
    if (!btn) return;
    const q = QUESTIONS[qi];
    const picked = +btn.dataset.i;
    const ok = picked === q.a;
    if (ok) score += 1;
    $$('.opt', qOpts).forEach((b, i) => {
      b.disabled = true;
      if (i === q.a) b.classList.add('is-ok');
      else if (i === picked) b.classList.add('is-bad');
    });
    const gap = $('.gap', qSentence);
    gap.textContent = q.opts[q.a];
    gap.classList.add(ok ? 'is-ok' : 'is-bad');
    qExpl.textContent = `${ok ? 'Exactly. ' : 'Nope. '}${q.e}`;
    qNext.hidden = false;
    qNext.textContent = qi === QUESTIONS.length - 1 ? 'Show the result' : 'Next';
    if (motion) {
      gsap.fromTo(gap, { scale: 0.6 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
      if (!ok) gsap.fromTo(btn, { x: -6 }, { x: 0, duration: 0.4, ease: 'elastic.out(1, 0.3)' });
    }
  });
  qNext.addEventListener('click', () => {
    qi += 1;
    if (qi < QUESTIONS.length) renderQuestion();
    else renderResult();
  });
  qbox.addEventListener('click', (e) => {
    if (e.target.closest('[data-restart]')) { qi = 0; score = 0; renderQuestion(); }
    const jump = e.target.closest('[data-jump]');
    if (jump) {
      e.preventDefault();
      const target = $('#pricing');
      if (!target) return;
      if (lenis) lenis.scrollTo(target, { offset: -70 }); else target.scrollIntoView({ behavior: 'smooth' });
    }
  });
  renderQuestion();

  /* =======================================================
     FAQ
     ======================================================= */
  $$('.faq__item').forEach((item) => {
    const q = $('.faq__q', item);
    q.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open);
      q.setAttribute('aria-expanded', String(open));
      setTimeout(() => motion && ScrollTrigger.refresh(), 480);
    });
  });
  if (motion) {
    gsap.from('.faq__item', {
      y: 40, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: '.faq__list', start: 'top 85%' },
    });
  }

  /* =======================================================
     PLATFORM
     ======================================================= */
  if (motion) window.addEventListener('load', () => ScrollTrigger.refresh());
  if (motion && $('#platform')) {
    const img = $('#browserImg');
    const view = $('.browser__view');
    gsap.fromTo('#browser', { rotateX: 26, scale: 0.92 }, {
      rotateX: 0, scale: 1, ease: 'none',
      scrollTrigger: { trigger: '.browser-wrap', start: 'top 95%', end: 'top 30%', scrub: true },
    });
    gsap.to(img, {
      y: () => -(img.offsetHeight - view.clientHeight),
      ease: 'none',
      scrollTrigger: { trigger: '.browser-wrap', start: 'top 55%', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
    });
    img.addEventListener('load', () => ScrollTrigger.refresh());
    gsap.from('.phone', {
      x: 80, y: 60, rotate: 18, opacity: 0, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: '.browser-wrap', start: 'top 60%' },
    });

    gsap.from('.pain', {
      y: 50, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.pains__grid', start: 'top 85%' },
    });

    $$('[data-feature]').forEach((f) => {
      const media = $('.feature__media', f);
      const text = $('.feature__text', f);
      gsap.from(text, {
        y: 50, opacity: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: f, start: 'top 80%' },
      });
      gsap.from(media, {
        y: 90, rotateX: 22, rotate: -3, scale: 0.94, opacity: 0, transformPerspective: 1200, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: f, start: 'top 72%' },
      });
    });
    $$('.feature__media--exams span').forEach((chip, i) => {
      gsap.from(chip, {
        y: 40, scale: 0.6, opacity: 0, duration: 0.7, delay: i * 0.08, ease: 'back.out(2)',
        scrollTrigger: { trigger: '.feature__media--exams', start: 'top 75%' },
      });
    });

    gsap.from('.pstat', {
      y: 60, opacity: 0, rotate: (i) => (i % 2 ? 4 : -4), duration: 0.9, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.pstats', start: 'top 85%' },
    });
    gsap.from('.notion', {
      y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: '.notion', start: 'top 88%' },
    });
    gsap.from('.price', {
      y: 80, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: '.pricing__grid', start: 'top 85%' },
    });
    const finalWords = splitWords($('.display--final'), true);
    gsap.from(finalWords, {
      yPercent: 115, duration: 1, stagger: 0.07, ease: 'power4.out',
      scrollTrigger: { trigger: '.final', start: 'top 75%' },
    });
    gsap.from('.final .lead, .final__cta .btn', {
      y: 24, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: '.final__cta', start: 'top 92%' },
    });
  }
})();
