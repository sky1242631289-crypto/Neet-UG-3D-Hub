/* labEnhancements.js - Direct Scene-Graph 3D Styles + Sub-Atoms + Scrollable Drawer */
(function () {
  let showSideAtoms = true;
  const STYLES_3D = [
    { id: "ball-stick", label: "🔮 Ball & Stick" },
    { id: "cpk",        label: "🫧 Space-Fill" },
    { id: "stick",      label: "🦴 Stick / Tube" },
    { id: "wireframe",  label: "🕸️ Wireframe" }
  ];
  let styleIdx = 0;

  // 1. Scrollable Options Drawer CSS
  const scrollCss = document.createElement("style");
  scrollCss.textContent = `
    .hud-d, .hud-drawer {
      max-height: calc(100% - 56px) !important;
      overflow-y: auto !important;
      overscroll-behavior: contain !important;
      -webkit-overflow-scrolling: touch !important;
      padding-bottom: 14px !important;
    }
  `;
  document.head.appendChild(scrollCss);

  // 2. Tag every Atom & Bond mesh the exact moment it is added to any THREE.Group or Scene
  const allTaggedMeshes = new Set();

  function classifyAndTag(obj) {
    if (!obj || !obj.isMesh || !obj.geometry || !obj.material) return;
    // Atoms in cleanHudControls have userData.element or userData.id !== undefined
    if (obj.userData && (obj.userData.element !== undefined || obj.userData.role !== undefined)) {
      obj.userData._chemRole = "atom";
      allTaggedMeshes.add(obj);
    } else if (obj.geometry.parameters && obj.geometry.parameters.height !== undefined) {
      // Bonds are CylinderGeometry with height
      obj.userData._chemRole = "bond";
      allTaggedMeshes.add(obj);
    }
    applyStyleToMesh(obj);
  }

  function applyStyleToMesh(obj) {
    if (!obj || !obj.isMesh || !obj.material) return;
    const mode = STYLES_3D[styleIdx].id;
    const role = obj.userData._chemRole;

    if (role === "atom") {
      if (mode === "cpk") {
        obj.scale.set(2.4, 2.4, 2.4);
        obj.material.wireframe = false;
      } else if (mode === "stick") {
        obj.scale.set(0.32, 0.32, 0.32);
        obj.material.wireframe = false;
      } else if (mode === "wireframe") {
        obj.scale.set(1.25, 1.25, 1.25);
        obj.material.wireframe = true;
      } else {
        obj.scale.set(1, 1, 1);
        obj.material.wireframe = false;
      }
      obj.material.needsUpdate = true;
    } else if (role === "bond") {
      if (mode === "cpk") {
        obj.visible = false;
      } else if (mode === "stick") {
        obj.visible = true;
        obj.scale.set(1.9, 1, 1.9);
        obj.material.wireframe = false;
      } else if (mode === "wireframe") {
        obj.visible = true;
        obj.scale.set(0.8, 1, 0.8);
        obj.material.wireframe = true;
      } else {
        obj.visible = true;
        obj.scale.set(1, 1, 1);
        obj.material.wireframe = false;
      }
      obj.material.needsUpdate = true;
    }
  }

  function refreshAllMeshes() {
    allTaggedMeshes.forEach((mesh) => {
      if (mesh.parent) applyStyleToMesh(mesh);
      else allTaggedMeshes.delete(mesh);
    });
  }

  function hookObjectAdd() {
    if (typeof THREE === "undefined" || !THREE.Object3D || THREE.Object3D._chemAddHooked) return;
    THREE.Object3D._chemAddHooked = true;
    const origAdd = THREE.Object3D.prototype.add;
    THREE.Object3D.prototype.add = function (...objects) {
      const res = origAdd.apply(this, objects);
      objects.forEach((o) => {
        if (o && o.traverse) o.traverse(classifyAndTag);
      });
      return res;
    };
  }

  // 3. Sub-atom expansion rules for side groups
  const SUB_ATOMS = {
    NH3:  { core: "N", subs: [{ el: "H", lbl: "H", d: 0.85, s: 0.65 }, { el: "H", lbl: "H", d: 0.85, s: 0.65 }, { el: "H", lbl: "H", d: 0.85, s: 0.65 }] },
    CH3:  { core: "C", subs: [{ el: "H", lbl: "H", d: 0.85, s: 0.65 }, { el: "H", lbl: "H", d: 0.85, s: 0.65 }, { el: "H", lbl: "H", d: 0.85, s: 0.65 }] },
    CH2:  { core: "C", subs: [{ el: "H", lbl: "H", d: 0.82, s: 0.58 }, { el: "H", lbl: "H", d: 0.82, s: 0.58 }] },
    CF2:  { core: "C", subs: [{ el: "F", lbl: "F", d: 0.86, s: 0.58 }, { el: "F", lbl: "F", d: 0.86, s: 0.58 }] },
    OH:   { core: "O", subs: [{ el: "H", lbl: "H", d: 0.80, s: 0.45 }] },
    NH:   { core: "N", subs: [{ el: "H", lbl: "H", d: 0.80, s: 0.45 }] },
    CONH: { core: "C", subs: [{ el: "O", lbl: "O", d: 0.82, s: 0.52 }, { el: "H", lbl: "H", d: 0.82, s: -0.52 }] },
    CN:   { core: "C", subs: [{ el: "N", lbl: "N", d: 0.92, s: 0.10 }] },
    NO2:  { core: "N", subs: [{ el: "O", lbl: "O", d: 0.84, s: 0.55 }, { el: "O", lbl: "O", d: 0.84, s: 0.55 }] },
    H2O:  { core: "O", subs: [{ el: "H", lbl: "H", d: 0.80, s: 0.55 }, { el: "H", lbl: "H", d: 0.80, s: 0.55 }] }
  };

  function getGroupKey(atom) {
    const clean = (atom.label || "").replace(/[⁺⁻₀-₉]/g, (m) => {
      const map = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "⁺": "", "⁻": "" };
      return map[m] ?? m;
    }).replace(/[^A-Za-z0-9]/g, "");
    return SUB_ATOMS[clean] ? clean : (SUB_ATOMS[atom.element] ? atom.element : null);
  }

  function ensureBuilderWrapped() {
    if (typeof window.buildMoleculeStructure !== "function" || window.buildMoleculeStructure._isEnhanced) return;
    const origBuilder = window.buildMoleculeStructure;
    const enhancedBuilder = function (mol, iso = "cis") {
      const struct = origBuilder(mol, iso);
      if (!showSideAtoms || !struct || !Array.isArray(struct.atoms)) return struct;

      const cPos = (struct.atoms[0] && struct.atoms[0].pos) || [0, 0, 0];
      let nextId = struct.atoms.reduce((mx, a) => Math.max(mx, a.id), 0) + 100;
      const newAtoms = struct.atoms.map((a) => ({ ...a }));
      const newBonds = struct.bonds.map((b) => ({ ...b }));

      newAtoms.forEach((atom) => {
        if (atom.id === 0 && newAtoms.length > 1 && !atom.label.includes("CH")) return;
        const key = getGroupKey(atom);
        if (!key) return;

        const spec = SUB_ATOMS[key];
        atom.element = spec.core;
        atom.label = spec.core;

        let dx = atom.pos[0] - cPos[0], dy = atom.pos[1] - cPos[1], dz = atom.pos[2] - cPos[2];
        let len = Math.hypot(dx, dy, dz);
        if (len < 0.05) { dx = 0; dy = 1; dz = 0; len = 1; }
        const ux = dx / len, uy = dy / len, uz = dz / len;

        let px = -uz, py = 0, pz = ux;
        if (Math.hypot(px, py, pz) < 0.05) { px = 0; py = -uz; pz = uy; }
        const plen = Math.hypot(px, py, pz) || 1;
        px /= plen; py /= plen; pz /= plen;

        const qx = uy * pz - uz * py, qy = uz * px - ux * pz, qz = ux * py - uy * px;
        const cnt = spec.subs.length;

        spec.subs.forEach((sub, idx) => {
          const phi = (idx / cnt) * Math.PI * 2 + 0.45;
          const vx = ux + sub.s * (Math.cos(phi) * px + Math.sin(phi) * qx);
          const vy = uy + sub.s * (Math.cos(phi) * py + Math.sin(phi) * qy);
          const vz = uz + sub.s * (Math.cos(phi) * pz + Math.sin(phi) * qz);
          const vlen = Math.hypot(vx, vy, vz) || 1;

          const sid = nextId++;
          newAtoms.push({
            id: sid, element: sub.el, label: sub.lbl,
            pos: [atom.pos[0] + (vx / vlen) * sub.d, atom.pos[1] + (vy / vlen) * sub.d, atom.pos[2] + (vz / vlen) * sub.d],
            role: `${key} Side Atom (${sub.lbl})`
          });
          newBonds.push({ from: atom.id, to: sid, order: 1 });
        });
      });

      return { atoms: newAtoms, bonds: newBonds, angles: struct.angles };
    };
    enhancedBuilder._isEnhanced = true;
    window.buildMoleculeStructure = enhancedBuilder;
  }

  // 4. Add Buttons into Options Drawer
  function injectDrawerControls() {
    const drawer = document.querySelector(".hud-d") || document.querySelector(".hud-drawer");
    if (!drawer || document.getElementById("btn-side-atoms")) return;

    const isCompact = drawer.classList.contains("hud-d");
    const btnClass = isCompact ? "hud-b" : "hud-opt-btn";
    const rowClass = isCompact ? "hud-r" : "hud-row";

    const row = document.createElement("div");
    row.className = rowClass;
    row.innerHTML = `
      <button id="btn-side-atoms" class="${btnClass} active">🔬 Sub-Atoms</button>
      <button id="btn-3d-style" class="${btnClass} active">${STYLES_3D[0].label}</button>
    `;
    drawer.appendChild(row);

    document.getElementById("btn-side-atoms").addEventListener("click", (e) => {
      showSideAtoms = !showSideAtoms;
      e.target.classList.toggle("active", showSideAtoms);
      e.target.textContent = showSideAtoms ? "🔬 Sub-Atoms" : "📦 Condensed";
      const curName = document.getElementById("mol-name")?.textContent?.trim();
      if (curName && typeof window.ChemVizSwitchMolecule === "function") {
        window.ChemVizSwitchMolecule(curName);
      }
    });

    document.getElementById("btn-3d-style").addEventListener("click", (e) => {
      styleIdx = (styleIdx + 1) % STYLES_3D.length;
      e.target.textContent = STYLES_3D[styleIdx].label;
      refreshAllMeshes();
    });
  }

  hookObjectAdd();
  const initTimer = setInterval(() => {
    hookObjectAdd();
    ensureBuilderWrapped();
    injectDrawerControls();
  }, 150);
  setTimeout(() => clearInterval(initTimer), 4000);

  // Trigger a fresh molecule build after hooking Object3D.add so initial meshes get tagged
  setTimeout(() => {
    const curName = document.getElementById("mol-name")?.textContent?.trim();
    if (curName && typeof window.ChemVizSwitchMolecule === "function") {
      window.ChemVizSwitchMolecule(curName);
    }
  }, 350);
})();
