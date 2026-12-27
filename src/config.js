// Shared dimensions (metres) and match tuning.
export const FIELD = {
  halfW: 34,
  halfL: 52.5,
  goalHalf: 3.66,
  goalH: 2.44,
  postR: 0.075,
  goalDepth: 2.25,
  ballR: 0.23,
  // Advertising boards also act as the arcade "keep the ball in play" walls.
  boardX: 39.0,
  boardZ: 58.2,
  boardH: 1.15,
  apronX: 43,
  apronZ: 62,
  // Player movement clamp
  playerX: 35.6,
  playerZ: 52.15,
};

export const PHYS = {
  gravity: 13.0,
  ballGroundRestitution: 0.58,
  wallRestitution: 0.58,
  postRestitution: 0.62,
  netRestitution: 0.12,
  playerR: 0.42,
};

export const MATCH = {
  halfDuration: 75, // real seconds per half (75s -> 45:00 on the broadcast clock)
  kickoffFreeze: 1.35,
  goalCelebration: 2.6,
  halftimeBreak: 3.2,
};

export const TEAMS = {
  home: {
    id: 'home',
    name: 'AZURE',
    longName: 'Azure FC',
    code: 'AZR',
    dir: 1, // attacks +Z (north goal)
    primary: 0x2457ff,
    primaryCss: '#2c63ff',
    secondary: 0xf4f7ff,
    shorts: 0xf4f7ff,
    socks: 0x2457ff,
    accent: 0x7de8ff,
    gk: 0xbef23a,
    gkShorts: 0x18202f,
    gkSocks: 0xbef23a,
    hair: [0x2b1b12, 0x16110e, 0xd7a95a, 0x4b2e1d],
  },
  away: {
    id: 'away',
    name: 'CORAL',
    longName: 'Coral United',
    code: 'CRL',
    dir: -1, // attacks -Z (south goal)
    primary: 0xff4353,
    primaryCss: '#ff4d5a',
    secondary: 0xfff3ec,
    shorts: 0x151d31,
    socks: 0xff4353,
    accent: 0xffd5c8,
    gk: 0xffd23f,
    gkShorts: 0x1b1d25,
    gkSocks: 0xffd23f,
    hair: [0x120e0c, 0x3a2416, 0x9b6a3c, 0x0e0c0b],
  },
};

// Formation spots in "attacking +Z" space. Away is mirrored on Z.
export const FORMATION = [
  { role: 'LB', x: -13, z: -23, number: 4, name: 'NICO' },
  { role: 'RB', x: 13, z: -23, number: 5, name: 'THEO' },
  { role: 'CM', x: 0, z: -4, number: 10, name: 'ALEX' },
  { role: 'ST', x: 6.5, z: 17, number: 9, name: 'JULES' },
];

export const AWAY_NAMES = [
  { number: 3, name: 'REX' },
  { number: 2, name: 'OTIS' },
  { number: 8, name: 'IVAN' },
  { number: 7, name: 'ZANE' },
];

export const HOME_GK = { number: 1, name: 'KAI' };
export const AWAY_GK = { number: 1, name: 'MILO' };

export const SKIN_TONES = [0xf1c27d, 0xd99a63, 0xa86b45, 0x7a4a2c, 0xf6d3b3, 0x8d5524];

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const angleDelta = (a, b) => {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
};
export function dampAngle(a, b, k, dt) {
  return a + angleDelta(a, b) * (1 - Math.exp(-k * dt));
}

// Small deterministic PRNG so the stadium always looks the same.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
