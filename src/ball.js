import * as THREE from 'three';
import { FIELD, clamp } from './config.js';

/**
 * Classic black-and-white match ball: a geodesic sphere coloured so the
 * triangles around the 12 icosahedron vertices form the black pentagons.
 */
export function createBallMesh() {
  const r = FIELD.ballR;
  const detail = 3;
  const geo = new THREE.IcosahedronGeometry(r, detail);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  // Unique icosahedron vertices
  const base = new THREE.IcosahedronGeometry(1, 0);
  const bp = base.attributes.position;
  const verts = [];
  const seen = [];
  for (let i = 0; i < bp.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(bp, i).normalize();
    let found = false;
    for (const s of seen) {
      if (s.distanceToSquared(v) < 1e-4) {
        found = true;
        break;
      }
    }
    if (!found) {
      seen.push(v);
      verts.push(v);
    }
  }
  base.dispose();

  const centroid = new THREE.Vector3();
  const white = new THREE.Color(0xf7f8f5);
  const black = new THREE.Color(0x14171c);
  const seam = new THREE.Color(0xcfd5dc);
  const c = new THREE.Color();
  const threshold = 0.948;
  const triangles = pos.count / 3;
  for (let f = 0; f < triangles; f++) {
    centroid.set(0, 0, 0);
    for (let k = 0; k < 3; k++) {
      centroid.x += pos.getX(f * 3 + k);
      centroid.y += pos.getY(f * 3 + k);
      centroid.z += pos.getZ(f * 3 + k);
    }
    centroid.normalize();
    let maxDot = -1;
    for (const v of verts) {
      const d = centroid.dot(v);
      if (d > maxDot) maxDot = d;
    }
    if (maxDot > threshold) c.copy(black);
    else if (maxDot > threshold - 0.045) c.copy(seam).lerp(white, (threshold - maxDot) / 0.045);
    else c.copy(white);
    // A tiny bit of variation keeps it from looking flat
    for (let k = 0; k < 3; k++) {
      const idx = (f * 3 + k) * 3;
      colors[idx] = c.r;
      colors[idx + 1] = c.g;
      colors[idx + 2] = c.b;
    }
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.38,
    metalness: 0.04,
    envMapIntensity: 0.6,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.name = 'match-ball';
  return mesh;
}

const _axis = new THREE.Vector3();
const _q = new THREE.Quaternion();
export function rollBall(mesh, vx, vy, vz, dt) {
  const hs = Math.hypot(vx, vz);
  let speed;
  let ax;
  let ay;
  let az;
  if (hs > 0.05) {
    speed = Math.hypot(vx, vy, vz);
    // rolling angular velocity = (vz, 0, -vx) / r using horizontal roll
    ax = vz;
    ay = 0;
    az = -vx;
  } else if (Math.abs(vy) > 0.05) {
    speed = Math.abs(vy);
    ax = 0.0001;
    ay = 0;
    az = 0;
  } else {
    return;
  }
  _axis.set(ax, ay, az).normalize();
  const angle = (hs > 0.05 ? hs : Math.abs(vy) * 0.5) * dt / FIELD.ballR;
  _q.setFromAxisAngle(_axis, angle);
  mesh.quaternion.premultiply(_q);
  void speed;
}

/**
 * Soft additive sparkle trail for fast shots.
 */
export function createBallTrail(scene) {
  const MAX = 56;
  const positions = new Float32Array(MAX * 3);
  const alphas = new Float32Array(MAX);
  const sizes = new Float32Array(MAX);
  const data = Array.from({ length: MAX }, () => ({ life: 0, max: 0.28, vx: 0, vy: 0, vz: 0 }));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aLife', new THREE.BufferAttribute(alphas, 1));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uPR: { value: Math.min(window.devicePixelRatio || 1, 2) },
    },
    vertexShader: /* glsl */ `
      attribute float aLife;
      attribute float aSize;
      varying float vLife;
      uniform float uPR;
      void main() {
        vLife = aLife;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * uPR * (14.0 / max(1.0, -mv.z));
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vLife;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p);
        float a = smoothstep(0.5, 0.05, d);
        vec3 col = mix(vec3(0.45, 0.85, 1.0), vec3(1.0, 0.98, 0.85), vLife);
        gl_FragColor = vec4(col, a * vLife * 0.55);
      }
    `,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 5;
  scene.add(points);
  let cursor = 0;
  return {
    points,
    emit(x, y, z, vx, vy, vz) {
      const d = data[cursor];
      d.life = d.max;
      d.vx = vx * 0.05 + (Math.random() - 0.5) * 0.8;
      d.vy = vy * 0.05 + (Math.random() - 0.5) * 0.6;
      d.vz = vz * 0.05 + (Math.random() - 0.5) * 0.8;
      positions[cursor * 3] = x;
      positions[cursor * 3 + 1] = y;
      positions[cursor * 3 + 2] = z;
      alphas[cursor] = 1;
      sizes[cursor] = 34 + Math.random() * 18;
      cursor = (cursor + 1) % MAX;
    },
    update(dt) {
      for (let i = 0; i < MAX; i++) {
        const d = data[i];
        if (d.life <= 0) {
          alphas[i] = 0;
          continue;
        }
        d.life -= dt;
        positions[i * 3] += d.vx * dt;
        positions[i * 3 + 1] += d.vy * dt;
        positions[i * 3 + 2] += d.vz * dt;
        alphas[i] = Math.max(0, d.life / d.max);
        sizes[i] = (sizes[i] || 34) * (1 - 1.0 * dt);
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.aLife.needsUpdate = true;
      geo.attributes.aSize.needsUpdate = true;
    },
    clear() {
      for (let i = 0; i < MAX; i++) {
        data[i].life = 0;
        alphas[i] = 0;
      }
      geo.attributes.aLife.needsUpdate = true;
    },
    setPixelRatio(pr) {
      mat.uniforms.uPR.value = Math.min(pr, 2);
    },
  };
}
