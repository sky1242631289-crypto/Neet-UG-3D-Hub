/* sideAtomsExpander.js - Expands Side Groups into Sub-Atoms + Toggle Option */
(function () {
  let showSideAtoms = true;

  // 1. Sub-atom expansion rules for common ligands & polymer groups
  const GROUP_SUBATOMS = {
    NH3:  { core: "N", subs: [{ el: "H", lbl: "H", dist: 0.78, spread: 0.58 }, { el: "H", lbl: "H", dist: 0.78, spread: 0.58 }, { el: "H", lbl: "H", dist: 0.78, spread: 0.58 }] },
    CH3:  { core: "C", subs: [{ el: "H", lbl: "H", dist: 0.80, spread: 0.60 }, { el: "H", lbl: "H", dist: 0.80, spread: 0.60 }, { el: "H", lbl: "H", dist: 0.80, spread: 0.60 }] },
    CH2:  { core: "C", subs: [{ el: "H", lbl: "H", dist: 0.78, spread: 0.55 }, { el: "H", lbl: "H", dist: 0.78, spread: 0.55 }] },
    CF2:  { core: "C", subs: [{ el: "F", lbl: "F", dist: 0.82, spread: 0.55 }, { el: "F", lbl: "F", dist: 0.82, spread: 0.55 }] },
    OH:   { core: "O", subs: [{ el: "H", lbl: "H", dist: 0.76, spread: 0.45 }] },
    NH:   { core: "N", subs: [{ el: "H", lbl: "H", dist: 0.76, spread: 0.42 }] },
    CONH: { core: "C", subs: [{ el: "O", lbl: "O", dist: 0.78, spread: 0.50, order: 2 }, { el: "H", lbl: "H", dist: 0.80, spread: -0.50 }] },
    "C=O":{ core: "C", subs: [{ el: "O", lbl: "O", dist: 0.80, spread: 0.35, order: 2 }] },
    CN:   { core: "C", subs: [{ el: "N", lbl: "N", dist: 0.88, spread: 0.08, order: 3 }] },
    NO2:  { core: "N", subs: [{ el: "O", lbl: "O", dist: 0.80, spread: 0.52, order: 2 }, { el: "O", lbl: "O", dist: 0.80, spread: 0.52 }] },
    H2O:  { core: "O", subs: [{ el: "H", lbl: "H", dist: 0.76, spread: 0.52 }, { el: "H", lbl: "H", dist: 0.76, spread: 0.52 }] }
  };

  function matchGroupKey(atom) {
    const clean = (atom.label || "").replace(/[⁺⁻₀-₉]/g, (m) => {
      const map = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "⁺": "", "⁻": "" };
      return map[m] ?? m;
    }).replace(/[^A-Za-z0-9=]/g, "");

    if (GROUP_SUBATOMS[clean]) return clean;
    if (GROUP_SUBATOMS[atom.element]) return atom.element;
    return null;
  }

  // 2. Wrap buildMoleculeStructure to attach 3D sub-atoms around side groups
  function attachExpander() {
    if (typeof window.buildMoleculeStructure !== "function" || window.buildMoleculeStructure._hasSideExpander) return;

    const baseBuilder = window.buildMoleculeStructure;
    const wrappedBuilder = function (mol, iso = "cis") {
      const struct = baseBuilder(mol, iso);
      if (!showSideAtoms || !struct || !Array.isArray(struct.atoms)) return struct;

      const centerAtom = struct.atoms[0] || { pos: [0, 0, 0] };
      const cPos = centerAtom.pos;
      let nextId = struct.atoms.reduce((mx, a) => Math.max(mx, a.id), 0) + 100;

      const extraAtoms = [];
      const extraBonds = [];

      struct.atoms.forEach((atom) => {
        if (atom.id === 0 && struct.atoms.length > 1 && !atom.label.includes("CH")) return;
        const key = matchGroupKey(atom);
        if (!key) return;

        const spec = GROUP_SUBATOMS[key];
        // Update parent node label to its core atom (e.g., NH3 -> N) when expanded
        atom.element = spec.core;
        atom.label = spec.core;

        // Outward direction vector from molecule center
        let dx = atom.pos[0] - cPos[0];
        let dy = atom.pos[1] - cPos[1];
        let dz = atom.pos[2] - cPos[2];
        let len = Math.hypot(dx, dy, dz);
        if (len < 0.05) { dx = 0; dy = 1; dz = 0; len = 1; }
        const ux = dx / len, uy = dy / len, uz = dz / len;

        // Orthonormal basis perpendicular to outward vector
        let px = -uz, py = 0, pz = ux;
        if (Math.hypot(px, py, pz) < 0.05) { px = 0; py = -uz; pz = uy; }
        const plen = Math.hypot(px, py, pz) || 1;
        px /= plen; py /= plen; pz /= plen;

        const qx = uy * pz - uz * py;
        const qy = uz * px - ux * pz;
        const qz = ux * py - uy * px;

        const count = spec.subs.length;
        spec.subs.forEach((sub, idx) => {
          const phi = (idx / count) * Math.PI * 2 + 0.4;
          const sp = sub.spread;
          const vx = ux + sp * (Math.cos(phi) * px + Math.sin(phi) * qx);
          const vy = uy + sp * (Math.cos(phi) * py + Math.sin(phi) * qy);
          const vz = uz + sp * (Math.cos(phi) * pz + Math.sin(phi) * qz);
          const vlen = Math.hypot(vx, vy, vz) || 1;

          const subId = nextId++;
          extraAtoms.push({
            id: subId,
            element: sub.el,
            label: sub.lbl,
            pos: [
              atom.pos[0] + (vx / vlen) * sub.dist,
              atom.pos[1] + (vy / vlen) * sub.dist,
              atom.pos[2] + (vz / vlen) * sub.dist
            ],
            role: `${key} Side Sub-Atom (${sub.lbl})`
          });
          extraBonds.push({ from: atom.id, to: subId, order: sub.order || 1 });
        });
      });

      return {
        atoms: struct.atoms.concat(extraAtoms),
        bonds: struct.bonds.concat(extraBonds),
        angles: struct.angles
      };
    };

    wrappedBuilder._hasSideExpander = true;
    window.buildMoleculeStructure = wrappedBuilder;
  }

  attachExpander();
  setTimeout(attachExpander, 150);

  // 3. Add "Side Atoms (Full / Reduce)" Toggle Button into Options Drawer
  setTimeout(() => {
    const drawer = document.querySelector(".hud-d") || document.querySelector(".hud-drawer");
    if (!drawer || document.getElementById("h-subatoms")) return;

    const row = document.createElement("div");
    row.className = drawer.classList.contains("hud-d") ? "hud-r" : "hud-row";
    row.innerHTML = `
      <button id="h-subatoms" class="${drawer.classList.contains("hud-d") ? "hud-b" : "hud-opt-btn"} active" style="grid-column: 1 / -1;">
        🔬 Side Atoms: Full
      </button>
    `;
    drawer.appendChild(row);

    document.getElementById("h-subatoms").addEventListener("click", (e) => {
      showSideAtoms = !showSideAtoms;
      e.target.classList.toggle("active", showSideAtoms);
      e.target.textContent = showSideAtoms ? "🔬 Side Atoms: Full" : "📦 Side Atoms: Reduced";

      // Trigger re-render of active molecule
      const currentName = document.getElementById("mol-name")?.textContent?.trim();
      if (currentName && typeof window.ChemVizSwitchMolecule === "function") {
        window.ChemVizSwitchMolecule(currentName);
      }
    });
  }, 250);
})();
