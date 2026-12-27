// ---------------------------------------------------------------------------
// Procedural low-poly 3D art: heroes, minions, towers, cores and jungle golems.
// Everything is built from primitives so the game loads instantly and offline.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { HERO_MAP } from './data.js';

const geoCache = new Map();
function G(key, make) {
  let g = geoCache.get(key);
  if (!g) { g = make(); geoCache.set(key, g); }
  return g;
}
const sphere = (r = 1, w = 12, h = 8) => G(`s${r}_${w}_${h}`, () => new THREE.SphereGeometry(r, w, h));
const box = (w, h, d) => G(`b${w}_${h}_${d}`, () => new THREE.BoxGeometry(w, h, d));
const cap = (r, l, rs = 6) => G(`c${r}_${l}_${rs}`, () => new THREE.CapsuleGeometry(r, l, 4, rs));
const cyl = (rt, rb, h, seg = 10) => G(`cy${rt}_${rb}_${h}_${seg}`, () => new THREE.CylinderGeometry(rt, rb, h, seg));
const cone = (r, h, seg = 8) => G(`co${r}_${h}_${seg}`, () => new THREE.ConeGeometry(r, h, seg));
const torus = (r, t, seg = 6, arc = Math.PI * 2) => G(`t${r}_${t}_${seg}_${arc.toFixed(2)}`, () => new THREE.TorusGeometry(r, t, seg, 24, arc));
const octa = (r) => G(`o${r}`, () => new THREE.OctahedronGeometry(r, 0));
const dodec = (r) => G(`d${r}`, () => new THREE.DodecahedronGeometry(r, 0));
const icosa = (r) => G(`i${r}`, () => new THREE.IcosahedronGeometry(r, 0));

export function std(color, opts = {}) {
  const m = new THREE.MeshStandardMaterial({
    color, roughness: opts.roughness ?? 0.62, metalness: opts.metalness ?? 0.12,
    emissive: opts.emissive ?? 0x000000, emissiveIntensity: opts.emissiveIntensity ?? 1,
    transparent: !!opts.transparent, opacity: opts.opacity ?? 1, flatShading: !!opts.flat,
    side: opts.side ?? THREE.FrontSide, depthWrite: opts.depthWrite ?? true,
  });
  return m;
}
export function basicMat(color, opts = {}) {
  return new THREE.MeshBasicMaterial({
    color, transparent: opts.transparent ?? true, opacity: opts.opacity ?? 1,
    blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    depthWrite: opts.depthWrite ?? false, side: opts.side ?? THREE.DoubleSide, fog: opts.fog ?? false,
  });
}

function add(parent, geometry, material, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], shadow = true) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(pos[0], pos[1], pos[2]);
  m.rotation.set(rot[0], rot[1], rot[2]);
  if (typeof scale === 'number') m.scale.setScalar(scale); else m.scale.set(scale[0], scale[1], scale[2]);
  m.castShadow = shadow;
  parent.add(m);
  return m;
}

export function disposeObject(obj) {
  obj.traverse?.((o) => {
    if (o.isMesh || o.isSprite) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) if (m && !m.userData?.shared) m.dispose?.();
    }
  });
}

// ===========================================================================
// HEROES
// ===========================================================================
export function buildHeroModel(heroId, opts = {}) {
  const hero = HERO_MAP[heroId] || HERO_MAP.liora;
  const L = hero.look;
  const lobby = !!opts.lobby;
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);

  const M = {
    skin: std(L.skin, { roughness: 0.72 }),
    hair: std(L.hair, { roughness: 0.5 }),
    hairHi: std(L.hairHi, { roughness: 0.45 }),
    primary: std(L.primary, { roughness: 0.5, metalness: 0.12 }),
    secondary: std(L.secondary, { roughness: 0.55, metalness: 0.15 }),
    accent: std(L.accent, { roughness: 0.3, metalness: 0.6, emissive: L.accent, emissiveIntensity: 0.18 }),
    metal: std(L.metal, { roughness: 0.28, metalness: 0.82 }),
    dark: std(L.dark, { roughness: 0.5, metalness: 0.25 }),
    glow: std(L.glow, { roughness: 0.25, emissive: L.glow, emissiveIntensity: 1.8, color: L.glow }),
    eye: std(L.eye, { roughness: 0.3, emissive: L.eye, emissiveIntensity: 0.65, color: L.eye }),
    cape: std(L.cape, { roughness: 0.82, side: THREE.DoubleSide }),
    white: std('#fff8ea', { roughness: 0.55 }),
    black: std('#0d0d15', { roughness: 0.35 }),
  };
  const flashMats = Object.values(M).map((mat) => ({ mat, emissive: mat.emissive.clone(), intensity: mat.emissiveIntensity }));

  // ---- legs ----
  const legL = new THREE.Group(); legL.position.set(-0.155, 0.82, 0); rig.add(legL);
  const legR = new THREE.Group(); legR.position.set(0.155, 0.82, 0); rig.add(legR);
  for (const [leg, side] of [[legL, -1], [legR, 1]]) {
    add(leg, cap(0.12, 0.36, 7), M.dark, [0, -0.28, 0], [0, 0, 0], [1, 1, 1]);
    add(leg, box(0.22, 0.26, 0.32), M.primary, [0, -0.67, 0.035]);
    add(leg, box(0.23, 0.085, 0.36), M.metal, [0, -0.79, 0.055]);
    add(leg, box(0.24, 0.05, 0.26), M.accent, [0, -0.5, 0.03]);
    if (side > 0) add(leg, box(0.1, 0.22, 0.06), M.metal, [0.1, -0.34, 0.08]);
  }

  // ---- torso ----
  const torso = new THREE.Group(); torso.position.set(0, 0.82, 0); rig.add(torso);
  add(torso, cap(0.265, 0.3, 9), M.primary, [0, 0.27, 0], [0, 0, 0], [1.12, 1, 0.8]);
  add(torso, cyl(0.25, 0.23, 0.16, 10), M.dark, [0, 0.03, 0], [0, 0, 0], [1.05, 1, 0.78]);
  add(torso, torus(0.245, 0.05, 6), M.accent, [0, 0.1, 0], [Math.PI / 2, 0, 0], [1.06, 0.82, 1]);
  add(torso, box(0.17, 0.18, 0.07), M.metal, [0, 0.32, 0.22]); // chest plate
  add(torso, octa(0.09), M.glow, [0, 0.32, 0.265]); // chest gem
  add(torso, cyl(0.095, 0.115, 0.15, 8), M.skin, [0, 0.64, 0]); // neck

  // shoulder pads
  for (const s of [-1, 1]) {
    const pad = add(torso, sphere(0.2, 9, 7), M.accent, [s * 0.38, 0.49, 0], [0, 0, 0], [1.15, 0.8, 1.0]);
    if (s === 1) pad.scale.x *= -1;
    add(torso, cone(0.11, 0.24, 6), M.metal, [s * 0.47, 0.58, 0], [0, 0, -s * 0.45]);
  }

  // ---- arms ----
  const armL = new THREE.Group(); armL.position.set(-0.41, 0.47, 0); torso.add(armL);
  const armR = new THREE.Group(); armR.position.set(0.41, 0.47, 0); torso.add(armR);
  for (const arm of [armL, armR]) {
    add(arm, cap(0.1, 0.2, 7), M.skin, [0, -0.17, 0]);
    add(arm, cap(0.105, 0.2, 7), M.secondary, [0, -0.42, 0]);
    add(arm, torus(0.115, 0.035, 6), M.metal, [0, -0.3, 0], [Math.PI / 2, 0, 0]);
    add(arm, sphere(0.105, 8, 6), M.dark, [0, -0.6, 0.01], [0, 0, 0], [1, 1.05, 1]);
  }

  // ---- head ----
  const head = new THREE.Group(); head.position.set(0, 0.8, 0); torso.add(head);
  add(head, sphere(0.26, 14, 10), M.skin, [0, 0.12, 0], [0, 0, 0], [0.96, 1.04, 0.95]);
  for (const s of [-1, 1]) {
    add(head, sphere(0.05, 8, 6), M.eye, [s * 0.102, 0.125, 0.225], [0, 0, 0], [0.85, 1.25, 0.5]);
    add(head, sphere(0.016, 6, 5), M.white, [s * 0.088, 0.155, 0.252]);
    add(head, box(0.095, 0.022, 0.02), M.hair, [s * 0.105, 0.215, 0.23], [0, 0, s * 0.15]);
  }
  add(head, box(0.05, 0.02, 0.02), std('#b75b63', { roughness: 0.7 }), [0, 0.01, 0.245]);

  // hair cap + fringe
  add(head, sphere(0.292, 14, 10), M.hair, [0, 0.185, -0.062], [0, 0, 0], [1.03, 1.0, 1.0]);
  for (const [x, rz, sc] of [[-0.15, 0.35, 0.85], [0.15, -0.35, 0.85], [-0.02, 0.08, 1.05], [0.07, -0.2, 0.9]]) {
    add(head, cone(0.105 * sc, 0.26, 6), M.hair, [x, 0.285, 0.205], [0.55, 0, rz]);
  }
  add(head, sphere(0.09, 8, 6), M.hairHi, [-0.13, 0.38, 0.08], [0, 0, 0], [1.2, 0.55, 1.2]);
  for (const s of [-1, 1]) add(head, cap(0.085, 0.3, 6), M.hair, [s * 0.255, 0.02, -0.01], [0.08, 0, s * 0.12]);

  // ---- default cape / back cloth ----
  const capePivot = new THREE.Group(); capePivot.position.set(0, 0.55, -0.21); torso.add(capePivot);
  add(capePivot, box(0.62, 0.9, 0.045), M.cape, [0, -0.45, 0]);
  add(capePivot, box(0.66, 0.06, 0.06), M.metal, [0, -0.02, 0.01]);

  const parts = {
    rig, torso, head, armL, armR, legL, legR, capePivot, armBaseL: { x: 0, z: 0.16, y: 0 }, armBaseR: { x: 0, z: -0.16, y: 0 },
    hairTails: [], orbiters: [], wings: null, halo: null, weapon: null,
  };
  const tails = parts.hairTails;
  let meleeStyle = 'slash';

  // ======================= per-hero customisation =======================
  if (heroId === 'liora') {
    // Twin tails, layered skirts, golden trims, starlight bow
    capePivot.visible = false;
    const gold = M.accent;
    add(torso, cyl(0.21, 0.36, 0.34, 9), M.white, [0, -0.1, 0], [0, 0, 0], [1.15, 1, 0.9]);
    add(torso, cyl(0.37, 0.4, 0.07, 9), gold, [0, -0.26, 0], [0, 0, 0], [1.15, 1, 0.9]);
    add(torso, cone(0.17, 0.34, 4), M.secondary, [0, -0.12, 0.24], [0.08, 0, 0], [1, 1, 0.35]);
    add(torso, cone(0.17, 0.34, 4), M.secondary, [0, -0.12, -0.24], [-0.08, 0, 0], [1, 1, 0.35]);
    add(torso, sphere(0.17, 8, 6), M.primary, [-0.36, 0.48, 0], [0, 0, 0], [0.95, 0.72, 1.0]);
    add(torso, sphere(0.17, 8, 6), M.primary, [0.36, 0.48, 0], [0, 0, 0], [0.95, 0.72, 1.0]);
    // long blonde twin tails
    for (const s of [-1, 1]) {
      const tail = new THREE.Group(); tail.position.set(s * 0.27, 0.3, -0.1); head.add(tail);
      add(tail, sphere(0.13, 8, 6), M.hairHi, [s * 0.07, 0.03, 0], [0, 0, 0], [1, 1.1, 1]);
      add(tail, torus(0.105, 0.032, 6), M.accent, [s * 0.11, 0.02, 0], [Math.PI / 2, 0, 0.3 * s]);
      for (let i = 0; i < 5; i++) {
        const r = 0.15 - i * 0.012;
        add(tail, sphere(r, 9, 7), i < 2 ? M.hair : M.hairHi, [s * (0.16 + Math.sin(i * 0.9) * 0.07), -0.2 - i * 0.27, -0.02 - i * 0.035], [0, 0, 0], [0.9, 1.35, 0.9]);
      }
      add(tail, cone(0.12, 0.34, 6), M.hair, [s * 0.2, -1.62, -0.2], [0.1, 0, 0.1 * s]);
      tails.push({ group: tail, baseX: 0.06, baseZ: s * 0.12, phase: s * 1.3 });
    }
    // star hairpin
    add(head, octa(0.07), M.glow, [-0.22, 0.33, 0.13]);
    // bow in left hand
    const bow = new THREE.Group(); bow.position.set(0, -0.58, 0.06); armL.add(bow);
    add(bow, torus(0.68, 0.045, 7, Math.PI * 1.25), M.metal, [0, 0, 0], [0, 0, -Math.PI * 0.625]);
    add(bow, torus(0.64, 0.02, 6, Math.PI * 1.15), M.glow, [0, 0, 0.02], [0, 0, -Math.PI * 0.575]);
    const stringMat = std('#e9fbff', { emissive: '#9fefff', emissiveIntensity: 1.2, roughness: 0.2 });
    add(bow, cyl(0.012, 0.012, 1.27, 5), stringMat, [-0.26, 0, 0]);
    add(bow, octa(0.11), M.glow, [0.68, 0, 0], [0, 0, 0], [1, 1.4, 0.6]);
    parts.bow = bow; parts.bowString = stringMat; parts.weapon = bow;
    parts.armBaseL = { x: lobby ? -1.05 : -1.12, z: 0.34, y: 0 };
    parts.armBaseR = { x: -0.18, z: -0.3, y: 0 };
    meleeStyle = 'bow';
  }

  if (heroId === 'kael') {
    // Spiky dark hair, crimson scarf & long coat, greatsword
    for (const [x, ry, rz, h] of [[-0.15, 0.2, 0.5, 0.36], [0.02, 0, 0.05, 0.44], [0.16, -0.2, -0.45, 0.38], [-0.05, 0.4, 0.15, 0.32], [0.1, -0.4, -0.1, 0.34]]) {
      add(head, cone(0.115, h, 5), M.hair, [x, 0.42, -0.02], [0.12, ry, rz]);
    }
    add(head, sphere(0.294, 12, 8), M.hair, [0, 0.2, -0.07], [0, 0, 0], [1.03, 0.95, 1.0]);
    // crimson scarf
    add(torso, torus(0.22, 0.085, 7), M.secondary, [0, 0.58, 0.01], [Math.PI / 2, 0, 0], [1.05, 0.9, 1]);
    const scarf = new THREE.Group(); scarf.position.set(-0.18, 0.58, -0.17); torso.add(scarf);
    add(scarf, box(0.17, 0.72, 0.045), M.secondary, [0, -0.34, 0], [0.15, 0, 0.12]);
    add(scarf, box(0.17, 0.52, 0.045), M.cape, [0.17, -0.25, -0.03], [0.1, 0, -0.18]);
    tails.push({ group: scarf, baseX: 0.22, baseZ: 0.04, phase: 0.7 });
    // long coat tails
    add(capePivot, box(0.72, 0.98, 0.05), M.primary, [0, -0.5, 0]);
    add(capePivot, box(0.75, 0.08, 0.07), M.secondary, [0, -0.04, 0]);
    add(capePivot, box(0.08, 0.9, 0.06), M.accent, [-0.3, -0.52, 0.02]);
    add(capePivot, box(0.08, 0.9, 0.06), M.accent, [0.3, -0.52, 0.02]);
    // shoulder guard
    add(torso, sphere(0.25, 8, 6), M.dark, [-0.42, 0.5, 0], [0, 0, 0], [1.15, 0.9, 1.1]);
    add(torso, cone(0.12, 0.3, 5), M.accent, [-0.56, 0.6, 0], [0, 0, 0.85]);
    add(torso, torus(0.2, 0.035, 6), M.accent, [-0.42, 0.5, 0], [0, 0, Math.PI / 2], [1.1, 1, 1]);
    // buster sword in right hand
    const sword = new THREE.Group(); sword.position.set(0, -0.6, 0.04); armR.add(sword);
    add(sword, cyl(0.04, 0.045, 0.36, 7), M.dark, [0, -0.02, 0]);
    add(sword, box(0.46, 0.085, 0.11), M.metal, [0, -0.22, 0]);
    add(sword, octa(0.075), M.glow, [0, -0.34, 0]);
    add(sword, box(0.25, 1.38, 0.075), std('#3a3d4c', { roughness: 0.32, metalness: 0.7 }), [0, -1.02, 0], [0, 0, 0], [1, 1, 0.55]);
    add(sword, box(0.075, 1.42, 0.1), M.glow, [0.085, -1.04, 0]);
    add(sword, cone(0.125, 0.32, 4), std('#5b6070', { roughness: 0.3, metalness: 0.7 }), [0, -1.82, 0], [0, Math.PI / 4, 0], [1.1, 1, 0.55]);
    parts.weapon = sword;
    parts.armBaseL = { x: -0.05, z: 0.22, y: 0 };
    parts.armBaseR = { x: lobby ? -0.62 : -0.25, z: -0.26, y: 0 };
    if (lobby) { sword.rotation.set(-0.35, 0, 0.3); parts.armBaseR = { x: -2.35, z: -0.42, y: 0.15 }; sword.rotation.set(0.55, 0, 0.42); }
    meleeStyle = 'sword';
  }

  if (heroId === 'lyra') {
    // Witch hat, long lavender hair, star robe, staff with orbiting stars
    capePivot.visible = false;
    // broad-brim hat
    const hat = new THREE.Group(); hat.position.set(0, 0.36, -0.02); hat.rotation.x = -0.12; head.add(hat);
    add(hat, cyl(0.56, 0.6, 0.055, 16), M.secondary, [0, 0.01, 0]);
    add(hat, cyl(0.31, 0.36, 0.07, 14), M.accent, [0, 0.06, 0]);
    add(hat, cone(0.3, 0.72, 12), M.primary, [0.1, 0.42, -0.05], [0.08, 0, -0.22]);
    add(hat, torus(0.19, 0.025, 5), M.glow, [0.24, 0.6, -0.1], [0.2, 0, -0.55]);
    add(hat, octa(0.085), M.glow, [-0.24, 0.15, 0.14]);
    add(hat, octa(0.06), M.glow, [0.31, 0.1, 0.2]);
    // long hair
    for (const s of [-1, 1]) {
      const lock = new THREE.Group(); lock.position.set(s * 0.25, 0.08, -0.06); head.add(lock);
      for (let i = 0; i < 4; i++) add(lock, cap(0.09 - i * 0.008, 0.3, 7), i === 0 ? M.hair : M.hairHi, [s * (0.04 + i * 0.035), -0.16 - i * 0.26, -0.05 - i * 0.04], [0.1, 0, s * 0.15]);
      tails.push({ group: lock, baseX: 0.05, baseZ: s * 0.06, phase: s * 0.9 });
    }
    // robe
    add(torso, cyl(0.26, 0.52, 0.78, 12), M.primary, [0, -0.36, 0], [0, 0, 0], [1.0, 1, 0.82]);
    add(torso, cyl(0.27, 0.5, 0.75, 12, 1, true), M.secondary, [0, -0.33, 0.02], [0, 0, 0], [0.82, 1, 0.88]);
    add(torso, torus(0.36, 0.035, 6), M.accent, [0, -0.57, 0], [Math.PI / 2, 0, 0], [1.05, 0.86, 1]);
    add(torso, octa(0.12), M.accent, [0, 0.16, 0.24]);
    add(torso, octa(0.07), M.glow, [0, 0.16, 0.32]);
    for (const s of [-1, 1]) add(torso, sphere(0.17, 8, 6), M.accent, [s * 0.38, 0.5, 0], [0, 0, 0], [1.05, 0.8, 1.0]);
    // staff
    const staff = new THREE.Group(); staff.position.set(0, -0.58, 0.06); armR.add(staff);
    add(staff, cyl(0.036, 0.044, 1.9, 7), M.metal, [0, 0.3, 0]);
    add(staff, torus(0.16, 0.035, 6), M.accent, [0, 1.32, 0], [0, 0, 0]);
    add(staff, octa(0.17), M.glow, [0, 1.32, 0], [0, 0, 0], [1, 1.15, 1]);
    add(staff, cone(0.09, 0.22, 6), M.accent, [0, 1.58, 0]);
    add(staff, torus(0.08, 0.025, 5), M.glow, [0, -0.64, 0], [Math.PI / 2, 0, 0]);
    parts.weapon = staff;
    parts.armBaseL = { x: -0.2, z: 0.32, y: 0.1 };
    parts.armBaseR = { x: -0.45, z: -0.28, y: 0 };
    // orbiting arcane stars
    for (let i = 0; i < 3; i++) {
      const orb = add(torso, octa(0.075 + i * 0.012), i === 1 ? M.accent : M.glow, [0.7, 0.3, 0], [0, 0, 0], [1, 1, 1], false);
      parts.orbiters.push({ mesh: orb, radius: 0.68 + i * 0.1, speed: 0.9 + i * 0.25, phase: i * 2.1, y: 0.35 + i * 0.18 });
    }
    meleeStyle = 'staff';
  }

  if (heroId === 'thorne') {
    // Heavy plate, massive pauldrons, silver crest, round aegis shield and war maul
    add(head, sphere(0.3, 12, 8), M.metal, [0, 0.25, -0.07], [0, 0, 0], [1.02, 0.86, 1.0]);
    for (let i = -1; i <= 1; i++) add(head, cone(0.085, 0.26, 5), M.hairHi, [i * 0.12, 0.42, 0.06], [0.1, 0, -i * 0.25]);
    add(head, box(0.5, 0.12, 0.14), M.accent, [0, 0.24, 0.16]);
    // chest plate & belly armor
    add(torso, box(0.6, 0.42, 0.12), M.primary, [0, 0.3, 0.19]);
    add(torso, box(0.68, 0.2, 0.5), M.metal, [0, 0.46, 0.0]);
    add(torso, torus(0.32, 0.055, 6), M.accent, [0, 0.55, 0.0], [0.25, 0, 0], [1.06, 0.82, 1]);
    add(torso, sphere(0.13, 8, 6), M.glow, [0, 0.3, 0.27]);
    for (const s of [-1, 1]) {
      add(torso, sphere(0.29, 9, 7), M.metal, [s * 0.47, 0.5, 0], [0, 0, 0], [1.15, 0.86, 1.18]);
      add(torso, torus(0.24, 0.045, 6), M.accent, [s * 0.5, 0.48, 0], [0, 0, Math.PI / 2], [1.1, 1, 1]);
      add(torso, cone(0.11, 0.3, 5), M.accent, [s * 0.62, 0.66, 0], [0, 0, -s * 0.65]);
      // tassets
      add(torso, box(0.26, 0.38, 0.1), M.primary, [s * 0.27, -0.12, 0.16], [0.08, 0, s * 0.08]);
      add(torso, box(0.26, 0.4, 0.1), M.primary, [s * 0.27, -0.12, -0.16], [-0.08, 0, s * 0.08]);
      add(torso, box(0.28, 0.06, 0.11), M.accent, [s * 0.28, -0.3, 0.17], [0.08, 0, s * 0.08]);
    }
    // cape
    add(capePivot, box(0.86, 1.05, 0.05), M.cape, [0, -0.53, 0]);
    // round aegis on left arm
    const shield = new THREE.Group(); shield.position.set(-0.08, -0.42, 0.2); shield.rotation.y = -0.12; armL.add(shield);
    add(shield, cyl(0.64, 0.64, 0.11, 14), M.metal, [0, 0, 0], [Math.PI / 2, 0, 0]);
    add(shield, torus(0.58, 0.055, 7), M.accent, [0, 0, 0.06]);
    add(shield, torus(0.28, 0.085, 7), M.primary, [0, 0, 0.075]);
    add(shield, octa(0.19), M.glow, [0, 0, 0.1], [0, 0, 0], [1, 1.25, 0.5]);
    parts.shield = shield;
    // war maul
    const maul = new THREE.Group(); maul.position.set(0, -0.6, 0.04); armR.add(maul);
    add(maul, cyl(0.05, 0.06, 1.5, 8), M.dark, [0, -0.5, 0]);
    add(maul, torus(0.075, 0.03, 5), M.accent, [0, -0.18, 0], [Math.PI / 2, 0, 0]);
    add(maul, box(0.62, 0.42, 0.44), M.metal, [0, -1.22, 0]);
    add(maul, box(0.68, 0.12, 0.5), M.accent, [0, -1.22, 0]);
    add(maul, cone(0.16, 0.28, 4), M.accent, [0, -1.56, 0], [0, Math.PI / 4, 0], [1.4, 1, 1]);
    parts.weapon = maul;
    parts.armBaseL = { x: lobby ? -0.75 : -0.8, z: 0.38, y: -0.1 };
    parts.armBaseR = { x: -0.1, z: -0.3, y: 0 };
    if (lobby) parts.armBaseR = { x: -0.35, z: -0.4, y: 0 };
    meleeStyle = 'maul';
  }

  if (heroId === 'nyx') {
    // Shadow hood, face veil, twin fang daggers, tattered scarf
    add(head, sphere(0.34, 12, 8), M.dark, [0, 0.23, -0.09], [0, 0, 0], [1.02, 1.08, 1.02]);
    add(head, cone(0.24, 0.44, 7), M.dark, [0.02, 0.5, -0.14], [-0.45, 0, 0.05]);
    add(head, box(0.38, 0.17, 0.12), M.secondary, [0, 0.005, 0.205], [0.08, 0, 0]);
    add(head, box(0.43, 0.05, 0.15), M.accent, [0, 0.07, 0.22]);
    for (const s of [-1, 1]) add(head, cone(0.075, 0.36, 5), M.dark, [s * 0.3, 0.26, -0.1], [0, 0, -s * 0.55]);
    // slim armor + scarf tails
    add(torso, box(0.42, 0.3, 0.08), M.secondary, [0, 0.27, 0.2]);
    add(torso, torus(0.23, 0.06, 6), M.secondary, [0, 0.57, 0.01], [Math.PI / 2, 0, 0]);
    const scarf = new THREE.Group(); scarf.position.set(0.12, 0.57, -0.18); torso.add(scarf);
    add(scarf, box(0.15, 0.8, 0.04), M.secondary, [-0.12, -0.38, 0], [0.22, 0, 0.2]);
    add(scarf, box(0.13, 0.6, 0.04), M.accent, [0.1, -0.28, -0.04], [0.15, 0, -0.28]);
    tails.push({ group: scarf, baseX: 0.15, baseZ: 0.04, phase: 1.9 });
    add(capePivot, box(0.44, 0.62, 0.04), M.cape, [0, -0.32, 0]);
    for (const s of [-1, 1]) add(torso, sphere(0.19, 8, 6), M.dark, [s * 0.4, 0.5, 0], [0, 0, 0], [1.1, 0.8, 1.0]);
    // twin daggers
    for (const [arm, s] of [[armL, -1], [armR, 1]]) {
      const dagger = new THREE.Group(); dagger.position.set(0, -0.6, 0.03); dagger.rotation.x = -0.35; arm.add(dagger);
      add(dagger, cyl(0.035, 0.04, 0.25, 6), M.primary, [0, 0, 0]);
      add(dagger, box(0.2, 0.055, 0.07), M.accent, [0, 0.15, 0]);
      add(dagger, cone(0.085, 0.6, 4), M.metal, [0, 0.47, 0.02], [0.2, Math.PI / 4, 0], [1, 1, 0.42]);
      add(dagger, cone(0.045, 0.6, 4), M.glow, [0, 0.47, 0.04], [0.2, Math.PI / 4, 0], [1, 1, 0.5], false);
      if (s === 1) parts.weapon = dagger; else parts.offWeapon = dagger;
    }
    parts.armBaseL = { x: -0.32, z: 0.36, y: 0.25 };
    parts.armBaseR = { x: -0.32, z: -0.36, y: -0.25 };
    // crouched stance
    parts.rigBaseY = -0.05;
    meleeStyle = 'daggers';
  }

  if (heroId === 'seraphine') {
    // Rose-gold muse: layered petal gown, wings, halo, crystal harp-staff
    capePivot.visible = false;
    add(torso, cyl(0.23, 0.5, 0.62, 12), M.primary, [0, -0.27, 0], [0, 0, 0], [1.05, 1, 0.88]);
    add(torso, cyl(0.4, 0.62, 0.3, 12, 1, true), M.secondary, [0, -0.46, 0], [0, 0, 0], [1.12, 1, 0.92]);
    add(torso, torus(0.26, 0.045, 6), M.accent, [0, 0.06, 0], [Math.PI / 2, 0, 0], [1.08, 0.86, 1]);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      add(torso, sphere(0.17, 8, 6), i % 2 ? M.cape : M.white, [Math.sin(a) * 0.36, -0.36, Math.cos(a) * 0.3], [0, a, 0], [1.1, 0.55, 0.8]);
    }
    add(torso, octa(0.1), M.glow, [0, 0.28, 0.27]);
    for (const s of [-1, 1]) add(torso, sphere(0.16, 8, 6), M.accent, [s * 0.36, 0.5, 0], [0, 0, 0], [1.2, 0.65, 1.0]);
    // long rose hair + side bun
    for (const s of [-1, 1]) {
      const lock = new THREE.Group(); lock.position.set(s * 0.24, 0.1, -0.06); head.add(lock);
      for (let i = 0; i < 4; i++) add(lock, sphere(0.11 - i * 0.01, 8, 6), i % 2 ? M.hairHi : M.hair, [s * (0.05 + i * 0.045), -0.14 - i * 0.23, -0.06 - i * 0.03], [0, 0, 0], [0.9, 1.3, 0.9]);
      add(lock, cone(0.1, 0.28, 6), M.hair, [s * 0.22, -1.08, -0.18]);
      tails.push({ group: lock, baseX: 0.05, baseZ: s * 0.1, phase: s * 1.4 });
    }
    add(head, sphere(0.14, 8, 6), M.hair, [0.23, 0.37, -0.02], [0, 0, 0], [1, 1, 1]);
    add(head, torus(0.12, 0.035, 6), M.accent, [0.26, 0.37, -0.02], [0.3, 0.4, 0.6]);
    add(head, octa(0.09), M.glow, [0.36, 0.42, 0.0]);
    // halo
    const halo = add(head, torus(0.25, 0.028, 6), M.accent, [0, 0.58, -0.03], [Math.PI / 2 - 0.12, 0, 0], [1, 1, 1], false);
    halo.material = std(L.accent, { emissive: L.accent, emissiveIntensity: 1.4, metalness: 0.6, roughness: 0.25 });
    flashMats.push({ mat: halo.material, emissive: halo.material.emissive.clone(), intensity: halo.material.emissiveIntensity });
    parts.halo = halo;
    // translucent wings
    const wingMat = new THREE.MeshStandardMaterial({ color: '#fff2fa', emissive: '#ffc1e3', emissiveIntensity: 0.55, roughness: 0.4, transparent: true, opacity: 0.74, side: THREE.DoubleSide, depthWrite: false });
    flashMats.push({ mat: wingMat, emissive: wingMat.emissive.clone(), intensity: wingMat.emissiveIntensity });
    const shape = new THREE.Shape();
    shape.moveTo(0, 0); shape.quadraticCurveTo(0.55, 0.42, 0.95, 0.15); shape.quadraticCurveTo(0.75, -0.12, 0.82, -0.5); shape.quadraticCurveTo(0.45, -0.38, 0.3, -0.62); shape.quadraticCurveTo(0.15, -0.25, 0, 0);
    const wingGeo = G('wingGeo', () => new THREE.ShapeGeometry(shape, 10));
    parts.wings = [];
    for (const s of [-1, 1]) {
      const wg = new THREE.Group(); wg.position.set(s * 0.12, 0.5, -0.23); torso.add(wg);
      const wm = new THREE.Mesh(wingGeo, wingMat); wm.scale.x = s * 1.05; wm.scale.y = 1.15; wm.castShadow = false;
      wg.add(wm);
      parts.wings.push({ group: wg, side: s, baseY: s * 0.55 });
    }
    // staff with golden halo orb
    const staff = new THREE.Group(); staff.position.set(0, -0.58, 0.06); armR.add(staff);
    add(staff, cyl(0.032, 0.04, 1.8, 7), M.white, [0, 0.3, 0]);
    add(staff, torus(0.09, 0.03, 6), M.accent, [0, -0.1, 0], [Math.PI / 2, 0, 0]);
    add(staff, torus(0.18, 0.032, 6), M.accent, [0, 1.3, 0]);
    add(staff, octa(0.16), M.glow, [0, 1.3, 0], [0, 0, 0], [1, 1.25, 1]);
    add(staff, cone(0.11, 0.25, 6), M.secondary, [0, 1.57, 0]);
    add(staff, cone(0.075, 0.25, 6), M.accent, [0, 1.07, 0], [Math.PI, 0, 0]);
    parts.weapon = staff;
    parts.armBaseL = { x: -0.15, z: 0.34, y: 0.1 };
    parts.armBaseR = { x: -0.45, z: -0.26, y: 0 };
    meleeStyle = 'staff';
  }

  root.userData = {
    heroId, parts, flashMats, flash: 0, meleeStyle, lobby, seed: (heroId.charCodeAt(0) + heroId.length * 7) % 6.28,
    orbitAngle: 0,
  };
  return root;
}

// ---------------------------------------------------------------------------
// Animate a hero model. `state` fields are optional:
//  moving, attack (0..1 timer), cast (0..1 timer), dead (0..1), lobby, speed, timeOffset
// ---------------------------------------------------------------------------
export function animateHeroModel(model, dt, time, state = {}) {
  const u = model.userData;
  const P = u.parts;
  if (!P) return;
  const seed = u.seed;
  const moving = !!state.moving;
  const dead = state.dead || 0;
  const speed = state.speed || 1;
  const t = time + seed;
  const lobby = state.lobby;
  const gaitT = t * (8.2 + speed * 1.4);
  const gait = moving && !dead ? Math.sin(gaitT) * 0.72 : 0;

  P.legL.rotation.x = THREE.MathUtils.lerp(P.legL.rotation.x, gait, 1 - Math.exp(-dt * 16));
  P.legR.rotation.x = THREE.MathUtils.lerp(P.legR.rotation.x, -gait, 1 - Math.exp(-dt * 16));
  if (P.legL.rotation.z === 0 && u.heroId === 'nyx') { P.legL.rotation.z = 0.08; P.legR.rotation.z = -0.08; }

  const rigBaseY = P.rigBaseY || 0;
  const bob = dead > 0.02 ? 0 : (moving ? Math.abs(Math.sin(gaitT)) * 0.055 : Math.sin(t * 2.1) * 0.02);
  P.rig.position.y = THREE.MathUtils.lerp(P.rig.position.y, rigBaseY + bob - dead * 0.25, 1 - Math.exp(-dt * 14));
  P.rig.position.z = THREE.MathUtils.lerp(P.rig.position.z, -dead * 0.3, 1 - Math.exp(-dt * 8));
  P.rig.rotation.x = THREE.MathUtils.lerp(P.rig.rotation.x, -dead * 1.42, 1 - Math.exp(-dt * 8));
  P.torso.rotation.x = (moving ? 0.08 * Math.min(1, speed) : 0.015) * (1 - dead);
  P.torso.rotation.y = moving ? Math.sin(gaitT) * 0.06 : Math.sin(t * 1.2) * 0.025;

  // attack / cast envelopes
  const atkPhase = state.attack > 0 ? Math.sin((1 - Math.min(1, state.attack)) * Math.PI) : 0;
  const castPhase = state.cast > 0 ? Math.sin((1 - Math.min(1, state.cast)) * Math.PI) : 0;

  // arm poses
  const bL = P.armBaseL, bR = P.armBaseR;
  let swing = moving ? Math.sin(gaitT) * 0.42 * Math.min(1.2, speed) : Math.sin(t * 1.8) * 0.035;
  let axL = bL.x + (lobby ? 0 : swing) + Math.sin(t * 1.4 + 0.7) * 0.03;
  let axR = bR.x - (lobby ? 0 : swing * 0.8) + Math.sin(t * 1.2) * 0.03;
  let azL = bL.z + (lobby ? 0 : Math.sin(t * 1.5) * 0.03);
  let azR = bR.z - (lobby ? 0 : Math.sin(t * 1.5 + 0.5) * 0.03);
  let ayL = bL.y, ayR = bR.y;

  if (atkPhase > 0) {
    switch (u.meleeStyle) {
      case 'bow':
        axL -= 0.12 * atkPhase; axR -= 1.05 * atkPhase; ayR += 0.35 * atkPhase; azR -= 0.35 * atkPhase;
        break;
      case 'sword':
        axR = bR.x - 2.3 * atkPhase; azR = bR.z + 0.55 * atkPhase; P.torso.rotation.y += 0.42 * atkPhase;
        break;
      case 'staff':
        axR = bR.x - 1.15 * atkPhase; azR = bR.z + 0.12 * atkPhase; axL -= 0.35 * atkPhase;
        break;
      case 'maul':
        axR = bR.x - 2.0 * atkPhase; azR = bR.z + 0.35 * atkPhase; P.torso.rotation.y -= 0.3 * atkPhase;
        break;
      case 'daggers':
        axR = bR.x - 1.65 * atkPhase; ayR += 0.5 * atkPhase; axL = bL.x - 1.2 * atkPhase; ayL -= 0.35 * atkPhase;
        break;
    }
  }
  if (castPhase > 0) {
    switch (u.meleeStyle) {
      case 'bow':
        axL -= 0.18 * castPhase; axR -= 1.25 * castPhase; ayR += 0.45 * castPhase; azR -= 0.3 * castPhase;
        break;
      case 'staff':
        axR = bR.x - 1.7 * castPhase; axL = bL.x - 1.1 * castPhase; azL += 0.25 * castPhase; azR += 0.12 * castPhase;
        break;
      default:
        axR = bR.x - (u.meleeStyle === 'daggers' ? 1.9 : 1.55) * castPhase;
        axL = bL.x - 1.2 * castPhase; azL += 0.3 * castPhase; azR += 0.25 * castPhase;
    }
  }
  if (lobby) {
    // graceful showcase pose
    if (u.heroId === 'liora') { axL = bL.x + Math.sin(t * 1.1) * 0.03; axR = bR.x + Math.sin(t * 1.4) * 0.04; }
    if (u.heroId === 'nyx') { axL += Math.sin(t * 1.3) * 0.05; axR += Math.cos(t * 1.2) * 0.05; }
  }
  const k = 1 - Math.exp(-dt * 18);
  P.armL.rotation.x = THREE.MathUtils.lerp(P.armL.rotation.x, axL, k);
  P.armR.rotation.x = THREE.MathUtils.lerp(P.armR.rotation.x, axR, k);
  P.armL.rotation.z = THREE.MathUtils.lerp(P.armL.rotation.z, azL, k);
  P.armR.rotation.z = THREE.MathUtils.lerp(P.armR.rotation.z, azR, k);
  P.armL.rotation.y = THREE.MathUtils.lerp(P.armL.rotation.y, ayL, k);
  P.armR.rotation.y = THREE.MathUtils.lerp(P.armR.rotation.y, ayR, k);

  // head look
  P.head.rotation.y = lobby ? Math.sin(t * 0.55) * 0.16 - 0.05 : Math.sin(t * 0.8) * 0.04;
  P.head.rotation.x = lobby ? Math.sin(t * 0.8) * 0.035 : 0;
  P.head.rotation.z = lobby ? 0.05 + Math.sin(t * 0.7) * 0.025 : 0;

  // cloth & hair
  const wind = moving ? 0.34 : 0.0;
  P.capePivot.rotation.x = THREE.MathUtils.lerp(P.capePivot.rotation.x, 0.12 + wind + Math.sin(t * 1.9) * 0.055, k * 0.6);
  P.capePivot.rotation.z = Math.sin(t * 1.4 + 0.5) * 0.04 + (moving ? Math.sin(gaitT * 0.5) * 0.05 : 0);
  for (const tail of P.hairTails) {
    tail.group.rotation.x = THREE.MathUtils.lerp(tail.group.rotation.x, tail.baseX + Math.sin(t * 1.5 + tail.phase) * 0.06 + wind * 0.5, k * 0.5);
    tail.group.rotation.z = THREE.MathUtils.lerp(tail.group.rotation.z, tail.baseZ + Math.sin(t * 1.25 + tail.phase * 1.4) * 0.055, k * 0.5);
  }

  // wings & halo
  if (P.wings) {
    for (const w of P.wings) {
      const flap = 0.22 + Math.sin(t * 2.6) * 0.22 + (lobby ? 0.1 : 0);
      w.group.rotation.y = THREE.MathUtils.lerp(w.group.rotation.y, w.side * (0.16 + flap), k * 0.6);
      w.group.rotation.z = Math.sin(t * 1.9 + w.side) * 0.06;
    }
  }
  if (P.halo) {
    P.halo.position.y = 0.58 + Math.sin(t * 2.2) * 0.035;
    P.halo.rotation.z = t * 0.5;
  }
  if (P.orbiters.length) {
    u.orbitAngle += dt * 1.1;
    for (const o of P.orbiters) {
      const a = u.orbitAngle * o.speed + o.phase;
      o.mesh.position.set(Math.cos(a) * o.radius, o.y + Math.sin(t * 2.2 + o.phase) * 0.08, Math.sin(a) * o.radius * 0.8);
      o.mesh.rotation.y = a * 2;
    }
  }
  if (u.heroId === 'liora' && P.bow) {
    P.bow.rotation.z = Math.sin(t * 1.1) * 0.03 + (lobby ? 0.08 : 0) - atkPhase * 0.15;
    P.bow.rotation.x = 0.04;
  }

  // hit flash
  const targetFlash = state.flash || 0;
  u.flash += (targetFlash - u.flash) * Math.min(1, dt * 20);
  if (Math.abs(u.flash) > 0.005 || u._wasFlashing) {
    for (const f of u.flashMats) {
      f.mat.emissive.copy(f.emissive).lerp(WHITE, Math.min(1, u.flash * 0.85));
      f.mat.emissiveIntensity = f.intensity + u.flash * 0.9;
    }
    u._wasFlashing = Math.abs(u.flash) > 0.005;
  }
}
const WHITE = new THREE.Color('#ffffff');

// ===========================================================================
// MINIONS
// ===========================================================================
export function buildMinionModel(team, type = 'melee') {
  const teamCol = team === 0 ? '#3f7de6' : '#d6474f';
  const teamGlow = team === 0 ? '#7fe4ff' : '#ffae7a';
  const M = {
    armor: std(teamCol, { roughness: 0.5, metalness: 0.25 }),
    cloth: std(team === 0 ? '#1e3f78' : '#6f242c', { roughness: 0.75 }),
    metal: std('#d8dce2', { roughness: 0.32, metalness: 0.7 }),
    dark: std('#1c1f2a', { roughness: 0.6 }),
    glow: std(teamGlow, { emissive: teamGlow, emissiveIntensity: 1.8, roughness: 0.3 }),
    skin: std('#e8bf9e', { roughness: 0.7 }),
  };
  const root = new THREE.Group();
  const rig = new THREE.Group(); root.add(rig);
  if (type === 'melee') {
    const legL = add(rig, cap(0.1, 0.2, 6), M.dark, [-0.13, 0.3, 0]);
    const legR = add(rig, cap(0.1, 0.2, 6), M.dark, [0.13, 0.3, 0]);
    add(rig, cap(0.25, 0.26, 7), M.armor, [0, 0.72, 0], [0, 0, 0], [1.05, 1, 0.82]);
    add(rig, sphere(0.25, 9, 7), M.metal, [0, 1.14, 0], [0, 0, 0], [1, 0.95, 1]);
    add(rig, cone(0.24, 0.22, 8), M.armor, [0, 1.38, -0.02]);
    add(rig, box(0.07, 0.26, 0.06), M.glow, [0, 1.18, 0.22]);
    add(rig, box(0.22, 0.22, 0.09), M.armor, [-0.36, 0.74, 0.12], [0, 0, 0.1]);
    add(rig, cap(0.075, 0.16, 6), M.skin, [0.36, 0.74, 0]);
    const armR = new THREE.Group(); armR.position.set(0.36, 0.82, 0); rig.add(armR);
    add(armR, cap(0.075, 0.16, 6), M.skin, [0, -0.14, 0]);
    add(armR, box(0.07, 0.55, 0.1), M.metal, [0, -0.45, 0.1], [0.2, 0, 0]);
    add(armR, box(0.22, 0.05, 0.12), M.glow, [0, -0.25, 0.13], [0.2, 0, 0]);
    root.userData = { rig, legL, legR, armR, armBaseX: 0, type, seed: Math.random() * 6 };
  } else {
    add(rig, cone(0.34, 0.85, 8), M.cloth, [0, 0.48, 0]);
    add(rig, torus(0.24, 0.04, 5), M.armor, [0, 0.66, 0], [Math.PI / 2, 0, 0]);
    add(rig, sphere(0.22, 9, 7), M.skin, [0, 1.04, 0], [0, 0, 0], [0.95, 1, 0.95]);
    add(rig, cone(0.34, 0.48, 8), M.armor, [0, 1.35, -0.02]);
    add(rig, torus(0.3, 0.035, 5), M.metal, [0, 1.2, 0], [Math.PI / 2, 0, 0]);
    add(rig, box(0.08, 0.05, 0.05), M.glow, [0, 1.07, 0.21]);
    const armR = new THREE.Group(); armR.position.set(0.28, 0.82, 0); rig.add(armR);
    add(armR, cap(0.07, 0.14, 6), M.skin, [0, -0.14, 0]);
    add(armR, cyl(0.03, 0.035, 1.15, 6), M.cloth, [0, 0.04, 0.05]);
    add(armR, octa(0.13), M.glow, [0, 0.68, 0.05]);
    add(armR, torus(0.13, 0.025, 5), M.metal, [0, 0.68, 0.05], [0.4, 0, 0]);
    root.userData = { rig, armR, armBaseX: -0.2, type, seed: Math.random() * 6 };
  }
  return root;
}

export function animateMinionModel(model, dt, time, moving, attack) {
  const u = model.userData;
  const t = time * 9 + u.seed;
  const rig = u.rig;
  rig.position.y = moving ? Math.abs(Math.sin(t)) * 0.07 : Math.sin(t * 0.25) * 0.02;
  rig.rotation.z = moving ? Math.sin(t) * 0.06 : 0;
  if (u.legL) {
    u.legL.rotation.x = moving ? Math.sin(t) * 0.7 : 0;
    u.legR.rotation.x = moving ? -Math.sin(t) * 0.7 : 0;
  }
  if (u.armR) {
    const a = attack > 0 ? Math.sin((1 - attack) * Math.PI) : 0;
    u.armR.rotation.x = u.armBaseX - a * 2.0 + (moving ? Math.sin(t) * 0.15 : 0);
  }
}

// ===========================================================================
// STRUCTURES
// ===========================================================================
const STONE = () => std('#cfd3c4', { roughness: 0.82 });
const GOLD = () => std('#e6b95f', { roughness: 0.3, metalness: 0.72 });
const DARKSTONE = () => std('#6f7a76', { roughness: 0.88 });

export function buildTowerModel(team) {
  const teamCol = team === 0 ? '#48b7ff' : '#ff5a55';
  const teamDeep = team === 0 ? '#1d5dd6' : '#a9242b';
  const stone = STONE(), gold = GOLD(), dark = DARKSTONE();
  const crystalMat = std(teamCol, { emissive: teamCol, emissiveIntensity: 2.1, roughness: 0.2, metalness: 0.2, transparent: true, opacity: 0.95 });
  const glowMat = basicMat(teamCol, { opacity: 0.75, additive: true });
  const bannerMat = std(teamDeep, { roughness: 0.75, side: THREE.DoubleSide });

  const root = new THREE.Group();
  const main = new THREE.Group(); root.add(main);
  // stepped plinth
  add(main, cyl(2.1, 2.35, 0.42, 10), dark, [0, 0.21, 0]);
  add(main, cyl(1.72, 1.96, 0.36, 10), stone, [0, 0.58, 0]);
  add(main, cyl(1.42, 1.58, 0.26, 10), stone, [0, 0.88, 0]);
  add(main, torus(1.62, 0.07, 6), gold, [0, 0.74, 0], [Math.PI / 2, 0, 0]);
  // octagonal shaft
  add(main, cyl(0.94, 1.14, 3.5, 8), stone, [0, 2.72, 0]);
  add(main, cyl(0.86, 0.94, 0.22, 8), gold, [0, 4.44, 0]);
  add(main, torus(1.02, 0.075, 6), gold, [0, 1.55, 0], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    add(main, cyl(0.2, 0.27, 3.0, 6), dark, [Math.cos(a) * 1.05, 2.4, Math.sin(a) * 1.05]);
    add(main, cone(0.28, 0.42, 6), gold, [Math.cos(a) * 1.05, 4.1, Math.sin(a) * 1.05]);
  }
  // crown platform
  add(main, cyl(1.3, 0.9, 0.42, 8), dark, [0, 4.72, 0]);
  add(main, cyl(1.42, 1.34, 0.16, 8), gold, [0, 4.98, 0]);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    add(main, cone(0.18, 0.7, 5), stone, [Math.cos(a) * 1.16, 5.35, Math.sin(a) * 1.16], [0, 0, 0]);
  }
  // banners
  for (const s of [-1, 1]) {
    add(main, cyl(0.045, 0.045, 1.7, 5), gold, [s * 1.12, 3.55, 0.66]);
    add(main, box(0.52, 1.1, 0.04), bannerMat, [s * 1.12, 3.35, 0.68], [0.03, s * 0.25, 0]);
    add(main, octa(0.12), team === 0 ? std('#bfeaff', { emissive: '#68c8ff', emissiveIntensity: 1.2 }) : std('#ffd0b0', { emissive: '#ff6b4a', emissiveIntensity: 1.2 }), [s * 1.12, 3.45, 0.72], [0, 0, 0], [0.8, 0.8, 0.35]);
  }
  // floating crystal
  const crystal = add(main, octa(0.62), crystalMat, [0, 6.15, 0], [0, 0, 0], [0.8, 1.45, 0.8]);
  add(crystal, octa(0.33), std('#ffffff', { emissive: '#ffffff', emissiveIntensity: 1.4, transparent: true, opacity: 0.7, roughness: 0.1 }), [0, 0, 0], [0, 0, 0], [0.7, 1.2, 0.7], false);
  const ring1 = add(main, torus(0.95, 0.045, 6), glowMat, [0, 6.0, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  const ring2 = add(main, torus(0.78, 0.035, 6), glowMat, [0, 6.15, 0], [0, 0, 0.5], [1, 1, 1], false);
  const light = new THREE.PointLight(teamCol, 8, 10, 2); light.position.set(0, 6.1, 0); main.add(light);

  // rubble
  const rubble = new THREE.Group(); rubble.visible = false; root.add(rubble);
  add(rubble, cyl(2.0, 2.2, 0.36, 9), dark, [0, 0.18, 0], [0.04, 0.2, 0.07]);
  const chunkGeo = dodec(0.45);
  const rubbleSpecs = [[-0.6, 0.55, 0.2, 0.9], [0.55, 0.5, -0.25, 0.75], [0.1, 0.72, 0.55, 0.6], [-0.1, 0.42, -0.6, 0.55], [0.85, 0.35, 0.6, 0.4], [-0.9, 0.35, -0.45, 0.36], [0.2, 1.0, -0.05, 0.5]];
  for (const [x, y, z, s] of rubbleSpecs) add(rubble, chunkGeo, Math.random() > 0.35 ? stone : dark, [x, y, z], [Math.random() * 2, Math.random() * 2, Math.random() * 2], [s, s * 0.8, s]);
  for (let i = 0; i < 3; i++) add(rubble, cap(0.15, 0.7, 6), dark, [(i - 1) * 0.9, 0.55, (i % 2 ? 0.5 : -0.4)], [0.8, i * 0.8, 0.9]);

  root.userData = { main, rubble, crystal, crystalMat, ring1, ring2, light, teamCol, seed: Math.random() * 6 };
  return root;
}

export function buildCoreModel(team) {
  const teamCol = team === 0 ? '#49c6ff' : '#ff5a55';
  const teamDeep = team === 0 ? '#1b4fc4' : '#9c262e';
  const stone = STONE(), gold = GOLD(), dark = DARKSTONE();
  const crystalMat = std(teamCol, { emissive: teamCol, emissiveIntensity: 2.2, roughness: 0.15, metalness: 0.25, transparent: true, opacity: 0.95 });
  const glowMat = basicMat(teamCol, { opacity: 0.8, additive: true });
  const root = new THREE.Group();
  // large circular dais
  add(root, cyl(5.4, 5.7, 0.24, 24), dark, [0, 0.12, 0]);
  add(root, cyl(4.6, 5.0, 0.24, 24), stone, [0, 0.34, 0]);
  add(root, torus(4.9, 0.1, 6), gold, [0, 0.48, 0], [Math.PI / 2, 0, 0]);
  add(root, torus(5.45, 0.1, 6), gold, [0, 0.25, 0], [Math.PI / 2, 0, 0]);
  add(root, cyl(3.4, 3.7, 0.3, 20), stone, [0, 0.62, 0]);
  // ring of rune pillars
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * 3.95, z = Math.sin(a) * 3.95;
    add(root, cyl(0.36, 0.5, 2.5, 6), stone, [x, 1.7, z]);
    add(root, cyl(0.44, 0.38, 0.22, 6), gold, [x, 3.0, z]);
    add(root, octa(0.23), glowMat, [x, 3.36, z], [0, 0, 0], [0.8, 1.3, 0.8], false);
  }
  // central pedestal
  add(root, cyl(1.7, 2.1, 0.6, 12), dark, [0, 1.05, 0]);
  add(root, cyl(1.35, 1.55, 0.45, 12), gold, [0, 1.55, 0]);
  add(root, torus(1.38, 0.1, 6), teamCol === '#49c6ff' ? gold : gold, [0, 1.78, 0], [Math.PI / 2, 0, 0]);
  // giant levitating crystal
  const crystalRoot = new THREE.Group(); crystalRoot.position.set(0, 5.0, 0); root.add(crystalRoot);
  add(crystalRoot, octa(1.35), crystalMat, [0, 0, 0], [0, 0, 0], [0.8, 1.75, 0.8]);
  add(crystalRoot, octa(0.72), std('#ffffff', { emissive: '#ffffff', emissiveIntensity: 1.6, transparent: true, opacity: 0.72, roughness: 0.08 }), [0, 0, 0], [0, 0, 0], [0.65, 1.5, 0.65], false);
  const ringA = add(crystalRoot, torus(1.9, 0.075, 7), gold, [0, -0.2, 0], [Math.PI / 2, 0, 0]);
  const ringB = add(crystalRoot, torus(2.2, 0.045, 6), glowMat, [0, 0.35, 0], [0.5, 0, 0.3], [1, 1, 1], false);
  const ringC = add(crystalRoot, torus(2.5, 0.04, 6), glowMat, [0, -0.7, 0], [-0.4, 0.4, 0], [1, 1, 1], false);
  const orbiters = [];
  for (let i = 0; i < 4; i++) {
    const shard = add(crystalRoot, octa(0.28), crystalMat, [0, 0, 0], [0, 0, 0], [0.7, 1.4, 0.7], false);
    orbiters.push({ mesh: shard, phase: (i / 4) * Math.PI * 2, radius: 2.7, y: (i % 2 ? 0.7 : -0.5) });
  }
  const light = new THREE.PointLight(teamCol, 14, 16, 2); light.position.set(0, 5, 0); root.add(light);
  // invulnerability dome
  const shield = new THREE.Mesh(new THREE.SphereGeometry(3.8, 20, 12), new THREE.MeshBasicMaterial({ color: teamCol, transparent: true, opacity: 0.12, wireframe: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  shield.position.set(0, 3.2, 0); shield.scale.y = 1.15; root.add(shield);
  // rubble
  const rubble = new THREE.Group(); rubble.visible = false; root.add(rubble);
  for (let i = 0; i < 9; i++) {
    const a = i * 1.8, r = 0.7 + (i % 3) * 0.8;
    add(rubble, dodec(0.55 + (i % 2) * 0.25), i % 3 ? stone : dark, [Math.cos(a) * r, 0.45 + (i % 3) * 0.15, Math.sin(a) * r * 0.8], [i, i * 0.7, i * 0.3]);
  }
  root.userData = { crystalRoot, crystal, crystalMat, ringA, ringB, ringC, orbiters, shield, light, teamCol, seed: 1.3 };
  return root;
}

export function animateStructure(model, dt, time, active = true, vulnerable = true) {
  const u = model.userData;
  if (u.crystalRoot) {
    const t = time + u.seed;
    u.crystalRoot.position.y = 5.0 + Math.sin(t * 1.4) * 0.22;
    u.crystalRoot.rotation.y += dt * 0.45;
    u.ringB.rotation.x += dt * 0.7; u.ringB.rotation.y += dt * 0.4;
    u.ringC.rotation.z += dt * 0.6; u.ringC.rotation.x -= dt * 0.3;
    u.orbiters.forEach((o) => {
      const a = t * 0.85 + o.phase;
      o.mesh.position.set(Math.cos(a) * o.radius, o.y + Math.sin(t * 1.8 + o.phase) * 0.25, Math.sin(a) * o.radius);
      o.mesh.rotation.y = a * 2;
    });
    u.light.intensity = 12 + Math.sin(t * 2.2) * 3;
    u.shield.visible = !vulnerable; u.shield.rotation.y += dt * 0.35;
    if (!vulnerable) u.shield.material.opacity = 0.07 + Math.sin(t * 2.6) * 0.035;
    u.crystalMat.emissiveIntensity = vulnerable ? 2.2 + Math.sin(t * 3) * 0.45 : 1.3;
  } else if (u.crystal) {
    const t = time + u.seed;
    u.crystal.position.y = 6.15 + Math.sin(t * 1.6) * 0.16;
    u.crystal.rotation.y += dt * (active ? 1.0 : 0.15);
    u.ring1.rotation.z += dt * 0.7; u.ring2.rotation.y += dt * 0.9;
    u.light.intensity = active ? 7 + Math.sin(t * 2.2) * 2 : 0;
    u.crystalMat.opacity = active ? 0.95 : 0.2;
  }
}

export function setTowerDestroyed(model, destroyed) {
  const u = model.userData;
  u.main.visible = !destroyed;
  u.rubble.visible = destroyed;
}

export function setCoreDestroyed(model, destroyed) {
  const u = model.userData;
  u.crystalRoot.visible = !destroyed;
  u.rubble.visible = destroyed;
  u.shield.visible = false;
}

// ===========================================================================
// JUNGLE MONSTERS
// ===========================================================================
export function buildMonsterModel(buffType = 'red') {
  const red = buffType === 'red';
  const rock = std(red ? '#4d2f2b' : '#243b4d', { roughness: 0.9, flat: true });
  const rock2 = std(red ? '#6a3a2d' : '#2e5068', { roughness: 0.88, flat: true });
  const magma = std(red ? '#ff7a36' : '#54e4ff', { color: red ? '#ff9a4d' : '#7aeaff', emissive: red ? '#ff5a1f' : '#24c8ff', emissiveIntensity: 2.1, roughness: 0.3 });
  const horn = std(red ? '#f1c27a' : '#bfe9ff', { roughness: 0.4, metalness: 0.3 });
  const root = new THREE.Group();
  const rig = new THREE.Group(); root.add(rig);
  // legs
  for (const s of [-1, 1]) {
    add(rig, cap(0.34, 0.35, 6), rock, [s * 0.62, 0.5, 0.15], [0.1, 0, s * 0.08]);
    add(rig, cap(0.3, 0.3, 6), rock, [s * 0.55, 0.48, -0.42], [-0.15, 0, s * 0.05]);
  }
  // torso
  add(rig, dodec(1.0), rock, [0, 1.36, -0.05], [0.1, 0.4, 0], [1.0, 0.95, 0.82]);
  add(rig, dodec(0.72), rock2, [0, 1.72, 0.24], [0, 0.8, 0.1], [1.1, 0.72, 0.8]);
  // glowing chest core
  add(rig, sphere(0.3, 9, 7), magma, [0, 1.4, 0.58], [0, 0, 0], [1, 1.1, 0.6], false);
  add(rig, torus(0.38, 0.07, 5), rock2, [0, 1.4, 0.56], [0, 0, 0], [1, 1.1, 0.7]);
  // head
  const head = new THREE.Group(); head.position.set(0, 2.32, 0.28); rig.add(head);
  add(head, dodec(0.54), rock, [0, 0, 0], [0.2, 0.3, 0], [1.0, 0.86, 0.95]);
  add(head, box(0.5, 0.16, 0.34), rock2, [0, -0.2, 0.24], [0.15, 0, 0]);
  for (const s of [-1, 1]) {
    add(head, sphere(0.09, 7, 5), magma, [s * 0.21, 0.08, 0.46], [0, 0, 0], [1, 0.7, 0.6], false);
    add(head, cone(0.14, 0.52, 5), horn, [s * 0.36, 0.42, 0.02], [0.1, 0, -s * 0.65]);
  }
  // arms
  const armL = new THREE.Group(); armL.position.set(-0.95, 1.72, 0.05); rig.add(armL);
  const armR = new THREE.Group(); armR.position.set(0.95, 1.72, 0.05); rig.add(armR);
  for (const arm of [armL, armR]) {
    add(arm, dodec(0.44), rock2, [0, -0.45, 0.08], [0, 0.4, 0], [1.0, 1.1, 0.95]);
    add(arm, dodec(0.52), rock, [0, -1.02, 0.24], [0.3, 0.2, 0], [1.0, 0.9, 1.05]);
    add(arm, sphere(0.25, 8, 6), magma, [0, -0.95, 0.56], [0, 0, 0], [1, 0.9, 0.65], false);
  }
  // shoulder crystals
  for (const [x, y, z, s, rx] of [[-0.7, 2.25, -0.3, 0.9, -0.4], [0.72, 2.2, -0.36, 0.7, -0.5], [0.0, 2.25, -0.58, 1.0, -0.7], [0.42, 2.05, -0.6, 0.6, -0.65]]) {
    add(rig, cone(0.2, 0.95, 5), red ? magma : horn, [x, y, z], [rx, 0, 0], [s, 1, s]);
  }
  const light = new THREE.PointLight(red ? '#ff7a36' : '#54e4ff', 5, 8, 2); light.position.set(0, 1.6, 0.8); rig.add(light);
  root.userData = { rig, head, armL, armR, light, seed: Math.random() * 6, buffType };
  return root;
}

export function animateMonsterModel(model, dt, time, state = {}) {
  const u = model.userData;
  const t = time * 1.7 + u.seed;
  u.rig.position.y = Math.sin(t) * 0.06;
  u.rig.rotation.z = Math.sin(t * 0.7) * 0.025;
  u.head.rotation.x = Math.sin(t * 0.8) * 0.06;
  const atk = state.attack > 0 ? Math.sin((1 - state.attack) * Math.PI) : 0;
  u.armL.rotation.x = Math.sin(t * 0.9) * 0.08 - atk * 1.9;
  u.armR.rotation.x = -Math.sin(t * 0.9) * 0.08 - atk * 1.9;
  u.armL.rotation.z = 0.1; u.armR.rotation.z = -0.1;
  u.light.intensity = (state.combat ? 8 : 4.5) + Math.sin(t * 2.5) * 1.5;
  const s = state.dead || 0;
  u.rig.scale.setScalar(Math.max(0.001, 1 - s * 0.9));
  u.rig.rotation.x = -s * 0.9;
}

// ===========================================================================
// Small scenery helpers used by the lobby & arena
// ===========================================================================
export function makeGlowTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, inner); g.addColorStop(0.35, inner.replace(/[\d.]+\)$/, '0.55)')); g.addColorStop(1, outer);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeRingGeometry(inner = 0.82, outer = 1, seg = 56) {
  return G(`ring_${inner}_${outer}_${seg}`, () => new THREE.RingGeometry(inner, outer, seg));
}
