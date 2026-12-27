import * as THREE from 'three';
import { FIELD, PHYS, TEAMS, mulberry32, clamp } from './config.js';

const UP = new THREE.Vector3(0, 1, 0);

/* ------------------------------------------------------------------ */
/*  Procedural textures                                                */
/* ------------------------------------------------------------------ */

function canvasTexture(canvas, { flipY = true, repeat = null, srgb = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.flipY = flipY;
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  tex.anisotropy = 8;
  return tex;
}

function makePitchTexture() {
  const W = 1360;
  const H = 2100;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  const X = (x) => ((x + FIELD.halfW) / (FIELD.halfW * 2)) * W;
  const Y = (z) => ((FIELD.halfL - z) / (FIELD.halfL * 2)) * H;
  const SX = W / (FIELD.halfW * 2);
  const SY = H / (FIELD.halfL * 2);
  const rnd = mulberry32(4172);

  // Mowing stripes run across the pitch.
  const bands = 14;
  for (let i = 0; i < bands; i++) {
    const y0 = (i / bands) * H;
    const y1 = ((i + 1) / bands) * H;
    g.fillStyle = i % 2 === 0 ? '#338f43' : '#3d9d4c';
    g.fillRect(0, y0, W, y1 + 1);
    // faint mowing sheen
    const grad = g.createLinearGradient(0, y0, 0, y1);
    grad.addColorStop(0, 'rgba(255,255,255,0.035)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.045)');
    g.fillStyle = grad;
    g.fillRect(0, y0, W, y1);
  }
  // Cross mow checkers, very subtle
  for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) continue;
    g.fillStyle = 'rgba(255,255,255,0.018)';
    g.fillRect((i / 10) * W, 0, W / 10, H);
  }

  // Grass speckle
  for (let i = 0; i < 26000; i++) {
    const x = rnd() * W;
    const y = rnd() * H;
    const l = rnd();
    g.fillStyle = l > 0.5 ? 'rgba(225,255,190,0.055)' : 'rgba(0,45,15,0.07)';
    g.fillRect(x, y, 1 + rnd() * 2.2, 1 + rnd() * 3.4);
  }
  // Broad diagonal mowing streaks
  g.save();
  g.globalAlpha = 0.035;
  for (let i = -20; i < 50; i++) {
    g.fillStyle = i % 2 ? '#ffffff' : '#001a08';
    g.beginPath();
    g.moveTo(i * 64, 0);
    g.lineTo(i * 64 + 26, 0);
    g.lineTo(i * 64 + 26 + 500, H);
    g.lineTo(i * 64 + 500, H);
    g.closePath();
    g.fill();
  }
  g.restore();

  // Wear around goals, center and technical areas
  const wear = (x, z, rx, rz, alpha) => {
    g.save();
    g.translate(X(x), Y(z));
    g.scale(rx * SX, rz * SY);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    gr.addColorStop(0, `rgba(190,165,100,${alpha})`);
    gr.addColorStop(0.6, `rgba(160,145,85,${alpha * 0.45})`);
    gr.addColorStop(1, 'rgba(120,120,60,0)');
    g.fillStyle = gr;
    g.beginPath();
    g.arc(0, 0, 1, 0, Math.PI * 2);
    g.fill();
    g.restore();
  };
  wear(0, 51.2, 7, 3.2, 0.26);
  wear(0, -51.2, 7, 3.2, 0.26);
  wear(0, 41.6, 3.2, 3.6, 0.22);
  wear(0, -41.6, 3.2, 3.6, 0.22);
  wear(0, 0, 5, 5, 0.17);
  wear(0, 12, 3, 9, 0.07);

  // ---- Markings ----
  const lw = 0.16;
  g.strokeStyle = 'rgba(248, 251, 240, 0.95)';
  g.fillStyle = 'rgba(248, 251, 240, 0.95)';
  g.lineWidth = lw * SX;
  g.lineJoin = 'miter';
  const inset = 0.18;

  // Touchlines & goal lines
  g.strokeRect(X(-FIELD.halfW + inset), Y(FIELD.halfL - inset), (FIELD.halfW * 2 - inset * 2) * SX, (FIELD.halfL * 2 - inset * 2) * SY);
  // Halfway line
  g.beginPath();
  g.moveTo(X(-FIELD.halfW + inset), Y(0));
  g.lineTo(X(FIELD.halfW - inset), Y(0));
  g.stroke();
  // Centre circle & spot
  g.beginPath();
  g.ellipse(X(0), Y(0), 9.15 * SX, 9.15 * SY, 0, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.arc(X(0), Y(0), 0.32 * SX, 0, Math.PI * 2);
  g.fill();

  // Watermark crest inside the centre circle
  g.save();
  g.globalAlpha = 0.13;
  g.fillStyle = '#ffffff';
  g.font = 'italic 124px "Bebas Neue", "Arial Narrow", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('GOLAZO', X(0), Y(0) + 8);
  g.restore();

  const drawBox = (sign) => {
    const line = sign * FIELD.halfL;
    // Penalty area
    const penD = 16.5;
    const penW = 20.16;
    g.strokeRect(
      Math.min(X(-penW), X(penW)),
      Math.min(Y(line - sign * penD), Y(line)),
      penW * 2 * SX,
      penD * SY
    );
    // Six yard box
    const sixD = 5.5;
    const sixW = 9.16;
    g.strokeRect(
      Math.min(X(-sixW), X(sixW)),
      Math.min(Y(line - sign * sixD), Y(line)),
      sixW * 2 * SX,
      sixD * SY
    );
    // Penalty spot
    g.beginPath();
    g.arc(X(0), Y(line - sign * 11), 0.28 * SX, 0, Math.PI * 2);
    g.fill();
    // Penalty arc (D), outside the box
    g.save();
    g.beginPath();
    // clip to the half-space outside the penalty box
    const edgeY = Y(line - sign * penD);
    if (sign > 0) g.rect(0, edgeY, W, H - edgeY);
    else g.rect(0, 0, W, edgeY);
    g.clip();
    g.beginPath();
    g.ellipse(X(0), Y(line - sign * 11), 9.15 * SX, 9.15 * SY, 0, 0, Math.PI * 2);
    g.stroke();
    g.restore();
  };
  drawBox(1);
  drawBox(-1);

  // Corner arcs
  const cornerArc = (cx, cz, a0, a1) => {
    g.beginPath();
    g.ellipse(X(cx), Y(cz), 1.0 * SX, 1.0 * SY, 0, a0, a1);
    g.stroke();
  };
  // canvas coordinates: y increases toward -Z
  cornerArc(FIELD.halfW, FIELD.halfL, Math.PI / 2, Math.PI); // top-right (north-east)
  cornerArc(-FIELD.halfW, FIELD.halfL, 0, Math.PI / 2); // top-left (north-west)
  cornerArc(FIELD.halfW, -FIELD.halfL, Math.PI, Math.PI * 1.5); // bottom-right
  cornerArc(-FIELD.halfW, -FIELD.halfL, Math.PI * 1.5, Math.PI * 2); // bottom-left

  // Soft edge vignette on the grass
  const vg = g.createLinearGradient(0, 0, 0, H);
  vg.addColorStop(0, 'rgba(0,20,5,0.18)');
  vg.addColorStop(0.08, 'rgba(0,20,5,0)');
  vg.addColorStop(0.92, 'rgba(0,20,5,0)');
  vg.addColorStop(1, 'rgba(0,20,5,0.2)');
  g.fillStyle = vg;
  g.fillRect(0, 0, W, H);

  return canvasTexture(c, { flipY: false });
}

function makeApronTexture() {
  const s = 256;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d');
  g.fillStyle = '#2c7d3d';
  g.fillRect(0, 0, s, s);
  const rnd = mulberry32(99);
  for (let i = 0; i < 1600; i++) {
    const a = rnd();
    g.fillStyle = a > 0.5 ? 'rgba(255,255,220,0.035)' : 'rgba(0,35,10,0.07)';
    const x = rnd() * s;
    const y = rnd() * s;
    g.fillRect(x, y, 1 + rnd() * 3, 1 + rnd() * 2);
  }
  return canvasTexture(c, { repeat: [10, 14] });
}

function makeAdTexture(variant) {
  const W = 1024;
  const H = 80;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  const themes = [
    { bg: ['#07162b', '#0c2344'], main: '#d8ff3e', sub: '#ffffff', text: 'GOLAZO', tag: 'MATCHDAY LIVE' },
    { bg: ['#1e50ff', '#2d6bff'], main: '#ffffff', sub: '#bfe7ff', text: 'VOLT', tag: 'ENERGY' },
    { bg: ['#fff3e6', '#ffe7d4'], main: '#ff4353', sub: '#17223b', text: 'CORAL', tag: 'UNITED' },
    { bg: ['#10251a', '#173423'], main: '#f6ffd6', sub: '#d8ff3e', text: 'PITCH+', tag: 'TURF CLUB' },
  ];
  const th = themes[variant % themes.length];
  const grad = g.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, th.bg[0]);
  grad.addColorStop(1, th.bg[1]);
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  // decorative slashes
  g.save();
  g.globalAlpha = 0.2;
  g.fillStyle = th.main;
  for (let i = 0; i < 8; i++) {
    g.beginPath();
    g.moveTo(700 + i * 46, 0);
    g.lineTo(726 + i * 46, 0);
    g.lineTo(684 + i * 46, H);
    g.lineTo(658 + i * 46, H);
    g.closePath();
    g.fill();
  }
  g.restore();
  g.fillStyle = th.main;
  g.fillRect(0, 0, 10, H);
  g.fillRect(0, H - 5, W, 5);
  g.font = 'italic 60px "Bebas Neue", "Arial Narrow", sans-serif';
  g.textBaseline = 'middle';
  g.textAlign = 'left';
  g.fillStyle = th.main;
  g.fillText(th.text, 36, H / 2 + 3);
  const w = g.measureText(th.text).width;
  g.fillStyle = th.sub;
  g.font = '700 18px "Manrope", Arial, sans-serif';
  g.fillText(th.tag, 56 + w, H / 2 + 4);
  // right-hand badge
  g.strokeStyle = th.main;
  g.lineWidth = 2;
  g.strokeRect(W - 118, 18, 88, 44);
  g.fillStyle = th.main;
  g.font = 'italic 32px "Bebas Neue", sans-serif';
  g.textAlign = 'center';
  g.fillText(variant % 2 === 0 ? '90+3' : 'LIVE', W - 74, H / 2 + 3);
  return canvasTexture(c);
}

function makeBannerTexture({ bg, accent, text, sub, pattern = 'stripes', align = 'left' }) {
  const W = 1024;
  const H = 80;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  if (pattern === 'stripes') {
    g.save();
    g.globalAlpha = 0.12;
    g.fillStyle = accent;
    for (let i = 0; i < 30; i += 2) g.fillRect(i * 38, 0, 38, H);
    g.restore();
  } else if (pattern === 'chevrons') {
    g.save();
    g.globalAlpha = 0.16;
    g.fillStyle = accent;
    for (let i = 0; i < 16; i++) {
      g.beginPath();
      g.moveTo(i * 84 - 30, H);
      g.lineTo(i * 84 + 18, H);
      g.lineTo(i * 84 + 66, 0);
      g.lineTo(i * 84 + 18, 0);
      g.closePath();
      g.fill();
    }
    g.restore();
  } else if (pattern === 'dots') {
    g.save();
    g.globalAlpha = 0.18;
    g.fillStyle = accent;
    for (let y = 16; y < H; y += 26) {
      for (let x = 16 + ((y / 26) % 2) * 14; x < W; x += 28) {
        g.beginPath();
        g.arc(x, y, 4, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();
  }
  g.fillStyle = accent;
  g.fillRect(0, 0, 14, H);
  g.fillRect(0, H - 6, W, 6);
  g.textBaseline = 'middle';
  if (align === 'center') {
    g.textAlign = 'center';
    g.font = 'italic 62px "Bebas Neue", "Arial Narrow", sans-serif';
    g.fillStyle = accent;
    g.fillText(text, W / 2, H / 2 + 1);
  } else {
    g.textAlign = 'left';
    g.font = 'italic 60px "Bebas Neue", "Arial Narrow", sans-serif';
    g.fillStyle = '#ffffff';
    g.fillText(text, 36, H / 2 + 2);
    const w = g.measureText(text).width;
    g.font = '800 17px "Manrope", Arial, sans-serif';
    g.fillStyle = accent;
    g.fillText(sub, 56 + w, H / 2 + 5);
    g.textAlign = 'right';
    g.font = '700 17px "Manrope", Arial, sans-serif';
    g.fillText(sub ? 'EST. 2026' : '', W - 32, H / 2 + 5);
  }
  return canvasTexture(c);
}

function makeFloodlightTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#111a27';
  g.fillRect(0, 0, 256, 128);
  for (let ry = 0; ry < 3; ry++) {
    for (let rx = 0; rx < 7; rx++) {
      const x = 18 + rx * 34;
      const y = 20 + ry * 38;
      const gr = g.createRadialGradient(x, y, 1, x, y, 16);
      gr.addColorStop(0, '#ffffff');
      gr.addColorStop(0.45, '#fff4c8');
      gr.addColorStop(1, '#b5c9e8');
      g.fillStyle = gr;
      g.beginPath();
      g.roundRect(x - 12, y - 13, 24, 26, 5);
      g.fill();
    }
  }
  return canvasTexture(c);
}

function makeScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 360;
  const tex = canvasTexture(c);
  return { canvas: c, ctx: c.getContext('2d'), tex };
}

function makeReticleTexture() {
  const s = 160;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d');
  g.clearRect(0, 0, s, s);
  g.translate(s / 2, s / 2);
  const draw = (color, blur, width) => {
    g.save();
    g.strokeStyle = color;
    g.fillStyle = color;
    g.shadowColor = color;
    g.shadowBlur = blur;
    g.lineWidth = width;
    g.beginPath();
    g.arc(0, 0, 56, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.arc(0, 0, 33, 0, Math.PI * 2);
    g.globalAlpha = 0.65;
    g.stroke();
    g.globalAlpha = 1;
    g.beginPath();
    g.arc(0, 0, 7, 0, Math.PI * 2);
    g.fill();
    for (let i = 0; i < 4; i++) {
      g.save();
      g.rotate((i * Math.PI) / 2);
      g.fillRect(-4, -76, 8, 24);
      g.restore();
    }
    g.restore();
  };
  draw('#d8ff3e', 12, 7);
  draw('#ffffff', 0, 2.5);
  return canvasTexture(c);
}

/* ------------------------------------------------------------------ */
/*  Sky                                                                */
/* ------------------------------------------------------------------ */

function createSky(scene, sunDir) {
  const uniforms = {
    topColor: { value: new THREE.Color(0x2567c9) },
    midColor: { value: new THREE.Color(0x7cb9ef) },
    horizonColor: { value: new THREE.Color(0xffd2a0) },
    lowColor: { value: new THREE.Color(0xffe6c0) },
    sunDir: { value: sunDir.clone() },
    sunColor: { value: new THREE.Color(0xfff2cf) },
  };
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 horizonColor;
      uniform vec3 lowColor;
      uniform vec3 sunDir;
      uniform vec3 sunColor;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.24, h));
        col = mix(col, topColor, smoothstep(0.18, 0.72, h));
        col = mix(col, lowColor, smoothstep(0.02, -0.12, h));
        float sd = max(dot(d, normalize(sunDir)), 0.0);
        // broad warm glow + tight disc
        col += sunColor * pow(sd, 7.0) * 0.22;
        col += sunColor * pow(sd, 60.0) * 0.42;
        col += vec3(1.0, 0.96, 0.85) * smoothstep(0.99945, 0.99982, sd) * 2.2;
        // horizon haze
        float haze = exp(-abs(h) * 16.0);
        col = mix(col, vec3(1.0, 0.86, 0.72), haze * 0.26);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(520, 40, 24), mat);
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  scene.add(sky);

  // Wispy cloud puffs far away
  const cloudMat = new THREE.MeshBasicMaterial({
    color: 0xfff1df,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    fog: false,
  });
  const cloudGeo = new THREE.IcosahedronGeometry(1, 1);
  const clouds = new THREE.Group();
  const rnd = mulberry32(773);
  for (let i = 0; i < 9; i++) {
    const cluster = new THREE.Group();
    const ang = -Math.PI * 0.92 + rnd() * Math.PI * 1.85;
    const dist = 330 + rnd() * 120;
    cluster.position.set(Math.sin(ang) * dist, 80 + rnd() * 90, Math.cos(ang) * dist);
    for (let j = 0; j < 4; j++) {
      const m = new THREE.Mesh(cloudGeo, cloudMat);
      m.position.set((rnd() - 0.5) * 58, (rnd() - 0.5) * 7, (rnd() - 0.5) * 22);
      m.scale.set(18 + rnd() * 24, 4 + rnd() * 4, 10 + rnd() * 8);
      cluster.add(m);
    }
    cluster.lookAt(0, 40, 0);
    clouds.add(cluster);
  }
  scene.add(clouds);
  return { sky, clouds };
}

/* ------------------------------------------------------------------ */
/*  Goals + nets                                                       */
/* ------------------------------------------------------------------ */

function tube(a, b, r, mat, radial = 10) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, radial), mat);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(UP, dir.normalize());
  mesh.castShadow = true;
  return mesh;
}

function createGoal(sign) {
  const group = new THREE.Group();
  group.name = sign > 0 ? 'north-goal' : 'south-goal';
  const half = FIELD.goalHalf;
  const H = FIELD.goalH;
  const depth = FIELD.goalDepth;
  const zLine = sign * FIELD.halfL;
  const backZ = zLine + sign * depth;
  const backTopY = H - 0.28;
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xf7f9fc, roughness: 0.36, metalness: 0.25 });
  const backFrameMat = new THREE.MeshStandardMaterial({ color: 0xdde3ec, roughness: 0.5, metalness: 0.15 });
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  // Main frame
  group.add(tube(V(-half, 0, zLine), V(-half, H, zLine), FIELD.postR, frameMat, 14));
  group.add(tube(V(half, 0, zLine), V(half, H, zLine), FIELD.postR, frameMat, 14));
  group.add(tube(V(-half - FIELD.postR, H, zLine), V(half + FIELD.postR, H, zLine), FIELD.postR, frameMat, 14));

  // Back frame: ground rails, back posts and slanted top rails
  group.add(tube(V(-half, 0.06, zLine), V(-half, 0.06, backZ), 0.055, backFrameMat));
  group.add(tube(V(half, 0.06, zLine), V(half, 0.06, backZ), 0.055, backFrameMat));
  group.add(tube(V(-half, 0.06, backZ), V(-half, backTopY, backZ), 0.055, backFrameMat));
  group.add(tube(V(half, 0.06, backZ), V(half, backTopY, backZ), 0.055, backFrameMat));
  group.add(tube(V(-half, backTopY, backZ), V(half, backTopY, backZ), 0.055, backFrameMat));
  group.add(tube(V(-half, H, zLine), V(-half, backTopY, backZ), 0.05, backFrameMat));
  group.add(tube(V(half, H, zLine), V(half, backTopY, backZ), 0.05, backFrameMat));

  // Small stay poles behind the net
  group.add(tube(V(0, backTopY, backZ), V(0, 0.1, backZ + sign * 0.32), 0.035, backFrameMat));
  group.add(tube(V(-half, backTopY, backZ), V(-half, 0.1, backZ + sign * 0.3), 0.035, backFrameMat));
  group.add(tube(V(half, backTopY, backZ), V(half, 0.1, backZ + sign * 0.3), 0.035, backFrameMat));

  // ----- Net grid (line segments) -----
  const netPos = [];
  const netMat = new THREE.LineBasicMaterial({ color: 0xf2f5fa, transparent: true, opacity: 0.62, depthWrite: false });
  const backPos = [];
  const backBase = [];
  const backC = 16;
  const backR = 8;
  const line = (a, b) => {
    netPos.push(a[0], a[1], a[2], b[0], b[1], b[2]);
  };
  // Back net grid
  for (let ci = 0; ci <= backC; ci++) {
    const x = -half + (ci / backC) * half * 2;
    for (let ri = 0; ri < backR; ri++) {
      const y0 = (ri / backR) * backTopY;
      const y1 = ((ri + 1) / backR) * backTopY;
      backPos.push(x, y0, backZ, x, y1, backZ);
      backBase.push(x, y0, backZ, x, y1, backZ);
    }
  }
  for (let ri = 0; ri <= backR; ri++) {
    const y = (ri / backR) * backTopY;
    for (let ci = 0; ci < backC; ci++) {
      const x0 = -half + (ci / backC) * half * 2;
      const x1 = -half + ((ci + 1) / backC) * half * 2;
      backPos.push(x0, y, backZ, x1, y, backZ);
      backBase.push(x0, y, backZ, x1, y, backZ);
    }
  }
  // Side nets (both sides)
  const sideCols = 6;
  const sideRows = 6;
  for (const sx of [-half, half]) {
    const topAt = (t) => H + (backTopY - H) * t;
    for (let ci = 0; ci <= sideCols; ci++) {
      const t = ci / sideCols;
      const z = zLine + (backZ - zLine) * t;
      for (let ri = 0; ri < sideRows; ri++) {
        line([sx, (ri / sideRows) * topAt(t), z], [sx, ((ri + 1) / sideRows) * topAt(t), z]);
      }
    }
    for (let ri = 0; ri <= sideRows; ri++) {
      const f = ri / sideRows;
      for (let ci = 0; ci < sideCols; ci++) {
        const t0 = ci / sideCols;
        const t1 = (ci + 1) / sideCols;
        line(
          [sx, f * topAt(t0), zLine + (backZ - zLine) * t0],
          [sx, f * topAt(t1), zLine + (backZ - zLine) * t1]
        );
      }
    }
  }
  // Top net
  const topCols = 16;
  const topRows = 5;
  for (let ci = 0; ci <= topCols; ci++) {
    const x = -half + (ci / topCols) * half * 2;
    for (let ri = 0; ri < topRows; ri++) {
      const t0 = ri / topRows;
      const t1 = (ri + 1) / topRows;
      line(
        [x, H + (backTopY - H) * t0, zLine + (backZ - zLine) * t0],
        [x, H + (backTopY - H) * t1, zLine + (backZ - zLine) * t1]
      );
    }
  }
  for (let ri = 0; ri <= topRows; ri++) {
    const t = ri / topRows;
    const y = H + (backTopY - H) * t;
    const z = zLine + (backZ - zLine) * t;
    for (let ci = 0; ci < topCols; ci++) {
      const x0 = -half + (ci / topCols) * half * 2;
      const x1 = -half + ((ci + 1) / topCols) * half * 2;
      line([x0, y, z], [x1, y, z]);
    }
  }
  const netGeo = new THREE.BufferGeometry();
  netGeo.setAttribute('position', new THREE.Float32BufferAttribute(netPos, 3));
  const netMesh = new THREE.LineSegments(netGeo, netMat);
  netMesh.frustumCulled = false;
  group.add(netMesh);

  // Back net as its own bulging geometry
  const backGeo = new THREE.BufferGeometry();
  const backAttr = new THREE.BufferAttribute(new Float32Array(backPos), 3);
  backAttr.setUsage(THREE.DynamicDrawUsage);
  backGeo.setAttribute('position', backAttr);
  const backMesh = new THREE.LineSegments(backGeo, netMat);
  backMesh.frustumCulled = false;
  group.add(backMesh);

  // Very faint veil so the net reads from distance
  const veilMat = new THREE.MeshBasicMaterial({
    color: 0xf4f7ff,
    transparent: true,
    opacity: 0.055,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const backVeil = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, backTopY, 1, 1), veilMat);
  backVeil.position.set(0, backTopY / 2, backZ);
  group.add(backVeil);
  for (const sx of [-half, half]) {
    const g = new THREE.BufferGeometry();
    const v = new Float32Array([
      sx, 0, zLine, sx, 0, backZ, sx, backTopY, backZ,
      sx, 0, zLine, sx, backTopY, backZ, sx, H, zLine,
    ]);
    g.setAttribute('position', new THREE.BufferAttribute(v, 3));
    group.add(new THREE.Mesh(g, veilMat));
  }
  {
    const g = new THREE.BufferGeometry();
    const v = new Float32Array([
      -half, H, zLine, half, H, zLine, half, backTopY, backZ,
      -half, H, zLine, half, backTopY, backZ, -half, backTopY, backZ,
    ]);
    g.setAttribute('position', new THREE.BufferAttribute(v, 3));
    group.add(new THREE.Mesh(g, veilMat));
  }

  // Goal line anchor / tiny sensors (pure visuals)
  sceneAddGoalDetails(group, sign, zLine);

  return {
    group,
    sign,
    zLine,
    backZ,
    backGeo,
    backAttr,
    backPos: new Float32Array(backPos),
    backBase: new Float32Array(backBase),
    bulgeT: -1,
    hitX: 0,
    hitY: 1,
    triggerBulge(x, y) {
      this.bulgeT = 0;
      this.hitX = x;
      this.hitY = y;
    },
    reset() {
      this.bulgeT = -1;
      backAttr.array.set(this.backPos);
      backAttr.needsUpdate = true;
    },
    update(dt) {
      if (this.bulgeT < 0) return;
      this.bulgeT += dt;
      const p = this.bulgeT / 1.05;
      if (p >= 1) {
        this.bulgeT = -1;
        backAttr.array.set(backPos);
        backAttr.needsUpdate = true;
        return;
      }
      const amp = Math.exp(-2.4 * p) * Math.sin(p * Math.PI * 2.25) * 0.78;
      const arr = backAttr.array;
      // vertices per line-segment endpoint; recompute z from base
      for (let i = 0; i < arr.length; i += 3) {
        const x = backBase[i];
        const y = backBase[i + 1];
        const gx = (x - this.hitX) / 1.05;
        const gy = (y - this.hitY) / 0.85;
        const gauss = Math.exp(-(gx * gx + gy * gy) * 0.9) + 0.16;
        arr[i + 2] = backBase[i + 2] + sign * amp * gauss;
      }
      backAttr.needsUpdate = true;
    },
  };
}

function sceneAddGoalDetails(group, sign, zLine) {
  // subtle anchor plates under the posts
  const mat = new THREE.MeshStandardMaterial({ color: 0xc9d1dc, roughness: 0.5, metalness: 0.2 });
  for (const sx of [-1, 1]) {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.04, 12), mat);
    plate.position.set(sx * FIELD.goalHalf, 0.03, zLine);
    group.add(plate);
  }
}

/* ------------------------------------------------------------------ */
/*  Stadium bowl                                                       */
/* ------------------------------------------------------------------ */

function makeWedgeGeometry(depth, length, yFront, yRise) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(depth, 0);
  shape.lineTo(depth, yFront + yRise);
  shape.lineTo(0, yFront);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: length, bevelEnabled: false, steps: 1 });
  geo.translate(0, 0, -length / 2);
  return geo;
}

function createStadium(scene) {
  const group = new THREE.Group();
  const rnd = mulberry32(20261);
  const concrete = new THREE.MeshStandardMaterial({ color: 0xb9bec7, roughness: 0.92 });
  const concreteDark = new THREE.MeshStandardMaterial({ color: 0x7c8490, roughness: 0.92 });
  const fasciaMat = new THREE.MeshStandardMaterial({ color: 0x0d1a2d, roughness: 0.7 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x263246, roughness: 0.6, metalness: 0.15 });
  const railMat = new THREE.MeshStandardMaterial({ color: 0xd8ff3e, roughness: 0.5, metalness: 0.1 });

  const rowsLower = 9;
  const rowsUpper = 8;
  const rowDepth = 0.82;
  const rowRise = 0.52;
  const walkway = 3.1;
  const depthLower = rowsLower * rowDepth;
  const depthUpper = rowsUpper * rowDepth;
  const frontLowerY = 1.2;
  const frontUpperY = 8.25;
  const upperOffset = depthLower + walkway;
  const rearOut = upperOffset + depthUpper;

  // rampRy: rotation for the extruded terrace (local +X -> outward, local +Z -> along stand)
  // crowdRy: yaw that makes a fan / seat face the pitch
  // bannerRy: plane yaw for readable banners viewed from the pitch (normal faces away)
  const stands = [
    { id: 'west', axis: 'x', s: -1, front: 44.8, px: -44.8, pz: 0, length: 104, rampRy: Math.PI, crowdRy: Math.PI / 2, bannerRy: -Math.PI / 2, homeShare: 0.52, banner: 'AZURE FC', sub: 'THE BLUE WALL', bg: '#123bd6', accent: '#d8ff3e', pattern: 'stripes' },
    { id: 'east', axis: 'x', s: 1, front: 44.8, px: 44.8, pz: 0, length: 104, rampRy: 0, crowdRy: -Math.PI / 2, bannerRy: Math.PI / 2, homeShare: 0.48, banner: 'THIS IS FOOTBALL', sub: 'GOLAZO PARK', bg: '#0a1628', accent: '#d8ff3e', pattern: 'chevrons' },
    { id: 'south', axis: 'z', s: -1, front: 63.4, px: 0, pz: -63.4, length: 86, rampRy: Math.PI / 2, crowdRy: 0, bannerRy: Math.PI, homeShare: 0.8, banner: 'AZURE FC', sub: 'EST. 2026', bg: '#123bd6', accent: '#ffffff', pattern: 'dots' },
    { id: 'north', axis: 'z', s: 1, front: 63.4, px: 0, pz: 63.4, length: 86, rampRy: -Math.PI / 2, crowdRy: Math.PI, bannerRy: 0, homeShare: 0.12, banner: 'CORAL ARMY', sub: 'UNITED WE STAND', bg: '#c92438', accent: '#ffe7d4', pattern: 'chevrons' },
  ];

  // stand-local (outward, along) -> world x/z
  const localToWorld = (st, out, along) => {
    if (st.axis === 'x') return [st.s * (st.front + out), along];
    return [along, st.s * (st.front + out)];
  };

  const seatSpots = [];
  const fanPalette = [
    [TEAMS.home.primary, TEAMS.home.primary, TEAMS.home.primary, 0x3f75ff, 0x7fb6ff, 0xf4f7ff, 0x0e2254, TEAMS.home.accent],
    [TEAMS.away.primary, TEAMS.away.primary, 0xff6b5e, 0xffb3a6, 0xfff3ec, 0x3a1420, 0x1a1420, TEAMS.away.gk],
  ];
  const neutrals = [0xf4ecd9, 0x222222, 0x4f8cff, 0xffd23f, 0xffffff];

  for (const st of stands) {
    const len = st.length;

    // ---------- Lower tier ----------
    const lower = new THREE.Mesh(makeWedgeGeometry(depthLower, len, frontLowerY, rowsLower * rowRise), concrete);
    lower.position.set(st.px, 0, st.pz);
    lower.rotation.y = st.rampRy;
    lower.receiveShadow = true;
    lower.castShadow = true;
    group.add(lower);

    // ---------- Walkway ----------
    const walkPos = localToWorld(st, depthLower + walkway / 2, 0);
    const walk = new THREE.Mesh(new THREE.BoxGeometry(walkway + 0.2, 0.36, len), concreteDark);
    walk.position.set(walkPos[0], frontLowerY + rowsLower * rowRise - 0.08, walkPos[1]);
    walk.rotation.y = st.rampRy;
    walk.receiveShadow = true;
    group.add(walk);

    // ---------- Upper tier ----------
    const upper = new THREE.Mesh(makeWedgeGeometry(depthUpper, len, frontUpperY, rowsUpper * rowRise), concrete);
    const upPos = localToWorld(st, upperOffset, 0);
    upper.position.set(upPos[0], 0, upPos[1]);
    upper.rotation.y = st.rampRy;
    upper.receiveShadow = true;
    upper.castShadow = true;
    group.add(upper);

    // ---------- Upper fascia + lime trim ----------
    const fasciaPos = localToWorld(st, upperOffset - 0.13, 0);
    const fascia = new THREE.Mesh(new THREE.BoxGeometry(0.28, frontUpperY - 5.9, len), fasciaMat);
    fascia.position.set(fasciaPos[0], (frontUpperY + 5.9) / 2 - 0.55, fasciaPos[1]);
    fascia.rotation.y = st.rampRy;
    fascia.castShadow = true;
    fascia.receiveShadow = true;
    group.add(fascia);

    const trimPos = localToWorld(st, upperOffset - 0.32, 0);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, len), railMat);
    trim.position.set(trimPos[0], frontUpperY - 0.58, trimPos[1]);
    trim.rotation.y = st.rampRy;
    group.add(trim);

    // ---------- Banner ----------
    const bannerTex = makeBannerTexture({ bg: st.bg, accent: st.accent, text: st.banner, sub: st.sub, pattern: st.pattern, align: 'left' });
    const bannerMat = new THREE.MeshBasicMaterial({ map: bannerTex, side: THREE.DoubleSide, toneMapped: false });
    const bw = Math.min(len * 0.68, 58);
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(bw, 1.5), bannerMat);
    const bPos = localToWorld(st, upperOffset - 0.31, st.axis === 'z' ? 0 : -len * 0.01);
    banner.position.set(bPos[0], 7.02, bPos[1]);
    banner.rotation.y = st.bannerRy;
    group.add(banner);

    // ---------- Crowd seats for this stand ----------
    const addTierSpots = (outBase, yFront, rows) => {
      for (let r = 0; r < rows; r++) {
        const out = outBase + (r + 0.52) * rowDepth;
        const ySeat = yFront + (r + 0.52) * rowRise;
        for (let along = -len / 2 + 0.55; along <= len / 2 - 0.55; along += 0.77) {
          const aislePos = (((along + len / 2 + 0.4) % 13.5) + 13.5) % 13.5;
          if (aislePos < 0.55) continue;
          if (rnd() > 0.88) continue;
          const jx = (rnd() - 0.5) * 0.1;
          const ja = (rnd() - 0.5) * 0.14;
          const [x, z] = localToWorld(st, out + jx, along + ja);
          let palIdx = rnd() < st.homeShare ? 0 : 1;
          if (rnd() < 0.055) palIdx = -1;
          seatSpots.push({ x, y: ySeat, z, ry: st.crowdRy + (rnd() - 0.5) * 0.12, palIdx, rnd: rnd() });
        }
      }
    };
    addTierSpots(0, frontLowerY, rowsLower);
    addTierSpots(upperOffset, frontUpperY, rowsUpper);

    // ---------- Front rail ----------
    const railPos = localToWorld(st, 0.15, 0);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, len), railMat);
    rail.position.set(railPos[0], frontLowerY + 0.55, railPos[1]);
    rail.rotation.y = st.rampRy;
    group.add(rail);

    // ---------- Rear wall ----------
    const rearPos = localToWorld(st, rearOut + 0.2, 0);
    const rearH = 16.6;
    const rear = new THREE.Mesh(new THREE.BoxGeometry(0.6, rearH, len + 1.2), fasciaMat);
    rear.position.set(rearPos[0], rearH / 2 - 0.5, rearPos[1]);
    rear.rotation.y = st.rampRy;
    group.add(rear);

    // ---------- Roof canopy (only over the back rows, so the bowl stays readable from above) ----------
    const roofWidth = 8.8;
    const roofAngle = 0.075;
    const roofStart = rearOut - 5.6;
    const rOut = roofStart + roofWidth / 2;
    const roofPivot = new THREE.Group();
    const pivotPos = localToWorld(st, rOut, 0);
    roofPivot.position.set(pivotPos[0], 17.45, pivotPos[1]);
    roofPivot.rotation.y = st.rampRy;

    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(roofWidth, 0.3, len + 2.6), roofMat);
    roofSlab.rotation.z = roofAngle;
    roofSlab.castShadow = true;
    roofSlab.receiveShadow = true;
    roofPivot.add(roofSlab);

    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.72, len + 2.6), fasciaMat);
    edge.position.set(-roofWidth / 2 + 0.12, -(roofWidth / 2) * Math.sin(roofAngle) - 0.02, 0);
    roofPivot.add(edge);
    const edgeLight = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, len + 2.6), railMat);
    edgeLight.position.copy(edge.position);
    edgeLight.position.y -= 0.33;
    edgeLight.position.x -= 0.03;
    roofPivot.add(edgeLight);

    for (const along of [-len * 0.38, -len * 0.13, len * 0.13, len * 0.38]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 17.45, 10), roofMat);
      col.position.set(-roofWidth / 2 + 0.5, -8.7 - (roofWidth / 2) * Math.sin(roofAngle), along);
      roofPivot.add(col);
    }
    group.add(roofPivot);
  }

  // ---------- Instanced crowd ----------
  const bodyGeo = new THREE.BoxGeometry(0.44, 0.52, 0.3);
  const headGeo = new THREE.IcosahedronGeometry(0.145, 0);
  const bodyMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const headMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const bodies = new THREE.InstancedMesh(bodyGeo, bodyMat, seatSpots.length);
  const heads = new THREE.InstancedMesh(headGeo, headMat, seatSpots.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const scl = new THREE.Vector3();
  const eul = new THREE.Euler();
  const col = new THREE.Color();
  const skinCols = [0xf1c27d, 0xd99a63, 0xa86b45, 0x7a4a2c, 0xf6d3b3, 0x8d5524, 0x5c3a21];
  const colorRnd = mulberry32(8080);
  for (let i = 0; i < seatSpots.length; i++) {
    const sp = seatSpots[i];
    const s = 0.92 + sp.rnd * 0.2;
    eul.set(0, sp.ry, 0);
    q.setFromEuler(eul);
    pos.set(sp.x, sp.y + 0.3 + sp.rnd * 0.05, sp.z);
    scl.set(s, 0.94 + sp.rnd * 0.16, s);
    m.compose(pos, q, scl);
    bodies.setMatrixAt(i, m);
    let colorNum;
    if (sp.palIdx === -1) colorNum = neutrals[Math.floor(colorRnd() * neutrals.length)];
    else {
      const pal = fanPalette[sp.palIdx];
      colorNum = pal[Math.floor(colorRnd() * pal.length)];
    }
    col.setHex(colorNum);
    col.offsetHSL(0, 0, (colorRnd() - 0.5) * 0.06);
    bodies.setColorAt(i, col);

    pos.set(sp.x, sp.y + 0.69 + sp.rnd * 0.05, sp.z);
    scl.set(1, 1.04, 1);
    m.compose(pos, q, scl);
    heads.setMatrixAt(i, m);
    col.setHex(skinCols[Math.floor(colorRnd() * skinCols.length)]);
    heads.setColorAt(i, col);
  }
  bodies.instanceMatrix.needsUpdate = true;
  if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true;
  heads.instanceMatrix.needsUpdate = true;
  if (heads.instanceColor) heads.instanceColor.needsUpdate = true;
  bodies.frustumCulled = false;
  heads.frustumCulled = false;
  group.add(bodies, heads);

  return { group, crowdCount: seatSpots.length };
}

/* ------------------------------------------------------------------ */
/*  Perimeter advertising boards + floodlights + surroundings          */
/* ------------------------------------------------------------------ */

function createAdBoards(scene) {
  const group = new THREE.Group();
  const H = FIELD.boardH;
  const y = 0.045 + H / 2;
  const adMats = [0, 1, 2, 3].map((i) => new THREE.MeshBasicMaterial({ map: makeAdTexture(i), side: THREE.DoubleSide, toneMapped: false }));
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x0b1524, roughness: 0.7 });

  // Boards along Z at x = +/- boardX. Planes are oriented so their local +X points to
  // the viewer's right when seen from the pitch (viewed from their back, DoubleSide).
  const lineX = (px, length, segments, startIdx) => {
    const segLen = length / segments;
    const out = Math.sign(px);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.12, H + 0.08, length), frameMat);
    back.position.set(px + out * 0.08, y, 0);
    group.add(back);
    // viewer right is -Z on the east side and +Z on the west side
    const dirZ = px > 0 ? -1 : 1;
    for (let i = 0; i < segments; i++) {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(segLen - 0.035, H), adMats[(i + startIdx) % adMats.length]);
      mesh.rotation.y = px > 0 ? Math.PI / 2 : -Math.PI / 2;
      mesh.position.set(px, y, -dirZ * (length / 2) + dirZ * (i + 0.5) * segLen);
      group.add(mesh);
    }
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, length + 0.1), frameMat);
    cap.position.set(px + out * 0.02, y + H / 2 + 0.055, 0);
    group.add(cap);
  };
  lineX(FIELD.boardX, FIELD.boardZ * 2, 6, 0);
  lineX(-FIELD.boardX, FIELD.boardZ * 2, 6, 2);

  // Boards along X at z = +/- boardZ (between the side boards)
  const lineZ = (pz, length, segments, startIdx) => {
    const segLen = length / segments;
    const out = Math.sign(pz);
    const back = new THREE.Mesh(new THREE.BoxGeometry(length, H + 0.08, 0.12), frameMat);
    back.position.set(0, y, pz + out * 0.08);
    group.add(back);
    const dirX = pz > 0 ? 1 : -1;
    for (let i = 0; i < segments; i++) {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(segLen - 0.035, H), adMats[(i + startIdx) % adMats.length]);
      mesh.rotation.y = pz > 0 ? 0 : Math.PI;
      mesh.position.set(-dirX * (length / 2) + dirX * (i + 0.5) * segLen, y, pz);
      group.add(mesh);
    }
    const cap = new THREE.Mesh(new THREE.BoxGeometry(length + 0.1, 0.08, 0.18), frameMat);
    cap.position.set(0, y + H / 2 + 0.055, pz + out * 0.02);
    group.add(cap);
  };
  lineZ(FIELD.boardZ, (FIELD.boardX - 0.2) * 2, 4, 1);
  lineZ(-FIELD.boardZ, (FIELD.boardX - 0.2) * 2, 4, 3);

  scene.add(group);
  return group;
}

function createFloodlights(scene) {
  const group = new THREE.Group();
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x6c7687, roughness: 0.45, metalness: 0.5 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x131e2e, roughness: 0.6, metalness: 0.3 });
  const lampTex = makeFloodlightTexture();
  const lampMat = new THREE.MeshBasicMaterial({ map: lampTex, toneMapped: false });
  const corners = [
    [-47.5, -65.5],
    [47.5, -65.5],
    [-47.5, 65.5],
    [47.5, 65.5],
  ];
  for (const [x, z] of corners) {
    const mast = new THREE.Group();
    mast.position.set(x, 0, z);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.42, 23, 10), poleMat);
    pole.position.y = 11.5;
    pole.castShadow = true;
    mast.add(pole);
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 1.6), darkMat);
    base.position.y = 0.6;
    mast.add(base);
    const head = new THREE.Group();
    head.position.y = 23.2;
    const yaw = Math.atan2(-x, -z);
    head.rotation.y = yaw;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.9, 0.5), darkMat);
    frame.castShadow = true;
    head.add(frame);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(5.85, 2.6), lampMat);
    face.position.z = 0.26;
    head.add(face);
    const face2 = new THREE.Mesh(new THREE.PlaneGeometry(5.85, 2.6), lampMat);
    face2.position.z = -0.26;
    face2.rotation.y = Math.PI;
    head.add(face2);
    mast.add(head);
    group.add(mast);
  }
  scene.add(group);
  return group;
}

function createSurroundings(scene) {
  const group = new THREE.Group();
  const rnd = mulberry32(5501);

  // Concourse ring and outer ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(700, 700),
    new THREE.MeshStandardMaterial({ color: 0x3b5a43, roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.09;
  ground.receiveShadow = true;
  group.add(ground);

  const concourse = new THREE.Mesh(
    new THREE.PlaneGeometry(96, 132),
    new THREE.MeshStandardMaterial({ color: 0x9aa0a8, roughness: 0.95 })
  );
  concourse.rotation.x = -Math.PI / 2;
  concourse.position.y = -0.045;
  concourse.receiveShadow = false;
  group.add(concourse);

  // Apron grass around the pitch
  const apronTex = makeApronTexture();
  const apron = new THREE.Mesh(
    new THREE.PlaneGeometry(FIELD.apronX * 2, FIELD.apronZ * 2),
    new THREE.MeshStandardMaterial({ map: apronTex, roughness: 0.96 })
  );
  apron.rotation.x = -Math.PI / 2;
  apron.position.y = -0.01;
  apron.receiveShadow = true;
  group.add(apron);

  // Pitch
  const pitchTex = makePitchTexture();
  const pitchMat = new THREE.MeshStandardMaterial({ map: pitchTex, roughness: 0.93, metalness: 0.0 });
  const pitch = new THREE.Mesh(new THREE.PlaneGeometry(FIELD.halfW * 2, FIELD.halfL * 2), pitchMat);
  // Spin the plane around its normal so the painted centre-circle wordmark reads
  // the right way up from the broadcast camera on the -Z touchline.
  pitch.rotation.set(-Math.PI / 2, 0, Math.PI);
  pitch.position.y = 0.012;
  pitch.receiveShadow = true;
  group.add(pitch);

  // Low concrete kerb between apron and stands
  const kerbMat = new THREE.MeshStandardMaterial({ color: 0xb0b5bd, roughness: 0.9 });
  for (const [w, d, x, z] of [
    [0.4, 128, -43.2, 0],
    [0.4, 128, 43.2, 0],
    [86.6, 0.4, 0, -62.2],
    [86.6, 0.4, 0, 62.2],
  ]) {
    const kerb = new THREE.Mesh(new THREE.BoxGeometry(w, 0.28, d), kerbMat);
    kerb.position.set(x, 0.08, z);
    kerb.receiveShadow = true;
    group.add(kerb);
  }

  // Trees in the park outside the stadium
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5b4230, roughness: 1 });
  const leafMats = [0x2e6b42, 0x397e4b, 0x285c3a, 0x4a8d52].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 })
  );
  const trunkGeo = new THREE.CylinderGeometry(0.35, 0.5, 4.5, 7);
  const leafGeo = new THREE.IcosahedronGeometry(3.2, 0);
  for (let i = 0; i < 34; i++) {
    const ang = rnd() * Math.PI * 2;
    const rad = 98 + rnd() * 68;
    const x = Math.cos(ang) * rad;
    const z = Math.sin(ang) * rad * 1.05;
    const t = new THREE.Group();
    const scale = 0.85 + rnd() * 1.0;
    t.position.set(x, 0, z);
    t.scale.setScalar(scale);
    const trunk = new THREE.Mesh(trunkGeo, trunkMat);
    trunk.position.y = 2.2;
    t.add(trunk);
    for (let j = 0; j < 3; j++) {
      const leaf = new THREE.Mesh(leafGeo, leafMats[Math.floor(rnd() * leafMats.length)]);
      leaf.position.set((rnd() - 0.5) * 2.4, 5.2 + rnd() * 2.2, (rnd() - 0.5) * 2.4);
      leaf.scale.set(1, 0.85 + rnd() * 0.4, 1);
      t.add(leaf);
    }
    group.add(t);
  }

  // Distant city blocks, mostly beyond the north stand
  const cityMats = [0xc9a78c, 0xb8a99a, 0x9ca7b5, 0xd4b99f, 0x8e9bab, 0xe0c6a8].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.92 })
  );
  const blockGeo = new THREE.BoxGeometry(1, 1, 1);
  for (let i = 0; i < 30; i++) {
    const north = rnd() < 0.72;
    const x = north ? (rnd() - 0.5) * 320 : (rnd() < 0.5 ? -1 : 1) * (120 + rnd() * 120);
    const z = north ? 112 + rnd() * 130 : (rnd() - 0.5) * 260;
    const w = 12 + rnd() * 18;
    const d = 12 + rnd() * 16;
    const h = 14 + rnd() * 42;
    const b = new THREE.Mesh(blockGeo, cityMats[Math.floor(rnd() * cityMats.length)]);
    b.position.set(x, h / 2 - 0.1, z);
    b.scale.set(w, h, d);
    group.add(b);
  }

  scene.add(group);
  return { group, pitch };
}

/* ------------------------------------------------------------------ */
/*  Corner flags, screens                                              */
/* ------------------------------------------------------------------ */

function createCornerFlags(scene) {
  const flags = [];
  const group = new THREE.Group();
  const poleMat = new THREE.MeshStandardMaterial({ color: 0xf2f4f8, roughness: 0.45 });
  const colors = [0xd8ff3e, 0xff4d5a, 0xd8ff3e, 0xff4d5a];
  const spots = [
    [-FIELD.halfW, -FIELD.halfL],
    [FIELD.halfW, -FIELD.halfL],
    [-FIELD.halfW, FIELD.halfL],
    [FIELD.halfW, FIELD.halfL],
  ];
  spots.forEach(([x, z], i) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.62, 8), poleMat);
    pole.position.y = 0.81;
    pole.castShadow = true;
    g.add(pole);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.06, 10), poleMat);
    base.position.y = 0.03;
    g.add(base);
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0.72, -0.2);
    shape.lineTo(0, -0.44);
    shape.closePath();
    const cloth = new THREE.Mesh(
      new THREE.ShapeGeometry(shape),
      new THREE.MeshStandardMaterial({ color: colors[i], side: THREE.DoubleSide, roughness: 0.8 })
    );
    cloth.position.set(0.035, 1.59, 0);
    cloth.castShadow = true;
    g.add(cloth);
    // rotate flag to hang toward the centre of the pitch
    g.rotation.y = Math.atan2(-x, -z) + Math.PI / 2;
    group.add(g);
    flags.push({ group: g, cloth, phase: i * 1.7 });
  });
  scene.add(group);
  return { group, flags, update(t) {
    for (const f of flags) {
      f.cloth.rotation.y = Math.sin(t * 2.6 + f.phase) * 0.35;
      f.cloth.rotation.z = Math.sin(t * 3.4 + f.phase) * 0.08;
    }
  } };
}

function createScoreScreens(scene) {
  const { canvas, ctx, tex } = makeScreenTexture();
  const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x0c1626, roughness: 0.6 });
  const group = new THREE.Group();
  const screens = [];
  for (const s of [-1, 1]) {
    const z = s * (63.4 + 10.0);
    // frame hangs above the top of the tier, facing the pitch
    const fr = new THREE.Mesh(new THREE.BoxGeometry(22.8, 8.2, 0.8), frameMat);
    fr.position.set(0, 17.25, z);
    group.add(fr);
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(21.8, 7.2), mat);
    // face the pitch so the LEDs read correctly from inside the bowl
    plane.rotation.y = s > 0 ? Math.PI : 0;
    plane.position.set(0, 17.25, z - s * 0.45);
    group.add(plane);
    // support legs to roof
    for (const x of [-7, 7]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.35, 3.2, 0.35), frameMat);
      leg.position.set(x, 21.2, z + s * 1.6);
      group.add(leg);
    }
    screens.push(plane);
  }
  scene.add(group);

  const draw = ({ home = 0, away = 0, clock = '00:00', half = '1ST HALF', state = 'menu' }) => {
    const W = 1024;
    const H = 360;
    const g = ctx;
    const grad = g.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#061326');
    grad.addColorStop(0.55, '#0c213f');
    grad.addColorStop(1, '#1a3158');
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);
    // scanline / LED pixel grid
    g.fillStyle = 'rgba(255,255,255,0.025)';
    for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 2);
    // accents
    g.fillStyle = '#d8ff3e';
    g.fillRect(0, 0, W, 8);
    g.fillRect(0, H - 8, W, 8);
    g.save();
    g.globalAlpha = 0.16;
    g.fillStyle = '#d8ff3e';
    for (let i = 0; i < 10; i++) {
      g.beginPath();
      g.moveTo(700 + i * 45, 8);
      g.lineTo(720 + i * 45, 8);
      g.lineTo(660 + i * 45, H - 8);
      g.lineTo(640 + i * 45, H - 8);
      g.closePath();
      g.fill();
    }
    g.restore();
    if (state === 'menu') {
      g.textAlign = 'left';
      g.fillStyle = '#d8ff3e';
      g.font = 'italic 164px "Bebas Neue", "Arial Narrow", sans-serif';
      g.fillText('GOLAZO', 52, 196);
      g.fillStyle = '#fff8ec';
      g.font = 'italic 92px "Bebas Neue", sans-serif';
      g.fillText('PARK', 560, 196);
      g.fillStyle = '#8fb6ef';
      g.font = '700 26px "Manrope", Arial, sans-serif';
      g.fillText('FULL-PITCH FOOTBALL  ·  MATCHDAY 01', 58, 262);
      // sparkle rings
      g.strokeStyle = '#d8ff3e';
      g.lineWidth = 6;
      g.beginPath();
      g.arc(932, 92, 34, 0, Math.PI * 2);
      g.stroke();
      g.beginPath();
      g.arc(932, 92, 10, 0, Math.PI * 2);
      g.fillStyle = '#d8ff3e';
      g.fill();
    } else {
      // Teams + score
      g.textBaseline = 'middle';
      g.fillStyle = '#2c63ff';
      g.fillRect(40, 62, 14, 168);
      g.fillStyle = '#ff4d5a';
      g.fillRect(W - 54, 62, 14, 168);
      g.textAlign = 'left';
      g.fillStyle = '#9fc0ff';
      g.font = '800 34px "Manrope", Arial, sans-serif';
      g.fillText('AZURE', 82, 96);
      g.fillStyle = '#ffb0a8';
      g.textAlign = 'right';
      g.fillText('CORAL', W - 82, 96);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.font = 'italic 172px "Bebas Neue", sans-serif';
      g.fillText(`${home}  –  ${away}`, W / 2, 162);
      // clock strip
      g.fillStyle = '#d8ff3e';
      g.beginPath();
      g.roundRect(W / 2 - 150, 262, 300, 54, 27);
      g.fill();
      g.fillStyle = '#071522';
      g.font = '700 28px "Manrope", Arial, sans-serif';
      g.fillText(`${half}   ${clock}`, W / 2, 291);
      g.fillStyle = '#7f9bc8';
      g.font = '700 22px "Manrope", Arial, sans-serif';
      g.textAlign = 'left';
      g.fillText('GOLAZO', 44, 292);
      g.textAlign = 'right';
      g.fillText('PARK', W - 44, 292);
    }
    tex.needsUpdate = true;
  };
  return { group, draw };
}

/* ------------------------------------------------------------------ */
/*  Confetti, reticle                                                  */
/* ------------------------------------------------------------------ */

function createConfetti(scene) {
  const MAX = 340;
  const positions = new Float32Array(MAX * 3);
  const colors = new Float32Array(MAX * 3);
  const vel = new Float32Array(MAX * 3);
  const life = new Float32Array(MAX);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.21,
    vertexColors: true,
    transparent: true,
    opacity: 1,
    depthWrite: false,
    sizeAttenuation: true,
    toneMapped: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.visible = false;
  scene.add(points);
  let active = false;
  let timer = 0;
  const palette = [0xd8ff3e, 0xffffff, 0x2c63ff, 0x6f9dff, 0x7de8ff, 0xff4d5a, 0xffb347, 0xfff1c9];
  const c = new THREE.Color();
  const rnd = mulberry32(8921);

  const trigger = (sign, colorsExtra = []) => {
    const cols = palette.concat(colorsExtra);
    active = true;
    timer = 0;
    points.visible = true;
    for (let i = 0; i < MAX; i++) {
      const originX = (rnd() - 0.5) * 9;
      const originY = 2.3 + rnd() * 3.2;
      const originZ = sign * (FIELD.halfL + 0.6 + rnd() * 0.8);
      positions[i * 3] = originX;
      positions[i * 3 + 1] = originY;
      positions[i * 3 + 2] = originZ;
      vel[i * 3] = (rnd() - 0.5) * 9.5;
      vel[i * 3 + 1] = 3.5 + rnd() * 8.5;
      vel[i * 3 + 2] = -sign * (3.5 + rnd() * 11);
      life[i] = 2.2 + rnd() * 1.0;
      c.setHex(cols[Math.floor(rnd() * cols.length)]);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;
  };
  const update = (dt) => {
    if (!active) return;
    timer += dt;
    let alive = 0;
    for (let i = 0; i < MAX; i++) {
      if (life[i] <= 0) continue;
      life[i] -= dt;
      if (life[i] <= 0) {
        positions[i * 3 + 1] = -50;
        continue;
      }
      alive++;
      vel[i * 3 + 1] -= 7.2 * dt;
      const drag = Math.exp(-0.45 * dt);
      vel[i * 3] *= drag;
      vel[i * 3 + 2] *= drag;
      positions[i * 3] += vel[i * 3] * dt + Math.sin(timer * 5 + i) * 0.018;
      positions[i * 3 + 1] += vel[i * 3 + 1] * dt;
      positions[i * 3 + 2] += vel[i * 3 + 2] * dt;
      if (positions[i * 3 + 1] < 0.06) {
        positions[i * 3 + 1] = 0.06;
        vel[i * 3 + 1] *= -0.22;
        vel[i * 3] *= 0.7;
        vel[i * 3 + 2] *= 0.7;
      }
    }
    mat.opacity = clamp(1.25 - timer / 2.6, 0, 1);
    geo.attributes.position.needsUpdate = true;
    if (!alive && timer > 1.5) {
      active = false;
      points.visible = false;
    }
  };
  return { points, trigger, update, stop() { active = false; points.visible = false; } };
}

function createReticle(scene) {
  const mat = new THREE.SpriteMaterial({
    map: makeReticleTexture(),
    color: 0xffffff,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    opacity: 0.95,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.25, 1.25, 1);
  sprite.visible = false;
  sprite.renderOrder = 30;
  scene.add(sprite);
  return {
    sprite,
    show(x, y, z, power, valid = true) {
      sprite.visible = true;
      sprite.position.set(x, y, z);
      const s = 1.05 + power * 0.55;
      sprite.scale.set(s, s, 1);
      mat.opacity = valid ? 0.92 : 0.4;
      mat.color.setHex(valid ? 0xffffff : 0x8b98a8);
    },
    hide() {
      sprite.visible = false;
    },
  };
}

/* ------------------------------------------------------------------ */
/*  Public world                                                       */
/* ------------------------------------------------------------------ */

export function createWorld(scene, renderer) {
  scene.background = new THREE.Color(0x9cc4ea);
  scene.fog = new THREE.Fog(0xf0c7a0, 175, 470);

  const sunDir = new THREE.Vector3(-0.58, 0.56, 0.2).normalize();
  const sky = createSky(scene, sunDir);

  const hemi = new THREE.HemisphereLight(0xd7e9ff, 0x4c6b3a, 1.15);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xffe7c4, 3.35);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 260;
  sun.shadow.camera.left = -74;
  sun.shadow.camera.right = 74;
  sun.shadow.camera.top = 74;
  sun.shadow.camera.bottom = -74;
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.045;
  sun.shadow.radius = 3;
  scene.add(sun);
  scene.add(sun.target);

  const fill = new THREE.DirectionalLight(0x9ec4ff, 0.55);
  fill.position.set(40, 35, -60);
  scene.add(fill);

  const surroundings = createSurroundings(scene);
  const stadium = createStadium(scene);
  const boards = createAdBoards(scene);
  const floodlights = createFloodlights(scene);
  const corners = createCornerFlags(scene);
  const confetti = createConfetti(scene);
  const reticle = createReticle(scene);
  const screens = createScoreScreens(scene);

  const northGoal = createGoal(1);
  const southGoal = createGoal(-1);
  scene.add(northGoal.group, southGoal.group);

  const setShadowFocus = (fx, fz, half) => {
    sun.target.position.set(fx, 0, fz);
    sun.target.updateMatrixWorld();
    sun.position.copy(sun.target.position).addScaledVector(sunDir, 120);
    sun.updateMatrixWorld();
    const cam = sun.shadow.camera;
    if (cam.right !== half) {
      cam.left = -half;
      cam.right = half;
      cam.top = half;
      cam.bottom = -half;
      cam.updateProjectionMatrix();
    }
  };
  setShadowFocus(0, 0, 74);

  screens.draw({ state: 'menu' });

  const update = (dt, time) => {
    corners.update(time);
    northGoal.update(dt);
    southGoal.update(dt);
    confetti.update(dt);
    // slow cloud drift
    sky.clouds.rotation.y = time * 0.0035;
  };

  return {
    sun,
    hemi,
    fill,
    sunDir,
    setShadowFocus,
    goals: { north: northGoal, south: southGoal },
    aim: reticle,
    confetti,
    screens,
    stadium,
    pitch: surroundings.pitch,
    update,
    triggerGoal(sign, hitX, hitY, extraColors) {
      const g = sign > 0 ? northGoal : southGoal;
      g.triggerBulge(hitX, hitY);
      confetti.trigger(sign, extraColors || []);
      reticle.hide();
    },
    resetFx() {
      northGoal.reset();
      southGoal.reset();
      confetti.stop();
      reticle.hide();
    },
  };
}
