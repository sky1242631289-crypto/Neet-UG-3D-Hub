/* =========================================================
   macroMoleculesData.js - Macromolecules & 3D Chain Engine Plugin
   Adds Polymers, DNA Double Helix, Proteins & Polysaccharides
   with custom 3D Chain / Helix structures without modifying old files!
   ========================================================= */

(function () {
  if (typeof MOLECULE_DB === "undefined") return;

  // 1. Add Macromolecule Unit Styles safely
  if (typeof ELEMENT_STYLES !== "undefined") {
    Object.assign(ELEMENT_STYLES, {
      CH2: { color: 0x475569, radius: 0.44, name: "Methylene Unit (-CH₂-)" },
      CF2: { color: 0x84cc16, radius: 0.46, name: "Difluoromethylene Unit (-CF₂-)" },
      NH:  { color: 0x3b82f6, radius: 0.44, name: "Amide Nitrogen (-NH-)" },
      CO_G:{ color: 0xf97316, radius: 0.45, name: "Carbonyl Group (-C=O)" },
      Ph:  { color: 0xa855f7, radius: 0.56, name: "Phenol Aromatic Ring" },
      Sugar:{ color: 0x38bdf8, radius: 0.48, name: "Deoxyribose-Phosphate Backbone" },
      BaseA:{ color: 0x10b981, radius: 0.36, name: "Adenine / Guanine (Purine Base)" },
      BaseT:{ color: 0xf43f5e, radius: 0.36, name: "Thymine / Cytosine (Pyrimidine Base)" },
      AA:  { color: 0x06b6d4, radius: 0.46, name: "Amino Acid Residue (-CHR-CO-NH-)" },
      Glu: { color: 0xfbbf24, radius: 0.50, name: "α-D-Glucose Unit (C₆H₁₀O₅)" }
    });
  }

  // 2. Define Macromolecules Dataset (Same full structure as Micromolecules)
  const MACRO_MOLECULES = {
    polythene: {
      id: "polythene",
      category: "macro",
      aliases: ["polythene", "polyethylene", "ldpe", "hdpe", "polymer", "(c2h4)n"],
      name: "Polythene (Polyethylene)",
      formula: "-(CH₂–CH₂)ₙ-",
      hybridization: "sp³ (Carbon Chain)",
      geometry: "Linear Zig-Zag Polymer Chain",
      shapeType: "macro_chain_polythene",
      centralAtom: "C",
      ligandsA: "H",
      hasCisTrans: false,
      bondAngles: "109.5° (Tetrahedral C–C–C)",
      isomerism: "Chain Branching (LDPE vs HDPE)",
      magnetic: "Diamagnetic | Insulator",
      overview: {
        hi: "Ethene (CH₂=CH₂) ke hazaron monomer units ke addition polymerization se Polythene banti hai. Har carbon sp³ hybridized hone ke kaaran chain 109.5° zig-zag 3D shape mein aage badhti hai.",
        en: "Polythene is formed by addition polymerization of ethene monomers. Each sp³ carbon creates a 3D zig-zag tetrahedral chain with 109.5° C–C–C angles."
      },
      isomerText: {
        hi: "Ismein cis-trans isomerism nahi hoti, balki branching ke aadhar par Low-Density (LDPE) aur High-Density Polythene (HDPE) banti hai.",
        en: "Instead of cis-trans isomerism, chain branching distinguishes Low-Density (LDPE) from linear High-Density Polythene (HDPE)."
      },
      angleText: {
        hi: "Har sp³ carbon par C–C–C aur H–C–H bond angles 109.5° hote hain.",
        en: "Every sp³ carbon along the backbone maintains tetrahedral 109.5° bond angles."
      }
    },

    pvc: {
      id: "pvc",
      category: "macro",
      aliases: ["pvc", "polyvinyl chloride", "vinyl chloride", "(c2h3cl)n"],
      name: "PVC (Polyvinyl Chloride)",
      formula: "-(CH₂–CHCl)ₙ-",
      hybridization: "sp³ (Carbon Backbone)",
      geometry: "3D Zig-Zag Chain with –Cl Side Groups",
      shapeType: "macro_chain_pvc",
      centralAtom: "C",
      ligandsA: "Cl",
      hasCisTrans: false,
      bondAngles: "109.5°",
      isomerism: "Tacticity (Isotactic, Syndiotactic, Atactic)",
      magnetic: "Diamagnetic | Polar C–Cl bonds",
      overview: {
        hi: "Vinyl chloride (CH₂=CHCl) ke polymerization se PVC banta hai. Carbon chain par alternate positions par –Cl side groups lage hote hain jo dipole attraction se polymer ko mazboot banate hain.",
        en: "PVC is produced by polymerizing vinyl chloride. Alternating polar –Cl side groups along the sp³ carbon backbone increase intermolecular strength."
      },
      isomerText: {
        hi: "–Cl groups ke 3D arrangement (tacticity) ke aadhar par Isotactic, Syndiotactic aur Atactic forms bante hain.",
        en: "3D spatial orientation of –Cl side groups gives isotactic, syndiotactic, and atactic stereoisomeric forms."
      },
      angleText: {
        hi: "Backbone mein sabhi C–C–C aur C–C–Cl bond angles lagbhag 109.5° hote hain.",
        en: "All backbone C–C–C and C–C–Cl bond angles are approximately 109.5°."
      }
    },

    teflon: {
      id: "teflon",
      category: "macro",
      aliases: ["teflon", "ptfe", "polytetrafluoroethylene", "(c2f4)n"],
      name: "Teflon (PTFE)",
      formula: "-(CF₂–CF₂)ₙ-",
      hybridization: "sp³ (Fluorocarbon Chain)",
      geometry: "Helical 3D Fluorocarbon Chain",
      shapeType: "macro_chain_teflon",
      centralAtom: "C",
      ligandsA: "F",
      hasCisTrans: false,
      bondAngles: "109.5°",
      isomerism: "None (Symmetrical CF₂ units)",
      magnetic: "Diamagnetic | Chemically Inert",
      overview: {
        hi: "Tetrafluoroethene (CF₂=CF₂) se banne wala Teflon ek non-stick aur heat-resistant polymer hai. Mazboot C–F bonds aur fluorine sheath ke kaaran yeh acids se react nahi karta.",
        en: "Teflon (PTFE) is synthesized from tetrafluoroethene. Strong C–F bonds form a protective fluorine sheath around the sp³ carbon chain, making it inert and non-stick."
      },
      isomerText: {
        hi: "Har carbon par do identical –F atoms hone se geometrical isomerism nahi hoti.",
        en: "Because each backbone carbon carries two identical fluorine atoms, no stereoisomerism occurs."
      },
      angleText: {
        hi: "C–C–C aur F–C–F angles tetrahedral (109.5°) hote hain.",
        en: "C–C–C and F–C–F bond angles are tetrahedral (~109.5°)."
      }
    },

    nylon66: {
      id: "nylon66",
      category: "macro",
      aliases: ["nylon", "nylon-6,6", "nylon 66", "polyamide"],
      name: "Nylon-6,6 (Polyamide)",
      formula: "-[NH–(CH₂)₆–NH–CO–(CH₂)₄–CO]ₙ-",
      hybridization: "sp³ (Alkyl) & sp² (Amide C=O)",
      geometry: "3D Hydrogen-Bonded Polyamide Chain",
      shapeType: "macro_chain_nylon",
      centralAtom: "N",
      ligandsA: "CO_G",
      hasCisTrans: false,
      bondAngles: "109.5° (sp³), 120° (sp² amide)",
      isomerism: "Planar Peptide/Amide Resonance",
      magnetic: "Diamagnetic | High Tensile Strength",
      overview: {
        hi: "Hexamethylenediamine aur Adipic acid ke condensation polymerization se Nylon-6,6 banta hai. Ismein maujood –CO–NH– amide linkages adjacent chains ke beech strong Hydrogen Bonding banate hain.",
        en: "Nylon-6,6 forms via condensation of hexamethylenediamine and adipic acid. Its –CO–NH– amide bonds create strong inter-chain hydrogen bonding and high fiber strength."
      },
      isomerText: {
        hi: "Amide bond (–CO–NH–) partial double bond character ke kaaran planar trans-configuration mein rehta hai.",
        en: "Partial double-bond character in the amide linkage favors a planar trans-amide conformation."
      },
      angleText: {
        hi: "CH₂ carbons par 109.5° aur amide carbonyl carbon par 120° bond angles hote hain.",
        en: "Alkyl CH₂ carbons have 109.5° angles while sp² amide carbonyl carbons have 120° angles."
      }
    },

    bakelite: {
      id: "bakelite",
      category: "macro",
      aliases: ["bakelite", "phenol formaldehyde", "thermosetting polymer"],
      name: "Bakelite (Cross-Linked Polymer)",
      formula: "-(C₆H₂(OH)–CH₂)ₙ- (3D Network)",
      hybridization: "sp² (Aromatic Rings) & sp³ (–CH₂– Bridges)",
      geometry: "3D Cross-Linked Network Polymer",
      shapeType: "macro_network_bakelite",
      centralAtom: "Ph",
      ligandsA: "CH2",
      hasCisTrans: false,
      bondAngles: "120° (Ring), 109.5° (Methylene bridge)",
      isomerism: "Ortho / Para Methylene Cross-Links",
      magnetic: "Diamagnetic | Thermosetting",
      overview: {
        hi: "Phenol aur Formaldehyde ke condensation se pehle Novolac banta hai, jise garam karne par –CH₂– bridges ke through ek rigid 3D Cross-Linked Network (Bakelite) ban jaata hai.",
        en: "Condensation of phenol and formaldehyde forms Novolac, which cross-links via –CH₂– bridges upon heating into a rigid 3D thermosetting network (Bakelite)."
      },
      isomerText: {
        hi: "Phenol rings ke ortho aur para positions par methylene bridges judne se 3D jaal (network) banta hai.",
        en: "Methylene bridges connect phenol rings at both ortho and para positions to create a 3D cross-linked matrix."
      },
      angleText: {
        hi: "Benzene ring mein 120° aur –CH₂– bridge par 109.5° bond angles hote hain.",
        en: "Aromatic ring angles are 120° while tetrahedral –CH₂– cross-link bridges have 109.5° angles."
      }
    },

    dna_helix: {
      id: "dna_helix",
      category: "macro",
      aliases: ["dna", "double helix", "nucleic acid", "polynucleotide"],
      name: "DNA Double Helix",
      formula: "Antiparallel Polynucleotide (5'→3' & 3'→5')",
      hybridization: "sp³ (Sugar-Phosphate) & sp² (Nitrogen Bases)",
      geometry: "Right-Handed 3D Double Helix (B-DNA)",
      shapeType: "macro_dna_helix",
      centralAtom: "Sugar",
      ligandsA: "BaseA",
      ligandsB: "BaseT",
      hasCisTrans: false,
      bondAngles: "36° twist per base pair (10 bp/turn)",
      isomerism: "A-DNA, B-DNA (Right) & Z-DNA (Left-handed)",
      magnetic: "Diamagnetic | H-Bonded Base Pairs",
      overview: {
        hi: "DNA do antiparallel polynucleotide chains se bana 3D Double Helix hai. Bahar sugar-phosphate backbone hota hai aur andar Adenine=Thymine (2 H-bonds) tatha Guanine≡Cytosine (3 H-bonds) judte hain.",
        en: "DNA is a 3D double helix of two antiparallel strands. Sugar-phosphate backbones run outside while complementary bases pair inside via hydrogen bonds (A=T, G≡C)."
      },
      isomerText: {
        hi: "Conformational forms mein B-DNA (right-handed, normal) aur Z-DNA (left-handed zig-zag) mukhya hain.",
        en: "Structural conformations include right-handed B-DNA/A-DNA and left-handed Z-DNA."
      },
      angleText: {
        hi: "Har base pair 36° rotate hota hai, jisse 10 base pairs (34 Å) mein ek poora helical turn banta hai.",
        en: "Each base pair rotates by 36°, completing one full helical turn every 10 base pairs (3.4 nm)."
      }
    },

    protein_helix: {
      id: "protein_helix",
      category: "macro",
      aliases: ["protein", "alpha helix", "polypeptide", "peptide chain"],
      name: "Protein (α-Helix Polypeptide)",
      formula: "-(NH–CHR–CO)ₙ-",
      hybridization: "sp² (Peptide Bond) & sp³ (α-Carbon)",
      geometry: "3D Coiled α-Helix Secondary Structure",
      shapeType: "macro_alpha_helix",
      centralAtom: "AA",
      ligandsA: "NH",
      hasCisTrans: false,
      bondAngles: "120° (Planar Peptide), 109.5° (Cα)",
      isomerism: "L-Amino Acid Stereoisomers",
      magnetic: "Diamagnetic | Intramolecular H-Bonds",
      overview: {
        hi: "α-Amino acids ke peptide bonds (–CO–NH–) se bani polypeptide chain jab intramolecular hydrogen bonding (C=O···H–N) karti hai, to 3D right-handed α-Helix structure banta hai.",
        en: "Polypeptide chains of α-amino acids coil into a 3D right-handed α-helix stabilized by intramolecular C=O···H–N hydrogen bonds every 3.6 residues."
      },
      isomerText: {
        hi: "Natural proteins lagbhag hamesha L-α-amino acids se bante hain aur peptide bond trans-planar rehta hai.",
        en: "Natural proteins are built from L-α-amino acids with trans-planar peptide bonds."
      },
      angleText: {
        hi: "Har helical turn mein 3.6 amino acid residues aur 100° rotation per residue hota hai.",
        en: "Each helical turn contains 3.6 amino acid residues with a 100° rotation per residue."
      }
    },

    starch_amylose: {
      id: "starch_amylose",
      category: "macro",
      aliases: ["starch", "amylose", "polysaccharide", "carbohydrate", "(c6h10o5)n"],
      name: "Starch / Amylose (Polysaccharide)",
      formula: "-(C₆H₁₀O₅)ₙ- (α-1,4-Glycosidic Chain)",
      hybridization: "sp³ (Pyranose Ring Carbons)",
      geometry: "3D Helical α-D-Glucose Polymer Chain",
      shapeType: "macro_chain_starch",
      centralAtom: "Glu",
      ligandsA: "O",
      hasCisTrans: false,
      bondAngles: "~109.5° (C–O–C Glycosidic linkage)",
      isomerism: "α-Glucose (Starch) vs β-Glucose (Cellulose)",
      magnetic: "Diamagnetic | Energy Storage Polymer",
      overview: {
        hi: "Amylose (Starch ka water-soluble bhaag) mein 200–1000 α-D-glucose units C1–C4 glycosidic linkages se judkar ek 3D coiled helical chain banate hain.",
        en: "Amylose is a linear polymer of α-D-glucose units linked via α(1→4) glycosidic bonds, naturally coiling into a 3D helix."
      },
      isomerText: {
        hi: "α-D-glucose se Starch (helical) banta hai jabki β-D-glucose se Cellulose (straight linear fibers) banta hai.",
        en: "α-D-glucose forms helical starch chains, whereas β-D-glucose forms straight, unbranched cellulose fibers."
      },
      angleText: {
        hi: "C1–O–C4 glycosidic oxygen par tetrahedral bent angle (~110°–116°) chain ko helical mod deta hai.",
        en: "The bent C1–O–C4 glycosidic linkage (~110°–116°) induces a natural helical twist."
      }
    }
  };

  // Merge Macromolecules into global MOLECULE_DB
  Object.assign(MOLECULE_DB, MACRO_MOLECULES);

  // 3. Extend Geometry Engine with 3D Chain / Helix / Network Builders
  if (typeof window.buildMoleculeStructure === "function") {
    const originalBuilder = window.buildMoleculeStructure;

    window.buildMoleculeStructure = function (molData, isomerMode = "cis") {
      if (!molData || !molData.shapeType || !molData.shapeType.startsWith("macro_")) {
        return originalBuilder(molData, isomerMode);
      }

      const atoms = [];
      const bonds = [];
      const angles = [];

      switch (molData.shapeType) {
        // A. POLYTHENE: 3D Zig-Zag Carbon Chain with H atoms
        case "macro_chain_polythene": {
          const steps = 7;
          const dx = 1.05;
          const dy = 0.72;
          let id = 0;

          for (let i = 0; i < steps; i++) {
            const x = (i - (steps - 1) / 2) * dx;
            const y = i % 2 === 0 ? dy * 0.5 : -dy * 0.5;
            const z = i % 2 === 0 ? 0.25 : -0.25;
            const cId = id++;
            atoms.push({ id: cId, element: "C", label: `C${i + 1}`, pos: [x, y, z], role: "sp³ Backbone Carbon" });

            if (i > 0) {
              bonds.push({ from: cId - 3, to: cId, order: 1 });
            }

            // Two Hydrogens per CH2 unit
            const hDir = i % 2 === 0 ? 1 : -1;
            const h1 = id++;
            const h2 = id++;
            atoms.push({ id: h1, element: "H", label: "H", pos: [x, y + hDir * 0.85, z + 0.75], role: "Bonded Hydrogen" });
            atoms.push({ id: h2, element: "H", label: "H", pos: [x, y + hDir * 0.85, z - 0.75], role: "Bonded Hydrogen" });
            bonds.push({ from: cId, to: h1, order: 1 });
            bonds.push({ from: cId, to: h2, order: 1 });
          }
          angles.push({ a: 0, center: 3, b: 6, label: "109.5°", color: 0x38bdf8 });
          break;
        }

        // B. PVC & TEFLON: 3D Zig-Zag Polymer Chain with Cl or F Side Groups
        case "macro_chain_pvc":
        case "macro_chain_teflon": {
          const isTeflon = molData.shapeType === "macro_chain_teflon";
          const sideEl = isTeflon ? "F" : "Cl";
          const steps = 7;
          const dx = 1.05;
          const dy = 0.75;
          let id = 0;

          for (let i = 0; i < steps; i++) {
            const x = (i - (steps - 1) / 2) * dx;
            const y = i % 2 === 0 ? dy * 0.5 : -dy * 0.5;
            const z = i % 2 === 0 ? 0.28 : -0.28;
            const cId = id++;
            atoms.push({ id: cId, element: "C", label: "C", pos: [x, y, z], role: "sp³ Polymer Carbon" });

            if (i > 0) {
              bonds.push({ from: cId - 3, to: cId, order: 1 });
            }

            const dir = i % 2 === 0 ? 1 : -1;
            const s1El = isTeflon ? "F" : i % 2 === 1 ? "Cl" : "H";
            const s2El = isTeflon ? "F" : "H";

            const a1 = id++;
            const a2 = id++;
            atoms.push({ id: a1, element: s1El, label: s1El, pos: [x, y + dir * 0.9, z + 0.78], role: `${s1El} Substituent` });
            atoms.push({ id: a2, element: s2El, label: s2El, pos: [x, y + dir * 0.9, z - 0.78], role: `${s2El} Substituent` });
            bonds.push({ from: cId, to: a1, order: 1 });
            bonds.push({ from: cId, to: a2, order: 1 });
          }
          angles.push({ a: 0, center: 3, b: 6, label: "109.5°", color: 0x38bdf8 });
          break;
        }

        // C. NYLON-6,6: 3D Polyamide Chain with Amide Linkages
        case "macro_chain_nylon": {
          const units = [
            { el: "NH", lbl: "NH", role: "Amide Group (-NH-)" },
            { el: "CH2", lbl: "(CH₂)₆", role: "Hexamethylene Segment" },
            { el: "NH", lbl: "NH", role: "Amide Group (-NH-)" },
            { el: "CO_G", lbl: "C=O", role: "Carbonyl Group (sp²)" },
            { el: "CH2", lbl: "(CH₂)₄", role: "Adipoyl Segment" },
            { el: "CO_G", lbl: "C=O", role: "Carbonyl Group (sp²)" },
            { el: "NH", lbl: "NH", role: "Next Repeating Unit" }
          ];
          units.forEach((u, i) => {
            const x = (i - 3) * 1.15;
            const y = i % 2 === 0 ? 0.55 : -0.55;
            const z = Math.sin(i * 0.9) * 0.5;
            atoms.push({ id: i, element: u.el, label: u.lbl, pos: [x, y, z], role: u.role });
            if (i > 0) bonds.push({ from: i - 1, to: i, order: 1 });
          });
          angles.push({ a: 2, center: 3, b: 4, label: "120°", color: 0x38bdf8 });
          break;
        }

        // D. BAKELITE: 3D Cross-Linked Aromatic Network
        case "macro_network_bakelite": {
          // Two parallel rows of Phenol rings linked by CH2 bridges
          const topRings = [-2.2, 0, 2.2];
          const botRings = [-2.2, 0, 2.2];
          let id = 0;

          const topIds = topRings.map((x) => {
            const rId = id++;
            atoms.push({ id: rId, element: "Ph", label: "Phenol", pos: [x, 1.35, 0.25], role: "Phenol Ring (sp²)" });
            return rId;
          });

          const botIds = botRings.map((x) => {
            const rId = id++;
            atoms.push({ id: rId, element: "Ph", label: "Phenol", pos: [x, -1.35, -0.25], role: "Phenol Ring (sp²)" });
            return rId;
          });

          // Horizontal & Vertical CH2 Cross-links
          for (let i = 0; i < 2; i++) {
            const bTop = id++;
            atoms.push({ id: bTop, element: "CH2", label: "CH₂", pos: [-1.1 + i * 2.2, 1.35, -0.25], role: "Ortho-Methylene Bridge" });
            bonds.push({ from: topIds[i], to: bTop, order: 1 });
            bonds.push({ from: bTop, to: topIds[i + 1], order: 1 });

            const bBot = id++;
            atoms.push({ id: bBot, element: "CH2", label: "CH₂", pos: [-1.1 + i * 2.2, -1.35, 0.25], role: "Ortho-Methylene Bridge" });
            bonds.push({ from: botIds[i], to: bBot, order: 1 });
            bonds.push({ from: bBot, to: botIds[i + 1], order: 1 });
          }

          // Vertical cross-link bridges
          for (let i = 0; i < 3; i++) {
            const vBridge = id++;
            atoms.push({ id: vBridge, element: "CH2", label: "CH₂", pos: [topRings[i], 0, 0], role: "3D Cross-Link Bridge" });
            bonds.push({ from: topIds[i], to: vBridge, order: 1 });
            bonds.push({ from: vBridge, to: botIds[i], order: 1 });
          }
          angles.push({ a: topIds[0], center: 6, b: topIds[1], label: "109.5°", color: 0x38bdf8 });
          break;
        }

        // E. DNA DOUBLE HELIX: Antiparallel 3D Twisted Strands + Base-Pair H-Bonds
        case "macro_dna_helix": {
          const rungs = 9;
          const radius = 1.55;
          const pitch = 0.62;
          let id = 0;
          let prevS1 = null;
          let prevS2 = null;

          for (let i = 0; i < rungs; i++) {
            const theta = i * 0.62;
            const y = (i - (rungs - 1) / 2) * pitch;

            const s1 = id++;
            const s2 = id++;
            const b1 = id++;
            const b2 = id++;

            const x1 = radius * Math.cos(theta);
            const z1 = radius * Math.sin(theta);
            const x2 = radius * Math.cos(theta + Math.PI);
            const z2 = radius * Math.sin(theta + Math.PI);

            atoms.push({ id: s1, element: "Sugar", label: i === 0 ? "5'" : i === rungs - 1 ? "3'" : "P", pos: [x1, y, z1], role: "Strand 1 Sugar-Phosphate" });
            atoms.push({ id: s2, element: "Sugar", label: i === 0 ? "3'" : i === rungs - 1 ? "5'" : "P", pos: [x2, y, z2], role: "Strand 2 Antiparallel Backbone" });

            const isAT = i % 2 === 0;
            atoms.push({ id: b1, element: "BaseA", label: isAT ? "A" : "G", pos: [x1 * 0.42, y, z1 * 0.42], role: isAT ? "Adenine (Purine)" : "Guanine (Purine)" });
            atoms.push({ id: b2, element: "BaseT", label: isAT ? "T" : "C", pos: [x2 * 0.42, y, z2 * 0.42], role: isAT ? "Thymine (2 H-bonds)" : "Cytosine (3 H-bonds)" });

            bonds.push({ from: s1, to: b1, order: 1 });
            bonds.push({ from: s2, to: b2, order: 1 });
            bonds.push({ from: b1, to: b2, order: 1, dashed: true });

            if (prevS1 !== null) {
              bonds.push({ from: prevS1, to: s1, order: 1 });
              bonds.push({ from: prevS2, to: s2, order: 1 });
            }
            prevS1 = s1;
            prevS2 = s2;
          }
          break;
        }

        // F. PROTEIN ALPHA-HELIX & STARCH HELICAL CHAIN
        case "macro_alpha_helix":
        case "macro_chain_starch": {
          const isProtein = molData.shapeType === "macro_alpha_helix";
          const count = 10;
          const radius = 1.35;
          const stepY = 0.52;

          for (let i = 0; i < count; i++) {
            const theta = i * 1.1;
            const y = (i - (count - 1) / 2) * stepY;
            atoms.push({
              id: i,
              element: isProtein ? "AA" : "Glu",
              label: isProtein ? `AA${i + 1}` : `Glu${i + 1}`,
              pos: [radius * Math.cos(theta), y, radius * Math.sin(theta)],
              role: isProtein ? "Amino Acid Residue (Cα)" : "α-D-Glucose Unit (C1–C4)"
            });

            if (i > 0) {
              bonds.push({ from: i - 1, to: i, order: 1 });
            }
            if (isProtein && i >= 3) {
              bonds.push({ from: i - 3, to: i, order: 1, dashed: true });
            }
          }
          angles.push({ a: 0, center: 1, b: 2, label: isProtein ? "100°/res" : "112°", color: 0x38bdf8 });
          break;
        }
      }

      return { atoms, bonds, angles };
    };
  }

  // 4. Refresh Home Page Counters & Cards Automatically
  setTimeout(() => {
    const microCount = Object.values(MOLECULE_DB).filter((m) => m.category !== "macro").length;
    const macroCount = Object.values(MOLECULE_DB).filter((m) => m.category === "macro").length;

    const microBtn = document.querySelector('.mm-tab-btn[data-scale="micro"]');
    const macroBtn = document.querySelector('.mm-tab-btn[data-scale="macro"]');
    if (microBtn) microBtn.textContent = `⚛️ Micromolecules (${microCount})`;
    if (macroBtn) macroBtn.textContent = `🧬 Macromolecules (${macroCount})`;
  }, 60);
})();
