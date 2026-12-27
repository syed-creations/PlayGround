// ---------------------------------------------------------------------------
// Lobby scene: a sunlit celestial citadel with a floating showroom dais and
// the currently selected hero rendered in real 3D.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { buildHeroModel, animateHeroModel, disposeObject, std, basicMat, makeGlowTexture, makeRingGeometry } from './models.js';
import { HERO_MAP } from './data.js';

function mesh(parent, geometry, material, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(...pos); m.rotation.set(...rot);
  if (typeof scale === 'number') m.scale.setScalar(scale); else m.scale.set(...scale);
  parent.add(m); return m;
}
function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export class LobbyScene {
  constructor(renderer) {
    this.renderer = renderer;
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0xcfe7fb, 34, 105);
    this.camera = new THREE.PerspectiveCamera(34, 1.6, 0.1, 160);
    this.time = 0;
    this.pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    this.heroRoot = new THREE.Group();
    this.heroRoot.position.set(0, 0.52, 1.65);
    this.scene.add(this.heroRoot);
    this.heroModel = null;
    this.currentHero = null;
    this.switchT = 1;
    this.accent = new THREE.Color('#79e8ff');
    this.pulse = 0;
    this.clouds = [];
    this.islands = [];
    this.banners = [];
    this.motes = null;

    this._lights();
    this._sky();
    this._terrace();
    this._city();
    this._clouds();
    this._islands();
    this._motes();
  }

  _lights() {
    const s = this.scene;
    s.add(new THREE.HemisphereLight(0xdff2ff, 0x6f7f8f, 1.35));
    const sun = new THREE.DirectionalLight(0xfff2d6, 2.9);
    sun.position.set(-7, 13, 9);
    sun.target.position.set(0, 1.6, 1.2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -6; sun.shadow.camera.right = 6; sun.shadow.camera.top = 7; sun.shadow.camera.bottom = -5;
    sun.shadow.camera.near = 1; sun.shadow.camera.far = 40; sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.03;
    s.add(sun, sun.target);
    this.sun = sun;
    const rim = new THREE.DirectionalLight(0xffd489, 2.2);
    rim.position.set(4, 5.5, -7); s.add(rim);
    const cyan = new THREE.DirectionalLight(0x7cdcff, 1.1);
    cyan.position.set(-6, 3, -1); s.add(cyan);
    this.heroKey = new THREE.PointLight(0xfff0d0, 16, 12, 2); this.heroKey.position.set(1.8, 3.2, 4.4); s.add(this.heroKey);
    this.heroRim = new THREE.PointLight(0x7fe9ff, 22, 12, 2); this.heroRim.position.set(-1.8, 3.0, 0.2); s.add(this.heroRim);
  }

  _sky() {
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        top: { value: new THREE.Color('#2a76d8') }, mid: { value: new THREE.Color('#7bc5f6') },
        horizon: { value: new THREE.Color('#eef7ff') }, bottom: { value: new THREE.Color('#b8d8ee') },
      },
      vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec3 vDir; uniform vec3 top; uniform vec3 mid; uniform vec3 horizon; uniform vec3 bottom;
        void main(){
          float y = vDir.y;
          vec3 col = mix(horizon, mid, smoothstep(0.0, 0.22, y));
          col = mix(col, top, smoothstep(0.18, 0.78, y));
          col = mix(col, bottom, smoothstep(0.0, -0.3, y));
          vec3 sunDir = normalize(vec3(0.28, 0.22, -0.93));
          float sun = pow(max(dot(normalize(vDir), sunDir), 0.0), 20.0);
          col += vec3(1.0, 0.83, 0.58) * sun * 0.42;
          float haze = pow(1.0 - abs(y), 8.0);
          col += vec3(1.0, 0.94, 0.82) * haze * 0.1;
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(130, 28, 16), skyMat);
    sky.renderOrder = -20; this.scene.add(sky);

    // visible sun glow behind the citadel
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTexture('rgba(255,235,190,1)', 'rgba(255,210,140,0)'), transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    glow.position.set(8, 15, -70); glow.scale.set(42, 42, 1); this.scene.add(glow);

    // god rays fanning from the central spire
    const rayMat = basicMat('#ffe8b0', { opacity: 0.07, additive: true });
    for (let i = 0; i < 5; i++) {
      const ray = mesh(this.scene, new THREE.PlaneGeometry(1.4 + i * 0.4, 46), rayMat, [3.5 + (i - 2) * 2.0, 27, -35], [0, 0, (i - 2) * 0.24]);
      ray.material = rayMat;
    }
  }

  _terrace() {
    const s = this.scene;
    const floorTex = canvasTexture(512, 512, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
      g.addColorStop(0, '#e7f2f8'); g.addColorStop(0.5, '#bcd8e8'); g.addColorStop(1, '#8fb9d6');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2;
      for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(w / 2, h / 2); ctx.lineTo(w / 2 + Math.cos(a) * w, h / 2 + Math.sin(a) * h); ctx.stroke(); }
      for (const r of [70, 130, 190, 246]) { ctx.beginPath(); ctx.arc(w / 2, h / 2, r, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(214,170,86,0.55)'; ctx.lineWidth = r === 246 ? 8 : 3; ctx.stroke(); }
    });
    const floor = mesh(s, new THREE.CircleGeometry(24, 64), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.55, metalness: 0.12 }), [0, -0.01, 0], [-Math.PI / 2, 0, 0]);
    floor.receiveShadow = true;

    const marble = std('#e8ecf0', { roughness: 0.45, metalness: 0.08 });
    const marbleWarm = std('#d7d3c8', { roughness: 0.55, metalness: 0.06 });
    const gold = std('#eac36a', { roughness: 0.28, metalness: 0.78 });
    const navy = std('#17365f', { roughness: 0.5, metalness: 0.2 });

    // outer steps
    for (const [r, h, y, m] of [[6.3, 0.18, 0.09, marbleWarm], [5.5, 0.2, 0.19, marble], [4.65, 0.22, 0.3, marbleWarm]]) {
      const step = mesh(s, new THREE.CylinderGeometry(r, r + 0.12, h, 48), m, [0, y, 1.45]);
      step.receiveShadow = true; step.castShadow = true;
    }
    // main dais
    const dais = mesh(s, new THREE.CylinderGeometry(3.75, 3.95, 0.34, 56), marble, [0, 0.51, 1.45]); dais.receiveShadow = true;
    const rim = mesh(s, new THREE.TorusGeometry(3.78, 0.075, 8, 72), gold, [0, 0.69, 1.45], [Math.PI / 2, 0, 0]);
    const rim2 = mesh(s, new THREE.TorusGeometry(4.7, 0.05, 7, 72), gold, [0, 0.42, 1.45], [Math.PI / 2, 0, 0]);
    // dais top with magical inlaid compass
    const topTex = canvasTexture(512, 512, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w / 2);
      g.addColorStop(0, '#dff6ff'); g.addColorStop(0.42, '#7ec5ef'); g.addColorStop(0.62, '#2f6fbe'); g.addColorStop(0.68, '#f1d184'); g.addColorStop(0.76, '#23477b'); g.addColorStop(0.9, '#1b3765'); g.addColorStop(1, '#e9c36c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.translate(w / 2, h / 2);
      ctx.strokeStyle = 'rgba(255,236,180,0.85)'; ctx.lineWidth = 3;
      for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate((i / 12) * Math.PI * 2); ctx.beginPath(); ctx.moveTo(0, -70); ctx.lineTo(18, -180); ctx.lineTo(-18, -180); ctx.closePath(); ctx.stroke(); ctx.restore(); }
      for (const [r, lw, col] of [[72, 5, '#ffe7a6'], [116, 2, '#9fe4ff'], [150, 3, '#ffe7a6'], [184, 2, '#b9cff2']]) { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); }
      for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; ctx.beginPath(); ctx.arc(Math.cos(a) * 184, Math.sin(a) * 184, 4, 0, Math.PI * 2); ctx.fillStyle = '#ffe7a6'; ctx.fill(); }
      // star sigil
      ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 34 : 64; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fillStyle = 'rgba(255,246,214,0.92)'; ctx.fill();
    });
    const top = mesh(s, new THREE.CircleGeometry(3.72, 64), new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.3, metalness: 0.25, emissive: '#163d68', emissiveIntensity: 0.35 }), [0, 0.685, 1.45], [-Math.PI / 2, 0, 0]);
    top.receiveShadow = true;
    this.accentRingMat = basicMat(this.accent, { opacity: 0.85, additive: true });
    this.accentRing = mesh(s, makeRingGeometry(0.94, 1, 72), this.accentRingMat, [0, 0.7, 1.45], [-Math.PI / 2, 0, 0], 3.78);
    this.glowDiscMat = basicMat(this.accent, { opacity: 0.2, additive: true });
    this.glowDisc = mesh(s, new THREE.CircleGeometry(1, 48), this.glowDiscMat, [0, 0.703, 1.45], [-Math.PI / 2, 0, 0], 3.5);

    // palatial balustrade posts around the back half
    for (let i = 0; i < 14; i++) {
      const a = Math.PI * 1.08 + (i / 13) * Math.PI * 0.84;
      const x = Math.cos(a) * 6.05, z = Math.sin(a) * 6.05 + 1.45;
      if (z > 4.8) continue;
      mesh(s, new THREE.CylinderGeometry(0.16, 0.2, 1.05, 8), marble, [x, 0.62, z]);
      mesh(s, new THREE.SphereGeometry(0.22, 10, 7), gold, [x, 1.2, z]);
    }
    // tall heraldic pillars
    for (const [x, z, col, heroSide] of [[-5.1, 0.4, '#2e6fd8', -1], [5.1, 0.4, '#c9973f', 1]]) {
      const g = new THREE.Group(); g.position.set(x, 0, z); s.add(g);
      mesh(g, new THREE.CylinderGeometry(0.45, 0.58, 0.45, 10), navy, [0, 0.24, 0]);
      mesh(g, new THREE.CylinderGeometry(0.32, 0.4, 3.9, 10), marble, [0, 2.4, 0]);
      mesh(g, new THREE.CylinderGeometry(0.46, 0.36, 0.22, 10), gold, [0, 4.42, 0]);
      mesh(g, new THREE.CylinderGeometry(0.46, 0.36, 0.2, 10), gold, [0, 0.64, 0]);
      mesh(g, new THREE.ConeGeometry(0.5, 1.1, 8), gold, [0, 5.08, 0]);
      mesh(g, new THREE.SphereGeometry(0.32, 12, 8), gold, [0, 5.78, 0]);
      const orbMat = new THREE.MeshStandardMaterial({ color: '#fff4cf', emissive: '#ffd77a', emissiveIntensity: 2.4, roughness: 0.2 });
      const orb = mesh(g, new THREE.SphereGeometry(0.2, 12, 8), orbMat, [0, 6.2, 0]);
      orb.castShadow = false;
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTexture('rgba(255,225,150,1)', 'rgba(255,200,100,0)'), transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }));
      halo.position.set(0, 6.2, 0); halo.scale.set(2.4, 2.4, 1); g.add(halo);
      const pl = new THREE.PointLight(col === '#2e6fd8' ? 0x7fd4ff : 0xffcf7a, 14, 13, 2); pl.position.set(0, 6.0, 0.3); g.add(pl);
      // hanging banner
      const banner = new THREE.Group(); banner.position.set(0, 4.15, 0.35); g.add(banner);
      const bm = new THREE.MeshStandardMaterial({ color: col, roughness: 0.75, side: THREE.DoubleSide });
      mesh(banner, new THREE.PlaneGeometry(1.0, 2.4, 1, 4), bm, [0, -1.2, 0]);
      mesh(banner, new THREE.ConeGeometry(0.52, 0.55, 4), bm, [0, -2.66, 0], [Math.PI, Math.PI / 4, 0]);
      mesh(banner, new THREE.CylinderGeometry(0.045, 0.045, 1.2, 6), gold, [0, -0.04, 0], [0, 0, Math.PI / 2]);
      mesh(banner, new THREE.OctahedronGeometry(0.23, 0), gold, [0, -1.1, 0.03], [0, 0, 0], [0.8, 1.1, 0.25]);
      this.banners.push({ group: banner, phase: heroSide * 1.2, x });
    }

    // floating rune stones near the dais
    this.runes = [];
    for (let i = 0; i < 6; i++) {
      const a = 0.4 + i * 1.05;
      const runeMat = new THREE.MeshStandardMaterial({ color: '#bfe9ff', emissive: '#63cfff', emissiveIntensity: 1.5, roughness: 0.25, metalness: 0.3, transparent: true, opacity: 0.9 });
      const r = mesh(s, new THREE.OctahedronGeometry(0.18 + (i % 3) * 0.05, 0), runeMat, [Math.cos(a) * 4.9, 1.5 + (i % 3) * 0.55, Math.sin(a) * 4.9 + 1.2], [0, a, 0], [0.7, 1.45, 0.7]);
      this.runes.push({ mesh: r, baseY: 1.5 + (i % 3) * 0.55, phase: i * 1.1, a });
    }
  }

  _makeTower(parent, x, z, h, r, opts = {}) {
    const white = this.cityMats.white, cream = this.cityMats.cream, gold = this.cityMats.gold, roof = opts.blue ? this.cityMats.blueRoof : this.cityMats.goldRoof, win = this.cityMats.window;
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = opts.rot || 0; parent.add(g);
    // podium
    mesh(g, new THREE.CylinderGeometry(r * 1.5, r * 1.8, h * 0.1, 10), cream, [0, h * 0.05, 0]);
    // shaft with tiers
    mesh(g, new THREE.CylinderGeometry(r * 0.86, r * 1.05, h * 0.62, 10), opts.cream ? cream : white, [0, h * 0.41, 0]);
    mesh(g, new THREE.CylinderGeometry(r * 1.06, r * 0.92, h * 0.05, 10), gold, [0, h * 0.12, 0]);
    mesh(g, new THREE.CylinderGeometry(r * 0.94, r * 0.98, h * 0.055, 10), gold, [0, h * 0.56, 0]);
    // upper colonnade
    mesh(g, new THREE.CylinderGeometry(r * 0.72, r * 0.82, h * 0.2, 8), white, [0, h * 0.78, 0]);
    const colCount = 5;
    for (let i = 0; i < colCount; i++) {
      const a = (i / colCount) * Math.PI * 2;
      mesh(g, new THREE.CylinderGeometry(r * 0.085, r * 0.1, h * 0.2, 6), opts.cream ? white : cream, [Math.cos(a) * r * 0.92, h * 0.78, Math.sin(a) * r * 0.92]);
    }
    mesh(g, new THREE.TorusGeometry(r * 0.92, r * 0.07, 6, 12), gold, [0, h * 0.89, 0], [Math.PI / 2, 0, 0]);
    // roof + lantern spire
    mesh(g, new THREE.ConeGeometry(r * 1.12, h * 0.16, 10), roof, [0, h * 0.975, 0]);
    mesh(g, new THREE.CylinderGeometry(r * 0.14, r * 0.2, h * 0.1, 6), gold, [0, h * 1.09, 0]);
    mesh(g, new THREE.ConeGeometry(r * 0.2, h * 0.12, 6), roof, [0, h * 1.19, 0]);
    mesh(g, new THREE.SphereGeometry(r * 0.13, 8, 6), gold, [0, h * 1.265, 0]);
    // glowing arched windows
    const nWin = Math.max(2, Math.round(h / 5));
    for (let i = 0; i < nWin; i++) {
      const yy = h * (0.2 + (i / nWin) * 0.5);
      for (let k = 0; k < 3; k++) {
        const a = k * 2.1 + 0.4;
        mesh(g, new THREE.BoxGeometry(r * 0.28, h * 0.055, r * 0.1), win, [Math.cos(a) * r * 0.96, yy, Math.sin(a) * r * 0.96], [0, -a + Math.PI / 2, 0]);
      }
    }
    // supporting buttresses
    for (let i = 0; i < 3; i++) {
      const a = i * 2.1 + 0.2;
      mesh(g, new THREE.BoxGeometry(r * 0.28, h * 0.34, r * 0.5), opts.cream ? white : cream, [Math.cos(a) * r * 1.1, h * 0.17, Math.sin(a) * r * 1.1], [0, -a, 0]);
      mesh(g, new THREE.ConeGeometry(r * 0.2, h * 0.12, 4), roof, [Math.cos(a) * r * 1.1, h * 0.4, Math.sin(a) * r * 1.1]);
    }
    return g;
  }

  _city() {
    const s = this.scene;
    const stone = std('#eceee8', { roughness: 0.72 });
    const cream = std('#d9d2bf', { roughness: 0.78 });
    const gold = std('#edc775', { roughness: 0.32, metalness: 0.72 });
    const blueRoof = std('#3e7fd8', { roughness: 0.42, metalness: 0.3, emissive: '#1d4aa0', emissiveIntensity: 0.15 });
    const goldRoof = std('#d8b05f', { roughness: 0.38, metalness: 0.55 });
    const windowMat = std('#8ad0ff', { roughness: 0.25, emissive: '#5db6ff', emissiveIntensity: 1.0, metalness: 0.2 });
    const rock = std('#8f9eaa', { roughness: 0.9, flat: true });
    const grass = std('#75b56a', { roughness: 0.85 });
    this.cityMats = { white: stone, cream, gold, blueRoof, goldRoof, window: windowMat, rock, grass };
    const city = new THREE.Group(); s.add(city);

    // foundation mass / bridges
    mesh(city, new THREE.BoxGeometry(86, 5, 16), cream, [0, -1.5, -26]);
    mesh(city, new THREE.BoxGeometry(70, 3.5, 14), stone, [0, 1.5, -40]);
    for (let i = 0; i < 9; i++) {
      const x = -36 + i * 9;
      mesh(city, new THREE.CylinderGeometry(1.15, 1.4, 8, 8), stone, [x, 3.2, -22]);
      mesh(city, new THREE.CylinderGeometry(1.5, 1.3, 0.9, 8), gold, [x, 7.4, -22]);
      mesh(city, new THREE.BoxGeometry(9, 1.2, 2.2), cream, [x + 4.5, 9.4, -22]);
    }
    // water cascades under the bridges
    const waterMat = new THREE.MeshStandardMaterial({ color: '#87d2ff', emissive: '#3d9eff', emissiveIntensity: 0.5, transparent: true, opacity: 0.72, roughness: 0.2 });
    for (const x of [-31.5, -13.5, 13.5, 31.5]) {
      mesh(city, new THREE.PlaneGeometry(2.2, 17), waterMat, [x, 4.5, -25.8], [0.12, 0, 0]);
    }

    // spire list — golden ratio composition around centre-right
    const towers = [
      [-33, -46, 24, 2.4, { blue: true }], [-25, -34, 16, 1.9, { blue: false }], [-18, -44, 25, 2.2, { blue: true }],
      [-11, -31, 12, 1.5, { blue: false, cream: true }], [-5.5, -43, 21, 1.9, { blue: true }],
      [12.5, -40, 19, 1.9, { blue: true }], [19, -33, 14, 1.7, { blue: false }], [26, -46, 26, 2.4, { blue: true }],
      [34, -35, 15, 1.8, { blue: false }], [41, -50, 22, 2.2, { blue: true }], [7.5, -49, 16, 1.8, { blue: false, cream: true }],
    ];
    for (const [x, z, h, r, o] of towers) this._makeTower(city, x, z, h, r, o);

    // central sanctum tower with the golden energy beam
    const tx = 3.6, tz = -36;
    const central = new THREE.Group(); central.position.set(tx, 0, tz); city.add(central);
    mesh(central, new THREE.CylinderGeometry(7.2, 8.2, 5, 12), cream, [0, 1.2, 0]);
    mesh(central, new THREE.CylinderGeometry(5.6, 6.4, 2.2, 12), stone, [0, 4.8, 0]);
    mesh(central, new THREE.CylinderGeometry(4.3, 5.2, 12, 12), stone, [0, 11.8, 0]);
    mesh(central, new THREE.TorusGeometry(4.6, 0.42, 6, 24), gold, [0, 8.6, 0], [Math.PI / 2, 0, 0]);
    mesh(central, new THREE.TorusGeometry(4.0, 0.36, 6, 24), gold, [0, 14.8, 0], [Math.PI / 2, 0, 0]);
    mesh(central, new THREE.CylinderGeometry(2.6, 3.5, 9, 10), stone, [0, 22.2, 0]);
    mesh(central, new THREE.CylinderGeometry(3.2, 2.7, 0.8, 12), gold, [0, 17.2, 0]);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      mesh(central, new THREE.CylinderGeometry(0.55, 0.75, 10.5, 7), stone, [Math.cos(a) * 4.4, 11.0, Math.sin(a) * 4.4]);
      mesh(central, new THREE.ConeGeometry(0.75, 2.8, 6), gold, [Math.cos(a) * 4.4, 17.7, Math.sin(a) * 4.4]);
    }
    mesh(central, new THREE.TorusGeometry(3.2, 0.28, 6, 24), gold, [0, 25.5, 0], [Math.PI / 2, 0, 0]);
    mesh(central, new THREE.ConeGeometry(2.5, 6, 10), blueRoof, [0, 30.2, 0]);
    mesh(central, new THREE.ConeGeometry(1.1, 6.5, 8), gold, [0, 35.2, 0]);
    // halo rings around the spire
    const haloMat = basicMat('#ffe6a6', { opacity: 0.55, additive: true });
    const halo1 = mesh(central, new THREE.TorusGeometry(5.8, 0.13, 6, 40), haloMat, [0, 19.5, 0], [Math.PI / 2 + 0.25, 0, 0]);
    const halo2 = mesh(central, new THREE.TorusGeometry(7.6, 0.1, 6, 40), basicMat('#9de7ff', { opacity: 0.45, additive: true }), [0, 20.6, 0], [Math.PI / 2 - 0.3, 0, 0.2]);
    // energy beam
    const beamMat = basicMat('#ffe6a8', { opacity: 0.36, additive: true, depthWrite: false });
    const beam = mesh(central, new THREE.CylinderGeometry(0.55, 0.9, 85, 10, 1, true), beamMat, [0, 55, 0]);
    const beam2 = mesh(central, new THREE.CylinderGeometry(1.7, 2.5, 85, 12, 1, true), basicMat('#ffd98c', { opacity: 0.1, additive: true, depthWrite: false }), [0, 55, 0]);
    const beam3 = mesh(central, new THREE.CylinderGeometry(0.2, 0.35, 85, 8, 1, true), basicMat('#ffffff', { opacity: 0.6, additive: true, depthWrite: false }), [0, 55, 0]);
    const coreGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTexture('rgba(255,236,180,1)', 'rgba(255,200,90,0)'), transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending }));
    coreGlow.position.set(0, 24, 2); coreGlow.scale.set(16, 16, 1); central.add(coreGlow);
    this.beam = beam; this.beam2 = beam2; this.beam3 = beam3; this.coreGlow = coreGlow; this.halo1 = halo1; this.halo2 = halo2;

    // tall suspension arches flanking the sanctum
    for (const side of [-1, 1]) {
      const ax = side * 15.5, az = -17;
      mesh(city, new THREE.BoxGeometry(1.6, 13, 1.6), stone, [ax, 6.5, az]);
      mesh(city, new THREE.BoxGeometry(2.2, 0.9, 2.2), gold, [ax, 13.2, az]);
      mesh(city, new THREE.ConeGeometry(1.2, 2.6, 4), blueRoof, [ax, 14.9, az], [0, Math.PI / 4, 0]);
      for (let k = 0; k < 3; k++) {
        mesh(city, new THREE.BoxGeometry(0.35, 5.5, 0.35), gold, [ax - side * (1.4 + k * 1.5), 10.8, az]);
      }
      mesh(city, new THREE.BoxGeometry(7.2, 0.35, 0.4), gold, [ax - side * 3.4, 13.4, az]);
    }
    // far silhouettes to fill the horizon
    for (const [x, z, h, r] of [[-52, -62, 28, 3], [-43, -72, 36, 3.6], [48, -66, 30, 3.2], [58, -74, 40, 4], [-66, -80, 42, 4], [12, -74, 34, 3.6], [-20, -76, 30, 3.2]]) {
      mesh(city, new THREE.CylinderGeometry(r * 0.55, r, h, 7), std('#c9d9e8', { roughness: 0.9 }), [x, h * 0.5 - 2, z]);
      mesh(city, new THREE.ConeGeometry(r * 0.7, h * 0.25, 7), std('#a9c4df', { roughness: 0.9 }), [x, h * 1.08, z]);
    }
  }

  _clouds() {
    const mat = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#dcecff', emissiveIntensity: 0.22, transparent: true, opacity: 0.9, fog: true });
    const specs = [
      [-24, 13, -32, 4.5], [-11, 19, -48, 5.5], [16, 15, -36, 5], [28, 20, -50, 6], [-34, 22, -58, 6],
      [-3, 23, -62, 7], [8, 12, -49, 4], [-17, 9, -40, 3.8], [23, 9, -30, 4.2], [0, 27, -72, 8],
      [-42, 12, -42, 5], [39, 15, -45, 5], [3, 14, -31, 2.6], [-6, 17, -39, 3.2], [11, 21, -43, 3.6],
    ];
    const geo = new THREE.SphereGeometry(1, 9, 7);
    for (const [x, y, z, s] of specs) {
      const g = new THREE.Group(); g.position.set(x, y, z);
      const puffs = [[0, 0, 0, 1], [0.8, 0.12, 0.1, 0.75], [-0.85, -0.05, 0.05, 0.7], [0.35, 0.42, -0.05, 0.68], [-0.35, 0.3, 0.1, 0.62], [1.45, -0.12, 0, 0.48], [-1.45, -0.15, 0, 0.44]];
      for (const [px, py, pz, ps] of puffs) {
        const m = new THREE.Mesh(geo, mat); m.position.set(px * s * 0.7, py * s * 0.7, pz * s); m.scale.set(ps * s, ps * s * 0.62, ps * s * 0.8); g.add(m);
      }
      this.scene.add(g); this.clouds.push({ group: g, baseX: x, speed: 0.12 + Math.random() * 0.16, phase: Math.random() * 6 });
    }
  }

  _islands() {
    const m = this.cityMats;
    const specs = [[-15.5, 8.5, -19, 1.15, true], [16.5, 11, -24, 1.35, false], [9.5, 6.2, -16, 0.7, true], [-24, 13, -34, 1.5, false]];
    for (const [x, y, z, s, blue] of specs) {
      const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); this.scene.add(g);
      mesh(g, new THREE.CylinderGeometry(2.6, 2.1, 0.7, 9), m.grass, [0, 0, 0]);
      mesh(g, new THREE.ConeGeometry(2.1, 3.6, 8), m.rock, [0, -2.1, 0], [Math.PI, 0.3, 0]);
      mesh(g, new THREE.TorusGeometry(2.4, 0.12, 6, 20), m.gold, [0, 0.2, 0], [Math.PI / 2, 0, 0]);
      this._makeTower(g, 0.2, -0.2, 6.5, 0.85, { blue });
      // tiny trees
      for (const [tx, tz] of [[-1.4, 0.6], [1.5, 0.8], [-0.8, -1.2]]) {
        mesh(g, new THREE.CylinderGeometry(0.12, 0.16, 1.0, 6), std('#7a6245', { roughness: 0.8 }), [tx, 0.85, tz]);
        mesh(g, new THREE.ConeGeometry(0.75, 1.8, 7), std('#5ea86c', { roughness: 0.85 }), [tx, 2.1, tz]);
        mesh(g, new THREE.ConeGeometry(0.55, 1.3, 7), std('#7fc57f', { roughness: 0.85 }), [tx, 2.85, tz]);
      }
      // waterfall
      const fallMat = new THREE.MeshBasicMaterial({ color: '#c5f0ff', transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false, fog: true });
      mesh(g, new THREE.PlaneGeometry(0.9, 7), fallMat, [0.9, -3.4, 1.7], [0.02, 0.4, 0]);
      mesh(g, new THREE.PlaneGeometry(0.5, 6), fallMat, [-0.2, -3.0, 2.0], [0.02, 0.2, 0]);
      this.islands.push({ group: g, baseY: y, phase: x * 0.37, s });
    }
  }

  _motes() {
    const count = 190;
    const pos = new Float32Array(count * 3), col = new Float32Array(count * 3), seed = new Float32Array(count);
    const c1 = new THREE.Color('#ffe4a0'), c2 = new THREE.Color('#8fe8ff');
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 17;
      pos[i * 3 + 1] = 0.4 + Math.random() * 8;
      pos[i * 3 + 2] = -7 + Math.random() * 14;
      const c = Math.random() > 0.45 ? c1 : c2;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; seed[i] = Math.random() * 6.28;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({ size: 0.16, map: makeGlowTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)'), transparent: true, opacity: 0.9, vertexColors: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    const points = new THREE.Points(geo, mat); this.scene.add(points);
    this.motes = { points, base: pos.slice(), seed };
  }

  setHero(heroId, instant = false) {
    const hero = HERO_MAP[heroId] || HERO_MAP.liora;
    this.currentHero = heroId;
    if (this.heroModel) {
      this.heroRoot.remove(this.heroModel);
      disposeObject(this.heroModel);
    }
    const model = buildHeroModel(heroId, { lobby: true });
    model.scale.setScalar(1.48);
    this.heroRoot.add(model);
    this.heroModel = model;
    this.heroRoot.rotation.y = 0;
    this.accent.set(hero.look.accent);
    this.accentRingMat.color.copy(this.accent);
    this.glowDiscMat.color.copy(this.accent);
    this.heroRim.color.set(hero.look.accent);
    this.switchT = instant ? 1 : 0;
    this.pulse = instant ? 0 : 1;
    this.heroModel.userData.flash = instant ? 0 : 0.8;
  }

  setPointer(nx, ny) { this.pointer.tx = Math.max(-1, Math.min(1, nx)); this.pointer.ty = Math.max(-1, Math.min(1, ny)); }

  resize(w, h) {
    const aspect = w / h;
    this.camera.aspect = aspect;
    const portrait = aspect < 0.8;
    if (portrait) {
      this.camera.fov = 37;
      this.camera.position.set(0, 2.95, 12.6);
      this.camera.lookAt(0, 2.42, 0.6);
    } else if (aspect < 1.25) {
      this.camera.fov = 34;
      this.camera.position.set(0.2, 2.85, 10.2);
      this.camera.lookAt(0.05, 2.25, 0.8);
    } else {
      this.camera.fov = 33;
      this.camera.position.set(0.35, 2.8, 8.9);
      this.camera.lookAt(0.05, 2.2, 0.6);
    }
    this.camera.updateProjectionMatrix();
  }

  update(dt) {
    const t = this.time += dt;
    const p = this.pointer;
    p.x += (p.tx - p.x) * Math.min(1, dt * 2.5);
    p.y += (p.ty - p.y) * Math.min(1, dt * 2.5);

    // hero switch pop
    if (this.switchT < 1) this.switchT = Math.min(1, this.switchT + dt * 3.4);
    const st = this.switchT;
    const back = st < 1 ? 1 - Math.pow(1 - st, 3) : 1;
    const overshoot = st < 1 ? Math.sin(st * Math.PI) * 0.06 : 0;
    if (this.heroModel) {
      const s = 1.48 * (0.82 + 0.18 * back + overshoot);
      this.heroModel.scale.setScalar(s);
      this.heroRoot.position.y = 0.52 - (1 - back) * 0.25;
      this.heroRoot.rotation.y = (1 - back) * -0.65 + Math.sin(t * 0.35) * 0.1 + p.x * 0.24;
      animateHeroModel(this.heroModel, dt, t, { lobby: true, flash: Math.max(0, 0.8 - t * 0) * 0 });
      // reset flash quickly after switch
      this.heroModel.userData.flash = Math.max(0, this.heroModel.userData.flash - dt * 2.8);
      this.heroModel.userData.flash = Math.max(0, this.heroModel.userData.flash - dt * 2.8);
      const unit = (this.heroModel.userData.flashMatOverride = null);
      void unit;
    }
    this.pulse = Math.max(0, this.pulse - dt * 1.8);
    const ringPulse = 1 + this.pulse * 0.12 + Math.sin(t * 1.8) * 0.012;
    this.accentRing.scale.setScalar(3.78 * ringPulse);
    this.accentRingMat.opacity = 0.55 + Math.sin(t * 2.2) * 0.18 + this.pulse * 0.4;
    this.glowDiscMat.opacity = 0.16 + Math.sin(t * 1.7) * 0.05 + this.pulse * 0.22;

    // camera parallax + breathing
    const baseZ = this.camera.position.z;
    const portrait = this.camera.aspect < 0.8;
    this.camera.position.x = 0.35 + p.x * (portrait ? 0.25 : 0.5);
    this.camera.position.y = (portrait ? 2.95 : 2.8) + p.y * -0.18 + Math.sin(t * 0.5) * 0.035;
    this.camera.position.z = baseZ;
    this.camera.lookAt(0.05 + p.x * (portrait ? 0.08 : 0.22), (portrait ? 2.42 : 2.2) - p.y * 0.08, 0.6);
    this.heroKey.intensity = 15 + Math.sin(t * 2.3) * 2.5;
    this.heroRim.intensity = 20 + Math.sin(t * 1.7 + 1) * 4;

    // world animation
    for (const c of this.clouds) {
      c.group.position.x = c.baseX + Math.sin(t * c.speed * 0.4 + c.phase) * 2.6;
      c.group.position.y += Math.sin(t * 0.4 + c.phase) * 0.0005;
    }
    for (const isl of this.islands) {
      isl.group.position.y = isl.baseY + Math.sin(t * 0.55 + isl.phase) * 0.28;
      isl.group.rotation.y = Math.sin(t * 0.22 + isl.phase) * 0.07;
    }
    for (const b of this.banners) b.group.rotation.x = Math.sin(t * 1.25 + b.phase) * 0.06 + 0.04;
    for (const r of this.runes) {
      r.mesh.position.y = r.baseY + Math.sin(t * 1.2 + r.phase) * 0.22;
      r.mesh.rotation.y += dt * 0.7;
    }
    if (this.beam) {
      this.beam.material.opacity = 0.3 + Math.sin(t * 1.9) * 0.08;
      this.beam2.material.opacity = 0.08 + Math.sin(t * 1.3 + 1) * 0.035;
      this.beam3.material.opacity = 0.5 + Math.sin(t * 3.1) * 0.18;
      this.coreGlow.material.opacity = 0.8 + Math.sin(t * 2.2) * 0.14;
      this.halo1.rotation.z += dt * 0.12; this.halo2.rotation.z -= dt * 0.09;
    }
    if (this.motes) {
      const arr = this.motes.points.geometry.attributes.position.array;
      for (let i = 0; i < arr.length / 3; i++) {
        const s = this.motes.seed[i];
        arr[i * 3] = this.motes.base[i * 3] + Math.sin(t * 0.32 + s) * 0.55;
        arr[i * 3 + 1] = this.motes.base[i * 3 + 1] + Math.sin(t * 0.5 + s * 1.7) * 0.6;
        arr[i * 3 + 2] = this.motes.base[i * 3 + 2] + Math.cos(t * 0.27 + s) * 0.4;
      }
      this.motes.points.geometry.attributes.position.needsUpdate = true;
      this.motes.points.material.opacity = 0.72 + Math.sin(t * 1.4) * 0.16;
    }
  }
}
