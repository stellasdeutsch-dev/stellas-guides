/* ============================================================
   LEXICA 431 - 3D-стол (three.js)
   Предметы кликабельны, точки-хотспоты проецируются из 3D в DOM.
   ============================================================ */
import * as THREE from './vendor/three.module.min.js';

const canvas = document.getElementById('scene');
const hotsEl = document.getElementById('hotspots');
const hintEl = document.getElementById('stageHint');
const fallback = document.getElementById('stageFallback');
const DATA = (window.LEX && window.LEX.TABLE) || [];

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: window.innerWidth > 800, alpha: true, powerPreference: 'high-performance' });
} catch (e) {
  fallback.hidden = false;
  hotsEl.style.display = 'none';
}

if (renderer) {
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.32;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x061a12, 0.032);
  /* a small lit room to mirror: without it steel and gold stay black */
  {
    const room = new THREE.Scene(), box = new THREE.BoxGeometry(1, 1, 1);
    const lamp = (c, i, x, y, z, w, h, d) => { const m = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i) })); m.position.set(x, y, z); m.scale.set(w, h, d); room.add(m); };
    room.add(new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), new THREE.MeshBasicMaterial({ color: 0x14251c, side: THREE.BackSide })));
    lamp(0xffe3b0, 9, 0, 5.6, 0, 6, .2, 3); lamp(0xffc987, 6, -8, 1.5, -2, .2, 5, 3); lamp(0xdff5ea, 4, 8, 2, 3, .2, 4, 4); lamp(0xffb45e, 5, 1, 1, -9, 3, 3, .2);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(room, 0.03).texture; pm.dispose();
  }

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 4.6, 6.4);
  camera.lookAt(0, 0.2, 0);

  /* ---------------- свет ---------------- */
  scene.add(new THREE.AmbientLight(0x4d7a66, 1.1));
  scene.add(new THREE.HemisphereLight(0xbfe6dc, 0x0a2418, .8));

  const key = new THREE.DirectionalLight(0xfff0d4, 3.1);
  key.position.set(-4, 7, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1; key.shadow.camera.far = 20;
  key.shadow.camera.left = -6; key.shadow.camera.right = 6;
  key.shadow.camera.top = 6; key.shadow.camera.bottom = -6;
  scene.add(key);

  const rim = new THREE.DirectionalLight(0x67e0b0, 1.1);
  rim.position.set(5, 3, -6);
  scene.add(rim);

  const fill = new THREE.PointLight(0xffe6bc, 22, 14, 2);
  fill.position.set(2.5, 3.4, 3.2);
  scene.add(fill);

  const candleLight = new THREE.PointLight(0xffb45e, 26, 10, 2);
  candleLight.position.set(0, 1.5, -1.8);
  scene.add(candleLight);

  /* ---------------- материалы ---------------- */
  const M = {
    cloth:   new THREE.MeshStandardMaterial({ color: 0x1b5a41, roughness: 0.96, metalness: 0.0, envMapIntensity: .35 }),
    wood:    new THREE.MeshStandardMaterial({ color: 0x5a3219, roughness: 0.6, metalness: 0.05 }),
    china:   new THREE.MeshStandardMaterial({ color: 0xf2ece0, roughness: 0.35, metalness: 0.05 }),
    gold:    new THREE.MeshStandardMaterial({ color: 0xe8c583, roughness: 0.22, metalness: 1.0 }),
    steel:   new THREE.MeshStandardMaterial({ color: 0xd7dbd6, roughness: 0.24, metalness: 1.0 }),
    glass:   new THREE.MeshStandardMaterial({ color: 0xbfe6dc, roughness: 0.05, metalness: 0.0, transparent: true, opacity: 0.45 }),
    bottle:  new THREE.MeshStandardMaterial({ color: 0x1d6b48, roughness: 0.12, metalness: 0.25, transparent: true, opacity: 0.82 }),
    paper:   new THREE.MeshStandardMaterial({ color: 0x0b1d15, roughness: 0.85 }),
    napkin:  new THREE.MeshStandardMaterial({ color: 0xf0e2c4, roughness: 1.0, envMapIntensity: .5 }),
    wax:     new THREE.MeshStandardMaterial({ color: 0xf6e3b8, roughness: 0.6 }),
    flame:   new THREE.MeshBasicMaterial({ color: 0xffd08a })
  };

  /* linen weave: the tile is drawn over the cloth colour, so the green stays */
  {
    const im = new Image();
    im.onload = () => {
      const tex = (c) => { const cv = document.createElement('canvas'); cv.width = cv.height = 320; const g = cv.getContext('2d'); g.fillStyle = c; g.fillRect(0, 0, 320, 320); g.drawImage(im, 0, 0); g.drawImage(im, 0, 0); g.drawImage(im, 0, 0);
        const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
      const a = tex('#d9d9d9'); a.repeat.set(5, 5); M.cloth.map = a; M.cloth.needsUpdate = true;
      const b = tex('#eeeeee'); M.napkin.map = b; M.napkin.needsUpdate = true;
    };
    im.src = new URL('../../media/tx-linen.webp', import.meta.url).href;
  }

  /* ---------------- сцена ---------------- */
  const root = new THREE.Group();
  scene.add(root);

  // стол
  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(3.05, 3.05, 0.3, 72), M.cloth);
  tableTop.position.y = -0.15;
  tableTop.receiveShadow = true;
  root.add(tableTop);

  const edge = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.035, 10, 90), M.gold);
  edge.rotation.x = Math.PI / 2;
  edge.position.y = 0.0;
  root.add(edge);

  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.55, 2.4, 24), M.wood);
  leg.position.y = -1.5;
  root.add(leg);

  const foot = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.16, 32), M.wood);
  foot.position.y = -2.7;
  root.add(foot);

  const pick = [];               // меши для рейкаста
  const anchors = [];            // { id, v3 }
  const items = {}, order = [];  // laid one by one, the chosen one hops

  function register(group, id, anchorY) {
    group.traverse(o => { if (o.isMesh) { o.userData.id = id; o.castShadow = true; pick.push(o); } });
    group.scale.multiplyScalar(1.36); group.position.x *= 1.36; group.position.z *= 1.2;
    const v = new THREE.Vector3(group.position.x, (anchorY || 0.35) * 1.36, group.position.z);
    anchors.push({ id, local: v });
    root.add(group);
    items[id] = { g: group, y: group.position.y, hop: 9 }; order.push(id);
    return group;
  }

  /* --- der Teller --- */
  {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.5, 0.05, 48), M.china);
    const rimR = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.045, 8, 48), M.china);
    rimR.rotation.x = Math.PI / 2; rimR.position.y = 0.035;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.008, 6, 48), M.gold);
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.04;
    g.add(base, rimR, ring);
    g.position.set(0, 0.03, 0.35);
    register(g, 'teller', 0.28);
  }

  /* --- die Gabel --- */
  {
    const g = new THREE.Group();
    const h = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.02, 0.5), M.steel);
    h.position.z = 0.16;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.018, 0.12), M.steel);
    head.position.z = -0.12;
    g.add(h, head);
    for (let i = 0; i < 3; i++) {
      const t = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.016, 0.14), M.steel);
      t.position.set(-0.03 + i * 0.03, 0, -0.24);
      g.add(t);
    }
    g.position.set(-1.0, 0.02, 0.4);
    register(g, 'gabel', 0.22);
  }

  /* --- das Messer --- */
  {
    const g = new THREE.Group();
    const h = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 0.42), M.wood);
    h.position.z = 0.22;
    const bl = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.014, 0.5), M.steel);
    bl.position.z = -0.2;
    g.add(h, bl);
    g.position.set(0.98, 0.02, 0.4);
    register(g, 'messer', 0.22);
  }

  /* --- der Löffel --- */
  {
    const g = new THREE.Group();
    const h = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.018, 0.42), M.steel);
    h.position.z = 0.2;
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), M.steel);
    bowl.rotation.x = Math.PI;
    bowl.scale.set(1, 0.42, 1.5);
    bowl.position.set(0, 0.02, -0.13);
    g.add(h, bowl);
    g.position.set(1.32, 0.02, 0.4);
    register(g, 'loeffel', 0.22);
  }

  /* --- das Glas --- */
  {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.15, 0.5, 32, 1, true), M.glass);
    body.position.y = 0.25;
    const bottom = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 32), M.glass);
    bottom.position.y = 0.015;
    const water = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.15, 0.3, 32), M.glass);
    water.position.y = 0.16;
    const lip = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.012, 8, 32), M.gold);
    lip.rotation.x = Math.PI / 2; lip.position.y = 0.5;
    g.add(body, bottom, water, lip);
    g.position.set(0.9, 0, -0.75);
    register(g, 'glas', 0.7);
  }

  /* --- die Flasche --- */
  {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.7, 28), M.bottle);
    body.position.y = 0.35;
    const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.23, 0.25, 28), M.bottle);
    shoulder.position.y = 0.82;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.35, 24), M.bottle);
    neck.position.y = 1.1;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.1, 24), M.gold);
    cap.position.y = 1.3;
    const label = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.28, 28), M.wax);
    label.position.y = 0.34;
    g.add(body, shoulder, neck, cap, label);
    g.position.set(-1.55, 0, -1.05);
    register(g, 'flasche', 1.45);
  }

  /* --- die Speisekarte --- */
  {
    const g = new THREE.Group();
    const card = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.03, 1.0), M.paper);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.032, 0.86), M.gold);
    trim.position.y = 0.004;
    const trim2 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.034, 0.8), M.paper);
    trim2.position.y = 0.008;
    g.add(card, trim, trim2);
    g.position.set(-0.55, 0.02, 1.5);
    g.rotation.y = -0.25;
    register(g, 'karte', 0.25);
  }

  /* --- die Kerze --- */
  let flame; const flameLightBase = 26;
  {
    const g = new THREE.Group();
    const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.1, 24), M.gold);
    holder.position.y = 0.05;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.18, 16), M.gold);
    stem.position.y = 0.18;
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.09, 0.1, 20), M.gold);
    cup.position.y = 0.3;
    const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.62, 20), M.wax);
    wax.position.y = 0.66;
    flame = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.2, 12), M.flame);
    flame.position.y = 1.08;
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffb45e, transparent: true, opacity: 0.16 }));
    glow.position.y = 1.06;
    g.add(holder, stem, cup, wax, flame, glow);
    g.position.set(0, 0, -1.5);
    register(g, 'kerze', 1.3);
  }

  /* --- die Serviette --- */
  {
    const g = new THREE.Group();
    const a = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.05, 0.62), M.napkin);
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, 0.58), M.napkin);
    b.position.set(0.02, 0.045, -0.02); b.rotation.y = 0.12;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.028, 10, 26), M.gold);
    ring.rotation.z = Math.PI / 2; ring.position.set(0, 0.05, 0.05);
    g.add(a, b, ring);
    g.position.set(-1.75, 0.02, 0.55);
    g.rotation.y = 0.3;
    register(g, 'serviette', 0.3);
  }

  /* ---------------- хотспоты ---------------- */
  const hsMap = {};
  DATA.forEach(o => {
    const d = document.createElement('div');
    d.className = 'hs';
    d.dataset.id = o.id;
    d.innerHTML = '<b></b><i>' + o.art + ' ' + o.de + '</i>';
    d.addEventListener('click', ev => { ev.stopPropagation(); select(o.id); });
    hotsEl.appendChild(d);
    hsMap[o.id] = d;
  });

  /* ---------------- взаимодействие ---------------- */
  let targetRotY = 0.35, curRotY = 0.35;
  let targetTilt = 0, curTilt = 0;
  let dragging = false, lastX = 0, lastY = 0, moved = 0, idle = 0;

  function onDown(e) {
    dragging = true; moved = 0;
    lastX = (e.touches ? e.touches[0].clientX : e.clientX);
    lastY = (e.touches ? e.touches[0].clientY : e.clientY);
    hintEl.classList.add('off');
  }
  function onMove(e) {
    if (!dragging) return;
    const x = (e.touches ? e.touches[0].clientX : e.clientX);
    const y = (e.touches ? e.touches[0].clientY : e.clientY);
    const dx = x - lastX, dy = y - lastY;
    lastX = x; lastY = y;
    moved += Math.abs(dx) + Math.abs(dy);
    targetRotY += dx * 0.007;
    targetTilt = Math.max(-0.18, Math.min(0.42, targetTilt + dy * 0.004));
    idle = 0;
    if (e.cancelable) e.preventDefault();
  }
  function onUp(e) {
    if (dragging && moved < 6) rayPick(e);
    dragging = false;
  }
  canvas.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove, { passive: false });
  window.addEventListener('pointerup', onUp);
  canvas.addEventListener('touchstart', onDown, { passive: true });
  window.addEventListener('touchmove', onMove, { passive: false });
  window.addEventListener('touchend', onUp);

  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function rayPick(e) {
    const r = canvas.getBoundingClientRect();
    const cx = (e.changedTouches ? e.changedTouches[0].clientX : e.clientX);
    const cy = (e.changedTouches ? e.changedTouches[0].clientY : e.clientY);
    if (cx == null) return;
    ndc.x = ((cx - r.left) / r.width) * 2 - 1;
    ndc.y = -((cy - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pick, false)[0];
    if (hit && hit.object.userData.id) select(hit.object.userData.id);
  }

  let selected = null;
  function select(id) {
    selected = id;
    window.LEX && window.LEX.showObject(id);
    const a = anchors.find(x => x.id === id);
    if (items[id]) items[id].hop = 0;
    if (a) {
      const want = -Math.atan2(a.local.x, a.local.z);
      // выбираем ближайший эквивалент угла, чтобы стол не проворачивался лишний круг
      const k = Math.round((targetRotY - want) / (Math.PI * 2));
      targetRotY = want + k * Math.PI * 2;
      targetTilt = 0.12;
    }
    idle = -260;
    hintEl.classList.add('off');
  }

  /* ---------------- размер ---------------- */
  function resize() {
    const r = canvas.parentElement.getBoundingClientRect();
    if (!r.width || !r.height) return;
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    // на узких экранах отодвигаем камеру, чтобы стол влезал целиком
    const z = r.width < 520 ? 7.15 : (r.width < 900 ? 6.9 : 6.4);
    camera.position.set(0, z * (r.width < 520 ? 0.84 : 0.72), z);
    camera.lookAt(0, 0.15, 0);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas.parentElement);
  resize();

  /* ---------------- цикл ---------------- */
  const v = new THREE.Vector3();
  let t = 0, visible = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0.02 })
    .observe(canvas.parentElement);

  /* the table is laid: every thing drops from above with a small bounce */
  let laid = REDUCED ? 99 : 0;
  const drop = p => { if (p <= 0) return 1; if (p >= 1) return 0; if (p < .55) { const q = p / .55; return 1 - q * q; } const q = (p - .55) / .45; return .07 * Math.sin(Math.PI * q); };
  function place(dt) {
    if (laid < 6) laid += dt;
    order.forEach((id, i) => {
      const o = items[id], p = (laid - .25 - i * .13) / .62;
      o.hop += dt; const h = o.hop < .7 && !REDUCED ? Math.abs(Math.sin(o.hop / .7 * Math.PI * 2)) * .42 * (1 - o.hop / .7) : 0;
      o.g.position.y = o.y + drop(p) * 4.2 + h; o.g.visible = p > 0 || REDUCED;
    });
  }

  let seen = false;
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    if (!seen) { const b = canvas.getBoundingClientRect(); seen = REDUCED || b.top < innerHeight * .72; }
    if (seen) place(0.016); else place(0);
    t += 0.016;

    if (!dragging) {
      idle++;
      if (idle > 180 && !REDUCED) targetRotY += 0.0016;
    }
    curRotY += (targetRotY - curRotY) * 0.075;
    curTilt += (targetTilt - curTilt) * 0.075;
    root.rotation.y = curRotY;
    root.rotation.x = curTilt;

    // мерцание свечи
    const fl = 0.82 + Math.sin(t * 9.1) * 0.09 + Math.sin(t * 21.7) * 0.06;
    candleLight.intensity = flameLightBase * fl;
    if (flame) { flame.scale.set(1, 0.9 + fl * 0.2, 1); flame.position.x = Math.sin(t * 6.3) * 0.006; }

    renderer.render(scene, camera);

    // проекция хотспотов
    const r = canvas.getBoundingClientRect();
    anchors.forEach(a => {
      v.copy(a.local).applyMatrix4(root.matrixWorld).project(camera);
      const el = hsMap[a.id];
      if (!el) return;
      const behind = v.z > 1 || (laid < 3 && !items[a.id].g.visible);
      el.style.opacity = behind ? 0 : 1;
      el.style.pointerEvents = behind ? 'none' : 'auto';
      el.style.left = ((v.x * 0.5 + 0.5) * r.width) + 'px';
      el.style.top = ((-v.y * 0.5 + 0.5) * r.height) + 'px';
    });
  }
  frame();

  // первое знакомство
  setTimeout(() => hintEl.classList.add('off'), 9000);
}
