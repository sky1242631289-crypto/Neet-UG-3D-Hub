/* =========================================================
   ui.js - Handles 2D Diagram Drawing, Related Molecules,
   History Back Button, Language Toggle, and Info Panels.
   ========================================================= */

const I18N = {
  hi: {
    isomerTitle: "Geometrical Isomer",
    angles: "Angles",
    labels: "Labels",
    rotate: "Rotate",
    reset: "Reset",
    geometry: "Geometry",
    bondAngles: "Bond Angles",
    isomerism: "Isomerism",
    magnetic: "Magnetic Nature",
    tabOverview: "Overview",
    tabIsomer: "Cis / Trans",
    tabAngles: "Bond Angles"
  },
  en: {
    isomerTitle: "Geometrical Isomer",
    angles: "Angles",
    labels: "Labels",
    rotate: "Rotate",
    reset: "Reset",
    geometry: "Geometry",
    bondAngles: "Bond Angles",
    isomerism: "Isomerism",
    magnetic: "Magnetic Nature",
    tabOverview: "Overview",
    tabIsomer: "Cis / Trans",
    tabAngles: "Bond Angles"
  }
};

class ChemUI {
  constructor(callbacks) {
    this.callbacks = callbacks;
    this.lang = "hi";
    this.activeTab = "overview";
    this.currentMolecule = null;
    this.currentIsomer = "cis";
    this.viewMode = "3d"; // '3d' or '2d'
    this.showAngles = true;
    this.showLabels = true;

    this._bindEvents();
    this._renderPresets();
  }

  _bindEvents() {
    const input = document.getElementById("molecule-input");
    const searchBtn = document.getElementById("search-btn");

    searchBtn.addEventListener("click", () => {
      if (input.value.trim()) this.callbacks.onSearch(input.value.trim());
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && input.value.trim()) {
        this.callbacks.onSearch(input.value.trim());
      }
    });

    // Step Back button
    document.getElementById("btn-back").addEventListener("click", () => {
      this.callbacks.onStepBack();
    });

    // 3D vs 2D View Switcher
    document.getElementById("view-3d").addEventListener("click", () => this.setViewMode("3d"));
    document.getElementById("view-2d").addEventListener("click", () => this.setViewMode("2d"));

    // Language toggle
    document.getElementById("lang-toggle").addEventListener("click", () => {
      this.lang = this.lang === "hi" ? "en" : "hi";
      document.getElementById("lang-label").textContent = this.lang === "hi" ? "Hinglish" : "English";
      this._applyTranslations();
      if (this.currentMolecule) this.renderMoleculeInfo(this.currentMolecule, this.currentIsomer);
    });

    // Cis / Trans switcher
    document.getElementById("btn-cis").addEventListener("click", () => {
      this.currentIsomer = "cis";
      this._updateIsomerButtons();
      this.callbacks.onIsomerChange("cis");
    });

    document.getElementById("btn-trans").addEventListener("click", () => {
      this.currentIsomer = "trans";
      this._updateIsomerButtons();
      this.callbacks.onIsomerChange("trans");
    });

    // Display toggles
    this._bindToggle("toggle-angles", (active) => {
      this.showAngles = active;
      this.callbacks.onToggleAngles(active);
      if (this.viewMode === "2d") this.draw2DStructure();
    });

    this._bindToggle("toggle-labels", (active) => {
      this.showLabels = active;
      this.callbacks.onToggleLabels(active);
      if (this.viewMode === "2d") this.draw2DStructure();
    });

    this._bindToggle("toggle-rotate", (active) => this.callbacks.onToggleRotate(active));

    document.getElementById("reset-camera").addEventListener("click", () => {
      this.callbacks.onResetCamera();
    });

    // Info Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        this.activeTab = btn.dataset.tab;
        if (this.currentMolecule) this._renderTabBody();
      });
    });

    document.getElementById("close-inspector").addEventListener("click", () => {
      document.getElementById("atom-inspector").classList.add("hidden");
    });

    window.addEventListener("resize", () => {
      if (this.viewMode === "2d") this.draw2DStructure();
    });
  }

  _bindToggle(id, handler) {
    const btn = document.getElementById(id);
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");
      handler(btn.classList.contains("active"));
    });
  }

  setViewMode(mode) {
    this.viewMode = mode;
    document.getElementById("view-3d").classList.toggle("active", mode === "3d");
    document.getElementById("view-2d").classList.toggle("active", mode === "2d");

    const canvas3d = document.getElementById("canvas-container");
    const canvas2d = document.getElementById("canvas-2d");

    if (mode === "2d") {
      canvas3d.classList.add("hidden");
      canvas2d.classList.remove("hidden");
      this.draw2DStructure();
    } else {
      canvas2d.classList.add("hidden");
      canvas3d.classList.remove("hidden");
    }
  }

  updateBackButton(canGoBack) {
    document.getElementById("btn-back").disabled = !canGoBack;
  }

  _renderPresets() {
    const bar = document.getElementById("presets-bar");
    bar.innerHTML = "";
    Object.values(MOLECULE_DB).forEach((mol) => {
      const chip = document.createElement("button");
      chip.className = "preset-chip";
      chip.dataset.id = mol.id;
      chip.textContent = `${mol.name.split(" ")[0]} (${mol.formula})`;
      chip.addEventListener("click", () => this.callbacks.onSelectPreset(mol.id));
      bar.appendChild(chip);
    });
  }

  setActivePreset(id) {
    document.querySelectorAll(".preset-chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.id === id);
    });
  }

  _renderRelatedMolecules(mol) {
    const container = document.getElementById("related-chips");
    container.innerHTML = "";

    // Find molecules sharing same hybridization or geometry
    const related = Object.values(MOLECULE_DB).filter(
      (item) =>
        item.id !== mol.id &&
        (item.hybridization === mol.hybridization ||
          item.geometry.split(" ")[0] === mol.geometry.split(" ")[0])
    );

    const listToShow = related.length > 0 ? related : Object.values(MOLECULE_DB).filter((m) => m.id !== mol.id).slice(0, 4);

    listToShow.forEach((rel) => {
      const btn = document.createElement("button");
      btn.className = "rel-chip";
      btn.textContent = `${rel.name} (${rel.formula})`;
      btn.addEventListener("click", () => this.callbacks.onSelectPreset(rel.id));
      container.appendChild(btn);
    });
  }

  _applyTranslations() {
    const dict = I18N[this.lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
  }

  _updateIsomerButtons() {
    document.getElementById("btn-cis").classList.toggle("active", this.currentIsomer === "cis");
    document.getElementById("btn-trans").classList.toggle("active", this.currentIsomer === "trans");
    if (this.currentMolecule && this.currentMolecule.hasCisTrans) {
      document.getElementById("dipole-badge").textContent =
        this.currentIsomer === "cis" ? this.currentMolecule.dipoleCis : this.currentMolecule.dipoleTrans;
    }
  }

  renderMoleculeInfo(mol, isomer = "cis") {
    this.currentMolecule = mol;
    this.currentIsomer = isomer;

    document.getElementById("mol-name").textContent = mol.name;
    document.getElementById("mol-formula").textContent = mol.formula;
    document.getElementById("mol-hybridization").textContent = mol.hybridization;

    document.getElementById("prop-geometry").textContent = mol.geometry;
    document.getElementById("prop-angles").textContent = mol.bondAngles;
    document.getElementById("prop-isomerism").textContent = mol.isomerism;
    document.getElementById("prop-magnetic").textContent = mol.magnetic;

    this._renderRelatedMolecules(mol);

    const isoBox = document.getElementById("isomer-controls");
    if (mol.hasCisTrans) {
      isoBox.classList.remove("hidden");
      this._updateIsomerButtons();
    } else {
      isoBox.classList.add("hidden");
    }

    this._renderTabBody();
    if (this.viewMode === "2d") {
      this.draw2DStructure();
    }
  }

  // Clean 2D Chemical Structural Diagram Drawer
  draw2DStructure() {
    const canvas = document.getElementById("canvas-2d");
    const parent = canvas.parentElement;
    canvas.width = parent.clientWidth;
    canvas.height = parent.clientHeight;

    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    if (!this.currentMolecule) return;
    const structure = buildMoleculeStructure(this.currentMolecule, this.currentIsomer);

    // Project 3D coordinates onto clean 2D plane with slight isometric tilt for depth clarity
    const scale = Math.min(w, h) * 0.14;
    const cx = w / 2;
    const cy = h / 2;

    const proj = {};
    structure.atoms.forEach((a) => {
      const [x, y, z] = a.pos;
      const px = cx + (x + z * 0.38) * scale;
      const py = cy - (y - z * 0.25) * scale;
      proj[a.id] = { x: px, y: py, z, atom: a };
    });

    // 1. Draw Bonds (Solid, Double, or Wedge/Dash for 3D depth)
    structure.bonds.forEach((b) => {
      const p1 = proj[b.from];
      const p2 = proj[b.to];
      if (!p1 || !p2) return;

      ctx.save();
      if (b.dashed) {
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = "#f43f5e";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      } else if (b.order === 2) {
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = (-dy / len) * 5;
        const ny = (dx / len) * 5;

        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(p1.x + nx, p1.y + ny);
        ctx.lineTo(p2.x + nx, p2.y + ny);
        ctx.moveTo(p1.x - nx, p1.y - ny);
        ctx.lineTo(p2.x - nx, p2.y - ny);
        ctx.stroke();
      } else if (p2.z > 0.4) {
        // Solid Wedge for bond pointing toward viewer
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = (-dy / len) * 8;
        const ny = (dx / len) * 8;

        ctx.fillStyle = "#94a3b8";
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x + nx, p2.y + ny);
        ctx.lineTo(p2.x - nx, p2.y - ny);
        ctx.closePath();
        ctx.fill();
      } else if (p2.z < -0.4) {
        // Hashed Dash for bond pointing away from viewer
        ctx.setLineDash([4, 5]);
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      } else {
        // In-plane single bond
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
      ctx.restore();
    });

    // 2. Draw Bond Angle Arcs in 2D
    if (this.showAngles) {
      structure.angles.forEach((ang) => {
        const pA = proj[ang.a];
        const pC = proj[ang.center];
        const pB = proj[ang.b];
        if (!pA || !pC || !pB) return;

        const a1 = Math.atan2(pA.y - pC.y, pA.x - pC.x);
        const a2 = Math.atan2(pB.y - pC.y, pB.x - pC.x);

        ctx.save();
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pC.x, pC.y, 34, a1, a2, false);
        ctx.stroke();

        const midA = (a1 + a2) / 2;
        ctx.fillStyle = "#38bdf8";
        ctx.font = "bold 13px Segoe UI, sans-serif";
        ctx.fillText(ang.label, pC.x + Math.cos(midA) * 48 - 12, pC.y + Math.sin(midA) * 48);
        ctx.restore();
      });
    }

    // 3. Draw Atom Symbols & Lone Pairs
    Object.values(proj).forEach(({ x, y, atom }) => {
      ctx.save();
      if (atom.element === "LP") {
        // Draw Lone Pair orbital dots
        ctx.fillStyle = "rgba(244, 63, 94, 0.25)";
        ctx.strokeStyle = "#f43f5e";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#fda4af";
        ctx.beginPath();
        ctx.arc(x - 4, y, 2.5, 0, Math.PI * 2);
        ctx.arc(x + 4, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Dark pill background behind chemical symbol
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(x, y, 18, 0, Math.PI * 2);
        ctx.fill();

        if (this.showLabels) {
          ctx.fillStyle = atom.id === 0 ? "#38bdf8" : "#f8fafc";
          ctx.font = "bold 16px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(atom.label, x, y);
        }
      }
      ctx.restore();
    });
  }

  _renderTabBody() {
    const container = document.getElementById("tab-content");
    const mol = this.currentMolecule;
    if (!mol) return;

    if (this.activeTab === "overview") {
      container.innerHTML = `
        <div class="note-box">${mol.overview[this.lang]}</div>
        <p><strong>Hybridization:</strong> ${mol.hybridization} &rarr; <strong>${mol.geometry}</strong></p>
      `;
    } else if (this.activeTab === "isomer") {
      container.innerHTML = `
        <div class="note-box">${mol.isomerText[this.lang]}</div>
        ${mol.hasCisTrans ? `<p><strong>Current View:</strong> ${this.currentIsomer.toUpperCase()} (${this.currentIsomer === "cis" ? mol.dipoleCis : mol.dipoleTrans})</p>` : ""}
      `;
    } else if (this.activeTab === "angles") {
      container.innerHTML = `
        <div class="note-box">${mol.angleText[this.lang]}</div>
        <p><strong>Key Angles:</strong> ${mol.bondAngles}</p>
      `;
    }
  }

  showAtomToast(atomData) {
    const toast = document.getElementById("atom-inspector");
    const text = document.getElementById("atom-info-text");
    text.textContent = `${atomData.fullName} — ${atomData.role}`;
    toast.classList.remove("hidden");
  }
}
