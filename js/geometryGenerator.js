/* =========================================================
   geometryGenerator.js - Universal 3D & 2D Geometry Engine
   Supports Linear, Bent, Trigonal Planar, Tetrahedral, Pyramidal,
   Square Planar, TBP, See-Saw, T-Shape, Octahedral, Square Pyramidal,
   Pentagonal Bipyramidal, and Alkene Cis/Trans!
   ========================================================= */

function buildMoleculeStructure(molData, isomerMode = "cis") {
  const atoms = [];
  const bonds = [];
  const angles = [];

  const isCis = isomerMode === "cis";
  const R = 2.4;

  switch (molData.shapeType) {
    // 1. LINEAR (sp: BeCl2, CO2)
    case "linear":
    case "linear_double": {
      const order = molData.shapeType === "linear_double" ? 2 : 1;
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0, 0], role: "Central Atom (sp)" });
      atoms.push({ id: 1, element: molData.ligandsA, label: molData.ligandsA, pos: [-R, 0, 0], role: "Terminal Atom" });
      atoms.push({ id: 2, element: molData.ligandsA, label: molData.ligandsA, pos: [R, 0, 0], role: "Terminal Atom" });
      bonds.push({ from: 0, to: 1, order });
      bonds.push({ from: 0, to: 2, order });
      angles.push({ a: 1, center: 0, b: 2, label: "180°", color: 0x38bdf8 });
      break;
    }

    // 2. LINEAR WITH 3 LONE PAIRS (sp3d: XeF2, I3-)
    case "linear_3lp": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0, 0], role: "Central Atom (sp³d)" });
      atoms.push({ id: 1, element: molData.ligandsA, label: molData.ligandsA, pos: [0, R, 0], role: "Axial Atom" });
      atoms.push({ id: 2, element: molData.ligandsA, label: molData.ligandsA, pos: [0, -R, 0], role: "Axial Atom" });
      bonds.push({ from: 0, to: 1, order: 1 });
      bonds.push({ from: 0, to: 2, order: 1 });

      for (let i = 0; i < 3; i++) {
        const theta = (i * 2 * Math.PI) / 3;
        atoms.push({
          id: i + 3,
          element: "LP",
          label: "LP",
          pos: [R * 0.8 * Math.cos(theta), 0, R * 0.8 * Math.sin(theta)],
          role: "Equatorial Lone Pair (120°)"
        });
        bonds.push({ from: 0, to: i + 3, order: 1, dashed: true });
      }
      angles.push({ a: 1, center: 0, b: 2, label: "180°", color: 0x38bdf8 });
      break;
    }

    // 3. TRIGONAL PLANAR (sp2: BF3, SO3)
    case "trigonal_planar": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0, 0], role: "Central Atom (sp²)" });
      for (let i = 0; i < 3; i++) {
        const theta = (i * 2 * Math.PI) / 3 + Math.PI / 6;
        atoms.push({
          id: i + 1,
          element: molData.ligandsA,
          label: molData.ligandsA,
          pos: [R * Math.cos(theta), R * Math.sin(theta), 0],
          role: "Planar Bonded Atom"
        });
        bonds.push({ from: 0, to: i + 1, order: 1 });
      }
      angles.push({ a: 1, center: 0, b: 2, label: "120°", color: 0x38bdf8 });
      break;
    }

    // 4. BENT sp2 (SO2, O3)
    case "bent_sp2": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0.3, 0], role: "Central Atom (sp²)" });
      const half = (119.5 * Math.PI) / 360;
      atoms.push({ id: 1, element: molData.ligandsA, label: molData.ligandsA, pos: [-R * Math.sin(half), 0.3 - R * Math.cos(half), 0], role: "Bonded Oxygen" });
      atoms.push({ id: 2, element: molData.ligandsA, label: molData.ligandsA, pos: [R * Math.sin(half), 0.3 - R * Math.cos(half), 0], role: "Bonded Oxygen" });
      bonds.push({ from: 0, to: 1, order: 2 });
      bonds.push({ from: 0, to: 2, order: 2 });

      atoms.push({ id: 3, element: "LP", label: "LP", pos: [0, 2.0, 0], role: "Planar Lone Pair" });
      bonds.push({ from: 0, to: 3, order: 1, dashed: true });
      angles.push({ a: 1, center: 0, b: 2, label: "119.5°", color: 0x38bdf8 });
      break;
    }

    // 5. TETRAHEDRAL (sp3: CH4, [NiCl4]2-)
    case "tetrahedral": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0, 0], role: "Central Atom (sp³)" });
      const d = R / Math.sqrt(3);
      const tetDirs = [[d, d, d], [-d, -d, d], [-d, d, -d], [d, -d, -d]];
      tetDirs.forEach((pos, idx) => {
        atoms.push({ id: idx + 1, element: molData.ligandsA, label: molData.ligandsA, pos, role: "Tetrahedral Atom" });
        bonds.push({ from: 0, to: idx + 1, order: 1 });
      });
      angles.push({ a: 1, center: 0, b: 2, label: "109.5°", color: 0x38bdf8 });
      break;
    }

    // 6. TRIGONAL PYRAMIDAL (sp3 + 1 LP: NH3, PCl3)
    case "pyramidal": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0.35, 0], role: "Central Atom (sp³)" });
      const baseR = 2.0;
      const baseY = -0.85;
      for (let i = 0; i < 3; i++) {
        const theta = (i * 2 * Math.PI) / 3;
        atoms.push({
          id: i + 1,
          element: molData.ligandsA,
          label: molData.ligandsA,
          pos: [baseR * Math.cos(theta), baseY, baseR * Math.sin(theta)],
          role: "Pyramidal Base Atom"
        });
        bonds.push({ from: 0, to: i + 1, order: 1 });
      }
      atoms.push({ id: 4, element: "LP", label: "LP", pos: [0, 2.1, 0], role: "Apical Lone Pair (e⁻)" });
      bonds.push({ from: 0, to: 4, order: 1, dashed: true });
      angles.push({ a: 1, center: 0, b: 2, label: "107°", color: 0x38bdf8 });
      break;
    }

    // 7. BENT sp3 (2 LP: H2O, H2S)
    case "bent": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0.4, 0], role: "Central Atom (sp³)" });
      const halfAngle = (104.5 * Math.PI) / 360;
      const len = 2.2;
      atoms.push({ id: 1, element: molData.ligandsA, label: molData.ligandsA, pos: [-len * Math.sin(halfAngle), 0.4 - len * Math.cos(halfAngle), 0], role: "Bonded Atom" });
      atoms.push({ id: 2, element: molData.ligandsA, label: molData.ligandsA, pos: [len * Math.sin(halfAngle), 0.4 - len * Math.cos(halfAngle), 0], role: "Bonded Atom" });
      bonds.push({ from: 0, to: 1, order: 1 });
      bonds.push({ from: 0, to: 2, order: 1 });

      atoms.push({ id: 3, element: "LP", label: "LP", pos: [0, 1.4, 1.1], role: "Lone Pair (e⁻)" });
      atoms.push({ id: 4, element: "LP", label: "LP", pos: [0, 1.4, -1.1], role: "Lone Pair (e⁻)" });
      bonds.push({ from: 0, to: 3, order: 1, dashed: true });
      bonds.push({ from: 0, to: 4, order: 1, dashed: true });
      angles.push({ a: 1, center: 0, b: 2, label: "104.5°", color: 0x38bdf8 });
      break;
    }

    // 8. SQUARE PLANAR MA2B2 (Cis / Trans: [Pt(NH3)2Cl2])
    case "square_planar_ma2b2": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0, 0], role: "Central Metal Ion (dsp²)" });
      const corners = [[R, 0, 0], [0, R, 0], [-R, 0, 0], [0, -R, 0]];
      const ligands = isCis
        ? [molData.ligandsA, molData.ligandsA, molData.ligandsB, molData.ligandsB]
        : [molData.ligandsA, molData.ligandsB, molData.ligandsA, molData.ligandsB];

      corners.forEach((pos, idx) => {
        atoms.push({ id: idx + 1, element: ligands[idx], label: ligands[idx], pos, role: `Square Planar Ligand (${isCis ? "Cis" : "Trans"})` });
        bonds.push({ from: 0, to: idx + 1, order: 1 });
      });
      angles.push({ a: 1, center: 0, b: 2, label: "90°", color: 0x38bdf8 });
      angles.push({ a: 1, center: 0, b: 3, label: "180°", color: 0xf59e0b });
      break;
    }

    // 9. SQUARE PLANAR MA4 ([Ni(CN)4]2-, [Cu(NH3)4]2+)
    case "square_planar_ma4": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0, 0], role: "Central Metal Ion (dsp²)" });
      const corners = [[R, 0, 0], [0, R, 0], [-R, 0, 0], [0, -R, 0]];
      corners.forEach((pos, idx) => {
        atoms.push({ id: idx + 1, element: molData.ligandsA, label: molData.ligandsA, pos, role: "Equatorial Ligand" });
        bonds.push({ from: 0, to: idx + 1, order: 1 });
      });
      angles.push({ a: 1, center: 0, b: 2, label: "90°", color: 0x38bdf8 });
      angles.push({ a: 1, center: 0, b: 3, label: "180°", color: 0xf59e0b });
      break;
    }

    // 10. SQUARE PLANAR WITH 2 LONE PAIRS (XeF4)
    case "square_planar_lp": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0, 0], role: "Central Atom (sp³d²)" });
      const corners = [[R, 0, 0], [0, R, 0], [-R, 0, 0], [0, -R, 0]];
      corners.forEach((pos, idx) => {
        atoms.push({ id: idx + 1, element: molData.ligandsA, label: molData.ligandsA, pos, role: "Equatorial Fluorine" });
        bonds.push({ from: 0, to: idx + 1, order: 1 });
      });
      atoms.push({ id: 5, element: "LP", label: "LP", pos: [0, 0, R * 0.85], role: "Axial Lone Pair" });
      atoms.push({ id: 6, element: "LP", label: "LP", pos: [0, 0, -R * 0.85], role: "Axial Lone Pair" });
      bonds.push({ from: 0, to: 5, order: 1, dashed: true });
      bonds.push({ from: 0, to: 6, order: 1, dashed: true });
      angles.push({ a: 1, center: 0, b: 2, label: "90°", color: 0x38bdf8 });
      break;
    }

    // 11. TRIGONAL BIPYRAMIDAL (PCl5)
    case "tbp": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0, 0], role: "Central Atom (sp³d)" });
      for (let i = 0; i < 3; i++) {
        const theta = (i * 2 * Math.PI) / 3;
        atoms.push({ id: i + 1, element: molData.ligandsA, label: molData.ligandsA, pos: [R * Math.cos(theta), 0, R * Math.sin(theta)], role: "Equatorial Atom (120°)" });
        bonds.push({ from: 0, to: i + 1, order: 1 });
      }
      atoms.push({ id: 4, element: molData.ligandsA, label: molData.ligandsA, pos: [0, R * 1.15, 0], role: "Axial Atom (90°)" });
      atoms.push({ id: 5, element: molData.ligandsA, label: molData.ligandsA, pos: [0, -R * 1.15, 0], role: "Axial Atom (90°)" });
      bonds.push({ from: 0, to: 4, order: 1 });
      bonds.push({ from: 0, to: 5, order: 1 });
      angles.push({ a: 1, center: 0, b: 2, label: "120°", color: 0x38bdf8 });
      angles.push({ a: 1, center: 0, b: 4, label: "90°", color: 0xf59e0b });
      break;
    }

    // 12. SEE-SAW (sp3d + 1 LP: SF4)
    case "seesaw": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0, 0], role: "Central Atom (sp³d)" });
      atoms.push({ id: 1, element: molData.ligandsA, label: molData.ligandsA, pos: [R * 0.65, 0, R * 0.76], role: "Equatorial F" });
      atoms.push({ id: 2, element: molData.ligandsA, label: molData.ligandsA, pos: [R * 0.65, 0, -R * 0.76], role: "Equatorial F" });
      atoms.push({ id: 3, element: molData.ligandsA, label: molData.ligandsA, pos: [0.25, R * 1.05, 0], role: "Axial F" });
      atoms.push({ id: 4, element: molData.ligandsA, label: molData.ligandsA, pos: [0.25, -R * 1.05, 0], role: "Axial F" });
      atoms.push({ id: 5, element: "LP", label: "LP", pos: [-R * 0.85, 0, 0], role: "Equatorial Lone Pair" });

      [1, 2, 3, 4].forEach((id) => bonds.push({ from: 0, to: id, order: 1 }));
      bonds.push({ from: 0, to: 5, order: 1, dashed: true });
      angles.push({ a: 1, center: 0, b: 2, label: "101.6°", color: 0x38bdf8 });
      angles.push({ a: 1, center: 0, b: 3, label: "87°", color: 0xf59e0b });
      break;
    }

    // 13. T-SHAPE (sp3d + 2 LP: ClF3)
    case "t_shape": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0, 0], role: "Central Atom (sp³d)" });
      atoms.push({ id: 1, element: molData.ligandsA, label: molData.ligandsA, pos: [R, 0, 0], role: "Equatorial F" });
      atoms.push({ id: 2, element: molData.ligandsA, label: molData.ligandsA, pos: [0.15, R, 0], role: "Axial F" });
      atoms.push({ id: 3, element: molData.ligandsA, label: molData.ligandsA, pos: [0.15, -R, 0], role: "Axial F" });
      atoms.push({ id: 4, element: "LP", label: "LP", pos: [-R * 0.5, 0, R * 0.75], role: "Equatorial Lone Pair" });
      atoms.push({ id: 5, element: "LP", label: "LP", pos: [-R * 0.5, 0, -R * 0.75], role: "Equatorial Lone Pair" });

      [1, 2, 3].forEach((id) => bonds.push({ from: 0, to: id, order: 1 }));
      bonds.push({ from: 0, to: 4, order: 1, dashed: true });
      bonds.push({ from: 0, to: 5, order: 1, dashed: true });
      angles.push({ a: 1, center: 0, b: 2, label: "87.5°", color: 0x38bdf8 });
      break;
    }

    // 14. OCTAHEDRAL MA6 & MA2B2
    case "octahedral_ma6": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0, 0], role: "Central Atom (sp³d²)" });
      const dirs = [[R, 0, 0], [0, R, 0], [-R, 0, 0], [0, -R, 0], [0, 0, R], [0, 0, -R]];
      dirs.forEach((pos, idx) => {
        atoms.push({ id: idx + 1, element: molData.ligandsA, label: molData.ligandsA, pos, role: "Octahedral Ligand" });
        bonds.push({ from: 0, to: idx + 1, order: 1 });
      });
      angles.push({ a: 1, center: 0, b: 2, label: "90°", color: 0x38bdf8 });
      angles.push({ a: 2, center: 0, b: 4, label: "180°", color: 0xf59e0b });
      break;
    }

    case "octahedral_ma2b2": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0, 0], role: "Central Metal (d²sp³)" });
      const dirs = [[R, 0, 0], [0, R, 0], [-R, 0, 0], [0, -R, 0], [0, 0, R], [0, 0, -R]];
      const labels = isCis
        ? [molData.ligandsB, molData.ligandsB, molData.ligandsA, molData.ligandsA, molData.ligandsA, molData.ligandsA]
        : [molData.ligandsA, molData.ligandsB, molData.ligandsA, molData.ligandsB, molData.ligandsA, molData.ligandsA];

      dirs.forEach((pos, idx) => {
        atoms.push({ id: idx + 1, element: labels[idx], label: labels[idx], pos, role: "Octahedral Ligand" });
        bonds.push({ from: 0, to: idx + 1, order: 1 });
      });
      angles.push({ a: 1, center: 0, b: 2, label: "90°", color: 0x38bdf8 });
      angles.push({ a: 2, center: 0, b: 4, label: "180°", color: 0xf59e0b });
      break;
    }

    // 15. SQUARE PYRAMIDAL (sp3d2 + 1 LP: BrF5, IF5)
    case "square_pyramidal": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0, 0], role: "Central Atom (sp³d²)" });
      const corners = [[R, 0.2, 0], [0, 0.2, R], [-R, 0.2, 0], [0, 0.2, -R]];
      corners.forEach((pos, idx) => {
        atoms.push({ id: idx + 1, element: molData.ligandsA, label: molData.ligandsA, pos, role: "Equatorial F" });
        bonds.push({ from: 0, to: idx + 1, order: 1 });
      });
      atoms.push({ id: 5, element: molData.ligandsA, label: molData.ligandsA, pos: [0, R, 0], role: "Axial F" });
      bonds.push({ from: 0, to: 5, order: 1 });

      atoms.push({ id: 6, element: "LP", label: "LP", pos: [0, -R * 0.85, 0], role: "Axial Lone Pair" });
      bonds.push({ from: 0, to: 6, order: 1, dashed: true });
      angles.push({ a: 1, center: 0, b: 5, label: "84.8°", color: 0x38bdf8 });
      break;
    }

    // 16. PENTAGONAL BIPYRAMIDAL (sp3d3: IF7)
    case "pbp": {
      atoms.push({ id: 0, element: molData.centralAtom, label: molData.centralAtom, pos: [0, 0, 0], role: "Central Atom (sp³d³)" });
      for (let i = 0; i < 5; i++) {
        const theta = (i * 2 * Math.PI) / 5;
        atoms.push({ id: i + 1, element: molData.ligandsA, label: molData.ligandsA, pos: [R * Math.cos(theta), 0, R * Math.sin(theta)], role: "Equatorial F (72°)" });
        bonds.push({ from: 0, to: i + 1, order: 1 });
      }
      atoms.push({ id: 6, element: molData.ligandsA, label: molData.ligandsA, pos: [0, R * 1.1, 0], role: "Axial F (90°)" });
      atoms.push({ id: 7, element: molData.ligandsA, label: molData.ligandsA, pos: [0, -R * 1.1, 0], role: "Axial F (90°)" });
      bonds.push({ from: 0, to: 6, order: 1 });
      bonds.push({ from: 0, to: 7, order: 1 });
      angles.push({ a: 1, center: 0, b: 2, label: "72°", color: 0x38bdf8 });
      angles.push({ a: 1, center: 0, b: 6, label: "90°", color: 0xf59e0b });
      break;
    }

    // 17. ALKENE CIS/TRANS (But-2-ene)
    case "alkene_cis_trans":
    default: {
      atoms.push({ id: 0, element: "C", label: "C1", pos: [-1.0, 0, 0], role: "sp² Carbon" });
      atoms.push({ id: 1, element: "C", label: "C2", pos: [1.0, 0, 0], role: "sp² Carbon" });
      bonds.push({ from: 0, to: 1, order: 2 });

      const dx = 1.1;
      const dy = 1.9;
      atoms.push({ id: 2, element: molData.ligandsA, label: molData.ligandsA, pos: [-1.0 - dx, dy, 0], role: "Substituent Group" });
      atoms.push({ id: 3, element: molData.ligandsB, label: molData.ligandsB, pos: [-1.0 - dx, -dy, 0], role: "Hydrogen Atom" });
      bonds.push({ from: 0, to: 2, order: 1 });
      bonds.push({ from: 0, to: 3, order: 1 });

      const rightTop = isCis ? molData.ligandsA : molData.ligandsB;
      const rightBot = isCis ? molData.ligandsB : molData.ligandsA;

      atoms.push({ id: 4, element: rightTop, label: rightTop, pos: [1.0 + dx, dy, 0], role: isCis ? "Cis Group (Same side)" : "Trans Atom" });
      atoms.push({ id: 5, element: rightBot, label: rightBot, pos: [1.0 + dx, -dy, 0], role: isCis ? "Cis Atom" : "Trans Group (Opposite)" });
      bonds.push({ from: 1, to: 4, order: 1 });
      bonds.push({ from: 1, to: 5, order: 1 });

      angles.push({ a: 1, center: 0, b: 2, label: "120°", color: 0x38bdf8 });
      angles.push({ a: 2, center: 0, b: 3, label: "120°", color: 0xf59e0b });
      break;
    }
  }

  return { atoms, bonds, angles };
}
