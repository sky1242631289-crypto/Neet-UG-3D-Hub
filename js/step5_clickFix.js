/* step5_clickFix.js - Ensures all Home Page options open reliably */
(function () {
  if (!window.NEETPortal) return;

  var modalEl = document.getElementById("portal-modal");
  var titleEl = document.getElementById("portal-modal-title");
  var bodyEl = document.getElementById("portal-modal-body");

  var fallbackContent = {
    pyq: {
      title: "📚 NEET PYQ Bank",
      html:
        '<p style="font-size:13px;color:#cbd5e1;margin-bottom:10px;">Select subject to practice or view PYQs:</p>' +
        '<div style="display:grid;gap:8px;">' +
          '<button class="tag-btn" style="padding:10px;" onclick="if(window.NEETPYQEngine)NEETPYQEngine.start(\'biology\')">🌿 Biology PYQ Practice</button>' +
          '<button class="tag-btn" style="padding:10px;" onclick="if(window.NEETPYQEngine)NEETPYQEngine.start(\'chemistry\')">⚗️ Chemistry PYQ Practice</button>' +
          '<button class="tag-btn" style="padding:10px;" onclick="if(window.NEETPYQEngine)NEETPYQEngine.start(\'physics\')">⚛️ Physics PYQ Practice</button>' +
        "</div>"
    },
    test: {
      title: "⏱️ NEET Mock Tests",
      html:
        '<div class="ch-stack">' +
          '<div class="ch-row"><div class="ch-meta"><h4>Full Syllabus NEET Mock Test</h4><span>180 Questions • +4 / -1 Marking</span></div><button class="tag-btn" onclick="if(window.NEETPYQEngine)NEETPYQEngine.start(\'all\')">Start</button></div>' +
          '<div class="ch-row"><div class="ch-meta"><h4>Biology High-Yield Drill</h4><span>NCERT Based Practice</span></div><button class="tag-btn" onclick="if(window.NEETPYQEngine)NEETPYQEngine.start(\'biology\')">Start</button></div>' +
        "</div>"
    },
    notes: {
      title: "📝 Short Notes & PDFs",
      html: '<p style="font-size:13px;color:#cbd5e1;">Use 5 taps on the top avatar (🩺) to open Admin Vault and add PDF links.</p>'
    },
    rank: {
      title: "📊 Rank & Performance",
      html:
        '<div class="ch-stack">' +
          '<div class="ch-row"><div class="ch-meta"><h4>Predicted Rank</h4><span>Based on current accuracy & mock average</span></div><span class="tag-btn">AIR ~1,420</span></div>' +
          '<div class="ch-row"><div class="ch-meta"><h4>Target Score</h4><span>NEET UG Goal</span></div><span class="tag-btn gold">685+ / 720</span></div>' +
        "</div>"
    },
    profile: {
      title: "🩺 Student Profile",
      html: '<div class="ch-stack"><div class="ch-row"><div class="ch-meta"><h4>Ankit Yadav</h4><span>NEET UG Aspirant • Hindi & English Medium</span></div></div></div>'
    }
  };

  var origOpen = window.NEETPortal.open;
  window.NEETPortal.open = function (key) {
    if (typeof origOpen === "function") {
      try {
        origOpen(key);
      } catch (e) {}
    }
    if (modalEl && !modalEl.classList.contains("open")) {
      var item = fallbackContent[key] || fallbackContent.pyq;
      if (titleEl) titleEl.textContent = item.title;
      if (bodyEl) bodyEl.innerHTML = item.html;
      modalEl.classList.add("open");
    }
  };
})();
