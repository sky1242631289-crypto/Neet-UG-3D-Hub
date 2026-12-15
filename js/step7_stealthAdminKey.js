/* step7_stealthAdminKey.js - Strictly hides Admin button inside Chapter-wise PYQ modal */
(function () {
  if (!window.NEETPortal) return;

  var secretTaps = 0;
  var secretTimer = null;

  async function hashKey(val) {
    var data = new TextEncoder().encode(String(val));
    var digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function scrubAdminButtons() {
    var modal = document.getElementById("portal-modal");
    if (!modal || !modal.classList.contains("open")) return;

    var titleEl = document.getElementById("portal-modal-title");
    if (!titleEl) return;

    // Remove or hide any Admin / Unlock button inside modal header
    var buttons = titleEl.querySelectorAll("button");
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      var txt = (b.textContent || "").toLowerCase();
      if (txt.indexOf("admin") !== -1 || txt.indexOf("unlock") !== -1 || txt.indexOf("🔓") !== -1 || txt.indexOf("🔐") !== -1) {
        b.style.setProperty("display", "none", "important");
        b.remove();
      }
    }

    if (!titleEl.dataset.stealthTapBound) {
      titleEl.dataset.stealthTapBound = "1";
      titleEl.addEventListener("click", function (e) {
        if (e.target && e.target.tagName === "BUTTON") return;
        secretTaps++;
        clearTimeout(secretTimer);
        secretTimer = setTimeout(function () { secretTaps = 0; }, 1400);
        if (secretTaps >= 5) {
          secretTaps = 0;
          toggleStealthVault();
        }
      });
    }
  }

  function toggleStealthVault() {
    var bodyEl = document.getElementById("portal-modal-body");
    if (!bodyEl) return;

    var box = document.getElementById("stealth-admin-vault-box");
    if (!box) {
      box = document.createElement("div");
      box.id = "stealth-admin-vault-box";
      box.style.cssText = "display:block;background:#090f1d;border:1px solid #2dd4bf;border-radius:10px;padding:9px;margin-bottom:8px;";
      box.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
          '<span style="font-size:11px;color:#2dd4bf;font-weight:800;">🔐 Vault Access</span>' +
          '<button id="stealth-close-vault" style="border:none;background:transparent;color:#94a3b8;font-size:12px;cursor:pointer;">✕</button>' +
        "</div>" +
        '<div style="display:flex;gap:6px;">' +
          '<input id="stealth-key-input" type="password" autocomplete="off" placeholder="Enter Admin Key" style="flex:1;padding:7px 9px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff;font-size:12px;" />' +
          '<button id="stealth-key-submit" style="padding:7px 11px;border-radius:8px;border:1px solid #2dd4bf;background:#064e3b;color:#6ee7b7;font-size:11.5px;font-weight:800;cursor:pointer;">Unlock</button>' +
        "</div>" +
        '<div id="stealth-key-status" style="font-size:11px;color:#fb7185;margin-top:4px;"></div>';

      bodyEl.prepend(box);

      document.getElementById("stealth-close-vault").onclick = function () {
        box.style.display = "none";
      };

      document.getElementById("stealth-key-submit").onclick = async function () {
        var inp = document.getElementById("stealth-key-input");
        var st = document.getElementById("stealth-key-status");
        var raw = inp ? inp.value.trim() : "";
        if (!raw) return;

        var stored = localStorage.getItem("neet_portal_admin_hash_v1");
        var fallback = "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4";
        var target = stored || fallback;
        var entered = await hashKey(raw);

        if (entered === target) {
          if (!stored) localStorage.setItem("neet_portal_admin_hash_v1", entered);
          if (window.NEETAllChapters && typeof window.NEETAllChapters.toggleAdminBar === "function") {
            window.NEETAllChapters.toggleAdminBar();
          }
          box.style.display = "none";
        } else if (st) {
          st.textContent = "Invalid key.";
        }
      };
    } else {
      box.style.display = box.style.display === "none" ? "block" : "none";
    }
  }

  // Watch modal changes continuously so Admin button never reappears on tab/language switch
  var modalBody = document.getElementById("portal-modal-body");
  if (modalBody && typeof MutationObserver !== "undefined") {
    var obs = new MutationObserver(function () {
      scrubAdminButtons();
    });
    obs.observe(modalBody, { childList: true, subtree: true });
  }

  var origOpen = window.NEETPortal.open;
  window.NEETPortal.open = function (key) {
    origOpen.call(window.NEETPortal, key);
    setTimeout(scrubAdminButtons, 20);
    setTimeout(scrubAdminButtons, 120);
  };
})();
