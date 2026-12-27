// ---------------------------------------------------------------------------
// Dawnverse — 5v5 Brawl arena: simulation, rendering, input and HUD.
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
const ALLY_SPAWNS = [[-4.1, 41.0], [3.9, 40.4], [-2.0, 43.4], [2.3, 42.8]];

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
    this.hasMouseAim = false;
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
    if (this.player) this.aim.set(this.player.pos.x, this.player.pos.y - 6);
    this._initMonsters();
    this._initAimIndicator();
    this._initFloatPool();
    this._initUI();
    this._bindEvents();
    try {
      const coarse = window.matchMedia?.('(pointer: coarse)').matches;
      if (coarse || (navigator.maxTouchPoints || 0) > 0) this._setTouchMode(true);
    } catch { /* ignore */ }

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

  _setTouchMode(on) {
    this.touchMode = !!on;
    document.body.classList.toggle('touch-mode', !!on);
  }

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
    for (const p of this.projectiles) this.scene.remove(p.group);
    for (const z of this.zones) this.scene.remove(z.group);
    for (const f of this.floatPool) f.el.remove();
    this.dom.killFeed.innerHTML = '';
    this.feedEls = [];
    for (const el of [this.dom.modalPause, this.dom.modalShop, this.dom.modalScore, this.dom.modalEnd]) el?.classList.remove('show');
    this.dom.respawnOverlay?.classList.remove('show');
    this.dom.channelBar?.classList.remove('show');
    this.dom.announce?.classList.remove('show');
    this.aimIndicator?.parent?.remove(this.aimIndicator);
    document.body.classList.remove('touch-mode');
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
      const innerInv = !t.outer.dead;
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
    const pz = 41.0;
    this._createHero(blueIds[0], 0, true, laneX(pz), pz, 0);
    ALLY_SPAWNS.forEach(([dx, z], i) => this._createHero(blueIds[i + 1], 0, false, laneX(z) + dx, z, i + 1));
    const redSpawns = [[3.9, 41.6], [-3.8, 41.0], [2.1, 44.0], [-2.2, 43.4], [0, 41.2]];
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
    this._on(window, 'pointerdown', (e) => { if (e.pointerType === 'touch') this._setTouchMode(true); }, true);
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
    if (this.touchMode) this._setTouchMode(false);
    this.hasMouseAim = true;
    const r = this.canvas.getBoundingClientRect();
    this.mouseNDC.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    this.mouseNDC.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    this._updateAimFromMouse();
  }

  _onCanvasDown(e) {
    if (this.modal || this.ended) return;
    if (e.pointerType === 'mouse' && e.button === 0) {
      this.hasMouseAim = true;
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
    const test = (e) => {
      if (!e || e.dead) return;
      if (e.kind === 'hero' && e.invulnUntil > this.time) return;
      const d = this._dist(x, z, e.pos.x, e.pos.y);
      if (d < bestD) { bestD = d; best = e; }
    };
    if (heroes) for (const h of this.heroes) if (h.team !== hero.team) test(h);
    if (minions) for (const m of this.minions) if (m.team !== hero.team) test(m);
    if (monsters) for (const m of this.monsters) test(m);
    if (structures) for (const s of this.structures) {
      if (s.team === hero.team || s.invulnerable) continue;
      test(s);
    }
    return best;
  }

  _colDist(ent, x, z) {
    const ex = ent.kind === 'hero' ? ent.pos.x : ent.pos.x;
    const ez = ent.kind === 'hero' ? ent.pos.y : ent.pos.y;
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
      this._projectBar(m.barEl, m.pos.x, 2.35, m.pos.y);
    }
    for (const s of this.structures) {
      if (!s.barEl) continue;
      if (s.dead) { s.barEl.classList.add('hidden'); continue; }
      this._projectBar(s.barEl, s.pos.x, s.barY, s.pos.y);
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
        if (opts.forceFloat || source?.isPlayer) this._floatText(target.pos.x, 4.6, target.pos.y, 'SHIELDED', 'immune');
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
      if (dealt >= 1) this._floatText(target.pos.x + (Math.random() - 0.5) * 0.6, (target.barY ? Math.min(target.barY * 0.72, 3.2) : 2.4), target.kind === 'hero' ? target.pos.y : target.pos.y, txt, cls);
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
      const underdog = killer.level < hero.level - 1;
      const bounty = Math.round((110 + hero.level * 6 + Math.min(90, ownStreak * 18)) * (underdog ? 1.3 : 1));
      this._grantGold(killer, bounty, false);
      this._grantXp(killer, 68 + hero.level * 12);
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
        this._grantGold(h, 45, false);
        this._grantXp(h, 38);
      }
    }
    // comeback experience: the fallen hero's team gets a small share so leads stay contestable
    const comebackXp = 24 + hero.level * 4;
    for (const h of this.heroes) {
      if (h === hero || h.dead || h.team !== hero.team) continue;
      this._grantXp(h, comebackXp);
      this._grantGold(h, 18, false);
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
      if (source.isPlayer) this._floatText(m.pos.x, 2.0, m.pos.y, `+${gold}`, 'gold');
    } else if (source && source.owner && source.owner.kind === 'hero') {
      source.owner.cs++;
      this._grantGold(source.owner, gold, false);
      this._grantXp(source.owner, xp);
    }
    // nearby allied heroes share a little experience
    for (const h of this.heroes) {
      if (h.dead || h.team !== enemyOf(m.team)) continue;
      if (h === source) continue;
      if (this._dist(h.pos.x, h.pos.y, m.pos.x, m.pos.y) < 7.5) this._grantXp(h, xp * 0.35);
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
  // ======================================================================
  //  ABILITIES, PROJECTILES, ZONES, DASHES
  // ======================================================================
  _castFail(hero, msg) {
    if (!hero.isPlayer) return;
    this._floatText(hero.pos.x, 3.7, hero.pos.y, msg, 'info');
    this.audio?.sfx('error', { vol: 0.6 });
  }

  _skillRaw(hero, sk, slv = 1) {
    const L = hero.level - 1, s = hero.stats;
    let raw = (sk.base || 0) + (sk.growth || 0) * (L * 0.9 + (slv - 1) * 0.25);
    if (sk.ad) raw += s.attack * sk.ad;
    if (sk.ap) raw += s.power * sk.ap;
    return raw;
  }

  _shieldAmount(hero, sk, slv = 1) {
    if (!sk.shieldBase) return 0;
    return (sk.shieldBase || 0) + (sk.shieldGrowth || 0) * ((hero.level - 1) * 0.8 + (slv - 1) * 0.2) +
      (sk.shieldAd ? hero.stats.attack * sk.shieldAd : 0) + (sk.shieldHpPct ? hero.maxHp * sk.shieldHpPct : 0);
  }

  _castSkill(hero, slot, aim) {
    if (!hero || hero.dead) return false;
    if (this.time < hero.stunUntil) { this._castFail(hero, 'Stunned'); return false; }
    if (hero.channel || hero.dash) return false;
    const sk = hero.hero.skills[slot];
    const slv = skillLevelFor(hero.level, slot);
    if (slv <= 0) { this._castFail(hero, slot === 2 ? 'Unlocks at Lv 4' : 'Not learned'); return false; }
    if (hero.cds[slot] > 0) { this._castFail(hero, 'Cooldown'); return false; }
    if (hero.mp < sk.mana) { this._castFail(hero, 'Not enough mana'); return false; }

    const s = hero.stats;
    const cdr = Math.min(0.45, s.cdr + (hero.buffs.blueUntil > this.time ? 0.2 : 0));
    const cd = Math.max(0.6, sk.cd * (1 - cdr));
    hero.mp = Math.max(0, hero.mp - sk.mana);
    hero.cds[slot] = cd; hero.cdMax[slot] = cd;
    hero.castAnim = 1; hero.castLockUntil = this.time + 0.12;
    hero.attackCooldown = Math.max(hero.attackCooldown, 0.2);
    hero.moving = false;

    const px = hero.pos.x, pz = hero.pos.y;
    const rawAx = aim ? aim.x : px + hero.facing.x * 4, rawAz = aim ? aim.y : pz + hero.facing.y * 4;
    const range = sk.range || 0;
    let ax = rawAx, az = rawAz;
    let dx = ax - px, dz = az - pz, len = Math.hypot(dx, dz);
    const rawDist = len;
    if (range <= 0) {
      dx = hero.facing.x; dz = hero.facing.y; len = 1;
      ax = px + dx * 1.2; az = pz + dz * 1.2;
    } else {
      if (len > range) { dx *= range / len; dz *= range / len; }
      if (len < 0.01) { dx = hero.facing.x; dz = hero.facing.y; len = 1; }
      ax = px + dx; az = pz + dz;
    }
    const nLen = Math.hypot(dx, dz) || 1;
    const nx = dx / nLen, nz = dz / nLen;
    if (sk.type !== 'nova' && sk.type !== 'heal') { hero.facing.x = nx; hero.facing.y = nz; }

    const raw = this._skillRaw(hero, sk, slv);
    const color = sk.color || '#ffe08a';

    switch (sk.type) {
      case 'line':
        this._spawnProjectile({
          owner: hero, team: hero.team, kind: 'skill', shape: 'lance',
          x: px + nx * 0.9, z: pz + nz * 0.9, dirX: nx, dirZ: nz,
          speed: sk.speed || 28, range: sk.range || 10, radius: sk.radius || 0.8,
          dmg: raw, dmgType: sk.dmgType || 'magic', pierce: sk.pierce ?? 0,
          explodeRadius: sk.explodeRadius || 0, slow: sk.slow || 0, slowDur: sk.slowDur || 0,
          color, skill: sk, y: 1.55,
        });
        break;
      case 'fan': {
        const count = sk.count || 5, spread = sk.spread || 0.6;
        for (let i = 0; i < count; i++) {
          const a = count > 1 ? (i / (count - 1) - 0.5) * spread : 0;
          const ca = Math.cos(a), sa = Math.sin(a);
          const fx = nx * ca - nz * sa, fz = nx * sa + nz * ca;
          this._spawnProjectile({
            owner: hero, team: hero.team, kind: 'skill', shape: 'shard',
            x: px + fx * 0.8, z: pz + fz * 0.8, dirX: fx, dirZ: fz,
            speed: sk.speed || 26, range: sk.range || 8, radius: sk.radius || 0.6,
            dmg: raw, dmgType: sk.dmgType || 'physical', pierce: sk.pierce ?? 1,
            slow: sk.slow || 0, slowDur: sk.slowDur || 0, color, skill: sk, y: 1.45,
          });
        }
        break;
      }
      case 'aoe': {
        const tx = clamp(ax, WORLD.minX, WORLD.maxX), tz = clamp(az, WORLD.minZ, WORLD.maxZ);
        const persistent = !!(sk.duration && sk.interval);
        this._spawnZone({
          owner: hero, team: hero.team, sk, x: tx, z: tz, radius: sk.radius || 4,
          delay: sk.delay ?? 0, color, persistent,
          duration: sk.duration || 0, interval: sk.interval || 0, ticks: sk.ticks || 1, dmg: raw,
        });
        break;
      }
      case 'nova':
        this._castNova(hero, sk, raw, slv);
        break;
      case 'dash': {
        const maxD = sk.dist || sk.range || 6;
        const d = rawDist < 0.6 ? maxD : clamp(rawDist, 1.4, maxD);
        const tx = clamp(px + nx * d, WORLD.minX + 0.5, WORLD.maxX - 0.5);
        const tz = clamp(pz + nz * d, WORLD.minZ + 0.5, WORLD.maxZ - 0.5);
        const realDist = Math.hypot(tx - px, tz - pz);
        hero.dash = {
          fromX: px, fromZ: pz, toX: tx, toZ: tz, start: this.time,
          dur: Math.max(0.1, realDist / (sk.speed || 30)), width: sk.width || 1.6,
          sk, raw, hit: new Set(), color, slv,
        };
        hero.facing.x = nx; hero.facing.y = nz;
        break;
      }
      case 'heal':
        this._castHeal(hero, sk, slv);
        break;
      default:
        break;
    }
    if (hero.isPlayer || this._nearPlayer(px, pz, 24)) this.audio?.sfx(sk.sfx || 'magic', { vol: hero.isPlayer ? 1 : 0.5 });
    return true;
  }

  _castNova(hero, sk, raw, slv) {
    this._spawnBurst(hero.pos.x, hero.pos.y, sk.radius, sk.color || '#ffe08a');
    const victims = this._skillVictims(hero.team, hero.pos.x, hero.pos.y, sk.radius);
    for (const v of victims) {
      let dmg = raw;
      if (sk.execute) dmg *= 1 + sk.execute * (1 - v.hp / v.maxHp) * 2;
      const dealt = this._dealDamage(v, dmg, sk.dmgType || 'physical', hero, { skill: true });
      if (dealt > 0 || v.kind !== 'hero') {
        if (sk.stun) this._applyStun(v, sk.stun);
        if (sk.slow) this._applySlow(v, sk.slow, sk.slowDur || 1.2);
      }
    }
    const sh = this._shieldAmount(hero, sk, slv);
    if (sh > 0) this._applyShield(hero, sh, 3.5);
  }

  _castHeal(hero, sk, slv) {
    this._spawnBurst(hero.pos.x, hero.pos.y, sk.radius, sk.color || '#8fffe4');
    for (const ally of this.heroes) {
      if (ally.dead || ally.team !== hero.team) continue;
      if (this._dist(ally.pos.x, ally.pos.y, hero.pos.x, hero.pos.y) > sk.radius) continue;
      const amount = (sk.healBase || 0) + (sk.healGrowth || 0) * (hero.level - 1) + hero.stats.power * (sk.healAp || 0) + ally.maxHp * (sk.healHpPct || 0);
      this._healEntity(ally, amount, hero);
      if (sk.shieldBase) {
        const sh = sk.shieldBase + (sk.shieldGrowth || 0) * (hero.level - 1) + hero.stats.power * (sk.shieldAp || 0);
        this._applyShield(ally, sh, 3.2);
      }
      if (sk.speedBoost) {
        ally.hastePct = sk.speedBoost; ally.hasteUntil = this.time + (sk.speedBoostDur || 1.5);
      }
    }
  }

  _allyAreaHeal(team, x, z, radius, amount, source) {
    for (const ally of this.heroes) {
      if (ally.dead || ally.team !== team) continue;
      if (this._dist(ally.pos.x, ally.pos.y, x, z) <= radius) this._healEntity(ally, amount, source);
    }
  }

  // ------------------------------------------------------------------ projectiles
  _spawnProjectile(o) {
    if (!this._geo) {
      this._geo = {
        orb: new THREE.SphereGeometry(1, 12, 8),
        shard: new THREE.ConeGeometry(0.22, 1.15, 5),
      };
      this._glowTex = makeGlowTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)');
    }
    const color = o.color || '#ffe08a';
    const g = new THREE.Group();
    const kind = o.kind || 'skill';
    let mesh;
    if (o.shape === 'shard') {
      mesh = new THREE.Mesh(this._geo.shard, basicMat(color, { opacity: 0.98 }));
      mesh.rotation.x = Math.PI / 2; mesh.scale.set(1.15, 1.25, 1.15);
    } else if (kind === 'basic' || kind === 'minion' || kind === 'tower') {
      mesh = new THREE.Mesh(this._geo.orb, basicMat(color, { opacity: 1 }));
      mesh.scale.setScalar(kind === 'tower' ? 0.36 : 0.2);
    } else {
      const r = o.radius || 0.7;
      mesh = new THREE.Mesh(this._geo.orb, basicMat(color, { opacity: 0.95 }));
      mesh.scale.set(r * 0.55, r * 0.55, r * 1.8);
    }
    g.add(mesh);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this._glowTex, color, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    const gs = kind === 'tower' ? 2.5 : Math.max(1.5, (o.radius || 0.5) * 3.1);
    glow.scale.setScalar(gs);
    g.add(glow);
    g.position.set(o.x, o.y ?? 1.5, o.z);
    this.scene.add(g);

    const proj = {
      group: g, mesh, glow, owner: o.owner || null, team: o.team, kind,
      pos: V2(o.x, o.z), dir: V2(o.dirX || 0, o.dirZ || 1), speed: o.speed || 26,
      remaining: o.range || 10, life: o.life || 2.4,
      radius: o.radius || 0.5, dmg: o.dmg || 0, dmgType: o.dmgType || 'physical',
      hitsLeft: (o.pierce ?? 0) + 1, hit: new Set(),
      explodeRadius: o.explodeRadius || 0, slow: o.slow || 0, slowDur: o.slowDur || 0,
      stun: o.stun || 0, sk: o.skill || null, homing: o.homing || null, target: o.target || null,
      y: o.y ?? 1.5, color, vsMinion: o.vsMinion || 1, done: false, spin: Math.random() * 6,
      isSkill: kind === 'skill',
    };
    this.projectiles.push(proj);
    return proj;
  }

  _projVictimList(p, out) {
    out.length = 0;
    const test = (v) => {
      if (!v || v.dead || v.team === p.team || p.hit.has(v.id)) return;
      if (this._dist(v.pos.x, v.pos.y, p.pos.x, p.pos.y) <= p.radius + v.radius) out.push(v);
    };
    for (const h of this.heroes) test(h);
    for (const m of this.minions) test(m);
    for (const m of this.monsters) test(m);
    return out;
  }

  _projectileHit(p, v) {
    p.hit.add(v.id);
    let dmg = p.dmg;
    if (p.vsMinion !== 1 && v.kind === 'minion') dmg *= p.vsMinion;
    const dealt = this._dealDamage(v, dmg, p.dmgType, p.owner, { skill: p.isSkill, basic: p.kind === 'basic' });
    if (p.sk && (dealt > 0 || v.kind !== 'hero')) {
      if (p.sk.stun) this._applyStun(v, p.sk.stun);
      if (p.slow) this._applySlow(v, p.slow, p.slowDur || 1.2);
    }
    return dealt;
  }

  _projectileExplode(p) {
    if (p.exploded) return;
    p.exploded = true;
    const sk = p.sk;
    this._spawnBurst(p.pos.x, p.pos.y, p.explodeRadius, p.color);
    const victims = this._skillVictims(p.team, p.pos.x, p.pos.y, p.explodeRadius);
    for (const v of victims) {
      if (p.hit.has(v.id)) continue;
      p.hit.add(v.id);
      const dealt = this._dealDamage(v, p.dmg, p.dmgType, p.owner, { skill: true });
      if (sk && (dealt > 0 || v.kind !== 'hero') && p.slow) this._applySlow(v, p.slow, p.slowDur || 1.2);
    }
    if (this._nearPlayer(p.pos.x, p.pos.y, 26)) this.audio?.sfx('magic', { vol: 0.35 });
  }

  _updateProjectiles(dt) {
    const scratch = this._victimScratch || (this._victimScratch = []);
    for (const p of this.projectiles) {
      if (p.done) continue;
      if (p.homing) {
        const t = p.target;
        if (!t || t.dead || (t.kind === 'hero' && t.invulnUntil > this.time)) { p.done = true; continue; }
        const tx = t.pos.x, tz = t.kind === 'hero' ? t.pos.y : t.pos.y;
        const dx = tx - p.pos.x, dz = tz - p.pos.y;
        const d = Math.hypot(dx, dz) || 0.001;
        const hitDist = (t.radius || 0.5) + 0.3;
        if (d <= hitDist + 0.06) { this._projectileHit(p, t); p.done = true; continue; }
        p.dir.x = dx / d; p.dir.y = dz / d;
        const step = Math.min(p.speed * dt, d - hitDist);
        p.pos.x += p.dir.x * step; p.pos.y += p.dir.y * step;
        const targetY = (t.kind === 'tower' || t.kind === 'core') ? 4.2 : 1.35;
        p.y += (targetY - p.y) * Math.min(1, dt * 5);
        p.life -= dt;
        if (p.life <= 0) p.done = true;
      } else {
        const step = Math.min(p.remaining, p.speed * dt);
        p.pos.x += p.dir.x * step; p.pos.y += p.dir.y * step; p.remaining -= step;
        if (Math.abs(p.pos.x) > 31 || Math.abs(p.pos.y) > 66) p.done = true;
        if (!p.done) {
          const victims = this._projVictimList(p, scratch);
          for (const v of victims) {
            if (p.done) break;
            this._projectileHit(p, v);
            p.hitsLeft--;
            if (p.explodeRadius > 0) { this._projectileExplode(p); p.done = true; break; }
            if (p.hitsLeft <= 0) { p.done = true; break; }
          }
        }
        if (!p.done && p.remaining <= 0.0001) {
          if (p.explodeRadius > 0) this._projectileExplode(p);
          p.done = true;
        }
      }
      p.group.position.set(p.pos.x, p.y, p.pos.y);
      if (!p.homing) {
        p.group.rotation.y = Math.atan2(p.dir.x, p.dir.y);
        p.spin += dt * 14;
        p.mesh.rotation.z = p.spin;
      }
      p.glow.material.opacity = 0.7 + Math.sin(this.time * 22 + p.spin) * 0.2;
    }
    if (this.projectiles.some((p) => p.done)) {
      for (const p of this.projectiles) {
        if (!p.done) continue;
        this.scene.remove(p.group);
        if (p.glow?.material) p.glow.material.dispose();
        if (p.mesh) {
          if (p.mesh.material) p.mesh.material.dispose();
          const g = p.mesh.geometry;
          if (g && g !== this._geo?.orb && g !== this._geo?.shard) g.dispose();
        }
      }
      this.projectiles = this.projectiles.filter((p) => !p.done);
    }
  }

  // ------------------------------------------------------------------ zones
  _spawnZone(o) {
    const group = new THREE.Group();
    group.position.set(o.x, 0.09, o.z);
    const color = o.color || '#ffe08a';
    const ringMat = basicMat(color, { opacity: 0.85, additive: true });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 56), ringMat);
    ring.rotation.x = -Math.PI / 2; ring.scale.setScalar(o.radius);
    const innerMat = basicMat('#ffffff', { opacity: 0.45, additive: true });
    const inner = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 40), innerMat);
    inner.rotation.x = -Math.PI / 2; inner.scale.setScalar(o.radius * 0.55);
    const discMat = basicMat(color, { opacity: 0.14, additive: true });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 44), discMat);
    disc.rotation.x = -Math.PI / 2; disc.position.y = -0.02; disc.scale.setScalar(o.radius);
    group.add(disc, ring, inner);
    this.scene.add(group);
    const zone = {
      group, ring, inner, disc, ringMat, innerMat, discMat,
      owner: o.owner, team: o.team, sk: o.sk || null, x: o.x, z: o.z, radius: o.radius, color,
      delay: o.delay || 0, persistent: !!o.persistent, duration: o.duration || 0,
      interval: o.interval || 0.4, ticks: Math.max(1, o.ticks || 1), ticksDone: 0, dmg: o.dmg || 0,
      start: this.time, triggerAt: this.time + (o.delay || 0), triggered: false,
      endAt: this.time + (o.delay || 0) + (o.persistent ? (o.duration || 1) : 0),
      expireAt: 0, flashAt: 0, nextTick: 0, visual: false, dead: false,
      random: Math.random() * 6.28,
    };
    this.zones.push(zone);
    return zone;
  }

  _spawnBurst(x, z, radius, color) {
    const group = new THREE.Group();
    group.position.set(x, 0.11, z);
    const ringMat = basicMat(color || '#ffe08a', { opacity: 0.9, additive: true });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 48), ringMat);
    ring.rotation.x = -Math.PI / 2; ring.scale.setScalar(radius * 0.5);
    const discMat = basicMat(color || '#ffe08a', { opacity: 0.3, additive: true });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 36), discMat);
    disc.rotation.x = -Math.PI / 2; disc.scale.setScalar(radius * 0.5);
    group.add(disc, ring);
    this.scene.add(group);
    this.zones.push({
      group, ring, disc, ringMat, discMat, inner: null, innerMat: null,
      visual: true, mode: 'burst', radius: radius || 1, start: this.time, end: this.time + 0.36,
      dead: false, random: 0,
    });
  }

  _triggerZone(zn, initial) {
    const sk = zn.sk, owner = zn.owner;
    if (!sk) return;
    if (zn.dmg > 0) {
      const victims = this._skillVictims(zn.team, zn.x, zn.z, zn.radius);
      for (const v of victims) {
        const dealt = this._dealDamage(v, zn.dmg, sk.dmgType || 'magic', owner, { skill: true });
        if (dealt > 0 || v.kind !== 'hero') {
          if (initial && sk.stun) this._applyStun(v, sk.stun);
          if (sk.slow) this._applySlow(v, sk.slow, sk.slowDur || 1.2);
        }
        if (sk.pull && v.kind === 'hero' && !v.dead) {
          const ddx = zn.x - v.pos.x, ddz = zn.z - v.pos.y;
          const dd = Math.hypot(ddx, ddz);
          if (dd > 0.9) {
            const step = Math.min(dd - 0.8, sk.pull * 0.6);
            v.pos.x += (ddx / dd) * step; v.pos.y += (ddz / dd) * step;
          }
        }
      }
    }
    if (initial && sk.allyHealBase) {
      const healRaw = sk.allyHealBase + (sk.allyHealGrowth || 0) * (owner.level - 1) + owner.stats.power * (sk.healAp || 0);
      this._allyAreaHeal(zn.team, zn.x, zn.z, zn.radius, healRaw, owner);
    }
    if (this._nearPlayer(zn.x, zn.z, 28)) {
      if (sk.sfx === 'meteor' || sk.sfx === 'quake') { if (initial) this.audio?.sfx(sk.sfx, { vol: 0.8 }); }
      else if (sk.sfx === 'barrage') this.audio?.sfx('shot', { vol: 0.55 });
      else if (sk.type !== 'heal' && sk.sfx && initial) this.audio?.sfx(sk.sfx, { vol: 0.6 });
    }
    if (initial && (sk.sfx === 'quake' || sk.sfx === 'meteor') && this._nearPlayer(zn.x, zn.z, 18)) {
      this.shake = Math.max(this.shake, 0.4);
    }
  }

  _updateZones(dt) {
    if (!this.zones.length) return;
    const t = this.time;
    for (const zn of this.zones) {
      if (zn.dead) continue;
      if (zn.visual) {
        const k = clamp((t - zn.start) / (zn.end - zn.start), 0, 1);
        const s = zn.radius * (0.5 + k * 0.75);
        zn.ring.scale.setScalar(s); zn.disc.scale.setScalar(s);
        zn.ringMat.opacity = (1 - k) * 0.9; zn.discMat.opacity = (1 - k) * 0.32;
        if (t >= zn.end) zn.dead = true;
        continue;
      }
      if (!zn.triggered) {
        const pulse = 1 + Math.sin(t * 9 + zn.random) * 0.025;
        zn.ring.scale.setScalar(zn.radius * pulse);
        zn.ringMat.opacity = 0.7 + Math.sin(t * 9 + zn.random) * 0.2;
        zn.discMat.opacity = zn.delay > 0 ? 0.1 + 0.06 * Math.sin(t * 7 + zn.random) : 0.16;
        if (zn.inner) zn.inner.rotation.z += dt * 1.2;
        if (t >= zn.triggerAt) {
          zn.triggered = true;
          if (zn.inner) zn.inner.visible = false;
          this._triggerZone(zn, true);
          zn.ticksDone = 1;
          zn.nextTick = t + zn.interval;
          if (!zn.persistent) { zn.flashAt = t; zn.expireAt = t + 0.34; }
        }
      } else if (zn.persistent) {
        while (zn.ticksDone < zn.ticks && t >= zn.nextTick - 0.0001) {
          if (t <= zn.endAt + 0.08) this._triggerZone(zn, false);
          zn.ticksDone++;
          zn.nextTick += zn.interval;
        }
        const remain = zn.endAt - t;
        const fade = remain < 0.3 ? clamp(remain / 0.3, 0, 1) : 1;
        zn.ringMat.opacity = 0.72 * fade;
        zn.discMat.opacity = (0.14 + 0.05 * Math.sin(t * 6 + zn.random)) * fade;
        zn.ring.rotation.z += dt * 0.9;
        zn.disc.rotation.z -= dt * 0.6;
        if (!zn.expireAt) zn.expireAt = zn.endAt + 0.25;
        if (t >= zn.expireAt) zn.dead = true;
      } else {
        const k = clamp((t - zn.flashAt) / 0.34, 0, 1);
        zn.ring.scale.setScalar(zn.radius * (1 + k * 0.30));
        zn.ringMat.opacity = (1 - k) * 0.95;
        zn.discMat.opacity = (1 - k) * 0.42;
        if (t >= zn.expireAt) zn.dead = true;
      }
    }
    if (this.zones.some((z) => z.dead)) {
      for (const zn of this.zones) {
        if (!zn.dead) continue;
        this.scene.remove(zn.group);
        zn.group.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) o.material.dispose();
        });
      }
      this.zones = this.zones.filter((z) => !z.dead);
    }
  }

  // ------------------------------------------------------------------ dashes
  _updateDashes() {
    for (const hero of this.heroes) {
      const d = hero.dash;
      if (!d) continue;
      if (hero.dead) { hero.dash = null; continue; }
      const k = clamp((this.time - d.start) / d.dur, 0, 1);
      hero.pos.x = lerp(d.fromX, d.toX, k);
      hero.pos.y = lerp(d.fromZ, d.toZ, k);
      hero.moving = true; hero.speedAnim = 1.8;
      const victims = this._skillVictims(hero.team, hero.pos.x, hero.pos.y, d.width * 0.5 + 0.25);
      for (const v of victims) {
        if (d.hit.has(v.id)) continue;
        d.hit.add(v.id);
        const dealt = this._dealDamage(v, d.raw, d.sk.dmgType || 'physical', hero, { skill: true });
        if (dealt > 0 || v.kind !== 'hero') {
          if (d.sk.stun) this._applyStun(v, d.sk.stun);
          if (d.sk.slow) this._applySlow(v, d.sk.slow, d.sk.slowDur || 1.2);
        }
      }
      if (k >= 1) {
        hero.pos.x = d.toX; hero.pos.y = d.toZ;
        this._resolveCollisions(hero);
        const sh = this._shieldAmount(hero, d.sk, d.slv || 1);
        if (sh > 0) this._applyShield(hero, sh, 3.5);
        hero.dash = null;
      }
    }
  }
  // ======================================================================
  //  PLAYER INPUT ACTIONS
  // ======================================================================
  _playerAim(sk) {
    const p = this.player;
    const autoAim = this.touchMode || !this.hasMouseAim;
    if (!autoAim) return V2(this.aim.x, this.aim.y);
    const range = sk.range || 0;
    const t = this._nearestEnemy(p, p.pos.x, p.pos.y, Math.max(7, range + 2), { structures: false, fromPos: true });
    if (t) return V2(t.pos.x, t.pos.y);
    const d = Math.max(3.5, range > 0 ? Math.min(range, 7) : 4);
    return V2(p.pos.x + p.facing.x * d, p.pos.y + p.facing.y * d);
  }

  playerCast(slot, isTouch) {
    if (!this.active || this.modal || this.ended) return;
    const p = this.player;
    if (!p || p.dead) return;
    if (isTouch) this._setTouchMode(true);
    const sk = p.hero.skills[slot];
    if (!sk) return;
    const aimPoint = this._playerAim(sk);
    const ok = this._castSkill(p, slot, aimPoint);
    if (ok) {
      p.chase = null;
      if (this.touchMode) { this.aim.x = aimPoint.x; this.aim.y = aimPoint.y; }
    }
  }

  _pickPlayerTarget() {
    const p = this.player, range = p.stats.range;
    let best = null, bestScore = Infinity;
    const consider = (e) => {
      if (!e || e.dead) return;
      if ((e.kind === 'tower' || e.kind === 'core') && e.invulnerable) return;
      const ex = e.pos.x, ez = e.pos.y;
      const dp = Math.hypot(ex - p.pos.x, ez - p.pos.y) - (e.radius || 0);
      if (dp > range + 6.5) return;
      const da = Math.hypot(ex - this.aim.x, ez - this.aim.y);
      const inRange = dp <= range + 0.45;
      let score = dp * 0.78 + da * 0.42;
      if (!inRange) score += 6;
      if (e.kind === 'hero') score -= 1.3;
      if (e.kind === 'monster') score += 0.9;
      if (e.kind === 'tower' || e.kind === 'core') score += 1.8;
      if (score < bestScore) { bestScore = score; best = e; }
    };
    for (const h of this.heroes) if (h.team !== p.team && !h.dead) consider(h);
    for (const m of this.minions) if (m.team !== p.team && !m.dead) consider(m);
    for (const m of this.monsters) if (!m.dead) consider(m);
    for (const s of this.structures) if (s.team !== p.team && !s.dead && !s.invulnerable) consider(s);
    return best;
  }

  playerBasicAttack(force, isTouch) {
    if (!this.active || this.modal || this.ended) return;
    const p = this.player;
    if (!p || p.dead) return;
    if (isTouch) this._setTouchMode(true);
    if (this.time < p.stunUntil) { this._castFail(p, 'Stunned'); return; }
    if (this.time < p.castLockUntil) return;
    const target = this._pickPlayerTarget();
    if (!target) return;
    const d = Math.hypot(target.pos.x - p.pos.x, target.pos.y - p.pos.y) - (target.radius || 0) + (target.kind === 'tower' || target.kind === 'core' ? 0 : 0) - p.stats.range;
    if (d <= 0.6) {
      p.chase = null;
      this._heroBasicAttack(p, target);
    } else {
      p.chase = { target, until: this.time + 1.9 };
    }
  }

  playerHeal() {
    if (!this.active || this.modal || this.ended) return;
    const p = this.player;
    if (!p || p.dead) return;
    if (p.healCd > 0) { this._castFail(p, 'Regen on cooldown'); return; }
    if (this.time < p.stunUntil) { this._castFail(p, 'Stunned'); return; }
    p.healCd = BATTLE_SPELL.cd;
    p.hot = { perSec: (p.maxHp * BATTLE_SPELL.healPct) / BATTLE_SPELL.duration, until: this.time + BATTLE_SPELL.duration };
    p.hastePct = Math.max(p.hasteUntil > this.time ? p.hastePct : 0, BATTLE_SPELL.speedBoost);
    p.hasteUntil = this.time + BATTLE_SPELL.duration;
    this._floatText(p.pos.x, 3.7, p.pos.y, 'REGEN', 'heal');
    this.audio?.sfx('heal');
  }

  playerRecall() {
    if (!this.active || this.modal || this.ended) return;
    const p = this.player;
    if (!p || p.dead) return;
    if (p.channel) { this._interruptChannel(p); return; }
    if (p.recallCd > 0) { this._castFail(p, 'Recall on cooldown'); return; }
    if (this.time < p.stunUntil) { this._castFail(p, 'Stunned'); return; }
    if (p.dash) return;
    p.chase = null;
    p.channel = { type: 'recall', start: this.time, until: this.time + 3.4 };
    p.recallCd = 18;
    this.audio?.sfx('recall', { vol: 0.7 });
  }

  _basicRaw(hero) {
    const s = hero.stats;
    if (hero.hero.basicType === 'magic') return s.power * 0.9 + s.attack * 0.42 + 8;
    return s.attack;
  }

  _heroBasicAttack(hero, target) {
    if (!hero || hero.dead || !target || target.dead) return false;
    if (this.time < hero.stunUntil) return false;
    if (hero.attackCooldown > 0) return false;
    if (hero.dash || hero.channel) return false;
    if ((target.kind === 'tower' || target.kind === 'core') && target.invulnerable) return false;
    const s = hero.stats;
    const tx = target.pos.x, tz = target.pos.y;
    const d = this._dist(hero.pos.x, hero.pos.y, tx, tz) - (target.radius || 0);
    if (d > s.range + 0.6) return false;
    hero.attackCooldown = Math.max(0.26, 1 / Math.max(0.35, s.attackSpeed));
    hero.attackAnim = 1;
    const dx = tx - hero.pos.x, dz = tz - hero.pos.y, dl = Math.hypot(dx, dz) || 1;
    hero.facing.x = dx / dl; hero.facing.y = dz / dl;
    const raw = this._basicRaw(hero);
    const melee = s.range <= 3.2;
    if (hero.isPlayer || this._nearPlayer(hero.pos.x, hero.pos.y, 22)) this.audio?.sfx('attack', { vol: hero.isPlayer ? 0.65 : 0.28 });
    if (melee) {
      this._dealDamage(target, raw, hero.hero.basicType || 'physical', hero, { basic: true });
    } else {
      this._spawnProjectile({
        owner: hero, team: hero.team, kind: 'basic', homing: target, target,
        x: hero.pos.x + hero.facing.x * 0.8, z: hero.pos.y + hero.facing.y * 0.8,
        dirX: hero.facing.x, dirZ: hero.facing.y, speed: s.range > 6 ? 28 : 23,
        dmg: raw, dmgType: hero.hero.basicType || 'physical', radius: 0.42, y: 1.5,
        color: hero.hero.basicType === 'magic' ? (hero.hero.look.glow || '#c58bff') : (hero.hero.look.accent || '#ffe08a'),
        life: 2.6,
      });
    }
    return true;
  }

  // ======================================================================
  //  MOVEMENT / COLLISION
  // ======================================================================
  _moveEnt(ent, dx, dz) {
    let x = ent.pos.x + dx, z = ent.pos.y + dz;
    x = clamp(x, WORLD.minX, WORLD.maxX);
    z = clamp(z, WORLD.minZ, WORLD.maxZ);
    const r = ent.radius || 0.5;
    const obs = this.obstacles;
    for (let i = 0; i < obs.length; i++) {
      const o = obs[i];
      const rr = o.r + r;
      const ox = x - o.x, oz = z - o.z;
      if (ox > rr || ox < -rr || oz > rr || oz < -rr) continue;
      const d2 = ox * ox + oz * oz;
      if (d2 < rr * rr) {
        const d = Math.sqrt(d2);
        if (d > 0.0001) { const push = rr - d; x += (ox / d) * push; z += (oz / d) * push; }
        else { x += rr; }
      }
    }
    ent.pos.x = clamp(x, WORLD.minX, WORLD.maxX);
    ent.pos.y = clamp(z, WORLD.minZ, WORLD.maxZ);
  }

  _resolveCollisions(ent) { this._moveEnt(ent, 0, 0); }

  _updateFacing(h, nx, nz, dt) {
    const k = Math.min(1, dt * 13);
    h.facing.x += (nx - h.facing.x) * k;
    h.facing.y += (nz - h.facing.y) * k;
    const l = Math.hypot(h.facing.x, h.facing.y) || 1;
    h.facing.x /= l; h.facing.y /= l;
  }

  // ======================================================================
  //  WAVES & MINIONS
  // ======================================================================
  _spawnWave() {
    this.waveNo++;
    const w = this.waveNo;
    const hpScale = 1 + Math.min(1.9, this.matchTime / 220);
    const atkScale = 1 + Math.min(1.2, this.matchTime / 300);
    const offsets = [-1.9, -0.65, 0.65, 1.9];
    for (const team of [0, 1]) {
      const dir = team === 0 ? -1 : 1;
      const baseZ = team === 0 ? 44.0 : -44.0;
      for (let i = 0; i < 4; i++) {
        const type = i === 3 ? 'ranged' : 'melee';
        const z = baseZ - dir * (i * 0.95);
        this._spawnMinion(team, type, laneX(z) + offsets[i], z, dir, offsets[i], hpScale, atkScale);
      }
      if (w % 3 === 0) {
        const z = baseZ - dir * 4.3;
        this._spawnMinion(team, 'siege', laneX(z), z, dir, 0, hpScale, atkScale);
      }
    }
  }

  _spawnMinion(team, type, x, z, dir, laneOffset, hpScale = 1, atkScale = 1) {
    const cfg = type === 'siege'
      ? { hp: 920, atk: 54, range: 6.3, as: 0.72, speed: 3.25, radius: 0.72, scale: 1.32, model: 'ranged' }
      : type === 'ranged'
        ? { hp: 335, atk: 34, range: 5.6, as: 0.85, speed: 3.6, radius: 0.5, scale: 0.95, model: 'ranged' }
        : { hp: 540, atk: 26, range: 1.9, as: 0.95, speed: 3.8, radius: 0.55, scale: 1.0, model: 'melee' };
    const model = buildMinionModel(team, cfg.model);
    model.scale.setScalar(cfg.scale);
    model.position.set(x, 0, z);
    model.rotation.y = dir < 0 ? Math.PI : 0;
    model.traverse((o) => { if (o.isMesh) o.castShadow = false; });
    this.scene.add(model);
    const el = document.createElement('div');
    el.className = `wbar minion team-${team}`;
    el.innerHTML = '<div class="wbar-hp"><i></i></div>';
    this.dom.worldBars.appendChild(el);
    const m = {
      id: this.idSeq++, kind: 'minion', team, type, pos: V2(x, z), dir, laneOffset,
      radius: cfg.radius, hp: cfg.hp * hpScale, maxHp: cfg.hp * hpScale,
      attack: cfg.atk * atkScale, range: cfg.range, attackSpeed: cfg.as, speed: cfg.speed,
      attackCooldown: Math.random() * 0.4, attackAnim: 0, target: null, nextTargetAt: 0,
      dead: false, facingX: 0, facingZ: dir, slowUntil: 0, slowPct: 0, stunUntil: 0,
      model, barEl: el, barFill: el.querySelector('i'),
      hitFlash: 0, lastDamagedTime: this.time,
    };
    el.querySelector('i').style.width = '100%';
    this.minions.push(m);
    return m;
  }

  _minionFindTarget(m) {
    let best = null, bestScore = 9.0;
    const consider = (e, w) => {
      if (!e || e.dead) return;
      if ((e.kind === 'tower' || e.kind === 'core') && e.invulnerable) return;
      const d = this._dist(m.pos.x, m.pos.y, e.pos.x, e.pos.y) - (e.radius || 0);
      const score = d * w;
      if (score < bestScore) { bestScore = score; best = e; }
    };
    for (const h of this.heroes) if (h.team !== m.team && !h.dead) consider(h, 1.04);
    for (const o of this.minions) if (o.team !== m.team && o !== m && !o.dead) consider(o, 1.0);
    for (const s of this.structures) if (s.team !== m.team && !s.dead && !s.invulnerable) consider(s, 0.78);
    return best;
  }

  _updateMinions(dt) {
    if (!this.minions.length) return;
    for (const m of this.minions) {
      if (!m.dead) this._updateMinion(m, dt);
    }
    if (this.minions.some((m) => m.dead)) this.minions = this.minions.filter((m) => !m.dead);
  }

  _updateMinion(m, dt) {
    const now = this.time;
    m.attackCooldown = Math.max(0, m.attackCooldown - dt);
    m.attackAnim = Math.max(0, m.attackAnim - dt * 3.1);
    let moving = false;
    const stunned = now < m.stunUntil;
    if (!stunned) {
      if (m.target) {
        const t = m.target;
        const invalid = t.dead || ((t.kind === 'tower' || t.kind === 'core') && t.invulnerable) || this._dist(m.pos.x, m.pos.y, t.pos.x, t.pos.y) > 11;
        if (invalid) m.target = null;
      }
      if (!m.target && now >= m.nextTargetAt) {
        m.nextTargetAt = now + 0.35 + Math.random() * 0.2;
        m.target = this._minionFindTarget(m);
      }
      const t = m.target;
      if (t) {
        const tx = t.pos.x, tz = t.pos.y;
        const dx = tx - m.pos.x, dz = tz - m.pos.y, d = Math.hypot(dx, dz) || 0.001;
        const reach = m.range + (t.radius || 0) * 0.85;
        m.facingX = dx / d; m.facingZ = dz / d;
        if (d > reach) {
          const speed = m.speed * (m.slowUntil > now ? Math.max(0.4, 1 - m.slowPct) : 1);
          this._moveEnt(m, (dx / d) * speed * dt, (dz / d) * speed * dt);
          moving = true;
        } else if (m.attackCooldown <= 0) {
          m.attackCooldown = 1 / m.attackSpeed;
          m.attackAnim = 1;
          if (m.type === 'ranged' || m.type === 'siege') {
            this._spawnProjectile({
              owner: null, team: m.team, kind: 'minion', homing: t, target: t,
              x: m.pos.x + m.facingX * 0.5, z: m.pos.y + m.facingZ * 0.5, dirX: m.facingX, dirZ: m.facingZ,
              speed: m.type === 'siege' ? 22 : 20, dmg: m.attack, dmgType: 'physical', radius: 0.38, y: 1.25,
              color: m.team === 0 ? '#8fe2ff' : '#ff9d8f', life: 2.2,
            });
          } else {
            this._dealDamage(t, m.attack, 'physical', null, {});
          }
        }
      } else {
        // march along the lane center
        const tx = laneX(m.pos.y + m.dir * 2.0) + m.laneOffset * 0.7;
        const dx = tx - m.pos.x, dz = m.dir * 4;
        const dl = Math.hypot(dx, dz) || 1;
        const speed = m.speed * (m.slowUntil > now ? Math.max(0.4, 1 - m.slowPct) : 1);
        this._moveEnt(m, (dx / dl) * speed * dt, (dz / dl) * speed * dt);
        m.facingX = dx / dl; m.facingZ = dz / dl;
        moving = true;
      }
    }
    m.model.position.set(m.pos.x, 0, m.pos.y);
    const rot = Math.atan2(m.facingX, m.facingZ);
    let dr = rot - m.model.rotation.y;
    while (dr > Math.PI) dr -= Math.PI * 2;
    while (dr < -Math.PI) dr += Math.PI * 2;
    m.model.rotation.y += dr * Math.min(1, dt * 12);
    animateMinionModel(m.model, dt, now, moving, Math.max(0, m.attackAnim));
  }

  // ======================================================================
  //  TOWERS & CORES
  // ======================================================================
  _updateStructures(dt) {
    for (const s of this.structures) {
      animateStructure(s.model, dt, this.time, !s.dead, !s.invulnerable);
      if (s.kind !== 'tower' || s.dead) continue;
      s.nextAttackAt -= dt;
      if (s.target) {
        const t = s.target;
        if (t.dead || this._dist(s.pos.x, s.pos.y, t.pos.x, t.pos.y) > s.range + 0.6) s.target = null;
      }
      if (s.forcedTarget) {
        const ft = s.forcedTarget;
        if (ft.dead || this.time > s.forcedUntil || this._dist(s.pos.x, s.pos.y, ft.pos.x, ft.pos.y) > s.range + 0.8) s.forcedTarget = null;
        else if (s.target !== ft) { s.target = ft; s.nextAttackAt = Math.min(s.nextAttackAt, 0.25); }
      }
      if (this.time >= s.retargetAt) {
        s.retargetAt = this.time + 0.3;
        if (!s.forcedTarget && (!s.target || s.target.kind === 'hero')) {
          let bestMinion = null, bestMd = Infinity, bestHero = null, bestHd = Infinity;
          for (const m of this.minions) {
            if (m.team === s.team || m.dead) continue;
            const d = this._dist(s.pos.x, s.pos.y, m.pos.x, m.pos.y);
            if (d <= s.range && d < bestMd) { bestMd = d; bestMinion = m; }
          }
          for (const h of this.heroes) {
            if (h.team === s.team || h.dead) continue;
            const d = this._dist(s.pos.x, s.pos.y, h.pos.x, h.pos.y);
            if (d <= s.range && d < bestHd) { bestHd = d; bestHero = h; }
          }
          const pick = bestMinion || bestHero;
          if (pick) s.target = pick;
          else if (!s.target || s.target.kind !== 'hero') s.target = null;
          else {
            // hero target still in range? keep unless a new minion arrived
            const t = s.target;
            if (t.dead || this._dist(s.pos.x, s.pos.y, t.pos.x, t.pos.y) > s.range) s.target = null;
          }
        }
      }
      if (s.target && s.nextAttackAt <= 0) {
        s.nextAttackAt = 0.95;
        const t = s.target;
        const dmg = 150 + Math.min(135, this.matchTime * 0.9);
        this._spawnProjectile({
          owner: s, team: s.team, kind: 'tower', homing: t, target: t,
          x: s.pos.x, z: s.pos.y, dirX: 0, dirZ: 1, speed: 27, dmg, dmgType: 'physical',
          radius: 0.5, y: 6.6, color: s.team === 0 ? '#ffe08a' : '#ff8a7e', life: 2.8,
          vsMinion: 1.35,
        });
        if (this._nearPlayer(s.pos.x, s.pos.y, 28)) this.audio?.sfx('shot', { vol: 0.35 });
      }
    }
  }

  // ======================================================================
  //  JUNGLE MONSTERS
  // ======================================================================
  _respawnMonster(mon) {
    mon.dead = false; mon.hp = mon.maxHp; mon.state = 'idle'; mon.target = null; mon.deathAnim = 0;
    mon.pos.x = mon.home.x; mon.pos.y = mon.home.y;
    mon.slowUntil = 0; mon.stunUntil = 0;
    mon.model.position.set(mon.pos.x, 0, mon.pos.y);
    mon.model.rotation.y = mon.home.y > 0 ? Math.PI : 0;
    animateMonsterModel(mon.model, 0.016, this.time, { attack: 0, dead: 0, combat: false });
    if (mon.barEl) { mon.barEl.classList.remove('hidden'); this._refreshBar(mon); }
  }

  _updateMonsters(dt) {
    for (const mon of this.monsters) {
      if (mon.dead) {
        mon.deathAnim = Math.min(1, mon.deathAnim + dt * 2.4);
        animateMonsterModel(mon.model, dt, this.time, { attack: 0, dead: mon.deathAnim, combat: false });
        if (this.time >= mon.respawnAt) this._respawnMonster(mon);
        continue;
      }
      mon.attackCooldown = Math.max(0, mon.attackCooldown - dt);
      mon.attackAnim = Math.max(0, mon.attackAnim - dt * 1.9);
      if (mon.hitFlash > 0) mon.hitFlash -= dt;
      if (mon.stunUntil > this.time) {
        animateMonsterModel(mon.model, dt, this.time, { attack: 0, dead: 0, combat: true });
        continue;
      }
      const home = mon.home;
      let moving = false;
      if (mon.state !== 'combat') {
        for (const h of this.heroes) {
          if (h.dead || (h.invulnUntil && h.invulnUntil > this.time)) continue;
          if (this._dist(h.pos.x, h.pos.y, mon.pos.x, mon.pos.y) < 3.2) {
            mon.state = 'combat'; mon.target = h; mon.lastProvoked = this.time; break;
          }
        }
      }
      if (mon.state === 'combat') {
        const t = mon.target;
        if (!t || t.dead || this.time > mon.lastProvoked + 9 || this._dist(t.pos.x, t.pos.y, home.x, home.y) > 14) {
          mon.state = 'return'; mon.target = null;
        } else {
          const dx = t.pos.x - mon.pos.x, dz = t.pos.y - mon.pos.y, d = Math.hypot(dx, dz) || 0.001;
          mon.facing.x = dx / d; mon.facing.y = dz / d;
          if (d > mon.range + (t.radius || 0) * 0.7) {
            const sp = mon.moveSpeed * (mon.slowUntil > this.time ? Math.max(0.4, 1 - mon.slowPct) : 1);
            this._moveEnt(mon, (dx / d) * sp * dt, (dz / d) * sp * dt);
            moving = true;
          } else if (mon.attackCooldown <= 0) {
            mon.attackCooldown = 1 / mon.attackSpeed;
            mon.attackAnim = 1; mon.lastProvoked = this.time;
            this._dealDamage(t, mon.attack, 'physical', null, {});
          }
        }
      } else if (mon.state === 'return') {
        const dx = home.x - mon.pos.x, dz = home.y - mon.pos.y, d = Math.hypot(dx, dz);
        if (d < 0.7) {
          mon.state = 'idle'; mon.pos.x = home.x; mon.pos.y = home.y; mon.hp = mon.maxHp;
          mon.facing.x = 0; mon.facing.y = home.y > 0 ? 1 : -1;
          this._refreshBar(mon);
        } else {
          const sp = mon.moveSpeed * 1.3 * dt;
          this._moveEnt(mon, (dx / d) * sp, (dz / d) * sp);
          mon.facing.x = dx / d; mon.facing.y = dz / d;
          moving = true;
        }
      } else {
        mon.hp = Math.min(mon.maxHp, mon.hp + mon.maxHp * 0.05 * dt);
      }
      mon.model.position.set(mon.pos.x, 0, mon.pos.y);
      let dr = Math.atan2(mon.facing.x, mon.facing.y) - mon.model.rotation.y;
      while (dr > Math.PI) dr -= Math.PI * 2;
      while (dr < -Math.PI) dr += Math.PI * 2;
      mon.model.rotation.y += dr * Math.min(1, dt * 8);
      mon.moving = moving;
      animateMonsterModel(mon.model, dt, this.time, { attack: Math.max(0, mon.attackAnim), dead: 0, combat: mon.state === 'combat' });
    }
  }

  // ======================================================================
  //  HEROES — respawn & per-frame update
  // ======================================================================
  _respawnHero(h) {
    const fp = this.fountains[h.team];
    const z = h.team === 0 ? 42.0 : -42.0;
    h.dead = false; h.deathAnim = 0; h.hp = h.maxHp; h.mp = h.maxMp; h.shield = 0;
    h.hot = null; h.channel = null; h.dash = null; h.chase = null; h.stunUntil = 0; h.slowUntil = 0;
    h.pos.x = clamp(laneX(z) + (h.isPlayer ? 0 : (((h.slot % 5) - 2) * 0.95)), WORLD.minX, WORLD.maxX);
    h.pos.y = z;
    h.facing.x = 0; h.facing.y = h.team === 0 ? -1 : 1;
    h.invulnUntil = this.time + 2.2; h.lastDamagedTime = -99;
    h.model.position.set(h.pos.x, 0, h.pos.y);
    h.model.rotation.y = Math.atan2(h.facing.x, h.facing.y);
    animateHeroModel(h.model, 0.016, this.time, { moving: false, dead: 0, attack: 0, cast: 0, flash: 0 });
    this._refreshBar(h);
    if (h.isPlayer) {
      this._snapCamera(true);
      this._floatText(h.pos.x, 3.8, h.pos.y, 'RESPAWNED', 'info');
      this.audio?.sfx('revive', { vol: 0.6 });
    } else if (h.team === this.player.team) {
      this._floatText(h.pos.x, 3.8, h.pos.y, 'RESPAWNED', 'info');
    }
  }

  _updateHeroes(dt) {
    const now = this.time;
    for (const h of this.heroes) {
      // timers
      if (h.attackCooldown > 0) h.attackCooldown = Math.max(0, h.attackCooldown - dt);
      if (h.attackAnim > 0) h.attackAnim = Math.max(0, h.attackAnim - dt / 0.32);
      if (h.castAnim > 0) h.castAnim = Math.max(0, h.castAnim - dt / 0.45);
      if (h.healCd > 0) h.healCd = Math.max(0, h.healCd - dt);
      if (h.recallCd > 0) h.recallCd = Math.max(0, h.recallCd - dt);
      for (let i = 0; i < 3; i++) if (h.cds[i] > 0) h.cds[i] = Math.max(0, h.cds[i] - dt);
      if (h.hitFlash > 0) h.hitFlash = Math.max(0, h.hitFlash - dt);
      if (h.shield > 0 && h.shieldUntil <= now) { h.shield = 0; this._refreshBar(h); }

      if (h.dead) {
        h.deathAnim = Math.min(1, h.deathAnim + dt * 2.8);
        if (now >= h.respawnAt) { this._respawnHero(h); continue; }
        h.model.position.set(h.pos.x, 0, h.pos.y);
        animateHeroModel(h.model, dt, now, { moving: false, dead: h.deathAnim, attack: 0, cast: 0, flash: 0, speed: 0 });
        continue;
      }
      if (h.deathAnim > 0) h.deathAnim = Math.max(0, h.deathAnim - dt * 4);

      const s = h.stats;
      // resource regeneration
      h.mp = Math.min(h.maxMp, h.mp + (s.mpRegen * (h.buffs.blueUntil > now ? 1.8 : 1)) * dt + (h.buffs.blueUntil > now ? h.maxMp * 0.012 * dt : 0));
      if (now - h.lastDamagedTime > 6) h.hp = Math.min(h.maxHp, h.hp + h.maxHp * 0.012 * dt);
      const fp = this.fountains[h.team];
      const inBase = h.team === 0 ? h.pos.y > 39.4 : h.pos.y < -39.4;
      if (inBase || this._dist(h.pos.x, h.pos.y, fp.x, fp.z) < 6.4) {
        h.hp = Math.min(h.maxHp, h.hp + h.maxHp * 0.075 * dt);
        h.mp = Math.min(h.maxMp, h.mp + h.maxMp * 0.075 * dt);
      }
      if (h.hot) {
        if (now >= h.hot.until) h.hot = null;
        else this._healEntity(h, h.hot.perSec * dt, h, { silent: true });
      }

      // recall channel
      let rooted = false;
      if (h.channel && h.channel.type === 'recall') {
        rooted = true;
        if (now >= h.channel.until) {
          const tpZ = h.team === 0 ? 42.4 : -42.4;
          h.pos.x = clamp(laneX(tpZ), WORLD.minX, WORLD.maxX); h.pos.y = tpZ;
          h.facing.x = 0; h.facing.y = h.team === 0 ? -1 : 1;
          h.channel = null; h.chase = null; rooted = false;
          this._floatText(h.pos.x, 3.6, h.pos.y, 'Recalled', 'info');
          if (h.isPlayer) this.audio?.sfx('recall', { vol: 0.55 });
        }
      }

      // dash in progress — position handled by _updateDashes
      if (h.dash) {
        animateHeroModel(h.model, dt, now, { moving: true, speed: 1.8, attack: 0, cast: Math.max(0, h.castAnim), dead: 0, flash: h.hitFlash > 0 ? 0.85 : 0 });
        continue;
      }

      const stunned = now < h.stunUntil;
      let mx = 0, mz = 0, moving = false;
      let speedMul = 1;
      if (h.slowUntil > now) speedMul *= Math.max(0.35, 1 - h.slowPct);
      if (h.hasteUntil > now) speedMul *= 1 + h.hastePct;

      if (!stunned && !rooted) {
        if (h.isPlayer) {
          const inp = this._playerInput();
          if (inp.len > 0.14) {
            if (h.channel) this._interruptChannel(h);
            h.chase = null;
            let ix = inp.x, iz = inp.z;
            const il = Math.hypot(ix, iz);
            if (il > 1) { ix /= il; iz /= il; }
            mx = ix * s.moveSpeed * speedMul; mz = iz * s.moveSpeed * speedMul;
            moving = true;
          } else if (h.chase) {
            const t = h.chase.target;
            if (!t || t.dead || now >= h.chase.until || ((t.kind === 'tower' || t.kind === 'core') && t.invulnerable)) {
              h.chase = null;
            } else {
              const dx = t.pos.x - h.pos.x, dz = t.pos.y - h.pos.y, d = Math.hypot(dx, dz) || 0.001;
              const reach = s.range + (t.radius || 0) + 0.15;
              if (d > reach) {
                mx = (dx / d) * s.moveSpeed * speedMul; mz = (dz / d) * s.moveSpeed * speedMul;
                moving = true;
                this._updateFacing(h, dx / d, dz / d, dt);
              } else if (h.attackCooldown <= 0) {
                this._heroBasicAttack(h, t);
              }
            }
          }
        } else {
          const res = this._updateBotAI(h, dt);
          if (res && (res.x !== 0 || res.z !== 0)) {
            const rl = Math.hypot(res.x, res.z) || 1;
            const k = Math.min(1, rl);
            mx = (res.x / rl) * k * s.moveSpeed * speedMul;
            mz = (res.z / rl) * k * s.moveSpeed * speedMul;
            moving = true;
          }
        }
      } else {
        if (h.attackCooldown < 0.1 && h.isPlayer) { /* allow consistent feel */ }
      }

      if (moving) {
        const prevX = h.pos.x, prevZ = h.pos.y;
        this._moveEnt(h, mx * dt, mz * dt);
        const adx = h.pos.x - prevX, adz = h.pos.y - prevZ;
        const al = Math.hypot(adx, adz);
        if (al > 0.0005) this._updateFacing(h, adx / al, adz / al, dt);
        if (!h.isPlayer) h.ai.stuck = al < 0.0008 ? (h.ai.stuck || 0) + dt : 0;
      }
      h.moving = moving;

      h.model.position.set(h.pos.x, 0, h.pos.y);
      const targetRot = Math.atan2(h.facing.x, h.facing.y);
      let dr = targetRot - h.model.rotation.y;
      while (dr > Math.PI) dr -= Math.PI * 2;
      while (dr < -Math.PI) dr += Math.PI * 2;
      h.model.rotation.y += dr * Math.min(1, dt * 14);
      animateHeroModel(h.model, dt, now, {
        moving, speed: speedMul,
        attack: Math.max(0, h.attackAnim), cast: Math.max(0, h.castAnim),
        dead: h.deathAnim, flash: h.hitFlash > 0 ? 0.85 : 0,
      });

      h._barAcc = (h._barAcc || 0) + dt;
      if (h._barAcc > 0.22) { h._barAcc = 0; this._refreshBar(h); }
    }
  }
  // ======================================================================
  //  BOT AI
  // ======================================================================
  _botUseHeal(h) {
    if (h.healCd > 0 || this.time < h.stunUntil) return false;
    h.healCd = BATTLE_SPELL.cd;
    h.hot = { perSec: (h.maxHp * BATTLE_SPELL.healPct) / BATTLE_SPELL.duration, until: this.time + BATTLE_SPELL.duration };
    h.hastePct = Math.max(h.hasteUntil > this.time ? h.hastePct : 0, BATTLE_SPELL.speedBoost);
    h.hasteUntil = this.time + BATTLE_SPELL.duration;
    return true;
  }

  _botAllyNeedsHeal(h, radius) {
    for (const a of this.heroes) {
      if (a.team !== h.team || a.dead) continue;
      if (a.hp / a.maxHp > 0.58) continue;
      if (this._dist(a.pos.x, a.pos.y, h.pos.x, h.pos.y) <= radius) return true;
    }
    return false;
  }

  _updateBotAI(h, dt) {
    const ai = h.ai, now = this.time, s = h.stats;
    const px = h.pos.x, pz = h.pos.y;

    // periodic item purchases from the role build
    if (now >= ai.shopAt) {
      ai.shopAt = now + 2.2 + Math.random() * 2.4;
      if (h.items.length < 6) {
        const order = BOT_ITEM_ORDER[h.hero.role] || BOT_ITEM_ORDER.Fighter;
        const nextId = order.find((id) => !h.items.some((it) => it.id === id));
        const item = nextId ? ITEM_MAP[nextId] : null;
        if (item && h.gold >= item.cost) {
          h.gold -= item.cost; h.items.push(item); h.shopCount++;
          this._recalcStats(h);
          if (item.stats.maxHp) h.hp = Math.min(h.maxHp, h.hp + item.stats.maxHp * 0.45);
          if (h.items.length > 1 && now - (ai.lastBuyFx || -99) > 1.5) {
            ai.lastBuyFx = now;
            this._floatText(px, 3.8, pz, item.name, 'info');
          }
        }
      }
    }

    const fp = this.fountains[h.team];
    const dF = this._dist(px, pz, fp.x, fp.z);
    const hpPct = h.hp / h.maxHp;

    // retreat when badly hurt, return to lane once recovered
    if (!ai.retreat && hpPct < 0.27) { ai.retreat = true; ai.target = null; }
    if (ai.retreat && hpPct > 0.72) ai.retreat = false;
    if (ai.retreat) {
      if (hpPct < 0.5 && h.healCd <= 0) this._botUseHeal(h);
      if (dF > 4.4) {
        const dx = fp.x - px, dz = fp.z - pz, dl = Math.hypot(dx, dz) || 1;
        return { x: dx / dl, z: dz / dl };
      }
      return { x: 0, z: 0 };
    }
    if (hpPct < 0.42 && h.healCd <= 0 && now > h.lastDamagedTime - 0.2) this._botUseHeal(h);

    // anti-stuck wiggle
    if ((ai.stuck || 0) > 0.45 && now >= (ai.unstickUntil || 0)) {
      ai.stuck = 0; ai.unstickUntil = now + 0.55;
      ai.strafeDir = -(ai.strafeDir || 1);
    }
    if (now < (ai.unstickUntil || 0)) {
      const dir = h.team === 0 ? -1 : 1;
      return { x: (ai.strafeDir || 1) * 0.85, z: dir * 0.5 };
    }

    // dont loiter under an enemy tower without a minion wave to soak it
    let danger = null;
    for (const st of this.structures) {
      if (st.kind !== 'tower' || st.team === h.team || st.dead) continue;
      if (this._dist(px, pz, st.pos.x, st.pos.y) > st.range + 0.8) continue;
      let wave = 0;
      for (const m of this.minions) {
        if (m.team !== h.team || m.dead) continue;
        if (this._dist(m.pos.x, m.pos.y, st.pos.x, st.pos.y) <= st.range) wave++;
      }
      if (wave === 0) { danger = st; break; }
    }
    if (danger) {
      const dx = px - danger.pos.x, dz = pz - danger.pos.y, dl = Math.hypot(dx, dz) || 1;
      return { x: dx / dl, z: dz / dl };
    }

    // forward-most enemy structure still standing guards the path to their base
    const enemyTeam = enemyOf(h.team);
    const eT = this.towers[enemyTeam];
    const dir = h.team === 0 ? -1 : 1;
    let frontTower = null;
    if (!eT.outer.dead) frontTower = eT.outer;
    else if (!eT.inner.dead) frontTower = eT.inner;
    const behindFront = (z) => !!frontTower && (dir < 0 ? z < frontTower.pos.y - 2.5 : z > frontTower.pos.y + 2.5);

    // choose a target
    if (now >= ai.retargetAt) {
      ai.retargetAt = now + 0.38 + Math.random() * 0.3;
      let best = null, bestScore = Infinity;
      const consider = (e, force = false) => {
        if (!e || e.dead) return;
        if (e.kind === 'hero' && e.invulnUntil > now) return;
        if ((e.kind === 'tower' || e.kind === 'core') && e.invulnerable) return;
        if (!force && e.kind !== 'tower' && e.kind !== 'core' && behindFront(e.pos.y)) return;
        const d = this._dist(px, pz, e.pos.x, e.pos.y);
        if (d > 15.5) return;
        let score = d;
        if (e.kind === 'hero') {
          score -= 2.8 + (1 - e.hp / e.maxHp) * 2.4;
          if (e.isPlayer) score -= 0.4;
        } else if (e.kind === 'minion') {
          score += 0.9;
        } else if (e.kind === 'monster') {
          score += 0.8;
          if (e.state === 'combat' && e.target && e.target.team === h.team) score -= 2.2;
        } else if (e.kind === 'tower') {
          score += 1.2;
        } else if (e.kind === 'core') {
          score += 0.8;
        }
        if (score < bestScore) { bestScore = score; best = e; }
      };
      for (const e of this.heroes) if (e.team !== h.team) consider(e);
      for (const m of this.minions) if (m.team !== h.team) consider(m);
      for (const st of this.structures) if (st.team !== h.team) consider(st);
      const cur = ai.target;
      if (!best && hpPct > 0.55 && cur && cur.kind === 'monster' && !cur.dead) {
        // finish a monster we already provoked
        best = cur;
      } else if (!best && hpPct > 0.6) {
        for (const mon of this.monsters) {
          if (mon.dead) continue;
          if (this._dist(px, pz, mon.pos.x, mon.pos.y) < 11) { consider(mon); }
        }
      }
      // stick with the current target for a moment if it is still close & valid
      if (cur && !cur.dead && cur.kind === 'hero' && cur.invulnUntil <= now && !behindFront(cur.pos.y) &&
          this._dist(px, pz, cur.pos.x, cur.pos.y) < s.range + 5) {
        if (!best || best.kind !== 'hero' || bestScore > this._dist(px, pz, cur.pos.x, cur.pos.y) - 1.2) {
          ai.target = cur;
          return this._botFight(h, cur, ai, s, hpPct);
        }
      }
      ai.target = best;
    }

    const t = ai.target;
    if (!t || t.dead || ((t.kind === 'tower' || t.kind === 'core') && t.invulnerable) || (t.kind === 'hero' && t.invulnUntil > now)) {
      ai.target = null;
    }
    if (ai.target) return this._botFight(h, ai.target, ai, s, hpPct);

    // march toward the next enemy objective and stage just outside tower range
    let obj = null;
    if (!eT.outer.dead) obj = eT.outer;
    else if (!eT.inner.dead) obj = eT.inner;
    else obj = this.cores[enemyTeam];
    let stageZ = clamp(pz + dir * 8, WORLD.minZ + 4, WORLD.maxZ - 4);
    if (obj) stageZ = clamp(obj.pos.y - dir * 12.2, WORLD.minZ + 3.5, WORLD.maxZ - 3.5);
    const stageX = laneX(stageZ) + ai.laneSide * 0.9;
    const dx = stageX - px, dz = stageZ - pz, dl = Math.hypot(dx, dz) || 1;
    if (dl < 1.6) return { x: 0, z: 0 };
    return { x: dx / dl, z: dz / dl };
  }

  _botFight(h, tgt, ai, s, hpPct) {
    const now = this.time, px = h.pos.x, pz = h.pos.y;
    const tx = tgt.pos.x, tz = tgt.pos.y;
    const dx = tx - px, dz = tz - pz;
    const dist = Math.hypot(dx, dz) || 0.001;
    const ux = dx / dist, uz = dz / dist;
    const reach = s.range + (tgt.radius || 0) * 0.72 + 0.25;

    // cast a suitable ability
    if (now >= ai.nextSkillAt && !h.dash && !h.channel) {
      let cast = -1, aimT = V2(tx, tz);
      for (let i = 0; i < 3; i++) {
        const sk = h.hero.skills[i];
        if (!sk || h.cds[i] > 0 || h.mp < sk.mana || skillLevelFor(h.level, i) <= 0) continue;
        if (sk.type === 'heal') {
          if (hpPct < 0.62 || this._botAllyNeedsHeal(h, sk.radius || 5)) { cast = i; aimT = V2(px, pz); }
          if (cast >= 0) break;
          continue;
        }
        if (sk.type === 'dash') {
          if (dist > reach + 0.8 && dist <= Math.min(sk.dist || sk.range || 6, 7.5)) {
            cast = i; aimT = V2(tx, tz); break;
          }
          continue;
        }
        if (sk.type === 'nova') {
          if (dist > (sk.radius || 4) * 0.82 + (tgt.radius || 0)) continue;
        } else if (sk.type === 'aoe') {
          if (dist > (sk.range || 8) + (tgt.radius || 0)) continue;
          if (i === 2 && tgt.kind === 'minion' && hpPct > 0.55) {
            let cnt = 0;
            for (const m of this.minions) {
              if (m.team === h.team || m.dead) continue;
              if (this._dist(m.pos.x, m.pos.y, tx, tz) <= (sk.radius || 4)) cnt++;
            }
            if (cnt < 3) continue;
          }
        } else {
          if (dist > (sk.range || 8) + (tgt.radius || 0)) continue;
        }
        cast = i;
        aimT = V2(tx + ux * 0.9, tz + uz * 0.9);
        break;
      }
      if (cast >= 0) {
        if (this._castSkill(h, cast, aimT)) {
          ai.nextSkillAt = now + 0.55 + Math.random() * 0.9;
        }
      }
    }

    if (dist <= reach + 0.35) {
      this._heroBasicAttack(h, tgt);
      if (tgt.kind === 'hero' && h.attackCooldown > 0.12 && !h.dash && !h.channel) {
        const orbit = ai.strafeDir || 1;
        return { x: -uz * orbit * 0.6 - ux * 0.08, z: ux * orbit * 0.6 - uz * 0.08 };
      }
      return { x: 0, z: 0 };
    }
    return { x: ux, z: uz };
  }

  // ======================================================================
  //  MODALS, SHOP & SCOREBOARD
  // ======================================================================
  openModal(name) {
    if (!name || this.ended) return;
    if (this.modal === name) return;
    this.modal = name;
    const map = { pause: this.dom.modalPause, shop: this.dom.modalShop, score: this.dom.modalScore };
    for (const key of Object.keys(map)) map[key]?.classList.toggle('show', key === name);
    this.keys.clear(); this._resetJoystick();
    if (name === 'pause') {
      if (this.dom.pauseScoreLine) this.dom.pauseScoreLine.textContent = `${this.teamKills[0]} — ${this.teamKills[1]} · ${this._fmtTime(this.matchTime)}`;
      const tip = $('pause-tip');
      if (tip) tip.textContent = TIPS[Math.floor(Math.random() * TIPS.length)];
    } else if (name === 'shop') {
      this._renderShop();
    } else if (name === 'score') {
      this._renderScore();
    }
    this.audio?.sfx('click', { vol: 0.6 });
  }

  closeModal() {
    if (!this.modal || this.modal === 'end') return;
    this.modal = null;
    this.scoreTab = false;
    for (const el of [this.dom.modalPause, this.dom.modalShop, this.dom.modalScore]) el?.classList.remove('show');
    this.audio?.sfx('click', { vol: 0.45 });
  }

  _renderShop() {
    const p = this.player;
    if (!p || !this.dom.shopGrid) return;
    const owned = new Set(p.items.map((i) => i.id));
    const gold = Math.floor(p.gold);
    if (this.dom.shopGold) this.dom.shopGold.textContent = String(gold);
    const full = p.items.length >= 6;
    this.dom.shopGrid.innerHTML = ITEMS.map((it) => {
      const has = owned.has(it.id);
      const dis = has || full || p.gold < it.cost;
      return `<button class="shop-item${has ? ' owned' : ''}" type="button" data-buy="${it.id}" style="--ic-col:${it.color}"${dis ? ' disabled' : ''}>
        <span class="si-icon">${icon(it.icon)}</span>
        <span class="si-body"><span class="si-name">${it.name}</span><span class="si-desc">${it.desc}</span></span>
        ${has ? '<span class="si-owned">OWNED</span>' : `<span class="si-cost">${icon('coin')}${it.cost}</span>`}
      </button>`;
    }).join('');
    if (this.dom.shopHint) {
      this.dom.shopHint.textContent = full
        ? 'Item slots full · 6 / 6 equipped'
        : `Up to 6 items · ${p.items.length} / 6 equipped · purchases apply immediately`;
    }
  }

  _buyPlayerItem(id) {
    const p = this.player, it = ITEM_MAP[id];
    if (!p || !it || this.modal !== 'shop') return false;
    if (p.items.length >= 6 || p.items.some((i) => i.id === id) || p.gold < it.cost) {
      this.audio?.sfx('error', { vol: 0.5 });
      return false;
    }
    p.gold -= it.cost;
    p.items.push(it);
    p.shopCount++;
    this._recalcStats(p);
    this.audio?.sfx('buy', { vol: 0.9 });
    this._renderShop();
    this._updateUI(0);
    return true;
  }

  _renderScore() {
    const p = this.player;
    if (!p || !this.dom.scoreBody) return;
    const t = this.time;
    const table = (team, cls, label) => {
      const list = this.heroes.filter((h) => h.team === team)
        .sort((a, b) => (b.kills * 2 + b.assists + b.cs * 0.05) - (a.kills * 2 + a.assists + a.cs * 0.05));
      const kills = list.reduce((n, h) => n + h.kills, 0);
      const rows = list.map((h) => {
        const items = Array.from({ length: 6 }, (_, i) => h.items[i]
          ? `<span class="sr-item" style="--c:${h.items[i].color}">${icon(h.items[i].icon)}</span>`
          : '<span class="sr-item empty">·</span>').join('');
        const resp = h.dead ? ` · <span class="sr-resp">Respawn ${Math.max(0, Math.ceil(h.respawnAt - t))}s</span>` : '';
        const power = Math.round(h.stats.attack + h.stats.power);
        return `<div class="score-row${h.isPlayer ? ' is-me' : ''}${h.dead ? ' dead' : ''}">
          <div class="sr-hero">${heroAvatar(h.hero, this.portraits, '')}<div><b>${h.name}${h.isPlayer ? ' (You)' : ''}</b><em>Lv ${h.level} · ${h.hero.role}${resp}</em></div></div>
          <div class="sr-num">${h.kills}/${h.deaths}/${h.assists}</div>
          <div class="sr-num">${Math.floor(h.gold)}</div>
          <div class="sr-num">${h.cs}</div>
          <div class="sr-num">${Math.round(h.damageDealt)}</div>
          <div class="sr-items">${items}</div>
          <div class="sr-num">${power}</div>
        </div>`;
      }).join('');
      return `<div class="score-table ${cls}">
        <div class="score-table-head">${label}<b>${kills} Kills</b></div>
        <div class="scroll-x">${rows}</div>
      </div>`;
    };
    this.dom.scoreBody.innerHTML = table(0, 'blue', 'DAWN') + table(1, 'red', 'EMBER');
    if (this.dom.scoreSub) this.dom.scoreSub.textContent = `${this._fmtTime(this.matchTime)} · KDA / Gold / CS / Damage / Items / Power`;
  }

  // ======================================================================
  //  END OF MATCH
  // ======================================================================
  _endMatch(winnerTeam, reason = 'core') {
    if (this.ended) return;
    this.ended = true;
    this.winner = winnerTeam;
    this.endReason = reason;
    this.modal = 'end';
    for (const el of [this.dom.modalPause, this.dom.modalShop, this.dom.modalScore]) el?.classList.remove('show');
    this.dom.modalEnd?.classList.add('show');
    this.keys.clear(); this._resetJoystick();

    const p = this.player;
    const won = winnerTeam === p.team;
    const card = $('end-card');
    if (card) card.classList.toggle('lose', !won);
    if (this.dom.endTitle) this.dom.endTitle.textContent = won ? 'VICTORY' : 'DEFEAT';
    let sub;
    if (reason === 'surrender') sub = 'Your squad conceded the battle. Regroup and reclaim the bridge.';
    else if (won) sub = 'The enemy Core lies shattered. Dawn reigns over the Celestial Bridge!';
    else sub = 'Your Core has fallen. The Ember legion claims the bridge — for now.';
    if (this.dom.endSub) this.dom.endSub.textContent = sub;
    if (this.dom.endKda) this.dom.endKda.textContent = `${p.kills} / ${p.deaths} / ${p.assists}`;
    if (this.dom.endGold) this.dom.endGold.textContent = String(Math.floor(p.goldEarned));
    if (this.dom.endDamage) this.dom.endDamage.textContent = String(Math.round(p.damageDealt));
    if (this.dom.endTime) this.dom.endTime.textContent = this._fmtTime(this.matchTime);
    if (this.dom.endScore) this.dom.endScore.textContent = `${this.teamKills[0]} — ${this.teamKills[1]}`;
    this.audio?.sfx(won ? 'victory' : 'defeat', { vol: 1 });
  }

  // ======================================================================
  //  SIMULATION STEP
  // ======================================================================
  _step(dt) {
    if (this.ended) return;
    this.time += dt;
    this.matchTime += dt;
    this.frame++;
    if (this.matchTime >= this.nextWaveAt) {
      this._spawnWave();
      this.nextWaveAt += 22;
    }
    this._updateDashes();
    this._updateHeroes(dt);
    this._updateProjectiles(dt);
    this._updateZones(dt);
    this._updateMinions(dt);
    this._updateStructures(dt);
    this._updateMonsters(dt);
    this._updateFloats();
    this._updateAnnounce();
    this._updateFeed();
    this._updateBars();
  }

  // ======================================================================
  //  CAMERA, AIM, UI & MINIMAP
  // ======================================================================
  _updateCamera(dt) {
    const p = this.player;
    if (!p) return;
    const o = this.portrait ? { y: 27.5, z: 23, look: 3.8 } : { y: 21.5, z: 17.5, look: 4.6 };
    const fx = p.pos.x, fz = p.pos.y;
    const k = 1 - Math.exp(-dt * (this.ended ? 1.2 : 5.2));
    this.camTarget.x += (fx - this.camTarget.x) * k;
    this.camTarget.y += (o.y - this.camTarget.y) * k;
    this.camTarget.z += (fz + o.z - this.camTarget.z) * k;
    this.camLook.x += (fx + p.facing.x * 1.2 - this.camLook.x) * k;
    this.camLook.y += (0.6 - this.camLook.y) * k;
    this.camLook.z += (fz - o.look - this.camLook.z) * k;

    let sx = 0, sy = 0;
    if (this.shake > 0.001) {
      this.shake = Math.max(0, this.shake - dt * 2.4);
      const amp = this.shake * 0.4;
      sx = (Math.random() - 0.5) * amp;
      sy = (Math.random() - 0.5) * amp;
    }
    this.camera.position.set(this.camTarget.x + sx, this.camTarget.y + sy, this.camTarget.z);
    this.camera.lookAt(this.camLook.x, this.camLook.y, this.camLook.z);

    if (this.sun) {
      this.sun.position.set(fx - 15, 38, fz + 13);
      this.sun.target.position.set(fx, 0, fz);
      this.sun.target.updateMatrixWorld();
    }
  }

  _updateAim(dt) {
    const p = this.player, ind = this.aimIndicator;
    if (!ind) return;
    if (this.hasMouseAim && !this.touchMode && !this.modal) this._updateAimFromMouse();
    const show = !this.modal && !this.ended && !p.dead && !this.touchMode;
    ind.visible = show;
    if (show) {
      ind.position.x = this.aim.x;
      ind.position.z = this.aim.y;
      ind.rotation.y = this.time * 0.7;
    }
  }

  _drawMinimap() {
    const ctx = this.mm, cv = this.dom.minimap;
    if (!ctx || !cv) return;
    const W = cv.width, H = cv.height;
    const X = (x) => ((x - WORLD.minX) / (WORLD.maxX - WORLD.minX)) * W;
    const Z = (z) => ((z - WORLD.minZ) / (WORLD.maxZ - WORLD.minZ)) * H;
    ctx.clearRect(0, 0, W, H);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, 'rgba(74, 24, 32, 0.94)');
    bg.addColorStop(0.48, 'rgba(9, 36, 42, 0.94)');
    bg.addColorStop(1, 'rgba(12, 42, 76, 0.95)');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    // river
    ctx.fillStyle = 'rgba(70, 165, 215, 0.24)';
    ctx.fillRect(0, Z(-5.2), W, Z(5.2) - Z(-5.2));
    ctx.strokeStyle = 'rgba(160, 230, 255, 0.22)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, Z(-5.2)); ctx.lineTo(W, Z(-5.2)); ctx.moveTo(0, Z(5.2)); ctx.lineTo(W, Z(5.2)); ctx.stroke();

    // lane
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(255, 226, 165, 0.16)'; ctx.lineWidth = 22;
    ctx.beginPath();
    for (let z = -62; z <= 62; z += 4) { const x = X(laneX(z)), y = Z(z); if (z === -62) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 232, 180, 0.32)'; ctx.lineWidth = 2; ctx.stroke();

    // structures
    for (const s of this.structures) {
      const x = X(s.pos.x), y = Z(s.pos.y);
      if (s.dead) {
        const r = s.kind === 'core' ? 5.5 : 3.6;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'; ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r);
        ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r);
        ctx.stroke();
        continue;
      }
      const col = s.team === 0 ? '#67d0ff' : '#ff756b';
      ctx.fillStyle = col; ctx.strokeStyle = 'rgba(0, 0, 0, 0.55)'; ctx.lineWidth = 1;
      if (s.kind === 'core') {
        ctx.beginPath(); ctx.arc(x, y, 6, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.beginPath(); ctx.arc(x, y, 2.3, 0, 6.283); ctx.fill();
      } else {
        ctx.fillRect(x - 4, y - 4, 8, 8); ctx.strokeRect(x - 4, y - 4, 8, 8);
      }
    }

    // jungle camps
    for (const mon of this.monsters) {
      if (mon.dead) continue;
      const x = X(mon.pos.x), y = Z(mon.pos.y);
      ctx.fillStyle = mon.buffType === 'red' ? '#ffb06c' : '#8fdcff';
      ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 6.283); ctx.fill();
    }

    // minions
    for (const m of this.minions) {
      if (m.dead) continue;
      ctx.fillStyle = m.team === 0 ? 'rgba(110, 205, 255, 0.85)' : 'rgba(255, 126, 116, 0.85)';
      ctx.fillRect(X(m.pos.x) - 1.2, Z(m.pos.y) - 1.2, 2.4, 2.4);
    }

    // heroes
    for (const h of this.heroes) {
      if (h.dead) continue;
      const x = X(h.pos.x), y = Z(h.pos.y);
      if (h.isPlayer) {
        ctx.fillStyle = '#ffe08a'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(x, y, 5.4, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + h.facing.x * 9, y + h.facing.y * 9); ctx.stroke();
      } else {
        ctx.fillStyle = h.team === 0 ? '#57b8ff' : '#ff5a52';
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.6)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(x, y, 4.3, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath(); ctx.arc(x - 1.2, y - 1.2, 1.1, 0, 6.283); ctx.fill();
      }
    }
  }

  _updateUI(dt) {
    const p = this.player, d = this.dom;
    if (!p || !d.hudHpFill) return;

    d.scoreBlue.textContent = String(this.teamKills[0]);
    d.scoreRed.textContent = String(this.teamKills[1]);
    d.gameTimer.textContent = this._fmtTime(this.matchTime);
    d.hudKda.textContent = `${p.kills} / ${p.deaths} / ${p.assists}`;
    d.hudGold.textContent = String(Math.floor(p.gold));
    d.hudCs.textContent = String(p.cs);
    d.hudLevel.textContent = String(p.level);
    d.hudHeroName.textContent = p.hero.name;

    const hpPct = clamp(p.hp / p.maxHp, 0, 1);
    d.hudHpFill.style.width = `${hpPct * 100}%`;
    d.hudHpText.textContent = `${Math.ceil(p.hp)} / ${Math.round(p.maxHp)}`;
    d.hudHpFill.parentElement.classList.toggle('low', hpPct < 0.3);
    d.hudMpFill.style.width = `${clamp(p.mp / p.maxMp, 0, 1) * 100}%`;
    d.hudMpText.textContent = `${Math.floor(p.mp)} / ${Math.round(p.maxMp)}`;
    const need = heroNeedXp(p.level);
    const xpPct = p.level >= 15 ? 0 : clamp(p.xp / need, 0, 1);
    d.hudXpFill.style.width = `${xpPct * 100}%`;
    d.hudXpText.textContent = p.level >= 15 ? 'MAX LEVEL' : `${Math.floor(p.xp)} / ${need}`;

    // skill buttons
    if (this.skillBtns) {
      for (let i = 0; i < this.skillBtns.length; i++) {
        const btn = this.skillBtns[i];
        const sk = p.hero.skills[i];
        if (!sk) continue;
        const slv = skillLevelFor(p.level, i);
        const cd = p.cds[i];
        const cooling = slv > 0 && cd > 0.04;
        btn.classList.toggle('is-locked', slv <= 0);
        btn.classList.toggle('cooling', cooling);
        btn.classList.toggle('no-mana', slv > 0 && p.mp < sk.mana);
        const cdEl = btn.querySelector('.skill-cd');
        const lvEl = btn.querySelector('.skill-lv');
        if (cdEl) {
          if (slv <= 0) { cdEl.textContent = i === 2 ? 'LV 4' : 'LOCKED'; cdEl.style.setProperty('--pct', '100'); }
          else if (cooling) {
            cdEl.textContent = cd >= 1 ? String(Math.ceil(cd)) : cd.toFixed(1);
            cdEl.style.setProperty('--pct', String(clamp((1 - cd / Math.max(0.01, p.cdMax[i])) * 100, 0, 100)));
          } else {
            cdEl.textContent = '';
            cdEl.style.setProperty('--pct', '0');
          }
        }
        if (lvEl) lvEl.textContent = slv > 0 ? `Lv ${slv}` : (i === 2 ? 'Lv 4' : 'Lv 1');
      }
    }

    // battle spell cooldowns
    if (d.btnHeal) {
      d.btnHeal.classList.toggle('cooling', p.healCd > 0.04);
      d.healCd.textContent = p.healCd > 0.04 ? String(Math.ceil(p.healCd)) : '';
    }
    if (d.btnRecall) {
      d.btnRecall.classList.toggle('cooling', p.recallCd > 0.04);
      d.recallCd.textContent = p.recallCd > 0.04 ? String(Math.ceil(p.recallCd)) : '';
    }

    // recall channel
    if (d.channelBar) {
      const ch = p.channel && p.channel.type === 'recall' ? p.channel : null;
      d.channelBar.classList.toggle('show', !!ch && !this.ended);
      if (ch) {
        const frac = clamp((this.time - ch.start) / Math.max(0.01, ch.until - ch.start), 0, 1);
        d.channelText.textContent = `Recalling... ${Math.ceil(Math.max(0, ch.until - this.time))}s`;
        d.channelFill.style.width = `${frac * 100}%`;
      }
    }

    // respawn overlay
    if (d.respawnOverlay) {
      const dead = p.dead && !this.ended;
      d.respawnOverlay.classList.toggle('show', dead);
      if (dead) d.respawnTime.textContent = String(Math.max(0, Math.ceil(p.respawnAt - this.time)));
    }

    // buff chips
    if (d.buffBar) {
      const t = this.time, chips = [];
      if (p.buffs.redUntil > t) chips.push(`<span class="buff red">DMG <b>${Math.ceil(p.buffs.redUntil - t)}s</b></span>`);
      if (p.buffs.blueUntil > t) chips.push(`<span class="buff blue">CDR <b>${Math.ceil(p.buffs.blueUntil - t)}s</b></span>`);
      if (p.hot && p.hot.until > t && !p.dead) chips.push(`<span class="buff green">Regen <b>${Math.ceil(p.hot.until - t)}s</b></span>`);
      if (p.shield > 0.5 && p.shieldUntil > t && !p.dead) chips.push(`<span class="buff">Shield <b>${Math.round(p.shield)}</b></span>`);
      if (p.stunUntil > t && !p.dead) chips.push('<span class="buff red">Stunned</span>');
      const html = chips.join('');
      if (html !== this._buffHtml) { this._buffHtml = html; d.buffBar.innerHTML = html; }
    }

    // fade the control hint after the opening seconds
    if (!this._hintFaded && this.matchTime > 18) {
      this._hintFaded = true;
      if (d.gameHint) d.gameHint.style.opacity = '0';
    }

    // throttled panels
    this.minimapAcc = (this.minimapAcc || 0) + dt;
    if (this.minimapAcc > 0.1) { this.minimapAcc = 0; this._drawMinimap(); }
    this.uiAcc = (this.uiAcc || 0) + dt;
    if (this.uiAcc > 0.05) {
      this.uiAcc = 0;
      if (this.modal === 'score') {
        this._scoreAcc = (this._scoreAcc || 0) + 0.05;
        if (this._scoreAcc > 0.45) { this._scoreAcc = 0; this._renderScore(); }
      }
      if (this.modal === 'shop' && d.shopGold) d.shopGold.textContent = String(Math.floor(p.gold));
    }
  }

  // ======================================================================
  //  MAIN FRAME
  // ======================================================================
  update(dt) {
    if (this.disposed) return;
    if (!this.modal && !this.ended) {
      this._step(dt);
    } else if (this.ended) {
      // keep the aftermath alive behind the end card
      this.time += dt * 0.35;
      this._updateFloats();
      this._updateFeed();
      this._updateBars();
    }
    this._updateCamera(dt);
    this._updateAim(dt);
    this._updateUI(dt);
    if (this.renderer) this.renderer.render(this.scene, this.camera);
  }
}
