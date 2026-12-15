/* step6_fullChaptersDriveAdmin.js - All NEET Chapters + Per-Item Google Drive Link Editor in Admin Mode */
(function () {
  if (!window.NEETPortal) return;

  var LANG_KEY = "neet_pyq_lang_v1";
  var LINKS_KEY = "neet_chapter_drive_links_v1";

  var lang = localStorage.getItem(LANG_KEY) === "hi" ? "hi" : "en";
  var activeSub = "all"; // "all" | "biology" | "chemistry" | "physics"
  var searchQ = "";
  var adminUnlocked = false;

  // Complete NEET UG Chapters (Biology, Chemistry, Physics)
  var ALL_CHAPTERS = [
    // Biology
    { id: "b1", s: "biology", c: "11", en: "The Living World", hi: "जीव जगत", q: 65 },
    { id: "b2", s: "biology", c: "11", en: "Biological Classification", hi: "जीव जगत का वर्गीकरण", q: 115 },
    { id: "b3", s: "biology", c: "11", en: "Plant Kingdom", hi: "वनस्पति जगत", q: 120 },
    { id: "b4", s: "biology", c: "11", en: "Animal Kingdom", hi: "प्राणी जगत", q: 135 },
    { id: "b5", s: "biology", c: "11", en: "Morphology of Flowering Plants", hi: "पुष्पी पादपों की आकारिकी", q: 110 },
    { id: "b6", s: "biology", c: "11", en: "Anatomy of Flowering Plants", hi: "पुष्पी पादपों का शारीर", q: 95 },
    { id: "b7", s: "biology", c: "11", en: "Structural Organisation in Animals", hi: "प्राणियों में संरचनात्मक संगठन", q: 90 },
    { id: "b8", s: "biology", c: "11", en: "Cell: The Unit of Life", hi: "कोशिका: जीवन की इकाई", q: 140 },
    { id: "b9", s: "biology", c: "11", en: "Biomolecules", hi: "जैव अणु", q: 125 },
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

    // Chemistry
    { id: "c1", s: "chemistry", c: "11", en: "Some Basic Concepts of Chemistry", hi: "रसायन विज्ञान की मूल अवधारणाएँ", q: 110 },
    { id: "c2", s: "chemistry", c: "11", en: "Structure of Atom", hi: "परमाणु की संरचना", q: 125 },
    { id: "c3", s: "chemistry", c: "11", en: "Classification of Elements & Periodicity", hi: "तत्वों का वर्गीकरण एवं आवर्तिता", q: 95 },
    { id: "c4", s: "chemistry", c: "11", en: "Chemical Bonding & Molecular Structure", hi: "रासायनिक आबंधन तथा आणविक संरचना", q: 155 },
    { id: "c5", s: "chemistry", c: "11", en: "Chemical Thermodynamics", hi: "ऊष्मागतिकी", q: 120 },
    { id: "c6", s: "chemistry", c: "11", en: "Equilibrium", hi: "साम्यावस्था", q: 135 },
    { id: "c7", s: "chemistry", c: "11", en: "Redox Reactions", hi: "अपचयोपचय अभिक्रियाएँ", q: 75 },
    { id: "c8", s: "chemistry", c: "11", en: "Organic Chemistry Basic Principles (GOC)", hi: "कार्बनिक रसायन के मूल सिद्धांत", q: 160 },
    { id: "c9", s: "chemistry", c: "11", en: "Hydrocarbons", hi: "हाइड्रोकार्बन", q: 140 },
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

    // Physics
    { id: "p1", s: "physics", c: "11", en: "Units and Measurements", hi: "मात्रक और मापन", q: 95 },
    { id: "p2", s: "physics", c: "11", en: "Kinematics", hi: "शुद्धगतिकी (गति)", q: 120 },
    { id: "p3", s: "physics", c: "11", en: "Laws of Motion", hi: "गति के नियम", q: 115 },
    { id: "p4", s: "physics", c: "11", en: "Work, Energy and Power", hi: "कार्य, ऊर्जा और शक्ति", q: 105 },
    { id: "p5", s: "physics", c: "11", en: "Rotational Motion", hi: "घूर्णी गति", q: 135 },
    { id: "p6", s: "physics", c: "11", en: "Gravitation", hi: "गुरुत्वाकर्षण", q: 98 },
    { id: "p7", s: "physics", c: "11", en: "Properties of Bulk Matter", hi: "स्थूल द्रव्य के गुण", q: 110 },
    { id: "p8", s: "physics", c: "11", en: "Thermodynamics", hi: "ऊष्मागतिकी", q: 125 },
    { id: "p9", s: "physics", c: "11", en: "Kinetic Theory of Gases", hi: "अणुगति सिद्धांत", q: 80 },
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

  function getDriveLinks() {
    try {
      return JSON.parse(localStorage.getItem(LINKS_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }

  function saveDriveLinks(map) {
    try {
      localStorage.setItem(LINKS_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function toPreviewUrl(raw) {
    var u = String(raw || "").trim();
    var m = u.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (m && m[1]) return "https://drive.google.com/file/d/" + m[1] + "/preview";
    return u;
  }

  function toDownloadUrl(raw) {
    var u = String(raw || "").trim();
    var m = u.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (m && m[1]) return "https://drive.google.com/uc?export=download&id=" + m[1];
    return u;
  }

  async function sha256Hex(text) {
    var buf = new TextEncoder().encode(String(text));
    var dig = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(dig)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function renderChapterList() {
    var box = document.getElementById("all-neet-chapters-list");
    if (!box) return;

    var links = getDriveLinks();
    var list = ALL_CHAPTERS.filter(function (ch) {
      var subOk = activeSub === "all" || ch.s === activeSub;
      if (!subOk) return false;
      if (!searchQ) return true;
      var low = searchQ.toLowerCase();
      return ch.en.toLowerCase().indexOf(low) !== -1 || ch.hi.indexOf(searchQ) !== -1;
    });

    var viewTxt = lang === "en" ? "View" : "देखें";
    var dlTxt = lang === "en" ? "Download" : "डाउनलोड";

    box.innerHTML = list.map(function (ch, idx) {
      var title = lang === "en" ? ch.en : ch.hi;
      var savedLink = links[ch.id] || "";
      var subBadge = ch.s.toUpperCase();
      var metaLine = lang === "en"
        ? (subBadge + " • Class " + ch.c + " • " + ch.q + " PYQs" + (savedLink ? " • 🔗 Drive Linked" : ""))
        : (subBadge + " • कक्षा " + ch.c + " • " + ch.q + " प्रश्न" + (savedLink ? " • 🔗 ड्राइव लिंक जुड़ा" : ""));

      var adminDriveRow = "";
      if (adminUnlocked) {
        adminDriveRow =
          '<div style="padding:8px 10px;background:#070d1b;border-top:1px dashed #38bdf8;display:flex;gap:6px;align-items:center;">' +
            '<input id="drv-inp-' + ch.id + '" value="' + savedLink.replace(/"/g, "&quot;") + '" placeholder="Paste Google Drive link..." style="flex:1;padding:7px 9px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11px;" />' +
            '<button onclick="NEETAllChapters.saveLink(\'' + ch.id + '\')" style="padding:7px 10px;border-radius:8px;border:1px solid #2dd4bf;background:#064e3b;color:#6ee7b7;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;">💾 Save Link</button>' +
          "</div>";
      }

      return (
        '<div style="background:#0f172a;border:1px solid #334155;border-radius:12px;margin-bottom:8px;overflow:hidden;">' +
          '<div style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
            '<div style="min-width:0;">' +
              '<div style="font-size:13.5px;font-weight:700;color:#f8fafc;line-height:1.35;">' + (idx + 1) + ". " + title + "</div>" +
              '<div style="font-size:11.5px;color:#94a3b8;margin-top:2px;">' + metaLine + "</div>" +
            "</div>" +
            '<span style="font-size:10.5px;background:#1e293b;color:#cbd5e1;padding:2px 7px;border-radius:99px;flex-shrink:0;">Cl-' + ch.c + "</span>" +
          "</div>" +
          '<div style="display:grid;grid-template-columns:1fr 1fr;border-top:1px solid #334155;">' +
            '<button onclick="NEETAllChapters.view(\'' + ch.id + '\')" style="border:none;border-right:1px solid #334155;background:#0c4a6e;color:#7dd3fc;padding:9px 6px;font-size:12px;font-weight:800;cursor:pointer;">👁️ ' + viewTxt + "</button>" +
            '<button onclick="NEETAllChapters.download(\'' + ch.id + '\')" style="border:none;background:#064e3b;color:#6ee7b7;padding:9px 6px;font-size:12px;font-weight:800;cursor:pointer;">⬇️ ' + dlTxt + "</button>" +
          "</div>" +
          adminDriveRow +
        "</div>"
      );
    }).join("");
  }

  function renderPyqModal() {
    var tEl = document.getElementById("portal-modal-title");
    var bEl = document.getElementById("portal-modal-body");
    if (!tEl || !bEl) return;

    var countAll = ALL_CHAPTERS.length;
    var countBio = ALL_CHAPTERS.filter(function (x) { return x.s === "biology"; }).length;
    var countChem = ALL_CHAPTERS.filter(function (x) { return x.s === "chemistry"; }).length;
    var countPhy = ALL_CHAPTERS.filter(function (x) { return x.s === "physics"; }).length;

    tEl.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;padding-right:6px;">' +
        '<span>' + (lang === "en" ? ("📚 All NEET Chapters (" + countAll + ")") : ("📚 सभी NEET अध्याय (" + countAll + ")")) + "</span>" +
        '<div style="display:flex;gap:5px;align-items:center;">' +
          '<button onclick="NEETAllChapters.toggleAdminBar()" style="background:' + (adminUnlocked ? "#064e3b" : "#1e293b") + ";border:1px solid " + (adminUnlocked ? "#2dd4bf" : "#475569") + ";color:" + (adminUnlocked ? "#6ee7b7" : "#cbd5e1") + ';padding:4px 8px;border-radius:99px;font-size:10.5px;font-weight:800;cursor:pointer;">' +
            (adminUnlocked ? "🔓 Admin ON" : "🔐 Admin Key") +
          "</button>" +
          '<button onclick="NEETAllChapters.toggleLang()" style="background:#78350f;border:1px solid #f59e0b;color:#fde68a;padding:4px 8px;border-radius:99px;font-size:10.5px;font-weight:800;cursor:pointer;">🌐 ' +
            (lang === "en" ? "हिंदी" : "EN") +
          "</button>" +
        "</div>" +
      "</div>";

    var adminUnlockPanel = "";
    if (!adminUnlocked) {
      adminUnlockPanel =
        '<div id="chapter-admin-key-box" style="display:none;background:#090f1d;border:1px solid #38bdf8;border-radius:10px;padding:9px;margin-bottom:8px;">' +
          '<div style="font-size:11.5px;color:#7dd3fc;margin-bottom:6px;font-weight:700;">' +
            (lang === "en" ? "Enter Admin Key to attach Drive links under any chapter:" : "किसी भी चैप्टर के नीचे Drive लिंक जोड़ने के लिए Admin Key डालें:") +
          "</div>" +
          '<div style="display:flex;gap:6px;">' +
            '<input id="ch-admin-key-input" type="password" placeholder="Admin Key" style="flex:1;padding:7px 9px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:12px;" />' +
            '<button onclick="NEETAllChapters.verifyAdminKey()" style="padding:7px 11px;border-radius:8px;border:1px solid #38bdf8;background:#0c4a6e;color:#fff;font-size:11.5px;font-weight:800;cursor:pointer;">Unlock</button>' +
          "</div>" +
          '<div id="ch-admin-key-msg" style="font-size:11px;color:#fb7185;margin-top:4px;"></div>' +
        "</div>";
    }

    bEl.innerHTML =
      adminUnlockPanel +
      '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px;">' +
        '<button onclick="NEETAllChapters.setSub(\'all\')" style="padding:7px 3px;border-radius:8px;border:1px solid ' + (activeSub === "all" ? "#38bdf8" : "#334155") + ";background:" + (activeSub === "all" ? "#0c4a6e" : "#0f172a") + ";color:" + (activeSub === "all" ? "#7dd3fc" : "#94a3b8") + ';font-size:10.5px;font-weight:800;cursor:pointer;">All (' + countAll + ")</button>" +
        '<button onclick="NEETAllChapters.setSub(\'biology\')" style="padding:7px 3px;border-radius:8px;border:1px solid ' + (activeSub === "biology" ? "#38bdf8" : "#334155") + ";background:" + (activeSub === "biology" ? "#0c4a6e" : "#0f172a") + ";color:" + (activeSub === "biology" ? "#7dd3fc" : "#94a3b8") + ';font-size:10.5px;font-weight:800;cursor:pointer;">🌿 Bio (' + countBio + ")</button>" +
        '<button onclick="NEETAllChapters.setSub(\'chemistry\')" style="padding:7px 3px;border-radius:8px;border:1px solid ' + (activeSub === "chemistry" ? "#38bdf8" : "#334155") + ";background:" + (activeSub === "chemistry" ? "#0c4a6e" : "#0f172a") + ";color:" + (activeSub === "chemistry" ? "#7dd3fc" : "#94a3b8") + ';font-size:10.5px;font-weight:800;cursor:pointer;">⚗️ Chem (' + countChem + ")</button>" +
        '<button onclick="NEETAllChapters.setSub(\'physics\')" style="padding:7px 3px;border-radius:8px;border:1px solid ' + (activeSub === "physics" ? "#38bdf8" : "#334155") + ";background:" + (activeSub === "physics" ? "#0c4a6e" : "#0f172a") + ";color:" + (activeSub === "physics" ? "#7dd3fc" : "#94a3b8") + ';font-size:10.5px;font-weight:800;cursor:pointer;">⚛️ Phy (' + countPhy + ")</button>" +
      "</div>" +
      '<input value="' + searchQ.replace(/"/g, "&quot;") + '" oninput="NEETAllChapters.search(this.value)" placeholder="' +
        (lang === "en" ? "🔍 Search chapter name..." : "🔍 अध्याय का नाम खोजें...") +
      '" style="width:100%;padding:8px 10px;border-radius:9px;border:1px solid #334155;background:#020617;color:#fff;font-size:12px;margin-bottom:8px;" />' +
      '<div id="all-neet-chapters-list" style="max-height:48vh;overflow-y:auto;"></div>';

    renderChapterList();
  }

  window.NEETAllChapters = {
    toggleLang: function () {
      lang = lang === "en" ? "hi" : "en";
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
      renderPyqModal();
    },
    setSub: function (s) {
      activeSub = s;
      renderPyqModal();
    },
    search: function (v) {
      searchQ = v || "";
      renderChapterList();
    },
    toggleAdminBar: function () {
      if (adminUnlocked) {
        adminUnlocked = false;
        renderPyqModal();
        return;
      }
      var box = document.getElementById("chapter-admin-key-box");
      if (box) {
        box.style.display = box.style.display === "none" ? "block" : "none";
      }
    },
    verifyAdminKey: async function () {
      var inp = document.getElementById("ch-admin-key-input");
      var msg = document.getElementById("ch-admin-key-msg");
      var val = inp ? inp.value.trim() : "";
      if (!val) return;

      var storedHash = localStorage.getItem("neet_portal_admin_hash_v1");
      var fallbackHash = "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4";
      var target = storedHash || fallbackHash;
      var enteredHash = await sha256Hex(val);

      if (enteredHash === target) {
        if (!storedHash) localStorage.setItem("neet_portal_admin_hash_v1", enteredHash);
        adminUnlocked = true;
        renderPyqModal();
      } else if (msg) {
        msg.textContent = lang === "en" ? "Invalid Admin Key." : "गलत Admin Key।";
      }
    },
    saveLink: function (chId) {
      var inp = document.getElementById("drv-inp-" + chId);
      if (!inp) return;
      var map = getDriveLinks();
      var cleaned = inp.value.trim();
      if (cleaned) map[chId] = cleaned;
      else delete map[chId];
      saveDriveLinks(map);
      renderChapterList();
    },
    view: function (chId) {
      var ch = ALL_CHAPTERS.find(function (x) { return x.id === chId; });
      if (!ch) return;
      var links = getDriveLinks();
      var driveUrl = links[chId];
      var title = lang === "en" ? ch.en : ch.hi;

      if (driveUrl) {
        document.getElementById("portal-modal-title").textContent = "📄 " + title;
        document.getElementById("portal-modal-body").innerHTML =
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;">' +
            '<button onclick="NEETPortal.open(\'pyq\')" style="padding:6px 10px;border:1px solid #475569;background:#1e293b;color:#f8fafc;font-size:11px;font-weight:700;cursor:pointer;">← Back</button>' +
            '<a href="' + driveUrl + '" target="_blank" rel="noopener" style="padding:6px 10px;border-radius:8px;border:1px solid #f59e0b;background:#78350f;color:#fde68a;font-size:11px;font-weight:800;text-decoration:none;">Open in Drive ↗</a>' +
          "</div>" +
          '<iframe src="' + toPreviewUrl(driveUrl) + '" style="width:100%;height:56vh;border:1px solid #38bdf8;border-radius:10px;background:#020617;"></iframe>';
        return;
      }

      document.getElementById("portal-modal-title").textContent = "👁️ " + title;
      document.getElementById("portal-modal-body").innerHTML =
        '<div style="background:#0f172a;border:1px solid #38bdf8;border-radius:12px;padding:12px;margin-bottom:10px;">' +
          '<div style="font-size:14px;font-weight:800;color:#38bdf8;">' + ch.en + " (" + ch.hi + ")</div>" +
          '<div style="font-size:12px;color:#cbd5e1;margin-top:4px;">Class ' + ch.c + " • " + ch.q + " PYQs</div>" +
        "</div>" +
        '<button onclick="if(window.NEETPYQEngine)NEETPYQEngine.start(\'' + ch.s + '\')" style="width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #2dd4bf;background:#064e3b;color:#6ee7b7;font-weight:800;cursor:pointer;">🚀 ' +
          (lang === "en" ? "Start Practice Quiz" : "प्रैक्टिस क्विज़ शुरू करें") +
        "</button>" +
        '<button onclick="NEETPortal.open(\'pyq\')" style="width:100%;padding:8px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#f8fafc;font-weight:700;cursor:pointer;">← ' +
          (lang === "en" ? "Back to Chapters" : "वापस जाएं") +
        "</button>";
    },
    download: function (chId) {
      var ch = ALL_CHAPTERS.find(function (x) { return x.id === chId; });
      if (!ch) return;
      var links = getDriveLinks();
      var driveUrl = links[chId];
      if (driveUrl) {
        window.open(toDownloadUrl(driveUrl), "_blank", "noopener");
        return;
      }
      var txt = "NEET PYQ\nChapter: " + ch.en + " (" + ch.hi + ")\nSubject: " + ch.s.toUpperCase() + "\nClass: " + ch.c + "\nQuestions: " + ch.q;
      var blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = ch.en.replace(/[^a-z0-9]/gi, "_") + "_PYQ.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  };

  window.NEETPortal.registerModal("pyq", function () {
    setTimeout(renderPyqModal, 15);
    return {
      title: lang === "en" ? "📚 All NEET Chapters" : "📚 सभी NEET अध्याय",
      html: '<div id="all-neet-chapters-list">Loading...</div>'
    };
  });
})();
