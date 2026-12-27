import * as THREE from 'three';
import {
  FIELD,
  PHYS,
  MATCH,
  TEAMS,
  FORMATION,
  AWAY_NAMES,
  HOME_GK,
  AWAY_GK,
  SKIN_TONES,
  clamp,
  lerp,
  damp,
  angleDelta,
  formatClock,
} from './config.js';
import { Player } from './player.js';
import { rollBall } from './ball.js';

const BOUND_X = FIELD.boardX - FIELD.ballR;
const BOUND_Z = FIELD.boardZ - FIELD.ballR;
const DRIBBLE_R = 0.86;
const _v = new THREE.Vector3();

export class Game {
  constructor({ scene, camera, renderer, world, audio, ballMesh, trail, hooks = {} }) {
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
    this.world = world;
    this.audio = audio;
    this.ballMesh = ballMesh;
    this.trail = trail;
    this.hooks = hooks;

    this.state = 'menu';
    this.paused = false;
    this.mode = 'chase'; // chase | tactical
    this.half = 1;
    this.halfElapsed = 0;
    this.extraTime = 0;
    this.score = { home: 0, away: 0 };
    this.stats = {
      shots: { home: 0, away: 0 },
      onTarget: { home: 0, away: 0 },
      saves: { home: 0, away: 0 },
      passes: { home: 0, away: 0 },
      possession: { home: 0, away: 0, none: 0 },
    };
    this.stateTimer = 0;
    this.kickoffTeam = 'home';
    this.goalInfo = null;
    this.halfTimePending = false;

    // User input + charge state
    this.keys = new Set();
    this.touch = { jx: 0, jz: 0, sprint: false, shoot: false };
    this.charging = false;
    this.chargeT = 0;
    this.chargeMax = 0.82;
    this.stamina = 100;
    this.sprintLocked = false;
    this.sprintActive = false;
    this.aimInfo = null;
    this.goalKickCooldown = 0;

    // Camera state
    this.camPos = new THREE.Vector3(64, 49, -92);
    this.camLook = new THREE.Vector3(0, 0.5, 2);
    this.camFov = 38;
    this.shake = 0;
    this.camKick = 0;

    // Ball
    this.ball = {
      pos: new THREE.Vector3(0, FIELD.ballR, 0),
      vel: new THREE.Vector3(0, 0, 0),
      owner: null,
      gkHolding: null,
      passTo: null,
      lastTouch: null,
      lastTeam: null,
      kickLock: 0,
      kickAge: 9,
      isShot: false,
      shotTeam: null,
      onTarget: false,
      inNet: 0,
      prevZ: 0,
    };
    this.pressers = { home: null, away: null, homeSupport: null };
    this.snapshot = {};

    this._createPlayers();
    scene.add(this.ballMesh);
    this._createIndicators();
    this._bindKeyboard();
    this.setupMenuScene();
  }

  /* ---------------------------------------------------------------- */
  /*  Setup                                                           */
  /* ---------------------------------------------------------------- */

  _createPlayers() {
    this.homeOut = [];
    this.awayOut = [];
    this.gks = [];
    this.home = [];
    this.away = [];
    let seed = 1;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Home (user) outfield
    FORMATION.forEach((f, i) => {
      const p = new Player({
        teamId: 'home',
        role: f.role,
        index: i,
        name: f.name,
        number: f.number,
        skin: SKIN_TONES[i % SKIN_TONES.length],
        hair: TEAMS.home.hair[i % TEAMS.home.hair.length],
      });
      this.homeOut.push(p);
      this.home.push(p);
    });
    // Away outfield
    AWAY_NAMES.forEach((f, i) => {
      const role = ['LB', 'RB', 'CM', 'ST'][i];
      const p = new Player({
        teamId: 'away',
        role,
        index: i,
        name: f.name,
        number: f.number,
        skin: SKIN_TONES[(i + 3) % SKIN_TONES.length],
        hair: TEAMS.away.hair[i % TEAMS.away.hair.length],
      });
      this.awayOut.push(p);
      this.away.push(p);
    });
    // Goalkeepers
    const hgk = new Player({
      teamId: 'home',
      role: 'GK',
      index: 4,
      name: HOME_GK.name,
      number: HOME_GK.number,
      skin: SKIN_TONES[0],
      hair: 0x1b1310,
      isGK: true,
    });
    const agk = new Player({
      teamId: 'away',
      role: 'GK',
      index: 4,
      name: AWAY_GK.name,
      number: AWAY_GK.number,
      skin: SKIN_TONES[2],
      hair: 0x120e0c,
      isGK: true,
    });
    this.gks.push(hgk, agk);
    this.home.push(hgk);
    this.away.push(agk);
    this.homeGK = hgk;
    this.awayGK = agk;
    for (const p of [...this.home, ...this.away]) this.scene.add(p.group);
    this.active = this.homeOut[2];
    this.active.isActive = true;
    void rnd;
  }

  _createIndicators() {
    // Glowing selection ring under the controlled player
    const ringGeo = new THREE.RingGeometry(0.54, 0.66, 36);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd8ff3e,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
      depthWrite: false,
      toneMapped: false,
    });
    this.selector = new THREE.Group();
    this.selectorRing = new THREE.Mesh(ringGeo, ringMat);
    this.selectorRing.rotation.x = -Math.PI / 2;
    this.selectorRing.position.y = 0.035;
    this.selectorInner = new THREE.Mesh(
      new THREE.CircleGeometry(0.52, 32),
      new THREE.MeshBasicMaterial({ color: 0xd8ff3e, transparent: true, opacity: 0.13, depthWrite: false, toneMapped: false })
    );
    this.selectorInner.rotation.x = -Math.PI / 2;
    this.selectorInner.position.y = 0.03;
    this.selector.add(this.selectorRing, this.selectorInner);
    // Floating chevron marker
    const coneGeo = new THREE.ConeGeometry(0.19, 0.34, 4);
    coneGeo.rotateX(Math.PI);
    coneGeo.rotateY(Math.PI / 4);
    const coneMat = new THREE.MeshBasicMaterial({ color: 0xd8ff3e, toneMapped: false });
    this.chevron = new THREE.Mesh(coneGeo, coneMat);
    this.chevron.position.y = 2.38;
    this.chevronBase = new THREE.Mesh(
      new THREE.ConeGeometry(0.2, 0.36, 4),
      new THREE.MeshBasicMaterial({ color: 0x071522, transparent: true, opacity: 0.55, depthWrite: false })
    );
    this.chevronBase.rotation.x = Math.PI;
    this.chevronBase.position.set(0.02, 2.41, -0.02);
    this.scene.add(this.selector, this.chevron, this.chevronBase);
  }

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      const code = e.code;
      const moveKeys = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
      if (moveKeys.includes(code) || code === 'Space' || code === 'Tab') e.preventDefault();
      if (e.repeat) return;
      this.keys.add(code);
      if (code === 'Space') {
        if (this.state === 'play' && !this.paused) this.startCharge();
      } else if (code === 'KeyF') {
        if (this.state === 'play' && !this.paused) this.pressPass();
      } else if (code === 'KeyQ') {
        if (this.state === 'play' && !this.paused) this.pressSwitch();
      } else if (code === 'ShiftLeft' || code === 'ShiftRight') {
        this.touch.sprint = this.touch.sprint || false;
      } else if (code === 'KeyV') {
        this.hooks.onHotkey && this.hooks.onHotkey('camera');
      } else if (code === 'KeyM') {
        this.hooks.onHotkey && this.hooks.onHotkey('mute');
      } else if (code === 'Escape' || code === 'KeyP') {
        this.hooks.onHotkey && this.hooks.onHotkey('pause');
      }
      if (code === 'Space') {
        // Space also starts the match from menu / restarts on full time
        if (this.state === 'menu' || this.state === 'fulltime' || this.state === 'halftime') {
          this.hooks.onHotkey && this.hooks.onHotkey('primary');
        }
      } else if (code === 'Enter' && (this.state === 'menu' || this.state === 'fulltime' || this.state === 'halftime')) {
        this.hooks.onHotkey && this.hooks.onHotkey('primary');
      }
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      if (e.code === 'Space' && this.charging) this.releaseCharge();
    });
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.cancelCharge();
      this.touch.jx = 0;
      this.touch.jz = 0;
      this.touch.sprint = false;
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.keys.clear();
        this.cancelCharge();
        this.hooks.onHotkey && this.hooks.onHotkey('hidden');
      }
    });
  }

  /* ---------------------------------------------------------------- */
  /*  Match setup / state changes                                     */
  /* ---------------------------------------------------------------- */

  setupMenuScene() {
    this.cancelCharge();
    this.world.resetFx();
    this.trail.clear();
    const ball = this.ball;
    ball.owner = null;
    ball.gkHolding = null;
    ball.passTo = null;
    ball.vel.set(0, 0, 0);
    ball.pos.set(0, FIELD.ballR, 0);
    ball.kickLock = 0;
    ball.inNet = 0;
    ball.isShot = false;
    ball.lastTouch = null;
    ball.lastTeam = null;
    for (const gk of this.gks) gk.holding = false;
    for (const p of [...this.homeOut, ...this.awayOut]) {
      const f = FORMATION[p.index];
      const z = f.z * p.team.dir;
      p.reset(f.x, z, p.team.dir > 0 ? 0 : Math.PI);
      p.celebrateTimer = 0;
    }
    // Put the poster boy on the ball
    this.homeOut[2].reset(0.15, -1.35, 0.05);
    this.homeOut[3].reset(6.2, -13, 0.15);
    this.homeGK.reset(0, -50.7, 0);
    this.awayGK.reset(0, 50.7, Math.PI);
    this.setActive(this.homeOut[2]);
    this.state = 'menu';
  }

  startMatch() {
    this.audio.unlock();
    this.paused = false;
    this.keys.clear();
    this.score = { home: 0, away: 0 };
    this.stats = {
      shots: { home: 0, away: 0 },
      onTarget: { home: 0, away: 0 },
      saves: { home: 0, away: 0 },
      passes: { home: 0, away: 0 },
      possession: { home: 0, away: 0, none: 0 },
    };
    this.half = 1;
    this.halfElapsed = 0;
    this.extraTime = 0;
    this.stamina = 100;
    this.sprintLocked = false;
    this.goalInfo = null;
    this.halfTimePending = false;
    this.mode = 'chase';
    this.world.resetFx();
    this.trail.clear();
    this.world.screens.draw({ state: 'menu' });
    this.setupKickoff('home');
    this.hooks.onState && this.hooks.onState(this.state);
  }

  resetBallState() {
    const b = this.ball;
    b.owner = null;
    b.gkHolding = null;
    b.passTo = null;
    b.lastTouch = null;
    b.lastTeam = null;
    b.kickLock = 0;
    b.kickAge = 9;
    b.isShot = false;
    b.shotTeam = null;
    b.onTarget = false;
    b.inNet = 0;
    b.vel.set(0, 0, 0);
    b.pos.set(0, FIELD.ballR, 0);
    for (const p of [...this.home, ...this.away]) {
      p.charging = false;
      p.holding = false;
      p.celebrateTimer = 0;
      p.ai.shootCharge = -1;
    }
  }

  setupKickoff(kickingTeam) {
    this.cancelCharge();
    this.world.aim.hide();
    this.world.resetFx();
    this.resetBallState();
    const homeKicks = kickingTeam === 'home';
    // Home lineup (all in own half)
    this.homeGK.reset(0, -50.7, 0);
    this.homeOut[0].reset(-13, -24, 0);
    this.homeOut[1].reset(13, -24, 0);
    if (homeKicks) {
      this.homeOut[2].reset(0, -1.45, 0);
      this.homeOut[3].reset(-5.5, -8.2, 0);
    } else {
      this.homeOut[2].reset(0, -7.4, 0);
      this.homeOut[3].reset(-5.5, -12.5, 0);
    }
    // Away lineup (mirrored, all in own half)
    this.awayGK.reset(0, 50.7, Math.PI);
    this.awayOut[0].reset(-13, 24, Math.PI);
    this.awayOut[1].reset(13, 24, Math.PI);
    if (homeKicks) {
      this.awayOut[2].reset(0, 9.8, Math.PI);
      this.awayOut[3].reset(5.5, 13.5, Math.PI);
    } else {
      this.awayOut[2].reset(0, 1.45, Math.PI);
      this.awayOut[3].reset(5.5, 8.2, Math.PI);
    }
    this.kickoffTeam = kickingTeam;
    if (homeKicks) {
      this.ball.owner = this.homeOut[2];
      this.active = this.homeOut[2];
    } else {
      this.ball.owner = this.awayOut[2];
      this.active = this.homeOut[2];
    }
    for (const p of [...this.homeOut, ...this.awayOut]) {
      p.isActive = false;
      p.claimCooldown = 0.2;
      p.tackleCooldown = 0.4;
    }
    this.active.isActive = true;
    this.state = 'kickoff';
    this.stateTimer = MATCH.kickoffFreeze;
    this.world.screens.draw({
      home: this.score.home,
      away: this.score.away,
      clock: this.clockText(),
      half: this.halfLabel(),
      state: 'game',
    });
  }

  beginPlay() {
    this.state = 'play';
    this.extraTime = 0;
    this.audio.whistle(false);
    this.hooks.onState && this.hooks.onState(this.state);
  }

  startSecondHalf() {
    if (this.state !== 'halftime') return;
    this.half = 2;
    this.halfElapsed = 0;
    this.extraTime = 0;
    this.halfTimePending = false;
    this.setupKickoff('away');
    this.hooks.onState && this.hooks.onState(this.state);
  }

  handlePeriodEnd() {
    this.whistlePending = false;
    this.cancelCharge();
    this.world.aim.hide();
    if (this.half === 1) {
      this.state = 'halftime';
      this.stateTimer = MATCH.halftimeBreak;
      this.halfElapsed = MATCH.halfDuration;
      this.audio.whistle(true);
      this.hooks.onHalftime && this.hooks.onHalftime(this.getSummary());
      this.hooks.onState && this.hooks.onState(this.state);
    } else {
      this.state = 'fulltime';
      this.halfElapsed = MATCH.halfDuration;
      this.extraTime = 0;
      this.audio.fullTime();
      // small delay on the overlay so the final whistle lands first
      this.stateTimer = 0.55;
      this.fullTimeShown = false;
      this.hooks.onState && this.hooks.onState(this.state);
    }
  }

  quitToMenu() {
    this.cancelCharge();
    this.paused = false;
    this.setupMenuScene();
    this.hooks.onState && this.hooks.onState(this.state);
  }

  setActive(p) {
    if (!p || p.isGK) return;
    if (this.active && this.active !== p) {
      this.active.isActive = false;
      this.active.charging = false;
      this.active.celebrateTimer = 0;
    }
    this.active = p;
    p.isActive = true;
  }

  clockSeconds() {
    const frac = clamp(this.halfElapsed / MATCH.halfDuration, 0, 1);
    return this.half === 1 ? frac * 45 * 60 : 45 * 60 + frac * 45 * 60;
  }
  clockText() {
    return formatClock(Math.floor(this.clockSeconds()));
  }
  halfLabel() {
    return this.half === 1 ? '1ST HALF' : '2ND HALF';
  }

  getSummary() {
    const posTotal = Math.max(1, this.stats.possession.home + this.stats.possession.away);
    return {
      score: { ...this.score },
      half: this.half,
      stats: {
        shots: { ...this.stats.shots },
        onTarget: { ...this.stats.onTarget },
        saves: { ...this.stats.saves },
        passes: { ...this.stats.passes },
        possession: {
          home: Math.round((this.stats.possession.home / posTotal) * 100),
          away: Math.round((this.stats.possession.away / posTotal) * 100),
        },
      },
    };
  }

  /* ---------------------------------------------------------------- */
  /*  Input, shooting, passing                                        */
  /* ---------------------------------------------------------------- */

  pause() {
    if (this.state !== 'play' && this.state !== 'kickoff' && this.state !== 'goal') return false;
    this.paused = true;
    this.cancelCharge();
    this.keys.clear();
    return true;
  }
  resume() {
    this.paused = false;
  }

  setJoystick(x, z) {
    this.touch.jx = clamp(x, -1, 1);
    this.touch.jz = clamp(z, -1, 1);
  }
  setTouchSprint(on) {
    this.touch.sprint = !!on;
  }
  pressShoot() {
    this.audio.unlock();
    if (this.state === 'play' && !this.paused) this.startCharge();
  }
  releaseShoot() {
    if (this.charging) this.releaseCharge();
  }
  pressPass() {
    this.audio.unlock();
    if (this.state !== 'play' || this.paused) return;
    const b = this.ball;
    if (b.owner === this.active) {
      this.cancelCharge();
      const target = this.choosePassTarget(this.active, false);
      if (target) this.performPass(this.active, target, false);
    } else {
      this.tryUserTackle();
    }
  }
  pressSwitch() {
    if (this.state !== 'play' || this.paused) return;
    this.cyclePlayer();
  }

  cyclePlayer() {
    if (this.state !== 'play' || this.ball.owner === this.active) return;
    const list = [...this.homeOut].sort((a, b) => this.distToBall(a) - this.distToBall(b));
    const idx = list.indexOf(this.active);
    const next = list[(idx + 1) % list.length];
    if (next && next !== this.active) {
      this.cancelCharge();
      this.setActive(next);
      this.audio.ui();
    }
  }

  getMoveInput() {
    const k = this.keys;
    let x = 0;
    let z = 0;
    // The camera sits on the -Z side looking up-field (+Z), so screen-right is world -X.
    if (k.has('KeyD') || k.has('ArrowRight')) x -= 1;
    if (k.has('KeyA') || k.has('ArrowLeft')) x += 1;
    if (k.has('KeyW') || k.has('ArrowUp')) z += 1;
    if (k.has('KeyS') || k.has('ArrowDown')) z -= 1;
    x -= this.touch.jx;
    z += this.touch.jz;
    let mag = Math.hypot(x, z);
    if (mag > 1) {
      x /= mag;
      z /= mag;
      mag = 1;
    }
    return { x, z, mag };
  }

  getSprintHeld() {
    return this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.touch.sprint;
  }

  chargePower() {
    return clamp(0.28 + (this.chargeT / this.chargeMax) * 0.72, 0.28, 1);
  }

  startCharge() {
    if (this.state !== 'play' || this.paused || this.charging) return;
    const p = this.active;
    const b = this.ball;
    const near = this.distPlayerBall(p) < 2.7;
    if (b.owner !== p && !(b.owner === null && !b.gkHolding && near)) return;
    if (b.pos.y > 1.25) return;
    this.charging = true;
    this.chargeT = 0;
    p.charging = true;
  }

  cancelCharge() {
    this.charging = false;
    this.chargeT = 0;
    if (this.active) this.active.charging = false;
    this.aimInfo = null;
    if (this.world) this.world.aim.hide();
  }

  releaseCharge() {
    if (!this.charging) return;
    const power = this.chargePower();
    const p = this.active;
    const b = this.ball;
    const canShoot = this.state === 'play' && !this.paused && (b.owner === p || (!b.owner && !b.gkHolding && this.distPlayerBall(p) < 2.7 && b.pos.y < 1.3));
    this.cancelCharge();
    if (canShoot) this.executeUserShot(power);
  }

  computeAim(power, input) {
    const p = this.active;
    const b = this.ball;
    const dir = p.team.dir;
    const goalZ = dir * FIELD.halfL;
    const keeper = this.gks.find((g) => g.teamId !== p.teamId);
    const bx = b.pos.x;
    const bz = b.pos.z;
    const dz = goalZ - bz;
    const dx = 0 - bx;
    const dist = Math.hypot(dx, dz);
    const onGoal = dist < 39.5 && Math.abs(bx) < 34 && bz * dir > -14;
    let side = 0;
    if (input && Math.abs(input.x) > 0.24) side = input.x < 0 ? -1 : 1;
    if (!side) {
      // aim at the corner farther from the keeper; if he is central, go far post
      const leftDist = Math.abs(keeper.pos.x + 2.55);
      const rightDist = Math.abs(keeper.pos.x - 2.55);
      if (Math.abs(keeper.pos.x) < 0.45) side = bx >= 0 ? -1 : 1;
      else side = rightDist >= leftDist ? 1 : -1;
    }
    const targetX = side * 2.72;
    let targetY = 0.62 + 0.34 * power;
    if (input && input.z < -0.3) targetY = 0.38 + 0.14 * power;
    const speed = Math.min(40, Math.max(17 + 20 * power, dist / 1.02, 20));
    return { onGoal, side, targetX, targetY, goalZ, goalSign: dir, speed, dist, dir };
  }

  executeUserShot(power) {
    const p = this.active;
    const b = this.ball;
    const input = this.getMoveInput();
    const aim = this.computeAim(power, input);
    let onTarget = false;
    if (aim.onGoal) {
      const goalPlane = aim.goalZ + aim.goalSign * 0.03;
      const dx = aim.targetX - b.pos.x;
      const dz = goalPlane - b.pos.z;
      const distH = Math.hypot(dx, dz) || 1;
      const t = distH / aim.speed;
      const vx = dx / t;
      const vz = dz / t;
      let vy = (aim.targetY - b.pos.y + 0.5 * PHYS.gravity * t * t) / t;
      vy = clamp(vy, 1.0, 9.6);
      b.vel.set(vx, vy, vz);
      onTarget = true;
    } else {
      let dx = 0;
      let dz = aim.goalSign;
      if (input.mag > 0.15) {
        dx = input.x / input.mag;
        dz = input.z / input.mag;
      }
      const speed = 14 + 12 * power;
      b.vel.set(dx * speed, 1.5 + 2.3 * power, dz * speed);
    }
    this.kickCommon(p, power, true, onTarget);
  }

  kickCommon(kicker, power, isShot, onTarget) {
    const b = this.ball;
    b.owner = null;
    b.gkHolding = null;
    b.passTo = null;
    b.lastTouch = kicker;
    b.lastTeam = kicker.teamId;
    b.kickLock = isShot ? 0.12 : 0.085;
    b.kickAge = 0;
    b.isShot = isShot;
    b.shotTeam = isShot ? kicker.teamId : null;
    b.onTarget = isShot && onTarget;
    b.inNet = 0;
    kicker.charging = false;
    kicker.ai.shootCharge = -1;
    kicker.claimCooldown = 0.42;
    kicker.kickCooldown = 0.25;
    kicker.triggerKick(isShot ? 0.42 : 0.31);
    if (isShot) {
      this.stats.shots[kicker.teamId]++;
      if (onTarget) this.stats.onTarget[kicker.teamId]++;
      this.audio.kick(power);
      this.shake = Math.max(this.shake, kicker.teamId === 'home' ? 0.06 + power * 0.08 : 0.035);
      // little camera punch
      this.camKick = kicker.teamId === 'home' ? 0.18 * power : 0;
    }
  }

  dist2D(ax, az, bx, bz) {
    return Math.hypot(ax - bx, az - bz);
  }
  distPlayerBall(p) {
    return this.dist2D(p.pos.x, p.pos.z, this.ball.pos.x, this.ball.pos.z);
  }
  distToBall(p) {
    return this.distPlayerBall(p);
  }
  distPlayers(a, b) {
    return this.dist2D(a.pos.x, a.pos.z, b.pos.x, b.pos.z);
  }

  choosePassTarget(p, forAI) {
    const mates = (p.teamId === 'home' ? this.homeOut : this.awayOut).filter((c) => c !== p);
    const opponents = p.teamId === 'home' ? this.awayOut : this.homeOut;
    let best = null;
    let bestScore = -1e9;
    for (const c of mates) {
      const d = this.distPlayers(p, c);
      if (d < 3.2 || d > (forAI ? 34 : 44)) continue;
      const lead = clamp(d / 22, 0.2, 1.0) * 0.62;
      let tx = c.pos.x + c.vel.x * lead;
      let tz = c.pos.z + c.vel.z * lead;
      tx = clamp(tx, -33, 33);
      tz = clamp(tz, -50, 50);
      const fwd = (tz - p.pos.z) * p.team.dir;
      let space = 9;
      for (const o of opponents) {
        const od = this.dist2D(tx, tz, o.pos.x, o.pos.z);
        if (od < space) space = od;
      }
      // also discount if an opponent is right on the passing lane
      let lane = 9;
      for (const o of opponents) {
        const t = clamp(((o.pos.x - p.pos.x) * (tx - p.pos.x) + (o.pos.z - p.pos.z) * (tz - p.pos.z)) / (d * d || 1), 0, 1);
        if (t > 0.08 && t < 0.92) {
          const px = p.pos.x + (tx - p.pos.x) * t;
          const pz = p.pos.z + (tz - p.pos.z) * t;
          const ld = this.dist2D(px, pz, o.pos.x, o.pos.z);
          if (ld < lane) lane = ld;
        }
      }
      let score = fwd * 0.62 - Math.abs(d - 15) * 0.24 + Math.min(space, 7) * 0.85 + Math.min(lane, 5) * 0.55;
      if (c.role === 'ST') score += 1.2;
      if (Math.random) score += (Math.random() - 0.5) * 0.5;
      if (forAI) score -= c.claimCooldown > 0 ? 3 : 0;
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }
    return best;
  }

  performPass(kicker, receiver, isAI, fromGK = false) {
    const b = this.ball;
    const lead = clamp(this.distPlayers(kicker, receiver) / 22, 0.2, 1.0) * (isAI ? 0.72 : 0.56);
    let tx = receiver.pos.x + receiver.vel.x * lead;
    let tz = receiver.pos.z + receiver.vel.z * lead;
    tx = clamp(tx, -33.5, 33.5);
    tz = clamp(tz, -50.5, 50.5);
    const sx = b.pos.x;
    const sz = b.pos.z;
    const dx = tx - sx;
    const dz = tz - sz;
    let dist = Math.hypot(dx, dz);
    if (dist < 1.2) {
      dist = 1.2;
    }
    const speed = clamp(dist * 1.02 + 5.6, 12, 25.5);
    b.vel.set((dx / (dist || 1)) * speed, 0.42, (dz / (dist || 1)) * speed);
    b.owner = null;
    b.gkHolding = null;
    b.passTo = receiver;
    b.lastTouch = kicker;
    b.lastTeam = kicker.teamId;
    b.kickLock = 0.1;
    b.kickAge = 0;
    b.isShot = false;
    b.shotTeam = null;
    b.onTarget = false;
    b.inNet = 0;
    kicker.charging = false;
    kicker.ai.shootCharge = -1;
    kicker.claimCooldown = 0.4;
    kicker.triggerKick(0.31);
    receiver.claimCooldown = 0;
    this.stats.passes[kicker.teamId]++;
    if (!fromGK) this.audio.pass();
    const wasActive = kicker === this.active;
    if (!fromGK && kicker.teamId === 'home' && !kicker.isGK) {
      if (wasActive) this.setActive(receiver);
    } else if (kicker.teamId === 'home' && fromGK) {
      // handled by the keeper distribution code after choosing the receiver
    }
  }

  /* ---------------------------------------------------------------- */
  /*  Player movement + AI                                            */
  /* ---------------------------------------------------------------- */

  clampPlayer(p) {
    p.pos.x = clamp(p.pos.x, -FIELD.playerX, FIELD.playerX);
    p.pos.z = clamp(p.pos.z, -51.9, 51.9);
  }

  teamHasPossession(teamId) {
    const b = this.ball;
    if (b.gkHolding) return b.gkHolding.teamId === teamId;
    return !!(b.owner && b.owner.teamId === teamId);
  }

  nearestHomeOutfield(pos, exclude = null) {
    let best = null;
    let bd = 1e9;
    for (const p of this.homeOut) {
      if (p === exclude) continue;
      const d = this.dist2D(pos.x, pos.z, p.pos.x, p.pos.z);
      if (d < bd) {
        bd = d;
        best = p;
      }
    }
    return best;
  }

  assignPressers() {
    const b = this.ball;
    this.pressers.home = null;
    this.pressers.away = null;
    this.pressers.homeSupport = null;
    if (b.gkHolding) return;
    for (const teamId of ['home', 'away']) {
      if (this.teamHasPossession(teamId)) continue;
      const list = teamId === 'home' ? this.homeOut : this.awayOut;
      let best = null;
      let bd = 1e9;
      for (const p of list) {
        if (p === this.active) continue;
        const d = this.distToBall(p);
        if (d < bd) {
          bd = d;
          best = p;
        }
      }
      this.pressers[teamId] = best;
    }
    // When the user-controlled player is not near the ball (e.g. caught up-field
    // or still learning the controls) a second AI defender helps close down, so
    // one beaten presser doesn't leave the whole back line exposed.
    if (this.teamHasPossession('away')) {
      const activeDist = this.active ? this.distToBall(this.active) : 99;
      if (activeDist > 4.2) {
        let second = null;
        let sd = 1e9;
        for (const p of this.homeOut) {
          if (p === this.active || p === this.pressers.home) continue;
          const d = this.distToBall(p);
          if (d < sd) {
            sd = d;
            second = p;
          }
        }
        if (second && sd < 17) this.pressers.homeSupport = second;
      }
    }
  }

  updateMatchPlayers(dt, time) {
    this.assignPressers();
    const input = this.getMoveInput();
    this.updateManualPlayer(this.active, input, dt);
    for (const p of this.homeOut) if (p !== this.active) this.updateOffBallAI(p, dt);
    for (const p of this.awayOut) {
      if (this.ball.owner === p && !this.ball.gkHolding) this.updateAIOwner(p, dt);
      else this.updateOffBallAI(p, dt);
    }
    for (const gk of this.gks) this.updateKeeper(gk, dt);
    this.resolvePlayerCollisions();
    for (const p of [...this.home, ...this.away]) {
      this.clampPlayer(p);
      if (p.isGK) {
        const sign = p.teamId === 'home' ? -1 : 1;
        if (sign > 0) p.pos.z = Math.min(p.pos.z, 51.95);
        else p.pos.z = Math.max(p.pos.z, -51.95);
      }
    }
  }

  updateManualPlayer(p, input, dt) {
    const b = this.ball;
    const moving = input.mag > 0.06;
    let sprint = false;
    if (this.charging) {
      p.charging = true;
      if (b.owner !== p && (b.owner !== null || this.distPlayerBall(p) > 2.9)) this.cancelCharge();
    }
    if (moving && this.getSprintHeld() && !this.sprintLocked && !this.charging) sprint = true;
    if (sprint && this.stamina > 0) {
      this.stamina = Math.max(0, this.stamina - 24 * dt);
      if (this.stamina <= 0) this.sprintLocked = true;
    } else {
      sprint = false;
      this.stamina = Math.min(100, this.stamina + (moving ? 15 : 20) * dt);
      if (this.sprintLocked && this.stamina > 18) this.sprintLocked = false;
    }
    this.sprintActive = sprint;
    p.sprinting = sprint;

    const hasBall = b.owner === p;
    let speed = (hasBall ? 6.35 : 6.8) + (sprint ? (hasBall ? 1.95 : 2.2) : 0);
    if (this.charging) speed *= 0.42;
    let tvx = 0;
    let tvz = 0;
    if (moving) {
      tvx = input.x * speed;
      tvz = input.z * speed;
    }
    const k = moving ? 13.5 : 17;
    p.vel.x = damp(p.vel.x, tvx, k, dt);
    p.vel.z = damp(p.vel.z, tvz, k, dt);

    const goalZ = p.team.dir * FIELD.halfL;
    if (this.charging) {
      p.desiredFacing = Math.atan2(0 - p.pos.x, goalZ - p.pos.z);
    } else if (moving) {
      p.desiredFacing = Math.atan2(input.x, input.z);
    } else if (b.owner && b.owner.teamId !== p.teamId && this.distPlayerBall(p) < 6) {
      p.desiredFacing = Math.atan2(b.pos.x - p.pos.x, b.pos.z - p.pos.z);
    }
    p.pos.x += p.vel.x * dt;
    p.pos.z += p.vel.z * dt;
  }

  formationTarget(p, ownHas) {
    const dir = p.team.dir;
    const fzBall = this.ball.pos.z * dir;
    const base = FORMATION[p.index];
    let bx = base.x;
    let bz = base.z;
    if (p.role === 'LB' || p.role === 'RB') {
      const side = p.role === 'LB' ? -1 : 1;
      bx = side * (ownHas ? 15.0 : 12.2) + this.ball.pos.x * 0.14;
      bz = -23 + clamp(fzBall * 0.32, -8, 12) + (ownHas ? 6.5 : -2.5);
      // overlap a little on the ball side when we attack
      if (ownHas && Math.sign(this.ball.pos.x) === side) bz += 3.0;
    } else if (p.role === 'CM') {
      bx = clamp(this.ball.pos.x * 0.34 + base.x * 0.25, -22, 22);
      bz = clamp(-4 + fzBall * 0.48 + (ownHas ? 8 : -4), -33, 28);
    } else if (p.role === 'ST') {
      const weakSideRun = this.ball.pos.x > 0 ? -3.5 : 3.5;
      bx = clamp(base.x + this.ball.pos.x * 0.22 + (ownHas ? weakSideRun : 0), -24, 24);
      bz = clamp(15 + fzBall * 0.3 + (ownHas ? 5.5 : -1.5), 5, 40);
    }
    return { x: clamp(bx, -31.5, 31.5), z: clamp(bz * dir, -49, 49) };
  }

  updateOffBallAI(p, dt) {
    const b = this.ball;
    const teamId = p.teamId;
    const ownHas = this.teamHasPossession(teamId);
    const receiver = !ownHas && b.passTo === p && !b.owner && !b.gkHolding;
    let target = null;
    let speed = 5.9;
    let urgent = false;

    if (receiver) {
      target = {
        x: clamp(b.pos.x + b.vel.x * 0.24, -34, 34),
        z: clamp(b.pos.z + b.vel.z * 0.24, -51, 51),
      };
      speed = 7.3;
      urgent = true;
    } else if (!ownHas && (this.pressers[teamId] === p || (teamId === 'home' && this.pressers.homeSupport === p))) {
      const support = this.pressers[teamId] !== p;
      let tx = b.pos.x + b.vel.x * 0.16;
      let tz = b.pos.z + b.vel.z * 0.16;
      if (b.owner) {
        // cut off the ball carrier's forward path slightly
        tx = b.owner.pos.x + b.owner.vel.x * 0.2 + (b.pos.x - b.owner.pos.x) * 0.25;
        tz = b.owner.pos.z + b.owner.vel.z * 0.2 + (b.pos.z - b.owner.pos.z) * 0.25;
      }
      target = { x: clamp(tx, -34, 34), z: clamp(tz, -51.3, 51.3) };
      speed = support ? 6.5 : 7.0;
      urgent = true;
    } else {
      target = this.formationTarget(p, ownHas);
      // drift slightly toward the ball's lateral zone when close by
      speed = ownHas ? 5.8 : 6.1;
    }

    const dx = target.x - p.pos.x;
    const dz = target.z - p.pos.z;
    const d = Math.hypot(dx, dz);
    let tvx = 0;
    let tvz = 0;
    if (d > 0.4) {
      const sp = Math.min(speed, d * 6.5);
      tvx = (dx / d) * sp;
      tvz = (dz / d) * sp;
    } else {
      // gentle facing toward ball when idle
      const fx = b.pos.x - p.pos.x;
      const fz = b.pos.z - p.pos.z;
      if (Math.hypot(fx, fz) > 0.5) p.desiredFacing = Math.atan2(fx, fz);
    }
    const k = urgent ? 11.5 : 8.2;
    p.vel.x = damp(p.vel.x, tvx, k, dt);
    p.vel.z = damp(p.vel.z, tvz, k, dt);
    if (d > 0.6) p.desiredFacing = Math.atan2(p.vel.x, p.vel.z);
    p.pos.x += p.vel.x * dt;
    p.pos.z += p.vel.z * dt;
  }

  updateAIOwner(p, dt) {
    const b = this.ball;
    const dir = p.team.dir;
    const goalZ = dir * FIELD.halfL;
    p.ai.passCooldown = Math.max(0, p.ai.passCooldown - dt);

    if (p.ai.shootCharge >= 0) {
      p.charging = true;
      p.ai.shootCharge -= dt;
      const ang = Math.atan2(0 - p.pos.x, goalZ - p.pos.z);
      p.desiredFacing = ang;
      p.vel.x = damp(p.vel.x, Math.sin(ang) * 1.1, 9, dt);
      p.vel.z = damp(p.vel.z, Math.cos(ang) * 1.1, 9, dt);
      p.pos.x += p.vel.x * dt;
      p.pos.z += p.vel.z * dt;
      if (p.ai.shootCharge <= 0) {
        this.executeAIShot(p);
        p.ai.decideTimer = 1.0;
      }
      return;
    }
    p.charging = false;

    const opponents = p.teamId === 'away' ? this.homeOut : this.awayOut;
    let nearOpp = null;
    let nearDist = 99;
    for (const o of opponents) {
      const d = this.distPlayers(p, o);
      if (d < nearDist) {
        nearDist = d;
        nearOpp = o;
      }
    }
    const distGoal = Math.hypot(p.pos.x, goalZ - p.pos.z);

    p.ai.decideTimer -= dt;
    if (p.ai.decideTimer <= 0) {
      p.ai.decideTimer = 0.24 + Math.random() * 0.14;
      let shootProb = 0;
      if (distGoal < 25 && Math.abs(p.pos.x) < 22) {
        if (distGoal < 12) shootProb = 0.5;
        else if (distGoal < 17) shootProb = 0.35;
        else if (distGoal < 22) shootProb = 0.19;
        else shootProb = 0.09;
        if (nearDist < 2.3) shootProb += 0.13;
        if (Math.abs(p.pos.x) > 15) shootProb *= 0.42;
        shootProb *= 0.82;
      }
      if (Math.random() < shootProb) {
        p.ai.shootCharge = 0.36 + Math.random() * 0.24;
        p.charging = true;
        return;
      }
      if (nearDist < 3.3 && distGoal > 11 && p.ai.passCooldown <= 0) {
        if (Math.random() < 0.62) {
          const mate = this.choosePassTarget(p, true);
          if (mate) {
            this.cancelCharge();
            this.performPass(p, mate, true);
            p.ai.passCooldown = 1.3;
            return;
          }
        }
        p.ai.passCooldown = 0.4;
      }
    }

    // Dribble toward goal, veering around the nearest defender
    const gx = clamp(p.pos.x * 0.35, -6, 6);
    let dx = gx - p.pos.x;
    let dz = goalZ + dir * 2.0 - p.pos.z;
    let dl = Math.hypot(dx, dz) || 1;
    dx /= dl;
    dz /= dl;
    // stay away from touchlines
    const xLimit = FIELD.halfW - 3.8;
    if (p.pos.x > xLimit) dx -= (p.pos.x - xLimit) * 0.45;
    if (p.pos.x < -xLimit) dx -= (p.pos.x + xLimit) * 0.45;
    if (nearOpp && nearDist < 5.2) {
      const strength = (5.2 - nearDist) / 5.2;
      // perpendicular in the attacking frame; pick the side with more space
      const perpX = dir; // positive x steer for either direction, chosen below
      void perpX;
      const pref = p.pos.x >= nearOpp.pos.x ? 1 : -1;
      dx += pref * strength * 1.2 * Math.max(0.3, Math.abs(dz));
    }
    dl = Math.hypot(dx, dz) || 1;
    dx /= dl;
    dz /= dl;
    const speed = 6.15 + (nearDist > 5.5 ? 0.45 : 0) - (nearDist < 1.7 ? 0.45 : 0);
    p.vel.x = damp(p.vel.x, dx * speed, 8.5, dt);
    p.vel.z = damp(p.vel.z, dz * speed, 8.5, dt);
    p.desiredFacing = Math.atan2(p.vel.x, p.vel.z);
    p.pos.x += p.vel.x * dt;
    p.pos.z += p.vel.z * dt;
  }

  startAIShoot(p) {
    p.ai.shootCharge = 0.36 + Math.random() * 0.22;
    p.charging = true;
  }

  executeAIShot(p) {
    p.ai.shootCharge = -1;
    p.charging = false;
    if (this.ball.owner !== p) return;
    const b = this.ball;
    const dir = p.team.dir;
    const goalZ = dir * FIELD.halfL;
    const keeper = p.teamId === 'home' ? this.awayGK : this.homeGK;
    // Shoot toward the corner away from the keeper most of the time
    const awaySide = keeper.pos.x >= 0 ? -1 : 1;
    const side = Math.random() < 0.82 ? awaySide : -awaySide;
    let tx = side * (2.15 + Math.random() * 1.05) + (Math.random() - 0.5) * 0.4;
    tx = clamp(tx, -3.25, 3.25);
    const power = 0.74 + Math.random() * 0.26;
    const ty = clamp(0.45 + power * 0.33 + (Math.random() - 0.45) * 0.5, 0.32, 1.8);
    const totalDist = Math.hypot(tx - b.pos.x, goalZ - b.pos.z);
    const dx = tx - b.pos.x;
    const dz = goalZ + dir * 0.04 - b.pos.z;
    const distH = Math.hypot(dx, dz) || 1;
    let speed = 22 + power * 11 + (totalDist > 22 ? 2.0 : 0) + Math.random() * 1.6;
    speed = Math.min(39.5, Math.max(speed, distH / 1.02));
    const t = distH / speed;
    const vy = clamp((ty - b.pos.y + 0.5 * PHYS.gravity * t * t) / t, 1.0, 9.6);
    b.vel.set(dx / t, vy, dz / t);
    this.kickCommon(p, power * 0.85, true, true);
  }

  updateKeeper(gk, dt) {
    const b = this.ball;
    const goalSign = gk.teamId === 'home' ? -1 : 1; // goal this keeper defends
    const line = goalSign * FIELD.halfL;
    const fieldDir = -goalSign;
    const fwdYaw = fieldDir > 0 ? 0 : Math.PI;
    gk.ai.passCooldown = Math.max(0, gk.ai.passCooldown - dt);

    // Holding the ball (catch or goal kick)
    if (b.gkHolding && b.gkHolding.keeper === gk) {
      gk.holding = true;
      gk.charging = false;
      gk.ai.shootCharge = -1;
      const h = b.gkHolding;
      h.timer -= dt;
      const tx = 0;
      const tz = line - goalSign * 1.25;
      const ddx = tx - gk.pos.x;
      const ddz = tz - gk.pos.z;
      gk.vel.x = damp(gk.vel.x, clamp(ddx * 3, -3.2, 3.2), 10, dt);
      gk.vel.z = damp(gk.vel.z, clamp(ddz * 3, -3.2, 3.2), 10, dt);
      gk.pos.x += gk.vel.x * dt;
      gk.pos.z += gk.vel.z * dt;
      gk.desiredFacing = fwdYaw;
      const fx = Math.sin(gk.facing);
      const fz = Math.cos(gk.facing);
      b.pos.set(gk.pos.x + fx * 0.34, 1.22, gk.pos.z + fz * 0.34);
      b.vel.set(0, 0, 0);
      b.owner = null;
      if (h.timer <= 0) this.distributeGK(gk);
      return;
    }
    gk.holding = false;

    const baseZ = line - goalSign * 1.15;
    const ballDistGoal = Math.hypot(b.pos.x, b.pos.z - line);
    // Stay close to the middle of the goal so the keeper can reach both
    // corners; cheating too far toward a wide ball leaves the far post open.
    let targetX = clamp(b.pos.x * 0.1, -0.45, 0.45);
    let targetZ = baseZ;
    let speed = 3.6;
    let urgent = false;

    // Shot threat
    let threat = false;
    let tLine = 9;
    let predX = gk.pos.x;
    let predY = 0;
    if (!b.owner && !b.gkHolding && b.vel.z * goalSign > 5.5) {
      const denom = b.vel.z || 1;
      tLine = (line - b.pos.z) / denom;
      if (tLine > 0.02 && tLine < 1.3) {
        threat = true;
        predX = b.pos.x + b.vel.x * tLine;
        predY = b.pos.y + b.vel.y * tLine - 0.5 * PHYS.gravity * tLine * tLine;
      }
    }
    if (threat) {
      // Human keepers need a beat to read the strike and can only cover so
      // much ground, so well-placed shots into the corners still beat them.
      const reaction = b.isShot ? 0.16 : 0.11;
      const reacting = b.kickAge > reaction;
      if (reacting) {
        targetX = clamp(predX, -3.85, 3.85);
        targetZ = baseZ;
        speed = 4.3;
        urgent = true;
        if (Math.abs(predX - gk.pos.x) > 0.42 && tLine < 0.95 && gk.diveTimer <= 0 && gk.ai.passCooldown <= 0 && predY < 2.35) {
          gk.triggerDive(Math.sign(predX - gk.pos.x));
          gk.ai.passCooldown = 0.55;
        }
      } else {
        // reading the ball but not yet reacting: hold position, don't anticipate
        targetX = gk.pos.x;
        targetZ = baseZ;
        speed = 3.5;
      }
    } else if (!b.gkHolding && (!b.owner || b.owner.teamId !== gk.teamId) && ballDistGoal < 13.5) {
      // sweep off the line when the ball is loose or an opponent is dribbling close
      const adv = clamp(13.5 - ballDistGoal, 0, 8.5) * 0.55;
      targetZ = line - goalSign * (1.15 + adv * 0.65);
      targetX = clamp(b.pos.x * 0.82, -3.25, 3.25);
      speed = 4.3;
    }
    if (goalSign > 0) targetZ = Math.min(targetZ, 51.92);
    else targetZ = Math.max(targetZ, -51.92);
    targetZ = clamp(targetZ, -51.92, 51.92);

    const dx = targetX - gk.pos.x;
    const dz = targetZ - gk.pos.z;
    const kk = urgent ? 8.5 : 9;
    gk.vel.x = damp(gk.vel.x, clamp(dx * 9, -speed, speed), kk, dt);
    gk.vel.z = damp(gk.vel.z, clamp(dz * 6, -speed, speed), 9, dt);
    gk.pos.x += gk.vel.x * dt;
    gk.pos.z += gk.vel.z * dt;

    if (urgent || gk.diveTimer > 0) {
      gk.desiredFacing = fwdYaw;
    } else {
      const lateral = b.pos.x - gk.pos.x;
      const forwardDist = (b.pos.z - gk.pos.z) * fieldDir;
      const yawOff = clamp(Math.atan2(lateral, Math.max(2.5, forwardDist)), -0.8, 0.8);
      gk.desiredFacing = fwdYaw + (fieldDir > 0 ? 1 : -1) * yawOff;
    }
  }

  chooseGKTarget(gk) {
    const candidates = gk.teamId === 'home' ? this.homeOut : this.awayOut;
    const opponents = gk.teamId === 'home' ? this.awayOut : this.homeOut;
    const dir = gk.team.dir;
    let best = null;
    let bestScore = -1e9;
    for (const c of candidates) {
      const d = this.dist2D(gk.pos.x, gk.pos.z, c.pos.x, c.pos.z);
      if (d < 7) continue;
      let space = 9;
      for (const o of opponents) space = Math.min(space, this.distPlayers(o, c));
      const forward = c.pos.z * dir;
      const lead = clamp(d / 22, 0.2, 1.0) * 0.7;
      const tx = clamp(c.pos.x + c.vel.x * lead, -32, 32);
      const tz = clamp(c.pos.z + c.vel.z * lead, -49, 49);
      let lane = 8;
      for (const o of opponents) {
        const tt = clamp(((o.pos.x - gk.pos.x) * (tx - gk.pos.x) + (o.pos.z - gk.pos.z) * (tz - gk.pos.z)) / (d * d || 1), 0, 1);
        if (tt > 0.1 && tt < 0.9) {
          const ld = this.dist2D(gk.pos.x + (tx - gk.pos.x) * tt, gk.pos.z + (tz - gk.pos.z) * tt, o.pos.x, o.pos.z);
          lane = Math.min(lane, ld);
        }
      }
      const score = forward * 0.55 - Math.abs(d - 24) * 0.22 + Math.min(space, 7) * 0.95 + Math.min(lane, 5) * 0.7 + Math.random() * 0.4;
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }
    return best || candidates[0];
  }

  distributeGK(gk) {
    const b = this.ball;
    if (!b.gkHolding || b.gkHolding.keeper !== gk) return;
    b.gkHolding = null;
    gk.holding = false;
    const receiver = this.chooseGKTarget(gk);
    const fx = Math.sin(gk.facing);
    const fz = Math.cos(gk.facing);
    b.pos.set(gk.pos.x + fx * 0.42, FIELD.ballR, gk.pos.z + fz * 0.42);
    b.vel.set(0, 0, 0);
    gk.claimCooldown = 0.9;
    if (receiver) {
      this.performPass(gk, receiver, true, true);
      gk.triggerKick(0.38);
      this.audio.kick(0.35);
      if (gk.teamId === 'home') this.setActive(receiver);
    } else {
      b.owner = null;
      b.kickLock = 0.25;
      b.vel.set(fx * 20, 4.5, fz * 20);
    }
  }

  resolvePlayerCollisions() {
    const all = [...this.homeOut, ...this.awayOut, ...this.gks];
    const minDist = 0.86;
    for (let i = 0; i < all.length; i++) {
      for (let j = i + 1; j < all.length; j++) {
        const a = all[i];
        const b = all[j];
        let dx = b.pos.x - a.pos.x;
        let dz = b.pos.z - a.pos.z;
        let d = Math.hypot(dx, dz);
        if (d >= minDist) continue;
        if (d < 0.0001) {
          dx = 0.01;
          dz = 0;
          d = 0.01;
        }
        const push = (minDist - d) * 0.5;
        const nx = dx / d;
        const nz = dz / d;
        // keepers hold their ground a little more
        const aw = a.isGK ? 0.25 : 1;
        const bw = b.isGK ? 0.25 : 1;
        a.pos.x -= nx * push * aw;
        a.pos.z -= nz * push * aw;
        b.pos.x += nx * push * bw;
        b.pos.z += nz * push * bw;
      }
    }
  }

  /* ---------------------------------------------------------------- */
  /*  Tackles + claims                                                */
  /* ---------------------------------------------------------------- */

  tryUserTackle() {
    const p = this.active;
    const b = this.ball;
    if (!b.owner || b.owner.teamId === p.teamId || b.gkHolding) return;
    if (p.tackleCooldown > 0) return;
    const d = this.distPlayerBall(p);
    if (d > 2.4) return;
    p.tackleCooldown = 0.55;
    if (d < 1.35) {
      if (Math.random() < 0.92) this.stealBall(p, b.owner);
      else this.audio.bounce(0.3);
    } else {
      const dx = b.pos.x - p.pos.x;
      const dz = b.pos.z - p.pos.z;
      const l = Math.hypot(dx, dz) || 1;
      p.vel.x += (dx / l) * 4.2;
      p.vel.z += (dz / l) * 4.2;
      p.tackleCooldown = 0.7;
      this.audio.bounce(0.25);
    }
  }

  attemptTackles() {
    const b = this.ball;
    if (b.gkHolding) return;
    const owner = b.owner;
    if (!owner || owner.isGK) return;
    if (owner.claimCooldown > 0) return;
    const oppTeam = owner.teamId === 'home' ? 'away' : 'home';
    const list = oppTeam === 'home' ? this.homeOut : this.awayOut;
    for (const t of list) {
      if (t.tackleCooldown > 0) continue;
      const d = this.distPlayerBall(t);
      const isUser = t === this.active;
      const range = isUser ? 1.18 : 1.0;
      if (d > range) continue;
      t.tackleCooldown = isUser ? 0.58 : 0.95;
      const chance = isUser ? 0.88 : 0.36;
      if (Math.random() < chance) {
        this.stealBall(t, owner);
        return;
      }
    }
  }

  stealBall(tackler, oldOwner) {
    const b = this.ball;
    const wasActiveOwner = oldOwner === this.active;
    if (wasActiveOwner) this.cancelCharge();
    oldOwner.charging = false;
    oldOwner.ai.shootCharge = -1;
    oldOwner.claimCooldown = 0.68;
    oldOwner.kickTimer = 0;
    tackler.tackleCooldown = 0.95;
    tackler.claimCooldown = 0.38;
    tackler.ai.shootCharge = -1;
    tackler.charging = false;
    b.owner = tackler;
    b.gkHolding = null;
    b.passTo = null;
    b.kickAge = 0;
    b.kickLock = 0;
    b.isShot = false;
    b.lastTouch = tackler;
    b.lastTeam = tackler.teamId;
    const fx = Math.sin(tackler.facing);
    const fz = Math.cos(tackler.facing);
    b.vel.set(fx * 4.0 + tackler.vel.x * 0.35, 0, fz * 4.0 + tackler.vel.z * 0.35);
    this.audio.tackle();
    if (tackler.teamId === 'home') {
      this.setActive(tackler);
    } else {
      // user stays with the old owner if they are close enough to fight back
      if (!(oldOwner.teamId === 'home' && this.distPlayerBall(oldOwner) < 4.4)) {
        const near = this.nearestHomeOutfield(b.pos, null);
        if (near) this.setActive(near);
      }
      this.cancelCharge();
    }
  }

  claimBall(p) {
    const b = this.ball;
    if (p !== this.active) this.cancelCharge();
    b.owner = p;
    b.passTo = null;
    b.kickLock = 0;
    b.kickAge = 0;
    b.isShot = false;
    b.onTarget = false;
    b.lastTouch = p;
    b.lastTeam = p.teamId;
    b.vel.multiplyScalar(0.2);
    p.claimCooldown = 0.42;
    p.ai.shootCharge = -1;
    p.charging = false;
    p.kickTimer = 0;
    if (p.teamId === 'home') {
      this.setActive(p);
      this.audio.bounce(0.22);
    } else {
      if (!(this.active && this.distPlayerBall(this.active) < 4.8)) {
        const near = this.nearestHomeOutfield(b.pos, null);
        if (near) this.setActive(near);
      }
      this.cancelCharge();
      this.audio.bounce(0.2);
    }
  }

  attemptClaims() {
    const b = this.ball;
    if (b.owner || b.gkHolding || b.kickLock > 0) return;
    const speed = Math.hypot(b.vel.x, b.vel.z);
    if (b.pos.y > 1.55) return;
    const candidates = [...this.homeOut, ...this.awayOut];
    let best = null;
    let bestScore = 1e9;
    for (const p of candidates) {
      if (p.claimCooldown > 0) continue;
      const isRecv = b.passTo === p;
      const d = this.distPlayerBall(p);
      let rad = isRecv ? 1.45 : 0.94;
      if (p === this.active) rad += 0.1;
      if (d > rad) continue;
      if (isRecv) {
        if (b.kickAge < 0.07) continue;
      } else {
        if (b.kickAge < 0.09) continue;
        if (b.isShot && speed > 17) continue;
        if (speed > 26.5) continue;
        if (b.lastTouch === p && b.kickAge < 0.45) continue;
      }
      const score = d - (isRecv ? 0.62 : 0) - (p === this.active ? 0.12 : 0);
      if (score < bestScore) {
        bestScore = score;
        best = p;
      }
    }
    if (best) this.claimBall(best);
  }

  /* ---------------------------------------------------------------- */
  /*  Goals + out of play                                             */
  /* ---------------------------------------------------------------- */

  handleOutOfPlay(goalSign) {
    if (this.state !== 'play') return;
    const b = this.ball;
    const defTeam = goalSign > 0 ? 'away' : 'home';
    const gk = defTeam === 'away' ? this.awayGK : this.homeGK;
    this.cancelCharge();
    for (const p of [...this.homeOut, ...this.awayOut]) {
      if (b.owner === p) {
        p.charging = false;
        p.ai.shootCharge = -1;
        p.claimCooldown = 0.5;
      }
    }
    b.owner = null;
    b.inNet = 0;
    b.passTo = null;
    b.isShot = false;
    b.shotTeam = null;
    b.onTarget = false;
    b.kickLock = 0.6;
    b.kickAge = 0;
    b.vel.set(0, 0, 0);
    b.gkHolding = { keeper: gk, teamId: gk.teamId, timer: 1.05, reason: 'goalkick' };
    gk.holding = true;
    gk.claimCooldown = 0.6;
    gk.kickTimer = 0;
    gk.ai.passCooldown = 0;
    const gSign = gk.teamId === 'home' ? -1 : 1;
    const line = gSign * FIELD.halfL;
    gk.pos.x = clamp(b.pos.x, -2.5, 2.5);
    gk.pos.z = line - gSign * 1.3;
    gk.vel.set(0, 0, 0);
    const fy = gk.teamId === 'home' ? 0 : Math.PI;
    gk.facing = fy;
    gk.desiredFacing = fy;
    gk.group.rotation.y = fy;
    b.pos.set(gk.pos.x + Math.sin(fy) * 0.34, 1.22, gk.pos.z + Math.cos(fy) * 0.34);
    this.audio.bounce(0.35);
    this.hooks.onEvent && this.hooks.onEvent('goalkick', { team: defTeam });
  }

  handleGoal(goalSign, hitX, hitY) {
    if (this.state !== 'play') return;
    const b = this.ball;
    const scoringTeam = goalSign > 0 ? 'home' : 'away';
    const concedingTeam = scoringTeam === 'home' ? 'away' : 'home';
    this.score[scoringTeam]++;
    const lt = b.lastTouch;
    const scoringList = scoringTeam === 'home' ? this.homeOut : this.awayOut;
    let scorer = null;
    let ownGoal = false;
    if (lt && lt.teamId === scoringTeam && !lt.isGK) scorer = lt;
    else {
      if (lt && lt.teamId !== scoringTeam) ownGoal = true;
      let bd = 1e9;
      for (const p of scoringList) {
        const d = this.dist2D(p.pos.x, p.pos.z, b.pos.x, b.pos.z);
        if (d < bd) {
          bd = d;
          scorer = p;
        }
      }
    }
    if (scorer) scorer.celebrateTimer = 2.9;
    this.goalInfo = {
      goalSign,
      scoringTeam,
      concedingTeam,
      scorer,
      scorerName: scorer ? scorer.name : '',
      scorerNumber: scorer ? scorer.number : 0,
      ownGoal,
      hitX,
      hitY,
      score: { ...this.score },
    };
    this.cancelCharge();
    this.world.aim.hide();
    b.owner = null;
    b.gkHolding = null;
    b.passTo = null;
    b.isShot = false;
    b.kickLock = 1.4;
    b.kickAge = 0;
    for (const p of [...this.home, ...this.away]) {
      p.holding = false;
      p.charging = false;
      p.ai.shootCharge = -1;
    }
    this.state = 'goal';
    this.stateTimer = MATCH.goalCelebration;
    this.goalEndedHalf = this.halfElapsed >= MATCH.halfDuration - 0.001;
    this.world.triggerGoal(
      goalSign,
      hitX,
      hitY,
      scoringTeam === 'home' ? [0x2c63ff, 0x7de8ff, 0xd8ff3e] : [0xff4d5a, 0xffd23f, 0xfff1e6]
    );
    this.audio.goal(scoringTeam);
    this.shake = Math.max(this.shake, 0.2);
    this.world.screens.draw({
      home: this.score.home,
      away: this.score.away,
      clock: this.clockText(),
      half: this.halfLabel(),
      state: 'game',
    });
    this.hooks.onGoal &&
      this.hooks.onGoal({
        ...this.goalInfo,
        scorer: undefined,
        clock: this.clockText(),
        half: this.halfLabel(),
      });
    this.hooks.onState && this.hooks.onState(this.state);
  }

  /* ---------------------------------------------------------------- */
  /*  Frame update                                                    */
  /* ---------------------------------------------------------------- */

  update(dt, time) {
    dt = clamp(dt, 0, 0.05);
    this.trail.update(dt);
    this.world.update(dt, time);
    this._sfxCd = Math.max(0, (this._sfxCd || 0) - dt);
    this._postCd = Math.max(0, (this._postCd || 0) - dt);

    if (!this.paused && dt > 0) {
      this.stateTimer -= dt;
      this.shake *= Math.exp(-7.5 * dt);
      if (this.shake < 0.0005) this.shake = 0;
      this.camKick *= Math.exp(-9 * dt);
      this.goalKickCooldown = Math.max(0, this.goalKickCooldown - dt);

      if (this.state === 'menu') {
        this._idlePlayers(dt, time, 0);
        this.ballMesh.position.copy(this.ball.pos);
      } else if (this.state === 'kickoff') {
        this._idlePlayers(dt, time, 0.4);
        this.ballMesh.position.copy(this.ball.pos);
        if (this.stateTimer <= 0) this.beginPlay();
      } else if (this.state === 'play') {
        this._updatePlay(dt, time);
      } else if (this.state === 'goal') {
        this._updateGoal(dt, time);
      } else {
        this._idlePlayers(dt, time, 0.5);
        this.ballMesh.position.copy(this.ball.pos);
      }
    }

    this._updateIndicators(dt, time);
    this._updateCamera(dt, time);
    this._updateAmbient(dt);
    this._updateSnapshot();
    const b = this.ball;
    this.world.setShadowFocus(clamp(b.pos.x, -24, 24), clamp(b.pos.z, -34, 34), 78);
  }

  _idlePlayers(dt, time, drift = 0) {
    for (const p of [...this.home, ...this.away]) {
      if (p.vel.x !== 0 || p.vel.z !== 0) {
        p.vel.x = damp(p.vel.x, 0, 9, dt);
        p.vel.z = damp(p.vel.z, 0, 9, dt);
        if (drift > 0) {
          p.pos.x += p.vel.x * dt * drift;
          p.pos.z += p.vel.z * dt * drift;
          this.clampPlayer(p);
        }
      }
      p.update(dt, time);
    }
  }

  _updatePlay(dt, time) {
    const b = this.ball;

    // Match clock: a few seconds of stoppage are allowed while a shot is in flight.
    if (this.halfElapsed < MATCH.halfDuration) {
      this.halfElapsed = Math.min(MATCH.halfDuration, this.halfElapsed + dt);
      if (this.halfElapsed >= MATCH.halfDuration) this.extraTime = 0;
    } else {
      this.extraTime += dt;
    }

    // Possession stat
    const pos = this.stats.possession;
    const teamInControl = b.gkHolding
      ? b.gkHolding.teamId
      : b.owner
        ? b.owner.teamId
        : b.passTo
          ? b.passTo.teamId
          : null;
    if (teamInControl) pos[teamInControl] += dt;
    else pos.none += dt;

    // Shot charging + aim reticle
    if (this.charging) {
      const p = this.active;
      const lost = !p || b.gkHolding || (b.owner && b.owner !== p) || (b.owner !== p && this.distPlayerBall(p) > 2.9);
      if (lost) {
        this.cancelCharge();
      } else {
        this.chargeT = Math.min(this.chargeMax, this.chargeT + dt);
        const power = this.chargePower();
        const aim = this.computeAim(power, this.getMoveInput());
        this.aimInfo = aim;
        this.world.aim.show(aim.targetX, aim.targetY, aim.goalZ + aim.dir * 0.06, power, aim.onGoal);
        p.charging = true;
      }
    }

    this.updateMatchPlayers(dt, time);
    this.updateBall(dt);

    if (this.state === 'play') {
      this.attemptTackles();
      this.attemptClaims();
      this._keeperSmother();
    }

    for (const p of [...this.home, ...this.away]) p.update(dt, time);

    if (this.state !== 'play') return;

    if (this.halfElapsed >= MATCH.halfDuration) {
      if (!b.isShot || this.extraTime > 3.6) this.handlePeriodEnd();
    }
  }

  _keeperSmother() {
    const b = this.ball;
    if (!b.owner || b.gkHolding || b.owner.isGK) return;
    if (b.owner.claimCooldown > 0) return;
    for (const gk of this.gks) {
      if (gk.claimCooldown > 0) continue;
      if (b.owner.teamId === gk.teamId) continue;
      if (this.dist2D(gk.pos.x, gk.pos.z, b.pos.x, b.pos.z) > 1.12 || b.pos.y > 1.45) continue;
      const old = b.owner;
      old.charging = false;
      old.ai.shootCharge = -1;
      old.claimCooldown = 0.6;
      this.cancelCharge();
      b.owner = null;
      b.passTo = null;
      b.isShot = false;
      b.onTarget = false;
      b.lastTouch = gk;
      b.lastTeam = gk.teamId;
      b.vel.set(0, 0, 0);
      b.gkHolding = { keeper: gk, teamId: gk.teamId, timer: 0.95, reason: 'smother' };
      gk.holding = true;
      gk.claimCooldown = 0.6;
      gk.ai.passCooldown = 0;
      this.audio.bounce(0.3);
      return;
    }
  }

  _updateGoal(dt, time) {
    const info = this.goalInfo;
    const b = this.ball;
    const scorer = info && info.scorer;
    for (const p of [...this.home, ...this.away]) {
      if (p === scorer) continue;
      p.vel.x = damp(p.vel.x, 0, 6, dt);
      p.vel.z = damp(p.vel.z, 0, 6, dt);
      p.pos.x += p.vel.x * dt;
      p.pos.z += p.vel.z * dt;
      if (p.celebrateTimer > 0) p.celebrateTimer = Math.max(0, p.celebrateTimer - dt);
    }
    if (scorer) {
      const sign = info.goalSign;
      const side = scorer.pos.x >= 0 ? 1 : -1;
      const tx = side * 27;
      const tz = sign * 43.5;
      const dx = tx - scorer.pos.x;
      const dz = tz - scorer.pos.z;
      const d = Math.hypot(dx, dz) || 1;
      const sp = d > 2 ? 5.6 : 0;
      scorer.vel.x = damp(scorer.vel.x, (dx / d) * sp, 5, dt);
      scorer.vel.z = damp(scorer.vel.z, (dz / d) * sp, 5, dt);
      scorer.pos.x += scorer.vel.x * dt;
      scorer.pos.z += scorer.vel.z * dt;
      if (Math.hypot(scorer.vel.x, scorer.vel.z) > 0.6) scorer.desiredFacing = Math.atan2(scorer.vel.x, scorer.vel.z);
      scorer.celebrateTimer = Math.max(0, scorer.celebrateTimer - dt);
    }
    for (const p of [...this.home, ...this.away]) {
      this.clampPlayer(p);
      p.update(dt, time);
    }
    this.updateBall(dt);

    if (this.state === 'goal' && this.stateTimer <= 0) {
      this.world.aim.hide();
      if (this.goalEndedHalf) {
        this.handlePeriodEnd();
      } else {
        this.setupKickoff(this.goalInfo.concedingTeam);
        this.hooks.onState && this.hooks.onState(this.state);
      }
    }
  }

  _updateIndicators(dt, time) {
    const active = this.active;
    const show = !!active && (this.state === 'play' || this.state === 'kickoff');
    this.selector.visible = show;
    this.chevron.visible = show;
    this.chevronBase.visible = show;
    if (!show) return;
    this.selector.position.set(active.pos.x, 0.03, active.pos.z);
    const pulse = 1 + Math.sin(time * 5.2) * 0.06;
    this.selector.scale.set(pulse, 1, pulse);
    const bob = Math.sin(time * 4.2) * 0.07;
    const spin = time * 1.9;
    this.chevron.position.set(active.pos.x, 2.52 + bob, active.pos.z);
    this.chevron.rotation.y = spin;
    this.chevronBase.position.set(active.pos.x + 0.02, 2.46 + bob, active.pos.z - 0.02);
    this.chevronBase.rotation.set(Math.PI, spin, 0);
  }

  /* ---------------------------------------------------------------- */
  /*  Ball physics                                                    */
  /* ---------------------------------------------------------------- */

  updateBall(dt) {
    const b = this.ball;
    b.kickAge += dt;
    if (b.kickLock > 0) b.kickLock = Math.max(0, b.kickLock - dt);

    if (b.gkHolding) {
      // The keeper's holding branch in updateKeeper places the ball.
    } else if (b.owner) {
      this._dribbleBall(dt);
    } else {
      this._integrateFreeBall(dt);
    }

    this.ballMesh.position.copy(b.pos);
    rollBall(this.ballMesh, b.vel.x, b.vel.y, b.vel.z, dt);
    const sp = Math.hypot(b.vel.x, b.vel.y, b.vel.z);
    if (sp > 15.5 && !b.gkHolding && this.state !== 'menu') {
      this.trail.emit(b.pos.x, b.pos.y, b.pos.z, b.vel.x, b.vel.y, b.vel.z);
    }
  }

  _dribbleBall(dt) {
    const b = this.ball;
    const p = b.owner;
    const fx = Math.sin(p.facing);
    const fz = Math.cos(p.facing);
    const stride = Math.sin(p.phase) * 0.045;
    const tx = p.pos.x + fx * DRIBBLE_R + fz * stride;
    const tz = p.pos.z + fz * DRIBBLE_R - fx * stride;
    const ox = b.pos.x;
    const oz = b.pos.z;
    const py = b.pos.y;
    b.pos.x = damp(b.pos.x, tx, 24, dt);
    b.pos.z = damp(b.pos.z, tz, 24, dt);
    b.pos.y = damp(b.pos.y, FIELD.ballR, 20, dt);
    const inv = 1 / Math.max(dt, 1e-4);
    b.vel.set((b.pos.x - ox) * inv, (b.pos.y - py) * inv, (b.pos.z - oz) * inv);
    b.prevZ = oz;

    // A dribbler cannot carry the ball through the boards.
    if (b.pos.x > BOUND_X) {
      b.pos.x = BOUND_X;
      p.pos.x = Math.min(p.pos.x, BOUND_X - DRIBBLE_R);
    } else if (b.pos.x < -BOUND_X) {
      b.pos.x = -BOUND_X;
      p.pos.x = Math.max(p.pos.x, -BOUND_X + DRIBBLE_R);
    }
    if (b.pos.z > BOUND_Z) {
      b.pos.z = BOUND_Z;
      p.pos.z = Math.min(p.pos.z, BOUND_Z - DRIBBLE_R);
    } else if (b.pos.z < -BOUND_Z) {
      b.pos.z = -BOUND_Z;
      p.pos.z = Math.max(p.pos.z, -BOUND_Z + DRIBBLE_R);
    }

    this._checkGoalLine(oz);
  }

  _integrateFreeBall(dt) {
    const b = this.ball;
    const speedNow = Math.hypot(b.vel.x, b.vel.y, b.vel.z);
    const steps = Math.round(clamp(Math.ceil((speedNow * dt) / 0.26), 1, 7));
    const h = dt / steps;

    for (let s = 0; s < steps; s++) {
      if (b.gkHolding) break;
      const pz0 = b.pos.z;

      // Integrate
      b.vel.y -= PHYS.gravity * h;
      const air = Math.exp(-0.055 * h);
      b.vel.x *= air;
      b.vel.z *= air;
      b.pos.x += b.vel.x * h;
      b.pos.y += b.vel.y * h;
      b.pos.z += b.vel.z * h;

      // Ground contact + rolling resistance
      if (b.pos.y <= FIELD.ballR) {
        b.pos.y = FIELD.ballR;
        if (b.vel.y < -1.05) {
          const impact = -b.vel.y;
          b.vel.y = impact * PHYS.ballGroundRestitution;
          if (impact > 2.4) this._bounceSfx(clamp(impact / 11, 0.15, 0.9));
        } else {
          b.vel.y = 0;
        }
      }
      if (b.pos.y <= FIELD.ballR + 0.015) {
        const fr = b.inNet ? 2.9 : 0.6;
        const f = Math.exp(-fr * h);
        b.vel.x *= f;
        b.vel.z *= f;
        if (Math.abs(b.vel.x) < 0.035) b.vel.x = 0;
        if (Math.abs(b.vel.z) < 0.035) b.vel.z = 0;
      }

      // Boards (arcade walls)
      if (b.pos.x > BOUND_X) {
        b.pos.x = BOUND_X;
        if (b.vel.x > 0) {
          b.vel.x = -b.vel.x * PHYS.wallRestitution;
          this._bounceSfx(clamp(Math.abs(b.vel.x) / 16, 0.12, 0.7));
        }
      } else if (b.pos.x < -BOUND_X) {
        b.pos.x = -BOUND_X;
        if (b.vel.x < 0) {
          b.vel.x = -b.vel.x * PHYS.wallRestitution;
          this._bounceSfx(clamp(Math.abs(b.vel.x) / 16, 0.12, 0.7));
        }
      }
      if (b.inNet === 0) {
        if (b.pos.z > BOUND_Z) {
          b.pos.z = BOUND_Z;
          if (b.vel.z > 0) b.vel.z = -b.vel.z * PHYS.wallRestitution;
        } else if (b.pos.z < -BOUND_Z) {
          b.pos.z = -BOUND_Z;
          if (b.vel.z < 0) b.vel.z = -b.vel.z * PHYS.wallRestitution;
        }
      }

      if (b.inNet !== 0) {
        this._netCollisions(b);
      } else {
        this._goalFrameCollisions(b);
        if (this.state === 'play') this._checkKeeperSave(b);
      }

      if (b.gkHolding || b.inNet !== 0) break;

      this._checkGoalLine(pz0);
      if (this.state === 'goal' || b.gkHolding) break;
    }
  }

  _netCollisions(b) {
    const sign = b.inNet;
    const half = FIELD.goalHalf;
    const H = FIELD.goalH;
    const back = FIELD.halfL + FIELD.goalDepth - FIELD.ballR - 0.08;
    const NR = PHYS.netRestitution;

    // Side nets
    const maxX = half - FIELD.ballR;
    if (b.pos.x > maxX) {
      b.pos.x = maxX;
      if (b.vel.x > 0) b.vel.x = -b.vel.x * NR;
      b.vel.z *= 0.6;
    } else if (b.pos.x < -maxX) {
      b.pos.x = -maxX;
      if (b.vel.x < 0) b.vel.x = -b.vel.x * NR;
      b.vel.z *= 0.6;
    }
    // Back net
    if (b.pos.z * sign > back) {
      b.pos.z = sign * back;
      if (b.vel.z * sign > 0) {
        b.vel.z = -b.vel.z * NR;
        b.vel.x *= 0.5;
        b.vel.y *= 0.5;
      }
    }
    // Top net
    if (b.pos.y > H - FIELD.ballR) {
      b.pos.y = H - FIELD.ballR;
      if (b.vel.y > 0) b.vel.y = -b.vel.y * NR;
    }
    // Once the ball is in the net it stays there (no rolling back out through the mouth)
    const mouth = FIELD.halfL + FIELD.ballR * 0.9;
    if (b.pos.z * sign < mouth) {
      b.pos.z = sign * mouth;
      if (b.vel.z * sign < 0) b.vel.z *= -0.1;
    }
  }

  _goalFrameCollisions(b) {
    const half = FIELD.goalHalf;
    const H = FIELD.goalH;
    const pr = FIELD.postR + FIELD.ballR;
    const e = PHYS.postRestitution;

    for (const sign of [1, -1]) {
      const zLine = sign * FIELD.halfL;
      if (Math.abs(b.pos.z - zLine) > 1.4) continue;
      if (Math.abs(b.pos.x) > half + 1.0) continue;

      // Vertical posts
      if (b.pos.y < H + FIELD.ballR) {
        for (const sx of [-1, 1]) {
          const dx = b.pos.x - sx * half;
          const dz = b.pos.z - zLine;
          const d = Math.hypot(dx, dz);
          if (d < pr && d > 1e-5) {
            const nx = dx / d;
            const nz = dz / d;
            b.pos.x = sx * half + nx * pr;
            b.pos.z = zLine + nz * pr;
            const vn = b.vel.x * nx + b.vel.z * nz;
            if (vn < 0) {
              b.vel.x -= (1 + e) * vn * nx;
              b.vel.z -= (1 + e) * vn * nz;
              if (-vn > 1.2) this._postSfx();
            }
          }
        }
      }

      // Crossbar
      if (Math.abs(b.pos.x) <= half + FIELD.postR + 0.05) {
        const dy = b.pos.y - H;
        const dz = b.pos.z - zLine;
        const d = Math.hypot(dy, dz);
        if (d < pr && d > 1e-5) {
          const ny = dy / d;
          const nz = dz / d;
          b.pos.y = H + ny * pr;
          b.pos.z = zLine + nz * pr;
          const vn = b.vel.y * ny + b.vel.z * nz;
          if (vn < 0) {
            b.vel.y -= (1 + e) * vn * ny;
            b.vel.z -= (1 + e) * vn * nz;
            if (-vn > 1.2) this._postSfx();
          }
        }
      }
    }
  }

  _checkGoalLine(prevZ) {
    const b = this.ball;
    if (b.inNet || b.gkHolding || this.state !== 'play') return;
    const half = FIELD.halfL;
    const plane = half + FIELD.ballR;
    for (const sign of [1, -1]) {
      // Work in "distance toward that goal" so both ends share the same test.
      if (prevZ * sign <= plane && b.pos.z * sign > plane) {
        const inMouth = Math.abs(b.pos.x) < FIELD.goalHalf - 0.05 && b.pos.y < FIELD.goalH - 0.05;
        if (inMouth) {
          this.handleGoal(sign, b.pos.x, b.pos.y);
          if (this.state === 'goal') b.inNet = sign;
        } else if (this.state === 'play') {
          this.handleOutOfPlay(sign);
        }
        return;
      }
    }
  }

  _checkKeeperSave(b) {
    for (const gk of this.gks) {
      if (gk.claimCooldown > 0) continue;
      const goalSign = gk.teamId === 'home' ? -1 : 1;
      const line = goalSign * FIELD.halfL;
      // Only intervene near the keeper's own goal (ball up to 8.5 m up-field)
      if ((b.pos.z - line) * -goalSign > 8.5) continue;
      // Let clearly outgoing balls roll past unless they are slow
      const speed = Math.hypot(b.vel.x, b.vel.y, b.vel.z);
      if (b.vel.z * goalSign < -4.5 && speed > 8) continue;
      // No catching a ball that is still rising from a fresh kick by a teammate
      if (b.kickAge < 0.06) continue;

      let diveEnv = 0;
      if (gk.diveTimer > 0) {
        const p = clamp(1 - gk.diveTimer / gk.diveDur, 0, 1);
        // reach full extension quickly, then hold it until the dive ends
        diveEnv = Math.sin(Math.min(1, p / 0.6) * (Math.PI / 2));
      }
      const handX = gk.pos.x + (gk.diveTimer > 0 ? gk.diveDir * 1.02 * diveEnv : 0);
      const lateral = Math.abs(b.pos.x - handX);
      const reachX = 0.54 + 0.36 * diveEnv;
      const reachZ = 1.0;
      if (lateral > reachX) continue;
      if (Math.abs(b.pos.z - gk.pos.z) > reachZ) continue;
      const maxY = 1.72 + 0.42 * diveEnv;
      if (b.pos.y > maxY) continue;

      const isShot = b.isShot && b.shotTeam !== gk.teamId;
      const wasOnTarget = isShot && b.onTarget;
      const catchProb = isShot
        ? clamp(0.98 - speed / 60 - diveEnv * 0.05 - lateral * 0.14, 0.22, 0.85)
        : 1;
      const caught = Math.random() < catchProb;

      // Deflect / catch
      if (wasOnTarget) this.stats.saves[gk.teamId]++;
      if (caught) {
        b.gkHolding = { keeper: gk, teamId: gk.teamId, timer: 1.1, reason: isShot ? 'save' : 'catch' };
        b.owner = null;
        b.passTo = null;
        b.isShot = false;
        b.shotTeam = null;
        b.onTarget = false;
        b.vel.set(0, 0, 0);
        b.kickAge = 0;
        gk.holding = true;
        gk.claimCooldown = 0.55;
        gk.ai.passCooldown = 0;
        const fx = Math.sin(gk.facing);
        const fz = Math.cos(gk.facing);
        b.pos.set(gk.pos.x + fx * 0.34, 1.22, gk.pos.z + fz * 0.34);
      } else {
        const away = Math.sign(b.pos.x - gk.pos.x) || (Math.random() < 0.5 ? -1 : 1);
        const power = clamp(speed / 30, 0.45, 1.2);
        b.vel.x = away * (5.2 + Math.random() * 5.2) * power;
        b.vel.z = -goalSign * (4.4 + Math.random() * 5.6) * power;
        b.vel.y = 2.6 + Math.random() * 3.2;
        b.pos.x = gk.pos.x + away * 0.55;
        b.pos.z = gk.pos.z - goalSign * 0.3;
        b.isShot = false;
        b.shotTeam = null;
        b.onTarget = false;
        b.passTo = null;
        b.lastTouch = gk;
        b.lastTeam = gk.teamId;
        b.kickAge = 0;
        gk.claimCooldown = 0.4;
        gk.ai.passCooldown = 0.5;
        this.audio.bounce(0.45);
      }
      if (isShot) {
        this.audio.save();
        this.shake = Math.max(this.shake, 0.04);
        this.hooks.onEvent && this.hooks.onEvent('save', { team: gk.teamId, caught });
      }
      return;
    }
  }

  _bounceSfx(strength) {
    if (this._sfxCd > 0 || this.state === 'menu') return;
    this._sfxCd = 0.1;
    this.audio.bounce(strength);
  }

  _postSfx() {
    if (this._postCd > 0 || this.state === 'menu') return;
    this._postCd = 0.3;
    this.audio.post();
    this.shake = Math.max(this.shake, 0.07);
    this.hooks.onEvent && this.hooks.onEvent('post', {});
  }

  /* ---------------------------------------------------------------- */
  /*  Camera                                                          */
  /* ---------------------------------------------------------------- */

  toggleCameraMode() {
    this.mode = this.mode === 'chase' ? 'tactical' : 'chase';
    this.audio.ui();
    return this.mode;
  }

  _updateCamera(dt, time) {
    if (this.camBack === undefined) {
      this.camBack = 84;
      this.camHeight = 46;
      this.camYaw = 0.75;
      this.camLook.set(0, 0.8, 4);
    }
    const aspect = this.camera.aspect || 1.6;
    const portrait = aspect < 0.95;
    const zoomOut = clamp(1.12 / Math.max(aspect, 0.45), 1, 1.82);
    const st = this.state;
    let lookK = 5.5;
    let yawK = 3.2;
    let rigK = 3.0;
    let fovK = 3.0;
    let yawD = 0;
    let backD = 24;
    let heightD = 15;
    let fovD = 40;

    if (st === 'menu') {
      yawD = time * 0.06 + 0.9;
      _camLookD.set(0, 1.75, 6.0);
      backD = 30 * (portrait ? 1.28 : 1);
      heightD = 11.2 * (portrait ? 1.18 : 1);
      fovD = portrait ? 45 : 36;
      lookK = 2.0;
      yawK = 1.2;
      rigK = 1.15;
      fovK = 1.6;
    } else if (st === 'goal' && this.goalInfo) {
      const sign = this.goalInfo.goalSign;
      const gz = sign * FIELD.halfL;
      const b = this.ball;
      const fx = clamp(b.pos.x * 0.45, -2.4, 2.4);
      _camLookD.set(fx, 1.45, gz + sign * 0.5);
      const sway = Math.sin(time * 0.55) * 0.1;
      yawD = sign > 0 ? 0.24 + sway : Math.PI - 0.24 - sway;
      backD = 14.6 * clamp(zoomOut, 1, 1.55);
      heightD = 6.4 + (zoomOut - 1) * 3.5;
      fovD = 36;
      lookK = 4.2;
      yawK = 2.2;
      rigK = 2.5;
      fovK = 2.6;
    } else if (st === 'halftime' || st === 'fulltime') {
      yawD = time * 0.045 + 2.2;
      _camLookD.set(0, 1.5, 0);
      backD = 35 * (portrait ? 1.22 : 1);
      heightD = 15.5 * (portrait ? 1.15 : 1);
      fovD = portrait ? 43 : 37;
      lookK = 1.6;
      yawK = 1.15;
      rigK = 1.15;
      fovK = 1.5;
    } else {
      // play / kickoff / paused follow camera (always south of the action, looking up-field)
      const b = this.ball;
      const tactical = this.mode === 'tactical';
      const kick = st === 'kickoff';
      const chargePull = this.charging ? 0.92 : 1;
      let fx = b.pos.x + b.vel.x * 0.14;
      let fz = b.pos.z + b.vel.z * 0.11;
      if (kick) {
        fx = 0;
        fz = 0.5;
      }
      fx = clamp(fx * 0.8, -24, 24);
      fz = clamp(fz * 0.85, -43, 43);
      _camLookD.set(fx, 0.85, fz + (tactical ? 2.2 : 3.4));
      yawD = 0;
      backD = (tactical ? 27 : 22.5) * zoomOut * chargePull * (kick ? 1.08 : 1);
      heightD = (tactical ? 33 : 14.6) * zoomOut * (kick ? 1.06 : 1);
      fovD = (tactical ? 36 : 40) + (portrait ? 4 : 0);
      lookK = 5.3;
      yawK = 3.4;
      rigK = 3.0;
      fovK = 3.2;
    }

    const ly = angleDelta(this.camYaw, yawD);
    this.camYaw += ly * (1 - Math.exp(-yawK * dt));
    this.camBack += (backD - this.camBack) * (1 - Math.exp(-rigK * dt));
    this.camHeight += (heightD - this.camHeight) * (1 - Math.exp(-rigK * dt));
    const lk = 1 - Math.exp(-lookK * dt);
    this.camLook.x += (_camLookD.x - this.camLook.x) * lk;
    this.camLook.y += (_camLookD.y - this.camLook.y) * lk;
    this.camLook.z += (_camLookD.z - this.camLook.z) * lk;
    this.camFov += (fovD - this.camFov) * (1 - Math.exp(-fovK * dt));

    const sinY = Math.sin(this.camYaw);
    const cosY = Math.cos(this.camYaw);
    this.camPos.set(
      this.camLook.x - this.camBack * sinY,
      this.camLook.y + this.camHeight,
      this.camLook.z - this.camBack * cosY
    );
    this.camera.position.copy(this.camPos);
    if (this.shake > 0.0005) {
      const s = this.shake;
      this.camera.position.x += (Math.random() - 0.5) * s * 2.2;
      this.camera.position.y += (Math.random() - 0.5) * s * 1.5;
      this.camera.position.z += (Math.random() - 0.5) * s * 1.1;
    }
    this.camera.lookAt(this.camLook);
    const fovNow = this.camFov - this.camKick * 4.5;
    if (Math.abs(this.camera.fov - fovNow) > 0.01) {
      this.camera.fov = fovNow;
      this.camera.updateProjectionMatrix();
    }
  }

  /* ---------------------------------------------------------------- */
  /*  Audio mix + HUD snapshot                                        */
  /* ---------------------------------------------------------------- */

  _updateAmbient(dt) {
    this._ambientT = (this._ambientT || 0) - dt;
    if (this._ambientT > 0) return;
    this._ambientT = 0.35;
    const b = this.ball;
    let level = 0.09;
    if (this.state === 'play' || this.state === 'kickoff') {
      const dGoal = Math.min(
        Math.hypot(b.pos.x, b.pos.z - FIELD.halfL),
        Math.hypot(b.pos.x, b.pos.z + FIELD.halfL)
      );
      const heat = clamp(1 - dGoal / 38, 0, 1);
      level = 0.11 + heat * heat * 0.24;
    } else if (this.state === 'goal') {
      level = 0.3;
    }
    this.audio.setAmbient(level, 0.5);
  }

  _updateSnapshot() {
    const b = this.ball;
    const pos = this.stats.possession;
    const total = Math.max(1, pos.home + pos.away);
    const a = this.active;
    const charging = this.charging;
    this.snapshot = {
      state: this.state,
      paused: this.paused,
      half: this.half,
      clock: this.clockText(),
      progress: clamp(this.halfElapsed / MATCH.halfDuration, 0, 1),
      score: { home: this.score.home, away: this.score.away },
      possession: {
        home: Math.round((pos.home / total) * 100),
        away: Math.round((pos.away / total) * 100),
      },
      shots: { home: this.stats.shots.home, away: this.stats.shots.away },
      onTarget: { home: this.stats.onTarget.home, away: this.stats.onTarget.away },
      passes: { home: this.stats.passes.home, away: this.stats.passes.away },
      saves: { home: this.stats.saves.home, away: this.stats.saves.away },
      stamina: this.stamina,
      sprintLocked: this.sprintLocked,
      sprinting: this.sprintActive,
      charging,
      charge: charging ? this.chargePower() : 0,
      mode: this.mode,
      active: a ? { name: a.name, number: a.number, role: a.role, team: a.teamId } : null,
      ballSpeed: Math.hypot(b.vel.x, b.vel.y, b.vel.z),
    };
  }
}

const _camLookD = new THREE.Vector3();
