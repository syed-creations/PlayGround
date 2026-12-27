import '@fontsource/bebas-neue/400.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/800.css';
import './style.css';

import * as THREE from 'three';
import { createWorld } from './world.js';
import { createBallMesh, createBallTrail } from './ball.js';
import { GameAudio } from './audio.js';
import { Game } from './game.js';
import { GameUI } from './ui.js';

const $ = (id) => document.getElementById(id);
const app = $('app');
const canvas = $('stage');

/* ------------------------------------------------------------------ */
/*  Renderer                                                           */
/* ------------------------------------------------------------------ */

let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
    stencil: false,
  });
} catch (err) {
  console.error('WebGL unavailable', err);
  const line = document.querySelector('.boot-line');
  if (line) line.textContent = 'This browser could not start WebGL. Try a recent Chrome, Edge, Firefox or Safari.';
  throw err;
}

renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.04;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 900);

const world = createWorld(scene, renderer);
const ballMesh = createBallMesh();
const trail = createBallTrail(scene);
const audio = new GameAudio();

/* ------------------------------------------------------------------ */
/*  UI wiring + match                                                  */
/* ------------------------------------------------------------------ */

let ui;
let game;
let muted = false;
let joyPointer = null;

function toggleMute() {
  muted = !muted;
  audio.unlock();
  audio.setMuted(muted);
  ui.setMuted(muted);
  if (!muted) audio.ui();
}

function resetTouch() {
  if (!game) return;
  game.releaseShoot();
  game.setJoystick(0, 0);
  game.setTouchSprint(false);
  const joy = $('joystick');
  const knob = $('joy-knob');
  if (joy) joy.classList.remove('active');
  if (knob) knob.style.transform = 'translate3d(0px, 0px, 0)';
  for (const id of ['tbtn-shoot', 'tbtn-pass', 'tbtn-switch', 'tbtn-sprint']) {
    const b = $(id);
    if (b) b.classList.remove('pressed');
  }
  joyPointer = null;
}

function togglePause() {
  if (!game) return;
  if (game.paused) {
    game.resume();
    ui.setPaused(false);
    audio.ui();
    return;
  }
  if (game.pause()) {
    resetTouch();
    ui.setPaused(true, game.snapshot);
    audio.ui();
  }
}

function toggleCamera() {
  if (!game || game.paused) return;
  if (game.state === 'menu' || game.state === 'halftime' || game.state === 'fulltime') return;
  const mode = game.toggleCameraMode();
  ui.flashCamera(mode);
}

function startOrResume() {
  audio.unlock();
  if (!game) return;
  if (game.state === 'menu') {
    resetTouch();
    game.startMatch();
  } else if (game.state === 'halftime') {
    resetTouch();
    game.startSecondHalf();
  } else if (game.state === 'fulltime') {
    resetTouch();
    game.startMatch();
  }
}

function restartMatch() {
  audio.unlock();
  resetTouch();
  game.startMatch();
  audio.ui();
}

function quitToMenu() {
  resetTouch();
  game.quitToMenu();
  audio.ui();
}

ui = new GameUI({
  play: startOrResume,
  resume: togglePause,
  restart: restartMatch,
  quit: quitToMenu,
  secondHalf: () => {
    resetTouch();
    audio.ui();
    game.startSecondHalf();
  },
  rematch: startOrResume,
  mute: toggleMute,
  togglePause,
  toggleCamera,
});

game = new Game({
  scene,
  camera,
  renderer,
  world,
  audio,
  ballMesh,
  trail,
  hooks: {
    onHotkey(action) {
      if (action === 'camera') toggleCamera();
      else if (action === 'mute') toggleMute();
      else if (action === 'pause') togglePause();
      else if (action === 'primary') startOrResume();
      else if (action === 'hidden' && (game.state === 'play' || game.state === 'kickoff' || game.state === 'goal')) {
        if (!game.paused && game.pause()) {
          resetTouch();
          ui.setPaused(true, game.snapshot);
        }
      }
    },
    onState(state) {
      if (state !== 'play' && state !== 'kickoff' && state !== 'goal') resetTouch();
      ui.onState(state, game);
      if (state === 'fulltime' || state === 'halftime' || state === 'menu') {
        for (const id of ['tbtn-shoot', 'tbtn-pass', 'tbtn-switch', 'tbtn-sprint']) {
          const b = $(id);
          if (b) b.classList.remove('pressed');
        }
      }
    },
    onGoal(info) {
      ui.showGoal(info);
    },
    onEvent(name, data) {
      ui.event(name, data);
    },
    onHalftime(summary) {
      ui.setSummary(summary);
    },
  },
});

ui.setMuted(muted);

/* ------------------------------------------------------------------ */
/*  Touch controls                                                     */
/* ------------------------------------------------------------------ */

const coarse =
  (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
  (navigator.maxTouchPoints > 0 && !(window.matchMedia && window.matchMedia('(any-pointer: fine)').matches));
ui.setTouch(!!coarse);

function bindHoldButton(id, onDown, onUp) {
  const el = $(id);
  if (!el) return;
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    audio.unlock();
    try {
      el.setPointerCapture(e.pointerId);
    } catch {}
    el.classList.add('pressed');
    onDown && onDown(e);
  });
  const up = (e) => {
    if (e) e.preventDefault();
    el.classList.remove('pressed');
    onUp && onUp(e);
  };
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.addEventListener('lostpointercapture', () => {
    el.classList.remove('pressed');
    onUp && onUp();
  });
  el.addEventListener('contextmenu', (e) => e.preventDefault());
}

bindHoldButton(
  'tbtn-shoot',
  () => game.pressShoot(),
  () => game.releaseShoot()
);
bindHoldButton(
  'tbtn-sprint',
  () => {
    game.setTouchSprint(true);
    // Re-assert shooting if the finger is somehow resting on the shoot button is not needed here.
  },
  () => game.setTouchSprint(false)
);
bindHoldButton(
  'tbtn-pass',
  () => game.pressPass(),
  null
);
bindHoldButton(
  'tbtn-switch',
  () => game.pressSwitch(),
  null
);

(function bindJoystick() {
  const joy = $('joystick');
  const knob = $('joy-knob');
  if (!joy || !knob) return;
  const MAX = 36;

  const move = (e) => {
    const r = joy.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const rad = r.width / 2;
    let dx = (e.clientX - cx) / rad;
    let dy = (e.clientY - cy) / rad;
    const len = Math.hypot(dx, dy);
    if (len > 1) {
      dx /= len;
      dy /= len;
    }
    // small dead zone keeps the knob steady under a resting thumb
    const dead = 0.1;
    const mag = Math.hypot(dx, dy);
    let ox = dx;
    let oy = dy;
    if (mag < dead) {
      ox = 0;
      oy = 0;
    } else if (mag > dead) {
      const scaled = (mag - dead) / (1 - dead) / mag;
      ox *= scaled;
      oy *= scaled;
    }
    knob.style.transform = `translate3d(${ox * MAX}px, ${oy * MAX}px, 0)`;
    // Screen right is world -X (camera looks up-field), screen up is +Z.
    game.setJoystick(ox, -oy);
  };

  const release = (e) => {
    if (joyPointer === null) return;
    if (e && e.pointerId !== undefined && e.pointerId !== joyPointer) return;
    joyPointer = null;
    joy.classList.remove('active');
    knob.style.transform = 'translate3d(0px, 0px, 0)';
    game.setJoystick(0, 0);
  };

  joy.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    audio.unlock();
    joyPointer = e.pointerId;
    joy.classList.add('active');
    try {
      joy.setPointerCapture(e.pointerId);
    } catch {}
    move(e);
  });
  joy.addEventListener('pointermove', (e) => {
    if (joyPointer !== e.pointerId) return;
    e.preventDefault();
    move(e);
  });
  joy.addEventListener('pointerup', release);
  joy.addEventListener('pointercancel', release);
  joy.addEventListener('lostpointercapture', release);
  joy.addEventListener('contextmenu', (e) => e.preventDefault());
})();

// Any first touch promotes a hybrid device to the touch layout.
window.addEventListener(
  'pointerdown',
  (e) => {
    if (e.pointerType === 'touch' && ui && !ui.touch) ui.setTouch(true);
  },
  { passive: true }
);

// Enable audio on the first user gesture anywhere.
window.addEventListener(
  'pointerdown',
  () => {
    audio.unlock();
  },
  { passive: true }
);

app.addEventListener('contextmenu', (e) => e.preventDefault());
window.addEventListener('dragstart', (e) => e.preventDefault());

/* ------------------------------------------------------------------ */
/*  Resize                                                             */
/* ------------------------------------------------------------------ */

function resize() {
  const w = Math.max(1, app.clientWidth || window.innerWidth);
  const h = Math.max(1, app.clientHeight || window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
resize();

window.addEventListener('resize', resize);
window.addEventListener('orientationchange', () => setTimeout(resize, 160));
if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);
if (typeof ResizeObserver !== 'undefined') {
  try {
    new ResizeObserver(resize).observe(app);
  } catch {}
}

/* ------------------------------------------------------------------ */
/*  Boot + frame loop                                                  */
/* ------------------------------------------------------------------ */

try {
  renderer.compile(scene, camera);
} catch (err) {
  console.warn('Shader precompile skipped', err);
}

// Expose a small handle for debugging / automated checks.
window.__golazo = { game, ui, audio, renderer, scene, camera, world, frame, loop: () => ({ running, simTime, last, err: window.__loopErr || null }) };

let simTime = 0;
let last = performance.now();
let running = false;

function frame(now) {
  const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
  last = now;
  simTime += dt;
  try {
    game.update(dt, simTime);
    renderer.render(scene, camera);
    ui.updateHud(game.snapshot);
  } catch (err) {
    window.__loopErr = String(err && err.stack ? err.stack : err);
    console.error('Frame error', err);
  }
}

function tick(now) {
  requestAnimationFrame(tick);
  window.__tickCount = (window.__tickCount || 0) + 1;
  frame(now);
}

function startLoop() {
  if (running) return;
  running = true;
  last = performance.now();
  requestAnimationFrame(tick);
}

// Draw the opening menu scene immediately, then lift the boot curtain.
game.update(0, 0);
renderer.render(scene, camera);
ui.onState('menu', game);

const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
const timeout = new Promise((r) => setTimeout(r, 700));
Promise.race([fontsReady, timeout]).then(() => {
  ui.bootDone();
  startLoop();
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) last = performance.now();
});
