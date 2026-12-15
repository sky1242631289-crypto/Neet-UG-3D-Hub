/* =========================================================
   scene3d.js - Pure Three.js 3D Renderer, Labels, Bond Angle Arcs,
   and Raycasting Click Detection.
   ========================================================= */

class MoleculeScene3D {
  constructor(containerId, onAtomClickCallback) {
    this.container = document.getElementById(containerId);
    this.onAtomClick = onAtomClickCallback;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      45,
      this.container.clientWidth / this.container.clientHeight,
      0.1,
      100
    );
    this.camera.position.set(0, 1.6, 8.2);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;

    this.rootGroup = new THREE.Group();
    this.anglesGroup = new THREE.Group();
    this.labelsGroup = new THREE.Group();
    this.scene.add(this.rootGroup);
    this.rootGroup.add(this.anglesGroup);
    this.rootGroup.add(this.labelsGroup);

    this.atomMeshes = [];
    this.autoRotate = true;
    this.showAngles = true;
    this.showLabels = true;

    this._setupLights();
    this._setupEvents();
    this._animate();
  }

  _setupLights() {
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    this.scene.add(ambient);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.9);
    dirLight1.position.set(6, 8, 7);
    this.scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.45);
    dirLight2.position.set(-6, -4, -5);
    this.scene.add(dirLight2);
  }

  _setupEvents() {
    window.addEventListener("resize", () => {
      if (!this.container) return;
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      if (w === 0 || h === 0) return;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    this.renderer.domElement.addEventListener("pointerdown", (e) => {
      const rect = this.renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, this.camera);
      const hits = raycaster.intersectObjects(this.atomMeshes);
      if (hits.length > 0 && this.onAtomClick) {
        this.onAtomClick(hits[0].object.userData);
      }
    });
  }

  _clearGroup(group) {
    while (group.children.length > 0) {
      const obj = group.children[0];
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (obj.material.map) obj.material.map.dispose();
        obj.material.dispose();
      }
      group.remove(obj);
    }
  }

  renderStructure(structure) {
    for (let i = this.rootGroup.children.length - 1; i >= 0; i--) {
      const child = this.rootGroup.children[i];
      if (child !== this.anglesGroup && child !== this.labelsGroup) {
        this.rootGroup.remove(child);
      }
    }
    this._clearGroup(this.anglesGroup);
    this._clearGroup(this.labelsGroup);
    this.atomMeshes = [];

    const atomMap = {};

    structure.atoms.forEach((atom) => {
      const style = ELEMENT_STYLES[atom.element] || { color: 0x38bdf8, radius: 0.45, name: atom.element };
      const geo = new THREE.SphereGeometry(style.radius, 32, 32);
      const mat = new THREE.MeshStandardMaterial({
        color: style.color,
        roughness: 0.28,
        metalness: 0.25,
        transparent: atom.element === "LP",
        opacity: atom.element === "LP" ? 0.55 : 1.0
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...atom.pos);
      mesh.userData = { ...atom, fullName: style.name };
      this.rootGroup.add(mesh);
      this.atomMeshes.push(mesh);
      atomMap[atom.id] = new THREE.Vector3(...atom.pos);

      const sprite = this._createTextSprite(atom.label, "#ffffff", "rgba(15, 23, 42, 0.75)");
      sprite.position.set(atom.pos[0], atom.pos[1] + style.radius + 0.35, atom.pos[2]);
      this.labelsGroup.add(sprite);
    });

    structure.bonds.forEach((bond) => {
      const p1 = atomMap[bond.from];
      const p2 = atomMap[bond.to];
      if (!p1 || !p2) return;

      if (bond.order === 2) {
        this._addCylinderBond(p1, p2, 0.06, new THREE.Vector3(0, 0, 0.13), bond.dashed);
        this._addCylinderBond(p1, p2, 0.06, new THREE.Vector3(0, 0, -0.13), bond.dashed);
      } else {
        this._addCylinderBond(p1, p2, 0.09, new THREE.Vector3(0, 0, 0), bond.dashed);
      }
    });

    structure.angles.forEach((ang) => {
      const vA = atomMap[ang.a];
      const vC = atomMap[ang.center];
      const vB = atomMap[ang.b];
      if (vA && vC && vB) {
        this._addAngleArc(vA, vC, vB, ang.label, ang.color || 0x38bdf8);
      }
    });

    this.anglesGroup.visible = this.showAngles;
    this.labelsGroup.visible = this.showLabels;
  }

  _addCylinderBond(p1, p2, radius, offset, dashed = false) {
    const start = p1.clone().add(offset);
    const end = p2.clone().add(offset);
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = dir.length();

    const geo = new THREE.CylinderGeometry(radius, radius, len, 16);
    const mat = new THREE.MeshStandardMaterial({
      color: dashed ? 0xf43f5e : 0xcbd5e1,
      roughness: 0.4,
      transparent: dashed,
      opacity: dashed ? 0.45 : 0.92
    });

    const cyl = new THREE.Mesh(geo, mat);
    cyl.position.copy(start).add(end).multiplyScalar(0.5);
    cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    this.rootGroup.add(cyl);
  }

  _addAngleArc(vA, vC, vB, labelText, colorHex) {
    const dirA = new THREE.Vector3().subVectors(vA, vC).normalize();
    const dirB = new THREE.Vector3().subVectors(vB, vC).normalize();
    const angleRad = dirA.angleTo(dirB);
    const arcRadius = 0.95;

    const points = [];
    const segments = 24;
    let axis = new THREE.Vector3().crossVectors(dirA, dirB);
    if (axis.lengthSq() < 0.0001) {
      axis = new THREE.Vector3(0, 0, 1);
    } else {
      axis.normalize();
    }

    for (let i = 0; i <= segments; i++) {
      const t = (i / segments) * angleRad;
      const pt = dirA.clone().applyAxisAngle(axis, t).multiplyScalar(arcRadius).add(vC);
      points.push(pt);
    }

    const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
    const lineMat = new THREE.LineBasicMaterial({ color: colorHex });
    const arcLine = new THREE.Line(lineGeo, lineMat);
    this.anglesGroup.add(arcLine);

    const midPt = points[Math.floor(segments / 2)].clone().add(new THREE.Vector3(0, 0.25, 0.15));
    const badge = this._createTextSprite(labelText, "#38bdf8", "rgba(6, 16, 29, 0.88)");
    badge.position.copy(midPt);
    badge.scale.set(1.15, 0.58, 1);
    this.anglesGroup.add(badge);
  }

  _createTextSprite(text, textColor, bgColor) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = bgColor;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(24, 28, 208, 72, 20);
    } else {
      ctx.rect(24, 28, 208, 72);
    }
    ctx.fill();

    ctx.font = "bold 40px Segoe UI, sans-serif";
    ctx.fillStyle = textColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 128, 66);

    const tex = new THREE.CanvasTexture(canvas);
    const mat = new THREE.SpriteMaterial({ map: tex, depthTest: false });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(1.2, 0.6, 1);
    return sprite;
  }

  setAutoRotate(val) { this.autoRotate = val; }
  setShowAngles(val) { this.showAngles = val; this.anglesGroup.visible = val; }
  setShowLabels(val) { this.showLabels = val; this.labelsGroup.visible = val; }

  resetCamera() {
    this.camera.position.set(0, 1.6, 8.2);
    this.controls.target.set(0, 0, 0);
    this.rootGroup.rotation.set(0, 0, 0);
  }

  _animate() {
    requestAnimationFrame(() => this._animate());
    if (this.autoRotate) {
      this.rootGroup.rotation.y += 0.005;
    }
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }
}
