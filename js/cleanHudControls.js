document.addEventListener("DOMContentLoaded", () => {
  const vp = document.querySelector(".viewport-panel");
  if (!vp || typeof MOLECULE_DB === "undefined") return;

  const st = document.createElement("style");
  st.textContent = `
    .top-bar{display:flex!important;flex-wrap:wrap!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;padding:10px 12px!important}
    .top-bar .brand{order:1!important;display:flex!important;align-items:center!important;gap:8px!important}
    #lang-toggle{order:2!important;position:relative!important;z-index:50!important;margin-left:auto!important;padding:6px 12px!important;font-size:.8rem!important;background:#1b2438!important;color:#38bdf8!important;border:1px solid #38bdf8!important;border-radius:20px!important;white-space:nowrap!important}
    .top-bar .search-box{order:3!important;flex:1 1 100%!important;width:100%!important;min-width:0!important;max-width:100%!important}
    .top-bar .search-box input{min-width:0!important;width:100%!important}
    .viewport-panel .top-left,.viewport-panel .top-right,.viewport-panel .bottom-controls{display:none!important}
    .hud-m{position:absolute;top:10px;right:10px;display:flex;gap:6px;z-index:30}
    .hud-p{background:rgba(15,23,42,.92);color:#38bdf8;border:1px solid #38bdf8;padding:6px 11px;border-radius:20px;font-size:.76rem;font-weight:700;cursor:pointer}
    .hud-p.muted{color:#94a3b8;border-color:#283552}
    .hud-d{position:absolute;top:48px;right:10px;width:235px;background:rgba(19,26,42,.97);border:1px solid #283552;border-radius:14px;padding:12px;z-index:35;display:flex;flex-direction:column;gap:8px;box-shadow:0 12px 30px rgba(0,0,0,.6)}
    .hud-d.hide,.presets-bar.bar-hidden{display:none!important}
    .hud-l{font-size:.65rem;text-transform:uppercase;color:#94a3b8;font-weight:700}
    .hud-r{display:grid;grid-template-columns:1fr 1fr;gap:6px}
    .hud-b{background:#1b2438;color:#cbd5e1;border:1px solid #283552;padding:6px;border-radius:8px;font-size:.75rem;font-weight:600;cursor:pointer}
    .hud-b.active{background:rgba(56,189,248,.22);color:#38bdf8;border-color:#38bdf8}
  `;
  document.head.appendChild(st);

  let soundOn = true, actx = null;
  function beep(t) {
    if (!soundOn) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      const now = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
      o.type = t === "switch" ? "triangle" : "sine";
      o.frequency.setValueAtTime(t === "atom" ? 540 : 440, now);
      o.frequency.exponentialRampToValueAtTime(t === "atom" ? 880 : 620, now + 0.08);
      g.gain.setValueAtTime(0.1, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      o.connect(g); g.connect(actx.destination); o.start(now); o.stop(now + 0.11);
    } catch (e) {}
  }

  let mol = MOLECULE_DB.cisplatin, iso = "cis", lang = "hi", tab = "overview", view = "3d";
  let showAng = true, showLbl = true, rot = true, tapCol = true;
  const hlMap = new Map();
  const PAL = [{ h: 0xfbbf24, c: "#fbbf24" }, { h: 0xec4899, c: "#ec4899" }, { h: 0x10b981, c: "#10b981" }, { h: 0x38bdf8, c: "#38bdf8" }];

  function toggleHL(id) {
    if (!tapCol) return;
    if (hlMap.has(id)) hlMap.delete(id);
    else hlMap.set(id, PAL[hlMap.size % PAL.length]);
  }

  const oldC = document.getElementById("canvas-container");
  const box3D = document.createElement("div");
  box3D.id = "canvas-container"; box3D.style.cssText = "width:100%;height:100%;display:block;";
  oldC.replaceWith(box3D);

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(45, box3D.clientWidth / (box3D.clientHeight || 360), 0.1, 100);
  cam.position.set(0, 1.5, 9.5);
  const ren = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  ren.setSize(box3D.clientWidth || window.innerWidth, box3D.clientHeight || 360);
  ren.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  box3D.appendChild(ren.domElement);

  const ctrl = new THREE.OrbitControls(cam, ren.domElement); ctrl.enableDamping = true;
  const root = new THREE.Group(), angG = new THREE.Group(), lblG = new THREE.Group();
  scene.add(root); root.add(angG); root.add(lblG);
  scene.add(new THREE.AmbientLight(0xffffff, 0.75));
  const dl = new THREE.DirectionalLight(0xffffff, 0.95); dl.position.set(6, 8, 7); scene.add(dl);
  let meshes = [], nodes2D = [];

  function sprite(txt, col, bg) {
    const c = document.createElement("canvas"); c.width = 256; c.height = 128;
    const x = c.getContext("2d"); x.fillStyle = bg; x.beginPath();
    if (x.roundRect) x.roundRect(22, 26, 212, 76, 20); else x.rect(22, 26, 212, 76);
    x.fill(); x.font = "bold 40px sans-serif"; x.fillStyle = col; x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText(txt, 128, 66);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false }));
    s.scale.set(1.05, 0.52, 1); return s;
  }

  function renderAll() {
    if (!mol || typeof buildMoleculeStructure !== "function") return;
    const s = buildMoleculeStructure(mol, iso);
    for (let i = root.children.length - 1; i >= 0; i--) {
      if (root.children[i] !== angG && root.children[i] !== lblG) root.remove(root.children[i]);
    }
    angG.clear(); lblG.clear(); meshes = []; const map = {};

    s.atoms.forEach((a) => {
      const eSt = (typeof ELEMENT_STYLES !== "undefined" && ELEMENT_STYLES[a.element]) || { color: 0x38bdf8, radius: 0.45, name: a.element };
      const hl = hlMap.get(a.id), col = hl ? hl.h : eSt.color;
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(hl ? eSt.radius * 1.15 : eSt.radius, 28, 28),
        new THREE.MeshStandardMaterial({ color: col, emissive: hl ? col : 0, emissiveIntensity: hl ? 0.45 : 0, roughness: 0.25 })
      );
      m.position.set(...a.pos); m.userData = { ...a, fullName: eSt.name };
      root.add(m); meshes.push(m); map[a.id] = new THREE.Vector3(...a.pos);

      const v = new THREE.Vector3(...a.pos), d = v.lengthSq() > 0.01 ? v.clone().normalize() : new THREE.Vector3(0, -1, 0);
      const sp = sprite(a.label, hl ? hl.c : "#fff", "rgba(15,23,42,.88)");
      sp.position.copy(a.id === 0 ? new THREE.Vector3(0, -(eSt.radius + 0.48), 0.35) : v.clone().addScaledVector(d, eSt.radius + 0.44));
      lblG.add(sp);
    });

    s.bonds.forEach((b) => {
      const p1 = map[b.from], p2 = map[b.to]; if (!p1 || !p2) return;
      const hl = hlMap.get(b.from) || hlMap.get(b.to), dir = new THREE.Vector3().subVectors(p2, p1);
      const cyl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.09, dir.length(), 14),
        new THREE.MeshStandardMaterial({ color: hl ? hl.h : (b.dashed ? 0xf43f5e : 0xcbd5e1), transparent: !!b.dashed, opacity: b.dashed ? 0.55 : 0.95 })
      );
      cyl.position.copy(p1).add(p2).multiplyScalar(0.5);
      cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      root.add(cyl);
    });

    s.angles.forEach((ang, idx) => {
      const vA = map[ang.a], vC = map[ang.center], vB = map[ang.b]; if (!vA || !vC || !vB) return;
      const dA = new THREE.Vector3().subVectors(vA, vC).normalize(), dB = new THREE.Vector3().subVectors(vB, vC).normalize();
      const rad = dA.angleTo(dB), arcR = idx === 0 ? 0.92 : 1.28;
      let ax = new THREE.Vector3().crossVectors(dA, dB); ax = ax.lengthSq() < 0.0001 ? new THREE.Vector3(0, 0, -1) : ax.normalize();
      const pts = []; for (let i = 0; i <= 20; i++) pts.push(dA.clone().applyAxisAngle(ax, (i / 20) * rad).multiplyScalar(arcR).add(vC));
      angG.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: idx === 0 ? 0x38bdf8 : 0xfbbf24 })));
      const bg = sprite(ang.label, idx === 0 ? "#38bdf8" : "#fbbf24", "rgba(6,16,29,.92)");
      bg.position.copy(pts[10]).addScaledVector(pts[10].clone().sub(vC).normalize(), 0.28); bg.scale.set(0.95, 0.48, 1); angG.add(bg);
    });

    angG.visible = showAng; lblG.visible = showLbl; draw2D(s);
  }

  function draw2D(s) {
    const c = document.getElementById("canvas-2d"); if (!c) return;
    const p = c.parentElement, dpr = Math.min(window.devicePixelRatio || 1, 2), w = p.clientWidth || 360, h = p.clientHeight || 360;
    c.width = w * dpr; c.height = h * dpr; c.style.width = w + "px"; c.style.height = h + "px";
    const ctx = c.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);

    let maxC = 1.8;
    s.atoms.forEach((a) => { maxC = Math.max(maxC, Math.abs(a.pos[0] + a.pos[2] * 0.35), Math.abs(a.pos[1] - a.pos[2] * 0.25)); });
    const sc = (Math.min(w, h) * 0.36) / maxC, cx = w / 2, cy = h / 2, proj = {};
    s.atoms.forEach((a) => { proj[a.id] = { x: cx + (a.pos[0] + a.pos[2] * 0.35) * sc, y: cy - (a.pos[1] - a.pos[2] * 0.25) * sc, a }; });

    s.bonds.forEach((b) => {
      const p1 = proj[b.from], p2 = proj[b.to]; if (!p1 || !p2) return;
      const hl = hlMap.get(b.from) || hlMap.get(b.to);
      ctx.save(); ctx.strokeStyle = hl ? hl.c : (b.dashed ? "#f43f5e" : "#cbd5e1"); ctx.lineWidth = hl ? 4.5 : 3.2;
      if (b.dashed) ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke(); ctx.restore();
    });

    nodes2D = [];
    Object.values(proj).forEach(({ x, y, a }) => {
      const eSt = (typeof ELEMENT_STYLES !== "undefined" && ELEMENT_STYLES[a.element]) || { color: 0x38bdf8, name: a.element };
      const baseC = "#" + Number(eSt.color).toString(16).padStart(6, "0"), hl = hlMap.get(a.id), activeC = hl ? hl.c : baseC, r = a.label.length > 3 ? 22 : 18;
      nodes2D.push({ x, y, r: r + 6, a, fullName: eSt.name });
      ctx.save(); ctx.fillStyle = hl ? activeC : "#131c31"; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = hl ? 4 : 2.8; ctx.strokeStyle = activeC; ctx.stroke();
      if (showLbl) { ctx.fillStyle = hl ? "#06101d" : "#f8fafc"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(a.label, x, y); }
      ctx.restore();
    });
  }

  function onTapAtom(d) {
    beep("atom"); toggleHL(d.id); renderAll();
    const t = document.getElementById("atom-inspector"), tx = document.getElementById("atom-info-text");
    if (t && tx) { tx.textContent = `${d.fullName} — ${d.role}`; t.classList.remove("hidden"); }
  }

  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  ren.domElement.addEventListener("pointerdown", (e) => {
    const r = ren.domElement.getBoundingClientRect();
    ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1; ptr.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(ptr, cam); const hits = ray.intersectObjects(meshes); if (hits.length) onTapAtom(hits[0].object.userData);
  });

  document.getElementById("canvas-2d")?.addEventListener("pointerdown", (e) => {
    const r = e.target.getBoundingClientRect(), tx = e.clientX - r.left, ty = e.clientY - r.top;
    for (const n of nodes2D) if (Math.hypot(tx - n.x, ty - n.y) <= n.r) { onTapAtom({ ...n.a, fullName: n.fullName }); break; }
  });

  (function loop() { requestAnimationFrame(loop); if (rot) root.rotation.y += 0.005; ctrl.update(); ren.render(scene, cam); })();

  function switchMolecule(q) {
    let f = typeof q === "object" ? q : MOLECULE_DB[q] || Object.values(MOLECULE_DB).find((m) =>
      m.name.toLowerCase().includes(String(q).toLowerCase()) || m.formula.toLowerCase().includes(String(q).toLowerCase()) ||
      (m.aliases && m.aliases.some((a) => a.toLowerCase().includes(String(q).toLowerCase())))
    );
    if (!f) return;
    beep("switch"); mol = f; iso = "cis"; hlMap.clear();
    const inp = document.getElementById("molecule-input"); if (inp) inp.value = f.name;
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set("mol-name", f.name); set("mol-formula", f.formula); set("mol-hybridization", f.hybridization);
    set("prop-geometry", f.geometry); set("prop-angles", f.bondAngles); set("prop-isomerism", f.isomerism); set("prop-magnetic", f.magnetic);
    document.getElementById("hud-iso")?.classList.toggle("hide", !f.hasCisTrans); renderTab(); renderAll();
  }

  function renderTab() {
    const b = document.getElementById("tab-content"); if (!b || !mol) return;
    b.innerHTML = `<div class="note-box">${tab === "overview" ? mol.overview[lang] : tab === "isomer" ? mol.isomerText[lang] : mol.angleText[lang]}</div>`;
  }

  window.ChemVizSwitchMolecule = switchMolecule;
  document.addEventListener("click", (e) => {
    const card = e.target.closest(".mol-card"); if (card) { const t = card.querySelector(".mol-card-title"); if (t) switchMolecule(t.textContent.trim()); }
    const chip = e.target.closest(".preset-chip"); if (chip?.dataset.id) switchMolecule(chip.dataset.id);
  });

  document.getElementById("search-btn")?.addEventListener("click", () => switchMolecule(document.getElementById("molecule-input")?.value));
  document.querySelectorAll(".tab-btn").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((x) => x.classList.remove("active")); b.classList.add("active"); tab = b.dataset.tab; renderTab();
  }));

  const mBar = document.createElement("div"); mBar.className = "hud-m";
  mBar.innerHTML = `<button id="h-opt" class="hud-p">⚙️ Options</button><button id="h-hide" class="hud-p muted">👁️ Hide</button>`; vp.appendChild(mBar);

  const drw = document.createElement("div"); drw.className = "hud-d hide";
  drw.innerHTML = `<span class="hud-l">View</span><div class="hud-r"><button id="h-3d" class="hud-b active">3D Model</button><button id="h-2d" class="hud-b">2D HD</button></div><div id="hud-iso"><span class="hud-l">Isomer</span><div class="hud-r"><button id="h-cis" class="hud-b active">Cis</button><button id="h-tra" class="hud-b">Trans</button></div></div><span class="hud-l">Controls & FX</span><div class="hud-r"><button id="h-ang" class="hud-b active">📐 Angles</button><button id="h-lbl" class="hud-b active">🏷️ Labels</button><button id="h-rot" class="hud-b active">🔄 Rotate</button><button id="h-bar" class="hud-b active">📋 Top Bar</button><button id="h-col" class="hud-b active">🎨 Colour</button><button id="h-snd" class="hud-b active">🔊 Sound</button></div><div class="hud-r"><button id="h-lng" class="hud-b active">🌐 Hinglish</button><button id="h-rst" class="hud-b">🎯 Reset</button></div>`;
  vp.appendChild(drw);

  document.getElementById("h-opt").onclick = () => { beep("tap"); drw.classList.toggle("hide"); };
  let hidden = false;
  document.getElementById("h-hide").onclick = (e) => { hidden = !hidden; drw.classList.add("hide"); document.getElementById("h-opt").style.display = hidden ? "none" : "inline-block"; e.target.textContent = hidden ? "👁️ Show" : "👁️ Hide"; };
  const toggleLang = () => { lang = lang === "hi" ? "en" : "hi"; const t = lang === "hi" ? "Hinglish" : "English"; const s = document.getElementById("lang-label"); if (s) s.textContent = t; document.getElementById("h-lng").textContent = "🌐 " + t; renderTab(); };
  document.getElementById("lang-toggle")?.addEventListener("click", toggleLang); document.getElementById("h-lng").onclick = toggleLang;
  document.getElementById("h-3d").onclick = () => { view = "3d"; box3D.classList.remove("hidden"); document.getElementById("canvas-2d")?.classList.add("hidden"); document.getElementById("h-3d").classList.add("active"); document.getElementById("h-2d").classList.remove("active"); };
  document.getElementById("h-2d").onclick = () => { view = "2d"; box3D.classList.add("hidden"); document.getElementById("canvas-2d")?.classList.remove("hidden"); document.getElementById("h-2d").classList.add("active"); document.getElementById("h-3d").classList.remove("active"); draw2D(buildMoleculeStructure(mol, iso)); };
  document.getElementById("h-cis").onclick = () => { iso = "cis"; document.getElementById("h-cis").classList.add("active"); document.getElementById("h-tra").classList.remove("active"); renderAll(); };
  document.getElementById("h-tra").onclick = () => { iso = "trans"; document.getElementById("h-tra").classList.add("active"); document.getElementById("h-cis").classList.remove("active"); renderAll(); };
  document.getElementById("h-ang").onclick = (e) => { showAng = !showAng; e.target.classList.toggle("active", showAng); angG.visible = showAng; };
  document.getElementById("h-lbl").onclick = (e) => { showLbl = !showLbl; e.target.classList.toggle("active", showLbl); lblG.visible = showLbl; renderAll(); };
  document.getElementById("h-rot").onclick = (e) => { rot = !rot; e.target.classList.toggle("active", rot); };
  document.getElementById("h-bar").onclick = (e) => { document.getElementById("presets-bar")?.classList.toggle("bar-hidden"); e.target.classList.toggle("active"); };
  document.getElementById("h-col").onclick = (e) => { tapCol = !tapCol; e.target.classList.toggle("active", tapCol); if (!tapCol) { hlMap.clear(); renderAll(); } };
  document.getElementById("h-snd").onclick = (e) => { soundOn = !soundOn; e.target.classList.toggle("active", soundOn); e.target.textContent = soundOn ? "🔊 Sound" : "🔇 Muted"; };
  document.getElementById("h-rst").onclick = () => { hlMap.clear(); cam.position.set(0, 1.5, 9.5); ctrl.target.set(0, 0, 0); root.rotation.set(0, 0, 0); renderAll(); };

  switchMolecule(MOLECULE_DB.cisplatin);
});
