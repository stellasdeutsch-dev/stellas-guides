/* ============================================================
   Stellas Deutsch – catalog engine
   Search · multi-filter · sort · group · grid/list · detail modal
   State is mirrored to the URL so any view can be shared.
   ============================================================ */
(() => {
  "use strict";

  // Enables the scroll-reveal styles. Without JS the class is absent and every
  // card renders at full opacity, so the catalog is never hidden by a script error.
  document.documentElement.classList.add("js");

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const LEVELS = SITE.levels;
  const DUR = [
    { id: "s", label: "up to 10 min", test: (p) => p.min <= 10 },
    { id: "m", label: "10–30 min", test: (p) => p.min > 10 && p.min <= 30 },
    { id: "l", label: "30–60 min", test: (p) => p.min > 30 && p.min <= 60 },
    { id: "xl", label: "60+ min", test: (p) => p.min > 60 },
  ];

  /* ---------- state ---------- */
  const state = {
    q: "",
    level: new Set(),
    skill: new Set(),
    genre: new Set(),
    speed: new Set(),
    format: new Set(),
    dur: new Set(),
    sort: "level",
    group: "level",
    view: "grid",
  };

  const FACETS = ["level", "skill", "genre", "speed", "format", "dur"];

  /* ---------- helpers ---------- */
  const uniq = (arr) => [...new Set(arr)];
  const norm = (s) =>
    s
      .toLowerCase()
      .replace(/ё/g, "e")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();

  const durOf = (p) => DUR.find((d) => d.test(p));

  function fmtMin(m) {
    if (m >= 60) {
      const h = Math.floor(m / 60);
      const r = m % 60;
      return r ? `${h} h ${r} min` : `${h} h`;
    }
    return `${m} min`;
  }

  const plural = (n, one, few, many) => {
    const m10 = n % 10;
    const m100 = n % 100;
    if (n === 1) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  };

  /* ---------- matching ---------- */
  // Matches everything except the given facet – used for "how many would this
  // chip add?" counters, so a chip never shows 0 unless it is truly dead.
  function matches(p, skipFacet) {
    if (state.q) {
      const hay = norm(
        [p.name, p.host, p.desc, p.de, p.skill, p.genre, p.level].join(" ")
      );
      const ok = norm(state.q)
        .split(" ")
        .filter(Boolean)
        .every((t) => hay.includes(t));
      if (!ok) return false;
    }
    for (const f of FACETS) {
      if (f === skipFacet || !state[f].size) continue;
      const val = f === "dur" ? durOf(p)?.id : p[f];
      if (!state[f].has(val)) return false;
    }
    return true;
  }

  const SORTS = {
    level: (a, b) =>
      LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) ||
      a.name.localeCompare(b.name, "de"),
    "level-desc": (a, b) =>
      LEVELS.indexOf(b.level) - LEVELS.indexOf(a.level) ||
      a.name.localeCompare(b.name, "de"),
    name: (a, b) => a.name.localeCompare(b.name, "de"),
    "name-desc": (a, b) => b.name.localeCompare(a.name, "de"),
    short: (a, b) => a.min - b.min || a.name.localeCompare(b.name, "de"),
    long: (a, b) => b.min - a.min || a.name.localeCompare(b.name, "de"),
    episodes: (a, b) => b.episodes - a.episodes,
  };

  const GROUPERS = {
    none: null,
    level: { key: (p) => p.level, order: LEVELS, label: (v) => `Level ${v}` },
    skill: { key: (p) => p.skill, label: (v) => v },
    genre: { key: (p) => p.genre, label: (v) => v },
    speed: { key: (p) => p.speed, order: ["slow", "medium", "fast"], label: (v) => `Speech pace: ${v}` },
    dur: { key: (p) => durOf(p).id, order: DUR.map((d) => d.id), label: (v) => DUR.find((d) => d.id === v).label },
  };

  /* ---------- rendering ---------- */
  const grid = $("#catalog");
  const countEl = $("#resultCount");

  function card(p) {
    const el = document.createElement("button");
    el.className = "card reveal";
    el.type = "button";
    el.setAttribute("aria-label", `More about ${p.name}`);
    el.dataset.id = p.id;
    el.innerHTML = `
      <div class="card__art">
        <img src="${p.art}" alt="Podcast cover: ${esc(p.name)}" loading="lazy" decoding="async" width="600" height="600">
        <div class="card__badges">
          <span class="lvl" data-l="${p.level}">${p.level}</span>
          <span class="fmt">${p.format === "video" ? "video" : "audio"}</span>
        </div>
      </div>
      <div class="card__body">
        <div class="card__host">${esc(p.host)}</div>
        <div class="card__title">${esc(shortName(p.name))}</div>
        <div class="card__de">${esc(p.de)}</div>
        <p class="card__desc">${esc(p.desc)}</p>
        <div class="card__tags">
          <span class="tag">${esc(p.skill)}</span>
          <span class="tag">${esc(p.genre)}</span>
        </div>
        <div class="card__meta">
          <span>⏱ ${fmtMin(p.min)}</span>
          <span>🎚 ${p.speed}</span>
          <span>≡ ${p.episodes} ep.</span>
        </div>
      </div>`;
    el.addEventListener("click", () => openModal(p));
    return el;
  }

  // Apple titles carry a long "| Audios | DW Deutsch lernen" tail – trim it for cards.
  function shortName(n) {
    return n.split("|")[0].replace(/\s*[-––]\s*$/, "").trim() || n;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function render() {
    const list = PODCASTS.filter((p) => matches(p)).sort(SORTS[state.sort]);

    countEl.innerHTML = `Found <em>${list.length}</em> ${plural(list.length, "podcast", "podcasts", "podcasts")}`;

    grid.innerHTML = "";
    if (!list.length) {
      grid.className = "";
      grid.innerHTML = `
        <div class="empty">
          <h3>Nothing found</h3>
          <p class="lede">Try removing some filters or changing your search.</p>
          <button class="btn btn--brand" id="resetEmpty">Reset everything</button>
        </div>`;
      $("#resetEmpty").addEventListener("click", resetAll);
      updateChipCounts();
      syncUrl();
      return;
    }

    const g = GROUPERS[state.group];
    if (!g) {
      const wrap = document.createElement("div");
      wrap.className = "grid";
      wrap.dataset.view = state.view;
      list.forEach((p) => wrap.appendChild(card(p)));
      grid.className = "";
      grid.appendChild(wrap);
    } else {
      grid.className = "";
      const buckets = new Map();
      list.forEach((p) => {
        const k = g.key(p);
        if (!buckets.has(k)) buckets.set(k, []);
        buckets.get(k).push(p);
      });
      const keys = [...buckets.keys()].sort((a, b) =>
        g.order ? g.order.indexOf(a) - g.order.indexOf(b) : String(a).localeCompare(String(b), "en")
      );
      keys.forEach((k) => {
        const items = buckets.get(k);
        const sec = document.createElement("section");
        sec.className = "group";
        sec.innerHTML = `
          <div class="group__head">
            <h3 class="group__title">${esc(g.label(k))}</h3>
            <span class="group__rule"></span>
            <span class="group__count">${items.length}</span>
          </div>
          <div class="grid" data-view="${state.view}"></div>`;
        const inner = $(".grid", sec);
        items.forEach((p) => inner.appendChild(card(p)));
        grid.appendChild(sec);
      });
    }

    revealObserver();
    updateChipCounts();
    syncUrl();
  }

  /* ---------- chip counters ---------- */
  function updateChipCounts() {
    $$(".chip").forEach((chip) => {
      const facet = chip.dataset.facet;
      const val = chip.dataset.value;
      const base = PODCASTS.filter((p) => matches(p, facet));
      const n = base.filter((p) => (facet === "dur" ? durOf(p)?.id : p[facet]) === val).length;
      const slot = $(".chip__n", chip);
      if (slot) slot.textContent = n;
      chip.disabled = n === 0 && !state[facet].has(val);
      chip.style.opacity = chip.disabled ? 0.35 : "";
    });
    const active = FACETS.reduce((n, f) => n + state[f].size, 0) + (state.q ? 1 : 0);
    $("#clearBtn").hidden = active === 0;
    $("#activeCount").textContent = active ? `· active filters: ${active}` : "";
    updateMoreFiltersBadge();
  }

  /* ---------- filter UI ---------- */
  // Only "level" renders inline – every other facet lives behind the
  // "Ещё фильтры" toggle so the panel doesn't open with 20+ buttons at once.
  const EXTRA_FACETS = FACETS.filter((f) => f !== "level");

  function buildChips() {
    const defs = [
      { facet: "level", label: "Level", values: LEVELS.filter((l) => PODCASTS.some((p) => p.level === l)) },
      { facet: "skill", label: "Skill", values: uniq(PODCASTS.map((p) => p.skill)).sort((a, b) => a.localeCompare(b, "en")) },
      { facet: "genre", label: "Format", values: uniq(PODCASTS.map((p) => p.genre)).sort((a, b) => a.localeCompare(b, "en")) },
      { facet: "speed", label: "Speech pace", values: ["slow", "medium", "fast"].filter((v) => PODCASTS.some((p) => p.speed === v)) },
      { facet: "dur", label: "Length", values: DUR.filter((d) => PODCASTS.some((p) => d.test(p))).map((d) => d.id) },
      { facet: "format", label: "Type", values: uniq(PODCASTS.map((p) => p.format)) },
    ];

    const levelHost = $("#levelRow");
    const moreHost = $("#filtersMore");
    defs.forEach((d) => {
      const row = document.createElement("div");
      row.className = "filter-row";
      row.innerHTML = `<span class="filter-row__label">${d.label}</span><div class="chips"></div>`;
      const chips = $(".chips", row);
      d.values.forEach((v) => {
        const label = d.facet === "dur" ? DUR.find((x) => x.id === v).label : v;
        const b = document.createElement("button");
        b.className = "chip";
        b.type = "button";
        b.dataset.facet = d.facet;
        b.dataset.value = v;
        if (d.facet === "level") b.dataset.level = v;
        b.setAttribute("aria-pressed", "false");
        b.innerHTML = `${esc(label)} <span class="chip__n"></span>`;
        b.addEventListener("click", () => {
          state[d.facet].has(v) ? state[d.facet].delete(v) : state[d.facet].add(v);
          b.setAttribute("aria-pressed", String(state[d.facet].has(v)));
          render();
        });
        chips.appendChild(b);
      });
      (d.facet === "level" ? levelHost : moreHost).appendChild(row);
    });
  }

  function setMoreFiltersOpen(open) {
    const host = $("#filtersMore");
    const btn = $("#moreFiltersBtn");
    if (!host || !btn) return;
    host.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    $("#moreFiltersLabel").textContent = open ? "Fewer filters" : "More filters";
  }

  function updateMoreFiltersBadge() {
    const badge = $("#moreFiltersBadge");
    if (!badge) return;
    const n = EXTRA_FACETS.reduce((s, f) => s + state[f].size, 0);
    badge.textContent = n || "";
    badge.hidden = !n;
  }

  function syncChipsFromState() {
    $$(".chip").forEach((c) => c.setAttribute("aria-pressed", String(state[c.dataset.facet].has(c.dataset.value))));
  }

  function resetAll() {
    state.q = "";
    FACETS.forEach((f) => state[f].clear());
    $("#search").value = "";
    syncChipsFromState();
    render();
  }

  /* ---------- modal ---------- */
  const dlg = $("#detail");

  function openModal(p) {
    const L = p.links;
    const link = (href, label, sub, cls) =>
      href ? `<a class="btn ${cls || ""}" href="${href}" target="_blank" rel="noopener noreferrer">${label}<span aria-hidden="true">↗</span></a>` : "";

    $("#detailBody").innerHTML = `
      <div class="modal__top">
        <div class="modal__art"><img src="${p.art}" alt="Podcast cover: ${esc(p.name)}" width="600" height="600"></div>
        <div class="modal__head">
          <h3>${esc(shortName(p.name))}</h3>
          <div class="modal__host">${esc(p.host)}</div>
          <div class="modal__badges">
            <span class="lvl" data-l="${p.level}">${p.level}</span>
            <span class="tag">${esc(p.skill)}</span>
            <span class="tag">${esc(p.genre)}</span>
          </div>
        </div>
        <button class="modal__close" id="detailClose" aria-label="Close">✕</button>
      </div>
      <div class="modal__scroll">
        <div class="modal__body">
          <p class="modal__de">${esc(p.de)}</p>
          <p>${esc(p.desc)}</p>
          <div class="spec">
            <div class="spec__item"><div class="spec__k">Episode length</div><div class="spec__v">${fmtMin(p.min)}</div></div>
            <div class="spec__item"><div class="spec__k">Speech pace</div><div class="spec__v">${p.speed}</div></div>
            <div class="spec__item"><div class="spec__k">Explanations</div><div class="spec__v">${p.explain}</div></div>
            <div class="spec__item"><div class="spec__k">Episodes</div><div class="spec__v">${p.episodes}</div></div>
          </div>
          <div>
            <div class="spec__k" style="margin-bottom:10px">Where to listen</div>
            <div class="links">
              ${link(L.apple, "Apple Podcasts", "", "btn--brand")}
              ${link(L.spotify, "Spotify")}
              ${link(L.youtube, "YouTube")}
              ${link(L.site, "Podcast website", "", "btn--accent")}
              ${link(L.rss, "RSS")}
            </div>
          </div>
        </div>
        <div class="modal__foot">The Spotify and YouTube links open a search by title, so they don't break when a podcast moves.</div>
      </div>`;

    $("#detailClose").addEventListener("click", () => dlg.close());
    dlg.showModal();
  }

  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });

  /* ---------- URL state ---------- */
  function syncUrl() {
    const u = new URLSearchParams();
    if (state.q) u.set("q", state.q);
    FACETS.forEach((f) => state[f].size && u.set(f, [...state[f]].join(",")));
    if (state.sort !== "level") u.set("sort", state.sort);
    if (state.group !== "level") u.set("group", state.group);
    if (state.view !== "grid") u.set("view", state.view);
    const qs = u.toString();
    history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
  }

  function readUrl() {
    const u = new URLSearchParams(location.search);
    state.q = u.get("q") || "";
    FACETS.forEach((f) => {
      const raw = u.get(f);
      if (raw) raw.split(",").filter(Boolean).forEach((v) => state[f].add(v));
    });
    if (SORTS[u.get("sort")]) state.sort = u.get("sort");
    if (u.get("group") in GROUPERS) state.group = u.get("group");
    if (u.get("view") === "list") state.view = "list";
  }

  /* ---------- reveal on scroll ---------- */
  let io;
  const revealAll = () => $$(".reveal").forEach((el) => el.classList.add("in"));

  function revealObserver() {
    // A background tab never fires the observer, so don't animate there at all.
    if (!("IntersectionObserver" in window) || document.visibilityState !== "visible") {
      revealAll();
      return;
    }
    io?.disconnect();
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "80px" }
    );
    $$(".reveal:not(.in)").forEach((el) => io.observe(el));
  }

  /* ---------- hero collage ---------- */
  function heroArt() {
    const picks = [...PODCASTS].sort((a, b) => b.episodes - a.episodes).slice(0, 8);
    $$(".hero__art .tile img").forEach((img, i) => {
      const p = picks[i % picks.length];
      if (!p) return;
      img.src = p.art;
      img.alt = `Podcast cover: ${p.name}`;
    });
  }

  /* ---------- stats ---------- */
  function stats() {
    const eps = PODCASTS.reduce((n, p) => n + p.episodes, 0);
    const set = (id, v) => {
      const el = $("#" + id);
      if (el) el.textContent = v;
    };
    set("statTotal", PODCASTS.length);
    set("statEpisodes", eps.toLocaleString("en-US") + "+");
    set("statShort", PODCASTS.filter((p) => p.min <= 10).length);
    set("statTopics", uniq(PODCASTS.map((p) => p.genre)).length);
  }

  /* ---------- init ---------- */
  function init() {
    readUrl();
    buildChips();
    syncChipsFromState();
    heroArt();
    stats();

    const search = $("#search");
    search.value = state.q;
    let t;
    search.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        state.q = search.value.trim();
        $("#searchClear").hidden = !state.q;
        render();
      }, 180);
    });
    $("#searchClear").hidden = !state.q;
    $("#searchClear").addEventListener("click", () => {
      search.value = "";
      state.q = "";
      $("#searchClear").hidden = true;
      search.focus();
      render();
    });

    const sortSel = $("#sort");
    sortSel.value = state.sort;
    sortSel.addEventListener("change", () => {
      state.sort = sortSel.value;
      render();
    });

    const groupSel = $("#group");
    groupSel.value = state.group;
    groupSel.addEventListener("change", () => {
      state.group = groupSel.value;
      render();
    });

    $$("[data-view-btn]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.viewBtn === state.view));
      b.addEventListener("click", () => {
        state.view = b.dataset.viewBtn;
        $$("[data-view-btn]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.viewBtn === state.view)));
        render();
      });
    });

    $("#clearBtn").addEventListener("click", () => {
      resetAll();
      setMoreFiltersOpen(false);
    });

    // start expanded only if the URL already carried a non-level filter,
    // so a shared link never hides the selection that produced it
    setMoreFiltersOpen(EXTRA_FACETS.some((f) => state[f].size));
    $("#moreFiltersBtn")?.addEventListener("click", () => {
      setMoreFiltersOpen($("#filtersMore").hidden);
    });

    $("#randomBtn").addEventListener("click", () => {
      const pool = PODCASTS.filter((p) => matches(p));
      if (pool.length) openModal(pool[Math.floor(Math.random() * pool.length)]);
    });

    // mobile nav
    $("#burger")?.addEventListener("click", () => $(".nav").classList.toggle("open"));
    $$(".nav__links a").forEach((a) => a.addEventListener("click", () => $(".nav").classList.remove("open")));

    // back to top
    const top = $("#toTop");
    addEventListener("scroll", () => top.classList.toggle("show", scrollY > 700), { passive: true });
    top.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

    addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== search) {
        e.preventDefault();
        search.focus();
      }
      if (e.key === "Escape" && document.activeElement === search) search.blur();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible") revealAll();
    });

    render();
    revealObserver();
  }

  document.readyState === "loading" ? addEventListener("DOMContentLoaded", init) : init();
})();
