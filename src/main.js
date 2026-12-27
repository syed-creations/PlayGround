// ---------------------------------------------------------------------------
// Dawnverse — application shell: boot, lobby UI, scene switching & main loop.
// ---------------------------------------------------------------------------
import '@fontsource/cinzel/700.css';
import '@fontsource/cinzel/800.css';
import '@fontsource/rajdhani/500.css';
import '@fontsource/rajdhani/600.css';
import '@fontsource/rajdhani/700.css';
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import './styles.css';

import * as THREE from 'three';
import { HEROES, HERO_MAP, TIPS, SQUAD, BATTLE_SPELL, ROLE_META } from './data.js';
import { icon, crestSvg } from './icons.js';
import { generatePortraits, heroAvatar } from './portraits.js';
import { LobbyScene } from './lobby.js';
import { Arena } from './arena.js';
import { AudioEngine } from './audio.js';

const $ = (id) => document.getElementById(id);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const state = {
  scene: 'loading',
  selectedHero: 'liora',
  portraits: {},
  lobby: null,
  arena: null,
  audio: new AudioEngine(),
  renderer: null,
  tipIndex: 0,
};

try {
  const saved = localStorage.getItem('dawnverse_hero');
  if (saved && HERO_MAP[saved]) state.selectedHero = saved;
} catch { /* ignore */ }

// ------------------------------------------------------------------ toast
let toastTimer = null;
function toast(msg) {
  let el = $('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    $('app').appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

// ------------------------------------------------------------------ loading helpers
function setLoading(pct, msg) {
  const fill = $('loading-fill');
  if (fill) fill.style.width = `${pct}%`;
  if (msg) $('loading-msg').textContent = msg;
}

// ------------------------------------------------------------------ lobby UI
function renderHeroPanel(hero) {
  const role = ROLE_META[hero.role];
  $('hero-role').textContent = role.label;
  $('hero-role').innerHTML = `${icon(role.icon)}<span>${role.label}</span>`;
  $('hero-specialty').textContent = hero.specialty;
  $('hero-name').textContent = hero.name;
  $('hero-title').textContent = hero.title;
  $('hero-tagline').textContent = `${hero.tagline}”`;
  $('hero-lore').textContent = hero.lore;
  $('hero-role-meta').textContent = role.label;
  const ratings = $('hero-ratings');
  const labels = [['damage', 'Damage'], ['defense', 'Defense'], ['mobility', 'Mobility'], ['difficulty', 'Difficulty']];
  ratings.innerHTML = labels.map(([key, label]) => {
    const v = hero.rating[key];
    return `<div class="rating"><div class="rating-top"><span>${label}</span><b>${v}/5</b></div><div class="rating-pips">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= v ? 'on' : ''}"></i>`).join('')}</div></div>`;
  }).join('');
  $('hero-difficulty').innerHTML = [1, 2, 3, 4, 5].map((n) => `<i class="${n <= hero.difficulty ? 'on' : ''}"></i>`).join('');
  $('enter-sub').textContent = `Play as ${hero.name}`;
  const screen = $('lobby-screen');
  screen.style.setProperty('--accent', hero.look.accent);
  screen.style.setProperty('--h1', hero.look.accent);
}

function buildHeroList() {
  const list = $('hero-list');
  list.innerHTML = HEROES.map((h) => {
    const rm = ROLE_META[h.role];
    return `<button class="hero-card" type="button" role="option" data-hero="${h.id}" style="--h1:${h.look.accent};--h2:${h.look.secondary}" aria-label="${h.name}, ${h.role}">
      ${heroAvatar(h, state.portraits, 'hc-avatar')}
      <span class="hc-name">${h.name}</span>
      <span class="hc-role">${icon(rm.icon)}${rm.label}</span>
    </button>`;
  }).join('');
}

function buildSquad() {
  $('squad-list').innerHTML = SQUAD.map((m) => {
    const hero = HERO_MAP[m.hero];
    const busy = m.status === 'In match';
    return `<div class="squad-row">
      ${heroAvatar(hero, state.portraits, 'sq-avatar')}
      <div><div class="sq-name">${m.name}</div><div class="sq-rank">${m.rank}</div></div>
      <span class="sq-status ${busy ? 'busy' : ''}">${m.status}</span>
    </div>`;
  }).join('');
}

function renderSpell() {
  $('spell-name').textContent = BATTLE_SPELL.name;
  $('spell-desc').textContent = `Restores ${Math.round(BATTLE_SPELL.healPct * 100)}% Health over ${BATTLE_SPELL.duration}s and grants ${Math.round(BATTLE_SPELL.speedBoost * 100)}% bonus Movement Speed.`;
  const cdEl = document.querySelector('.spell-cd');
  if (cdEl) cdEl.textContent = `${BATTLE_SPELL.cd}s`;
}

function selectHero(id, opts = {}) {
  const hero = HERO_MAP[id];
  if (!hero) return;
  const changed = state.selectedHero !== id;
  state.selectedHero = id;
  try { localStorage.setItem('dawnverse_hero', id); } catch { /* ignore */ }
  renderHeroPanel(hero);
  document.querySelectorAll('#hero-list .hero-card').forEach((el) => {
    const on = el.dataset.hero === id;
    el.classList.toggle('selected', on);
    el.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  if (state.lobby) state.lobby.setHero(id, opts.instant);
  if (!opts.silent && state.scene === 'lobby') state.audio.sfx(changed ? 'select' : 'hover');
}

function showScene(name) {
  state.scene = name;
  $('lobby-screen').classList.toggle('active', name === 'lobby');
  $('arena-screen').classList.toggle('active', name === 'arena');
  $('vignette').style.opacity = name === 'lobby' ? '0.55' : '1';
}

function exitArena() {
  if (state.arena) {
    state.arena.dispose();
    state.arena = null;
  }
  document.body.classList.remove('in-arena');
  showScene('lobby');
  state.audio.setMode('lobby');
  if (state.lobby) state.lobby.resize(window.innerWidth, window.innerHeight);
}

function startArena(heroId = state.selectedHero) {
  state.audio.unlock();
  state.audio.sfx('click');
  if (state.arena) { state.arena.dispose(); state.arena = null; }
  state.selectedHero = heroId;
  try { localStorage.setItem('dawnverse_hero', heroId); } catch { /* ignore */ }
  showScene('arena');
  document.body.classList.add('in-arena');
  // make sure help tooltips reflect the selected hero's HUD
  state.arena = new Arena({
    renderer: state.renderer,
    audio: state.audio,
    portraits: state.portraits,
    selectedHeroId: heroId,
    onExit: () => exitArena(),
    onRematch: () => startArena(heroId),
  });
  state.audio.setMode('battle');
  resize();
}

function resize() {
  if (!state.renderer) return;
  const w = window.innerWidth, h = window.innerHeight;
  const pr = Math.min(window.devicePixelRatio || 1, 2);
  state.renderer.setPixelRatio(pr);
  state.renderer.setSize(w, h);
  if (state.lobby) state.lobby.resize(w, h);
  if (state.arena) state.arena.resize();
}

// ------------------------------------------------------------------ boot
async function boot() {
  setLoading(8, 'Summoning the citadel');
  $('lobby-crest').innerHTML = crestSvg();
  $('loading-crest').innerHTML = crestSvg();
  document.querySelectorAll('#lobby-screen [data-ic], #loading [data-ic]').forEach((el) => {
    el.innerHTML = icon(el.dataset.ic);
  });
  renderSpell();
  await wait(30);

  setLoading(22, 'Painting hero portraits');
  await wait(20);
  state.portraits = generatePortraits();
  setLoading(58, 'Constructing the sky citadel');
  await wait(20);

  const canvas = $('game-canvas');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    console.error('WebGL unavailable', err);
    setLoading(100, 'WebGL is required to run this game');
    $('loading-msg').textContent = 'WebGL could not be initialised in this browser.';
    return;
  }
  state.renderer = renderer;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  setLoading(72, 'Raising the showroom dais');
  await wait(20);
  state.lobby = new LobbyScene(renderer);

  buildHeroList();
  buildSquad();
  selectHero(state.selectedHero, { instant: true, silent: true });
  resize();
  setLoading(94, 'Warming up the arena');
  await wait(20);

  bindLobbyEvents();
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', () => setTimeout(resize, 120));

  setLoading(100, 'Ready');
  await wait(60);
  showScene('lobby');
  $('loading').classList.add('hide');
  state.audio.setMode('lobby');
  requestAnimationFrame(frame);
  setTimeout(() => { const l = $('loading'); if (l) l.style.display = 'none'; }, 800);
}

function bindLobbyEvents() {
  $('hero-list').addEventListener('click', (e) => {
    const card = e.target.closest('[data-hero]');
    if (card) selectHero(card.dataset.hero);
  });
  $('hero-list').addEventListener('pointerover', (e) => {
    const card = e.target.closest('[data-hero]');
    if (card && card.dataset.hero !== state.selectedHero) state.audio.sfx('hover');
  });
  $('enter-arena').addEventListener('click', () => startArena());
  $('enter-arena').addEventListener('pointerenter', () => state.audio.sfx('hover'));

  $('lobby-mute').addEventListener('click', () => {
    state.audio.unlock();
    const muted = state.audio.toggle();
    refreshMuteButton(muted);
  });
  refreshMuteButton(state.audio.muted);

  $('lobby-gear').addEventListener('click', () => {
    state.audio.sfx('click');
    toast('Audio can be toggled from the speaker button or with M.');
  });

  document.querySelectorAll('[data-lobby-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.audio.unlock();
      state.audio.sfx('click');
      const key = btn.dataset.lobbyNav;
      if (key === 'heroes') toast('Pick any hero from the roster on the right.');
      else if (key === 'codex') toast('Codex: last-hit minions for gold, push with waves, shatter the Core.');
      else if (key === 'events') toast('No live events — the Celestial Bridge brawl is always open.');
      else { document.querySelectorAll('[data-lobby-nav]').forEach((b) => b.classList.toggle('active', b === btn)); }
    });
  });

  // rotating tips
  const tipEl = $('lobby-tip');
  const setTip = () => { tipEl.textContent = TIPS[state.tipIndex % TIPS.length]; state.tipIndex++; };
  setTip();
  setInterval(() => { if (state.scene === 'lobby') setTip(); }, 6500);

  // parallax for the showroom
  window.addEventListener('pointermove', (e) => {
    if (state.scene !== 'lobby' || !state.lobby) return;
    state.lobby.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
  });

  // unlock audio on first gesture
  const unlock = () => {
    state.audio.unlock();
    if (state.audio.mode && state.audio.mode !== 'off') state.audio.setMode(state.audio.mode);
  };
  window.addEventListener('pointerdown', unlock, { capture: true });
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyM' && !e.repeat) {
      state.audio.unlock();
      refreshMuteButton(state.audio.toggle());
    }
    if (e.code === 'Enter' && state.scene === 'lobby') { e.preventDefault(); startArena(); }
  });
}

function refreshMuteButton(muted) {
  const btn = $('lobby-mute');
  if (!btn) return;
  btn.innerHTML = icon(muted ? 'mute' : 'sound');
  btn.classList.toggle('off', muted);
  const arenaBtn = document.querySelector('#arena-screen [data-ic="sound"]');
  void arenaBtn;
}

// ------------------------------------------------------------------ main loop
let lastT = 0;
function frame(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000 || 0.016));
  lastT = now;
  if (state.scene === 'lobby' && state.lobby && state.renderer) {
    state.lobby.update(dt);
    state.renderer.render(state.lobby.scene, state.lobby.camera);
  } else if (state.scene === 'arena' && state.arena) {
    state.arena.update(dt);
  }
  requestAnimationFrame(frame);
}

// debugging / automation hooks (used for smoke tests)
window.__dawnverse = {
  get scene() { return state.scene; },
  get arena() { return state.arena; },
  get lobby() { return state.lobby; },
  state,
  selectHero,
  startArena,
  exitArena,
  toast,
};

boot().catch((err) => {
  console.error('Boot failed', err);
  setLoading(100, 'Something went wrong while starting the game');
  const msg = $('loading-msg');
  if (msg) msg.textContent = `Startup error: ${err?.message || err}`;
});
