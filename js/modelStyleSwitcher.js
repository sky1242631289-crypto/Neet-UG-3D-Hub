/* modelStyleSwitcher.js - 3D Representation Modes (Ball & Stick, Space-Filling CPK, Stick, Wireframe) */
(function () {
  const MODES = [
    { id: "ball-stick", label: "🔮 Ball & Stick" },
    { id: "cpk",        label: "🫧 Space-Fill (CPK)" },
    { id: "stick",      label: "🦴 Stick / Tube" },
    { id: "wireframe",  label: "🕸️ X-Ray Wireframe" }
  ];
  let modeIdx = 0;

  // 1. Hook into Three.js WebGLRenderer.render to dynamically style Atoms & Bonds
  if (typeof THREE !== "undefined" && THREE.WebGLRenderer) {
    const origRender = THREE.WebGLRenderer.prototype.render;
    let lastAppliedMode = "";

    THREE.WebGLRenderer.prototype.render = function (scene, camera) {
      const currentMode = MODES[modeIdx].id;

      scene.traverse((obj) => {
        if (!obj.isMesh || !obj.geometry) return;
        const gType = obj.geometry.type;

        // Style Atoms (SphereGeometry)
        if (gType === "SphereGeometry") {
          if (obj.userData._origScale === undefined) {
            obj.userData._origScale = obj.scale.x;
          }
          const base = obj.userData._origScale;

          if (currentMode === "cpk") {
            obj.scale.setScalar(base * 2.15);
            obj.material.wireframe = false;
            obj.material.roughness = 0.35;
          } else if (currentMode === "stick") {
            obj.scale.setScalar(base * 0.42);
            obj.material.wireframe = false;
          } else if (currentMode === "wireframe") {
            obj.scale.setScalar(base * 1.15);
            obj.material.wireframe = true;
          } else {
            obj.scale.setScalar(base);
            obj.material.wireframe = false;
          }
        }

        // Style Bonds (CylinderGeometry)
        if (gType === "CylinderGeometry") {
          if (obj.userData._origRadScale === undefined) {
            obj.userData._origRadScale = obj.scale.x;
          }
          const rBase = obj.userData._origRadScale;

          if (currentMode === "cpk") {
            obj.visible = false;
          } else if (currentMode === "stick") {
            obj.visible = true;
            obj.scale.set(rBase * 1.65, obj.scale.y, rBase * 1.65);
            obj.material.wireframe = false;
          } else if (currentMode === "wireframe") {
            obj.visible = true;
            obj.scale.set(rBase * 0.75, obj.scale.y, rBase * 0.75);
            obj.material.wireframe = true;
          } else {
            obj.visible = true;
            obj.scale.set(rBase, obj.scale.y, rBase);
            obj.material.wireframe = false;
          }
        }
      });

      lastAppliedMode = currentMode;
      return origRender.call(this, scene, camera);
    };
  }

  // 2. Add "3D Model Style" Switch Button into Options Drawer
  setTimeout(() => {
    const drawer = document.querySelector(".hud-d") || document.querySelector(".hud-drawer");
    if (!drawer || document.getElementById("h-3dstyle")) return;

    const isCompact = drawer.classList.contains("hud-d");
    const lbl = document.createElement("span");
    lbl.className = isCompact ? "hud-l" : "hud-label";
    lbl.textContent = "3D Representation Style";
    drawer.appendChild(lbl);

    const row = document.createElement("div");
    row.className = isCompact ? "hud-r" : "hud-row";
    row.innerHTML = `
      <button id="h-3dstyle" class="${isCompact ? "hud-b" : "hud-opt-btn"} active" style="grid-column: 1 / -1;">
        ${MODES[0].label}
      </button>
    `;
    drawer.appendChild(row);

    document.getElementById("h-3dstyle").addEventListener("click", (e) => {
      modeIdx = (modeIdx + 1) % MODES.length;
      e.target.textContent = MODES[modeIdx].label;
    });
  }, 300);
})();
