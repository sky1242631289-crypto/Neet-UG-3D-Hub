/* step10_studioFormFix.js - Opens Add Topic/Test/Note form directly inside Studio panel reliably */
(function () {
  var STORE_KEY = "neet_portal_custom_items_v1";

  function readStore() {
    try {
      var d = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return {
        chapters: Array.isArray(d.chapters) ? d.chapters : [],
        tests: Array.isArray(d.tests) ? d.tests : [],
        notes: Array.isArray(d.notes) ? d.notes : [],
        syllabus: Array.isArray(d.syllabus) ? d.syllabus : []
      };
    } catch (e) {
      return { chapters: [], tests: [], notes: [], syllabus: [] };
    }
  }

  function writeStore(d) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(d));
    } catch (e) {}
  }

  function openInlineForm() {
    var studioPanel = document.getElementById("live-studio-panel");
    var host = studioPanel || document.body;
    if (!host) return;

    var old = document.getElementById("studio-inline-add-form");
    if (old) old.remove();

    var formBox = document.createElement("div");
    formBox.id = "studio-inline-add-form";
    formBox.style.cssText =
      "background:#050b18;border:1.5px solid #38bdf8;border-radius:12px;padding:10px;margin-top:8px;margin-bottom:8px;";

    formBox.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">' +
        '<span style="font-size:12px;font-weight:800;color:#7dd3fc;">➕ Add Topic / Test / Note</span>' +
        '<button type="button" id="st-inline-close" style="border:none;background:transparent;color:#fb7185;font-size:13px;font-weight:800;cursor:pointer;">✕</button>' +
      "</div>" +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">' +
        '<select id="st-in-sec" style="padding:7px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:11.5px;">' +
          '<option value="chapters">📚 Chapter / PYQ</option>' +
          '<option value="tests">⏱️ Mock Test</option>' +
          '<option value="notes">📝 Short Notes / PDF</option>' +
          '<option value="syllabus">🎯 High-Weightage</option>' +
        "</select>" +
        '<select id="st-in-sub" style="padding:7px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:11.5px;">' +
          '<option value="biology">🌿 Biology</option>' +
          '<option value="chemistry">⚗️ Chemistry</option>' +
          '<option value="physics">⚛️ Physics</option>' +
        "</select>" +
      "</div>" +
      '<input id="st-in-en" type="text" placeholder="Title (English) *" style="width:100%;padding:7px 9px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:11.5px;margin-bottom:6px;" />' +
      '<input id="st-in-hi" type="text" placeholder="शीर्षक (हिंदी - वैकल्पिक)" style="width:100%;padding:7px 9px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:11.5px;margin-bottom:6px;" />' +
      '<input id="st-in-drv" type="text" placeholder="Google Drive Link (वैकल्पिक)" style="width:100%;padding:7px 9px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:11.5px;margin-bottom:7px;" />' +
      '<button type="button" id="st-in-save" style="width:100%;padding:8px;border-radius:9px;border:1px solid #2dd4bf;background:#064e3b;color:#6ee7b7;font-size:12px;font-weight:800;cursor:pointer;">💾 Save Item</button>' +
      '<div id="st-in-msg" style="font-size:11px;color:#2dd4bf;margin-top:5px;"></div>';

    if (studioPanel) {
      studioPanel.prepend(formBox);
    } else {
      formBox.style.position = "fixed";
      formBox.style.bottom = "80px";
      formBox.style.left = "12px";
      formBox.style.right = "12px";
      formBox.style.zIndex = "90";
      document.body.appendChild(formBox);
    }

    document.getElementById("st-inline-close").onclick = function () {
      formBox.remove();
    };

    document.getElementById("st-in-save").onclick = function () {
      var titleEn = (document.getElementById("st-in-en").value || "").trim();
      var msgEl = document.getElementById("st-in-msg");
      if (!titleEn) {
        if (msgEl) {
          msgEl.style.color = "#fb7185";
          msgEl.textContent = "कृपया English Title लिखें।";
        }
        return;
      }

      var sec = document.getElementById("st-in-sec").value || "chapters";
      var sub = document.getElementById("st-in-sub").value || "biology";
      var titleHi = (document.getElementById("st-in-hi").value || "").trim();
      var driveUrl = (document.getElementById("st-in-drv").value || "").trim();

      var store = readStore();
      store[sec].unshift({
        id: "itm_" + Date.now(),
        sub: sub,
        cls: "11/12",
        titleEn: titleEn,
        titleHi: titleHi,
        driveUrl: driveUrl,
        meta: "Added via Studio"
      });
      writeStore(store);

      if (msgEl) {
        msgEl.style.color = "#6ee7b7";
        msgEl.textContent = "✓ सेव हो गया! संबंधित सेक्शन में जुड़ गया है।";
      }
      document.getElementById("st-in-en").value = "";
      document.getElementById("st-in-hi").value = "";
      document.getElementById("st-in-drv").value = "";

      if (window.NEETPortal && (sec === "chapters" || sec === "tests" || sec === "notes")) {
        var mapSec = { chapters: "pyq", tests: "test", notes: "notes" };
        setTimeout(function () {
          window.NEETPortal.open(mapSec[sec]);
        }, 120);
      }
    };
  }

  // Intercept click on any button containing "Add Topic/Test/Note"
  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!btn) return;
    var txt = (btn.textContent || "").replace(/\s+/g, " ").trim();
    if (txt.indexOf("Add Topic/Test/Note") !== -1) {
      e.preventDefault();
      e.stopPropagation();
      openInlineForm();
    }
  }, true);
})();
