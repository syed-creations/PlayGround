// Renders crisp 3D hero portraits once at boot using a tiny offscreen renderer.
// If WebGL context creation fails, callers simply fall back to role emblems.
import * as THREE from 'three';
import { buildHeroModel, animateHeroModel, disposeObject, makeGlowTexture } from './models.js';
import { HEROES } from './data.js';

export function generatePortraits() {
  const portraits = {};
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(1);
    renderer.setSize(192, 192, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setClearColor(0x000000, 0);
  } catch (err) {
    console.warn('Portrait renderer unavailable', err);
    return portraits;
  }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(27, 1, 0.1, 40);
  camera.position.set(0.55, 2.95, 6.5);
  camera.lookAt(0, 2.18, 0);
  scene.add(new THREE.HemisphereLight(0xdff1ff, 0x3a3348, 1.25));
  const key = new THREE.DirectionalLight(0xfff2d8, 2.6); key.position.set(-2.2, 4.5, 4.5); scene.add(key);
  const rim = new THREE.DirectionalLight(0x8fdcff, 2.2); rim.position.set(3, 3.2, -3.5); scene.add(rim);
  const fill = new THREE.PointLight(0xffc978, 4, 9, 2); fill.position.set(1.5, 2.2, 2.5); scene.add(fill);

  // soft halo behind the model
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTexture('rgba(255,220,150,0.9)', 'rgba(255,220,150,0)'), transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.position.set(0, 2.2, -1.2); halo.scale.set(5.2, 5.2, 1); scene.add(halo);

  try {
    for (const hero of HEROES) {
      let model;
      try {
        model = buildHeroModel(hero.id, { lobby: true });
        model.scale.setScalar(1.38);
        model.rotation.y = 0.16;
        scene.add(model);
        animateHeroModel(model, 1, 0.6, { lobby: true });
        renderer.render(scene, camera);
        portraits[hero.id] = renderer.domElement.toDataURL('image/png');
      } catch (err) {
        console.warn('Portrait failed for', hero.id, err);
      } finally {
        if (model) { scene.remove(model); disposeObject(model); }
      }
    }
  } finally {
    halo.material.map?.dispose(); halo.material.dispose();
    renderer.dispose();
    renderer.forceContextLoss?.();
  }
  return portraits;
}

export function heroAvatar(cfg, portraits, cls = '') {
  const p = portraits[cfg.id];
  if (p) return `<span class="avatar ${cls}" style="--h1:${cfg.look.accent};--h2:${cfg.look.secondary}"><img src="${p}" alt="" draggable="false"></span>`;
  return `<span class="avatar avatar-fallback ${cls}" style="--h1:${cfg.look.accent};--h2:${cfg.look.secondary}">${cfg.name[0]}</span>`;
}
