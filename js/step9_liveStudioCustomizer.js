/* step9_liveStudioCustomizer.js - Full App & Home Page Live Customizer (Unlocked via Admin Key) */
(function () {
  if (!window.NEETPortal) return;

  var CFG_KEY = "neet_live_studio_cfg_v1";
  var TAP_TO_EDIT_ACTIVE = false;
  var ADMIN_OPEN = false;

  function defaultCfg() {
    return {
      profileName: "",
      profileTag: "",
      profileSub: "",
      rankPill: "",
      kpis: [null, null, null, null],
      labTitle: "",
      labChip: "",
      labDesc: "",
      labCta: "",
      labHref: "",
      textOverrides: {}
    };
  }

  function loadCfg() {
    try {
      var raw = localStorage.getItem(CFG_KEY);
      if (!raw) return defaultCfg();
      var p = JSON.parse(raw);
      return Object.assign(defaultCfg(), p || {});
    } catch (e) {
      return defaultCfg();
    }
  }

  function saveCfg(cfg) {
    try {
      localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
    } catch (e) {}
  }

  async function sha256(str) {
    var buf = new TextEncoder().encode(String(str));
    var dig = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(dig)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function applyHomeCustomizations() {
    var cfg = loadCfg();

    // 1. Profile capsule updates
    var h1 = document.querySelector(".user-details h1");
    if (h1 && (cfg.profileName || cfg.profileTag)) {
      var nameSpan = h1.querySelector(".studio-name-txt");
      var tagSpan = h1.querySelector(".tag-pill");
      if (!nameSpan) {
        var firstNode = h1.firstChild;
        var currentName = firstNode ? firstNode.textContent.trim() : "Ankit Yadav";
        h1.innerHTML = '<span class="studio-name-txt">' + (cfg.profileName || currentName) + '</span> <span class="tag-pill">' + (cfg.profileTag || (tagSpan ? tagSpan.textContent : "NEET UG")) + "</span>";
      } else {
        if (cfg.profileName) nameSpan.textContent = cfg.profileName;
        var tEl = h1.querySelector(".tag-pill");
        if (cfg.profileTag && tEl) tEl.textContent = cfg.profileTag;
      }
    }

    var subP = document.querySelector(".user-details p");
    if (subP && cfg.profileSub) {
      subP.textContent = cfg.profileSub;
    }

    var rankBtn = document.querySelector('.profile-controls .pill-action[onclick*="rank"]');
    if (rankBtn && cfg.rankPill) {
      rankBtn.textContent = cfg.rankPill;
    }

    // 2. KPI ribbon updates
    var kpiItems = document.querySelectorAll("#profile-kpi-ribbon .kpi-item");
    if (kpiItems && kpiItems.length && Array.isArray(cfg.kpis)) {
      for (var i = 0; i < kpiItems.length; i++) {
        var k = cfg.kpis[i];
        if (!k) continue;
        var numEl = kpiItems[i].querySelector(".kpi-num");
        var lblEl = kpiItems[i].querySelector(".kpi-lbl");
        if (numEl && k.val) numEl.textContent = k.val;
        if (lblEl && k.lbl) lblEl.textContent = k.lbl;
      }
    }

    // 3. 3D Lab showcase card updates
    var labCard = document.querySelector(".lab3d-showcase");
    if (labCard) {
      var labH2 = labCard.querySelector(".lab3d-copy h2");
      var labP = labCard.querySelector(".lab3d-copy p");
      var labBtn = labCard.querySelector(".lab3d-cta");
      if (labH2 && (cfg.labTitle || cfg.labChip)) {
        var curT = cfg.labTitle || "3D Models Lab";
        var curC = cfg.labChip || "INTERACTIVE 3D";
        labH2.innerHTML = '<span class="studio-lab-title">' + curT + '</span> <span class="lab3d-chip">' + curC + "</span>";
      }
      if (labP && cfg.labDesc) labP.textContent = cfg.labDesc;
      if (labBtn && cfg.labCta) labBtn.textContent = cfg.labCta;
      if (cfg.labHref) {
        labCard.onclick = function () { window.location.href = cfg.labHref; };
        if (labBtn) {
          labBtn.onclick = function (ev) {
            ev.stopPropagation();
            window.location.href = cfg.labHref;
          };
        }
      }
    }

    // 4. Apply any direct text overrides across visible elements
    var ov = cfg.textOverrides || {};
    var keys = Object.keys(ov);
    if (keys.length) {
      var candidates = document.querySelectorAll("h1, h2, h3, h4, p, span, button, a, .bento-badge, .kpi-lbl");
      candidates.forEach(function (el) {
        if (el.closest("#live-studio-panel, #live-studio-fab, #portal-modal")) return;
        if (el.children.length > 0 && !el.classList.contains("tag-pill") && !el.classList.contains("lab3d-chip")) return;
        var origKey = el.dataset.origTxt || el.textContent.trim();
        if (!el.dataset.origTxt) el.dataset.origTxt = origKey;
        if (ov[origKey]) {
          el.textContent = ov[origKey];
        }
      });
    }
  }

  function enableTapToEditListeners() {
    document.addEventListener("click", function (e) {
      if (!TAP_TO_EDIT_ACTIVE || !ADMIN_OPEN) return;
      var target = e.target;
      if (!target || target.closest("#live-studio-panel, #live-studio-fab")) return;

      // Only edit leaf-ish text nodes cleanly
      if (target.children.length > 0 && target.tagName !== "BUTTON") return;

      e.preventDefault();
      e.stopPropagation();

      var current = target.textContent.trim();
      var nextVal = prompt("नया नाम / टेक्स्ट लिखें (Edit Text):", current);
      if (nextVal === null) return;

      var trimmed = nextVal.trim();
      if (!trimmed) return;

      var cfg = loadCfg();
      var baseKey = target.dataset.origTxt || current;
      if (!target.dataset.origTxt) target.dataset.origTxt = baseKey;
      cfg.textOverrides[baseKey] = trimmed;
      saveCfg(cfg);
      target.textContent = trimmed;
    }, true);
  }

  function buildStudioPanelHtml() {
    var cfg = loadCfg();
    var k0 = (cfg.kpis && cfg.kpis[0]) || { val: "", lbl: "" };
    var k1 = (cfg.kpis && cfg.kpis[1]) || { val: "", lbl: "" };
    var k2 = (cfg.kpis && cfg.kpis[2]) || { val: "", lbl: "" };
    var k3 = (cfg.kpis && cfg.kpis[3]) || { val: "", lbl: "" };

    return (
      '<div id="live-studio-panel" style="position:fixed;bottom:76px;right:12px;left:12px;max-width:520px;margin:0 auto;background:#090f1e;border:1.5px solid #2dd4bf;border-radius:18px;padding:14px;z-index:80;max-height:74vh;overflow-y:auto;box-shadow:0 20px 50px rgba(0,0,0,0.9);">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(148,163,184,0.2);padding-bottom:8px;margin-bottom:10px;">' +
          '<span style="font-size:13px;font-weight:900;color:#2dd4bf;">🛠️ App & Home Live Customizer</span>' +
          '<button onclick="NEETLiveStudio.closePanel()" style="border:1px solid #fb7185;background:rgba(251,113,133,0.15);color:#fb7185;border-radius:8px;padding:3px 9px;font-size:11px;font-weight:800;cursor:pointer;">✕</button>' +
        "</div>" +

        '<button onclick="NEETLiveStudio.toggleTapEdit()" style="width:100%;padding:9px;margin-bottom:10px;border-radius:10px;border:1px solid ' + (TAP_TO_EDIT_ACTIVE ? "#fbbf24" : "#38bdf8") + ";background:" + (TAP_TO_EDIT_ACTIVE ? "rgba(251,191,36,0.2)" : "rgba(56,189,248,0.15)") + ";color:" + (TAP_TO_EDIT_ACTIVE ? "#fde68a" : "#7dd3fc") + ';font-size:12px;font-weight:800;cursor:pointer;">' +
          (TAP_TO_EDIT_ACTIVE ? "✏️ Tap-to-Edit ON (ऐप में किसी भी टेक्स्ट पर टैप करें)" : "✏️ Tap-to-Edit OFF (चालू करने के लिए दबाएं)") +
        "</button>" +

        '<div style="font-size:11px;font-weight:800;color:#94a3b8;margin-bottom:5px;">HOME PROFILE & TARGET</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">' +
          '<input id="st-prof-name" value="' + (cfg.profileName || "").replace(/"/g, "&quot;") + '" placeholder="Student Name" style="padding:7px 9px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11.5px;" />' +
          '<input id="st-prof-tag" value="' + (cfg.profileTag || "").replace(/"/g, "&quot;") + '" placeholder="Badge e.g. NEET UG" style="padding:7px 9px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11.5px;" />' +
        "</div>" +
        '<input id="st-prof-sub" value="' + (cfg.profileSub || "").replace(/"/g, "&quot;") + '" placeholder="Subtitle e.g. 🎯 Target: 685+ / 720 • Hindi & English" style="width:100%;padding:7px 9px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11.5px;margin-bottom:8px;" />' +

        '<div style="font-size:11px;font-weight:800;color:#94a3b8;margin-bottom:5px;">HOME KPI CARDS (4 BOXES)</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">' +
          '<input id="st-k0-v" value="' + (k0.val || "").replace(/"/g, "&quot;") + '" placeholder="KPI 1 Value" style="padding:6px 8px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11px;" />' +
          '<input id="st-k0-l" value="' + (k0.lbl || "").replace(/"/g, "&quot;") + '" placeholder="KPI 1 Label" style="padding:6px 8px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11px;" />' +
          '<input id="st-k1-v" value="' + (k1.val || "").replace(/"/g, "&quot;") + '" placeholder="KPI 2 Value" style="padding:6px 8px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11px;" />' +
          '<input id="st-k1-l" value="' + (k1.lbl || "").replace(/"/g, "&quot;") + '" placeholder="KPI 2 Label" style="padding:6px 8px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11px;" />' +
          '<input id="st-k2-v" value="' + (k2.val || "").replace(/"/g, "&quot;") + '" placeholder="KPI 3 Value" style="padding:6px 8px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11px;" />' +
          '<input id="st-k2-l" value="' + (k2.lbl || "").replace(/"/g, "&quot;") + '" placeholder="KPI 3 Label" style="padding:6px 8px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11px;" />' +
          '<input id="st-k3-v" value="' + (k3.val || "").replace(/"/g, "&quot;") + '" placeholder="KPI 4 Value" style="padding:6px 8px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11px;" />' +
          '<input id="st-k3-l" value="' + (k3.lbl || "").replace(/"/g, "&quot;") + '" placeholder="KPI 4 Label" style="padding:6px 8px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11px;" />' +
        "</div>" +

        '<div style="font-size:11px;font-weight:800;color:#94a3b8;margin-bottom:5px;">3D LAB CARD / FILE LINK</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">' +
          '<input id="st-lab-t" value="' + (cfg.labTitle || "").replace(/"/g, "&quot;") + '" placeholder="3D Card Title" style="padding:7px 9px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11.5px;" />' +
          '<input id="st-lab-c" value="' + (cfg.labCta || "").replace(/"/g, "&quot;") + '" placeholder="Button Text" style="padding:7px 9px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11.5px;" />' +
        "</div>" +
        '<input id="st-lab-d" value="' + (cfg.labDesc || "").replace(/"/g, "&quot;") + '" placeholder="3D Card Description" style="width:100%;padding:7px 9px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11.5px;margin-bottom:6px;" />' +
        '<input id="st-lab-h" value="' + (cfg.labHref || "").replace(/"/g, "&quot;") + '" placeholder="Target HTML/URL (default: lab3d.html)" style="width:100%;padding:7px 9px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:11.5px;margin-bottom:10px;" />' +

        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">' +
          '<button onclick="NEETLiveStudio.saveAll()" style="padding:9px;border-radius:10px;border:1px solid #2dd4bf;background:#064e3b;color:#6ee7b7;font-size:12px;font-weight:800;cursor:pointer;">💾 Save Home Changes</button>' +
          '<button onclick="if(window.NEETCustomAdder)NEETCustomAdder.openAdder(\'chapters\')" style="padding:9px;border-radius:10px;border:1px solid #38bdf8;background:#0c4a6e;color:#7dd3fc;font-size:12px;font-weight:800;cursor:pointer;">➕ Add Topic/Test/Note</button>' +
        "</div>" +

        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
          '<button onclick="NEETLiveStudio.exportBackup()" style="padding:7px;border-radius:9px;border:1px solid #475569;background:#1e293b;color:#e2e8f0;font-size:11px;font-weight:700;cursor:pointer;">📋 Copy Backup JSON</button>' +
          '<button onclick="NEETLiveStudio.resetAll()" style="padding:7px;border-radius:9px;border:1px solid #fb7185;background:rgba(251,113,133,0.12);color:#fda4af;font-size:11px;font-weight:700;cursor:pointer;">♻️ Reset Customizations</button>' +
        "</div>" +
      "</div>"
    );
  }

  function showFabBadge() {
    if (document.getElementById("live-studio-fab")) return;
    var fab = document.createElement("button");
    fab.id = "live-studio-fab";
    fab.textContent = "🛠️ Studio";
    fab.style.cssText = "position:fixed;top:14px;right:14px;z-index:75;background:#064e3b;border:1.5px solid #2dd4bf;color:#6ee7b7;padding:6px 11px;border-radius:99px;font-size:11.5px;font-weight:900;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,0.65);";
    fab.onclick = function () {
      var existing = document.getElementById("live-studio-panel");
      if (existing) existing.remove();
      else document.body.insertAdjacentHTML("beforeend", buildStudioPanelHtml());
    };
    document.body.appendChild(fab);
  }

  function activateAdminMode() {
    ADMIN_OPEN = true;
    showFabBadge();
    if (!document.getElementById("live-studio-panel")) {
      document.body.insertAdjacentHTML("beforeend", buildStudioPanelHtml());
    }
  }

  // Hook into secret 5-tap on avatar or modal title so unlocking Admin Key also opens Live Studio
  var avatarTapCount = 0;
  var avatarTapTimer = null;
  var avatar = document.querySelector(".avatar-3d-cube");
  if (avatar) {
    avatar.style.cursor = "pointer";
    avatar.addEventListener("click", async function () {
      avatarTapCount++;
      clearTimeout(avatarTapTimer);
      avatarTapTimer = setTimeout(function () { avatarTapCount = 0; }, 1400);
      if (avatarTapCount >= 5) {
        avatarTapCount = 0;
        var entered = prompt("Admin Key:");
        if (!entered) return;
        var stored = localStorage.getItem("neet_portal_admin_hash_v1");
        var fallback = "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4";
        var h = await sha256(entered.trim());
        if (h === (stored || fallback)) {
          if (!stored) localStorage.setItem("neet_portal_admin_hash_v1", h);
          activateAdminMode();
        } else {
          alert("Invalid key.");
        }
      }
    });
  }

  // Also detect when stealth vault unlock button is clicked
  document.addEventListener("click", async function (e) {
    if (e.target && e.target.id === "stealth-key-submit") {
      var inp = document.getElementById("stealth-key-input");
      if (!inp || !inp.value.trim()) return;
      var stored = localStorage.getItem("neet_portal_admin_hash_v1");
      var fallback = "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4";
      var h = await sha256(inp.value.trim());
      if (h === (stored || fallback)) {
        setTimeout(activateAdminMode, 120);
      }
    }
  }, true);

  window.NEETLiveStudio = {
    openPanel: function () {
      activateAdminMode();
    },
    closePanel: function () {
      TAP_TO_EDIT_ACTIVE = false;
      var p = document.getElementById("live-studio-panel");
      if (p) p.remove();
    },
    toggleTapEdit: function () {
      TAP_TO_EDIT_ACTIVE = !TAP_TO_EDIT_ACTIVE;
      var p = document.getElementById("live-studio-panel");
      if (p) p.remove();
      document.body.insertAdjacentHTML("beforeend", buildStudioPanelHtml());
    },
    saveAll: function () {
      var cfg = loadCfg();
      cfg.profileName = (document.getElementById("st-prof-name").value || "").trim();
      cfg.profileTag = (document.getElementById("st-prof-tag").value || "").trim();
      cfg.profileSub = (document.getElementById("st-prof-sub").value || "").trim();

      cfg.kpis = [
        { val: (document.getElementById("st-k0-v").value || "").trim(), lbl: (document.getElementById("st-k0-l").value || "").trim() },
        { val: (document.getElementById("st-k1-v").value || "").trim(), lbl: (document.getElementById("st-k1-l").value || "").trim() },
        { val: (document.getElementById("st-k2-v").value || "").trim(), lbl: (document.getElementById("st-k2-l").value || "").trim() },
        { val: (document.getElementById("st-k3-v").value || "").trim(), lbl: (document.getElementById("st-k3-l").value || "").trim() }
      ];

      cfg.labTitle = (document.getElementById("st-lab-t").value || "").trim();
      cfg.labCta = (document.getElementById("st-lab-c").value || "").trim();
      cfg.labDesc = (document.getElementById("st-lab-d").value || "").trim();
      cfg.labHref = (document.getElementById("st-lab-h").value || "").trim();

      saveCfg(cfg);
      applyHomeCustomizations();
      alert("Saved!");
    },
    exportBackup: function () {
      var dump = JSON.stringify({
        studio: loadCfg(),
        customItems: JSON.parse(localStorage.getItem("neet_portal_custom_items_v1") || "{}"),
        driveLinks: JSON.parse(localStorage.getItem("neet_chapter_drive_links_v1") || "{}")
      }, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(dump).catch(function () {});
      }
      prompt("Backup JSON:", dump);
    },
    resetAll: function () {
      localStorage.removeItem(CFG_KEY);
      localStorage.removeItem("neet_portal_custom_items_v1");
      localStorage.removeItem("neet_chapter_drive_links_v1");
      location.reload();
    }
  };

  enableTapToEditListeners();
  applyHomeCustomizations();
})();
