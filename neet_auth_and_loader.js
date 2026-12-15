(function () {
  var AUTH_KEY = "neet_portal_auth_session_v1";

  function getSession() {
    try {
      var raw = localStorage.getItem(AUTH_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function setSession(sess) {
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(sess));
      try {
        var cfg = JSON.parse(localStorage.getItem("neet_live_studio_cfg_v1") || "{}");
        if (sess && sess.name) cfg.studentName = sess.name;
        if (sess && sess.email) cfg.studentEmail = sess.email;
        localStorage.setItem("neet_live_studio_cfg_v1", JSON.stringify(cfg));
      } catch (err) {}
    } catch (e) {}
  }

  function removeGate() {
    var g = document.getElementById("neet-auth-gate");
    if (g) g.remove();
    var oldChip = document.getElementById("neet-reopen-auth-chip");
    if (oldChip) oldChip.remove();
  }

  function ensureAnimStyles() {
    if (document.getElementById("neet-anim-styles")) return;
    var st = document.createElement("style");
    st.id = "neet-anim-styles";
    st.textContent =
      "@keyframes neetSpin{0%{transform:rotate(0deg);}100%{transform:rotate(360deg);}}" +
      "@keyframes neetPulse{0%,100%{opacity:0.55;}50%{opacity:1;}}" +
      ".neet-spinner{width:18px;height:18px;border:2.5px solid rgba(45,212,191,0.25);border-top-color:#2dd4bf;border-radius:50%;animation:neetSpin 0.8s linear infinite;display:inline-block;flex-shrink:0;}" +
      ".neet-dl-track{width:100%;height:8px;background:#0f172a;border-radius:999px;overflow:hidden;border:1px solid #1e293b;margin-top:8px;}" +
      ".neet-dl-fill{width:0%;height:100%;background:linear-gradient(90deg,#2dd4bf,#38bdf8);border-radius:999px;transition:width 0.16s ease-out;}" +
      ".neet-profile-clickable{cursor:pointer;transition:border-color 0.2s ease,box-shadow 0.2s ease;}" +
      ".neet-profile-clickable:hover{border-color:#2dd4bf !important;box-shadow:0 0 0 1px rgba(45,212,191,0.35);}";
    document.head.appendChild(st);
  }

  function findProfileFolderCard() {
    var nodes = document.querySelectorAll("div, section, article, header");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || el.id === "neet-auth-gate" || el.id === "neet-download-anim-box") continue;
      if (el.offsetHeight < 110 || el.offsetHeight > 460) continue;
      var txt = (el.innerText || el.textContent || "");
      if (txt.indexOf("PYQS SOLVED") !== -1 && txt.indexOf("MOCK TESTS") !== -1) {
        return el;
      }
    }
    return null;
  }

  function syncProfileCardUI() {
    var sess = getSession();
    var card = findProfileFolderCard();
    if (!card) return;

    card.classList.add("neet-profile-clickable");
    card.setAttribute("title", "Tap to open Profile & Login");

    if (!card._neetBound) {
      card._neetBound = true;
      card.addEventListener("click", function (e) {
        if (e.target && e.target.closest("button, input, select, textarea, a")) return;
        showAuthGate(true);
      });
    }

    // Hide standalone top-right floating "Guest Student" pill if present inside card
    card.querySelectorAll("span, div, button, a").forEach(function (sub) {
      if (sub.children.length === 0) {
        var t = (sub.textContent || "").trim();
        if (t === "Guest Student" && sub.offsetHeight < 42) {
          sub.textContent = sess && sess.email ? sess.email : (sess && sess.name ? sess.name : "Profile Folder");
        }
      }
    });
  }

  window.triggerDownloadAnimation = function (labelText, durationMs) {
    ensureAnimStyles();
    var old = document.getElementById("neet-download-anim-box");
    if (old && old._neetInterval) clearInterval(old._neetInterval);
    if (old) old.remove();

    var totalDuration = durationMs || 4500;
    var box = document.createElement("div");
    box.id = "neet-download-anim-box";
    box.style.cssText =
      "position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:1000000;width:92%;max-width:390px;" +
      "background:rgba(8,17,34,0.97);border:1.5px solid #38bdf8;border-radius:14px;padding:12px 14px;color:#f8fafc;" +
      "box-shadow:0 14px 36px rgba(0,0,0,0.65);backdrop-filter:blur(10px);";

    box.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
        '<div style="display:flex;align-items:center;gap:10px;min-width:0;">' +
          '<span class="neet-spinner" id="neet-dl-spin"></span>' +
          '<div style="font-size:12.5px;font-weight:800;color:#7dd3fc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' +
            (labelText || "Downloading file...") +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">' +
          '<span id="neet-dl-pct" style="font-size:12.5px;font-weight:900;color:#2dd4bf;">0%</span>' +
          '<button type="button" id="neet-dl-hide" style="background:transparent;border:none;color:#94a3b8;font-size:13px;font-weight:800;cursor:pointer;">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="neet-dl-track"><div class="neet-dl-fill" id="neet-dl-bar"></div></div>' +
      '<div id="neet-dl-sub" style="font-size:11px;color:#94a3b8;margin-top:6px;animation:neetPulse 1.4s infinite;">कृपया प्रतीक्षा करें, फ़ाइल डाउनलोड हो रही है...</div>';

    document.body.appendChild(box);

    var pct = 0;
    var stepTime = 90;
    var steps = Math.max(10, Math.floor(totalDuration / stepTime));
    var inc = 100 / steps;

    var timer = setInterval(function () {
      pct = Math.min(100, pct + inc);
      var shown = Math.round(pct);
      var pctEl = document.getElementById("neet-dl-pct");
      var barEl = document.getElementById("neet-dl-bar");
      var subEl = document.getElementById("neet-dl-sub");
      var spinEl = document.getElementById("neet-dl-spin");

      if (pctEl) pctEl.textContent = shown + "%";
      if (barEl) barEl.style.width = shown + "%";

      if (shown >= 100) {
        clearInterval(timer);
        if (spinEl) spinEl.style.animation = "none";
        if (subEl) {
          subEl.style.animation = "none";
          subEl.style.color = "#6ee7b7";
          subEl.textContent = "✓ डाउनलोड पूरा हुआ (100%)";
        }
        setTimeout(function () {
          var cur = document.getElementById("neet-download-anim-box");
          if (cur) cur.remove();
        }, 700);
      }
    }, stepTime);

    box._neetInterval = timer;

    document.getElementById("neet-dl-hide").onclick = function () {
      clearInterval(timer);
      box.remove();
    };
  };

  document.addEventListener("click", function (e) {
    var target = e.target && e.target.closest ? e.target.closest("a[download], button, a") : null;
    if (!target) return;
    var txt = (target.innerText || target.textContent || "").toLowerCase();
    var href = (target.getAttribute("href") || "").toLowerCase();
    var hasDlAttr = target.hasAttribute("download");
    if (hasDlAttr || txt.indexOf("download") !== -1 || href.indexOf(".apk") !== -1 || href.indexOf(".pdf") !== -1) {
      var label = (target.innerText || target.textContent || "Downloading...").trim().slice(0, 32);
      window.triggerDownloadAnimation("⬇️ " + label, 4500);
    }
  }, true);

  function showAuthGate(forceOpen) {
    if (!document.body) return;
    ensureAnimStyles();
    syncProfileCardUI();

    var current = getSession();
    var hashForce = window.location.hash === "#login";
    if (!forceOpen && !hashForce && current) return;
    if (document.getElementById("neet-auth-gate")) return;

    var generatedOtp = "";
    var busyTimer = null;

    var overlay = document.createElement("div");
    overlay.id = "neet-auth-gate";
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:999999;background:rgba(2,6,23,0.88);" +
      "display:flex;align-items:center;justify-content:center;padding:14px;backdrop-filter:blur(6px);";

    var initName = (current && current.name) || "Ankit Yadav";
    var initEmail = (current && current.email) || "";
    var initPhone = (current && current.phone) || "";

    overlay.innerHTML =
      '<div style="width:100%;max-width:430px;background:linear-gradient(180deg,#0c182e 0%,#070e1c 100%);' +
      'border:1px solid rgba(45,212,191,0.5);border-radius:22px;padding:18px;color:#f8fafc;' +
      'box-shadow:0 24px 60px rgba(0,0,0,0.75);">' +

        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<div>' +
            '<div style="font-size:16.5px;font-weight:900;color:#2dd4bf;">📁 Student Profile &amp; Login</div>' +
            '<div style="font-size:11.5px;color:#94a3b8;margin-top:2px;">AIR #1,420 • Google Email, Mobile OTP या Optional Skip</div>' +
          '</div>' +
          '<button type="button" id="auth-skip-top" style="background:rgba(30,41,59,0.9);color:#cbd5e1;border:1px solid #334155;border-radius:10px;padding:5px 10px;font-size:11.5px;font-weight:800;cursor:pointer;">✕</button>' +
        '</div>' +

        '<input id="auth-name" type="text" value="' + initName.replace(/"/g, "&quot;") + '" placeholder="Student Name" ' +
          'style="width:100%;box-sizing:border-box;padding:9px 12px;margin-bottom:8px;border-radius:11px;background:#060c18;color:#fff;border:1px solid #24344d;font-size:13px;outline:none;" />' +

        '<input id="auth-email" type="email" value="' + initEmail.replace(/"/g, "&quot;") + '" placeholder="Google Email ID (जैसे: student@gmail.com)" ' +
          'style="width:100%;box-sizing:border-box;padding:9px 12px;margin-bottom:8px;border-radius:11px;background:#060c18;color:#fff;border:1px solid #38bdf8;font-size:13px;outline:none;" />' +

        '<div style="display:flex;gap:7px;margin-bottom:8px;">' +
          '<input id="auth-phone" type="tel" maxlength="10" value="' + initPhone.replace(/"/g, "&quot;") + '" placeholder="मोबाइल नंबर (Optional)" ' +
            'style="flex:1;min-width:0;padding:9px 12px;border-radius:11px;background:#060c18;color:#fff;border:1px solid #24344d;font-size:13px;outline:none;" />' +
          '<button type="button" id="auth-send-otp" ' +
            'style="padding:9px 12px;border-radius:11px;background:linear-gradient(135deg,#0284c7,#0d9488);color:#fff;border:none;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;">Send OTP</button>' +
        '</div>' +

        '<div id="auth-otp-row" style="display:none;gap:7px;margin-bottom:8px;">' +
          '<input id="auth-otp-input" type="text" maxlength="6" placeholder="OTP दर्ज करें" ' +
            'style="flex:1;min-width:0;padding:9px 12px;border-radius:11px;background:#060c18;color:#fff;border:1px solid #2dd4bf;font-size:13px;outline:none;" />' +
          '<button type="button" id="auth-verify-otp" ' +
            'style="padding:9px 12px;border-radius:11px;background:#10b981;color:#042f2e;border:none;font-size:12px;font-weight:900;cursor:pointer;white-space:nowrap;">Verify</button>' +
        '</div>' +

        '<div id="auth-status" style="min-height:22px;display:flex;align-items:center;gap:8px;font-size:12px;color:#fde047;margin-bottom:8px;"></div>' +

        '<button type="button" id="auth-save-profile" ' +
          'style="width:100%;padding:10px;margin-bottom:10px;border-radius:11px;background:#064e3b;color:#6ee7b7;border:1px solid #2dd4bf;font-size:12.5px;font-weight:800;cursor:pointer;">💾 Save Profile &amp; Email ID</button>' +

        '<div style="border-top:1px solid rgba(148,163,184,0.16);padding-top:10px;">' +
          '<div style="font-size:11.5px;color:#94a3b8;margin-bottom:7px;font-weight:700;">अन्य प्लेटफ़ॉर्म से लॉगिन करें:</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:7px;">' +
            '<button type="button" class="auth-provider-btn" data-provider="Google" ' +
              'style="padding:8px;border-radius:10px;background:#101d36;color:#f8fafc;border:1px solid #38bdf8;font-size:12px;font-weight:800;cursor:pointer;">🌐 Google</button>' +
            '<button type="button" class="auth-provider-btn" data-provider="Facebook" ' +
              'style="padding:8px;border-radius:10px;background:#101d36;color:#93c5fd;border:1px solid #3b82f6;font-size:12px;font-weight:800;cursor:pointer;">📘 Facebook</button>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;">' +
            '<button type="button" class="auth-provider-btn" data-provider="Instagram" ' +
              'style="padding:8px;border-radius:10px;background:#101d36;color:#f9a8d4;border:1px solid #ec4899;font-size:12px;font-weight:800;cursor:pointer;">📸 Instagram</button>' +
            '<button type="button" class="auth-provider-btn" data-provider="WhatsApp" ' +
              'style="padding:8px;border-radius:10px;background:#101d36;color:#6ee7b7;border:1px solid #10b981;font-size:12px;font-weight:800;cursor:pointer;">💬 WhatsApp</button>' +
          '</div>' +
        '</div>' +

        '<button type="button" id="auth-guest-btn" ' +
          'style="width:100%;margin-top:10px;padding:9px;border-radius:11px;background:rgba(15,23,42,0.7);color:#cbd5e1;border:1px dashed #334155;font-size:12px;font-weight:800;cursor:pointer;">' +
          'Skip / Continue Without Login (Optional)' +
        '</button>' +
      '</div>';

    document.body.appendChild(overlay);

    var statusEl = document.getElementById("auth-status");

    function setLoadingStatus(msg, color) {
      if (busyTimer) clearTimeout(busyTimer);
      statusEl.style.color = color || "#5eead4";
      statusEl.innerHTML = '<span class="neet-spinner"></span><span>' + msg + '</span>';
    }

    function setPlainStatus(msg, color) {
      if (busyTimer) clearTimeout(busyTimer);
      statusEl.style.color = color || "#fb7185";
      statusEl.textContent = msg;
    }

    function completeLogin(method, phoneVal) {
      var nameVal = (document.getElementById("auth-name").value || "").trim() || "Ankit Yadav";
      var emailVal = (document.getElementById("auth-email").value || "").trim();
      setSession({
        loggedIn: method !== "Guest",
        method: method,
        name: nameVal,
        email: emailVal,
        phone: phoneVal || "",
        time: Date.now()
      });
      syncProfileCardUI();
      removeGate();
    }

    document.getElementById("auth-skip-top").onclick = function () {
      var g = document.getElementById("neet-auth-gate");
      if (g) g.remove();
    };

    document.getElementById("auth-save-profile").onclick = function () {
      var phone = (document.getElementById("auth-phone").value || "").replace(/\D/g, "");
      var email = (document.getElementById("auth-email").value || "").trim();
      if (email && email.indexOf("@") === -1) {
        setPlainStatus("कृपया सही Email ID दर्ज करें।", "#fb7185");
        return;
      }
      completeLogin(email ? "Email Profile" : "Profile Saved", phone);
    };

    document.getElementById("auth-guest-btn").onclick = function () {
      completeLogin("Guest", "");
    };

    document.getElementById("auth-send-otp").onclick = function () {
      var phone = (document.getElementById("auth-phone").value || "").replace(/\D/g, "");
      if (phone.length !== 10) {
        setPlainStatus("कृपया सही 10-अंकों का मोबाइल नंबर डालें।", "#fb7185");
        return;
      }
      setLoadingStatus("OTP भेजा जा रहा है, कृपया प्रतीक्षा करें...", "#7dd3fc");
      busyTimer = setTimeout(function () {
        generatedOtp = String(Math.floor(1000 + Math.random() * 9000));
        document.getElementById("auth-otp-row").style.display = "flex";
        setPlainStatus("OTP भेजा गया है (Demo OTP: " + generatedOtp + ") — दर्ज करके Verify करें।", "#5eead4");
      }, 1100);
    };

    document.getElementById("auth-verify-otp").onclick = function () {
      var phone = (document.getElementById("auth-phone").value || "").replace(/\D/g, "");
      var entered = (document.getElementById("auth-otp-input").value || "").trim();
      if (!generatedOtp) {
        setPlainStatus("पहले Send OTP दबाएं।", "#fb7185");
        return;
      }
      setLoadingStatus("मोबाइल नंबर वेरिफ़ाई हो रहा है...", "#6ee7b7");
      busyTimer = setTimeout(function () {
        if (entered !== generatedOtp) {
          setPlainStatus("OTP सही नहीं है। कृपया दोबारा जांचें।", "#fb7185");
          return;
        }
        completeLogin("Mobile OTP", phone);
      }, 1100);
    };

    overlay.querySelectorAll(".auth-provider-btn").forEach(function (btn) {
      btn.onclick = function () {
        var prov = btn.getAttribute("data-provider") || "Social";
        var emailBox = document.getElementById("auth-email");
        if (prov === "Google" && emailBox && !emailBox.value.trim()) {
          emailBox.focus();
          setPlainStatus("अपनी Google Email ID ऊपर लिखें या Save दबाएं।", "#7dd3fc");
          return;
        }
        setLoadingStatus(prov + " से कनेक्ट हो रहा है...", "#fde047");
        busyTimer = setTimeout(function () {
          completeLogin(prov, "");
        }, 900);
      };
    });
  }

  window.openNEETAuthGate = function () {
    showAuthGate(true);
  };

  function bootAuth() {
    syncProfileCardUI();
    showAuthGate(false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAuth);
  } else {
    bootAuth();
  }
  window.addEventListener("load", bootAuth);
})();
