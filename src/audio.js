// Tiny procedural WebAudio engine: no audio files, all synthesized on the fly.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.muted = false;
    this.mode = 'off';
    this.timer = null;
    this.step = 0;
    this.lastSfx = new Map();
    try { this.muted = localStorage.getItem('dawnverse_muted') === '1'; } catch { /* ignore */ }
  }

  unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.6;
      this.master.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.17;
      this.musicGain.connect(this.master);
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.42;
      this.sfxGain.connect(this.master);
      if (this.pendingMode) { const m = this.pendingMode; this.pendingMode = null; this.setMode(m); }
    } catch { this.ctx = null; }
  }

  setMuted(v) {
    this.muted = !!v;
    try { localStorage.setItem('dawnverse_muted', this.muted ? '1' : '0'); } catch { /* ignore */ }
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(this.muted ? 0 : 0.6, this.ctx.currentTime, 0.03);
  }

  toggle() { this.setMuted(!this.muted); return this.muted; }

  setMode(mode) {
    if (!this.ctx) { this.pendingMode = mode; this.mode = mode; return; }
    this.mode = mode;
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    if (mode === 'off' || this.muted) return;
    this.step = 0;
    const interval = mode === 'lobby' ? 430 : 310;
    this.timer = setInterval(() => this._tick(), interval);
  }

  _tick() {
    if (!this.ctx || this.muted || this.mode === 'off' || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime + 0.03;
    const s = this.step++;
    if (this.mode === 'lobby') {
      const scale = [293.66, 369.99, 440, 554.37, 659.25, 739.99, 880, 1108.73];
      const pattern = [0, 2, 4, 3, 5, 4, 2, 1, 0, 3, 5, 7, 6, 4, 2, 3];
      const n = scale[pattern[s % pattern.length]];
      this._note(n, 0.9, 'triangle', 0.11, t, this.musicGain);
      if (s % 4 === 0) this._note(n / 4, 1.7, 'sine', 0.2, t, this.musicGain);
      if (s % 8 === 0) { this._note(n * 1.5, 1.8, 'sine', 0.06, t, this.musicGain); this._note(n * 0.75, 1.2, 'sine', 0.07, t + 0.21, this.musicGain); }
    } else {
      const bass = [110, 110, 130.81, 98, 110, 110, 146.83, 123.47];
      const b = bass[s % bass.length];
      if (s % 2 === 0) { this._note(b, 0.25, 'sine', 0.32, t, this.musicGain); this._noise(0.05, 0.05, 180, t, this.musicGain); }
      if (s % 4 === 1) this._noise(0.08, 0.04, 2600, t, this.musicGain, 0.8);
      if (s % 8 === 4) this._note(b * 2, 0.4, 'triangle', 0.12, t, this.musicGain);
      if (s % 16 === 12) this._note(b * 3, 0.7, 'sawtooth', 0.045, t, this.musicGain, 380);
    }
  }

  _note(freq, dur, type, vol, when, dest, slideTo) {
    const c = this.ctx; if (!c) return;
    const o = c.createOscillator(); const g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, when);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), when + dur);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), when + Math.min(0.025, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(g); g.connect(dest || this.sfxGain);
    o.start(when); o.stop(when + dur + 0.03);
  }

  _noise(dur, vol, freq, when, dest, q = 0.9) {
    const c = this.ctx; if (!c) return;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource(); src.buffer = buf;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    const g = c.createGain(); g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(dest || this.sfxGain);
    src.start(when);
  }

  sfx(name, opts = {}) {
    if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
    const now = performance.now();
    const gap = name === 'hit' || name === 'attack' ? 55 : 30;
    if (now - (this.lastSfx.get(name) || 0) < gap) return;
    this.lastSfx.set(name, now);
    const t = this.ctx.currentTime + 0.005;
    const vol = opts.vol ?? 1;
    const N = (f, d, ty, v, slide, delay = 0) => this._note(f, d, ty, v * vol, t + delay, null, slide);
    const NS = (d, v, f, delay = 0) => this._noise(d, v * vol, f, t + delay);
    switch (name) {
      case 'hover': N(740, 0.05, 'sine', 0.07); break;
      case 'click': N(520, 0.07, 'triangle', 0.2, 760); N(1040, 0.08, 'sine', 0.08, 1300, 0.03); break;
      case 'select': N(392, 0.12, 'triangle', 0.22, 523); N(784, 0.2, 'sine', 0.14, 1046, 0.08); break;
      case 'error': N(180, 0.14, 'sawtooth', 0.16, 120); N(140, 0.18, 'sawtooth', 0.12, 90, 0.08); break;
      case 'attack': NS(0.07, 0.16, 1900); N(280, 0.06, 'triangle', 0.1, 160); break;
      case 'hit': NS(0.08, 0.22, 620 + Math.random() * 200); N(130, 0.08, 'sine', 0.2, 70); break;
      case 'shot': N(820, 0.14, 'triangle', 0.2, 280); NS(0.08, 0.1, 3200); break;
      case 'magic': N(660, 0.2, 'sine', 0.2, 1320); N(990, 0.28, 'triangle', 0.1, 1980, 0.05); NS(0.2, 0.06, 1400); break;
      case 'dash': NS(0.2, 0.2, 1100); N(240, 0.2, 'sawtooth', 0.14, 520); break;
      case 'blink': N(1200, 0.1, 'sine', 0.16, 420); N(420, 0.14, 'triangle', 0.1, 1500, 0.05); break;
      case 'whirl': NS(0.26, 0.2, 800); N(300, 0.25, 'sawtooth', 0.12, 560); break;
      case 'blades': NS(0.15, 0.2, 2600); N(900, 0.12, 'triangle', 0.12, 400); break;
      case 'pulse': N(180, 0.35, 'sine', 0.3, 70); N(540, 0.22, 'triangle', 0.1, 980); break;
      case 'quake': NS(0.45, 0.32, 140, 0, 0.7); N(90, 0.5, 'sine', 0.4, 38); break;
      case 'meteor': N(1200, 0.7, 'sawtooth', 0.1, 140); NS(0.6, 0.2, 500, 0.1); N(80, 0.55, 'sine', 0.5, 36, 0.72); NS(0.5, 0.36, 170, 0.72); break;
      case 'void': N(300, 0.45, 'sine', 0.2, 110); N(220, 0.5, 'triangle', 0.1, 90, 0.08); break;
      case 'barrage': N(440, 0.2, 'triangle', 0.15, 880); for (let i = 0; i < 4; i++) NS(0.08, 0.1, 2400, i * 0.14); break;
      case 'chime': N(1046, 0.3, 'sine', 0.2, 1318); N(1568, 0.4, 'sine', 0.1, 1568, 0.07); break;
      case 'heal': [523, 659, 784, 1046].forEach((f, i) => N(f, 0.35, 'sine', 0.13, f, i * 0.08)); break;
      case 'hymn': [392, 523, 659, 784].forEach((f, i) => N(f, 0.9, 'sine', 0.14, f, i * 0.12)); NS(0.5, 0.16, 160, 0.4); break;
      case 'death': N(330, 0.3, 'sawtooth', 0.18, 110); NS(0.3, 0.16, 500, 0.05); break;
      case 'kill': [523, 659, 784, 1046].forEach((f, i) => N(f, 0.25, 'triangle', 0.2, f, i * 0.07)); break;
      case 'announce': N(392, 0.35, 'triangle', 0.22, 392); N(587, 0.55, 'triangle', 0.2, 587, 0.14); N(784, 0.5, 'sine', 0.1, 784, 0.14); break;
      case 'levelup': [523, 784, 1046, 1318].forEach((f, i) => N(f, 0.32, 'triangle', 0.16, f, i * 0.06)); break;
      case 'buy': N(880, 0.08, 'triangle', 0.18, 1320); N(1320, 0.16, 'sine', 0.14, 1760, 0.06); break;
      case 'recall': N(262, 0.5, 'sine', 0.16, 1046); N(523, 0.4, 'triangle', 0.08, 2093, 0.25); break;
      case 'tower': N(70, 0.9, 'sine', 0.5, 32); NS(0.8, 0.35, 160, 0, 0.7); [330, 392, 523].forEach((f, i) => N(f, 0.5, 'triangle', 0.12, f, 0.25 + i * 0.09)); break;
      case 'victory': [392, 523, 659, 784, 1046, 1318].forEach((f, i) => { N(f, 0.7, 'triangle', 0.2, f, i * 0.12); N(f * 2, 0.5, 'sine', 0.08, f * 2, i * 0.12); }); break;
      case 'defeat': [392, 349, 293, 220, 164].forEach((f, i) => N(f, 0.8, 'sawtooth', 0.12, f * 0.94, i * 0.18)); break;
    }
  }
}
