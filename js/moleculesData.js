/* =========================================================
   moleculesData.js - Clean, Duplicate-Free Molecule Database
   Supports searching by Common Name, IUPAC Name, Formula, or Shape!
   ========================================================= */

const ELEMENT_STYLES = {
  Pt: { color: 0x94a3b8, radius: 0.62, name: "Platinum (Pt)", val: 10 },
  Pd: { color: 0xcbd5e1, radius: 0.60, name: "Palladium (Pd)", val: 10 },
  Ni: { color: 0x22c55e, radius: 0.58, name: "Nickel (Ni)", val: 10 },
  Co: { color: 0x3b82f6, radius: 0.58, name: "Cobalt (Co)", val: 9 },
  Cu: { color: 0xf97316, radius: 0.58, name: "Copper (Cu)", val: 11 },
  Fe: { color: 0xd97706, radius: 0.58, name: "Iron (Fe)", val: 8 },
  Cr: { color: 0x6366f1, radius: 0.58, name: "Chromium (Cr)", val: 6 },
  Zn: { color: 0x64748b, radius: 0.58, name: "Zinc (Zn)", val: 12 },
  Be: { color: 0x14b8a6, radius: 0.48, name: "Beryllium (Be)", val: 2 },
  B:  { color: 0xf472b6, radius: 0.50, name: "Boron (B)", val: 3 },
  Al: { color: 0x9ca3af, radius: 0.54, name: "Aluminum (Al)", val: 3 },
  C:  { color: 0x475569, radius: 0.48, name: "Carbon (C)", val: 4 },
  Si: { color: 0x64748b, radius: 0.54, name: "Silicon (Si)", val: 4 },
  N:  { color: 0x2563eb, radius: 0.45, name: "Nitrogen (N)", val: 5 },
  P:  { color: 0xf97316, radius: 0.55, name: "Phosphorus (P)", val: 5 },
  As: { color: 0x8b5cf6, radius: 0.56, name: "Arsenic (As)", val: 5 },
  O:  { color: 0xef4444, radius: 0.44, name: "Oxygen (O)", val: 6 },
  S:  { color: 0xeab308, radius: 0.56, name: "Sulfur (S)", val: 6 },
  Se: { color: 0xd97706, radius: 0.57, name: "Selenium (Se)", val: 6 },
  Te: { color: 0xb45309, radius: 0.58, name: "Tellurium (Te)", val: 6 },
  F:  { color: 0x84cc16, radius: 0.40, name: "Fluorine (F)", val: 7 },
  Cl: { color: 0x10b981, radius: 0.46, name: "Chlorine (Cl)", val: 7 },
  Br: { color: 0xb91c1c, radius: 0.50, name: "Bromine (Br)", val: 7 },
  I:  { color: 0x7e22ce, radius: 0.54, name: "Iodine (I)", val: 7 },
  Xe: { color: 0x38bdf8, radius: 0.60, name: "Xenon (Xe)", val: 8 },
  Kr: { color: 0x0ea5e9, radius: 0.58, name: "Krypton (Kr)", val: 8 },
  H:  { color: 0xf8fafc, radius: 0.30, name: "Hydrogen (H)", val: 1 },
  CN: { color: 0x06b6d4, radius: 0.46, name: "Cyanide Ligand (CN⁻)" },
  NH3:{ color: 0x3b82f6, radius: 0.46, name: "Ammine Ligand (NH₃)" },
  H2O:{ color: 0xef4444, radius: 0.45, name: "Aqua Ligand (H₂O)" },
  CO: { color: 0x94a3b8, radius: 0.46, name: "Carbonyl Ligand (CO)" },
  CH3:{ color: 0x64748b, radius: 0.46, name: "Methyl Group (-CH₃)" },
  en: { color: 0xa855f7, radius: 0.48, name: "Ethylenediamine (en)" },
  LP: { color: 0xf43f5e, radius: 0.34, name: "Lone Pair (e⁻)" }
};

const MOLECULE_DB = {
  cisplatin: {
    id: "cisplatin",
    aliases: ["[pt(nh3)2cl2]", "pt(nh3)2cl2", "cisplatin", "transplatin", "diamminedichloroplatinum", "platinum"],
    name: "Cisplatin [Pt(NH₃)₂Cl₂]",
    formula: "[Pt(NH₃)₂Cl₂]",
    hybridization: "dsp²",
    geometry: "Square Planar",
    shapeType: "square_planar_ma2b2",
    centralAtom: "Pt",
    ligandsA: "NH3",
    ligandsB: "Cl",
    hasCisTrans: true,
    bondAngles: "90°, 180°",
    isomerism: "Geometrical (Cis & Trans)",
    magnetic: "Diamagnetic (0 unpaired e⁻)",
    dipoleCis: "μ ≠ 0 (Polar — Anti-cancer drug)",
    dipoleTrans: "μ = 0 (Non-polar — Inactive)",
    overview: {
      hi: "Pt²⁺ (5d⁸) mein crystal field splitting zyada hone se electrons pair ho jaate hain aur dsp² Square Planar complex banta hai.",
      en: "Pt²⁺ (5d⁸) undergoes electron pairing to form a diamagnetic dsp² square planar complex."
    },
    isomerText: {
      hi: "Cis form mein identical ligands 90° adjacent (μ ≠ 0) aur Trans form mein 180° opposite (μ = 0) hote hain.",
      en: "Cis places identical ligands at 90° (polar, μ ≠ 0); Trans places them at 180° (non-polar, μ = 0)."
    },
    angleText: {
      hi: "Adjacent L–Pt–L angle = 90°, opposite angle = 180°.",
      en: "Adjacent L–Pt–L angles are 90° and opposite angles are 180°."
    }
  },

  nicn4: {
    id: "nicn4",
    aliases: ["[ni(cn)4]2-", "ni(cn)4", "tetracyanonickelate", "nickel cyanide"],
    name: "Tetracyanonickelate(II) Ion",
    formula: "[Ni(CN)₄]²⁻",
    hybridization: "dsp²",
    geometry: "Square Planar",
    shapeType: "square_planar_ma4",
    centralAtom: "Ni",
    ligandsA: "CN",
    hasCisTrans: false,
    bondAngles: "90°, 180°",
    isomerism: "None (MA₄ type)",
    magnetic: "Diamagnetic | μ = 0",
    overview: {
      hi: "Strong-field CN⁻ ligand Ni²⁺ (3d⁸) ke unpaired electrons ko pair karke 3d_{x²-y²} orbital khali karta hai (dsp²).",
      en: "Strong-field CN⁻ pairs the 3d⁸ electrons of Ni²⁺, vacating the 3d_{x²-y²} orbital for dsp² hybridization."
    },
    isomerText: {
      hi: "Saare 4 ligands identical hone ke kaaran geometrical isomerism nahi hoti.",
      en: "All four ligands are identical, so no cis-trans isomerism occurs."
    },
    angleText: {
      hi: "Adjacent C–Ni–C angle = 90°, opposite = 180°.",
      en: "Adjacent C–Ni–C angles are 90° and opposite angles are 180°."
    }
  },

  cunh34: {
    id: "cunh34",
    aliases: ["[cu(nh3)4]2+", "cu(nh3)4", "tetraamminecopper", "copper ammine"],
    name: "Tetraamminecopper(II) Ion",
    formula: "[Cu(NH₃)₄]²⁺",
    hybridization: "dsp²",
    geometry: "Square Planar",
    shapeType: "square_planar_ma4",
    centralAtom: "Cu",
    ligandsA: "NH3",
    hasCisTrans: false,
    bondAngles: "90°, 180°",
    isomerism: "None (MA₄ type)",
    magnetic: "Paramagnetic (1 unpaired e⁻)",
    overview: {
      hi: "Cu²⁺ (3d⁹) mein 1 electron 4p_z orbital mein promote hokar 3d_{x²-y²} khali karta hai, jisse dsp² square planar paramagnetic complex banta hai.",
      en: "One electron in Cu²⁺ (3d⁹) is promoted to 4p_z to vacate 3d_{x²-y²}, forming a paramagnetic dsp² square planar complex."
    },
    isomerText: {
      hi: "MA₄ type hone ke kaaran geometrical isomerism nahi hoti.",
      en: "Homoleptic MA₄ complexes do not show cis-trans isomerism."
    },
    angleText: {
      hi: "N–Cu–N adjacent angle = 90°, opposite = 180°.",
      en: "Adjacent N–Cu–N angles are 90° and opposite angles are 180°."
    }
  },

  ch4: {
    id: "ch4",
    aliases: ["ch4", "methane", "marsh gas", "natural gas", "tetrahedral"],
    name: "Methane",
    formula: "CH₄",
    hybridization: "sp³",
    geometry: "Tetrahedral",
    shapeType: "tetrahedral",
    centralAtom: "C",
    ligandsA: "H",
    hasCisTrans: false,
    bondAngles: "109.5°",
    isomerism: "None (All 4 corners adjacent)",
    magnetic: "Diamagnetic | μ = 0",
    overview: {
      hi: "Carbon par 4 bond pairs aur 0 lone pairs hain (sp³). Charon C–H bonds 3D space mein 109.5° par Tetrahedral geometry banate hain.",
      en: "Carbon has 4 bond pairs and 0 lone pairs (sp³), forming a regular tetrahedron with 109.5° bond angles."
    },
    isomerText: {
      hi: "Tetrahedral complexes/compounds mein sabhi 4 positions ek-doosre se 109.5° par hoti hain, isliye cis-trans isomerism kabhi nahi hoti.",
      en: "Because all four positions in a tetrahedron are equidistant (109.5°), cis-trans isomerism never occurs."
    },
    angleText: {
      hi: "Sabhi H–C–H bond angles = 109.5° (109°28').",
      en: "All H–C–H bond angles are 109.5°."
    }
  },

  nh3: {
    id: "nh3",
    aliases: ["nh3", "ammonia", "azane", "pyramidal"],
    name: "Ammonia",
    formula: "NH₃",
    hybridization: "sp³",
    geometry: "Trigonal Pyramidal (1 Lone Pair)",
    shapeType: "pyramidal",
    centralAtom: "N",
    ligandsA: "H",
    hasCisTrans: false,
    bondAngles: "107°",
    isomerism: "None",
    magnetic: "Diamagnetic | μ = 1.47 D",
    overview: {
      hi: "Nitrogen par 3 bond pairs aur 1 lone pair hai (sp³). Lone pair repulsion se H–N–H angle 109.5° se ghatkar 107° ho jaata hai.",
      en: "Nitrogen has 3 bond pairs and 1 lone pair (sp³). Lone pair repulsion compresses the H–N–H bond angle to 107°."
    },
    isomerText: {
      hi: "Pyramidal molecules mein cis-trans geometrical isomerism nahi hoti.",
      en: "Pyramidal molecules do not show cis-trans isomerism."
    },
    angleText: {
      hi: "H–N–H bond angle = 107°.",
      en: "The H–N–H bond angle is 107°."
    }
  },

  h2o: {
    id: "h2o",
    aliases: ["h2o", "water", "pani", "jal", "aqua", "oxidane"],
    name: "Water",
    formula: "H₂O",
    hybridization: "sp³",
    geometry: "Bent / V-Shape (2 Lone Pairs)",
    shapeType: "bent",
    centralAtom: "O",
    ligandsA: "H",
    hasCisTrans: false,
    bondAngles: "104.5°",
    isomerism: "None",
    magnetic: "Diamagnetic | μ = 1.85 D",
    overview: {
      hi: "Oxygen par 2 bond pairs aur 2 lone pairs hain (sp³). Do lone pairs ke repulsion se H–O–H bond angle 104.5° ho jaata hai.",
      en: "Oxygen has 2 bond pairs and 2 lone pairs (sp³). Two lone pairs compress the H–O–H bond angle to 104.5°."
    },
    isomerText: {
      hi: "Bent triatomic molecule mein geometrical isomerism nahi hoti.",
      en: "Bent triatomic molecules have no geometrical isomers."
    },
    angleText: {
      hi: "H–O–H bond angle = 104.5°.",
      en: "The H–O–H bond angle is 104.5°."
    }
  },

  bf3: {
    id: "bf3",
    aliases: ["bf3", "boron trifluoride", "trigonal planar"],
    name: "Boron Trifluoride",
    formula: "BF₃",
    hybridization: "sp²",
    geometry: "Trigonal Planar",
    shapeType: "trigonal_planar",
    centralAtom: "B",
    ligandsA: "F",
    hasCisTrans: false,
    bondAngles: "120°",
    isomerism: "None",
    magnetic: "Diamagnetic | μ = 0",
    overview: {
      hi: "Boron par 3 bond pairs aur 0 lone pairs hain (sp²). Teenon B–F bonds ek hi plane mein 120° par rehte hain.",
      en: "Boron has 3 bond pairs and 0 lone pairs (sp²), forming a flat trigonal planar molecule with 120° bond angles."
    },
    isomerText: {
      hi: "Symmetrical planar structure hone ke kaaran koi geometrical isomerism nahi hoti.",
      en: "No cis-trans isomerism occurs in symmetrical trigonal planar molecules."
    },
    angleText: {
      hi: "Sabhi F–B–F angles = 120°.",
      en: "All F–B–F bond angles are 120°."
    }
  },

  co2: {
    id: "co2",
    aliases: ["co2", "carbon dioxide", "dry ice"],
    name: "Carbon Dioxide",
    formula: "CO₂",
    hybridization: "sp",
    geometry: "Linear (Double Bonds)",
    shapeType: "linear_double",
    centralAtom: "C",
    ligandsA: "O",
    hasCisTrans: false,
    bondAngles: "180°",
    isomerism: "None",
    magnetic: "Diamagnetic | μ = 0",
    overview: {
      hi: "CO₂ mein Carbon 2 sigma aur 2 pi bonds banata hai. sp hybridization ke kaaran dono C=O bonds 180° opposite hote hain aur dipole cancel hokar μ = 0 ho jaata hai.",
      en: "Carbon forms two sigma and two pi bonds (sp hybridized). The two C=O dipoles point 180° apart and cancel out (μ = 0)."
    },
    isomerText: {
      hi: "Symmetrical linear structure hone ke kaaran koi isomerism nahi hoti.",
      en: "Symmetrical linear geometry prevents geometrical isomerism."
    },
    angleText: {
      hi: "O=C=O bond angle = 180°.",
      en: "The O=C=O bond angle is 180°."
    }
  },

  becl2: {
    id: "becl2",
    aliases: ["becl2", "beryllium chloride", "linear"],
    name: "Beryllium Chloride",
    formula: "BeCl₂",
    hybridization: "sp",
    geometry: "Linear",
    shapeType: "linear",
    centralAtom: "Be",
    ligandsA: "Cl",
    hasCisTrans: false,
    bondAngles: "180°",
    isomerism: "None",
    magnetic: "Diamagnetic | μ = 0",
    overview: {
      hi: "BeCl₂ (gaseous monomer) mein Beryllium ke paas 2 bond pairs aur 0 lone pairs hain (sp hybridization), jisse 180° ka Linear structure banta hai.",
      en: "In gaseous BeCl₂, Beryllium has 2 bond pairs and 0 lone pairs (sp hybridized), forming a 180° linear geometry."
    },
    isomerText: {
      hi: "Linear molecules mein geometrical ya optical isomerism nahi hoti.",
      en: "Linear molecules do not exhibit geometrical or optical isomerism."
    },
    angleText: {
      hi: "Cl–Be–Cl bond angle = 180°.",
      en: "The Cl–Be–Cl bond angle is 180°."
    }
  },

  so2: {
    id: "so2",
    aliases: ["so2", "sulfur dioxide", "sulphur dioxide"],
    name: "Sulfur Dioxide",
    formula: "SO₂",
    hybridization: "sp²",
    geometry: "Bent / V-Shape (1 Lone Pair)",
    shapeType: "bent_sp2",
    centralAtom: "S",
    ligandsA: "O",
    hasCisTrans: false,
    bondAngles: "119.5°",
    isomerism: "None",
    magnetic: "Diamagnetic | μ = 1.63 D",
    overview: {
      hi: "SO₂ mein Sulfur par 2 sigma bond pairs aur 1 lone pair hai (sp²). Lone pair repulsion se O=S=O angle 120° se thoda ghatkar 119.5° ho jaata hai.",
      en: "Sulfur has 2 sigma bond pairs and 1 lone pair (sp²), giving a bent V-shape with a 119.5° bond angle."
    },
    isomerText: {
      hi: "Triatomic bent molecule mein geometrical isomerism nahi hoti.",
      en: "Triatomic bent molecules do not exhibit cis-trans isomerism."
    },
    angleText: {
      hi: "O=S=O bond angle ≈ 119.5°.",
      en: "The O=S=O bond angle is approximately 119.5°."
    }
  },

  nicl4: {
    id: "nicl4",
    aliases: ["[nicl4]2-", "nicl4", "tetrachloronickelate"],
    name: "Tetrachloronickelate(II) Ion",
    formula: "[NiCl₄]²⁻",
    hybridization: "sp³",
    geometry: "Tetrahedral (High Spin)",
    shapeType: "tetrahedral",
    centralAtom: "Ni",
    ligandsA: "Cl",
    hasCisTrans: false,
    bondAngles: "109.5°",
    isomerism: "No Geometrical Isomerism",
    magnetic: "Paramagnetic (2 unpaired e⁻)",
    overview: {
      hi: "Ni²⁺ (3d⁸) ke saath Cl⁻ ek weak-field ligand hai jo electrons ko pair nahi kar paata. Isliye outer 4s aur 4p orbitals milkar sp³ Tetrahedral complex banate hain.",
      en: "Weak-field Cl⁻ cannot pair the 3d⁸ electrons of Ni²⁺, so outer 4s and 4p orbitals hybridize to form a paramagnetic sp³ tetrahedral complex."
    },
    isomerText: {
      hi: "Tetrahedral complexes mein cis-trans isomerism nahi hoti.",
      en: "Tetrahedral complexes do not exhibit cis-trans isomerism."
    },
    angleText: {
      hi: "Cl–Ni–Cl bond angle = 109.5°.",
      en: "The Cl–Ni–Cl bond angle is 109.5°."
    }
  },

  xef2: {
    id: "xef2",
    aliases: ["xef2", "xenon difluoride"],
    name: "Xenon Difluoride",
    formula: "XeF₂",
    hybridization: "sp³d",
    geometry: "Linear (3 Equatorial Lone Pairs)",
    shapeType: "linear_3lp",
    centralAtom: "Xe",
    ligandsA: "F",
    hasCisTrans: false,
    bondAngles: "180°",
    isomerism: "None",
    magnetic: "Diamagnetic | μ = 0",
    overview: {
      hi: "XeF₂ mein 2 bond pairs aur 3 lone pairs (total 5 = sp³d) hain. Teenon lone pairs equatorial plane (120°) par rehte hain aur dono F atoms axial positions (180°) par Linear shape banate hain.",
      en: "XeF₂ has 2 bond pairs and 3 lone pairs (sp³d). All three lone pairs occupy equatorial positions (120°), leaving the two F atoms at 180° in a linear shape."
    },
    isomerText: {
      hi: "Linear shape hone ke kaaran koi geometrical isomerism nahi hoti.",
      en: "Linear molecular geometry shows no cis-trans isomerism."
    },
    angleText: {
      hi: "F–Xe–F axial bond angle = 180°.",
      en: "The F–Xe–F bond angle is 180°."
    }
  },

  xef4: {
    id: "xef4",
    aliases: ["xef4", "xenon tetrafluoride"],
    name: "Xenon Tetrafluoride",
    formula: "XeF₄",
    hybridization: "sp³d²",
    geometry: "Square Planar (2 Lone Pairs)",
    shapeType: "square_planar_lp",
    centralAtom: "Xe",
    ligandsA: "F",
    hasCisTrans: false,
    bondAngles: "90°, 180°",
    isomerism: "None",
    magnetic: "Diamagnetic | μ = 0",
    overview: {
      hi: "XeF₄ mein 4 bond pairs aur 2 axial lone pairs (180° opposite) hote hain (sp³d²), jisse molecular shape Square Planar banta hai.",
      en: "XeF₄ has 4 bond pairs and 2 opposite axial lone pairs (sp³d²), resulting in a square planar shape."
    },
    isomerText: {
      hi: "Saare 4 F atoms identical hone ke kaaran geometrical isomerism nahi hoti.",
      en: "All four fluorine atoms are equivalent."
    },
    angleText: {
      hi: "F–Xe–F adjacent angle = 90°, diagonal = 180°.",
      en: "Adjacent F–Xe–F angles are 90° and diagonal angles are 180°."
    }
  },

  pcl5: {
    id: "pcl5",
    aliases: ["pcl5", "phosphorus pentachloride"],
    name: "Phosphorus Pentachloride",
    formula: "PCl₅",
    hybridization: "sp³d",
    geometry: "Trigonal Bipyramidal (TBP)",
    shapeType: "tbp",
    centralAtom: "P",
    ligandsA: "Cl",
    hasCisTrans: false,
    bondAngles: "120° (eq), 90° (ax), 180°",
    isomerism: "None",
    magnetic: "Diamagnetic | μ = 0",
    overview: {
      hi: "PCl₅ mein 3 equatorial Cl (120°) aur 2 axial Cl (90°) hote hain. Axial bonds repulsion ki wajah se thode lambe aur kamzor hote hain.",
      en: "PCl₅ has three equatorial Cl atoms at 120° and two slightly longer axial Cl bonds at 90°."
    },
    isomerText: {
      hi: "MA₅ formula mein geometrical isomerism nahi hoti.",
      en: "No cis-trans isomerism occurs in MA₅ molecules."
    },
    angleText: {
      hi: "Equatorial = 120°, Axial–Equatorial = 90°, Axial–Axial = 180°.",
      en: "Equatorial = 120°, Axial–Equatorial = 90°, Axial–Axial = 180°."
    }
  },

  sf4: {
    id: "sf4",
    aliases: ["sf4", "sulfur tetrafluoride", "seesaw", "see-saw"],
    name: "Sulfur Tetrafluoride",
    formula: "SF₄",
    hybridization: "sp³d",
    geometry: "See-Saw (1 Equatorial Lone Pair)",
    shapeType: "seesaw",
    centralAtom: "S",
    ligandsA: "F",
    hasCisTrans: false,
    bondAngles: "<120° (~102°), <90° (~87°)",
    isomerism: "None",
    magnetic: "Diamagnetic | μ = 0.63 D",
    overview: {
      hi: "SF₄ mein 4 bond pairs aur 1 lone pair hai (sp³d). Lone pair equatorial position par baith kar See-Saw geometry banata hai.",
      en: "SF₄ has 4 bond pairs and 1 equatorial lone pair (sp³d), producing a See-Saw molecular geometry."
    },
    isomerText: {
      hi: "SF₄ mein geometrical isomerism nahi hoti.",
      en: "SF₄ does not exhibit geometrical isomerism."
    },
    angleText: {
      hi: "Equatorial F–S–F ≈ 101.6°, Axial–Axial F–S–F ≈ 173°.",
      en: "Equatorial F–S–F ≈ 101.6° and Axial–Axial F–S–F ≈ 173°."
    }
  },

  clf3: {
    id: "clf3",
    aliases: ["clf3", "chlorine trifluoride", "t-shape", "tshape"],
    name: "Chlorine Trifluoride",
    formula: "ClF₃",
    hybridization: "sp³d",
    geometry: "Bent T-Shape (2 Equatorial Lone Pairs)",
    shapeType: "t_shape",
    centralAtom: "Cl",
    ligandsA: "F",
    hasCisTrans: false,
    bondAngles: "87.5° (<90°)",
    isomerism: "None",
    magnetic: "Diamagnetic | μ = 0.60 D",
    overview: {
      hi: "ClF₃ mein 3 bond pairs aur 2 equatorial lone pairs hain (sp³d). Lone pair repulsion ke kaaran axial F bonds thode jhuk kar Bent T-Shape banate hain.",
      en: "ClF₃ has 3 bond pairs and 2 equatorial lone pairs (sp³d), forming a Bent T-shaped molecule."
    },
    isomerText: {
      hi: "ClF₃ mein cis-trans isomerism nahi hoti.",
      en: "ClF₃ does not show cis-trans isomerism."
    },
    angleText: {
      hi: "Axial–Equatorial F–Cl–F angle ≈ 87.5°.",
      en: "Axial–Equatorial F–Cl–F bond angle is 87.5°."
    }
  },

  sf6: {
    id: "sf6",
    aliases: ["sf6", "sulfur hexafluoride", "sulphur hexafluoride"],
    name: "Sulfur Hexafluoride",
    formula: "SF₆",
    hybridization: "sp³d²",
    geometry: "Octahedral",
    shapeType: "octahedral_ma6",
    centralAtom: "S",
    ligandsA: "F",
    hasCisTrans: false,
    bondAngles: "90°, 180°",
    isomerism: "None (Symmetrical)",
    magnetic: "Diamagnetic | μ = 0",
    overview: {
      hi: "Sulfur par 6 bond pairs aur 0 lone pairs hain (sp³d²), jisse symmetrical Octahedral geometry banti hai.",
      en: "Sulfur has 6 bond pairs and 0 lone pairs (sp³d²), forming a symmetrical octahedral molecule."
    },
    isomerText: {
      hi: "Sabhi 6 positions identical hone ke kaaran geometrical isomerism nahi hoti.",
      en: "All six positions are equivalent, so no geometrical isomerism occurs."
    },
    angleText: {
      hi: "Adjacent F–S–F = 90°, opposite = 180°.",
      en: "Adjacent F–S–F = 90° and opposite = 180°."
    }
  },

  brf5: {
    id: "brf5",
    aliases: ["brf5", "bromine pentafluoride", "square pyramidal"],
    name: "Bromine Pentafluoride",
    formula: "BrF₅",
    hybridization: "sp³d²",
    geometry: "Square Pyramidal (1 Lone Pair)",
    shapeType: "square_pyramidal",
    centralAtom: "Br",
    ligandsA: "F",
    hasCisTrans: false,
    bondAngles: "84.8° (<90°)",
    isomerism: "None",
    magnetic: "Diamagnetic | μ ≠ 0",
    overview: {
      hi: "BrF₅ mein 5 bond pairs aur 1 lone pair hai (sp³d²). Square Pyramidal geometry mein lone pair ke repulsion se 4 equatorial F atoms thode upar ki taraf jhuk jaate hain.",
      en: "BrF₅ has 5 bond pairs and 1 lone pair (sp³d²), yielding a Square Pyramidal geometry with bond angles slightly below 90°."
    },
    isomerText: {
      hi: "BrF₅ mein cis-trans isomerism nahi hoti.",
      en: "BrF₅ has no cis-trans isomers."
    },
    angleText: {
      hi: "Axial–Equatorial F–Br–F angle ≈ 84.8°.",
      en: "The axial–equatorial F–Br–F bond angle is 84.8°."
    }
  },

  coen2cl2: {
    id: "coen2cl2",
    aliases: ["[co(en)2cl2]+", "co(en)2cl2", "dichlorobisethylenediaminecobalt", "cobalt complex"],
    name: "Dichlorobis(ethylenediamine)cobalt(III)",
    formula: "[Co(en)₂Cl₂]⁺",
    hybridization: "d²sp³",
    geometry: "Octahedral",
    shapeType: "octahedral_ma2b2",
    centralAtom: "Co",
    ligandsA: "en",
    ligandsB: "Cl",
    hasCisTrans: true,
    bondAngles: "90°, 180°",
    isomerism: "Geometrical + Optical (Cis is chiral)",
    magnetic: "Diamagnetic (Inner orbital)",
    dipoleCis: "μ ≠ 0 (Optically Active)",
    dipoleTrans: "μ = 0 (Optically Inactive)",
    overview: {
      hi: "Co³⁺ (3d⁶) strong-field ethylenediamine (en) ke saath d²sp³ inner-orbital octahedral complex banata hai.",
      en: "Co³⁺ (3d⁶) forms a low-spin d²sp³ inner-orbital octahedral complex with strong-field bidentate ligands."
    },
    isomerText: {
      hi: "Cis form mein dono Cl⁻ 90° adjacent (optically active) aur Trans form mein 180° opposite (optically inactive) hote hain.",
      en: "Cis places Cl⁻ at 90° (optically active); Trans places Cl⁻ at 180° (optically inactive)."
    },
    angleText: {
      hi: "Adjacent angles = 90°, trans angles = 180°.",
      en: "Adjacent angles are 90° and trans angles are 180°."
    }
  },

  if7: {
    id: "if7",
    aliases: ["if7", "iodine heptafluoride", "pentagonal bipyramidal"],
    name: "Iodine Heptafluoride",
    formula: "IF₇",
    hybridization: "sp³d³",
    geometry: "Pentagonal Bipyramidal (PBP)",
    shapeType: "pbp",
    centralAtom: "I",
    ligandsA: "F",
    hasCisTrans: false,
    bondAngles: "72° (eq), 90° (ax), 180°",
    isomerism: "None",
    magnetic: "Diamagnetic | μ = 0",
    overview: {
      hi: "IF₇ mein 7 bond pairs aur 0 lone pairs hain (sp³d³). 5 F atoms equatorial pentagon ring mein 72° par aur 2 F atoms axial positions par 90° par hote hain.",
      en: "IF₇ has 7 bond pairs and 0 lone pairs (sp³d³), forming a Pentagonal Bipyramidal structure with 72° equatorial and 90° axial angles."
    },
    isomerText: {
      hi: "Symmetrical PBP structure hone ke kaaran geometrical isomerism nahi hoti.",
      en: "Symmetrical PBP structure exhibits no cis-trans isomerism."
    },
    angleText: {
      hi: "Equatorial F–I–F = 72°, Axial–Equatorial = 90°, Axial–Axial = 180°.",
      en: "Equatorial F–I–F = 72°, Axial–Equatorial = 90°, Axial–Axial = 180°."
    }
  },

  butene2: {
    id: "butene2",
    aliases: ["2-butene", "but-2-ene", "butene", "alkene", "c4h8"],
    name: "But-2-ene (Alkene)",
    formula: "CH₃–CH=CH–CH₃",
    hybridization: "sp² (C=C)",
    geometry: "Trigonal Planar around C=C",
    shapeType: "alkene_cis_trans",
    centralAtom: "C",
    ligandsA: "CH3",
    ligandsB: "H",
    hasCisTrans: true,
    bondAngles: "~120° (sp² carbons)",
    isomerism: "Geometrical (Cis & Trans)",
    magnetic: "Diamagnetic",
    dipoleCis: "μ = 0.33 D (Polar)",
    dipoleTrans: "μ = 0 D (Non-polar)",
    overview: {
      hi: "C=C double bond ke around restricted rotation ke kaaran But-2-ene cis aur trans geometrical isomers banata hai.",
      en: "Restricted rotation around the C=C double bond produces distinct cis and trans geometrical isomers."
    },
    isomerText: {
      hi: "Cis-2-butene mein dono –CH₃ same side (polar, μ ≠ 0) aur Trans-2-butene mein opposite side (non-polar, μ = 0) hote hain.",
      en: "Cis-2-butene places both methyl groups on the same side (polar); Trans places them on opposite sides (non-polar)."
    },
    angleText: {
      hi: "sp² carbons ke around bond angles lagbhag 120° hote hain.",
      en: "Bond angles around the sp² carbons are approximately 120°."
    }
  }
};
