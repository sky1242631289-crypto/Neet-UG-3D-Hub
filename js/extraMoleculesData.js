/* =========================================================
   extraMoleculesData.js - Additional Molecules Plugin File
   Automatically merges into MOLECULE_DB without touching old files!
   ========================================================= */

(function () {
  if (typeof MOLECULE_DB === "undefined") return;

  // Add any missing element colors safely
  if (typeof ELEMENT_STYLES !== "undefined") {
    Object.assign(ELEMENT_STYLES, {
      NO2: { color: 0xef4444, radius: 0.45, name: "Nitro Group (-NO₂)" },
      OH:  { color: 0xec4899, radius: 0.44, name: "Hydroxyl Group (-OH)" }
    });
  }

  const EXTRA_MOLECULES = {
    c2h2: {
      id: "c2h2",
      aliases: ["c2h2", "ethyne", "acetylene", "triple bond"],
      name: "Ethyne (Acetylene)",
      formula: "HC≡CH",
      hybridization: "sp",
      geometry: "Linear",
      shapeType: "linear",
      centralAtom: "C",
      ligandsA: "H",
      hasCisTrans: false,
      bondAngles: "180°",
      isomerism: "None",
      magnetic: "Diamagnetic | μ = 0",
      overview: {
        hi: "Ethyne (HC≡CH) mein dono carbons sp hybridized hain (2 sigma + 2 pi bonds). Yeh ek planar aur linear molecule hai jisme C–H bonds 180° par hote hain.",
        en: "Both carbons in ethyne (HC≡CH) are sp hybridized (2 sigma + 2 pi bonds), giving a strictly linear molecule with 180° bond angles."
      },
      isomerText: {
        hi: "Linear structure hone ke kaaran ethyne mein cis-trans isomerism nahi hoti.",
        en: "Linear geometry prevents cis-trans geometrical isomerism."
      },
      angleText: {
        hi: "H–C≡C bond angle = 180°.",
        en: "The H–C≡C bond angle is 180°."
      }
    },

    c2h4: {
      id: "c2h4",
      aliases: ["c2h4", "ethene", "ethylene"],
      name: "Ethene (Ethylene)",
      formula: "CH₂=CH₂",
      hybridization: "sp²",
      geometry: "Trigonal Planar (All 6 atoms in 1 plane)",
      shapeType: "alkene_cis_trans",
      centralAtom: "C",
      ligandsA: "H",
      ligandsB: "H",
      hasCisTrans: false,
      bondAngles: "120° (H–C–H ≈ 117.6°)",
      isomerism: "None (Identical groups on C=C)",
      magnetic: "Diamagnetic | μ = 0",
      overview: {
        hi: "Ethene mein dono carbons sp² hybridized hain aur sabhi 6 atoms ek hi plane mein rehte hain.",
        en: "Both carbons in ethene are sp² hybridized, placing all six atoms in a single flat plane."
      },
      isomerText: {
        hi: "Dono C=C carbons par identical H atoms hone ke kaaran cis-trans isomerism nahi hoti.",
        en: "Because each double-bonded carbon carries two identical H atoms, no cis-trans isomerism occurs."
      },
      angleText: {
        hi: "sp² hybridization ke kaaran bond angles lagbhag 120° hote hain.",
        en: "Bond angles around each sp² carbon are approximately 120°."
      }
    },

    dichloroethene: {
      id: "dichloroethene",
      aliases: ["1,2-dichloroethene", "c2h2cl2", "chcl=chcl", "dichloroethene"],
      name: "1,2-Dichloroethene",
      formula: "CHCl=CHCl",
      hybridization: "sp² (C=C)",
      geometry: "Planar around C=C",
      shapeType: "alkene_cis_trans",
      centralAtom: "C",
      ligandsA: "Cl",
      ligandsB: "H",
      hasCisTrans: true,
      bondAngles: "~120°",
      isomerism: "Geometrical (Cis & Trans)",
      magnetic: "Diamagnetic",
      dipoleCis: "μ = 1.90 D (Polar)",
      dipoleTrans: "μ = 0 D (Non-polar)",
      overview: {
        hi: "1,2-Dichloroethene mein C=C double bond ke around restricted rotation hone se Cis aur Trans geometrical isomers bante hain.",
        en: "Restricted rotation around the C=C double bond in 1,2-dichloroethene gives distinct cis and trans isomers."
      },
      isomerText: {
        hi: "Cis form mein dono Cl atoms same side (polar, μ = 1.90 D) aur Trans form mein opposite side (non-polar, μ = 0) hote hain.",
        en: "Cis places both Cl atoms on the same side (polar, μ = 1.90 D); Trans places them opposite (non-polar, μ = 0)."
      },
      angleText: {
        hi: "sp² carbons ke around bond angles ~120° hote hain.",
        en: "Bond angles around the sp² carbons are ~120°."
      }
    },

    so3: {
      id: "so3",
      aliases: ["so3", "sulfur trioxide", "sulphur trioxide"],
      name: "Sulfur Trioxide",
      formula: "SO₃",
      hybridization: "sp²",
      geometry: "Trigonal Planar",
      shapeType: "trigonal_planar",
      centralAtom: "S",
      ligandsA: "O",
      hasCisTrans: false,
      bondAngles: "120°",
      isomerism: "None (Resonance hybrid)",
      magnetic: "Diamagnetic | μ = 0",
      overview: {
        hi: "SO₃ mein Sulfur par 3 sigma bonds aur 0 lone pairs hain (sp²), jisse symmetrical Trigonal Planar structure aur μ = 0 hota hai.",
        en: "Sulfur in SO₃ has 3 sigma bonds and 0 lone pairs (sp²), forming a symmetrical trigonal planar molecule with μ = 0."
      },
      isomerText: {
        hi: "Symmetrical planar structure hone ke kaaran geometrical isomerism nahi hoti.",
        en: "Symmetrical planar geometry shows no cis-trans isomerism."
      },
      angleText: {
        hi: "Sabhi O=S=O bond angles 120° hote hain.",
        en: "All O=S=O bond angles are 120°."
      }
    },

    co3: {
      id: "co3",
      aliases: ["co32-", "co3", "carbonate", "carbonate ion"],
      name: "Carbonate Ion",
      formula: "CO₃²⁻",
      hybridization: "sp²",
      geometry: "Trigonal Planar",
      shapeType: "trigonal_planar",
      centralAtom: "C",
      ligandsA: "O",
      hasCisTrans: false,
      bondAngles: "120°",
      isomerism: "None (3 Equivalent Resonance Structures)",
      magnetic: "Diamagnetic | μ = 0",
      overview: {
        hi: "CO₃²⁻ mein Carbon sp² hybridized hai aur 3 equivalent resonance structures hone ke kaaran sabhi C–O bond lengths barabar (1.28 Å) hoti hain.",
        en: "Carbon in CO₃²⁻ is sp² hybridized, with three equivalent resonance structures giving equal C–O bond lengths."
      },
      isomerText: {
        hi: "Planar symmetrical ion hone ke kaaran geometrical isomerism nahi hoti.",
        en: "Symmetrical planar geometry prevents cis-trans isomerism."
      },
      angleText: {
        hi: "O–C–O bond angles = 120°.",
        en: "All O–C–O bond angles are 120°."
      }
    },

    ozone: {
      id: "ozone",
      aliases: ["o3", "ozone"],
      name: "Ozone",
      formula: "O₃",
      hybridization: "sp²",
      geometry: "Bent / V-Shape (1 Lone Pair)",
      shapeType: "bent_sp2",
      centralAtom: "O",
      ligandsA: "O",
      hasCisTrans: false,
      bondAngles: "116.8°",
      isomerism: "None (Resonance hybrid)",
      magnetic: "Diamagnetic | μ = 0.53 D",
      overview: {
        hi: "Ozone (O₃) mein central Oxygen par 2 sigma bonds aur 1 lone pair hai (sp²), jisse Bent V-shape structure banta hai.",
        en: "Central oxygen in ozone (O₃) has 2 sigma bonds and 1 lone pair (sp²), resulting in a bent V-shaped molecule."
      },
      isomerText: {
        hi: "Bent triatomic molecule mein cis-trans isomerism nahi hoti.",
        en: "Bent triatomic molecules do not show cis-trans isomerism."
      },
      angleText: {
        hi: "O–O–O bond angle = 116.8°.",
        en: "The O–O–O bond angle is 116.8°."
      }
    },

    nh4: {
      id: "nh4",
      aliases: ["nh4+", "nh4", "ammonium", "ammonium ion"],
      name: "Ammonium Ion",
      formula: "NH₄⁺",
      hybridization: "sp³",
      geometry: "Tetrahedral",
      shapeType: "tetrahedral",
      centralAtom: "N",
      ligandsA: "H",
      hasCisTrans: false,
      bondAngles: "109.5°",
      isomerism: "None",
      magnetic: "Diamagnetic | μ = 0",
      overview: {
        hi: "NH₃ jab H⁺ ko lone pair donate karta hai to NH₄⁺ ion banta hai, jisme 4 bond pairs aur 0 lone pairs (sp³ Tetrahedral) hote hain.",
        en: "Protonation of NH₃ yields NH₄⁺ with 4 bond pairs and 0 lone pairs, forming a regular sp³ tetrahedron."
      },
      isomerText: {
        hi: "Tetrahedral geometry mein geometrical isomerism nahi hoti.",
        en: "Tetrahedral geometry does not exhibit cis-trans isomerism."
      },
      angleText: {
        hi: "H–N–H bond angle = 109.5° (NH₃ ke 107° se zyada).",
        en: "The H–N–H bond angle is 109.5° (larger than 107° in NH₃)."
      }
    },

    h3o: {
      id: "h3o",
      aliases: ["h3o+", "h3o", "hydronium", "hydronium ion"],
      name: "Hydronium Ion",
      formula: "H₃O⁺",
      hybridization: "sp³",
      geometry: "Trigonal Pyramidal (1 Lone Pair)",
      shapeType: "pyramidal",
      centralAtom: "O",
      ligandsA: "H",
      hasCisTrans: false,
      bondAngles: "~107° - 113°",
      isomerism: "None",
      magnetic: "Diamagnetic | μ ≠ 0",
      overview: {
        hi: "H₃O⁺ mein Oxygen par 3 bond pairs aur 1 lone pair hai (sp³), isliye iska shape NH₃ ki tarah Trigonal Pyramidal hota hai.",
        en: "Oxygen in H₃O⁺ has 3 bond pairs and 1 lone pair (sp³), giving a trigonal pyramidal shape isoelectronic with NH₃."
      },
      isomerText: {
        hi: "Pyramidal geometry mein cis-trans isomerism nahi hoti.",
        en: "Pyramidal geometry shows no cis-trans isomerism."
      },
      angleText: {
        hi: "H–O–H angle H₂O (104.5°) se badhkar ~107°–113° ho jaata hai.",
        en: "The H–O–H bond angle opens up from 104.5° (in H₂O) to ~107°–113°."
      }
    },

    i3minus: {
      id: "i3minus",
      aliases: ["i3-", "i3", "triiodide", "triiodide ion"],
      name: "Triiodide Ion",
      formula: "I₃⁻",
      hybridization: "sp³d",
      geometry: "Linear (3 Equatorial Lone Pairs)",
      shapeType: "linear_3lp",
      centralAtom: "I",
      ligandsA: "I",
      hasCisTrans: false,
      bondAngles: "180°",
      isomerism: "None",
      magnetic: "Diamagnetic | μ = 0",
      overview: {
        hi: "I₃⁻ mein central Iodine par 2 bond pairs aur 3 equatorial lone pairs hain (sp³d), jisse Linear structure banta hai.",
        en: "Central iodine in I₃⁻ has 2 bond pairs and 3 equatorial lone pairs (sp³d), producing a linear geometry."
      },
      isomerText: {
        hi: "Linear shape mein geometrical isomerism nahi hoti.",
        en: "Linear shape exhibits no cis-trans isomerism."
      },
      angleText: {
        hi: "I–I–I bond angle = 180°.",
        en: "The I–I–I bond angle is 180°."
      }
    },

    xeof4: {
      id: "xeof4",
      aliases: ["xeof4", "xenon oxytetrafluoride"],
      name: "Xenon Oxytetrafluoride",
      formula: "XeOF₄",
      hybridization: "sp³d²",
      geometry: "Square Pyramidal (1 Lone Pair)",
      shapeType: "square_pyramidal",
      centralAtom: "Xe",
      ligandsA: "F",
      hasCisTrans: false,
      bondAngles: "84.8° (<90°)",
      isomerism: "None",
      magnetic: "Diamagnetic | μ ≠ 0",
      overview: {
        hi: "XeOF₄ mein 5 sigma bonds (4 Xe–F + 1 Xe=O) aur 1 lone pair hai (sp³d²), jisse Square Pyramidal geometry banti hai.",
        en: "XeOF₄ has 5 sigma bonds and 1 lone pair (sp³d²), forming a square pyramidal molecule."
      },
      isomerText: {
        hi: "Charon F atoms basal square plane mein identical hone ke kaaran cis-trans isomerism nahi hoti.",
        en: "All four equatorial fluorine atoms are equivalent."
      },
      angleText: {
        hi: "O=Xe–F bond angles ~91.8° aur F–Xe–F ~89.8° hote hain.",
        en: "O=Xe–F angles are ~91.8° and basal F–Xe–F angles are ~89.8°."
      }
    },

    fecn6_4: {
      id: "fecn6_4",
      aliases: ["[fe(cn)6]4-", "fecn6", "ferrocyanide", "hexacyanoferrate(ii)"],
      name: "Hexacyanoferrate(II) Ion",
      formula: "[Fe(CN)₆]⁴⁻",
      hybridization: "d²sp³",
      geometry: "Octahedral (Inner Orbital)",
      shapeType: "octahedral_ma6",
      centralAtom: "Fe",
      ligandsA: "CN",
      hasCisTrans: false,
      bondAngles: "90°, 180°",
      isomerism: "None (MA₆ type)",
      magnetic: "Diamagnetic (0 unpaired e⁻)",
      overview: {
        hi: "Fe²⁺ (3d⁶) ke saath strong-field CN⁻ sabhi 6 electrons ko t₂g mein pair kar deta hai, jisse d²sp³ diamagnetic inner-orbital complex banta hai.",
        en: "Strong-field CN⁻ pairs all six 3d electrons of Fe²⁺ in t₂g orbitals, giving a diamagnetic d²sp³ inner-orbital octahedral complex."
      },
      isomerText: {
        hi: "MA₆ type octahedral complex mein sabhi 6 ligands identical hone se isomerism nahi hoti.",
        en: "Homoleptic MA₆ octahedral complexes do not exhibit isomerism."
      },
      angleText: {
        hi: "Adjacent C–Fe–C = 90°, opposite = 180°.",
        en: "Adjacent C–Fe–C = 90° and opposite = 180°."
      }
    },

    znnh3_4: {
      id: "znnh3_4",
      aliases: ["[zn(nh3)4]2+", "znnh34", "tetraamminezinc"],
      name: "Tetraamminezinc(II) Ion",
      formula: "[Zn(NH₃)₄]²⁺",
      hybridization: "sp³",
      geometry: "Tetrahedral",
      shapeType: "tetrahedral",
      centralAtom: "Zn",
      ligandsA: "NH3",
      hasCisTrans: false,
      bondAngles: "109.5°",
      isomerism: "None",
      magnetic: "Diamagnetic (3d¹⁰ full)",
      overview: {
        hi: "Zn²⁺ (3d¹⁰) mein inner d-orbitals poori tarah bhare hote hain, isliye NH₃ ke saath bhi yeh sp³ Tetrahedral complex banata hai.",
        en: "Zn²⁺ has a completely filled 3d¹⁰ subshell, so it always forms sp³ tetrahedral 4-coordinate complexes."
      },
      isomerText: {
        hi: "Tetrahedral geometry mein cis-trans isomerism nahi hoti.",
        en: "Tetrahedral geometry never exhibits cis-trans isomerism."
      },
      angleText: {
        hi: "N–Zn–N bond angle = 109.5°.",
        en: "The N–Zn–N bond angle is 109.5°."
      }
    }
  };

  // Merge new molecules into existing MOLECULE_DB without overwriting old ones
  Object.assign(MOLECULE_DB, EXTRA_MOLECULES);
})();
