// Arena environment builder: brawl lane, river & bridge, bases, camps, ruins,
// instanced jungle and atmospheric particles.
import * as THREE from 'three';
import { laneX, WORLD } from './data.js';
import { std, basicMat, makeGlowTexture, makeRingGeometry } from './models.js';

export const TOWER_X = 3.75;
export const TOWER_RANGE = 11.0;
export function towerPos(team, tier) {
  const az = tier === 'outer' ? WORLD.towerZ.outer : WORLD.towerZ.inner;
  const z = team === 0 ? az : -az;
  return { x: laneX(z) + (team === 0 ? TOWER_X : -TOWER_X), z };
}
export function corePos(team) { const z = team === 0 ? WORLD.coreZ : -WORLD.coreZ; return { x: laneX(z), z }; }
export function fountainPos(team) { const z = team === 0 ? 59 : -59; return { x: laneX(z), z }; }
export const CAMP_DEFS = [
  { id: 'redA', type: 'red', x: laneX(17.5) + 13.4, z: 17.5 },
  { id: 'blueA', type: 'blue', x: laneX(17.5) - 13.4, z: 17.5 },
  { id: 'redB', type: 'red', x: laneX(-17.5) + 13.4, z: -17.5 },
  { id: 'blueB', type: 'blue', x: laneX(-17.5) - 13.4, z: -17.5 },
];

function rng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function add(parent, geometry, material, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(...pos); m.rotation.set(...rot);
  if (typeof scale === 'number') m.scale.setScalar(scale); else m.scale.set(...scale);
  parent.add(m); return m;
}
function canvasTexture(w, h, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (opts.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(opts.repeat[0], opts.repeat[1]); }
  if (opts.wrapT) t.wrapT = THREE.RepeatWrapping;
  return t;
}
function ribbonGeometry(width, z0, z1, step, y, vRepeat = 4) {
  const pos = [], uv = [], idx = [];
  let row = 0;
  for (let z = z0; z <= z1 + 0.001; z += step, row++) {
    const cx = laneX(z), l = cx - width / 2, r = cx + width / 2;
    pos.push(l, y, z, r, y, z); uv.push(0, (z - z0) / vRepeat, 1, (z - z0) / vRepeat);
    if (row > 0) { const a = (row - 1) * 2, b = a + 1, c = a + 2, d = a + 3; idx.push(a, c, b, b, c, d); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

export function buildArenaWorld(scene, obstacles) {
  const R = rng(20261227);
  const world = { obstacles, campDefs: CAMP_DEFS, animated: {} };

  // ---------------- textures ----------------
  const grassTex = canvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#1a5136'; c.fillRect(0, 0, w, h);
    const cols = ['#256844', '#144430', '#2f7b4f', '#1e5c3c', '#38895a', '#0f3b2a'];
    for (let i = 0; i < 1700; i++) {
      c.strokeStyle = cols[(R() * cols.length) | 0]; c.globalAlpha = 0.25 + R() * 0.5; c.lineWidth = 1;
      const x = R() * w, y = R() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (R() - 0.5) * 4, y - 2 - R() * 5); c.stroke();
    }
    c.globalAlpha = 1;
    for (let i = 0; i < 14; i++) { c.fillStyle = R() > 0.5 ? '#7cd6a0' : '#ffe08a'; c.beginPath(); c.arc(R() * w, R() * h, 1.3, 0, 6.3); c.fill(); }
  }, { repeat: [11, 24] });

  const laneTex = canvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#6f7c69'; c.fillRect(0, 0, w, h);
    const rows = 4, cols = 4, tw = w / cols, th = h / rows;
    const pal = ['#808b77', '#74806c', '#8a927e', '#6a7565', '#7c8672', '#919987'];
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      c.fillStyle = pal[(R() * pal.length) | 0];
      c.fillRect(k * tw + 1.5 + (R() - 0.5) * 2, r * th + 1.5, tw - 3, th - 3);
      c.strokeStyle = 'rgba(35,48,36,0.35)'; c.lineWidth = 2; c.strokeRect(k * tw + 1.5, r * th + 1.5, tw - 3, th - 3);
    }
    for (let i = 0; i < 500; i++) { c.fillStyle = R() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(20,30,20,0.09)'; c.fillRect(R() * w, R() * h, 2 + R() * 3, 1 + R() * 2); }
    // cracks
    c.strokeStyle = 'rgba(28,38,30,0.45)'; c.lineWidth = 1.5;
    for (let i = 0; i < 6; i++) { let x = R() * w, y = R() * h; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 4; j++) { x += (R() - 0.5) * 26; y += (R() - 0.5) * 26; c.lineTo(x, y); } c.stroke(); }
    // mossy lane edges
    for (const [x0, x1] of [[0, 26], [w - 26, w]]) {
      const g = c.createLinearGradient(x0 === 0 ? 0 : w, 0, x0 === 0 ? 26 : w - 26, 0);
      g.addColorStop(0, 'rgba(26,81,54,0.88)'); g.addColorStop(1, 'rgba(26,81,54,0)');
      c.fillStyle = g; c.fillRect(x0, 0, x1 - x0, h);
      for (let i = 0; i < 26; i++) { c.fillStyle = 'rgba(47,123,79,0.8)'; c.beginPath(); c.arc(x0 === 0 ? R() * 24 : w - R() * 24, R() * h, 2 + R() * 4, 0, 6.3); c.fill(); }
    }
  }, { wrapT: true });

  const waterTex = canvasTexture(256, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#145a7a'); g.addColorStop(0.5, '#1e7fa2'); g.addColorStop(1, '#155f80');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 34; i++) {
      c.strokeStyle = `rgba(160,235,255,${0.08 + R() * 0.25})`; c.lineWidth = 1 + R() * 2;
      const y = R() * h, x = R() * w; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 20, y - 5, x + 40, y + 5, x + 64, y); c.stroke();
    }
    for (let i = 0; i < 28; i++) { c.fillStyle = 'rgba(220,250,255,0.4)'; c.fillRect(R() * w, R() * h, 1 + R() * 5, 1); }
  }, { repeat: [5, 1.6] });

  const bridgeTex = canvasTexture(256, 128, (c, w, h) => {
    c.fillStyle = '#8d917f'; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) {
      c.fillStyle = ['#a3a691', '#969b86', '#8b907c', '#aaad98'][(R() * 4) | 0];
      c.fillRect(k * (w / 5) + 2, r * (h / 2) + 2, w / 5 - 4, h / 2 - 4);
    }
    c.fillStyle = 'rgba(224,190,110,0.65)'; c.fillRect(0, 0, w, 5); c.fillRect(0, h - 5, w, 5);
  }, { repeat: [1, 2] });

  // ---------------- ground & lane ----------------
  const grassMat = new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.94, metalness: 0 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(82, 158), grassMat);
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  const edgeMat = new THREE.MeshStandardMaterial({ color: '#233c2c', roughness: 0.95 });
  const edge = new THREE.Mesh(ribbonGeometry(10.9, -63, 63, 2, 0.022, 4), edgeMat); scene.add(edge);
  const laneMat = new THREE.MeshStandardMaterial({ map: laneTex, roughness: 0.9, metalness: 0.02, side: THREE.DoubleSide });
  const lane = new THREE.Mesh(ribbonGeometry(9.4, -63, 63, 2, 0.04, 4), laneMat); lane.receiveShadow = true; scene.add(lane);

  // ---------------- river, banks, bridge ----------------
  const RIVER_Z = -5.5;
  const waterMat = new THREE.MeshStandardMaterial({ map: waterTex, color: '#a4e3f2', roughness: 0.16, metalness: 0.35, transparent: true, opacity: 0.9 });
  const river = new THREE.Mesh(new THREE.PlaneGeometry(80, 6.6), waterMat);
  river.rotation.x = -Math.PI / 2; river.position.set(0, 0.065, RIVER_Z); scene.add(river);
  world.animated.riverTex = waterTex;
  const bankMat = new THREE.MeshStandardMaterial({ color: '#6f7d66', roughness: 0.95 });
  for (const dz of [-3.75, 3.75]) {
    const bank = new THREE.Mesh(new THREE.PlaneGeometry(80, 1.0), bankMat);
    bank.rotation.x = -Math.PI / 2; bank.position.set(0, 0.052, RIVER_Z + dz); scene.add(bank);
  }
  const stoneMat = std('#9aa08f', { roughness: 0.86 });
  const darkStone = std('#566158', { roughness: 0.9 });
  const goldMat = std('#e3b95f', { roughness: 0.3, metalness: 0.72 });
  const bridgeMat = new THREE.MeshStandardMaterial({ map: bridgeTex, roughness: 0.82 });
  const bridge = new THREE.Group(); scene.add(bridge);
  for (let i = 0; i < 5; i++) {
    const z = -10.3 + i * 2.05, cx = laneX(z);
    const slab = add(bridge, new THREE.BoxGeometry(9.9, 0.26, 2.12), bridgeMat, [cx, 0.13, z]);
    slab.receiveShadow = true;
    for (const s of [-1, 1]) {
      add(bridge, new THREE.BoxGeometry(0.48, 1.0, 0.5), stoneMat, [cx + s * 4.95, 0.5, z]);
      add(bridge, new THREE.BoxGeometry(0.6, 0.16, 0.62), goldMat, [cx + s * 4.95, 1.05, z]);
      add(bridge, new THREE.BoxGeometry(0.3, 0.2, 2.0), stoneMat, [cx + s * 4.95, 0.72, z]);
    }
  }
  for (const [z, s] of [[-10.9, -1], [-10.9, 1], [-0.1, -1], [-0.1, 1]]) {
    const cx = laneX(z) + s * 4.95;
    add(bridge, new THREE.CylinderGeometry(0.26, 0.4, 1.9, 8), darkStone, [cx, 1.0, z]);
    add(bridge, new THREE.CylinderGeometry(0.34, 0.28, 0.18, 8), goldMat, [cx, 2.0, z]);
    add(bridge, new THREE.OctahedronGeometry(0.28, 0), std('#8fe9ff', { emissive: '#5cd6ff', emissiveIntensity: 2.2, roughness: 0.2 }), [cx, 2.42, z], [0, 0, 0], [0.8, 1.3, 0.8]);
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTexture('rgba(150,235,255,1)', 'rgba(70,190,255,0)'), transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }));
    gl.position.set(cx, 2.42, z); gl.scale.set(2.6, 2.6, 1); bridge.add(gl);
  }
  // bridge shadow gap trims
  for (const z of [-11.45, 0.45]) add(bridge, new THREE.BoxGeometry(10.2, 0.44, 0.5), darkStone, [laneX(z), 0.12, z]);

  // ---------------- base pads & fountains ----------------
  const makeBaseTex = (team) => canvasTexture(512, 512, (c, w, h) => {
    const cx = w / 2, cy = h / 2, col = team === 0 ? '#48b8ff' : '#ff665c', deep = team === 0 ? '#1d4c9c' : '#74222a';
    const g = c.createRadialGradient(cx, cy, 10, cx, cy, w / 2);
    g.addColorStop(0, '#c8c9bc'); g.addColorStop(0.42, '#9da295'); g.addColorStop(0.6, '#727c72'); g.addColorStop(0.63, '#e9c16b');
    g.addColorStop(0.72, deep); g.addColorStop(0.9, '#35443f'); g.addColorStop(0.95, '#e9c16b'); g.addColorStop(1, '#4b5b52');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(30,40,36,0.4)'; c.lineWidth = 2;
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; c.beginPath(); c.moveTo(cx + Math.cos(a) * 60, cy + Math.sin(a) * 60); c.lineTo(cx + Math.cos(a) * w * 0.46, cy + Math.sin(a) * w * 0.46); c.stroke(); }
    for (const [r, lw, st] of [[w * 0.2, 4, '#f2cf82'], [w * 0.32, 6, col], [w * 0.45, 4, '#f2cf82']]) { c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.strokeStyle = st; c.lineWidth = lw; c.stroke(); }
    c.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? w * 0.12 : w * 0.23; c.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } c.closePath();
    c.fillStyle = 'rgba(242,207,130,0.5)'; c.fill(); c.strokeStyle = '#fff0bf'; c.lineWidth = 3; c.stroke();
  });
  for (const team of [0, 1]) {
    const cp = corePos(team);
    const padMat = new THREE.MeshStandardMaterial({ map: makeBaseTex(team), roughness: 0.62, metalness: 0.12 });
    const pad = new THREE.Mesh(new THREE.CircleGeometry(8.6, 56), padMat);
    pad.rotation.x = -Math.PI / 2; pad.position.set(cp.x, 0.048, cp.z); pad.receiveShadow = true; scene.add(pad);
    // glowing fountain pool
    const fp = fountainPos(team);
    const poolMat = std(team === 0 ? '#2b7ee8' : '#d63f4a', { emissive: team === 0 ? '#4fc4ff' : '#ff6d5e', emissiveIntensity: 0.9, roughness: 0.18, metalness: 0.3, transparent: true, opacity: 0.86 });
    add(scene, new THREE.CylinderGeometry(3.2, 3.4, 0.16, 24), darkStone, [fp.x, 0.09, fp.z]);
    add(scene, new THREE.CylinderGeometry(2.8, 2.8, 0.1, 24), poolMat, [fp.x, 0.19, fp.z]);
    add(scene, new THREE.TorusGeometry(3.2, 0.12, 6, 32), goldMat, [fp.x, 0.2, fp.z], [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.4, x = fp.x + Math.cos(a) * 3.9, z = fp.z + Math.sin(a) * 3.9;
      add(scene, new THREE.CylinderGeometry(0.24, 0.34, 1.5, 6), stoneMat, [x, 0.8, z]);
      add(scene, new THREE.OctahedronGeometry(0.24, 0), poolMat, [x, 1.82, z], [0, 0, 0], [0.8, 1.3, 0.8]);
    }
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTexture(team === 0 ? 'rgba(140,220,255,1)' : 'rgba(255,170,140,1)', 'rgba(0,0,0,0)'), transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.position.set(fp.x, 1.2, fp.z); glow.scale.set(8, 8, 1); scene.add(glow);
    world.obstacles.push({ x: cp.x, z: cp.z, r: 2.7 }, { x: fp.x, z: fp.z, r: 2.35, isFountain: true });
  }
  // ---------------- jungle camps (visual pads, monster models are placed by Arena) ----------------
  for (const c of CAMP_DEFS) {
    const col = c.type === 'red' ? '#ff7b3d' : '#54dcff';
    const dirt = new THREE.Mesh(new THREE.CircleGeometry(3.6, 28), new THREE.MeshStandardMaterial({ color: c.type === 'red' ? '#4d4034' : '#31464c', roughness: 0.96 }));
    dirt.rotation.x = -Math.PI / 2; dirt.position.set(c.x, 0.047, c.z); scene.add(dirt);
    add(scene, makeRingGeometry(0.84, 1, 40), basicMat(col, { opacity: 0.5, additive: true }), [c.x, 0.075, c.z], [-Math.PI / 2, 0, 0], 3.55).castShadow = false;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3, rr = 3.35 + (i % 2) * 0.22, x = c.x + Math.cos(a) * rr, z = c.z + Math.sin(a) * rr;
      const h = 0.65 + (i % 3) * 0.3;
      add(scene, new THREE.CylinderGeometry(0.24, 0.4, h, 6), darkStone, [x, h / 2, z], [0.08 * (i % 2 ? 1 : -1), a, 0.1]);
      add(scene, new THREE.OctahedronGeometry(0.13, 0), basicMat(col, { opacity: 0.85, additive: true }), [x, h + 0.16, z], [0, a, 0], [0.8, 1.3, 0.8]).castShadow = false;
    }
    // banner pole behind the camp
    const bz = c.z + (c.z > 0 ? -3.9 : 3.9);
    add(scene, new THREE.CylinderGeometry(0.07, 0.1, 2.8, 6), darkStone, [c.x, 1.4, bz]);
    add(scene, new THREE.BoxGeometry(0.9, 0.6, 0.05), std(c.type === 'red' ? '#8f2f25' : '#1f5a8f', { roughness: 0.8, side: THREE.DoubleSide }), [c.x + 0.45, 2.35, bz]);
    add(scene, new THREE.OctahedronGeometry(0.15, 0), std(col, { emissive: col, emissiveIntensity: 1.8 }), [c.x, 2.95, bz]);
  }

  // ---------------- overgrown ruins along the lane ----------------
  const ruinSpots = [];
  for (const z of [-46, -33, -11, 10, 33, 46]) for (const s of [-1, 1]) {
    const x = laneX(z) + s * 8.2, zz = z + (s > 0 ? 0.8 : -0.8);
    ruinSpots.push({ x, z: zz }); world.obstacles.push({ x, z: zz, r: 0.95 });
    const h = 2.2 + ((z * 7 + s * 13) % 17 + 17) % 17 * 0.13;
    add(scene, new THREE.CylinderGeometry(1.0, 1.25, 0.38, 8), darkStone, [x, 0.19, zz]);
    add(scene, new THREE.CylinderGeometry(0.62, 0.72, 0.25, 8), stoneMat, [x, 0.5, zz]);
    add(scene, new THREE.CylinderGeometry(0.5, 0.58, h, 8), stoneMat, [x, 0.62 + h / 2, zz], [0.04 * s, 0.3, 0.05 * s]);
    add(scene, new THREE.TorusGeometry(0.57, 0.085, 6, 14), goldMat, [x, 0.95, zz], [Math.PI / 2, 0, 0]);
    add(scene, new THREE.CylinderGeometry(0.58, 0.5, 0.24, 8), goldMat, [x + 0.03 * s, 0.62 + h + 0.05, zz]);
    // jagged broken top
    add(scene, new THREE.ConeGeometry(0.48, 0.7, 6), stoneMat, [x + 0.04, 0.95 + h + 0.3, zz], [0.1, 0.4, 0.14], [1, 1, 0.85]);
    if ((s + Math.round(z)) % 2 === 0) {
      const cm = std('#ffdd8a', { emissive: '#ffc75c', emissiveIntensity: 2.0, roughness: 0.2 });
      add(scene, new THREE.OctahedronGeometry(0.34, 0), cm, [x - s * 0.2, 1.05 + h + 0.55, zz], [0, 0.4, 0], [0.7, 1.35, 0.7]);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTexture('rgba(255,225,150,1)', 'rgba(255,180,70,0)'), transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }));
      sp.position.set(x - s * 0.2, 1.05 + h + 0.55, zz); sp.scale.set(3.6, 3.6, 1); scene.add(sp);
    }
    // leaning broken slab
    add(scene, new THREE.BoxGeometry(0.3, 1.7, 0.9), darkStone, [x + 0.75 * s, 0.75, zz + 0.45], [0.3, 0.5, 0.45 * s]);
  }

  // ---------------- instanced jungle ----------------
  const dummy = new THREE.Object3D(), col = new THREE.Color();
  const keepOut = (x, z, laneGap = 7.7, campGap = 4.8, structGap = 4.6) => {
    if (Math.abs(x - laneX(z)) < laneGap) return false;
    if (Math.abs(x) > 28.5 || Math.abs(z) > 61.5) return false;
    for (const c of CAMP_DEFS) if (Math.hypot(x - c.x, z - c.z) < campGap) return false;
    for (const s of world.obstacles) if (Math.hypot(x - s.x, z - s.z) < Math.max(structGap, s.r + 1.2)) return false;
    for (const p of [towerPos(0, 'outer'), towerPos(0, 'inner'), towerPos(1, 'outer'), towerPos(1, 'inner'), corePos(0), corePos(1)]) if (Math.hypot(x - p.x, z - p.z) < structGap + 1.8) return false;
    return true;
  };
  const setInstance = (mesh, i, x, y, z, sx, sy, sz, ry, c) => {
    dummy.position.set(x, y, z); dummy.rotation.set(0, ry, 0); dummy.scale.set(sx, sy, sz); dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix); if (c) mesh.setColorAt(i, col.set(c));
  };

  // trees: trunk + two canopy blobs
  const treePos = [];
  for (let tries = 0; tries < 900 && treePos.length < 74; tries++) {
    const x = -28 + R() * 56, z = -60 + R() * 120;
    if (z > -12.5 && z < 1.2) continue;
    if (!keepOut(x, z, 7.8, 5.0, 4.4)) continue;
    if (treePos.some((t) => Math.hypot(t.x - x, t.z - z) < 2.5)) continue;
    treePos.push({ x, z, h: 2.0 + R() * 2.6, s: 0.75 + R() * 0.65, c: R(), ry: R() * 6.28 });
  }
  for (const t of treePos) world.obstacles.push({ x: t.x, z: t.z, r: 0.55 * t.s });
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#6a4b36', roughness: 0.95, flatShading: true });
  const canopyMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, flatShading: true });
  const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.24, 0.42, 1, 6), trunkMat, treePos.length);
  const canopies = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.35, 1), canopyMat, treePos.length * 2);
  const canCols = ['#1e6d4a', '#2b8358', '#399765', '#206b57', '#27795a', '#44a36e', '#1c6046'];
  treePos.forEach((t, i) => {
    const trunkH = 2.4 + t.h * 0.55;
    setInstance(trunks, i, t.x, trunkH / 2, t.z, t.s, trunkH, t.s, t.ry, null);
    const cc = canCols[(t.c * canCols.length) | 0];
    setInstance(canopies, i * 2, t.x, trunkH + 0.25 * t.s, t.z, 1.15 * t.s, 0.95 * t.s, 1.15 * t.s, t.ry, cc);
    setInstance(canopies, i * 2 + 1, t.x + Math.cos(t.ry) * 0.7 * t.s, trunkH + 0.95 * t.s, t.z + Math.sin(t.ry) * 0.7 * t.s, 0.8 * t.s, 0.72 * t.s, 0.8 * t.s, t.ry + 1.2, canCols[((t.c * 3.7 + 0.23) % 1 * canCols.length) | 0]);
  });
  trunks.instanceMatrix.needsUpdate = true; canopies.instanceMatrix.needsUpdate = true;
  if (canopies.instanceColor) canopies.instanceColor.needsUpdate = true;
  scene.add(trunks, canopies);

  // bushes near the lane
  const bushPos = [];
  for (let tries = 0; tries < 600 && bushPos.length < 78; tries++) {
    const z = -56 + R() * 112, side = R() > 0.5 ? 1 : -1, x = laneX(z) + side * (5.5 + R() * 2.7);
    if (z > -11.8 && z < 0.6) continue;
    if (!keepOut(x, z, 5.3, 4.6, 2.8)) continue;
    if (Math.abs(x - laneX(z)) < 5.25) continue;
    bushPos.push({ x, z, s: 0.65 + R() * 0.55, c: R(), ry: R() * 6.28 });
  }
  const bushes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.85, 1), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95, flatShading: true }), bushPos.length);
  const bushCols = ['#2b8358', '#37935f', '#3ea26a', '#246f52', '#55a86d'];
  bushPos.forEach((b, i) => setInstance(bushes, i, b.x, 0.48 * b.s, b.z, b.s * 1.15, b.s * 0.82, b.s, b.ry, bushCols[(b.c * bushCols.length) | 0]));
  if (bushes.instanceColor) bushes.instanceColor.needsUpdate = true;
  scene.add(bushes);

  // rocks
  const rockPos = [];
  for (let tries = 0; tries < 400 && rockPos.length < 42; tries++) {
    const x = -27 + R() * 54, z = -59 + R() * 118;
    const inRiver = Math.abs(z + 5.5) < 2.4;
    if (inRiver) continue;
    if (Math.abs(x - laneX(z)) < 5.6) continue;
    if (Math.abs(z + 5.5) < 4.3 && Math.abs(x) < 6.5) continue;
    if (Math.abs(x - laneX(z)) > 15 && Math.abs(z) > 55) continue;
    if (CAMP_DEFS.some((c) => Math.hypot(x - c.x, z - c.z) < 4.4)) continue;
    if (world.obstacles.some((s) => Math.hypot(x - s.x, z - s.z) < s.r + 1.1)) continue;
    const s = 0.5 + R() * 0.95;
    rockPos.push({ x, z, s, r: R() * 6.28, c: R() });
    if (Math.abs(x) < 23) world.obstacles.push({ x, z, r: s * 0.62 });
  }
  const rocks = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.8, 0), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95, flatShading: true }), rockPos.length * 2);
  const rockCols = ['#7f8e8c', '#6a7b7c', '#8f9b94', '#5d706f', '#788a7e'];
  rockPos.forEach((r, i) => {
    setInstance(rocks, i * 2, r.x, 0.42 * r.s, r.z, r.s, r.s * 0.8, r.s, r.r, rockCols[(r.c * rockCols.length) | 0]);
    setInstance(rocks, i * 2 + 1, r.x + 0.55 * r.s, 0.26 * r.s, r.z + 0.3 * r.s, r.s * 0.55, r.s * 0.5, r.s * 0.55, r.r + 1, rockCols[((r.c * 2.3 + 0.2) % 1 * rockCols.length) | 0]);
  });
  if (rocks.instanceColor) rocks.instanceColor.needsUpdate = true;
  scene.add(rocks);

  // reeds along river banks
  const reedPos = [];
  for (let tries = 0; tries < 500 && reedPos.length < 110; tries++) {
    const z = R() > 0.5 ? -9.4 + R() * 0.8 : -1.9 + R() * 0.8;
    const x = -26 + R() * 52;
    if (Math.abs(x - laneX(z)) < 6.2) continue;
    reedPos.push({ x, z, h: 0.8 + R() * 1.0, ry: R() * 6.28, c: R() });
  }
  const reeds = new THREE.InstancedMesh(new THREE.ConeGeometry(0.07, 1, 5), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, flatShading: true }), reedPos.length);
  const reedCols = ['#3d8a5d', '#2d7450', '#4c9c68', '#6aa86b'];
  reedPos.forEach((r, i) => setInstance(reeds, i, r.x, 0.25 + r.h * 0.5, r.z, 1, r.h, 1, r.ry, reedCols[(r.c * reedCols.length) | 0]));
  if (reeds.instanceColor) reeds.instanceColor.needsUpdate = true;
  scene.add(reeds);

  // glowing flowers
  const flowerPos = [];
  for (let tries = 0; tries < 400 && flowerPos.length < 130; tries++) {
    const z = -56 + R() * 112, x = laneX(z) + (R() > 0.5 ? 1 : -1) * (5.0 + R() * 16);
    if (Math.abs(z + 5.5) < 3.6) continue;
    if (CAMP_DEFS.some((c) => Math.hypot(x - c.x, z - c.z) < 3.7)) continue;
    if (Math.abs(x - laneX(z)) < 4.9) continue;
    flowerPos.push({ x, z, s: 0.7 + R() * 0.8, c: R(), h: 0.08 + R() * 0.2 });
  }
  const flowers = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.13, 0), new THREE.MeshBasicMaterial({ color: '#ffffff' }), flowerPos.length);
  const flowerCols = ['#ffe38d', '#8ef0ff', '#ff9bd2', '#b7f7d0', '#ffd36b'];
  flowerPos.forEach((f, i) => setInstance(flowers, i, f.x, f.h, f.z, f.s, f.s, f.s, f.c * 6, flowerCols[(f.c * flowerCols.length) | 0]));
  if (flowers.instanceColor) flowers.instanceColor.needsUpdate = true;
  scene.add(flowers);

  // ---------------- fireflies / motes ----------------
  const count = 190;
  const pos = new Float32Array(count * 3), colors = new Float32Array(count * 3), seeds = new Float32Array(count), base = new Float32Array(count * 3);
  const cA = new THREE.Color('#ffe38a'), cB = new THREE.Color('#8ff3ff'), cC = new THREE.Color('#b9ffcb');
  for (let i = 0; i < count; i++) {
    const z = -58 + Math.random() * 116, x = laneX(z) + (Math.random() - 0.5) * 44;
    const y = 0.5 + Math.random() * 4.2;
    base[i * 3] = x; base[i * 3 + 1] = y; base[i * 3 + 2] = z; seeds[i] = Math.random() * 6.28;
    const c = R() > 0.66 ? (R() > 0.5 ? cB : cC) : cA;
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  pos.set(base);
  const fg = new THREE.BufferGeometry();
  fg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); fg.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const fMat = new THREE.PointsMaterial({ size: 0.22, map: makeGlowTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)'), transparent: true, opacity: 0.9, vertexColors: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
  const fireflies = new THREE.Points(fg, fMat); scene.add(fireflies);
  world.animated.fireflies = { points: fireflies, base, seeds };

  return world;
}
