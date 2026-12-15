/* advancedMoleculesPack.js - 16 New Micromolecules & Macromolecules + 3D Shapes */
(function () {
  if (typeof MOLECULE_DB === "undefined") return;

  if (typeof ELEMENT_STYLES !== "undefined") {
    Object.assign(ELEMENT_STYLES, {
      Xe: { color: 0x06b6d4, radius: 0.56, name: "Xenon (Xe)" },
      Br: { color: 0xb91c1c, radius: 0.50, name: "Bromine (Br)" },
      I:  { color: 0x7e22ce, radius: 0.54, name: "Iodine (I)" },
      P:  { color: 0xf97316, radius: 0.50, name: "Phosphorus (P)" },
      S:  { color: 0xeab308, radius: 0.50, name: "Sulfur (S)" },
      Co: { color: 0xec4899, radius: 0.54, name: "Cobalt (Co³⁺)" },
      LP: { color: 0x94a3b8, radius: 0.30, name: "Lone Pair (e⁻)" },
      BGlu:{ color: 0x22c55e, radius: 0.48, name: "β-D-Glucose Unit" },
      IsoP:{ color: 0xf59e0b, radius: 0.46, name: "Isoprene Unit (C₅H₈)" },
      Aram:{ color: 0x6366f1, radius: 0.50, name: "Aramid Ring (-C₆H₄-CO-NH-)" }
    });
  }

  const ADV_MOLS = {
    xef4: {
      id: "xef4", category: "micro", aliases: ["xef4", "xenon tetrafluoride"],
      name: "Xenon Tetrafluoride (XeF₄)", formula: "XeF₄",
      hybridization: "sp³d²", geometry: "Square Planar (2 Lone Pairs)",
      shapeType: "adv_xef4", hasCisTrans: false,
      bondAngles: "90° (F–Xe–F), 180° (LP–Xe–LP)",
      isomerism: "None (Symmetrical Square Planar)", magnetic: "Diamagnetic | μ = 0 D",
      overview: {
        hi: "XeF₄ mein Xenon ke paas 4 bond pairs aur 2 lone pairs hote hain. Repulsion kam karne ke liye dono lone pairs axial (up-down) positions par rehte hain, jisse shape Square Planar banti hai.",
        en: "XeF₄ has 4 bond pairs and 2 lone pairs on Xenon. Axial placement of both lone pairs minimizes repulsion, resulting in a Square Planar geometry."
      },
      isomerText: { hi: "Sabhi 4 Fluorine atoms ek hi plane mein 90° par hote hain.", en: "All four fluorine atoms lie symmetrically in one plane at 90°." },
      angleText: { hi: "Adjacent F–Xe–F angle 90° aur opposite F–Xe–F angle 180° hota hai.", en: "Adjacent F–Xe–F angles are 90° and opposite angles are 180°." }
    },

    xef2: {
      id: "xef2", category: "micro", aliases: ["xef2", "xenon difluoride"],
      name: "Xenon Difluoride (XeF₂)", formula: "XeF₂",
      hybridization: "sp³d", geometry: "Linear (3 Lone Pairs)",
      shapeType: "adv_xef2", hasCisTrans: false,
      bondAngles: "180° (F–Xe–F), 120° (Equatorial LPs)",
      isomerism: "None (Linear)", magnetic: "Diamagnetic | μ = 0 D",
      overview: {
        hi: "XeF₂ mein 2 bond pairs aur 3 lone pairs hote hain. Teeno lone pairs equatorial triangle (120°) par baithte hain aur dono F atoms upar-neeche 180° par Linear shape banate hain.",
        en: "XeF₂ features 2 bond pairs and 3 equatorial lone pairs, leaving the two fluorine atoms in a Linear 180° arrangement."
      },
      isomerText: { hi: "Symmetrical linear hone ke kaaran dipole moment zero hota hai.", en: "Symmetrical linear geometry cancels bond dipoles (μ = 0)." },
      angleText: { hi: "F–Xe–F bond angle 180° hota hai.", en: "The F–Xe–F bond angle is strictly 180°." }
    },

    brf5: {
      id: "brf5", category: "micro", aliases: ["brf5", "bromine pentafluoride", "xeof4"],
      name: "Bromine Pentafluoride (BrF₅)", formula: "BrF₅",
      hybridization: "sp³d²", geometry: "Square Pyramidal (1 Lone Pair)",
      shapeType: "adv_brf5", hasCisTrans: false,
      bondAngles: "~84.8° (LP repulsion), 90°",
      isomerism: "None", magnetic: "Diamagnetic | Polar (μ ≠ 0)",
      overview: {
        hi: "BrF₅ mein 5 bond pairs aur 1 lone pair hota hai. 4 F atoms square base banate hain, 1 F upar apex par aur 1 lone pair neeche rehta hai.",
        en: "BrF₅ has 5 bond pairs and 1 lone pair, forming a Square Pyramidal shape with slight upward compression due to lone pair repulsion."
      },
      isomerText: { hi: "Asymmetrical lone pair ke kaaran yeh polar molecule hai.", en: "Presence of one axial lone pair makes BrF₅ polar." },
      angleText: { hi: "Lone pair repulsion se F(axial)–Br–F(eq) angle 90° se ghatkar 84.8° ho jaata hai.", en: "Lone pair repulsion compresses F(ax)–Br–F(eq) angles from 90° to 84.8°." }
    },

    clf3: {
      id: "clf3", category: "micro", aliases: ["clf3", "chlorine trifluoride"],
      name: "Chlorine Trifluoride (ClF₃)", formula: "ClF₃",
      hybridization: "sp³d", geometry: "Bent T-Shape (2 Lone Pairs)",
      shapeType: "adv_clf3", hasCisTrans: false,
      bondAngles: "87.5° (Bent T-Shape)",
      isomerism: "None", magnetic: "Diamagnetic | Polar (μ = 0.6 D)",
      overview: {
        hi: "ClF₃ mein 3 bond pairs aur 2 equatorial lone pairs hote hain. Lone pairs ke repulsion se axial bonds thoda andar jhuk jaate hain aur Bent T-Shape banti hai.",
        en: "ClF₃ has 3 bond pairs and 2 equatorial lone pairs, creating a Bent T-shaped geometry."
      },
      isomerText: { hi: "Bent T-shape hone se dipoles cancel nahi hote (Polar).", en: "Asymmetric T-shape gives a net dipole moment." },
      angleText: { hi: "F(axial)–Cl–F(eq) angle 90° se kam hokar 87.5° rehta hai.", en: "F(axial)–Cl–F(eq) angle is compressed to 87.5°." }
    },

    sf4: {
      id: "sf4", category: "micro", aliases: ["sf4", "sulfur tetrafluoride"],
      name: "Sulfur Tetrafluoride (SF₄)", formula: "SF₄",
      hybridization: "sp³d", geometry: "See-Saw (1 Lone Pair)",
      shapeType: "adv_sf4", hasCisTrans: false,
      bondAngles: "101.5° (Eq), 173° (Axial)",
      isomerism: "None", magnetic: "Diamagnetic | Polar (μ = 0.63 D)",
      overview: {
        hi: "SF₄ mein 4 bond pairs aur 1 equatorial lone pair hota hai, jisse jhoole jaisi See-Saw (K-shape) geometry banti hai.",
        en: "SF₄ possesses 4 bond pairs and 1 equatorial lone pair, giving a distorted See-Saw geometry."
      },
      isomerText: { hi: "Equatorial lone pair repulsion se axial bonds 180° se jhukkar 173° ho jaate hain.", en: "Equatorial lone pair bends the axial F–S–F axis from 180° to 173°." },
      angleText: { hi: "Equatorial angle 101.5° aur axial angle 173° hota hai.", en: "Equatorial F–S–F is 101.5° and axial F–S–F is 173°." }
    },

    pcl5: {
      id: "pcl5", category: "micro", aliases: ["pcl5", "phosphorus pentachloride"],
      name: "Phosphorus Pentachloride (PCl₅)", formula: "PCl₅",
      hybridization: "sp³d", geometry: "Trigonal Bipyramidal (TBP)",
      shapeType: "adv_pcl5", hasCisTrans: false,
      bondAngles: "120° (Equatorial), 90° (Axial)",
      isomerism: "None (0 Lone Pairs)", magnetic: "Diamagnetic | μ = 0 D",
      overview: {
        hi: "PCl₅ mein 3 equatorial P–Cl bonds (202 pm) 120° par aur 2 axial P–Cl bonds (240 pm) 90° par hote hain. Axial bonds lambe aur kamzor hote hain.",
        en: "PCl₅ has 3 equatorial bonds at 120° and 2 longer, weaker axial bonds at 90° in a Trigonal Bipyramidal geometry."
      },
      isomerText: { hi: "Symmetrical TBP hone se net dipole moment zero hota hai.", en: "Symmetrical Trigonal Bipyramidal structure has zero dipole moment." },
      angleText: { hi: "Equatorial plane mein 120° aur axial-equatorial ke beech 90° angle hota hai.", en: "120° between equatorial bonds and 90° between axial and equatorial bonds." }
    },

    if7: {
      id: "if7", category: "micro", aliases: ["if7", "iodine heptafluoride"],
      name: "Iodine Heptafluoride (IF₇)", formula: "IF₇",
      hybridization: "sp³d³", geometry: "Pentagonal Bipyramidal (PBP)",
      shapeType: "adv_if7", hasCisTrans: false,
      bondAngles: "72° (Pentagon), 90° (Axial)",
      isomerism: "None (0 Lone Pairs)", magnetic: "Diamagnetic | μ = 0 D",
      overview: {
        hi: "IF₇ mein Iodine 7 Fluorine atoms se judta hai: 5 equatorial bonds ek pentagon (72°) mein aur 2 axial bonds upar-neeche 90° par rehte hain.",
        en: "IF₇ features 5 equatorial bonds in a pentagon (72°) and 2 axial bonds perpendicular (90°) in a Pentagonal Bipyramidal shape."
      },
      isomerText: { hi: "0 lone pairs aur symmetrical PBP geometry ke kaaran non-polar hai.", en: "Symmetrical PBP geometry with 0 lone pairs makes it non-polar." },
      angleText: { hi: "Pentagonal plane mein 72° aur axial bonds par 90° angles hote hain.", en: "72° angles in the equatorial pentagon and 90° for axial bonds." }
    },

    so2: {
      id: "so2", category: "micro", aliases: ["so2", "sulfur dioxide"],
      name: "Sulfur Dioxide (SO₂)", formula: "SO₂",
      hybridization: "sp²", geometry: "Bent / V-Shape (1 Lone Pair)",
      shapeType: "adv_so2", hasCisTrans: false,
      bondAngles: "119.5° (Bent)",
      isomerism: "Resonance Hybrid (2 Equivalent S–O bonds)", magnetic: "Diamagnetic | Polar (μ = 1.63 D)",
      overview: {
        hi: "SO₂ mein Sulfur sp² hybridized hota hai aur 1 lone pair ke kaaran V-shape (Bent) geometry banti hai. Resonance se dono S–O bond lengths barabar (143 pm) hoti hain.",
        en: "SO₂ is sp² hybridized with 1 lone pair, forming a Bent V-shape. Resonance equalizes both S–O bond lengths."
      },
      isomerText: { hi: "Bent shape ke kaaran bond dipoles add hokar polar molecule banate hain.", en: "Bent geometry gives a strong net dipole moment (1.63 D)." },
      angleText: { hi: "Lone pair repulsion se O–S–O angle 120° se thoda ghatkar 119.5° hota hai.", en: "O–S–O bond angle is 119.5° due to lone pair repulsion." }
    },

    nh4_plus: {
      id: "nh4_plus", category: "micro", aliases: ["nh4+", "ammonium", "ammonium ion"],
      name: "Ammonium Ion (NH₄⁺)", formula: "NH₄⁺",
      hybridization: "sp³", geometry: "Regular Tetrahedral (0 Lone Pairs)",
      shapeType: "adv_nh4", hasCisTrans: false,
      bondAngles: "109.5° (Exact Tetrahedral)",
      isomerism: "None", magnetic: "Diamagnetic | Symmetrical Ion",
      overview: {
        hi: "Ammonia (NH₃) ke lone pair dwara H⁺ ko coordinate bond dene par NH₄⁺ banta hai. Lone pair khatam hone se angle 107° se badhkar 109.5° ho jaata hai.",
        en: "Protonation of NH₃ converts its lone pair into a fourth N–H bond, expanding the bond angle from 107° to an ideal 109.5° tetrahedron."
      },
      isomerText: { hi: "Sabhi 4 N–H bonds identical aur symmetrical hote hain.", en: "All four N–H bonds are equivalent in length and strength." },
      angleText: { hi: "H–N–H bond angle exact 109.5° hota hai.", en: "All H–N–H bond angles are exactly 109.5°." }
    },

    co_nh3_4_cl2: {
      id: "co_nh3_4_cl2", category: "micro", aliases: ["[co(nh3)4cl2]+", "tetraamminedichloridocobalt", "octahedral cis trans"],
      name: "Tetraamminedichloridocobalt(III) [Co(NH₃)₄Cl₂]⁺", formula: "[Co(NH₃)₄Cl₂]⁺",
      hybridization: "d²sp³ (Inner Orbital)", geometry: "Octahedral (Cis & Trans)",
      shapeType: "adv_octa_cistrans", hasCisTrans: true,
      dipoleCis: "Cis: Violet colour | Polar (μ ≠ 0)", dipoleTrans: "Trans: Green colour | Non-polar (μ = 0)",
      bondAngles: "90°, 180° (Octahedral)",
      isomerism: "Geometrical Isomerism (Violet Cis vs Green Trans)", magnetic: "Diamagnetic (Low Spin t₂g⁶)",
      overview: {
        hi: "Yeh [MA₄B₂] type ka classic octahedral complex hai. Cis-form (Violet) mein dono Cl⁻ 90° par hote hain, jabki Trans-form (Green) mein dono Cl⁻ 180° opposite hote hain.",
        en: "A classic [MA₄B₂] octahedral complex. Its Cis isomer (violet) places Cl⁻ ligands at 90°, whereas the Trans isomer (green) places them 180° apart."
      },
      isomerText: { hi: "Cis-isomer violet rang ka aur polar hota hai; Trans-isomer green rang ka aur symmetrical (μ = 0) hota hai.", en: "Cis is violet and polar; Trans is green and non-polar." },
      angleText: { hi: "Octahedral geometry mein adjacent angles 90° aur opposite angles 180° hote hain.", en: "Adjacent ligand angles are 90° and trans angles are 180°." }
    },

    benzene: {
      id: "benzene", category: "micro", aliases: ["benzene", "c6h6", "aromatic ring"],
      name: "Benzene (C₆H₆)", formula: "C₆H₆",
      hybridization: "sp² (All 6 Carbons)", geometry: "Planar Regular Hexagon",
      shapeType: "adv_benzene", hasCisTrans: false,
      bondAngles: "120° (C–C–C & C–C–H)",
      isomerism: "Aromatic Delocalized π-Electron Ring", magnetic: "Diamagnetic | μ = 0 D",
      overview: {
        hi: "Benzene mein sabhi 6 carbons sp² hybridized hote hain aur ek flat planar hexagonal ring banate hain. Delocalized 6 π-electrons (Hückel rule) ise extra stability dete hain.",
        en: "All six carbons in Benzene are sp² hybridized, forming a flat planar hexagon stabilized by a delocalized 6 π-electron aromatic cloud."
      },
      isomerText: { hi: "Resonance ke kaaran sabhi 6 C–C bond lengths barabar (139 pm) hoti hain.", en: "Resonance equalizes all six C–C bond lengths to 139 pm." },
      angleText: { hi: "Har sp² carbon par C–C–C aur C–C–H angles 120° hote hain.", en: "All internal C–C–C and external C–C–H angles are 120°." }
    },

    cellulose: {
      id: "cellulose", category: "macro", aliases: ["cellulose", "beta glucose polymer", "plant fiber"],
      name: "Cellulose (β-D-Glucose Polymer)", formula: "-(C₆H₁₀O₅)ₙ- (β-1,4-Chain)",
      hybridization: "sp³ (Pyranose Rings)", geometry: "Straight Linear 3D Fiber Chain",
      shapeType: "adv_macro_cellulose", hasCisTrans: false,
      bondAngles: "~110° (β-1,4-Glycosidic Linkage)",
      isomerism: "β-D-Glucose (Straight) vs α-D-Glucose (Starch)", magnetic: "Diamagnetic | Structural Polysaccharide",
      overview: {
        hi: "Cellulose mein β-D-glucose units alternate flips ke saath β(1→4) glycosidic bonds se judkar ek seedhi (straight) 3D fiber chain banate hain.",
        en: "Cellulose links β-D-glucose units via β(1→4) glycosidic bonds with alternating orientation, creating straight, rigid plant fibers."
      },
      isomerText: { hi: "Alternate glucose units 180° flip hone se inter-chain H-bonding mazboot hoti hai.", en: "Alternating 180° flips of β-glucose units enable strong parallel hydrogen bonding." },
      angleText: { hi: "β-1,4 glycosidic oxygen par ~110°–116° bond angle hota hai.", en: "Glycosidic C–O–C linkage maintains a ~110°–116° angle." }
    },

    rubber_cis: {
      id: "rubber_cis", category: "macro", aliases: ["rubber", "natural rubber", "polyisoprene", "cis polyisoprene"],
      name: "Natural Rubber (Cis-1,4-Polyisoprene)", formula: "-(CH₂–C(CH₃)=CH–CH₂)ₙ-",
      hybridization: "sp² (C=C) & sp³ (–CH₂–)", geometry: "Coiled Elastic 3D Polymer Chain",
      shapeType: "adv_macro_rubber", hasCisTrans: false,
      bondAngles: "120° (sp² C=C), 109.5° (sp³ CH₂)",
      isomerism: "Cis-Polyisoprene (Elastic) vs Trans (Gutta-Percha)", magnetic: "Diamagnetic | Elastomer",
      overview: {
        hi: "Natural rubber isoprene monomers ka cis-1,4 polymer hai. Cis double bonds ke kaaran chain seedhi pack nahi ho paati aur spring ki tarah coiled (elastic) rehti hai.",
        en: "Natural rubber is cis-1,4-polyisoprene. Cis double bonds prevent tight packing, giving a coiled 3D spring-like elastic structure."
      },
      isomerText: { hi: "Cis form elastic rubber hoti hai, jabki Trans-polyisoprene (Gutta-percha) hard aur non-elastic hoti hai.", en: "Cis form is elastic rubber, whereas the trans isomer (gutta-percha) is rigid." },
      angleText: { hi: "Double-bonded carbons par 120° aur methylene carbons par 109.5° angles hote hain.", en: "120° around sp² C=C carbons and 109.5° around sp³ methylene carbons." }
    },

    kevlar: {
      id: "kevlar", category: "macro", aliases: ["kevlar", "aramid", "bulletproof polymer"],
      name: "Kevlar (Poly-paraphenylene terephthalamide)", formula: "-(CO–C₆H₄–CO–NH–C₆H₄–NH)ₙ-",
      hybridization: "sp² (Aromatic & Amide)", geometry: "Rigid Planar Sheet-Like 3D Chain",
      shapeType: "adv_macro_kevlar", hasCisTrans: false,
      bondAngles: "120° (Planar Aromatic & Amide)",
      isomerism: "Para-Substituted Trans-Amide Rods", magnetic: "Diamagnetic | Ultra-High Strength",
      overview: {
        hi: "Kevlar ek aromatic polyamide (aramid) hai jismein para-substituted benzene rings aur trans-amide bonds milkar bulletproof ultra-strong 3D rods banate hain.",
        en: "Kevlar is an aromatic polyamide whose para-phenylene rings and trans-amide linkages form ultra-strong, rigid molecular rods."
      },
      isomerText: { hi: "Para-linkages aur trans-amide bonds chains ko rod-like aur H-bonded sheets mein pack karte hain.", en: "Para linkages and trans-amide bonds align chains into dense H-bonded sheets." },
      angleText: { hi: "Aromatic rings aur planar amide groups mein 120° bond angles hote hain.", en: "Planar aromatic rings and amide bonds maintain 120° angles." }
    },

    rna_strand: {
      id: "rna_strand", category: "macro", aliases: ["rna", "ribonucleic acid", "mrna", "single strand"],
      name: "RNA (Single-Stranded Helix)", formula: "Ribose-Phosphate Strand (A, U, G, C)",
      hybridization: "sp³ (Ribose) & sp² (Bases)", geometry: "Single-Stranded 3D Helical Chain",
      shapeType: "adv_macro_rna", hasCisTrans: false,
      bondAngles: "~33° twist per nucleotide",
      isomerism: "mRNA, tRNA & rRNA Conformations", magnetic: "Diamagnetic | 2'-OH Ribose Sugar",
      overview: {
        hi: "RNA ek single-stranded polynucleotide hai jismein Ribose sugar (2'-OH) aur Thymine ki jagah Uracil (U) base hota hai.",
        en: "RNA is a single-stranded polynucleotide containing ribose sugar and Uracil (U) in place of Thymine."
      },
      isomerText: { hi: "Single strand hone ke kaaran RNA khud par fold hokar hairpin loops (jaise tRNA) bana sakta hai.", en: "Single-stranded flexibility lets RNA fold into functional 3D loops." },
      angleText: { hi: "Ribose-phosphate backbone right-handed single helix mein ghoomta hai.", en: "The ribose-phosphate backbone twists in a right-handed single helix." }
    }
  };

  Object.assign(MOLECULE_DB, ADV_MOLS);

  // Wrap buildMoleculeStructure to render all 16 new 3D shapes
  if (typeof window.buildMoleculeStructure === "function") {
    const prevBuilder = window.buildMoleculeStructure;

    window.buildMoleculeStructure = function (mol, iso = "cis") {
      if (!mol || !mol.shapeType || !mol.shapeType.startsWith("adv_")) {
        return prevBuilder(mol, iso);
      }

      const atoms = [], bonds = [], angles = [];
      const addA = (id, el, lbl, pos, role) => atoms.push({ id, element: el, label: lbl, pos, role });
      const addB = (from, to, order = 1, dashed = false) => bonds.push({ from, to, order, dashed });
      const addAng = (a, c, b, lbl) => angles.push({ a, center: c, b, label: lbl, color: 0x38bdf8 });

      switch (mol.shapeType) {
        case "adv_xef4": {
          addA(0, "Xe", "Xe", [0, 0, 0], "Central Xenon (sp³d²)");
          const sq = [[1.5, 0, 1.5], [-1.5, 0, 1.5], [-1.5, 0, -1.5], [1.5, 0, -1.5]];
          sq.forEach((p, i) => { addA(i + 1, "F", "F", p, "Equatorial Fluorine"); addB(0, i + 1); });
          addA(5, "LP", "LP", [0, 1.8, 0], "Axial Lone Pair"); addB(0, 5, 1, true);
          addA(6, "LP", "LP", [0, -1.8, 0], "Axial Lone Pair"); addB(0, 6, 1, true);
          addAng(1, 0, 2, "90°");
          break;
        }
        case "adv_xef2": {
          addA(0, "Xe", "Xe", [0, 0, 0], "Central Xenon (sp³d)");
          addA(1, "F", "F", [0, 2.0, 0], "Axial Fluorine"); addB(0, 1);
          addA(2, "F", "F", [0, -2.0, 0], "Axial Fluorine"); addB(0, 2);
          [0, 120, 240].forEach((deg, i) => {
            const r = (deg * Math.PI) / 180;
            addA(i + 3, "LP", "LP", [1.7 * Math.cos(r), 0, 1.7 * Math.sin(r)], "Equatorial Lone Pair");
            addB(0, i + 3, 1, true);
          });
          addAng(1, 0, 2, "180°");
          break;
        }
        case "adv_brf5": {
          addA(0, "Br", "Br", [0, 0, 0], "Central Bromine (sp³d²)");
          const base = [[1.5, 0.15, 1.5], [-1.5, 0.15, 1.5], [-1.5, 0.15, -1.5], [1.5, 0.15, -1.5]];
          base.forEach((p, i) => { addA(i + 1, "F", "F", p, "Equatorial Fluorine"); addB(0, i + 1); });
          addA(5, "F", "F", [0, 2.05, 0], "Axial Fluorine"); addB(0, 5);
          addA(6, "LP", "LP", [0, -1.8, 0], "Axial Lone Pair"); addB(0, 6, 1, true);
          addAng(5, 0, 1, "84.8°");
          break;
        }
        case "adv_clf3": {
          addA(0, "Cl", "Cl", [0, 0, 0], "Central Chlorine (sp³d)");
          addA(1, "F", "F", [1.95, 0, 0], "Equatorial Fluorine"); addB(0, 1);
          addA(2, "F", "F", [0.1, 1.95, 0], "Axial Fluorine"); addB(0, 2);
          addA(3, "F", "F", [0.1, -1.95, 0], "Axial Fluorine"); addB(0, 3);
          addA(4, "LP", "LP", [-1.1, 0, 1.3], "Equatorial Lone Pair"); addB(0, 4, 1, true);
          addA(5, "LP", "LP", [-1.1, 0, -1.3], "Equatorial Lone Pair"); addB(0, 5, 1, true);
          addAng(2, 0, 1, "87.5°");
          break;
        }
        case "adv_sf4": {
          addA(0, "S", "S", [0, 0, 0], "Central Sulfur (sp³d)");
          addA(1, "F", "F", [-0.2, 2.0, 0], "Axial Fluorine"); addB(0, 1);
          addA(2, "F", "F", [-0.2, -2.0, 0], "Axial Fluorine"); addB(0, 2);
          addA(3, "F", "F", [1.2, 0, 1.4], "Equatorial Fluorine"); addB(0, 3);
          addA(4, "F", "F", [1.2, 0, -1.4], "Equatorial Fluorine"); addB(0, 4);
          addA(5, "LP", "LP", [-1.75, 0, 0], "Equatorial Lone Pair"); addB(0, 5, 1, true);
          addAng(3, 0, 4, "101.5°");
          break;
        }
        case "adv_pcl5": {
          addA(0, "P", "P", [0, 0, 0], "Central Phosphorus (sp³d)");
          addA(1, "Cl", "Cl", [0, 2.2, 0], "Axial Chlorine (Long)"); addB(0, 1);
          addA(2, "Cl", "Cl", [0, -2.2, 0], "Axial Chlorine (Long)"); addB(0, 2);
          [0, 120, 240].forEach((deg, i) => {
            const r = (deg * Math.PI) / 180;
            addA(i + 3, "Cl", "Cl", [1.9 * Math.cos(r), 0, 1.9 * Math.sin(r)], "Equatorial Chlorine");
            addB(0, i + 3);
          });
          addAng(3, 0, 4, "120°");
          break;
        }
        case "adv_if7": {
          addA(0, "I", "I", [0, 0, 0], "Central Iodine (sp³d³)");
          addA(1, "F", "F", [0, 2.1, 0], "Axial Fluorine"); addB(0, 1);
          addA(2, "F", "F", [0, -2.1, 0], "Axial Fluorine"); addB(0, 2);
          for (let i = 0; i < 5; i++) {
            const r = (i * 72 * Math.PI) / 180;
            addA(i + 3, "F", "F", [2.0 * Math.cos(r), 0, 2.0 * Math.sin(r)], "Pentagonal Equatorial F");
            addB(0, i + 3);
          }
          addAng(3, 0, 4, "72°");
          break;
        }
        case "adv_so2": {
          addA(0, "S", "S", [0, 0.3, 0], "Central Sulfur (sp²)");
          addA(1, "O", "O", [-1.65, -0.65, 0], "Bonded Oxygen"); addB(0, 1, 2);
          addA(2, "O", "O", [1.65, -0.65, 0], "Bonded Oxygen"); addB(0, 2, 2);
          addA(3, "LP", "LP", [0, 1.85, 0], "Lone Pair"); addB(0, 3, 1, true);
          addAng(1, 0, 2, "119.5°");
          break;
        }
        case "adv_nh4": {
          addA(0, "N", "N⁺", [0, 0, 0], "Central Nitrogen (sp³)");
          const tet = [[0, 1.9, 0], [1.79, -0.63, 0], [-0.9, -0.63, 1.55], [-0.9, -0.63, -1.55]];
          tet.forEach((p, i) => { addA(i + 1, "H", "H", p, "Tetrahedral Hydrogen"); addB(0, i + 1); });
          addAng(1, 0, 2, "109.5°");
          break;
        }
        case "adv_octa_cistrans": {
          addA(0, "Co", "Co³⁺", [0, 0, 0], "Central Cobalt (d²sp³)");
          const isCis = iso === "cis";
          const ligands = isCis
            ? [
                { el: "Cl", lbl: "Cl⁻", pos: [0, 2.05, 0], role: "Chlorido Ligand (90°)" },
                { el: "Cl", lbl: "Cl⁻", pos: [2.05, 0, 0], role: "Chlorido Ligand (90°)" },
                { el: "N", lbl: "NH₃", pos: [0, -2.05, 0], role: "Ammine Ligand" },
                { el: "N", lbl: "NH₃", pos: [-2.05, 0, 0], role: "Ammine Ligand" },
                { el: "N", lbl: "NH₃", pos: [0, 0, 2.05], role: "Ammine Ligand" },
                { el: "N", lbl: "NH₃", pos: [0, 0, -2.05], role: "Ammine Ligand" }
              ]
            : [
                { el: "Cl", lbl: "Cl⁻", pos: [0, 2.05, 0], role: "Chlorido Ligand (180°)" },
                { el: "Cl", lbl: "Cl⁻", pos: [0, -2.05, 0], role: "Chlorido Ligand (180°)" },
                { el: "N", lbl: "NH₃", pos: [2.05, 0, 0], role: "Ammine Ligand" },
                { el: "N", lbl: "NH₃", pos: [-2.05, 0, 0], role: "Ammine Ligand" },
                { el: "N", lbl: "NH₃", pos: [0, 0, 2.05], role: "Ammine Ligand" },
                { el: "N", lbl: "NH₃", pos: [0, 0, -2.05], role: "Ammine Ligand" }
              ];
          ligands.forEach((l, i) => { addA(i + 1, l.el, l.lbl, l.pos, l.role); addB(0, i + 1); });
          addAng(1, 0, 2, isCis ? "90°" : "180°");
          break;
        }
        case "adv_benzene": {
          for (let i = 0; i < 6; i++) {
            const r = (i * 60 * Math.PI) / 180;
            addA(i, "C", `C${i + 1}`, [1.65 * Math.cos(r), 1.65 * Math.sin(r), 0], "sp² Aromatic Carbon");
            addA(i + 6, "H", "H", [2.75 * Math.cos(r), 2.75 * Math.sin(r), 0], "Planar Hydrogen");
            addB(i, i + 6);
          }
          for (let i = 0; i < 6; i++) addB(i, (i + 1) % 6, i % 2 === 0 ? 2 : 1);
          addAng(0, 1, 2, "120°");
          break;
        }
        case "adv_macro_cellulose": {
          for (let i = 0; i < 7; i++) {
            const x = (i - 3) * 1.1;
            const y = i % 2 === 0 ? 0.25 : -0.25;
            addA(i, "BGlu", `β-G${i + 1}`, [x, y, 0], "β-D-Glucose (180° Flipped)");
            if (i > 0) addB(i - 1, i);
          }
          addAng(0, 1, 2, "112°");
          break;
        }
        case "adv_macro_rubber": {
          for (let i = 0; i < 8; i++) {
            const x = (i - 3.5) * 0.95;
            const y = Math.sin(i * 1.3) * 0.95;
            const z = Math.cos(i * 1.3) * 0.65;
            addA(i, "IsoP", `Iso${i + 1}`, [x, y, z], "Cis-Isoprene Unit");
            if (i > 0) addB(i - 1, i, i % 2 === 1 ? 2 : 1);
          }
          addAng(0, 1, 2, "120°");
          break;
        }
        case "adv_macro_kevlar": {
          for (let i = 0; i < 7; i++) {
            const x = (i - 3) * 1.15;
            addA(i, "Aram", i % 2 === 0 ? "Ring" : "CONH", [x, 0, 0], "Rigid Aramid Segment");
            if (i > 0) addB(i - 1, i);
          }
          addAng(0, 1, 2, "120°");
          break;
        }
        case "adv_macro_rna": {
          const bases = ["A", "U", "G", "C", "A", "U", "G", "C"];
          for (let i = 0; i < 8; i++) {
            const th = i * 0.68, y = (i - 3.5) * 0.62;
            const sId = i * 2, bId = i * 2 + 1;
            const x = 1.45 * Math.cos(th), z = 1.45 * Math.sin(th);
            addA(sId, "Sugar", i === 0 ? "5'" : i === 7 ? "3'" : "Rib", [x, y, z], "Ribose-Phosphate Backbone");
            addA(bId, "BaseT", bases[i], [x * 0.35, y, z * 0.35], `RNA Base (${bases[i]})`);
            addB(sId, bId);
            if (i > 0) addB(sId - 2, sId);
          }
          break;
        }
      }
      return { atoms, bonds, angles };
    };
  }

  // Update Home Page Counters Automatically
  setTimeout(() => {
    const microCount = Object.values(MOLECULE_DB).filter((m) => m.category !== "macro").length;
    const macroCount = Object.values(MOLECULE_DB).filter((m) => m.category === "macro").length;
    const microBtn = document.querySelector('.mm-tab-btn[data-scale="micro"]');
    const macroBtn = document.querySelector('.mm-tab-btn[data-scale="macro"]');
    const allPill = document.querySelector('#home-filters .filter-pill[data-filter="all"]');
    if (microBtn) microBtn.textContent = `⚛️ Micromolecules (${microCount})`;
    if (macroBtn) macroBtn.textContent = `🧬 Macromolecules (${macroCount})`;
    if (allPill) allPill.textContent = `All Micromolecules (${microCount})`;
  }, 80);
})();
