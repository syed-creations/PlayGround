// All sound is synthesized with the Web Audio API - no external assets needed.
export class GameAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noiseBuf = null;
    this.ambientGain = null;
    this.muted = false;
    this.unlocked = false;
  }

  unlock() {
    if (this.unlocked) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.55;
      this.master.connect(this.ctx.destination);
      this.noiseBuf = this._makeNoise(3.0);
      this._startAmbient();
      this.unlocked = true;
    } catch (err) {
      console.warn('Audio unavailable', err);
    }
  }

  _makeNoise(seconds) {
    const len = Math.floor(this.ctx.sampleRate * seconds);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      // cheap pink-ish filtering
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      d[i] = (b0 + b1 + b2 + white * 0.1848) * 0.22;
    }
    return buf;
  }

  _noiseSource(loop = false) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = loop;
    return src;
  }

  _startAmbient() {
    const ctx = this.ctx;
    const src = this._noiseSource(true);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 520;
    lp.Q.value = 0.4;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 110;
    const g = ctx.createGain();
    g.gain.value = 0.0;
    src.connect(lp).connect(hp).connect(g).connect(this.master);
    src.start();
    // slow swell so the crowd feels alive
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.13;
    const lfoG = ctx.createGain();
    lfoG.gain.value = 0.018;
    lfo.connect(lfoG).connect(g.gain);
    lfo.start();
    this.ambientGain = g;
    g.gain.setTargetAtTime(0.15, ctx.currentTime, 1.2);
  }

  setAmbient(level, time = 0.4) {
    if (!this.ctx || !this.ambientGain) return;
    const t = this.ctx.currentTime;
    this.ambientGain.gain.cancelScheduledValues(t);
    this.ambientGain.gain.setTargetAtTime(Math.max(0, level), t, time);
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.55, this.ctx.currentTime, 0.05);
    }
  }

  _ready() {
    return this.ctx && this.unlocked && this.ctx.state !== 'closed';
  }

  _tone({ type = 'sine', f0 = 440, f1 = f0, dur = 0.2, peak = 0.2, attack = 0.005, delay = 0, pan = 0 }) {
    if (!this._ready()) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t0);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    let out = g;
    if (pan && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = pan;
      g.connect(p);
      out = p;
    }
    o.connect(g);
    out.connect(this.master);
    o.start(t0);
    o.stop(t0 + dur + 0.03);
  }

  _noise({ dur = 0.2, peak = 0.2, attack = 0.005, delay = 0, type = 'bandpass', f0 = 1000, f1 = f0, q = 1 }) {
    if (!this._ready()) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + delay;
    const src = this._noiseSource(false);
    src.playbackRate.value = 0.8 + Math.random() * 0.4;
    const flt = ctx.createBiquadFilter();
    flt.type = type;
    flt.Q.value = q;
    flt.frequency.setValueAtTime(f0, t0);
    if (f1 !== f0) flt.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(flt).connect(g).connect(this.master);
    src.start(t0, Math.random() * 1.5);
    src.stop(t0 + dur + 0.04);
  }

  ui() {
    this._tone({ type: 'triangle', f0: 640, f1: 880, dur: 0.09, peak: 0.1 });
  }

  kick(power = 0.6) {
    const p = Math.max(0.15, Math.min(1, power));
    this._tone({ type: 'sine', f0: 150, f1: 46 + (1 - p) * 12, dur: 0.16 + p * 0.07, peak: 0.3 + p * 0.35 });
    this._noise({ dur: 0.055, peak: 0.16 + p * 0.16, type: 'lowpass', f0: 1300 + p * 1400, f1: 300, q: 0.7 });
    if (p > 0.55) this._tone({ type: 'triangle', f0: 320, f1: 110, dur: 0.1, peak: 0.12 });
  }

  pass() {
    this._tone({ type: 'sine', f0: 120, f1: 60, dur: 0.11, peak: 0.22 });
    this._noise({ dur: 0.04, peak: 0.1, type: 'lowpass', f0: 1100, f1: 300 });
  }

  bounce(strength = 0.5) {
    const s = Math.max(0.1, Math.min(1, strength));
    this._tone({ type: 'sine', f0: 95, f1: 52, dur: 0.11, peak: 0.1 + s * 0.2 });
    this._noise({ dur: 0.035, peak: 0.05 + s * 0.07, type: 'lowpass', f0: 700, f1: 220 });
  }

  tackle() {
    this._noise({ dur: 0.13, peak: 0.24, type: 'bandpass', f0: 500, f1: 250, q: 0.7 });
    this._tone({ type: 'sine', f0: 88, f1: 48, dur: 0.12, peak: 0.24 });
  }

  post() {
    this._tone({ type: 'sine', f0: 690, f1: 640, dur: 0.5, peak: 0.26 });
    this._tone({ type: 'sine', f0: 1510, f1: 1450, dur: 0.34, peak: 0.16 });
    this._tone({ type: 'triangle', f0: 940, f1: 900, dur: 0.22, peak: 0.08 });
  }

  save() {
    this._noise({ dur: 0.11, peak: 0.2, type: 'bandpass', f0: 850, f1: 420, q: 0.9 });
    this._tone({ type: 'sine', f0: 170, f1: 80, dur: 0.12, peak: 0.28 });
    this._crowdOoh(0.5);
  }

  net() {
    this._noise({ dur: 0.26, peak: 0.22, type: 'bandpass', f0: 2100, f1: 1300, q: 0.8 });
  }

  _crowdOoh(strength = 0.5) {
    this._noise({ dur: 0.9, peak: 0.13 * strength + 0.04, type: 'bandpass', f0: 520, f1: 340, q: 0.5, attack: 0.12 });
  }

  cannon() {
    this._tone({ type: 'sine', f0: 82, f1: 36, dur: 0.4, peak: 0.4 });
    this._noise({ dur: 0.3, peak: 0.28, type: 'lowpass', f0: 900, f1: 150, q: 0.6 });
  }

  goal(teamId = 'home') {
    if (!this._ready()) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime;
    this.net();
    this.cannon();
    // Roaring crowd swell
    const src = this._noiseSource(false);
    src.playbackRate.value = 0.72;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(520, t0);
    bp.frequency.linearRampToValueAtTime(1100, t0 + 0.5);
    bp.frequency.linearRampToValueAtTime(700, t0 + 2.8);
    bp.Q.value = 0.55;
    const hs = ctx.createBiquadFilter();
    hs.type = 'highshelf';
    hs.frequency.value = 2400;
    hs.gain.value = 5;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.55, t0 + 0.22);
    g.gain.linearRampToValueAtTime(0.42, t0 + 1.1);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.2);
    src.connect(bp).connect(hs).connect(g).connect(this.master);
    src.start(t0, 0.05);
    src.stop(t0 + 3.3);
    // second layer: higher excitement
    const src2 = this._noiseSource(false);
    src2.playbackRate.value = 1.1;
    const bp2 = ctx.createBiquadFilter();
    bp2.type = 'bandpass';
    bp2.frequency.setValueAtTime(1500, t0);
    bp2.frequency.linearRampToValueAtTime(2300, t0 + 0.25);
    bp2.frequency.linearRampToValueAtTime(1400, t0 + 2.0);
    bp2.Q.value = 0.8;
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, t0);
    g2.gain.linearRampToValueAtTime(0.18, t0 + 0.2);
    g2.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.6);
    src2.connect(bp2).connect(g2).connect(this.master);
    src2.start(t0, 0.8);
    src2.stop(t0 + 2.7);
    // Stadium horn stab in the scoring team's "key"
    const hornBase = teamId === 'home' ? 174.6 : 196;
    for (const mult of [1, 1.5, 2]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(hornBase * mult, t0 + 0.1);
      o.frequency.linearRampToValueAtTime(hornBase * mult * 1.02, t0 + 0.9);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 900;
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.0001, t0 + 0.1);
      og.gain.linearRampToValueAtTime(0.04, t0 + 0.25);
      og.gain.setValueAtTime(0.04, t0 + 0.7);
      og.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.35);
      o.connect(lp).connect(og).connect(this.master);
      o.start(t0 + 0.1);
      o.stop(t0 + 1.4);
    }
  }

  whistle(long = false) {
    if (!this._ready()) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime;
    const dur = long ? 1.15 : 0.42;
    const make = (freq, gain) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t0);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(gain, t0 + 0.015);
      g.gain.setValueAtTime(gain, t0 + dur * 0.72);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 33;
      const lg = ctx.createGain();
      lg.gain.value = 150;
      lfo.connect(lg).connect(o.frequency);
      o.connect(g).connect(this.master);
      o.start(t0);
      lfo.start(t0);
      o.stop(t0 + dur + 0.03);
      lfo.stop(t0 + dur + 0.03);
    };
    make(2120, 0.16);
    make(2740, 0.12);
    make(4250, 0.035);
    this._noise({ dur: dur * 0.9, peak: 0.03, type: 'bandpass', f0: 2400, q: 3 });
    if (long) {
      this._tone({ type: 'sine', f0: 2120, f1: 2120, dur: 0.25, peak: 0.1, delay: 0.35 });
    }
  }

  fullTime() {
    this.whistle(true);
    this._tone({ type: 'sine', f0: 2120, f1: 2120, dur: 0.32, peak: 0.11, delay: 0.42 });
  }
}
