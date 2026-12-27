// ---------------------------------------------------------------------------
// Mobile Legends 3D — game data: heroes, abilities, items, arena constants
// ---------------------------------------------------------------------------

export const WORLD = {
  minX: -23.5, maxX: 23.5, minZ: -62, maxZ: 62,
  laneHalf: 4.7,
  towerZ: { outer: 27, inner: 39 },
  coreZ: 51,
  fountainZ: 58,
  spawnZ: 34,
  campZ: 17,
  campX: 13.5,
};

export const laneX = (z) => 1.6 * Math.sin(z * 0.075);
export const enemyOf = (team) => (team === 0 ? 1 : 0);

export const TEAM_BLUE = 0;
export const TEAM_RED = 1;

export const ROLE_META = {
  Marksman: { icon: 'bow', label: 'Marksman' },
  Fighter: { icon: 'sword', label: 'Fighter' },
  Mage: { icon: 'staff', label: 'Mage' },
  Tank: { icon: 'shield', label: 'Tank' },
  Assassin: { icon: 'axes', label: 'Assassin' },
  Support: { icon: 'heart', label: 'Support' },
};

export const HEROES = [
  {
    id: 'liora',
    name: 'Liora',
    title: 'Dawnlight Archer',
    role: 'Marksman',
    difficulty: 2,
    specialty: 'Long-range burst / Siege',
    tagline: 'Her arrows carry the first light of dawn — and the last thing her enemies ever see.',
    lore: 'Raised in the Sky Citadel, Liora traded courtly life for the frontier, guarding the realm with a bow forged from a fallen star.',
    basicType: 'physical',
    look: {
      skin: '#f6c9a8', hair: '#f7d36d', hairHi: '#fff1b5', primary: '#f6f0e2', secondary: '#2f5ccf',
      accent: '#ffd36b', dark: '#1d2c52', metal: '#efc66d', eye: '#2a83d8', glow: '#79e8ff', cape: '#2e5bd1',
    },
    base: { hp: 640, hpLv: 96, mp: 380, mpLv: 40, attack: 64, attackLv: 8.2, power: 0, powerLv: 0, armor: 22, armorLv: 3.2, mr: 24, mrLv: 2.6, attackSpeed: 1.08, attackSpeedLv: 0.022, range: 8.4, moveSpeed: 7.0, mpRegen: 2.4 },
    rating: { damage: 5, defense: 2, mobility: 4, difficulty: 2 },
    skills: [
      { name: 'Piercing Radiance', icon: 'arrowRight', desc: 'Fires a lance of dawnlight that pierces through enemies in a line.', type: 'line', cd: 5.5, mana: 45, range: 11.5, speed: 30, radius: 0.85, pierce: 5, dmgType: 'physical', base: 85, growth: 16, ad: 0.85, color: '#ffe08a', sfx: 'shot' },
      { name: 'Starlight Volley', icon: 'bow', desc: 'Looses a fan of five starlight arrows that slow enemies hit.', type: 'fan', count: 5, spread: 0.62, cd: 7.5, mana: 55, range: 8.8, speed: 26, radius: 0.65, pierce: 1, dmgType: 'physical', base: 44, growth: 8, ad: 0.42, slow: 0.22, slowDur: 1.2, color: '#7de3ff', sfx: 'shot' },
      { name: 'Celestial Barrage', icon: 'star', desc: 'Calls down a storm of starlight arrows on a wide area for 2.3s.', type: 'aoe', cd: 42, mana: 120, range: 12, radius: 5.2, delay: 0.55, duration: 2.3, interval: 0.38, ticks: 6, dmgType: 'physical', base: 66, growth: 14, ad: 0.5, color: '#ffd86b', sfx: 'barrage' },
    ],
  },
  {
    id: 'kael',
    name: 'Kael',
    title: 'Obsidian Blade',
    role: 'Fighter',
    difficulty: 2,
    specialty: 'Dive / Sustained damage',
    tagline: 'The edge of his blade is matched only by the fire in his oath.',
    lore: 'A disgraced captain of the Iron Legion, Kael wanders the lane seeking worthy opponents and redemption in equal measure.',
    basicType: 'physical',
    look: {
      skin: '#e9b48f', hair: '#1c1b24', hairHi: '#3b3448', primary: '#2b2d3a', secondary: '#b23434',
      accent: '#ffb35a', dark: '#15161f', metal: '#d9a84f', eye: '#ff8c42', glow: '#ff6a3c', cape: '#b52d2d',
    },
    base: { hp: 780, hpLv: 118, mp: 340, mpLv: 36, attack: 68, attackLv: 9.0, power: 0, powerLv: 0, armor: 32, armorLv: 4.2, mr: 28, mrLv: 3.2, attackSpeed: 0.95, attackSpeedLv: 0.02, range: 2.5, moveSpeed: 7.5, mpRegen: 2.1 },
    rating: { damage: 4, defense: 3, mobility: 3, difficulty: 2 },
    skills: [
      { name: 'Crescent Charge', icon: 'arrowRight', desc: 'Dashes forward, carving everything in his path and gaining a shield.', type: 'dash', cd: 7, mana: 40, range: 6.8, dist: 6.8, speed: 31, width: 1.7, dmgType: 'physical', base: 80, growth: 16, ad: 0.7, shieldBase: 60, shieldGrowth: 20, shieldAd: 0.35, color: '#ff7a52', sfx: 'dash' },
      { name: 'Blade Cyclone', icon: 'axes', desc: 'Spins his obsidian blade in a deadly circle, slowing nearby enemies.', type: 'nova', cd: 8, mana: 50, radius: 4.2, dmgType: 'physical', base: 72, growth: 14, ad: 0.62, slow: 0.28, slowDur: 1.5, color: '#ffb057', sfx: 'whirl' },
      { name: 'Heaven Splitter', icon: 'boom', desc: 'Leaps toward a target area and cleaves it, stunning enemies hit.', type: 'aoe', cd: 48, mana: 110, range: 8.5, radius: 4.8, delay: 0.5, dmgType: 'physical', base: 210, growth: 46, ad: 1.0, stun: 1.05, color: '#ff5a3c', sfx: 'quake' },
    ],
  },
  {
    id: 'lyra',
    name: 'Lyra',
    title: 'Arcane Bloom',
    role: 'Mage',
    difficulty: 3,
    specialty: 'Area control / Burst',
    tagline: 'Every star she plucks from the heavens becomes a spell of impossible beauty.',
    lore: 'Prodigy of the Astral Academy, Lyra keeps a fragment of a dying nebula in her staff and a far brighter spark in her heart.',
    basicType: 'magic',
    look: {
      skin: '#f1c3ad', hair: '#b78be8', hairHi: '#e0c4ff', primary: '#5a3f9e', secondary: '#2a1f5e',
      accent: '#ff8fe1', dark: '#1d1642', metal: '#f0cc7a', eye: '#c15cff', glow: '#d58bff', cape: '#7b52d6',
    },
    base: { hp: 600, hpLv: 88, mp: 460, mpLv: 50, attack: 50, attackLv: 6.0, power: 34, powerLv: 8.0, armor: 20, armorLv: 3.0, mr: 28, mrLv: 3.0, attackSpeed: 0.86, attackSpeedLv: 0.018, range: 7.2, moveSpeed: 7.1, mpRegen: 3.0 },
    rating: { damage: 5, defense: 1, mobility: 3, difficulty: 3 },
    skills: [
      { name: 'Astral Spark', icon: 'star', desc: 'Hurls a crackling star that bursts on impact.', type: 'line', cd: 5.5, mana: 50, range: 10, speed: 27, radius: 0.9, pierce: 0, explodeRadius: 2.1, dmgType: 'magic', base: 90, growth: 20, ap: 1.0, color: '#c08bff', sfx: 'magic' },
      { name: 'Gravity Well', icon: 'target', desc: 'Opens a well that drags enemies inward, slowing and damaging them.', type: 'aoe', cd: 10, mana: 60, range: 9.5, radius: 4.0, delay: 0.35, duration: 2.1, interval: 0.38, ticks: 6, dmgType: 'magic', base: 30, growth: 7, ap: 0.24, slow: 0.35, slowDur: 0.6, pull: 1.5, color: '#9f6cff', sfx: 'void' },
      { name: 'Eclipse Meteor', icon: 'boom', desc: 'Summons a falling star after a brief delay, stunning all it strikes.', type: 'aoe', cd: 46, mana: 130, range: 12.5, radius: 5.4, delay: 1.05, dmgType: 'magic', base: 250, growth: 60, ap: 1.2, stun: 1.0, color: '#ff7be5', sfx: 'meteor' },
    ],
  },
  {
    id: 'thorne',
    name: 'Thorne',
    title: 'Iron Warden',
    role: 'Tank',
    difficulty: 1,
    specialty: 'Crowd control / Frontline',
    tagline: 'Behind his aegis, there is nothing to fear.',
    lore: 'The last warden of the Sunken Gate, Thorne has held the line against a thousand sieges without ever taking a single step back.',
    basicType: 'physical',
    look: {
      skin: '#d7a27f', hair: '#d9dee6', hairHi: '#ffffff', primary: '#4d6470', secondary: '#1e9c97',
      accent: '#ffd36b', dark: '#1a2b33', metal: '#aebbc4', eye: '#53e0d0', glow: '#6ffff0', cape: '#157f82',
    },
    base: { hp: 940, hpLv: 150, mp: 360, mpLv: 38, attack: 56, attackLv: 7.2, power: 0, powerLv: 0, armor: 42, armorLv: 5.0, mr: 36, mrLv: 4.0, attackSpeed: 0.8, attackSpeedLv: 0.018, range: 2.6, moveSpeed: 7.0, mpRegen: 2.2 },
    rating: { damage: 2, defense: 5, mobility: 2, difficulty: 1 },
    skills: [
      { name: 'Bulwark Charge', icon: 'shield', desc: 'Charges with his aegis, stunning the first enemies he crashes into.', type: 'dash', cd: 9, mana: 45, range: 6.2, dist: 6.2, speed: 27, width: 2.0, dmgType: 'magic', base: 62, growth: 12, ad: 0.5, stun: 0.8, shieldBase: 100, shieldGrowth: 34, shieldHpPct: 0.05, color: '#54e0d0', sfx: 'dash' },
      { name: 'Aegis Pulse', icon: 'shield', desc: 'Releases a shockwave of iron light, slowing foes and shielding himself.', type: 'nova', cd: 10, mana: 55, radius: 4.2, dmgType: 'magic', base: 48, growth: 9, ad: 0.35, slow: 0.32, slowDur: 1.6, shieldBase: 120, shieldGrowth: 36, shieldHpPct: 0.05, shieldAd: 0.2, color: '#6ff7e6', sfx: 'pulse' },
      { name: "Titan's Wrath", icon: 'boom', desc: 'Slams the earth after a short wind-up, stunning everyone nearby.', type: 'aoe', cd: 50, mana: 120, range: 0, radius: 5.6, delay: 0.55, dmgType: 'magic', base: 175, growth: 38, ad: 0.8, stun: 1.3, color: '#ffe08a', sfx: 'quake' },
    ],
  },
  {
    id: 'nyx',
    name: 'Nyx',
    title: 'Shadow Fang',
    role: 'Assassin',
    difficulty: 3,
    specialty: 'Burst / Execution',
    tagline: 'You will not hear the blade. You will only feel the silence.',
    lore: 'A phantom of the Umbral Court, Nyx slips between shadows to collect debts that are always paid in full.',
    basicType: 'physical',
    look: {
      skin: '#b9a7c9', hair: '#231b35', hairHi: '#5b3a8c', primary: '#2a2140', secondary: '#6f2a8f',
      accent: '#ff5fb8', dark: '#120e1e', metal: '#9aa0b8', eye: '#ff4fa3', glow: '#ff4fa3', cape: '#3b1c5c',
    },
    base: { hp: 660, hpLv: 102, mp: 340, mpLv: 36, attack: 74, attackLv: 9.6, power: 0, powerLv: 0, armor: 25, armorLv: 3.4, mr: 24, mrLv: 2.8, attackSpeed: 1.22, attackSpeedLv: 0.025, range: 2.45, moveSpeed: 7.9, mpRegen: 2.2 },
    rating: { damage: 5, defense: 2, mobility: 4, difficulty: 3 },
    skills: [
      { name: 'Shadow Step', icon: 'arrowRight', desc: 'Blinks through the shadows, cutting every enemy along her path.', type: 'dash', cd: 5.5, mana: 35, range: 7.4, dist: 7.4, speed: 43, width: 1.5, dmgType: 'physical', base: 90, growth: 19, ad: 0.8, color: '#ff69c7', sfx: 'blink' },
      { name: 'Fan of Knives', icon: 'axes', desc: 'Throws a fan of shadow daggers that slow enemies hit.', type: 'fan', count: 5, spread: 0.8, cd: 6.5, mana: 45, range: 7.6, speed: 31, radius: 0.6, pierce: 1, dmgType: 'physical', base: 44, growth: 9, ad: 0.4, slow: 0.22, slowDur: 1.0, color: '#d17bff', sfx: 'blades' },
      { name: 'Death Blossom', icon: 'boom', desc: 'Unleashes a storm of blades that deals bonus damage to wounded foes.', type: 'nova', cd: 38, mana: 100, radius: 4.7, dmgType: 'physical', base: 165, growth: 35, ad: 0.9, execute: 0.25, slow: 0.3, slowDur: 1.5, color: '#ff4fa3', sfx: 'blades' },
    ],
  },
  {
    id: 'seraphine',
    name: 'Seraphine',
    title: 'Celestial Muse',
    role: 'Support',
    difficulty: 2,
    specialty: 'Healing / Teamfight',
    tagline: 'Hope is a song — and she knows every word.',
    lore: 'A wandering songstress blessed by the dawn, Seraphine mends wounds with her hymns and turns the tide with a single radiant verse.',
    basicType: 'magic',
    look: {
      skin: '#f8d2bd', hair: '#ff9ebf', hairHi: '#ffd4e4', primary: '#fff5f2', secondary: '#e3648f',
      accent: '#ffd98a', dark: '#3b2647', metal: '#f6d27c', eye: '#ff6f9f', glow: '#ffe6a3', cape: '#ffd5e2',
    },
    base: { hp: 690, hpLv: 105, mp: 450, mpLv: 48, attack: 48, attackLv: 5.8, power: 28, powerLv: 6.8, armor: 24, armorLv: 3.4, mr: 30, mrLv: 3.4, attackSpeed: 0.9, attackSpeedLv: 0.018, range: 6.9, moveSpeed: 7.2, mpRegen: 3.1 },
    rating: { damage: 3, defense: 3, mobility: 3, difficulty: 2 },
    skills: [
      { name: 'Radiant Chord', icon: 'star', desc: 'Sings a piercing note of light that strikes every enemy in its path.', type: 'line', cd: 5.5, mana: 45, range: 9.5, speed: 25, radius: 0.95, pierce: 2, dmgType: 'magic', base: 74, growth: 15, ap: 0.62, color: '#ffe28f', sfx: 'chime' },
      { name: 'Guiding Light', icon: 'heart', desc: 'Heals herself and nearby allies, granting a shield and a burst of speed.', type: 'heal', cd: 10, mana: 60, radius: 6.2, healBase: 85, healGrowth: 20, healAp: 0.65, healHpPct: 0.03, shieldBase: 45, shieldGrowth: 14, shieldAp: 0.3, speedBoost: 0.28, speedBoostDur: 2.0, color: '#8fffe4', sfx: 'heal' },
      { name: 'Seraphic Hymn', icon: 'wing', desc: 'Calls down a hymn of judgement that stuns enemies and heals allies in the area.', type: 'aoe', cd: 55, mana: 130, range: 10, radius: 6.0, delay: 0.75, dmgType: 'magic', base: 155, growth: 33, ap: 0.8, stun: 1.0, allyHealBase: 110, allyHealGrowth: 24, healAp: 0.5, color: '#ffe9a8', sfx: 'hymn' },
    ],
  },
];

export const HERO_MAP = Object.fromEntries(HEROES.map((h) => [h.id, h]));

export const ITEMS = [
  { id: 'swift_boots', name: 'Swift Boots', icon: 'wing', cost: 420, color: '#6fe3ff', stats: { moveSpeedPct: 0.08, attackSpeed: 0.10 }, desc: '+8% Move Speed · +10% Attack Speed' },
  { id: 'bloodlust_axe', name: 'Bloodlust Axe', icon: 'axes', cost: 640, color: '#ff6a5a', stats: { attack: 34, lifesteal: 0.08 }, desc: '+34 Attack · +8% Lifesteal' },
  { id: 'arcane_staff', name: 'Arcane Staff', icon: 'staff', cost: 650, color: '#b58bff', stats: { power: 55, cdr: 0.10 }, desc: '+55 Magic Power · +10% Cooldown Reduction' },
  { id: 'ogre_armor', name: 'Ogre Armor', icon: 'shield', cost: 620, color: '#7fd3a1', stats: { maxHp: 320, armor: 32 }, desc: '+320 Health · +32 Physical Defense' },
  { id: 'oracle_cloak', name: 'Oracle Cloak', icon: 'heart', cost: 600, color: '#ff9fc9', stats: { maxHp: 240, mr: 32 }, desc: '+240 Health · +32 Magic Defense' },
  { id: 'wind_chaser', name: 'Wind Chaser', icon: 'bow', cost: 720, color: '#ffe08a', stats: { attack: 16, attackSpeed: 0.22, moveSpeedPct: 0.05 }, desc: '+16 Attack · +22% Attack Speed · +5% Move Speed' },
  { id: 'crystal_tome', name: 'Crystal Tome', icon: 'book', cost: 820, color: '#7cb8ff', stats: { power: 85, cdr: 0.10, maxMp: 150 }, desc: '+85 Magic Power · +10% CDR · +150 Mana' },
  { id: 'titan_plate', name: 'Titan Plate', icon: 'shield', cost: 840, color: '#a9c7ff', stats: { maxHp: 620, armor: 26 }, desc: '+620 Health · +26 Physical Defense' },
  { id: 'vampire_scythe', name: 'Vampire Scythe', icon: 'axes', cost: 800, color: '#ff77a8', stats: { attack: 46, lifesteal: 0.14 }, desc: '+46 Attack · +14% Lifesteal' },
  { id: 'immortal_blade', name: 'Immortal Blade', icon: 'sword', cost: 980, color: '#ffd36b', stats: { attack: 65, armor: 18 }, desc: '+65 Attack · +18 Physical Defense' },
];

export const ITEM_MAP = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

export const SQUAD = [
  { name: 'Kael', rank: 'Mythic · IV', hero: 'kael', status: 'In lobby' },
  { name: 'LunaVale', rank: 'Legend · II', hero: 'lyra', status: 'In match' },
  { name: 'IronWard', rank: 'Mythic · V', hero: 'thorne', status: 'In lobby' },
];

export const TIPS = [
  'Last-hitting minions grants bonus gold. Every coin counts!',
  'Your Ultimate unlocks at level 4. Save it for the right moment.',
  'Towers prioritize minions. Push with your wave before diving.',
  'Red buff increases damage; blue buff grants cooldown reduction and mana.',
  'Buy items any time from the Shop — power up before the next fight.',
  'Hold Tab to inspect the scoreboard and enemy items.',
  'Don\'t fight alone under an enemy tower. Wait for your minions.',
];

export const BATTLE_SPELL = {
  name: 'Regen',
  icon: 'revive',
  cd: 45,
  duration: 4,
  healPct: 0.28,
  speedBoost: 0.18,
};

export const BOT_NAMES_BLUE = ['Kael', 'Thorne', 'Lyra', 'Nyx', 'Seraphine'];
export const BOT_NAMES_RED = ['Vex', 'Morgath', 'Sable', 'Ivy', 'Dread'];

export function skillLevelFor(heroLevel, slot) {
  if (slot === 2) return heroLevel >= 4 ? Math.min(3, 1 + Math.floor((heroLevel - 4) / 4)) : 0;
  return Math.min(5, 1 + Math.floor(Math.max(0, heroLevel - (slot === 0 ? 1 : 2)) / 2));
}

export function heroNeedXp(level) {
  return 100 + (level - 1) * 35;
}

export function heroRespawnTime(level) {
  return Math.min(21, 5.5 + level * 1.05);
}
