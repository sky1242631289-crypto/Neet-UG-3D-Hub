/* step2_pyqAdmin.js - PYQ Practice Engine + Stealth Hidden-Key Admin PDF Manager */
(function () {
  if (typeof window.NEETPortal === "undefined") return;

  const STORAGE_KEY = "neet_portal_admin_pdfs_v1";
  const HASH_KEY = "neet_portal_admin_hash_v1";
  // Default fallback SHA-256 hash (only used until you set your own secret key on first unlock)
  const FALLBACK_HASH = "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4";

  async function sha256(str) {
    const buf = new TextEncoder().encode(String(str));
    const digest = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function getStoredHash() {
    try {
      return localStorage.getItem(HASH_KEY) || null;
    } catch (e) {
      return null;
    }
  }

  function setStoredHash(h) {
    try {
      localStorage.setItem(HASH_KEY, h);
    } catch (e) {}
  }

  // 1. Preloaded PDFs + LocalStorage Persistence
  const DEFAULT_PDFS = [
    {
      id: "pdf_1",
      title: "NCERT Class 12 Biology — Molecular Basis Short Notes",
      subject: "biology",
      type: "notes",
      url: "https://ncert.nic.in/textbook/pdf/lebo106.pdf",
      addedAt: "2026-12-10"
    },
    {
      id: "pdf_2",
      title: "Coordination Compounds — NEET 15-Year PYQ Sheet",
      subject: "chemistry",
      type: "pyq",
      url: "https://ncert.nic.in/textbook/pdf/lech109.pdf",
      addedAt: "2026-12-12"
    }
  ];

  function loadPDFs() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [...DEFAULT_PDFS];
  }

  function savePDFs(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  let pdfLibrary = loadPDFs();
  let isAdminUnlocked = false;

  function normalizePdfUrl(rawUrl) {
    const u = String(rawUrl || "").trim();
    const gDriveMatch = u.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (gDriveMatch && gDriveMatch[1]) {
      return `https://drive.google.com/file/d/${gDriveMatch[1]}/preview`;
    }
    return u;
  }

  // 2. NEET PYQ Question Bank (Practice Mode)
  const PYQ_BANK = [
    {
      id: 101,
      sub: "chemistry",
      year: "NEET 2024",
      q: "Which of the following complexes exhibits geometrical (cis-trans) isomerism?",
      opts: ["[Pt(NH₃)₂Cl₂]", "[Ni(CN)₄]²⁻", "[Ni(CO)₄]", "[Co(NH₃)₆]³⁺"],
      ans: 0,
      exp: "[Pt(NH₃)₂Cl₂] is a square planar MA₂B₂ complex that forms Cisplatin (cis) and Transplatin (trans) isomers."
    },
    {
      id: 102,
      sub: "chemistry",
      year: "NEET 2023",
      q: "What is the hybridization and shape of Xenon Tetrafluoride (XeF₄)?",
      opts: ["sp³d, See-saw", "sp³d², Square Planar", "sp³d², Octahedral", "sp³, Tetrahedral"],
      ans: 1,
      exp: "XeF₄ has 4 bond pairs and 2 axial lone pairs (steric number 6), resulting in sp³d² hybridization and Square Planar geometry."
    },
    {
      id: 103,
      sub: "biology",
      year: "NEET 2025",
      q: "In a DNA double helix, the two strands are held together by:",
      opts: ["Phosphodiester bonds", "Glycosidic bonds", "Hydrogen bonds between base pairs", "Peptide bonds"],
      ans: 2,
      exp: "Adenine pairs with Thymine via 2 hydrogen bonds (A=T) and Guanine pairs with Cytosine via 3 hydrogen bonds (G≡C)."
    },
    {
      id: 104,
      sub: "biology",
      year: "NEET 2022",
      q: "Which polysaccharide consists of β-D-glucose units linked by β(1→4) glycosidic bonds?",
      opts: ["Starch (Amylose)", "Glycogen", "Cellulose", "Inulin"],
      ans: 2,
      exp: "Cellulose is an unbranched linear polymer of β-D-glucose units connected via β(1→4) linkages."
    },
    {
      id: 105,
      sub: "physics",
      year: "NEET 2024",
      q: "If the distance between two point charges is doubled, the electrostatic force between them becomes:",
      opts: ["Half", "One-fourth", "Double", "Four times"],
      ans: 1,
      exp: "By Coulomb's Law, F ∝ 1/r². Doubling r reduces the force to (1/2)² = 1/4th of the original value."
    },
    {
      id: 106,
      sub: "physics",
      year: "NEET 2023",
      q: "In an n-type semiconductor, the majority charge carriers are:",
      opts: ["Holes", "Electrons", "Positrons", "Protons"],
      ans: 1,
      exp: "Doping pure Si or Ge with pentavalent impurities (P, As, Sb) donates extra free electrons as majority carriers."
    }
  ];

  let quizState = {
    active: false,
    questions: [],
    index: 0,
    answers: {},
    startTime: 0,
    timerId: null
  };

  function startPYQPractice(subjectFilter = "all") {
    const pool = subjectFilter === "all"
      ? [...PYQ_BANK]
      : PYQ_BANK.filter((item) => item.sub === subjectFilter);

    if (!pool.length) return;
    if (quizState.timerId) clearInterval(quizState.timerId);

    quizState = {
      active: true,
      questions: pool,
      index: 0,
      answers: {},
      startTime: Date.now(),
      timerId: setInterval(() => {
        const el = document.getElementById("pyq-live-timer");
        if (el) {
          const sec = Math.floor((Date.now() - quizState.startTime) / 1000);
          const m = String(Math.floor(sec / 60)).padStart(2, "0");
          const s = String(sec % 60).padStart(2, "0");
          el.textContent = `⏱️ ${m}:${s}`;
        }
      }, 1000)
    };

    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const qObj = quizState.questions[quizState.index];
    const total = quizState.questions.length;
    const chosen = quizState.answers[qObj.id];
    const isAnswered = chosen !== undefined;

    const modalTitle = document.getElementById("portal-modal-title");
    const modalBody = document.getElementById("portal-modal-body");
    if (!modalTitle || !modalBody) return;

    modalTitle.innerHTML = `📚 Practice Mode (${quizState.index + 1}/${total}) <span id="pyq-live-timer" style="font-size:0.8rem; color:#fbbf24; margin-left:8px;">⏱️ 00:00</span>`;

    const optsHtml = qObj.opts.map((opt, idx) => {
      let bg = "rgba(15, 23, 42, 0.85)";
      let border = "rgba(148, 163, 184, 0.22)";
      let color = "#f8fafc";

      if (isAnswered) {
        if (idx === qObj.ans) {
          bg = "rgba(16, 185, 129, 0.22)";
          border = "#10b981";
          color = "#34d399";
        } else if (idx === chosen) {
          bg = "rgba(244, 63, 94, 0.22)";
          border = "#f43f5e";
          color = "#fb7185";
        }
      }

      return `
        <button onclick="NEETPYQEngine.selectOption(${idx})"
          style="width:100%; text-align:left; padding:11px 13px; border-radius:12px; background:${bg}; border:1px solid ${border}; color:${color}; font-size:0.85rem; font-weight:600; cursor:pointer; margin-bottom:8px;">
          <strong>${String.fromCharCode(65 + idx)}.</strong> ${opt}
        </button>
      `;
    }).join("");

    modalBody.innerHTML = `
      <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:0.72rem; color:#38bdf8; font-weight:700;">
        <span>SUBJECT: ${qObj.sub.toUpperCase()}</span>
        <span>${qObj.year}</span>
      </div>
      <p style="font-size:0.94rem; font-weight:700; line-height:1.45; margin-bottom:13px; color:#fff;">${qObj.q}</p>
      <div>${optsHtml}</div>
      ${isAnswered ? `
        <div style="background:rgba(56,189,248,0.12); border:1px solid rgba(56,189,248,0.35); border-radius:12px; padding:10px; margin-top:8px; font-size:0.79rem; color:#cbd5e1;">
          <strong style="color:#38bdf8;">Explanation:</strong> ${qObj.exp}
        </div>
      ` : ""}
      <div style="display:flex; justify-content:space-between; gap:8px; margin-top:14px;">
        <button class="tag-btn" onclick="NEETPYQEngine.prev()" ${quizState.index === 0 ? "disabled style='opacity:0.4'" : ""}>← Prev</button>
        ${quizState.index < total - 1
          ? `<button class="tag-btn" onclick="NEETPYQEngine.next()">Next →</button>`
          : `<button class="tag-btn gold" onclick="NEETPYQEngine.finish()">Finish & Result ✓</button>`
        }
      </div>
    `;
  }

  function finishQuiz() {
    if (quizState.timerId) clearInterval(quizState.timerId);
    const elapsedSec = Math.max(1, Math.floor((Date.now() - quizState.startTime) / 1000));
    const mins = Math.floor(elapsedSec / 60);
    const secs = elapsedSec % 60;

    let correct = 0, wrong = 0, unattempted = 0;
    const wrongList = [];

    quizState.questions.forEach((q) => {
      const userAns = quizState.answers[q.id];
      if (userAns === undefined) unattempted++;
      else if (userAns === q.ans) correct++;
      else {
        wrong++;
        wrongList.push(q);
      }
    });

    const totalMarks = correct * 4 - wrong * 1;
    const maxMarks = quizState.questions.length * 4;
    const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;

    document.getElementById("portal-modal-title").textContent = "📊 Structured Practice Test Result";
    document.getElementById("portal-modal-body").innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:8px; margin-bottom:14px;">
        <div style="background:rgba(16,185,129,0.14); border:1px solid #10b981; border-radius:12px; padding:10px; text-align:center;">
          <div style="font-size:1.2rem; font-weight:800; color:#34d399;">${totalMarks} / ${maxMarks}</div>
          <div style="font-size:0.68rem; color:#94a3b8;">NEET SCORE (+4/-1)</div>
        </div>
        <div style="background:rgba(56,189,248,0.14); border:1px solid #38bdf8; border-radius:12px; padding:10px; text-align:center;">
          <div style="font-size:1.2rem; font-weight:800; color:#38bdf8;">${mins}m ${secs}s</div>
          <div style="font-size:0.68rem; color:#94a3b8;">TIME TAKEN (${accuracy}% Acc)</div>
        </div>
      </div>
      <div style="font-size:0.78rem; color:#cbd5e1; margin-bottom:12px; display:flex; justify-content:space-around; background:rgba(15,23,42,0.8); padding:8px; border-radius:10px;">
        <span style="color:#34d399;">✅ Correct: ${correct}</span>
        <span style="color:#fb7185;">❌ Wrong: ${wrong}</span>
        <span style="color:#94a3b8;">⏭️ Left: ${unattempted}</span>
      </div>
      <h4 style="font-size:0.85rem; color:#fbbf24; margin-bottom:8px;">❌ Wrong Questions Review (${wrongList.length}):</h4>
      ${wrongList.length === 0
        ? `<p style="font-size:0.8rem; color:#34d399;">Shandaar! Koi bhi question galat nahi hua.</p>`
        : `<div class="ch-stack">${wrongList.map((w) => `
            <div class="ch-row" style="flex-direction:column; align-items:flex-start;">
              <div class="ch-meta">
                <h4>${w.q}</h4>
                <span style="color:#fb7185;">Your Ans: ${w.opts[quizState.answers[w.id]]}</span>
                <span style="color:#34d399;">Correct Ans: ${w.opts[w.ans]}</span>
                <span style="color:#cbd5e1; margin-top:4px;">💡 ${w.exp}</span>
              </div>
            </div>
          `).join("")}</div>`
      }
      <div style="margin-top:14px;">
        <button class="tag-btn" style="width:100%;" onclick="NEETPortal.open('pyq')">← Back to PYQ Hub</button>
      </div>
    `;
  }

  window.NEETPYQEngine = {
    start: startPYQPractice,
    selectOption(idx) {
      const qObj = quizState.questions[quizState.index];
      if (quizState.answers[qObj.id] !== undefined) return;
      quizState.answers[qObj.id] = idx;
      renderQuizQuestion();
    },
    next() {
      if (quizState.index < quizState.questions.length - 1) {
        quizState.index++;
        renderQuizQuestion();
      }
    },
    prev() {
      if (quizState.index > 0) {
        quizState.index--;
        renderQuizQuestion();
      }
    },
    finish: finishQuiz
  };

  // 3. PDF Viewer & Stealth Admin Manager
  function renderPdfListHtml(filterType = "all") {
    const items = filterType === "all" ? pdfLibrary : pdfLibrary.filter((p) => p.type === filterType);
    if (!items.length) {
      return `<p style="font-size:0.8rem; color:#94a3b8; padding:8px 0;">Abhi koi PDF available nahi hai.</p>`;
    }
    return `
      <div class="ch-stack">
        ${items.map((pdf) => `
          <div class="ch-row">
            <div class="ch-meta">
              <h4>📄 ${pdf.title}</h4>
              <span>${pdf.subject.toUpperCase()} • ${pdf.type === "pyq" ? "PYQ PDF" : "Short Notes PDF"} • ${pdf.addedAt}</span>
            </div>
            <div class="ch-actions">
              <button class="tag-btn gold" onclick="NEETAdminPDF.openReader('${pdf.id}')">Open PDF</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderAdminDashboard() {
    const titleEl = document.getElementById("portal-modal-title");
    const bodyEl = document.getElementById("portal-modal-body");
    if (!titleEl || !bodyEl) return;

    const existingHash = getStoredHash();
    titleEl.textContent = "🔐 Restricted Admin Vault";

    if (!isAdminUnlocked) {
      if (!existingHash) {
        // First-time secret key creation (never shown anywhere in UI)
        bodyEl.innerHTML = `
          <p style="font-size:0.82rem; color:#cbd5e1; margin-bottom:10px;">Pehli baar apni gupt Admin Key set karein (yeh encrypted rahegi):</p>
          <input id="admin-new-key" type="password" autocomplete="off" placeholder="Create Secret Admin Key (min 4 chars)"
            style="width:100%; padding:10px 12px; border-radius:11px; border:1px solid rgba(45,212,191,0.45); background:#090d18; color:#fff; font-size:0.85rem; margin-bottom:8px;" />
          <button class="tag-btn" style="width:100%; padding:10px;" onclick="NEETAdminPDF.setupKey()">Set Secret Key & Unlock →</button>
          <p id="admin-pin-err" style="font-size:0.75rem; color:#fb7185; margin-top:6px;"></p>
        `;
      } else {
        // Masked password verification with zero hints
        bodyEl.innerHTML = `
          <div style="display:flex; gap:8px;">
            <input id="admin-pin-input" type="password" autocomplete="off" placeholder="Enter Secret Admin Key"
              style="flex:1; padding:10px 12px; border-radius:11px; border:1px solid rgba(56,189,248,0.4); background:#090d18; color:#fff; font-size:0.85rem;" />
            <button class="tag-btn" onclick="NEETAdminPDF.unlock()">Verify →</button>
          </div>
          <p id="admin-pin-err" style="font-size:0.75rem; color:#fb7185; margin-top:6px;"></p>
        `;
      }
      return;
    }

    bodyEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span style="font-size:0.74rem; color:#2dd4bf; font-weight:700;">● Encrypted Session Active</span>
        <div style="display:flex; gap:6px;">
          <button class="tag-btn" onclick="NEETAdminPDF.promptChangeKey()">Change Key</button>
          <button class="tag-btn" style="border-color:#f43f5e; color:#fb7185;" onclick="NEETAdminPDF.lock()">Lock</button>
        </div>
      </div>

      <div style="background:rgba(45,212,191,0.08); border:1px solid rgba(45,212,191,0.3); border-radius:14px; padding:12px; margin-bottom:14px;">
        <h4 style="font-size:0.86rem; color:#2dd4bf; margin-bottom:8px;">➕ Add PDF Link (Google Drive / Direct URL)</h4>
        <input id="pdf-title-inp" type="text" placeholder="PDF Title (e.g. Organic Chemistry PYQ 2026)"
          style="width:100%; padding:9px 11px; border-radius:10px; border:1px solid rgba(148,163,184,0.25); background:#090d18; color:#fff; font-size:0.8rem; margin-bottom:8px;" />
        <input id="pdf-url-inp" type="url" placeholder="Paste PDF URL or Google Drive Link..."
          style="width:100%; padding:9px 11px; border-radius:10px; border:1px solid rgba(148,163,184,0.25); background:#090d18; color:#fff; font-size:0.8rem; margin-bottom:8px;" />
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px;">
          <select id="pdf-sub-inp" style="padding:8px; border-radius:10px; background:#090d18; color:#fff; border:1px solid rgba(148,163,184,0.25); font-size:0.78rem;">
            <option value="biology">🌿 Biology</option>
            <option value="chemistry">⚗️ Chemistry</option>
            <option value="physics">⚛️ Physics</option>
          </select>
          <select id="pdf-type-inp" style="padding:8px; border-radius:10px; background:#090d18; color:#fff; border:1px solid rgba(148,163,184,0.25); font-size:0.78rem;">
            <option value="pyq">📚 PYQ PDF</option>
            <option value="notes">📝 Short Notes PDF</option>
          </select>
        </div>
        <button class="tag-btn" style="width:100%; padding:10px; background:rgba(45,212,191,0.22); color:#2dd4bf; border-color:#2dd4bf;" onclick="NEETAdminPDF.add()">
          Save PDF Link ✓
        </button>
      </div>

      <h4 style="font-size:0.84rem; color:#e2e8f0; margin-bottom:8px;">📂 Saved PDF Links (${pdfLibrary.length})</h4>
      <div class="ch-stack">
        ${pdfLibrary.map((p) => `
          <div class="ch-row">
            <div class="ch-meta">
              <h4>${p.title}</h4>
              <span>${p.subject.toUpperCase()} • ${p.type.toUpperCase()}</span>
            </div>
            <div class="ch-actions">
              <button class="tag-btn gold" onclick="NEETAdminPDF.openReader('${p.id}')">View</button>
              <button class="tag-btn" style="border-color:#f43f5e; color:#fb7185; background:rgba(244,63,94,0.14);" onclick="NEETAdminPDF.remove('${p.id}')">Del</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  window.NEETAdminPDF = {
    async setupKey() {
      const k = document.getElementById("admin-new-key")?.value?.trim();
      if (!k || k.length < 4) {
        const err = document.getElementById("admin-pin-err");
        if (err) err.textContent = "Kam se kam 4 characters ki key rakhein.";
        return;
      }
      const h = await sha256(k);
      setStoredHash(h);
      isAdminUnlocked = true;
      renderAdminDashboard();
    },
    async unlock() {
      const val = document.getElementById("admin-pin-input")?.value?.trim();
      if (!val) return;
      const enteredHash = await sha256(val);
      const targetHash = getStoredHash() || FALLBACK_HASH;
      if (enteredHash === targetHash) {
        isAdminUnlocked = true;
        renderAdminDashboard();
      } else {
        const err = document.getElementById("admin-pin-err");
        if (err) err.textContent = "❌ Invalid Admin Key.";
      }
    },
    async promptChangeKey() {
      const nextKey = prompt("Enter new secret Admin Key (min 4 characters):");
      if (!nextKey || nextKey.trim().length < 4) return;
      const h = await sha256(nextKey.trim());
      setStoredHash(h);
      alert("Secret Admin Key updated.");
    },
    lock() {
      isAdminUnlocked = false;
      NEETPortal.close();
    },
    add() {
      const title = document.getElementById("pdf-title-inp")?.value?.trim();
      const rawUrl = document.getElementById("pdf-url-inp")?.value?.trim();
      const subject = document.getElementById("pdf-sub-inp")?.value || "biology";
      const type = document.getElementById("pdf-type-inp")?.value || "pyq";

      if (!title || !rawUrl) return;

      pdfLibrary.unshift({
        id: "pdf_" + Date.now(),
        title,
        subject,
        type,
        url: normalizePdfUrl(rawUrl),
        addedAt: new Date().toISOString().slice(0, 10)
      });
      savePDFs(pdfLibrary);
      renderAdminDashboard();
    },
    remove(id) {
      pdfLibrary = pdfLibrary.filter((p) => p.id !== id);
      savePDFs(pdfLibrary);
      renderAdminDashboard();
    },
    openReader(id) {
      const pdf = pdfLibrary.find((p) => p.id === id);
      if (!pdf) return;
      document.getElementById("portal-modal-title").textContent = `📄 ${pdf.title}`;
      document.getElementById("portal-modal-body").innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <span style="font-size:0.74rem; color:#94a3b8;">In-App PDF Viewer</span>
          <a href="${pdf.url}" target="_blank" rel="noopener" class="tag-btn gold" style="text-decoration:none;">Open External ↗</a>
        </div>
        <iframe src="${pdf.url}" style="width:100%; height:58vh; border:1px solid rgba(56,189,248,0.35); border-radius:12px; background:#090d18;"></iframe>
      `;
    }
  };

  // 4. Register PYQ, Notes, and Hidden Admin Modals (Zero visible Admin buttons in student UI)
  NEETPortal.registerModal("pyq", () => ({
    title: "📚 NEET PYQ Practice & PYQ PDFs",
    html: `
      <div style="margin-bottom:14px;">
        <h4 style="font-size:0.84rem; color:#38bdf8; margin-bottom:8px;">⚡ Live Interactive PYQ Practice (English)</h4>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:8px;">
          <button class="tag-btn" style="padding:10px;" onclick="NEETPYQEngine.start('all')">🔥 Mixed All-Subject PYQs</button>
          <button class="tag-btn" style="padding:10px;" onclick="NEETPYQEngine.start('biology')">🌿 Biology PYQs</button>
          <button class="tag-btn" style="padding:10px;" onclick="NEETPYQEngine.start('chemistry')">⚗️ Chemistry PYQs</button>
          <button class="tag-btn" style="padding:10px;" onclick="NEETPYQEngine.start('physics')">⚛️ Physics PYQs</button>
        </div>
      </div>
      <h4 style="font-size:0.84rem; color:#fbbf24; margin-bottom:6px;">📑 Chapter-Wise PYQ PDFs</h4>
      ${renderPdfListHtml("pyq")}
    `
  }));

  NEETPortal.registerModal("notes", () => ({
    title: "📝 NCERT Short Notes & PDF Library",
    html: `
      <h4 style="font-size:0.84rem; color:#fbbf24; margin-bottom:8px;">📚 Study & Short Notes PDFs</h4>
      ${renderPdfListHtml("all")}
    `
  }));

  NEETPortal.registerModal("admin", () => {
    setTimeout(renderAdminDashboard, 10);
    return { title: "🔐 Restricted Admin Vault", html: "" };
  });

  // 5. Stealth Admin Trigger: 5 quick taps on Profile Avatar (🩺) OR Alt+Shift+A
  let tapCount = 0;
  let tapTimer = null;
  const avatarTrigger = document.querySelector(".avatar-3d-cube") || document.querySelector(".avatar-ring");
  if (avatarTrigger) {
    avatarTrigger.style.cursor = "pointer";
    avatarTrigger.addEventListener("click", () => {
      tapCount++;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => { tapCount = 0; }, 1400);
      if (tapCount >= 5) {
        tapCount = 0;
        NEETPortal.open("admin");
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.altKey && e.shiftKey && (e.key === "A" || e.key === "a")) {
      NEETPortal.open("admin");
    }
  });
})();
