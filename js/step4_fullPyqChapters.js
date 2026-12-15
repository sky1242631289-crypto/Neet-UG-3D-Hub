/* step4_fullPyqChapters.js - Complete NEET Chapter-Wise PYQ Hub (Bilingual EN/HI + 50/50 View & Download + Admin PDF Sync) */
(function () {
  if (typeof window.NEETPortal === "undefined") return;

  var lang = "en"; // "en" | "hi"
  var sub = "biology"; // "biology" | "chemistry" | "physics"
  var qText = "";

  var CHAPTERS = [
    // ================= BIOLOGY (CLASS 11 & 12) =================
    { id: "b1",  s: "biology", c: "11", en: "The Living World", hi: "जीव जगत", q: 65 },
    { id: "b2",  s: "biology", c: "11", en: "Biological Classification", hi: "जीव जगत का वर्गीकरण", q: 115 },
    { id: "b3",  s: "biology", c: "11", en: "Plant Kingdom", hi: "वनस्पति जगत", q: 120 },
    { id: "b4",  s: "biology", c: "11", en: "Animal Kingdom", hi: "प्राणी जगत", q: 135 },
    { id: "b5",  s: "biology", c: "11", en: "Morphology of Flowering Plants", hi: "पुष्पी पादपों की आकारिकी", q: 110 },
    { id: "b6",  s: "biology", c: "11", en: "Anatomy of Flowering Plants", hi: "पुष्पी पादपों का शारीर", q: 95 },
    { id: "b7",  s: "biology", c: "11", en: "Structural Organisation in Animals", hi: "प्राणियों में संरचनात्मक संगठन", q: 90 },
    { id: "b8",  s: "biology", c: "11", en: "Cell: The Unit of Life", hi: "कोशिका: जीवन की इकाई", q: 140 },
    { id: "b9",  s: "biology", c: "11", en: "Biomolecules", hi: "जैव अणु", q: 125 },
    { id: "b10", s: "biology", c: "11", en: "Cell Cycle and Cell Division", hi: "कोशिका चक्र और कोशिका विभाजन", q: 130 },
    { id: "b11", s: "biology", c: "11", en: "Photosynthesis in Higher Plants", hi: "उच्च पादपों में प्रकाश संश्लेषण", q: 105 },
    { id: "b12", s: "biology", c: "11", en: "Respiration in Plants", hi: "पादप में श्वसन", q: 85 },
    { id: "b13", s: "biology", c: "11", en: "Plant Growth and Development", hi: "पादप वृद्धि एवं परिवर्धन", q: 95 },
    { id: "b14", s: "biology", c: "11", en: "Breathing and Exchange of Gases", hi: "श्वसन और गैसों का विनिमय", q: 90 },
    { id: "b15", s: "biology", c: "11", en: "Body Fluids and Circulation", hi: "शरीर द्रव तथा परिसंचरण", q: 110 },
    { id: "b16", s: "biology", c: "11", en: "Excretory Products & Elimination", hi: "उत्सर्जी उत्पाद एवं निष्कासन", q: 88 },
    { id: "b17", s: "biology", c: "11", en: "Locomotion and Movement", hi: "गमन एवं संचलन", q: 92 },
    { id: "b18", s: "biology", c: "11", en: "Neural Control & Coordination", hi: "तंत्रिकीय नियंत्रण एवं समन्वय", q: 98 },
    { id: "b19", s: "biology", c: "11", en: "Chemical Coordination & Integration", hi: "रासायनिक समन्वय तथा एकीकरण", q: 115 },
    { id: "b20", s: "biology", c: "12", en: "Sexual Reproduction in Flowering Plants", hi: "पुष्पी पादपों में लैंगिक जनन", q: 135 },
    { id: "b21", s: "biology", c: "12", en: "Human Reproduction", hi: "मानव जनन", q: 140 },
    { id: "b22", s: "biology", c: "12", en: "Reproductive Health", hi: "जनन स्वास्थ्य", q: 85 },
    { id: "b23", s: "biology", c: "12", en: "Principles of Inheritance & Variation", hi: "वंशागति तथा विविधता के सिद्धांत", q: 165 },
    { id: "b24", s: "biology", c: "12", en: "Molecular Basis of Inheritance", hi: "वंशागति के आणविक आधार", q: 175 },
    { id: "b25", s: "biology", c: "12", en: "Evolution", hi: "विकास", q: 115 },
    { id: "b26", s: "biology", c: "12", en: "Human Health and Disease", hi: "मानव स्वास्थ्य तथा रोग", q: 130 },
    { id: "b27", s: "biology", c: "12", en: "Microbes in Human Welfare", hi: "मानव कल्याण में सूक्ष्मजीव", q: 80 },
    { id: "b28", s: "biology", c: "12", en: "Biotechnology: Principles & Processes", hi: "जैव प्रौद्योगिकी: सिद्धांत व प्रक्रम", q: 135 },
    { id: "b29", s: "biology", c: "12", en: "Biotechnology and its Applications", hi: "जैव प्रौद्योगिकी एवं उपयोग", q: 110 },
    { id: "b30", s: "biology", c: "12", en: "Organisms and Populations", hi: "जीव और समष्टियाँ", q: 105 },
    { id: "b31", s: "biology", c: "12", en: "Ecosystem", hi: "पारितंत्र", q: 95 },
    { id: "b32", s: "biology", c: "12", en: "Biodiversity and Conservation", hi: "जैव विविधता एवं संरक्षण", q: 90 },

    // ================= CHEMISTRY (CLASS 11 & 12) =================
    { id: "c1",  s: "chemistry", c: "11", en: "Some Basic Concepts of Chemistry", hi: "रसायन विज्ञान की मूल अवधारणाएँ", q: 110 },
    { id: "c2",  s: "chemistry", c: "11", en: "Structure of Atom", hi: "परमाणु की संरचना", q: 125 },
    { id: "c3",  s: "chemistry", c: "11", en: "Classification of Elements & Periodicity", hi: "तत्वों का वर्गीकरण एवं आवर्तिता", q: 95 },
    { id: "c4",  s: "chemistry", c: "11", en: "Chemical Bonding & Molecular Structure", hi: "रासायनिक आबंधन तथा आणविक संरचना", q: 155 },
    { id: "c5",  s: "chemistry", c: "11", en: "Chemical Thermodynamics", hi: "ऊष्मागतिकी", q: 120 },
    { id: "c6",  s: "chemistry", c: "11", en: "Equilibrium", hi: "साम्यावस्था", q: 135 },
    { id: "c7",  s: "chemistry", c: "11", en: "Redox Reactions", hi: "अपचयोपचय अभिक्रियाएँ", q: 75 },
    { id: "c8",  s: "chemistry", c: "11", en: "Organic Chemistry Basic Principles (GOC)", hi: "कार्बनिक रसायन के मूल सिद्धांत", q: 160 },
    { id: "c9",  s: "chemistry", c: "11", en: "Hydrocarbons", hi: "हाइड्रोकार्बन", q: 140 },
    { id: "c10", s: "chemistry", c: "12", en: "Solutions", hi: "विलयन", q: 115 },
    { id: "c11", s: "chemistry", c: "12", en: "Electrochemistry", hi: "वैद्युतरसायन", q: 125 },
    { id: "c12", s: "chemistry", c: "12", en: "Chemical Kinetics", hi: "रासायनिक बलगतिकी", q: 118 },
    { id: "c13", s: "chemistry", c: "12", en: "The d- and f-Block Elements", hi: "d- एवं f-ब्लॉक के तत्व", q: 110 },
    { id: "c14", s: "chemistry", c: "12", en: "Coordination Compounds", hi: "उपसहसंयोजन यौगिक", q: 145 },
    { id: "c15", s: "chemistry", c: "12", en: "Haloalkanes and Haloarenes", hi: "हैलोऐल्केन तथा हैलोऐरीन", q: 105 },
    { id: "c16", s: "chemistry", c: "12", en: "Alcohols, Phenols and Ethers", hi: "ऐल्कोहॉल, फीनॉल एवं ईथर", q: 120 },
    { id: "c17", s: "chemistry", c: "12", en: "Aldehydes, Ketones & Carboxylic Acids", hi: "ऐल्डिहाइड, कीटोन व कार्बोक्सिलिक अम्ल", q: 150 },
    { id: "c18", s: "chemistry", c: "12", en: "Amines", hi: "ऐमीन", q: 110 },
    { id: "c19", s: "chemistry", c: "12", en: "Biomolecules", hi: "जैव-अणु", q: 95 },
    { id: "c20", s: "chemistry", c: "12", en: "Practical Chemistry Principles", hi: "प्रायोगिक रसायन के सिद्धांत", q: 60 },

    // ================= PHYSICS (CLASS 11 & 12) =================
    { id: "p1",  s: "physics", c: "11", en: "Units and Measurements", hi: "मात्रक और मापन", q: 95 },
    { id: "p2",  s: "physics", c: "11", en: "Kinematics", hi: "शुद्धगतिकी (गति)", q: 120 },
    { id: "p3",  s: "physics", c: "11", en: "Laws of Motion", hi: "गति के नियम", q: 115 },
    { id: "p4",  s: "physics", c: "11", en: "Work, Energy and Power", hi: "कार्य, ऊर्जा और शक्ति", q: 105 },
    { id: "p5",  s: "physics", c: "11", en: "Rotational Motion", hi: "घूर्णी गति", q: 135 },
    { id: "p6",  s: "physics", c: "11", en: "Gravitation", hi: "गुरुत्वाकर्षण", q: 98 },
    { id: "p7",  s: "physics", c: "11", en: "Properties of Bulk Matter", hi: "स्थूल द्रव्य के गुण", q: 110 },
    { id: "p8",  s: "physics", c: "11", en: "Thermodynamics", hi: "ऊष्मागतिकी", q: 125 },
    { id: "p9",  s: "physics", c: "11", en: "Kinetic Theory of Gases", hi: "अणुगति सिद्धांत", q: 80 },
    { id: "p10", s: "physics", c: "11", en: "Oscillations and Waves", hi: "दोलन तथा तरंगें", q: 115 },
    { id: "p11", s: "physics", c: "12", en: "Electrostatics", hi: "स्थिरवैद्युतिकी", q: 145 },
    { id: "p12", s: "physics", c: "12", en: "Current Electricity", hi: "विद्युत धारा", q: 150 },
    { id: "p13", s: "physics", c: "12", en: "Moving Charges and Magnetism", hi: "गतिमान आवेश और चुंबकत्व", q: 135 },
    { id: "p14", s: "physics", c: "12", en: "EMI and Alternating Current", hi: "वैद्युतचुंबकीय प्रेरण व प्रत्यावर्ती धारा", q: 120 },
    { id: "p15", s: "physics", c: "12", en: "Electromagnetic Waves", hi: "वैद्युतचुंबकीय तरंगें", q: 70 },
    { id: "p16", s: "physics", c: "12", en: "Ray Optics and Optical Instruments", hi: "किरण प्रकाशिकी एवं प्रकाशिक यंत्र", q: 130 },
    { id: "p17", s: "physics", c: "12", en: "Wave Optics", hi: "तरंग प्रकाशिकी", q: 90 },
    { id: "p18", s: "physics", c: "12", en: "Dual Nature of Radiation & Matter", hi: "विकिरण तथा द्रव्य की द्वैत प्रकृति", q: 95 },
    { id: "p19", s: "physics", c: "12", en: "Atoms and Nuclei", hi: "परमाणु तथा नाभिक", q: 110 },
    { id: "p20", s: "physics", c: "12", en: "Semiconductor Electronics", hi: "अर्धचालक इलेक्ट्रॉनिकी", q: 125 }
  ];

  // Find matching Admin-uploaded PDF if available
  function getLinkedPdf(ch) {
    try {
      var raw = localStorage.getItem("neet_portal_admin_pdfs_v1");
      if (!raw) return null;
      var list = JSON.parse(raw);
      if (!Array.isArray(list)) return null;
      var firstWord = (ch.en || "").split(" ")[0].toLowerCase();
      for (var i = 0; i < list.length; i++) {
        var item = list[i];
        var t = (item.title || "").toLowerCase();
        if (item.subject === ch.s && (t.indexOf(firstWord) !== -1 || item.type === "pyq")) {
          if (t.indexOf(firstWord) !== -1) return item;
        }
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  function renderRows() {
    var box = document.getElementById("neet-pyq-chapters-box");
    if (!box) return;

    var list = CHAPTERS.filter(function (item) {
      if (item.s !== sub) return false;
      if (!qText) return true;
      var low = qText.toLowerCase();
      return item.en.toLowerCase().indexOf(low) !== -1 || item.hi.indexOf(qText) !== -1;
    });

    var viewLbl = lang === "en" ? "View" : "देखें";
    var dlLbl = lang === "en" ? "Download" : "डाउनलोड";

    if (!list.length) {
      box.innerHTML =
        '<div style="text-align:center;padding:16px;color:#94a3b8;font-size:12px;">' +
        (lang === "en" ? "No chapter matched your search." : "कोई अध्याय नहीं मिला।") +
        "</div>";
      return;
    }

    box.innerHTML = list.map(function (ch, idx) {
      var title = lang === "en" ? ch.en : ch.hi;
      var meta = lang === "en"
        ? ("Class " + ch.c + " • " + ch.q + " NTA PYQs")
        : ("कक्षा " + ch.c + " • " + ch.q + " प्रश्न (PYQ)");
      var clsBadge = lang === "en" ? ("Cl-" + ch.c) : ("क-" + ch.c);

      return (
        '<div style="background:#0f172a;border:1px solid #334155;border-radius:12px;margin-bottom:8px;overflow:hidden;">' +
          '<div style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
            '<div style="min-width:0;">' +
              '<div style="font-size:14px;font-weight:700;color:#f8fafc;line-height:1.35;">' + (idx + 1) + ". " + title + "</div>" +
              '<div style="font-size:12px;color:#94a3b8;margin-top:2px;">' + meta + "</div>" +
            "</div>" +
            '<span style="font-size:11px;background:#1e293b;color:#cbd5e1;padding:2px 7px;border-radius:99px;flex-shrink:0;">' + clsBadge + "</span>" +
          "</div>" +
          '<div style="display:grid;grid-template-columns:1fr 1fr;border-top:1px solid #334155;">' +
            '<button onclick="NEETFullPYQ.view(\'' + ch.id + '\')" style="border:none;border-right:1px solid #334155;background:#0c4a6e;color:#7dd3fc;padding:9px 6px;font-size:12px;font-weight:800;cursor:pointer;">👁️ ' + viewLbl + "</button>" +
            '<button onclick="NEETFullPYQ.dl(\'' + ch.id + '\')" style="border:none;background:#064e3b;color:#6ee7b7;padding:9px 6px;font-size:12px;font-weight:800;cursor:pointer;">⬇️ ' + dlLbl + "</button>" +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  function renderModal() {
    var tEl = document.getElementById("portal-modal-title");
    var bEl = document.getElementById("portal-modal-body");
    if (!tEl || !bEl) return;

    var bioTabLbl = lang === "en" ? "🌿 Bio (32)" : "🌿 जीव (32)";
    var chemTabLbl = lang === "en" ? "⚗️ Chem (20)" : "⚗️ रसायन (20)";
    var phyTabLbl = lang === "en" ? "⚛️ Phy (20)" : "⚛️ भौतिकी (20)";
    var startQuizLbl = lang === "en"
      ? ("⚡ Start Live " + sub.toUpperCase() + " Practice Quiz")
      : ("⚡ " + sub.toUpperCase() + " लाइव प्रैक्टिस क्विज़ शुरू करें");
    var searchPlaceholder = lang === "en" ? "🔍 Search chapter name..." : "🔍 अध्याय का नाम खोजें...";

    tEl.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;padding-right:6px;">' +
        '<span>' + (lang === "en" ? "📚 NEET Chapter PYQs" : "📚 NEET अध्याय PYQ") + "</span>" +
        '<button onclick="NEETFullPYQ.toggleLang()" style="background:#78350f;border:1px solid #f59e0b;color:#fde68a;padding:4px 9px;border-radius:99px;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;">🌐 ' +
          (lang === "en" ? "हिंदी" : "English") +
        "</button>" +
      "</div>";

    bEl.innerHTML =
      '<button onclick="if(window.NEETPYQEngine)NEETPYQEngine.start(\'' + sub + '\')" style="width:100%;padding:9px;margin-bottom:8px;border-radius:10px;border:1px solid #38bdf8;background:#082f49;color:#38bdf8;font-size:12px;font-weight:800;cursor:pointer;">' +
        startQuizLbl +
      "</button>" +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:8px;">' +
        '<button onclick="NEETFullPYQ.setSub(\'biology\')" style="padding:7px 4px;border-radius:9px;border:1px solid ' + (sub === "biology" ? "#38bdf8" : "#334155") + ";background:" + (sub === "biology" ? "#0c4a6e" : "#0f172a") + ";color:" + (sub === "biology" ? "#7dd3fc" : "#94a3b8") + ';font-size:11px;font-weight:800;cursor:pointer;">' + bioTabLbl + "</button>" +
        '<button onclick="NEETFullPYQ.setSub(\'chemistry\')" style="padding:7px 4px;border-radius:9px;border:1px solid ' + (sub === "chemistry" ? "#38bdf8" : "#334155") + ";background:" + (sub === "chemistry" ? "#0c4a6e" : "#0f172a") + ";color:" + (sub === "chemistry" ? "#7dd3fc" : "#94a3b8") + ';font-size:11px;font-weight:800;cursor:pointer;">' + chemTabLbl + "</button>" +
        '<button onclick="NEETFullPYQ.setSub(\'physics\')" style="padding:7px 4px;border-radius:9px;border:1px solid ' + (sub === "physics" ? "#38bdf8" : "#334155") + ";background:" + (sub === "physics" ? "#0c4a6e" : "#0f172a") + ";color:" + (sub === "physics" ? "#7dd3fc" : "#94a3b8") + ';font-size:11px;font-weight:800;cursor:pointer;">' + phyTabLbl + "</button>" +
      "</div>" +
      '<input value="' + qText.replace(/"/g, "&quot;") + '" oninput="NEETFullPYQ.search(this.value)" placeholder="' + searchPlaceholder + '" style="width:100%;padding:8px 10px;border-radius:9px;border:1px solid #334155;background:#020617;color:#fff;font-size:12px;margin-bottom:8px;" />' +
      '<div id="neet-pyq-chapters-box" style="max-height:46vh;overflow-y:auto;"></div>';

    renderRows();
  }

  window.NEETFullPYQ = {
    toggleLang: function () {
      lang = lang === "en" ? "hi" : "en";
      renderModal();
    },
    setSub: function (newSub) {
      sub = newSub;
      renderModal();
    },
    search: function (val) {
      qText = val || "";
      renderRows();
    },
    view: function (id) {
      var ch = CHAPTERS.find(function (x) { return x.id === id; });
      if (!ch) return;

      var linkedPdf = getLinkedPdf(ch);
      if (linkedPdf && window.NEETAdminPDF && typeof window.NEETAdminPDF.openReader === "function") {
        window.NEETAdminPDF.openReader(linkedPdf.id);
        return;
      }

      var primaryTitle = lang === "en" ? ch.en : ch.hi;
      var secondaryTitle = lang === "en" ? ch.hi : ch.en;

      document.getElementById("portal-modal-title").textContent = "👁️ " + primaryTitle;
      document.getElementById("portal-modal-body").innerHTML =
        '<div style="background:#0f172a;border:1px solid #38bdf8;border-radius:12px;padding:12px;margin-bottom:10px;">' +
          '<div style="font-size:14px;font-weight:800;color:#38bdf8;">' + primaryTitle + "</div>" +
          '<div style="font-size:12px;color:#94a3b8;margin-top:2px;">' + secondaryTitle + "</div>" +
          '<div style="font-size:12px;color:#cbd5e1;margin-top:6px;">' +
            (lang === "en"
              ? ("Class " + ch.c + " • Total NTA PYQs: <b>" + ch.q + "</b> (1988–2026)")
              : ("कक्षा " + ch.c + " • कुल NTA PYQs: <b>" + ch.q + "</b> (1988–2026)")) +
          "</div>" +
        "</div>" +
        '<button onclick="if(window.NEETPYQEngine)NEETPYQEngine.start(\'' + ch.s + '\')" style="width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #2dd4bf;background:#064e3b;color:#6ee7b7;font-weight:800;cursor:pointer;">🚀 ' +
          (lang === "en" ? "Start Chapter Practice Mode" : "अध्याय प्रैक्टिस मोड शुरू करें") +
        "</button>" +
        '<button onclick="NEETPortal.open(\'pyq\')" style="width:100%;padding:8px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#f8fafc;font-weight:700;cursor:pointer;">← ' +
          (lang === "en" ? "Back to Chapters" : "वापस जाएं") +
        "</button>";
    },
    dl: function (id) {
      var ch = CHAPTERS.find(function (x) { return x.id === id; });
      if (!ch) return;

      var linkedPdf = getLinkedPdf(ch);
      if (linkedPdf && linkedPdf.url) {
        var dlLink = String(linkedPdf.url).replace("/preview", "/view");
        window.open(dlLink, "_blank", "noopener");
        return;
      }

      var txt = [
        "NEET UG CHAPTER-WISE PYQ SHEET",
        "================================",
        "Chapter (EN): " + ch.en,
        "Chapter (HI): " + ch.hi,
        "Subject:      " + ch.s.toUpperCase(),
        "Class:        " + ch.c,
        "Total PYQs:   " + ch.q
      ].join("\n");

      var blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = ch.en.replace(/[^a-z0-9]/gi, "_") + "_NEET_PYQ.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  };

  NEETPortal.registerModal("pyq", function () {
    setTimeout(renderModal, 20);
    return {
      title: lang === "en" ? "📚 NEET Chapter PYQs" : "📚 NEET अध्याय PYQ",
      html: '<div id="neet-pyq-chapters-box">Loading...</div>'
    };
  });
})();
