/* =========================================================
   homePage.js - Dedicated Modern Home Dashboard
   Includes Micromolecules (Active) & Macromolecules (Next Step) Tabs
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof MOLECULE_DB === "undefined") return;

  // 1. Inject Dedicated Home Page Styles
  const style = document.createElement("style");
  style.textContent = `
    #chemviz-home {
      position: fixed;
      inset: 0;
      background: radial-gradient(circle at top right, #17233b 0%, #0b0f19 60%, #070a12 100%);
      color: #f1f5f9;
      z-index: 2000;
      overflow-y: auto;
      padding: 20px 16px 48px;
      display: flex;
      flex-direction: column;
      align-items: center;
      transition: opacity 0.22s ease, transform 0.22s ease;
    }

    #chemviz-home.home-hidden {
      opacity: 0;
      pointer-events: none;
      transform: scale(0.98);
    }

    .home-container {
      width: 100%;
      max-width: 1120px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .home-nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
    }

    .home-logo {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.25rem;
      font-weight: 800;
    }

    .home-hero {
      text-align: center;
      padding: 24px 16px;
      background: rgba(19, 26, 42, 0.72);
      border: 1px solid #283552;
      border-radius: 20px;
      backdrop-filter: blur(10px);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
    }

    .home-hero h1 {
      font-size: clamp(1.45rem, 4vw, 2.25rem);
      background: linear-gradient(90deg, #38bdf8, #a855f7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      font-weight: 800;
    }

    .home-hero p {
      color: #94a3b8;
      max-width: 620px;
      font-size: 0.92rem;
      line-height: 1.5;
    }

    /* Primary Category Switcher: Micromolecules vs Macromolecules */
    .macro-micro-switch {
      display: flex;
      background: #0f172a;
      border: 1px solid #283552;
      border-radius: 14px;
      padding: 4px;
      gap: 6px;
      width: 100%;
      max-width: 440px;
    }

    .mm-tab-btn {
      flex: 1;
      background: transparent;
      color: #94a3b8;
      border: none;
      padding: 10px 12px;
      border-radius: 10px;
      font-size: 0.88rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
    }

    .mm-tab-btn.active {
      background: linear-gradient(135deg, #38bdf8, #0284c7);
      color: #06101d;
      box-shadow: 0 4px 12px rgba(56, 189, 248, 0.25);
    }

    .home-search-wrap {
      display: flex;
      width: 100%;
      max-width: 560px;
      background: #0f172a;
      border: 1.5px solid #38bdf8;
      border-radius: 14px;
      overflow: hidden;
      box-shadow: 0 8px 25px rgba(56, 189, 248, 0.15);
    }

    .home-search-wrap input {
      flex: 1;
      background: transparent;
      border: none;
      padding: 12px 16px;
      color: #f8fafc;
      font-size: 0.95rem;
      outline: none;
    }

    .home-search-wrap button {
      background: linear-gradient(135deg, #38bdf8, #0284c7);
      color: #06101d;
      border: none;
      padding: 0 20px;
      font-weight: 800;
      font-size: 0.9rem;
      cursor: pointer;
    }

    .home-filters {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .filter-pill {
      background: #1b2438;
      color: #cbd5e1;
      border: 1px solid #283552;
      padding: 7px 14px;
      border-radius: 20px;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .filter-pill.active,
    .filter-pill:hover {
      background: rgba(56, 189, 248, 0.2);
      color: #38bdf8;
      border-color: #38bdf8;
    }

    .home-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 14px;
    }

    .mol-card {
      background: #131a2a;
      border: 1px solid #283552;
      border-radius: 16px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
      cursor: pointer;
      transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
    }

    .mol-card:hover {
      transform: translateY(-4px);
      border-color: #38bdf8;
      box-shadow: 0 10px 24px rgba(56, 189, 248, 0.14);
    }

    .mol-card-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 8px;
    }

    .mol-card-formula {
      font-size: 1.15rem;
      font-weight: 800;
      color: #38bdf8;
    }

    .mol-card-hyb {
      background: rgba(168, 85, 247, 0.2);
      color: #d8b4fe;
      border: 1px solid #a855f7;
      padding: 2px 8px;
      border-radius: 6px;
      font-size: 0.75rem;
      font-weight: 700;
    }

    .mol-card-title {
      font-size: 0.98rem;
      font-weight: 700;
      color: #f1f5f9;
      margin-top: 4px;
    }

    .mol-card-meta {
      font-size: 0.8rem;
      color: #94a3b8;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .mol-card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 8px;
      border-top: 1px solid #1e293b;
      font-size: 0.78rem;
      color: #38bdf8;
      font-weight: 700;
    }

    .cis-badge {
      background: rgba(245, 158, 11, 0.18);
      color: #fbbf24;
      padding: 2px 7px;
      border-radius: 6px;
      font-size: 0.7rem;
    }

    .lab-home-btn {
      background: rgba(56, 189, 248, 0.18);
      color: #38bdf8;
      border: 1px solid #38bdf8;
      padding: 5px 10px;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
    }

    .macro-placeholder {
      grid-column: 1 / -1;
      background: rgba(19, 26, 42, 0.85);
      border: 1.5px dashed #a855f7;
      border-radius: 18px;
      padding: 36px 20px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }

    .macro-placeholder h3 {
      font-size: 1.25rem;
      color: #d8b4fe;
    }

    .macro-placeholder p {
      color: #94a3b8;
      max-width: 520px;
      font-size: 0.9rem;
      line-height: 1.5;
    }
  `;
  document.head.appendChild(style);

  // 2. Clean Top Bar & Sync All Molecules into Top Presets Bar
  const onScreenBackBtn = document.getElementById("btn-back");
  if (onScreenBackBtn) onScreenBackBtn.remove();

  const brandDiv = document.querySelector(".top-bar .brand");
  if (brandDiv && !document.querySelector(".lab-home-btn")) {
    const homeBtn = document.createElement("button");
    homeBtn.className = "lab-home-btn";
    homeBtn.innerHTML = "🏠 Home";
    homeBtn.addEventListener("click", () => {
      if (window.history.state && window.history.state.inLab) {
        window.history.back();
      } else {
        showHomeOverlay();
      }
    });
    brandDiv.insertBefore(homeBtn, brandDiv.firstChild);
  }

  function refreshTopPresetsBar() {
    const bar = document.getElementById("presets-bar");
    if (!bar) return;
    bar.innerHTML = "";
    Object.values(MOLECULE_DB).forEach((mol) => {
      const chip = document.createElement("button");
      chip.className = "preset-chip";
      chip.dataset.id = mol.id;
      chip.textContent = `${mol.name.split(" ")[0]} (${mol.formula})`;
      chip.addEventListener("click", () => {
        if (window.ChemVizSwitchMolecule) {
          window.ChemVizSwitchMolecule(mol);
        }
      });
      bar.appendChild(chip);
    });
  }
  refreshTopPresetsBar();

  // 3. Build Home Page DOM with Micromolecules & Macromolecules Switcher
  const homeOverlay = document.createElement("div");
  homeOverlay.id = "chemviz-home";
  homeOverlay.innerHTML = `
    <div class="home-container">
      <div class="home-nav">
        <div class="home-logo">
          <span class="logo-dot"></span>
          <span>ChemViz <span class="badge">3D & 2D Lab</span></span>
        </div>
        <button id="home-open-lab" class="filter-pill">Open 3D Lab &rarr;</button>
      </div>

      <section class="home-hero">
        <h1>Explore Molecules in 3D & 2D</h1>
        <p>Micromolecules और Macromolecules चुनें या किसी भी अणु का नाम और फॉर्मूला सर्च करें।</p>

        <!-- Micromolecules vs Macromolecules Main Selector -->
        <div class="macro-micro-switch" id="mm-switch">
          <button class="mm-tab-btn active" data-scale="micro">⚛️ Micromolecules (${Object.keys(MOLECULE_DB).length})</button>
          <button class="mm-tab-btn" data-scale="macro">🧬 Macromolecules</button>
        </div>

        <div class="home-search-wrap" id="home-search-box">
          <input type="text" id="home-search-input" placeholder="Search Methane, Cisplatin, Water, SF6, [Ni(CN)4]2-..." autocomplete="off" />
          <button id="home-search-btn">Explore 3D</button>
        </div>

        <div class="home-filters" id="home-filters">
          <button class="filter-pill active" data-filter="all">All Micromolecules (${Object.keys(MOLECULE_DB).length})</button>
          <button class="filter-pill" data-filter="cistrans">Cis / Trans Isomers</button>
          <button class="filter-pill" data-filter="dsp2">dsp² (Square Planar)</button>
          <button class="filter-pill" data-filter="sp3">sp³ (Tetrahedral / Bent)</button>
          <button class="filter-pill" data-filter="sp2">sp² (Planar)</button>
          <button class="filter-pill" data-filter="sp3d">sp³d / sp³d² / d²sp³</button>
        </div>
      </section>

      <div class="home-grid" id="home-mol-grid"></div>
    </div>
  `;
  document.body.appendChild(homeOverlay);

  let activeScale = "micro"; // 'micro' or 'macro'
  let activeFilter = "all";
  let searchFilter = "";

  function showHomeOverlay() {
    homeOverlay.classList.remove("home-hidden");
  }

  function enterLab(molOrQuery) {
    const wasOnHome = !homeOverlay.classList.contains("home-hidden");
    homeOverlay.classList.add("home-hidden");

    if (wasOnHome) {
      try {
        window.history.pushState({ inLab: true }, "");
      } catch (e) {}
    }

    if (molOrQuery && window.ChemVizSwitchMolecule) {
      window.ChemVizSwitchMolecule(molOrQuery);
    }
  }

  window.addEventListener("popstate", () => {
    if (homeOverlay.classList.contains("home-hidden")) {
      showHomeOverlay();
    }
  });

  function renderHomeCards() {
    const grid = document.getElementById("home-mol-grid");
    const subFilters = document.getElementById("home-filters");
    grid.innerHTML = "";

    // If Macromolecules tab is selected
    if (activeScale === "macro") {
      subFilters.style.display = "none";
      const macroList = Object.values(MOLECULE_DB).filter((m) => m.category === "macro");

      if (macroList.length === 0) {
        grid.innerHTML = `
          <div class="macro-placeholder">
            <span style="font-size: 2.2rem;">🧬</span>
            <h3>Macromolecules Section Ready!</h3>
            <p>Polymers (Polythene, Nylon-6,6, Bakelite), Biomolecules (DNA Double Helix, Proteins, Glucose/Starch) को अगले स्टेप में यहाँ जोड़ा जाएगा।</p>
            <button id="back-to-micro" class="filter-pill active">&larr; Back to Micromolecules</button>
          </div>
        `;
        document.getElementById("back-to-micro").addEventListener("click", () => {
          document.querySelector('.mm-tab-btn[data-scale="micro"]').click();
        });
        return;
      }
    } else {
      subFilters.style.display = "flex";
    }

    // Render Micromolecules (default for all current molecules unless category === 'macro')
    const list = Object.values(MOLECULE_DB).filter((mol) => {
      const isMacro = mol.category === "macro";
      if (activeScale === "micro" && isMacro) return false;
      if (activeScale === "macro" && !isMacro) return false;

      const hyb = mol.hybridization.toLowerCase();
      const matchesCat =
        activeFilter === "all" ||
        (activeFilter === "cistrans" && mol.hasCisTrans) ||
        (activeFilter === "dsp2" && hyb.includes("dsp²")) ||
        (activeFilter === "sp3" && hyb === "sp³") ||
        (activeFilter === "sp2" && hyb.includes("sp²") && !hyb.includes("dsp²") && !hyb.includes("sp³")) ||
        (activeFilter === "sp3d" && (hyb.includes("sp³d") || hyb.includes("d²sp³")));

      const q = searchFilter.toLowerCase();
      const matchesSearch =
        !q ||
        mol.name.toLowerCase().includes(q) ||
        mol.formula.toLowerCase().includes(q) ||
        mol.geometry.toLowerCase().includes(q) ||
        (mol.aliases && mol.aliases.some((a) => a.toLowerCase().includes(q)));

      return matchesCat && matchesSearch;
    });

    if (list.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 30px; background: #131a2a; border-radius: 14px; border: 1px dashed #38bdf8;">
          <p style="margin-bottom: 12px; color: #cbd5e1;">"${searchFilter}" को हमारे Auto-VSEPR 3D Engine में खोलें:</p>
          <button id="home-custom-launch" class="filter-pill active">Generate 3D Structure for "${searchFilter}" &rarr;</button>
        </div>
      `;
      document.getElementById("home-custom-launch").addEventListener("click", () => {
        enterLab(searchFilter);
      });
      return;
    }

    list.forEach((mol) => {
      const card = document.createElement("div");
      card.className = "mol-card";
      card.innerHTML = `
        <div>
          <div class="mol-card-top">
            <span class="mol-card-formula">${mol.formula}</span>
            <span class="mol-card-hyb">${mol.hybridization}</span>
          </div>
          <div class="mol-card-title">${mol.name}</div>
        </div>
        <div class="mol-card-meta">
          <span>📐 <strong>Geometry:</strong> ${mol.geometry}</span>
          <span>🧭 <strong>Angles:</strong> ${mol.bondAngles}</span>
        </div>
        <div class="mol-card-footer">
          <span>View 3D & 2D &rarr;</span>
          ${mol.hasCisTrans ? `<span class="cis-badge">Cis / Trans</span>` : ""}
        </div>
      `;
      card.addEventListener("click", () => enterLab(mol));
      grid.appendChild(card);
    });
  }

  // Micromolecules vs Macromolecules Tab Events
  document.querySelectorAll("#mm-switch .mm-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#mm-switch .mm-tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeScale = btn.dataset.scale;
      renderHomeCards();
    });
  });

  document.getElementById("home-open-lab").addEventListener("click", () => {
    enterLab(null);
  });

  const homeInput = document.getElementById("home-search-input");
  homeInput.addEventListener("input", (e) => {
    searchFilter = e.target.value.trim();
    renderHomeCards();
  });

  homeInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && homeInput.value.trim()) {
      enterLab(homeInput.value.trim());
    }
  });

  document.getElementById("home-search-btn").addEventListener("click", () => {
    if (homeInput.value.trim()) {
      enterLab(homeInput.value.trim());
    } else {
      enterLab(null);
    }
  });

  document.querySelectorAll("#home-filters .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#home-filters .filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeFilter = pill.dataset.filter;
      renderHomeCards();
    });
  });

  renderHomeCards();
});
