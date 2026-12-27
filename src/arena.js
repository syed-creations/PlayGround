// ---------------------------------------------------------------------------
// Mobile Legends 3D — 5v5 Brawl arena: simulation, rendering, input and HUD.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import {
  WORLD, HEROES, HERO_MAP, ITEMS, ITEM_MAP, BATTLE_SPELL, TIPS, ROLE_META,
  laneX, enemyOf, skillLevelFor, heroNeedXp, heroRespawnTime,
} from './data.js';
import {
  buildHeroModel, animateHeroModel, buildMinionModel, animateMinionModel,
  buildTowerModel, animateStructure, setTowerDestroyed, buildCoreModel, setCoreDestroyed,
  buildMonsterModel, animateMonsterModel, disposeObject, basicMat, makeGlowTexture,
} from './models.js';
import {
  buildArenaWorld, towerPos, corePos, fountainPos, TOWER_X, TOWER_RANGE, CAMP_DEFS,
} from './arena-world.js';
import { icon } from './icons.js';
import { heroAvatar } from './portraits.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const dist2 = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
const $ = (id) => document.getElementById(id);
const V2 = (x = 0, z = 0) => new THREE.Vector2(x, z);
const BOT_ITEM_ORDER = {
  Marksman: ['swift_boots', 'wind_chaser', 'immortal_blade', 'bloodlust_axe', 'vampire_scythe', 'titan_plate'],
  Fighter: ['bloodlust_axe', 'ogre_armor', 'immortal_blade', 'swift_boots', 'titan_plate', 'vampire_scythe'],
  Mage: ['arcane_staff', 'crystal_tome', 'swift_boots', 'oracle_cloak', 'titan_plate', 'vampire_scythe'],
  Tank: ['ogre_armor', 'titan_plate', 'oracle_cloak', 'swift_boots', 'immortal_blade', 'vampire_scythe'],
  Assassin: ['swift_boots', 'bloodlust_axe', 'immortal_blade', 'vampire_scythe', 'wind_chaser', 'titan_plate'],
  Support: ['arcane_staff', 'swift_boots', 'crystal_tome', 'oracle_cloak', 'titan_plate', 'bloodlust_axe'],
};
const ALLY_SPAWNS = [[-4.1, 46.0], [3.9, 45.4], [-2.0, 48.4], [2.3, 47.8]];

export class Arena {
  constructor({ renderer, audio, portraits, selectedHeroId, onExit, onRematch }) {
    this.renderer = renderer;
    this.audio = audio;
    this.portraits = portraits || {};
    this.selectedHeroId = selectedHeroId || 'liora';
    this.onExit = onExit;
    this.onRematch = onRematch;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#0c3436');
    this.scene.fog = new THREE.Fog('#0c3436', 46, 92);
    this.camera = new THREE.PerspectiveCamera(42, 1.6, 0.1, 170);
    this.camera.position.set(0, 22, 62);
    this.canvas = renderer.domElement;

    // state
    this.active = true;
    this.disposed = false;
    this.ended = false;
    this.paused = false;
    this.modal = null;
    this.scoreTab = false;
    this.time = 0; this.matchTime = 0;
    this.frame = 0; this.uiAcc = 0; this.minimapAcc = 0;
    this.idSeq = 1;
    this.teamKills = [0, 0];
    this.firstBlood = false;
    this.shake = 0;
    this.winner = null;
    this.endReason = '';
    this.camTarget = new THREE.Vector3(laneX(44), 0, 40);
    this.camLook = new THREE.Vector3(laneX(44), 0, 40);

    this.heroes = []; this.minions = []; this.towers = { 0: {}, 1: {} }; this.cores = {};
    this.structures = []; this.monsters = []; this.projectiles = []; this.zones = [];
    this.floats = []; this.floatPool = []; this.feedEls = [];
    this.announce = { cur: null, until: 0, queue: [] };
    this.nextWaveAt = 0.9; this.waveNo = 0;
    this.autoPlay = false;

    // input
    this.keys = new Set();
    this.joy = { x: 0, y: 0, active: false, id: null, cx: 0, cy: 0, radius: 40 };
    this.mouseNDC = new THREE.Vector2(0, 0);
    this.aim = V2(0, 28);
    this.touchMode = false;
    this.raycaster = new THREE.Raycaster();
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this._v = new THREE.Vector3(); this._v2 = new THREE.Vector3();
    this._bound = [];

    // dom
    this.dom = {};
    for (const id of [
      'world-bars', 'float-layer', 'minimap', 'score-blue', 'score-red', 'game-timer', 'hud-kda', 'hud-gold', 'hud-cs',
      'kill-feed', 'announce', 'announce-main', 'announce-sub', 'game-hint', 'joystick', 'joy-knob', 'hero-hud',
      'hud-portrait', 'hud-level', 'hud-hero-name', 'hud-role', 'hud-hp-fill', 'hud-hp-text', 'hud-mp-fill', 'hud-mp-text',
      'hud-xp-fill', 'hud-xp-text', 'buff-bar', 'btn-recall', 'btn-heal', 'btn-attack', 'recall-cd', 'heal-cd',
      'channel-bar', 'channel-text', 'channel-fill', 'respawn-overlay', 'respawn-count', 'respawn-time', 'respawn-tip',
      'btn-pause', 'btn-shop', 'btn-score-toggle', 'btn-pause-resume', 'btn-pause-surrender', 'btn-pause-quit',
      'modal-pause', 'modal-shop', 'modal-score', 'modal-end', 'shop-close', 'shop-gold', 'shop-grid', 'score-close',
      'score-body', 'score-sub', 'end-title', 'end-sub', 'end-kda', 'end-gold', 'end-damage', 'end-time', 'end-score',
      'end-hero', 'end-again', 'end-lobby', 'pause-score-line', 'shop-hint', 'respawn-icon',
    ]) this.dom[id.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = $(id);

    this._initLights();
    this._initWorld();
    this._initStructures();
    this._initHeroes();
    this._initMonsters();
    this._initAimIndicator();
    this._initFloatPool();
    this._initUI();
    this._bindEvents();

    // tiny pre-roll so the first wave and bots are already in motion on entry
    for (let i = 0; i < 24; i++) this._step(0.05);
    this._snapCamera();
    this.resize();
    this._updateUI(0.016);
  }

  // ------------------------------------------------------------------ lights
  _initLights() {
    this.scene.add(new THREE.HemisphereLight(0xc9efff, 0x163b2d, 1.25));
    const sun = new THREE.DirectionalLight(0xfff0d0, 2.55);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -22; sun.shadow.camera.right = 22; sun.shadow.camera.top = 24; sun.shadow.camera.bottom = -24;
    sun.shadow.camera.near = 1; sun.shadow.camera.far = 70; sun.shadow.bias = -0.0007; sun.shadow.normalBias = 0.04;
    this.scene.add(sun, sun.target);
    this.sun = sun;
    const rim = new THREE.DirectionalLight(0x77d9ff, 0.9); rim.position.set(-14, 10, -18); this.scene.add(rim);
  }

  // ------------------------------------------------------------------ world
  _initWorld() {
    this.obstacles = [];
    this.world = buildArenaWorld(this.scene, this.obstacles);
    // world-level ambient particles are cheap; update them even when paused? only when active
    const rp = { 0: fountainPos(0), 1: fountainPos(1) };
    this.fountains = rp;
  }

  _initAimIndicator() {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.78, 32), basicMat('#ffe08a', { opacity: 0.9 }));
    ring.rotation.x = -Math.PI / 2;
    const dot = new THREE.Mesh(new THREE.CircleGeometry(0.14, 16), basicMat('#fff2c4', { opacity: 0.9 }));
    dot.rotation.x = -Math.PI / 2;
    const inner = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.33, 24), basicMat('#ffe08a', { opacity: 0.5 }));
    inner.rotation.x = -Math.PI / 2;
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.46, 3), basicMat('#ffe08a', { opacity: 0.85 }));
    arrow.rotation.x = Math.PI / 2; arrow.position.set(0, 0.02, 0.98); arrow.rotation.z = Math.PI;
    g.add(ring, dot, inner, arrow);
    g.position.y = 0.1; this.scene.add(g);
    this.aimIndicator = g;
  }

  _initFloatPool() {
    for (let i = 0; i < 44; i++) {
      const el = document.createElement('div'); el.className = 'float-num';
      this.dom.floatLayer.appendChild(el);
      this.floatPool.push({ el, busy: false });
    }
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.camera.aspect = w / h;
    this.portrait = this.camera.aspect < 0.8;
    this.camera.fov = this.portrait ? 45 : 42;
    this.camera.updateProjectionMatrix();
    this.viewW = w; this.viewH = h;
  }

  _snapCamera() {
    const p = this.player; if (!p) return;
    const o = this.portrait ? { y: 27.5, z: 23, look: 3.8 } : { y: 21.5, z: 17.5, look: 4.6 };
    this.camTarget.set(p.pos.x, o.y, p.pos.y + o.z);
    this.camLook.set(p.pos.x + p.facing.x * 1.4, 0.6, p.pos.y - o.look);
    this.camera.position.copy(this.camTarget);
    this.camera.lookAt(this.camLook);
  }

  _on(target, type, fn, opts) { target.addEventListener(type, fn, opts); this._bound.push([target, type, fn, opts]); }

  dispose() {
    if (this.disposed) return;
    this.disposed = true; this.active = false;
    for (const [t, type, fn, opts] of this._bound) t.removeEventListener(type, fn, opts);
    this._bound = [];
    this._resetJoystick();
    for (const h of this.heroes) { this.dom.worldBars.removeChild(h.barEl); disposeObject(h.model); this.scene.remove(h.model); }
    for (const m of this.minions) { if (m.barEl?.parentNode) m.barEl.remove(); this.scene.remove(m.model); }
    for (const s of this.structures) { this.dom.worldBars.removeChild(s.barEl); disposeObject(s.model); this.scene.remove(s.model); }
    for (const m of this.monsters) { this.dom.worldBars.removeChild(m.barEl); disposeObject(m.model); this.scene.remove(m.model); }
    for (const p of this.projectiles) this.scene.remove(p.mesh);
    for (const z of this.zones) this.scene.remove(z.group);
    for (const f of this.floatPool) f.el.remove();
    this.dom.killFeed.innerHTML = '';
    disposeObject(this.scene);
  }
  // ------------------------------------------------------------------ structures
  _initStructures() {
    for (const team of [0, 1]) {
      for (const tier of ['outer', 'inner']) {
        const p = towerPos(team, tier);
        const maxHp = tier === 'outer' ? 2500 : 2900;
        const ent = {
          id: this.idSeq++, kind: 'tower', team, tier, pos: V2(p.x, p.z), radius: 1.65, hp: maxHp, maxHp,
          dead: false, invulnerable: false, range: TOWER_RANGE, nextAttackAt: 0, target: null, retargetAt: 0,
          barY: 8.0, model: buildTowerModel(team), name: tier === 'outer' ? 'Outer Tower' : 'Inner Tower',
          hitFlash: 0, deadAt: 0, lastHitTime: -10,
        };
        ent.model.position.set(p.x, 0, p.z); this.scene.add(ent.model);
        ent.model.traverse((o) => { if (o.isMesh) o.castShadow = false; });
        this.obstacles.push({ x: p.x, z: p.z, r: 1.75, structure: true });
        // range ring on the ground, shown when the player is close
        const ringMat = basicMat(team === 0 ? '#54c8ff' : '#ff635c', { opacity: 0.34, additive: true });
        const ring = new THREE.Mesh(new THREE.RingGeometry(TOWER_RANGE - 0.18, TOWER_RANGE, 72), ringMat);
        ring.rotation.x = -Math.PI / 2; ring.position.set(p.x, 0.13, p.z); ring.visible = false; this.scene.add(ring);
        ent.rangeRing = ring;
        this.towers[team][tier] = ent; this.structures.push(ent);
        this._createBar(ent);
      }
      const cp = corePos(team);
      const core = {
        id: this.idSeq++, kind: 'core', team, pos: V2(cp.x, cp.z), radius: 2.75, hp: 4200, maxHp: 4200,
        dead: false, invulnerable: true, barY: 9.6, model: buildCoreModel(team), name: team === 0 ? 'Dawn Core' : 'Ember Core',
        hitFlash: 0, deadAt: 0, lastHitTime: -10,
      };
      core.model.position.set(cp.x, 0, cp.z); this.scene.add(core.model);
      core.model.traverse((o) => { if (o.isMesh) o.castShadow = false; });
      this.cores[team] = core; this.structures.push(core);
      this._createBar(core);
    }
    this._refreshInvulnerability();
  }

  _refreshInvulnerability() {
    for (const team of [0, 1]) {
      const t = this.towers[team], c = this.cores[team];
      if (t.outer.invulnerable !== false) t.outer.invulnerable = false;
      const innerInv = t.outer.dead;
      if (t.inner.invulnerable !== innerInv) t.inner.invulnerable = innerInv;
      const coreInv = !t.inner.dead;
      if (c.invulnerable !== coreInv) c.invulnerable = coreInv;
      for (const s of [t.outer, t.inner, c]) if (s.barEl) this._refreshBar(s);
    }
  }

  _createBar(ent) {
    const el = document.createElement('div');
    if (ent.kind === 'hero') {
      el.className = `wbar hero team-${ent.team} ${ent.isPlayer ? 'is-player ally' : ent.team === this.player?.team ? 'ally' : 'enemy'}`;
      el.innerHTML = `<div class="wbar-top">${ent.isPlayer ? '<em class="you">YOU</em>' : ''}<span class="wlv">1</span><span class="wname">${ent.hero.name}</span></div><div class="wbar-hp"><i></i><b class="wsh"></b></div><div class="wbar-mp"><i></i></div>`;
    } else if (ent.kind === 'monster') {
      el.className = `wbar monster ${ent.buffType}`;
      el.innerHTML = `<div class="wbar-top"><span class="wlv buff">${ent.buffType === 'red' ? 'DMG' : 'CDR'}</span><span class="wname">${ent.name}</span></div><div class="wbar-hp"><i></i></div>`;
    } else {
      el.className = `wbar ${ent.kind} team-${ent.team}`;
      el.innerHTML = `<div class="wbar-top"><span class="wname">${ent.name}</span><span class="wtag"></span></div><div class="wbar-hp"><i></i><b class="wsh"></b></div>`;
    }
    this.dom.worldBars.appendChild(el);
    ent.barEl = el; ent.barFill = el.querySelector('.wbar-hp > i'); ent.barSh = el.querySelector('.wsh');
    ent.barMpFill = el.querySelector('.wbar-mp > i'); ent.barLv = el.querySelector('.wlv'); ent.barTag = el.querySelector('.wtag');
    return el;
  }

  // ------------------------------------------------------------------ heroes
  _initHeroes() {
    const rest = HEROES.filter((h) => h.id !== this.selectedHeroId).map((h) => h.id);
    const blueIds = [this.selectedHeroId, ...rest.slice(0, 4)];
    const redIds = [rest[4], ...rest.slice(0, 4)];
    const pz = 46.0;
    this._createHero(blueIds[0], 0, true, laneX(pz), pz, 0);
    ALLY_SPAWNS.forEach(([dx, z], i) => this._createHero(blueIds[i + 1], 0, false, laneX(z) + dx, z, i + 1));
    const redSpawns = [[3.9, 46.6], [-3.8, 46.0], [2.1, 49.0], [-2.2, 48.4], [0, 46.2]];
    redIds.forEach((hid, i) => { const [dx, z] = redSpawns[i]; this._createHero(hid, 1, false, laneX(-z) + dx, -z, i + 5); });
    this.blueRoster = blueIds; this.redRoster = redIds;
  }

  _createHero(heroId, team, isPlayer, x, z, slot) {
    const cfg = HERO_MAP[heroId];
    const model = buildHeroModel(heroId, { lobby: false });
    model.scale.setScalar(1.2);
    model.position.set(x, 0, z);
    const facing = V2(0, team === 0 ? -1 : 1);
    model.rotation.y = Math.atan2(facing.x, facing.y);
    model.traverse((o) => { if (o.isMesh) o.castShadow = isPlayer; });
    this.scene.add(model);
    const hero = {
      id: this.idSeq++, kind: 'hero', heroId, hero: cfg, team, isPlayer, name: cfg.name, slot,
      pos: V2(x, z), facing, radius: 0.64, level: 1, xp: 0, gold: 500, goldEarned: 500, items: [],
      kills: 0, deaths: 0, assists: 0, cs: 0, damageDealt: 0, streak: 0,
      dead: false, respawnAt: 0, deathAnim: 0, stunUntil: 0, slowUntil: 0, slowPct: 0, hasteUntil: 0, hastePct: 0,
      shield: 0, shieldUntil: 0, hot: null, channel: null, dash: null, attackCooldown: 0, attackAnim: 0, castAnim: 0,
      castLockUntil: 0, flashT: 0, cds: [0, 0, 0], cdMax: [1, 1, 1], healCd: 0, recallCd: 0,
      buffs: { redUntil: 0, blueUntil: 0 }, lastDamagedTime: -99, lastDealtTime: -99, contributors: new Map(),
      moving: false, moveInput: V2(), model, barY: 3.25, stats: {}, maxHp: 1, maxMp: 1, hp: 1, mp: 1, shopCount: 0,
      ai: {
        laneSide: [0.5, 2.4, -2.2, 1.5, -1.0, 0.0][slot % 6], retargetAt: 0, nextSkillAt: 0, shopAt: 1 + Math.random() * 2.5,
        retreat: false, strafeDir: Math.random() > 0.5 ? 1 : -1, target: null, seed: Math.random() * 6,
      },
    };
    this._recalcStats(hero, true);
    this.heroes.push(hero);
    this._createBar(hero);
    if (isPlayer) this.player = hero;
  }

  _recalcStats(hero, initial = false) {
    const b = hero.hero.base, L = hero.level - 1, s = hero.stats;
    s.maxHp = b.hp + b.hpLv * L; s.maxMp = b.mp + b.mpLv * L;
    s.attack = b.attack + b.attackLv * L; s.power = b.power + b.powerLv * L;
    s.armor = b.armor + b.armorLv * L; s.mr = b.mr + b.mrLv * L;
    s.attackSpeed = b.attackSpeed + (b.attackSpeedLv || 0) * L; s.range = b.range; s.moveSpeed = b.moveSpeed;
    s.cdr = 0; s.lifesteal = 0; s.moveSpeedPct = 0; s.mpRegen = (b.mpRegen || 2.2) + (b.mpRegen || 2.2) * 0.09 * L;
    for (const item of hero.items) {
      const st = item.stats;
      s.maxHp += st.maxHp || 0; s.maxMp += st.maxMp || 0; s.attack += st.attack || 0; s.power += st.power || 0;
      s.armor += st.armor || 0; s.mr += st.mr || 0; s.attackSpeed += st.attackSpeed || 0;
      s.cdr += st.cdr || 0; s.lifesteal += st.lifesteal || 0; s.moveSpeedPct += st.moveSpeedPct || 0;
    }
    s.moveSpeed *= 1 + s.moveSpeedPct; s.cdr = Math.min(0.4, s.cdr); s.attackSpeed = Math.min(2.7, s.attackSpeed);
    if (initial) {
      hero.maxHp = s.maxHp; hero.maxMp = s.maxMp; hero.hp = s.maxHp; hero.mp = s.maxMp;
    } else {
      const dHp = s.maxHp - hero.maxHp, dMp = s.maxMp - hero.maxMp;
      hero.maxHp = s.maxHp; hero.maxMp = s.maxMp;
      if (dHp > 0) hero.hp += dHp; if (dMp > 0) hero.mp += dMp;
      hero.hp = Math.min(hero.maxHp, hero.hp); hero.mp = Math.min(hero.maxMp, hero.mp);
    }
  }

  // ------------------------------------------------------------------ monsters
  _initMonsters() {
    for (const def of CAMP_DEFS) {
      const model = buildMonsterModel(def.type);
      model.position.set(def.x, 0, def.z);
      model.rotation.y = def.z > 0 ? Math.PI : 0;
      model.traverse((o) => { if (o.isMesh) o.castShadow = false; });
      this.scene.add(model);
      const mon = {
        id: this.idSeq++, kind: 'monster', team: -1, neutral: true, camp: def, buffType: def.type,
        pos: V2(def.x, def.z), home: V2(def.x, def.z), radius: 1.15, hp: 860, maxHp: 860, attack: 40, range: 2.9,
        attackSpeed: 0.8, moveSpeed: 4.6, attackCooldown: 0, attackAnim: 0, state: 'idle', target: null,
        dead: false, respawnAt: 0, deathAnim: 0, model, barY: 4.1, name: def.type === 'red' ? 'Infernal Golem' : 'Azure Sentinel',
        buffTypeLabel: def.type === 'red' ? 'DMG' : 'CDR', def: 18, lastProvoked: -99, facing: V2(0, 1), moving: false,
      };
      this.scene.add(model);
      this.monsters.push(mon);
      this._createBar(mon);
    }
  }
  // ------------------------------------------------------------------ UI setup
  _initUI() {
    const p = this.player, h = p.hero;
    this.dom.hudPortrait.innerHTML = heroAvatar(h, this.portraits, 'hud-avatar');
    this.dom.hudHeroName.textContent = h.name;
    this.dom.hudRole.textContent = h.role.toUpperCase();
    this.dom.heroHud.style.setProperty('--accent', h.look.accent);
    this.dom.respawnIcon.innerHTML = heroAvatar(h, this.portraits, 'respawn-avatar');
    document.querySelectorAll('[data-ic]').forEach((el) => { el.innerHTML = icon(el.dataset.ic); });
    this.skillBtns = [...document.querySelectorAll('.skill-btn')];
    for (const btn of this.skillBtns) {
      const slot = Number(btn.dataset.skill), sk = h.skills[slot];
      btn.querySelector('.skill-ic').innerHTML = icon(sk.icon);
      btn.querySelector('.skill-name').textContent = sk.name;
      btn.querySelector('.skill-cost').textContent = sk.mana;
      btn.style.setProperty('--sc', sk.color);
      btn.classList.add(`s${slot}`);
    }
    this.dom.gameHint.innerHTML = '<span class="hint-desktop">WASD move · Mouse aim · Click / Space attack · Q E R skills · F Regen · B Recall · P Shop · Tab Scores · Esc Menu</span><span class="hint-touch">Left stick to move · Right buttons to cast · Push with minions and shatter the enemy Core</span>';
    this.dom.endHero.innerHTML = heroAvatar(h, this.portraits, 'end-avatar');
    this.dom.endHero.insertAdjacentHTML('beforeend', `<div><b>${h.name}</b><span>${h.title} · ${h.role}</span></div>`);
    this.dom.scoreBlue.textContent = '0'; this.dom.scoreRed.textContent = '0';
    this.dom.minimap.width = 280; this.dom.minimap.height = 360;
    this.mm = this.dom.minimap.getContext('2d');
  }

  // ------------------------------------------------------------------ input
  _bindEvents() {
    this._on(window, 'keydown', (e) => this._onKeyDown(e));
    this._on(window, 'keyup', (e) => this._onKeyUp(e));
    this._on(window, 'blur', () => { this.keys.clear(); this._resetJoystick(); });
    this._on(window, 'pointerdown', (e) => { if (e.pointerType === 'touch') this.touchMode = true; }, true);
    this._on(this.canvas, 'pointermove', (e) => this._onPointerMove(e));
    this._on(this.canvas, 'pointerdown', (e) => this._onCanvasDown(e));
    this._on(this.canvas, 'contextmenu', (e) => e.preventDefault());

    const jd = this.dom.joystick;
    this._on(jd, 'pointerdown', (e) => {
      if (this.modal || this.ended) return;
      e.preventDefault();
      const r = jd.getBoundingClientRect();
      this.joy.cx = r.left + r.width / 2; this.joy.cy = r.top + r.height / 2; this.joy.radius = r.width * 0.34;
      this.joy.id = e.pointerId; this.joy.active = true;
      try { jd.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      this._joyMove(e);
    });
    this._on(jd, 'pointermove', (e) => { if (this.joy.active && e.pointerId === this.joy.id) { e.preventDefault(); this._joyMove(e); } });
    const joyEnd = (e) => { if (e.pointerId === this.joy.id) this._resetJoystick(); };
    this._on(jd, 'pointerup', joyEnd); this._on(jd, 'pointercancel', joyEnd);

    for (const btn of this.skillBtns) {
      this._on(btn, 'pointerdown', (e) => {
        e.preventDefault(); if (this.modal || this.ended) return;
        this.playerCast(Number(btn.dataset.skill), e.pointerType === 'touch' || this.touchMode);
      });
    }
    this._on(this.dom.btnAttack, 'pointerdown', (e) => { e.preventDefault(); if (this.modal || this.ended) return; this.playerBasicAttack(true, e.pointerType === 'touch' || this.touchMode); });
    this._on(this.dom.btnHeal, 'pointerdown', (e) => { e.preventDefault(); if (this.modal || this.ended) return; this.playerHeal(); });
    this._on(this.dom.btnRecall, 'pointerdown', (e) => { e.preventDefault(); if (this.modal || this.ended) return; this.playerRecall(); });

    this._on(this.dom.btnPause, 'click', () => { if (!this.modal && !this.ended) this.openModal('pause'); });
    this._on(this.dom.btnShop, 'click', () => { if (!this.modal && !this.ended) this.openModal('shop'); });
    this._on(this.dom.btnScoreToggle, 'click', () => {
      if (this.ended) return;
      if (this.modal === 'score') { this.scoreTab = false; this.closeModal(); }
      else if (!this.modal) { this.scoreTab = false; this.openModal('score'); }
    });
    this._on(this.dom.btnPauseResume, 'click', () => this.closeModal());
    this._on(this.dom.btnPauseSurrender, 'click', () => { if (this.ended) return; this.closeModal(); this._endMatch(enemyOf(this.player.team), 'surrender'); });
    this._on(this.dom.btnPauseQuit, 'click', () => this.onExit?.());
    this._on(this.dom.shopClose, 'click', () => this.closeModal());
    this._on(this.dom.scoreClose, 'click', () => this.closeModal());
    this._on(this.dom.endAgain, 'click', () => this.onRematch?.());
    this._on(this.dom.endLobby, 'click', () => this.onExit?.());
    this._on(this.dom.shopGrid, 'click', (e) => {
      const b = e.target.closest('[data-buy]'); if (b && !b.disabled) this._buyPlayerItem(b.dataset.buy);
    });
  }

  _onKeyDown(e) {
    if (!this.active) return;
    const code = e.code;
    if (code === 'Escape') {
      e.preventDefault();
      if (this.ended) return;
      if (this.modal) this.closeModal(); else this.openModal('pause');
      return;
    }
    if (this.ended) return;
    if (code === 'Tab') {
      e.preventDefault();
      if (this.modal === 'score' || this.modal) return;
      this.scoreTab = true; this.openModal('score'); return;
    }
    if (this.modal) return;
    switch (code) {
      case 'KeyQ': case 'Digit1': if (!e.repeat) this.playerCast(0, false); e.preventDefault(); return;
      case 'KeyE': case 'Digit2': if (!e.repeat) this.playerCast(1, false); e.preventDefault(); return;
      case 'KeyR': case 'Digit3': if (!e.repeat) this.playerCast(2, false); e.preventDefault(); return;
      case 'Space': e.preventDefault(); if (!e.repeat) this.playerBasicAttack(true, false); return;
      case 'KeyF': if (!e.repeat) this.playerHeal(); return;
      case 'KeyB': if (!e.repeat) this.playerRecall(); return;
      case 'KeyP': case 'KeyV': if (!e.repeat) this.openModal('shop'); return;
    }
    this.keys.add(code);
  }

  _onKeyUp(e) {
    this.keys.delete(e.code);
    if (e.code === 'Tab' && this.scoreTab && this.modal === 'score') { this.scoreTab = false; this.closeModal(); }
  }

  _onPointerMove(e) {
    if (e.pointerType !== 'mouse') return;
    this.touchMode = false;
    const r = this.canvas.getBoundingClientRect();
    this.mouseNDC.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    this.mouseNDC.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    this._updateAimFromMouse();
  }

  _onCanvasDown(e) {
    if (this.modal || this.ended) return;
    if (e.pointerType === 'mouse' && e.button === 0) {
      const r = this.canvas.getBoundingClientRect();
      this.mouseNDC.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      this.mouseNDC.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      this._updateAimFromMouse();
      this.playerBasicAttack(true, false);
    }
  }

  _updateAimFromMouse() {
    this.raycaster.setFromCamera(this.mouseNDC, this.camera);
    const hit = this.raycaster.ray.intersectPlane(this.groundPlane, this._v);
    if (hit) { this.aim.x = clamp(hit.x, WORLD.minX, WORLD.maxX); this.aim.y = clamp(hit.z, WORLD.minZ, WORLD.maxZ); }
  }

  _joyMove(e) {
    let dx = e.clientX - this.joy.cx, dy = e.clientY - this.joy.cy;
    const len = Math.hypot(dx, dy), max = this.joy.radius || 40;
    if (len > max) { dx *= max / len; dy *= max / len; }
    this.joy.x = dx / max; this.joy.y = dy / max;
    this.dom.joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  }

  _resetJoystick() {
    this.joy.x = 0; this.joy.y = 0; this.joy.active = false; this.joy.id = null;
    if (this.dom.joyKnob) this.dom.joyKnob.style.transform = 'translate(0px, 0px)';
  }

  _playerInput() {
    let x = 0, z = 0; const k = this.keys;
    if (k.has('KeyW') || k.has('ArrowUp')) z -= 1;
    if (k.has('KeyS') || k.has('ArrowDown')) z += 1;
    if (k.has('KeyA') || k.has('ArrowLeft')) x -= 1;
    if (k.has('KeyD') || k.has('ArrowRight')) x += 1;
    if (Math.hypot(this.joy.x, this.joy.y) > 0.14) { x += this.joy.x; z += this.joy.y; }
    const len = Math.hypot(x, z);
    if (len > 1) { x /= len; z /= len; }
    return { x, z, len: Math.min(1, len) };
  }
  // ======================================================================
  //  CORE HELPERS — distances, targeting, floating text, bars, damage
  // ======================================================================
  _dist(ax, az, bx, bz) { return Math.hypot(ax - bx, az - bz); }

  _nearPlayer(x, z, r = 28) {
    return !!this.player && this._dist(x, z, this.player.pos.x, this.player.pos.y) <= r;
  }

  _fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  _enemyHeroes(team) {
    const out = [];
    for (const h of this.heroes) if (h.team !== team && !h.dead) out.push(h);
    return out;
  }

  _allyHeroes(team, includeDead = false) {
    const out = [];
    for (const h of this.heroes) if (h.team === team && (includeDead || !h.dead)) out.push(h);
    return out;
  }

  /** Enemies of `team` (heroes, minions, jungle monsters) inside/near a circle. */
  _skillVictims(team, x, z, radius, out = []) {
    out.length = 0;
    const hit = (v) => this._dist(v.pos.x, v.pos.y, x, z) <= radius + (v.radius || 0) * 0.5;
    for (const h of this.heroes) if (h.team !== team && !h.dead && hit(h)) out.push(h);
    for (const m of this.minions) if (m.team !== team && !m.dead && hit(m)) out.push(m);
    for (const m of this.monsters) if (!m.dead && hit(m)) out.push(m);
    return out;
  }

  /** Pick the most relevant enemy near a point for bots / auto-aim. */
  _nearestEnemy(hero, x, z, maxRange, opts = {}) {
    const { structures = true, monsters = true, minions = true, heroes = true, fromPos = false } = opts;
    let best = null, bestD = maxRange;
    const test = (e, rx, rz) => {
      if (!e || e.dead) return;
      const d = this._dist(rx, rz, x, z);
      if (d < bestD) { bestD = d; best = e; }
    };
    if (heroes) for (const h of this.heroes) if (h.team !== hero.team && !h.dead) test(h, fromPos ? hero.pos.x : h.pos.x, fromPos ? hero.pos.y : h.pos.y);
    if (minions) for (const m of this.minions) if (m.team !== hero.team && !m.dead) test(m, fromPos ? hero.pos.x : m.pos.x, fromPos ? hero.pos.y : m.pos.z);
    if (monsters) for (const m of this.monsters) if (!m.dead) test(m, fromPos ? hero.pos.x : m.pos.x, fromPos ? hero.pos.y : m.pos.z);
    if (structures) for (const s of this.structures) {
      if (s.team === hero.team || s.dead || s.invulnerable) continue;
      test(s, fromPos ? hero.pos.x : s.pos.x, fromPos ? hero.pos.y : s.pos.z);
    }
    return best;
  }

  _colDist(ent, x, z) {
    const ex = ent.kind === 'hero' ? ent.pos.x : ent.pos.x;
    const ez = ent.kind === 'hero' ? ent.pos.y : ent.pos.z;
    return this._dist(ex, ez, x, z);
  }

  // ------------------------------------------------------------------ floats
  _floatText(x, y, z, text, cls = 'phys') {
    if (!this.floatPool || !this.floatPool.length) return;
    let slot = this.floatPool.find((f) => !f.busy);
    if (!slot) {
      slot = this.floatPool[0];
      for (const f of this.floatPool) if (f.born < slot.born) slot = f;
    }
    slot.busy = true; slot.born = this.time;
    slot.x = x; slot.y = y; slot.z = z;
    slot.life = (cls === 'big' || cls === 'info' || cls === 'immune') ? 1.2 : 0.92;
    slot.rise = cls === 'gold' ? 26 : 42;
    slot.el.className = `float-num ${cls}`;
    slot.el.textContent = text;
    slot.el.style.opacity = '0';
  }

  _updateFloats() {
    if (!this.floatPool) return;
    const w = this.viewW || window.innerWidth, h = this.viewH || window.innerHeight;
    const pv = this._pv || (this._pv = new THREE.Vector3());
    for (const f of this.floatPool) {
      if (!f.busy) { if (f.el.style.opacity !== '0') f.el.style.opacity = '0'; continue; }
      const age = this.time - f.born;
      if (age >= f.life) { f.busy = false; f.el.style.opacity = '0'; continue; }
      pv.set(f.x, f.y, f.z).project(this.camera);
      if (pv.z > 1 || pv.z < -1) { f.el.style.opacity = '0'; continue; }
      const sx = (pv.x * 0.5 + 0.5) * w, sy = (-pv.y * 0.5 + 0.5) * h - age * f.rise;
      const pop = age < 0.12 ? 0.72 + (age / 0.12) * 0.46 : 1.18 - Math.min(1, (age - 0.12) / 0.2) * 0.18;
      const alpha = age > f.life * 0.65 ? 1 - (age - f.life * 0.65) / (f.life * 0.35) : Math.min(1, age / 0.06 + 0.3);
      f.el.style.left = `${sx}px`; f.el.style.top = `${sy}px`;
      f.el.style.opacity = String(Math.max(0, alpha));
      f.el.style.transform = `translate(-50%, -50%) scale(${pop.toFixed(3)})`;
    }
  }

  // ------------------------------------------------------------------ bars
  _refreshBar(ent) {
    if (!ent || !ent.barEl) return;
    const pct = clamp(ent.hp / ent.maxHp, 0, 1) * 100;
    if (ent.barFill) ent.barFill.style.width = `${pct}%`;
    if (ent.kind === 'hero') {
      if (ent.barSh) ent.barSh.style.width = `${clamp(ent.shield / ent.maxHp, 0, 1) * 100}%`;
      if (ent.barMpFill) ent.barMpFill.style.width = `${clamp(ent.mp / ent.maxMp, 0, 1) * 100}%`;
      if (ent.barLv) ent.barLv.textContent = String(ent.level);
    } else if (ent.kind === 'tower' || ent.kind === 'core') {
      if (ent.barTag) {
        ent.barTag.textContent = ent.invulnerable ? 'SHIELDED' : '';
        ent.barTag.classList.toggle('shield', !!ent.invulnerable);
      }
    }
  }

  _projectBar(el, x, y, z) {
    const w = this.viewW || window.innerWidth, h = this.viewH || window.innerHeight;
    const pv = this._pv || (this._pv = new THREE.Vector3());
    pv.set(x, y, z).project(this.camera);
    if (pv.z > 1 || pv.z < -1 || pv.x < -1.12 || pv.x > 1.12 || pv.y < -1.12 || pv.y > 1.12) {
      el.classList.add('hidden'); return;
    }
    el.classList.remove('hidden');
    el.style.left = `${(pv.x * 0.5 + 0.5) * w}px`;
    el.style.top = `${(-pv.y * 0.5 + 0.5) * h}px`;
  }

  _updateBars() {
    const p = this.player; if (!p) return;
    const px = p.pos.x, pz = p.pos.y;
    for (const h of this.heroes) {
      if (!h.barEl) continue;
      if (h.dead) { h.barEl.classList.add('hidden'); continue; }
      if (!h.isPlayer && h.team !== p.team) {
        const d = this._dist(h.pos.x, h.pos.y, px, pz);
        if (d > 23 && this.time - h.lastDamagedTime > 5 && this.time - h.lastDealtTime > 5) { h.barEl.classList.add('hidden'); continue; }
      }
      this._projectBar(h.barEl, h.pos.x, h.barY, h.pos.y);
      h.barEl.style.opacity = h.team !== p.team ? '0.95' : '1';
    }
    for (const m of this.minions) {
      if (!m.barEl) continue;
      if (m.dead) { m.barEl.classList.add('hidden'); continue; }
      this._projectBar(m.barEl, m.pos.x, 2.35, m.pos.z);
    }
    for (const s of this.structures) {
      if (!s.barEl) continue;
      if (s.dead) { s.barEl.classList.add('hidden'); continue; }
      this._projectBar(s.barEl, s.pos.x, s.barY, s.pos.z);
      if (s.kind === 'tower' && s.rangeRing) {
        s.rangeRing.visible = !p.dead && this._dist(s.pos.x, s.pos.y, px, pz) < s.range + 2.5;
      }
    }
    for (const m of this.monsters) {
      if (!m.barEl) continue;
      if (m.dead) { m.barEl.classList.add('hidden'); continue; }
      if (this._dist(m.pos.x, m.pos.y, px, pz) > 34 && m.state !== 'combat') { m.barEl.classList.add('hidden'); continue; }
      this._projectBar(m.barEl, m.pos.x, m.barY, m.pos.y);
    }
  }

  // ------------------------------------------------------------------ feed & announcements
  _announce(main, sub, kind = 'gold', dur = 2.3) {
    this.announce.queue.push({ main, sub, kind, dur });
    if (this.announce.queue.length > 4) this.announce.queue.shift();
  }

  _updateAnnounce() {
    const a = this.announce, el = this.dom.announce;
    if (!el) return;
    if (a.cur && this.time >= a.cur.until) { a.cur = null; el.classList.remove('show'); }
    if (!a.cur && a.queue.length) {
      const n = a.queue.shift();
      a.cur = { ...n, start: this.time, until: this.time + n.dur };
      this.dom.announceMain.textContent = n.main;
      this.dom.announceSub.textContent = n.sub || '';
      el.classList.remove('blue', 'red', 'gold');
      el.classList.add('show', n.kind || 'gold');
      this.audio?.sfx('announce', { vol: 0.8 });
    }
    if (a.cur && a.cur.start === this.time) { /* started this frame */ }
  }

  _feed(html, cls = 'gold', dur = 5) {
    const el = document.createElement('div');
    el.className = `feed-item ${cls}`;
    el.innerHTML = html;
    this.dom.killFeed.prepend(el);
    this.feedEls.push({ el, until: this.time + dur, outAt: 0 });
    while (this.feedEls.length > 5) {
      const old = this.feedEls.shift();
      old.el.remove();
    }
  }

  _updateFeed() {
    for (let i = this.feedEls.length - 1; i >= 0; i--) {
      const f = this.feedEls[i];
      if (!f.outAt && this.time >= f.until) { f.outAt = this.time + 0.42; f.el.classList.add('out'); }
      if (f.outAt && this.time >= f.outAt) { f.el.remove(); this.feedEls.splice(i, 1); }
    }
  }

  // ------------------------------------------------------------------ rewards
  _grantGold(hero, amt, show = false) {
    if (!hero || hero.dead || amt <= 0) return;
    hero.gold += amt; hero.goldEarned += amt;
    if (show) this._floatText(hero.pos.x, 3.3, hero.pos.y, `+${Math.round(amt)}`, 'gold');
  }

  _grantXp(hero, amt) {
    if (!hero || hero.dead || amt <= 0 || hero.level >= 15) return;
    hero.xp += amt;
    let leveled = false;
    while (hero.level < 15 && hero.xp >= heroNeedXp(hero.level)) {
      hero.xp -= heroNeedXp(hero.level);
      hero.level++; leveled = true;
    }
    if (hero.level >= 15) hero.xp = 0;
    if (leveled) {
      this._recalcStats(hero);
      if (!hero.dead) {
        hero.hp = Math.min(hero.maxHp, hero.hp + hero.maxHp * 0.16);
        hero.mp = Math.min(hero.maxMp, hero.mp + hero.maxMp * 0.16);
      }
      this._floatText(hero.pos.x, 3.7, hero.pos.y, `LEVEL ${hero.level}`, 'big');
      if (hero.isPlayer) {
        this.audio?.sfx('levelup');
        if (hero.level === 4) this._announce('ULTIMATE UNLOCKED', `${hero.hero.skills[2].name} is ready to cast`, 'gold');
      } else if (hero.team === this.player.team) this.audio?.sfx('levelup', { vol: 0.22 });
      this._refreshBar(hero);
    }
  }

  _healEntity(ent, amount, source = null, opts = {}) {
    if (!ent || ent.dead || ent.kind !== 'hero' || amount <= 0) return 0;
    const before = ent.hp;
    ent.hp = Math.min(ent.maxHp, ent.hp + amount);
    const healed = ent.hp - before;
    if (healed > 0.8 && !opts.silent) this._floatText(ent.pos.x, 3.3, ent.pos.y, `+${Math.round(healed)}`, 'heal');
    if (healed > 0) this._refreshBar(ent);
    return healed;
  }

  _applyShield(hero, amount, dur = 4) {
    if (!hero || hero.dead || amount <= 0) return;
    hero.shield = Math.min(hero.maxHp * 0.8, hero.shield + amount);
    hero.shieldUntil = Math.max(hero.shieldUntil || 0, this.time + dur);
    if (hero.isPlayer || hero.shield >= 1) this._floatText(hero.pos.x, 3.5, hero.pos.y, `+${Math.round(amount)} SHIELD`, 'shield');
    this._refreshBar(hero);
  }

  _applySlow(v, pct, dur) {
    if (!v || v.dead || (v.kind !== 'hero' && v.kind !== 'monster')) return;
    if (v.slowUntil > this.time) v.slowPct = Math.max(v.slowPct, pct); else v.slowPct = pct;
    v.slowUntil = Math.max(v.slowUntil, this.time + dur);
  }

  _applyStun(v, dur) {
    if (!v || v.dead || (v.kind !== 'hero' && v.kind !== 'monster')) return;
    v.stunUntil = Math.max(v.stunUntil || 0, this.time + dur);
    if (v.kind === 'hero') {
      if (v.channel) { this._interruptChannel(v); v.channel = null; }
      if (v.isPlayer) this._floatText(v.pos.x, 3.7, v.pos.y, 'STUNNED', 'info');
    }
  }

  _interruptChannel(hero) {
    if (!hero.channel) return;
    hero.channel = null;
    if (hero.isPlayer) this._floatText(hero.pos.x, 3.6, hero.pos.y, 'Interrupted', 'info');
  }

  // ------------------------------------------------------------------ damage & death
  _mitigate(target, amount, type) {
    let def = 0;
    if (target.kind === 'hero') def = type === 'magic' ? target.stats.mr : target.stats.armor;
    else if (target.kind === 'tower' || target.kind === 'core') def = type === 'magic' ? 20 : 30;
    else if (target.kind === 'minion') def = 10;
    else if (target.kind === 'monster') def = 12;
    return amount * (100 / (100 + Math.max(0, def)));
  }

  _dealDamage(target, amount, type = 'physical', source = null, opts = {}) {
    if (!target || target.dead || amount <= 0) return 0;
    if (target.kind === 'tower' || target.kind === 'core') {
      if (target.invulnerable) {
        if (opts.forceFloat || source?.isPlayer) this._floatText(target.pos.x, 4.6, target.pos.z, 'SHIELDED', 'immune');
        return 0;
      }
    }
    if (target.kind === 'hero' && target.invulnUntil && this.time < target.invulnUntil) return 0;

    let raw = amount;
    if (source && source.kind === 'hero' && source.buffs.redUntil > this.time) raw *= 1.22;
    const final = this._mitigate(target, raw, type);

    let remaining = final;
    let absorbed = 0;
    if (target.kind === 'hero' && target.shield > 0 && target.shieldUntil > this.time) {
      absorbed = Math.min(target.shield, remaining);
      target.shield -= absorbed; remaining -= absorbed;
    }
    const dealt = remaining;
    target.hp = Math.max(0, target.hp - dealt);
    target.lastDamagedTime = this.time;
    target.hitFlash = 0.14;

    if (target.kind === 'hero') {
      if (source && source.kind === 'hero') target.contributors.set(source.id, this.time);
      if (target.channel) this._interruptChannel(target);
      // enemy tower retaliation: attacking an enemy hero near their tower draws tower aggro
      if (source && source.kind === 'hero' && source.team !== target.team) {
        for (const s of this.structures) {
          if (s.kind !== 'tower' || s.team !== target.team || s.dead) continue;
          if (this._dist(s.pos.x, s.pos.y, source.pos.x, source.pos.y) <= s.range) {
            s.forcedTarget = source; s.forcedUntil = this.time + 2.2;
          }
        }
      }
    }
    if (target.kind === 'monster' && source && source.kind === 'hero') {
      target.state = 'combat'; target.target = source; target.lastProvoked = this.time;
    }
    if (source && source.kind === 'hero') {
      source.damageDealt += dealt;
      source.lastDealtTime = this.time;
      if (opts.basic && source.stats.lifesteal > 0 && dealt > 0) {
        this._healEntity(source, dealt * source.stats.lifesteal, source, { silent: dealt * source.stats.lifesteal < 4 });
      }
    }

    // floating combat text
    if (dealt >= 1 && (opts.floatAlways || source?.isPlayer || target.isPlayer)) {
      const cls = target.isPlayer ? 'player-hit' : (type === 'magic' ? 'magic' : 'phys');
      const txt = String(Math.round(dealt));
      if (dealt >= 1) this._floatText(target.pos.x + (Math.random() - 0.5) * 0.6, (target.barY ? Math.min(target.barY * 0.72, 3.2) : 2.4), target.kind === 'hero' ? target.pos.y : target.pos.z, txt, cls);
    } else if (absorbed >= 1 && (source?.isPlayer || target.isPlayer)) {
      this._floatText(target.pos.x, 3.2, target.pos.y, 'ABSORBED', 'shield');
    }

    if (target.hp <= 0) this._killEntity(target, source);
    else if (target.barEl) this._refreshBar(target);
    return dealt;
  }

  _killEntity(ent, source) {
    if (!ent || ent.dead) return;
    if (ent.kind === 'hero') this._onHeroDeath(ent, source);
    else if (ent.kind === 'minion') this._onMinionDeath(ent, source);
    else if (ent.kind === 'monster') this._onMonsterDeath(ent, source);
    else if (ent.kind === 'tower' || ent.kind === 'core') this._onStructureDeath(ent, source);
  }

  _onHeroDeath(hero, source) {
    if (hero.dead) return;
    hero.dead = true; hero.hp = 0; hero.shield = 0; hero.shieldUntil = 0;
    hero.deathAt = this.time; hero.deathAnim = 0; hero.deaths++;
    hero.respawnAt = this.time + heroRespawnTime(hero.level);
    hero.channel = null; hero.dash = null; hero.hot = null; hero.chase = null;
    hero.attackAnim = 0; hero.castAnim = 0; hero.moving = false; hero.moveInput.set(0, 0);
    hero.lastDamagedTime = this.time;
    const enemyTeam = enemyOf(hero.team);

    let killer = source && source.kind === 'hero' && source.team === enemyTeam ? source : null;
    if (!killer) {
      let best = null, bestT = -1e9;
      for (const h of this.heroes) {
        if (h.team !== enemyTeam || h.dead) continue;
        const t = hero.contributors.get(h.id);
        if (t !== undefined && t > bestT) { bestT = t; best = h; }
      }
      if (best && this.time - bestT < 8) killer = best;
    }
    const ownStreak = hero.streak;
    hero.streak = 0;

    if (killer) {
      killer.kills++; killer.streak++;
      const bounty = 150 + hero.level * 10 + Math.min(160, ownStreak * 28);
      this._grantGold(killer, bounty, false);
      this._grantXp(killer, 110 + hero.level * 22);
      this._floatText(killer.pos.x, 3.5, killer.pos.y, `+${bounty}`, 'gold');
      if (killer.streak === 3 || killer.streak === 5 || killer.streak === 8 || killer.streak === 12) {
        const word = killer.streak >= 12 ? 'LEGENDARY' : killer.streak >= 8 ? 'UNSTOPPABLE' : killer.streak >= 5 ? 'RAMPAGE' : 'DOMINATING';
        this._announce(`${killer.name} IS ${word}!`, `${killer.streak} kill streak`, killer.team === 0 ? 'blue' : 'red');
      }
    }
    for (const h of this.heroes) {
      if (h === killer || h.dead || h.team !== enemyTeam) continue;
      const t = hero.contributors.get(h.id);
      if (t !== undefined && this.time - t < 8) {
        h.assists++;
        this._grantGold(h, 65, false);
        this._grantXp(h, 55);
      }
    }
    this.teamKills[enemyTeam]++;

    if (!this.firstBlood) {
      this.firstBlood = true;
      this._announce('FIRST BLOOD', `${killer ? killer.name : 'The hunt'} draws first blood`, 'gold', 2.6);
    } else if (hero.isPlayer) {
      this._announce('YOU HAVE BEEN SLAIN', `${killer ? killer.name : 'The enemy'} claims your bounty`, 'red', 2.2);
    } else if (killer && killer.isPlayer) {
      this._announce('ENEMY SLAIN', `${hero.name} has fallen`, 'gold', 1.9);
    }

    const kCol = killer ? (killer.team === 0 ? '#8fdcff' : '#ff9d92') : '#ffe6a3';
    const vCol = hero.team === 0 ? '#8fdcff' : '#ff9d92';
    this._feed(`${killer ? `<b style="color:${kCol}">${killer.name}</b>` : '<b>Minions</b>'} <span class="f-ic">${icon('sword')}</span> <b style="color:${vCol}">${hero.name}</b>`, (killer?.isPlayer || hero.isPlayer) ? 'you' : (killer ? (killer.team === 0 ? 'blue' : 'red') : 'gold'));

    this.audio?.sfx(hero.isPlayer ? 'death' : 'kill', { vol: hero.isPlayer ? 1 : 0.5 });
    this.shake = Math.max(this.shake, hero.isPlayer ? 0.55 : 0.12);
    if (hero.isPlayer) {
      this.dom.respawnTip.textContent = TIPS[Math.floor(Math.random() * TIPS.length)];
    }
    this._refreshBar(hero);
  }

  _onMinionDeath(m, source) {
    if (m.dead) return;
    m.dead = true; m.hp = 0;
    if (m.barEl && m.barEl.parentNode) m.barEl.remove();
    m.barEl = null;
    this.scene.remove(m.model);
    disposeObject(m.model);
    const gold = m.type === 'siege' ? 62 : m.type === 'ranged' ? 36 : 44;
    const xp = m.type === 'siege' ? 64 : m.type === 'ranged' ? 38 : 48;
    if (source && source.kind === 'hero') {
      source.cs++;
      this._grantGold(source, gold, false);
      this._grantXp(source, xp);
      if (source.isPlayer) this._floatText(m.pos.x, 2.0, m.pos.z, `+${gold}`, 'gold');
    } else if (source && source.owner && source.owner.kind === 'hero') {
      source.owner.cs++;
      this._grantGold(source.owner, gold, false);
      this._grantXp(source.owner, xp);
    }
    // nearby allied heroes share a little experience
    for (const h of this.heroes) {
      if (h.dead || h.team !== enemyOf(m.team)) continue;
      if (h === source) continue;
      if (this._dist(h.pos.x, h.pos.y, m.pos.x, m.pos.z) < 7.5) this._grantXp(h, xp * 0.35);
    }
  }

  _onMonsterDeath(mon, source) {
    if (mon.dead) return;
    mon.dead = true; mon.hp = 0; mon.state = 'dead'; mon.target = null;
    mon.respawnAt = this.time + 36; mon.deathAnim = 0;
    const killer = source && source.kind === 'hero' ? source : null;
    if (killer) {
      this._grantGold(killer, 90, false);
      this._grantXp(killer, 130);
      this._floatText(killer.pos.x, 3.3, killer.pos.y, '+90', 'gold');
      if (mon.buffType === 'red') {
        killer.buffs.redUntil = this.time + 48;
        this._floatText(killer.pos.x, 4.2, killer.pos.y, 'RED BUFF', 'big');
      } else {
        killer.buffs.blueUntil = this.time + 48;
        killer.mp = Math.min(killer.maxMp, killer.mp + killer.maxMp * 0.3);
        this._floatText(killer.pos.x, 4.2, killer.pos.y, 'BLUE BUFF', 'magic');
      }
      const col = killer.team === 0 ? '#8fdcff' : '#ff9d92';
      this._feed(`<b style="color:${col}">${killer.name}</b> <span class="f-ic">${icon('boom')}</span> ${mon.name}`, killer.isPlayer ? 'you' : 'gold');
    }
    this.audio?.sfx('kill', { vol: 0.35 });
    if (mon.barEl) { mon.barEl.classList.add('hidden'); this._refreshBar(mon); }
  }

  _onStructureDeath(s, source) {
    if (s.dead) return;
    s.dead = true; s.hp = 0; s.deadAt = this.time; s.forcedTarget = null; s.invulnerable = false;
    if (s.kind === 'tower') setTowerDestroyed(s.model, true);
    else setCoreDestroyed(s.model, true);
    if (s.rangeRing) s.rangeRing.visible = false;
    const mine = s.team === this.player.team;
    if (source && source.kind === 'hero' && s.kind === 'tower') {
      this._grantGold(source, 170, false);
      this._grantXp(source, 100);
    }
    this.audio?.sfx('tower', { vol: mine ? 0.9 : 0.75 });
    this.shake = Math.max(this.shake, s.kind === 'core' ? 1.2 : 0.8);
    if (s.kind === 'tower') {
      this._announce(mine ? 'ALLIED TOWER DESTROYED' : 'TOWER DESTROYED', mine ? `${s.name} has fallen — defend your base!` : `Enemy ${s.name.toLowerCase()} shattered`, mine ? 'red' : 'blue', 2.1);
      this._feed(`${icon('flag')} ${s.team === 0 ? 'Dawn' : 'Ember'} ${s.name.toLowerCase()} destroyed`, mine ? 'red' : 'blue');
      this._refreshInvulnerability();
    } else {
      this._announce(s.team === 0 ? 'DAWN CORE SHATTERED' : 'EMBER CORE SHATTERED', s.team === 0 ? 'The Ember legion claims victory' : 'Victory for the Dawn!', s.team === 0 ? 'red' : 'blue');
      this._refreshBar(s);
      this._endMatch(enemyOf(s.team), 'core');
    }
  }
  // __ARENA_CHUNK5__
}
