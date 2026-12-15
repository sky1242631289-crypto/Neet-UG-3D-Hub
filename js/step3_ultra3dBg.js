/* step3_ultra3dBg.js - Ultra-Realistic 3D Molecular + DNA + Particle Starfield Background */
(function () {
  if (typeof THREE === "undefined") return;

  // 1. Replace old canvas cleanly with an enhanced high-DPI 3D canvas
  const oldCanvas = document.getElementById("spatial-3d-canvas");
  if (oldCanvas) oldCanvas.remove();

  const canvas = document.createElement("canvas");
  canvas.id = "ultra-3d-bg-canvas";
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    zIndex: "0",
    pointerEvents: "none"
  });
  document.body.prepend(canvas);

  // Enhance glass transparency slightly so the 3D scene shines through clearly
  const glassStyle = document.createElement("style");
  glassStyle.textContent = `
    .profile-capsule, .bento-card, .syllabus-card {
      background: rgba(13, 20, 38, 0.56) !important;
      backdrop-filter: blur(14px) !important;
      -webkit-backdrop-filter: blur(14px) !important;
    }
    .lab3d-showcase {
      background: linear-gradient(125deg, rgba(13, 148, 136, 0.25), rgba(37, 99, 235, 0.22), rgba(13, 20, 38, 0.68)) !important;
      backdrop-filter: blur(14px) !important;
      -webkit-backdrop-filter: blur(14px) !important;
    }
  `;
  document.head.appendChild(glassStyle);

  // 2. Three.js Scene, Camera & Renderer Setup
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050814, 0.032);

  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 120);
  camera.position.set(0, 0, 17);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Studio 3-Point Lighting for realistic glossy reflections
  scene.add(new THREE.AmbientLight(0xdbeafe, 0.55));

  const keyLight = new THREE.PointLight(0x2dd4bf, 2.8, 45);
  keyLight.position.set(8, 10, 12);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0x818cf8, 2.5, 45);
  rimLight.position.set(-10, -8, 10);
  scene.add(rimLight);

  const warmAccent = new THREE.PointLight(0xf472b6, 1.8, 35);
  warmAccent.position.set(0, -10, 6);
  scene.add(warmAccent);

  // 3. Hero Object A: Glossy 3D Molecular Cluster (Top-Right)
  const molGroup = new THREE.Group();
  molGroup.position.set(4.2, 2.2, -2.5);
  scene.add(molGroup);

  const centerMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    metalness: 0.25,
    roughness: 0.15,
    clearcoat: 1.0,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35
  });

  const ligandMat = new THREE.MeshPhysicalMaterial({
    color: 0x2dd4bf,
    metalness: 0.2,
    roughness: 0.18,
    clearcoat: 1.0,
    emissive: 0x0d9488,
    emissiveIntensity: 0.3
  });

  const pinkAtomMat = new THREE.MeshPhysicalMaterial({
    color: 0xf472b6,
    metalness: 0.2,
    roughness: 0.18,
    clearcoat: 1.0,
    emissive: 0xdb2777,
    emissiveIntensity: 0.3
  });

  const bondMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.6,
    roughness: 0.25
  });

  // Central metal atom
  const coreAtom = new THREE.Mesh(new THREE.SphereGeometry(0.75, 32, 32), centerMat);
  molGroup.add(coreAtom);

  // Octahedral 6 surrounding atoms + glowing bonds
  const dirs = [
    [2.3, 0, 0], [-2.3, 0, 0],
    [0, 2.3, 0], [0, -2.3, 0],
    [0, 0, 2.3], [0, 0, -2.3]
  ];

  dirs.forEach((d, idx) => {
    const pos = new THREE.Vector3(d[0], d[1], d[2]);
    const atom = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 24, 24),
      idx % 2 === 0 ? ligandMat : pinkAtomMat
    );
    atom.position.copy(pos);
    molGroup.add(atom);

    const bondLen = pos.length();
    const bond = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, bondLen, 16), bondMat);
    bond.position.copy(pos).multiplyScalar(0.5);
    bond.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pos.clone().normalize());
    molGroup.add(bond);
  });

  // Outer Orbital Halo Ring around Molecule
  const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.3, 0.03, 16, 100),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.38 })
  );
  haloRing.rotation.x = Math.PI / 2.6;
  molGroup.add(haloRing);

  // 4. Hero Object B: Floating 3D DNA Double Helix (Left Side)
  const dnaGroup = new THREE.Group();
  dnaGroup.position.set(-4.6, -0.5, -3.5);
  dnaGroup.rotation.z = -0.32;
  scene.add(dnaGroup);

  const dnaSphere = new THREE.SphereGeometry(0.22, 18, 18);
  const rungMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.45 });

  for (let i = 0; i < 24; i++) {
    const y = (i - 12) * 0.62;
    const angle = i * 0.48;
    const r = 1.75;

    const s1 = new THREE.Mesh(dnaSphere, ligandMat);
    s1.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
    dnaGroup.add(s1);

    const s2 = new THREE.Mesh(dnaSphere, pinkAtomMat);
    s2.position.set(Math.cos(angle + Math.PI) * r, y, Math.sin(angle + Math.PI) * r);
    dnaGroup.add(s2);

    const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, r * 2, 8), rungMat);
    rung.position.set(0, y, 0);
    rung.rotation.z = Math.PI / 2;
    rung.rotation.y = -angle;
    dnaGroup.add(rung);
  }

  // 5. Deep Space Luminous Star & Bio-Particle Field
  const particleCount = 160;
  const pGeo = new THREE.BufferGeometry();
  const pPositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i += 3) {
    pPositions[i] = (Math.random() - 0.5) * 28;
    pPositions[i + 1] = (Math.random() - 0.5) * 24;
    pPositions[i + 2] = (Math.random() - 0.5) * 16 - 4;
  }
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0x38bdf8,
    size: 0.14,
    transparent: true,
    opacity: 0.65
  });
  const particleField = new THREE.Points(pGeo, pMat);
  scene.add(particleField);

  // 6. Smooth Pointer & Scroll Parallax
  let targetX = 0, targetY = 0, scrollOffset = 0;
  window.addEventListener("pointermove", (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 1.8;
    targetY = (e.clientY / window.innerHeight - 0.5) * 1.8;
  });

  window.addEventListener("scroll", () => {
    scrollOffset = window.scrollY * 0.0025;
  }, { passive: true });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // 7. Continuous 60fps Animation Loop
  let t = 0;
  function renderLoop() {
    requestAnimationFrame(renderLoop);
    t += 0.012;

    molGroup.rotation.y += 0.007;
    molGroup.rotation.x = Math.sin(t * 0.5) * 0.25 + scrollOffset;
    haloRing.rotation.z += 0.015;

    dnaGroup.rotation.y -= 0.009;
    dnaGroup.position.y = -0.5 + Math.sin(t * 0.7) * 0.35 + scrollOffset * 0.8;

    particleField.rotation.y += 0.0012;

    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (-targetY - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  renderLoop();
})();
