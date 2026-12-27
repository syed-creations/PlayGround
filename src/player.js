import * as THREE from 'three';
import { TEAMS, clamp, lerp, dampAngle, smoothstep } from './config.js';

/* ------------------------------------------------------------------ */
/*  Shared geometry + material caches                                  */
/* ------------------------------------------------------------------ */

const geoCache = new Map();
const matCache = new Map();

function geo(key, make) {
  if (!geoCache.has(key)) geoCache.set(key, make());
  return geoCache.get(key);
}

function mat(color, { rough = 0.78, metal = 0.0, emissive = 0x000000, emissiveIntensity = 0 } = {}) {
  const key = `${color}|${rough}|${metal}|${emissive}|${emissiveIntensity}`;
  if (!matCache.has(key)) {
    matCache.set(
      key,
      new THREE.MeshStandardMaterial({
        color,
        roughness: rough,
        metalness: metal,
        emissive,
        emissiveIntensity,
      })
    );
  }
  return matCache.get(key);
}

const numberTexCache = new Map();
function numberTexture(num) {
  if (numberTexCache.has(num)) return numberTexCache.get(num);
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 128, 128);
  g.font = 'italic 108px "Bebas Neue", "Arial Narrow", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineWidth = 10;
  g.strokeStyle = 'rgba(5,12,24,0.75)';
  g.strokeText(String(num), 64, 68);
  g.fillStyle = '#ffffff';
  g.fillText(String(num), 64, 68);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  numberTexCache.set(num, tex);
  return tex;
}

let sponsorTex = null;
function sponsorTexture() {
  if (sponsorTex) return sponsorTex;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 64);
  g.font = 'italic 58px "Bebas Neue", "Arial Narrow", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = 'rgba(255,255,255,0.9)';
  g.fillText('GOLAZO', 128, 35);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  sponsorTex = tex;
  return tex;
}

const numberMatCache = new Map();
function numberMat(num) {
  if (!numberMatCache.has(num)) {
    numberMatCache.set(
      num,
      new THREE.MeshBasicMaterial({
        map: numberTexture(num),
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        side: THREE.FrontSide,
      })
    );
  }
  return numberMatCache.get(num);
}

let sponsorMat = null;
function getSponsorMat() {
  if (!sponsorMat) {
    sponsorMat = new THREE.MeshBasicMaterial({
      map: sponsorTexture(),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
  }
  return sponsorMat;
}

function part(geometry, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = false;
  return m;
}

/* ------------------------------------------------------------------ */
/*  Player                                                             */
/* ------------------------------------------------------------------ */

export class Player {
  constructor({ teamId, role, index, name, number, skin, hair, isGK = false }) {
    this.teamId = teamId;
    this.team = TEAMS[teamId];
    this.role = role; // GK, LB, RB, CM, ST
    this.index = index;
    this.name = name;
    this.number = number;
    this.isGK = isGK;
    this.skin = skin;
    this.hair = hair;

    // World state
    this.pos = new THREE.Vector3(0, 0, 0);
    this.vel = new THREE.Vector3(0, 0, 0);
    this.facing = teamId === 'home' ? 0 : Math.PI;
    this.desiredFacing = this.facing;

    // Gameplay state
    this.isActive = false;
    this.charging = false;
    this.sprinting = false;
    this.holding = false;
    this.claimCooldown = 0;
    this.tackleCooldown = 0;
    this.kickCooldown = 0;
    this.looseTimer = 0;

    // Animation state
    this.phase = Math.random() * Math.PI * 2;
    this.seed = Math.random() * 10;
    this.kickTimer = 0;
    this.kickDur = 0.34;
    this.kickWindup = 0.28;
    this.diveTimer = 0;
    this.diveDur = 0.62;
    this.diveDir = 0;
    this.chargeW = 0;
    this.speedSmoothed = 0;
    this.celebrateTimer = 0;

    // AI scratch
    this.ai = {
      decideTimer: 0,
      shootCharge: -1,
      passCooldown: 0,
      supportTimer: Math.random() * 2,
      targetX: 0,
      targetZ: 0,
    };

    this.group = new THREE.Group();
    this.body = new THREE.Group();
    this.group.add(this.body);
    this._buildModel();
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.facing;
  }

  _buildModel() {
    const t = this.team;
    const isGK = this.isGK;
    const jerseyColor = isGK ? t.gk : t.primary;
    const shortsColor = isGK ? t.gkShorts : t.shorts;
    const socksColor = isGK ? t.gkSocks : t.socks;
    const accentColor = isGK ? 0x1a1f2b : t.accent;
    const trimColor = isGK ? 0x121820 : t.secondary;
    const bootColor = isGK ? 0x191c24 : this.teamId === 'home' ? 0xf5f7fb : 0x161922;
    const soleColor = isGK ? t.gk : this.teamId === 'home' ? 0x2457ff : 0xff4353;
    const skinM = mat(this.skin, { rough: 0.82 });
    const hairM = mat(this.hair, { rough: 0.9 });
    const jerseyM = mat(jerseyColor, { rough: 0.74 });
    const shortsM = mat(shortsColor, { rough: 0.78 });
    const socksM = mat(socksColor, { rough: 0.82 });
    const accentM = mat(accentColor, { rough: 0.7 });
    const trimM = mat(trimColor, { rough: 0.72 });
    const bootM = mat(bootColor, { rough: 0.45, metal: 0.08 });
    const soleM = mat(soleColor, { rough: 0.55 });

    // ---------------- Torso ----------------
    this.torso = new THREE.Group();
    this.torso.position.y = 0.98;
    this.body.add(this.torso);

    const torsoMesh = part(geo('torso', () => new THREE.CylinderGeometry(0.225, 0.178, 0.58, 14, 1)), jerseyM, 0, 0.29, 0);
    torsoMesh.scale.z = 0.64;
    this.torso.add(torsoMesh);

    // Waist band
    const waist = part(geo('waist', () => new THREE.CylinderGeometry(0.184, 0.18, 0.065, 14, 1)), accentM, 0, 0.075, 0);
    waist.scale.z = 0.65;
    this.torso.add(waist);

    // Shorts hip block (joins the two leg shorts)
    const hips = part(geo('hips', () => new THREE.CylinderGeometry(0.185, 0.175, 0.24, 12, 1)), shortsM, 0, -0.02, 0);
    hips.scale.z = 0.66;
    this.torso.add(hips);

    // Collar
    const collar = part(geo('collar', () => new THREE.TorusGeometry(0.078, 0.02, 6, 14)), trimM, 0, 0.59, 0.005);
    collar.rotation.x = Math.PI / 2;
    collar.scale.y = 0.9;
    this.torso.add(collar);

    // Chest sponsor
    const sponsor = new THREE.Mesh(
      geo('sponsorPlane', () => new THREE.PlaneGeometry(0.225, 0.058)),
      getSponsorMat()
    );
    sponsor.position.set(0, 0.405, 0.15);
    this.torso.add(sponsor);

    // Back number
    const number = new THREE.Mesh(
      geo('numberPlane', () => new THREE.PlaneGeometry(0.25, 0.25)),
      numberMat(this.number)
    );
    number.position.set(0, 0.34, -0.153);
    number.rotation.y = Math.PI;
    this.torso.add(number);

    // Sleeve logo dots on the chest
    const crest = part(geo('crest', () => new THREE.CylinderGeometry(0.027, 0.027, 0.012, 10)), accentM, 0.095, 0.505, 0.128);
    crest.rotation.x = Math.PI / 2;
    this.torso.add(crest);

    // ---------------- Head ----------------
    const neck = part(geo('neck', () => new THREE.CylinderGeometry(0.058, 0.068, 0.11, 10)), skinM, 0, 0.615, 0);
    this.torso.add(neck);

    this.head = new THREE.Group();
    this.head.position.set(0, 0.735, 0.008);
    this.torso.add(this.head);

    const headMesh = part(geo('head', () => new THREE.SphereGeometry(0.142, 16, 12)), skinM, 0, 0, 0);
    headMesh.scale.set(0.93, 1.08, 0.96);
    this.head.add(headMesh);

    // Ears
    for (const sx of [-1, 1]) {
      const ear = part(geo('ear', () => new THREE.SphereGeometry(0.03, 8, 6)), skinM, sx * 0.132, -0.005, 0.0);
      ear.scale.set(0.55, 1, 0.85);
      this.head.add(ear);
    }

    // Hair cap + fringe
    const hairCap = part(geo('hairCap', () => new THREE.SphereGeometry(0.152, 16, 10, 0, Math.PI * 2, 0, 1.62)), hairM, 0, 0.026, -0.012);
    hairCap.scale.set(0.95, 1.04, 0.99);
    this.head.add(hairCap);
    const fringe = part(geo('fringe', () => new THREE.SphereGeometry(0.075, 10, 6)), hairM, 0.035, 0.092, 0.11);
    fringe.scale.set(1.25, 0.42, 0.55);
    fringe.rotation.z = -0.16;
    this.head.add(fringe);

    // Face
    const eyeWhiteM = mat(0xf7f7f2, { rough: 0.4 });
    const pupilM = mat(0x16120f, { rough: 0.35 });
    for (const sx of [-1, 1]) {
      const eye = part(geo('eyeWhite', () => new THREE.SphereGeometry(0.022, 8, 6)), eyeWhiteM, sx * 0.049, 0.018, 0.124);
      eye.scale.set(1.05, 0.82, 0.55);
      this.head.add(eye);
      const pupil = part(geo('pupil', () => new THREE.SphereGeometry(0.012, 6, 5)), pupilM, sx * 0.049, 0.017, 0.137);
      pupil.scale.set(1, 1, 0.6);
      this.head.add(pupil);
      const brow = part(geo('brow', () => new THREE.BoxGeometry(0.052, 0.011, 0.012)), hairM, sx * 0.05, 0.052, 0.129);
      brow.rotation.z = sx * -0.1;
      this.head.add(brow);
    }
    const nose = part(geo('nose', () => new THREE.SphereGeometry(0.023, 8, 6)), skinM, 0, -0.016, 0.138);
    nose.scale.set(0.8, 1.15, 1.05);
    this.head.add(nose);
    const mouth = part(geo('mouth', () => new THREE.BoxGeometry(0.055, 0.01, 0.012)), mat(0x7a3a34, { rough: 0.6 }), 0, -0.066, 0.128);
    this.head.add(mouth);

    // ---------------- Arms ----------------
    const makeArm = (side) => {
      // side: -1 left (-X), +1 right (+X)
      const arm = new THREE.Group();
      arm.position.set(side * 0.258, 0.505, 0);
      this.torso.add(arm);

      // sleeve
      const sleeve = part(geo('sleeve', () => new THREE.CylinderGeometry(0.084, 0.072, 0.19, 10)), jerseyM, 0, -0.075, 0);
      arm.add(sleeve);
      const cuff = part(geo('cuff', () => new THREE.CylinderGeometry(0.076, 0.074, 0.036, 10)), isGK ? jerseyM : trimM, 0, -0.165, 0);
      arm.add(cuff);
      // upper arm skin below the sleeve
      const upper = part(geo('upperArm', () => new THREE.CylinderGeometry(0.058, 0.052, 0.14, 8)), isGK ? jerseyM : skinM, 0, -0.21, 0);
      arm.add(upper);

      const elbow = new THREE.Group();
      elbow.position.y = -0.285;
      arm.add(elbow);

      // forearm
      const fore = part(geo('forearm', () => new THREE.CylinderGeometry(0.055, 0.042, 0.25, 8)), isGK ? jerseyM : skinM, 0, -0.115, 0);
      elbow.add(fore);
      if (isGK) {
        const wrist = part(geo('wristband', () => new THREE.CylinderGeometry(0.047, 0.045, 0.035, 8)), accentM, 0, -0.225, 0);
        elbow.add(wrist);
      }
      const hand = part(geo('hand', () => new THREE.SphereGeometry(0.058, 8, 6)), skinM, 0, -0.275, 0.005);
      hand.scale.set(0.82, 1.05, 0.72);
      elbow.add(hand);

      return { arm, elbow };
    };
    const left = makeArm(-1);
    const right = makeArm(1);
    this.armL = left.arm;
    this.elbowL = left.elbow;
    this.armR = right.arm;
    this.elbowR = right.elbow;

    // ---------------- Legs ----------------
    const makeLeg = (side) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.132, 0.94, 0);
      this.body.add(hip);

      // shorts leg
      const shortLeg = part(geo('shortLeg', () => new THREE.CylinderGeometry(0.12, 0.105, 0.28, 10)), shortsM, 0, -0.115, 0);
      hip.add(shortLeg);
      const shortTrim = part(geo('shortTrim', () => new THREE.CylinderGeometry(0.108, 0.108, 0.036, 10)), accentM, 0, -0.238, 0);
      hip.add(shortTrim);
      // thigh skin
      const thigh = part(geo('thigh', () => new THREE.CylinderGeometry(0.096, 0.08, 0.25, 10)), skinM, 0, -0.345, 0);
      hip.add(thigh);

      const knee = new THREE.Group();
      knee.position.y = -0.46;
      hip.add(knee);

      const cap = part(geo('kneeCap', () => new THREE.SphereGeometry(0.083, 8, 6)), skinM, 0, 0, 0.012);
      knee.add(cap);

      // sock
      const sock = part(geo('sock', () => new THREE.CylinderGeometry(0.082, 0.06, 0.34, 10)), socksM, 0, -0.235, 0);
      knee.add(sock);
      const sockTop = part(geo('sockTop', () => new THREE.CylinderGeometry(0.086, 0.084, 0.055, 10)), isGK ? accentM : trimM, 0, -0.085, 0);
      knee.add(sockTop);
      const sockStripe = part(geo('sockStripe', () => new THREE.CylinderGeometry(0.079, 0.076, 0.035, 10)), accentM, 0, -0.31, 0);
      knee.add(sockStripe);

      // boot
      const bootGroup = new THREE.Group();
      bootGroup.position.y = -0.435;
      knee.add(bootGroup);
      const boot = part(geo('boot', () => new THREE.SphereGeometry(0.1, 10, 8)), bootM, 0, -0.022, 0.062);
      boot.scale.set(0.86, 0.62, 1.72);
      bootGroup.add(boot);
      const sole = part(geo('sole', () => new THREE.BoxGeometry(0.155, 0.028, 0.36)), soleM, 0, -0.062, 0.062);
      bootGroup.add(sole);
      // little heel tab
      const heel = part(geo('heel', () => new THREE.BoxGeometry(0.13, 0.11, 0.075)), bootM, 0, 0.0, -0.04);
      bootGroup.add(heel);

      return { hip, knee };
    };
    const legL = makeLeg(-1);
    const legR = makeLeg(1);
    this.legL = legL.hip;
    this.kneeL = legL.knee;
    this.legR = legR.hip;
    this.kneeR = legR.knee;

    // Slightly different build per player (all within realistic range)
    const hScale = 0.97 + ((this.index * 37 + this.number * 13) % 17) / 220;
    this.body.scale.setScalar(hScale);
  }

  reset(x, z, facing) {
    this.pos.set(x, 0, z);
    this.vel.set(0, 0, 0);
    this.facing = facing;
    this.desiredFacing = facing;
    this.speedSmoothed = 0;
    this.charging = false;
    this.sprinting = false;
    this.holding = false;
    this.claimCooldown = 0;
    this.tackleCooldown = 0;
    this.kickCooldown = 0;
    this.kickTimer = 0;
    this.diveTimer = 0;
    this.chargeW = 0;
    this.celebrateTimer = 0;
    this.ai.shootCharge = -1;
    this.ai.decideTimer = 0;
    this.ai.passCooldown = 0;
    this.group.position.set(x, 0, z);
    this.group.rotation.y = facing;
    this.body.rotation.set(0, 0, 0);
    this.body.position.y = 0;
  }

  place(x, z, facing = null) {
    this.pos.set(x, 0, z);
    this.vel.set(0, 0, 0);
    if (facing !== null) {
      this.facing = facing;
      this.desiredFacing = facing;
      this.group.rotation.y = facing;
    }
    this.group.position.set(x, 0, z);
  }

  triggerKick(dur = 0.34) {
    this.kickDur = dur;
    this.kickTimer = dur;
    this.kickWindup = dur > 0.4 ? 0.3 : 0.27;
  }

  triggerDive(dir) {
    this.diveTimer = this.diveDur;
    this.diveDir = Math.sign(dir) || 1;
  }

  dirX() {
    return Math.sin(this.facing);
  }
  dirZ() {
    return Math.cos(this.facing);
  }

  update(dt, time) {
    this.claimCooldown = Math.max(0, this.claimCooldown - dt);
    this.tackleCooldown = Math.max(0, this.tackleCooldown - dt);
    this.kickCooldown = Math.max(0, this.kickCooldown - dt);
    if (this.kickTimer > 0) this.kickTimer = Math.max(0, this.kickTimer - dt);
    if (this.diveTimer > 0) this.diveTimer = Math.max(0, this.diveTimer - dt);

    this.facing = dampAngle(this.facing, this.desiredFacing, this.isGK ? 9 : 15, dt);
    this.group.position.set(this.pos.x, 0, this.pos.z);
    this.group.rotation.y = this.facing;

    this._animate(dt, time);
  }

  _animate(dt, time) {
    const speed = Math.hypot(this.vel.x, this.vel.z);
    this.speedSmoothed = lerp(this.speedSmoothed, speed, 1 - Math.exp(-12 * dt));
    const sp = this.speedSmoothed;
    const move = clamp(sp / 6.6, 0, 1.18);
    const sprintExtra = this.sprinting ? 0.08 : 0;

    if (sp > 0.12) {
      this.phase += dt * (4.2 + sp * 1.62);
    }
    const sw = Math.sin(this.phase);
    const cs = Math.cos(this.phase);
    const amp = Math.min(move, 1.05) * 0.95 + sprintExtra;
    const breathe = Math.sin(time * 1.85 + this.seed);

    // Defaults, recomputed every frame
    let bodyY = 0;
    let bodyRotZ = 0;
    let bodyRotX = 0;
    let torsoX = 0.035 + breathe * 0.012 * (1 - Math.min(1, move));
    let torsoY = 0;
    let torsoZ = 0;
    let headX = -torsoX * 0.55;
    let headY = 0;
    let hipLX = 0;
    let hipRX = 0;
    let kneeLX = 0.06;
    let kneeRX = 0.06;
    let armLX = 0;
    let armRX = 0;
    let armLZ = -0.13;
    let armRZ = 0.13;
    let elbowLX = -0.24;
    let elbowRX = -0.24;

    const isKeeper = this.isGK;
    const fieldRun = !isKeeper;

    if (fieldRun) {
      bodyY = Math.abs(sw) * 0.04 * amp;
      torsoX = 0.09 * amp + 0.06 * sprintExtra + breathe * 0.012 * (1 - Math.min(1, amp));
      torsoY = -sw * 0.105 * amp;
      headX = -torsoX * 0.55;
      headY = sw * 0.03 * amp;
      hipLX = -sw * amp;
      hipRX = sw * amp;
      kneeLX = 0.08 + Math.max(0, cs) * 1.02 * Math.min(1, amp) + 0.08 * Math.min(1, amp);
      kneeRX = 0.08 + Math.max(0, -cs) * 1.02 * Math.min(1, amp) + 0.08 * Math.min(1, amp);
      armLX = sw * 0.8 * amp;
      armRX = -sw * 0.8 * amp;
      armLZ = -0.12 - 0.08 * Math.min(1, amp);
      armRZ = 0.12 + 0.08 * Math.min(1, amp);
      elbowLX = -(0.26 + 0.82 * Math.min(1, amp));
      elbowRX = -(0.26 + 0.82 * Math.min(1, amp));
      // subtle idle arm sway
      if (amp < 0.05) {
        armLX = breathe * 0.025;
        armRX = -breathe * 0.025;
      }
    }

    // ---------------- Keeper ready stance ----------------
    if (isKeeper && !this.holding) {
      const sway = Math.sin(time * 1.3 + this.seed) * 0.02;
      bodyY = -0.065 + breathe * 0.012;
      torsoX = 0.22 + sway * 0.5;
      torsoY = 0;
      headX = -0.15;
      headY = 0;
      hipLX = -0.38;
      hipRX = -0.26;
      kneeLX = 0.64;
      kneeRX = 0.56;
      armLX = -0.32;
      armRX = -0.32;
      armLZ = -0.86 + sway;
      armRZ = 0.86 - sway;
      elbowLX = -0.72;
      elbowRX = -0.72;
      // small shuffle when tracking sideways
      if (sp > 0.5) {
        const sh = Math.sin(this.phase * 2.4) * 0.22 * Math.min(1, sp / 4);
        hipLX += sh;
        hipRX -= sh;
        kneeLX += Math.abs(sh) * 0.4;
        kneeRX += Math.abs(sh) * 0.4;
      }
    }

    // ---------------- Keeper holding the ball ----------------
    if (isKeeper && this.holding) {
      bodyY = breathe * 0.012;
      torsoX = 0.07;
      headX = -0.03 + Math.sin(time * 2.1 + this.seed) * 0.05;
      headY = Math.sin(time * 1.4 + this.seed) * 0.18;
      hipLX = -0.08;
      hipRX = 0.06;
      kneeLX = 0.16;
      kneeRX = 0.12;
      armLX = -1.08;
      armRX = -1.08;
      armLZ = 0.42;
      armRZ = -0.42;
      elbowLX = -1.0;
      elbowRX = -1.0;
    }

    // ---------------- Shooting wind-up / charging pose ----------------
    this.chargeW = lerp(this.chargeW, this.charging ? 1 : 0, 1 - Math.exp(-16 * dt));
    const cw = this.chargeW;
    if (cw > 0.01 && !isKeeper) {
      hipRX = lerp(hipRX, 0.62, cw);
      kneeRX = lerp(kneeRX, 0.72, cw);
      hipLX = lerp(hipLX, -0.2, cw);
      kneeLX = lerp(kneeLX, 0.3, cw);
      armLX = lerp(armLX, -0.5, cw);
      armRX = lerp(armRX, 0.35, cw);
      armLZ = lerp(armLZ, -0.55, cw);
      armRZ = lerp(armRZ, 0.5, cw);
      elbowLX = lerp(elbowLX, -0.55, cw);
      elbowRX = lerp(elbowRX, -0.45, cw);
      torsoX = lerp(torsoX, 0.15, cw);
      torsoY = lerp(torsoY, 0.22, cw);
      bodyY = lerp(bodyY, -0.035, cw);
      headX = -0.07 * cw + headX * (1 - cw);
    }

    // ---------------- Kick animation ----------------
    let kickActive = false;
    const kt = this.kickTimer > 0 ? 1 - this.kickTimer / this.kickDur : 1;
    if (this.kickTimer > 0) {
      kickActive = true;
      const wu = this.kickWindup;
      let hipKick;
      let kneeKick;
      let leanKick;
      let armLSwing;
      let armRSwing;
      let bodyLift;
      if (kt < wu) {
        const u = smoothstep(0, 1, kt / wu);
        hipKick = lerp(0.15, 0.98, u);
        kneeKick = lerp(0.3, 1.02, u);
        leanKick = lerp(0.1, 0.05, u);
        armLSwing = lerp(-0.2, -0.72, u);
        armRSwing = lerp(0.1, 0.55, u);
        bodyLift = 0.01;
      } else {
        const u = clamp((kt - wu) / (1 - wu), 0, 1);
        const e = 1 - Math.pow(1 - u, 2.4);
        hipKick = lerp(0.98, -1.18, e);
        kneeKick = lerp(1.02, 0.08, e);
        leanKick = lerp(0.05, 0.24, Math.sin(u * Math.PI));
        armLSwing = lerp(-0.72, 0.35, e);
        armRSwing = lerp(0.55, -0.6, e);
        bodyLift = 0.035 * Math.sin(u * Math.PI);
      }
      hipRX = hipKick;
      kneeRX = kneeKick;
      hipLX = -0.08;
      kneeLX = 0.16;
      torsoX = leanKick;
      torsoY = 0.3 * (kt < wu ? kt / wu : 1 - (kt - wu) / (1 - wu)) * 0.7;
      armLX = armLSwing;
      armRX = armRSwing;
      armLZ = -0.42;
      armRZ = 0.42;
      elbowLX = -0.5;
      elbowRX = -0.45;
      bodyY = bodyLift;
      headX = -0.12;
      headY = 0;
    }

    // ---------------- Goal celebration: arms up, bouncing ----------------
    if (this.celebrateTimer > 0 && !isKeeper) {
      const bounce = Math.abs(Math.sin(time * 8.5 + this.seed));
      const wave = Math.sin(time * 6.2 + this.seed * 1.7);
      bodyY = Math.max(bodyY, 0.02 + bounce * 0.14);
      torsoX = -0.06;
      torsoY = wave * 0.22;
      headX = -0.16;
      headY = -wave * 0.12;
      armLX = -0.25 + wave * 0.12;
      armRX = -0.25 - wave * 0.12;
      armLZ = -2.55 - wave * 0.18;
      armRZ = 2.55 - wave * 0.18;
      elbowLX = -0.12;
      elbowRX = -0.12;
    }

    // ---------------- Keeper dive ----------------
    let diving = false;
    if (this.diveTimer > 0) {
      diving = true;
      const p = 1 - this.diveTimer / this.diveDur;
      // stagger a touch so the keeper leaves late, peaks mid-dive and lands
      const env = Math.sin(Math.PI * clamp(p * 1.04, 0, 1));
      const localDive = this.diveDir * Math.cos(this.facing);
      const ang = env * 1.08;
      bodyRotZ = -localDive * ang;
      bodyY = 0.1 + 0.36 * env;
      bodyRotX = 0.04;
      torsoX = 0.05;
      torsoY = -localDive * 0.15 * env;
      headX = -0.05;
      headY = localDive * 0.2 * env;
      hipLX = -0.28 - 0.1 * env;
      hipRX = 0.25 + 0.05 * env;
      kneeLX = 0.28;
      kneeRX = 0.2;
      // arms reach up and toward the dive side
      if (this.diveDir >= 0) {
        armRZ = 2.35 * env + 0.4 * (1 - env);
        armLZ = 2.0 * env - 0.4 * (1 - env);
        armRX = -0.25 * env;
        armLX = -0.15 * env;
      } else {
        armLZ = -(2.35 * env + 0.4 * (1 - env));
        armRZ = -(2.0 * env - 0.4 * (1 - env));
        armRX = -0.15 * env;
        armLX = -0.25 * env;
      }
      elbowLX = -0.1;
      elbowRX = -0.1;
    }

    // ---------------- Apply ----------------
    this.body.position.y = bodyY;
    this.body.rotation.z = bodyRotZ;
    this.body.rotation.x = bodyRotX;
    this.torso.rotation.x = torsoX;
    this.torso.rotation.y = torsoY;
    this.torso.rotation.z = torsoZ;
    this.head.rotation.x = headX;
    this.head.rotation.y = headY;

    this.legL.rotation.x = hipLX;
    this.legR.rotation.x = hipRX;
    this.kneeL.rotation.x = kneeLX;
    this.kneeR.rotation.x = kneeRX;

    this.armL.rotation.x = armLX;
    this.armR.rotation.x = armRX;
    this.armL.rotation.z = armLZ;
    this.armR.rotation.z = armRZ;
    this.elbowL.rotation.x = elbowLX;
    this.elbowR.rotation.x = elbowRX;

    void kickingUnused(kickActive, diving);
  }
}

function kickingUnused(a, b) {
  return a && b;
}
