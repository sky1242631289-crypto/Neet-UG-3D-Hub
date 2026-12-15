/* =========================================================
   app.js - Main Controller with History Back Stack, 2D/3D Sync,
   and Smart Name + Formula Search
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  let currentMol = MOLECULE_DB.cisplatin;
  let currentIsomer = "cis";
  const historyStack = [];

  const scene3d = new MoleculeScene3D("canvas-container", (atomData) => {
    ui.showAtomToast(atomData);
  });

  const ui = new ChemUI({
    onSearch: (query) => handleMoleculeSearch(query),
    onSelectPreset: (id) => loadMolecule(MOLECULE_DB[id], true),
    onStepBack: () => {
      if (historyStack.length > 0) {
        const prev = historyStack.pop();
        loadMolecule(prev, false);
      }
    },
    onIsomerChange: (iso) => {
      currentIsomer = iso;
      const structure = buildMoleculeStructure(currentMol, currentIsomer);
      scene3d.renderStructure(structure);
      ui.renderMoleculeInfo(currentMol, currentIsomer);
    },
    onToggleAngles: (val) => scene3d.setShowAngles(val),
    onToggleLabels: (val) => scene3d.setShowLabels(val),
    onToggleRotate: (val) => scene3d.setAutoRotate(val),
    onResetCamera: () => scene3d.resetCamera()
  });

  setupLiveNameSuggestions();

  function setupLiveNameSuggestions() {
    const input = document.getElementById("molecule-input");
    const searchBox = input.parentElement;

    const dropdown = document.createElement("div");
    dropdown.id = "search-suggestions";
    dropdown.style.cssText = `
      position: absolute;
      top: 105%;
      left: 0;
      right: 0;
      background: #1b2438;
      border: 1px solid #38bdf8;
      border-radius: 10px;
      max-height: 220px;
      overflow-y: auto;
      z-index: 999;
      display: none;
      box-shadow: 0 10px 25px rgba(0,0,0,0.5);
    `;
    searchBox.appendChild(dropdown);

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        dropdown.style.display = "none";
        return;
      }

      const matches = Object.values(MOLECULE_DB).filter((mol) => {
        return (
          mol.name.toLowerCase().includes(q) ||
          mol.formula.toLowerCase().includes(q) ||
          mol.id.toLowerCase().includes(q) ||
          mol.aliases.some((a) => a.toLowerCase().includes(q))
        );
      });

      if (matches.length === 0) {
        dropdown.style.display = "none";
        return;
      }

      dropdown.innerHTML = "";
      matches.slice(0, 7).forEach((mol) => {
        const item = document.createElement("div");
        item.style.cssText = `
          padding: 9px 12px;
          cursor: pointer;
          border-bottom: 1px solid #283552;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          color: #f1f5f9;
        `;
        item.innerHTML = `
          <span><strong>${mol.name}</strong></span>
          <span style="color:#38bdf8; font-weight:600;">${mol.formula} (${mol.hybridization})</span>
        `;
        item.addEventListener("mouseenter", () => (item.style.background = "#283552"));
        item.addEventListener("mouseleave", () => (item.style.background = "transparent"));
        item.addEventListener("click", () => {
          input.value = mol.name;
          dropdown.style.display = "none";
          loadMolecule(mol, true);
        });
        dropdown.appendChild(item);
      });

      dropdown.style.display = "block";
    });

    document.addEventListener("click", (e) => {
      if (!searchBox.contains(e.target)) {
        dropdown.style.display = "none";
      }
    });
  }

  function handleMoleculeSearch(rawQuery) {
    const dropdown = document.getElementById("search-suggestions");
    if (dropdown) dropdown.style.display = "none";

    const clean = rawQuery.toLowerCase().replace(/[^a-z0-9]/g, "");
    const rawLower = rawQuery.trim().toLowerCase();

    for (const mol of Object.values(MOLECULE_DB)) {
      const cleanName = mol.name.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (
        mol.id.toLowerCase() === clean ||
        cleanName === clean ||
        mol.aliases.some((alias) => alias.toLowerCase().replace(/[^a-z0-9]/g, "") === clean)
      ) {
        loadMolecule(mol, true);
        return;
      }
    }

    for (const mol of Object.values(MOLECULE_DB)) {
      if (
        mol.name.toLowerCase().includes(rawLower) ||
        mol.aliases.some((alias) => alias.toLowerCase().includes(rawLower))
      ) {
        loadMolecule(mol, true);
        return;
      }
    }

    const computedMol = parseUniversalFormula(rawQuery);
    loadMolecule(computedMol, true);
  }

  function parseUniversalFormula(rawInput) {
    const q = rawInput.trim();
    let charge = 0;
    const chargeMatch = q.match(/(\d*)([+-])$/);
    if (chargeMatch) {
      const mag = chargeMatch[1] ? parseInt(chargeMatch[1], 10) : 1;
      charge = chargeMatch[2] === "-" ? mag : -mag;
    }

    const formulaMatch = q.match(/^\[?([A-Z][a-z]?)([A-Z][a-z]?)(\d*)/);
    if (formulaMatch && ELEMENT_STYLES[formulaMatch[1]] && ELEMENT_STYLES[formulaMatch[2]]) {
      const central = formulaMatch[1];
      const ligand = formulaMatch[2];
      const bp = formulaMatch[3] ? parseInt(formulaMatch[3], 10) : 1;

      const centralVal = ELEMENT_STYLES[central].val || 4;
      const ligandValency = ligand === "O" || ligand === "S" ? 2 : 1;
      const lp = Math.max(0, Math.floor((centralVal + charge - bp * ligandValency) / 2));
      const steric = bp + lp;

      const vseprMap = {
        "2_0": { hyb: "sp", geo: "Linear", shape: "linear", ang: "180°" },
        "3_0": { hyb: "sp²", geo: "Trigonal Planar", shape: "trigonal_planar", ang: "120°" },
        "2_1": { hyb: "sp²", geo: "Bent / V-Shape (1 LP)", shape: "bent_sp2", ang: "119°" },
        "4_0": { hyb: "sp³", geo: "Tetrahedral", shape: "tetrahedral", ang: "109.5°" },
        "3_1": { hyb: "sp³", geo: "Trigonal Pyramidal (1 LP)", shape: "pyramidal", ang: "107°" },
        "2_2": { hyb: "sp³", geo: "Bent / V-Shape (2 LP)", shape: "bent", ang: "104.5°" },
        "5_0": { hyb: "sp³d", geo: "Trigonal Bipyramidal", shape: "tbp", ang: "120°, 90°" },
        "4_1": { hyb: "sp³d", geo: "See-Saw (1 LP)", shape: "seesaw", ang: "102°, 87°" },
        "3_2": { hyb: "sp³d", geo: "Bent T-Shape (2 LP)", shape: "t_shape", ang: "87.5°" },
        "2_3": { hyb: "sp³d", geo: "Linear (3 LP)", shape: "linear_3lp", ang: "180°" },
        "6_0": { hyb: "sp³d²", geo: "Octahedral", shape: "octahedral_ma6", ang: "90°, 180°" },
        "5_1": { hyb: "sp³d²", geo: "Square Pyramidal (1 LP)", shape: "square_pyramidal", ang: "84.8°" },
        "4_2": { hyb: "sp³d²", geo: "Square Planar (2 LP)", shape: "square_planar_lp", ang: "90°, 180°" },
        "7_0": { hyb: "sp³d³", geo: "Pentagonal Bipyramidal", shape: "pbp", ang: "72°, 90°" }
      };

      const key = `${bp}_${lp}`;
      const match = vseprMap[key] || { hyb: "dsp²", geo: "Square Planar", shape: "square_planar_ma4", ang: "90°, 180°" };

      return {
        id: "auto_vsepr",
        name: `${ELEMENT_STYLES[central].name} Complex (${q})`,
        formula: q,
        hybridization: match.hyb,
        geometry: match.geo,
        shapeType: match.shape,
        centralAtom: central,
        ligandsA: ligand,
        hasCisTrans: false,
        bondAngles: match.ang,
        isomerism: "Depends on ligand substitution",
        magnetic: `${bp} Bond Pairs, ${lp} Lone Pairs`,
        overview: {
          hi: `VSEPR Theory ke anusaar ${central} ke paas ${bp} Bond Pairs aur ${lp} Lone Pairs (Steric Number = ${steric}) hain, jisse ${match.hyb} hybridization aur ${match.geo} structure banta hai.`,
          en: `According to VSEPR theory, ${central} has ${bp} bond pairs and ${lp} lone pairs (Steric Number = ${steric}), resulting in ${match.hyb} hybridization and ${match.geo} geometry.`
        },
        isomerText: {
          hi: `Homoleptic ${central}${ligand}${bp} type mein saare surrounding atoms identical hone se cis-trans isomerism nahi hoti.`,
          en: `In homoleptic ${central}${ligand}${bp} species, all surrounding atoms are identical, so no cis-trans isomerism occurs.`
        },
        angleText: {
          hi: `${match.geo} geometry mein mukhya bond angles ${match.ang} hote hain.`,
          en: `Primary bond angles in ${match.geo} geometry are ${match.ang}.`
        }
      };
    }

    return {
      id: "custom",
      name: `Coordination Model (${q})`,
      formula: q,
      hybridization: "dsp²",
      geometry: "Square Planar (MA₂B₂ Template)",
      shapeType: "square_planar_ma2b2",
      centralAtom: "Pt",
      ligandsA: "NH3",
      ligandsB: "Cl",
      hasCisTrans: true,
      bondAngles: "90°, 180°",
      isomerism: "Geometrical (Cis & Trans)",
      magnetic: "Check ligand field strength",
      dipoleCis: "μ ≠ 0 (Polar)",
      dipoleTrans: "μ = 0 (Non-polar)",
      overview: {
        hi: `"${q}" ke liye interactive Square Planar MA₂B₂ template load kiya gaya hai.`,
        en: `Loaded interactive Square Planar MA₂B₂ template for "${q}".`
      },
      isomerText: {
        hi: "Upar Cis / Trans button se 90° aur 180° arrangement compare karein.",
        en: "Use the Cis / Trans toggle above to compare 90° and 180° arrangements."
      },
      angleText: {
        hi: "Adjacent angle = 90°, opposite angle = 180°.",
        en: "Adjacent angle = 90°, opposite angle = 180°."
      }
    };
  }

  function loadMolecule(mol, pushHistory = true) {
    if (pushHistory && currentMol && currentMol.id !== mol.id) {
      historyStack.push(currentMol);
    }
    currentMol = mol;
    currentIsomer = "cis";
    ui.updateBackButton(historyStack.length > 0);
    ui.setActivePreset(mol.id);
    const structure = buildMoleculeStructure(mol, currentIsomer);
    scene3d.renderStructure(structure);
    ui.renderMoleculeInfo(mol, currentIsomer);
  }

  loadMolecule(currentMol, false);
});
