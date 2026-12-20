(function () {
  'use strict';

  const BZ = (window.BZ = window.BZ || {});
  const THREE = window.__BZ_THREE__;
  void THREE;

  const SPEED_OF_SOUND = 343;
  const MAX_VOICES = 32;
  const MASTER_GAIN = 0.85;
  const FIRE_MIN_INTERVAL = 0.24;

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  class BZAudio {
    constructor() {
      this._ctx = null;
      this._master = null;
      this._comp = null;
      this._white = null;
      this._pink = null;
      this._muted = false;
      this._timeScale = 1.0;
      this._nodes = [];
      this._fireCd = 0;
    }

    unlock() {
      if (this._ctx && this._ctx.state !== 'closed') {
        if (this._ctx.state === 'suspended' && this._ctx.resume) {
          try {
            const p = this._ctx.resume();
            if (p && p.catch) p.catch(function () {});
          } catch (_e) {}
        }
        return;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        const ctx = new AC();
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 18;
        comp.ratio.value = 6;
        comp.attack.value = 0.004;
        comp.release.value = 0.18;

        const master = ctx.createGain();
        master.gain.value = this._muted ? 0 : MASTER_GAIN;
        comp.connect(master);
        master.connect(ctx.destination);

        this._ctx = ctx;
        this._comp = comp;
        this._master = master;
        this._buildBuffers();

        if (ctx.state === 'suspended' && ctx.resume) {
          const p = ctx.resume();
          if (p && p.catch) p.catch(function () {});
        }
      } catch (_e) {
        this._ctx = null;
        this._comp = null;
        this._master = null;
      }
    }

    _buildBuffers() {
      const ctx = this._ctx;
      const sr = ctx.sampleRate || 44100;
      const wLen = Math.floor(sr * 2.0);
      const wb = ctx.createBuffer(1, wLen, sr);
      const wd = wb.getChannelData(0);
      for (let i = 0; i < wLen; i++) wd[i] = Math.random() * 2 - 1;
      this._white = wb;

      const pLen = Math.floor(sr * 3.5);
      const pb = ctx.createBuffer(1, pLen, sr);
      const pd = pb.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < pLen; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        pd[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.055;
        b6 = w * 0.115926;
      }
      this._pink = pb;
    }

    _ready() {
      return !!(this._ctx && this._comp && !this._muted && this._ctx.state !== 'closed');
    }

    _delay(dist) {
      const d = Math.max(0, Number(dist) || 0);
      return Math.min(12.0, Math.min(8.0, d / SPEED_OF_SOUND) / Math.max(0.15, this._timeScale));
    }

    _att(dist, refD, maxD) {
      const d = Math.max(0, Number(dist) || 0);
      const r = refD || 20;
      const a = r / (r + d);
      if (maxD && d > maxD) return Math.max(0, a * Math.max(0, 1 - (d - maxD) / maxD));
      return clamp(a, 0.04, 1.0);
    }

    _airHz(dist, baseHz) {
      const d = Math.max(0, Number(dist) || 0);
      return clamp(baseHz / (1 + d / 95), 240, baseHz);
    }

    _stretch() {
      return clamp(1 / Math.max(0.35, this._timeScale), 1.0, 2.4);
    }

    _track(node) {
      if (!node) return false;
      while (this._nodes.length >= MAX_VOICES) {
        const old = this._nodes.shift();
        if (old) {
          try { old.onended = null; old.stop(); } catch (_e) {}
          try { old.disconnect(); } catch (_e) {}
        }
      }
      this._nodes.push(node);
      const self = this;
      node.onended = function () {
        const idx = self._nodes.indexOf(node);
        if (idx !== -1) self._nodes.splice(idx, 1);
        try { node.disconnect(); } catch (_e) {}
      };
      return true;
    }

    _noise(buf, t0, dur, gainPeak, atk, filters, opts) {
      const ctx = this._ctx;
      if (!buf || gainPeak < 0.0008) return;
      const o = opts || {};
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = !!o.loop;

      let tail = src;
      if (filters) {
        for (let i = 0; i < filters.length; i++) {
          const fc = filters[i];
          const f = ctx.createBiquadFilter();
          f.type = fc.type;
          f.frequency.setValueAtTime(Math.max(20, fc.f0), t0);
          if (fc.f1 && fc.f1 !== fc.f0) {
            if (fc.lin) f.frequency.linearRampToValueAtTime(Math.max(20, fc.f1), t0 + (fc.ft || dur));
            else f.frequency.exponentialRampToValueAtTime(Math.max(20, fc.f1), t0 + (fc.ft || dur));
          }
          if (fc.q !== undefined) f.Q.value = fc.q;
          tail.connect(f);
          tail = f;
        }
      }

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(clamp(gainPeak, 0.0008, 0.95), t0 + Math.max(0.002, atk));
      if (o.hold) {
        g.gain.setValueAtTime(clamp(gainPeak * (o.holdLvl || 0.9), 0.001, 0.95), t0 + o.hold);
      }
      if (o.swells) {
        for (let i = 0; i < o.swells.length; i++) {
          const sw = o.swells[i];
          const st = t0 + sw[0];
          const lv = Math.max(0.0015, gainPeak * sw[1]);
          if (sw[2]) g.gain.linearRampToValueAtTime(lv, st);
          else g.gain.exponentialRampToValueAtTime(lv, st);
        }
      }
      g.gain.exponentialRampToValueAtTime(0.0007, t0 + dur);
      tail.connect(g);
      g.connect(this._comp);

      if (this._track(src)) {
        const off = o.off !== undefined ? o.off : Math.random() * Math.max(0.1, (buf.duration || 1) * 0.45);
        src.start(t0, off, dur + 0.06);
      }
    }

    _tone(type, t0, dur, f0, f1, gainPeak, atk) {
      const ctx = this._ctx;
      if (gainPeak < 0.0008) return;
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(12, f0), t0);
      if (f1 && f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(12, f1), t0 + dur * 0.9);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(clamp(gainPeak, 0.0008, 0.95), t0 + Math.max(0.002, atk));
      g.gain.exponentialRampToValueAtTime(0.0007, t0 + dur);

      osc.connect(g);
      g.connect(this._comp);
      if (this._track(osc)) {
        osc.start(t0);
        osc.stop(t0 + dur + 0.05);
      }
    }

    setMuted(m) {
      this._muted = !!m;
      if (this._master && this._ctx && this._ctx.state !== 'closed') {
        const now = this._ctx.currentTime;
        try {
          this._master.gain.cancelScheduledValues(now);
          this._master.gain.setTargetAtTime(this._muted ? 0 : MASTER_GAIN, now, 0.02);
        } catch (_e) {
          this._master.gain.value = this._muted ? 0 : MASTER_GAIN;
        }
      }
    }

    isMuted() {
      return this._muted;
    }

    setTimeScale(s) {
      const n = Number(s);
      if (Number.isFinite(n)) this._timeScale = clamp(n, 0.02, 2.0);
    }

    playDetonation(tntKg, dist, opts) {
      if (!this._ready() || !this._white || !this._pink) return;
      const o = opts || {};
      const mass = Math.max(0.05, Number(tntKg) || 1);
      const d = Math.max(0, Number(dist) || 0);
      const ys = clamp(Math.log10(mass + 1) / 3.2, 0.25, 1.35);
      const t0 = this._ctx.currentTime + this._delay(d);
      const att = this._att(d, 24 + ys * 55, 1100);
      const st = this._stretch();
      const isThermo = !!o.isThermobaric;
      const isSub = !!o.isSubterranean;
      const isAir = !!o.isAirburst;

      const cDur = (0.09 + ys * 0.14) * st;
      const cLvl = att * (isSub ? 0.34 : 0.72) * (0.65 + ys * 0.45);
      const cF = [
        { type: 'highpass', f0: isSub ? 140 : 420 },
        { type: 'lowpass', f0: this._airHz(d, isSub ? 1400 : 5200) }
      ];
      this._noise(this._white, t0, cDur, cLvl, 0.005, cF);
      if (isAir) this._noise(this._white, t0 + 0.065 + Math.min(0.18, d * 0.0006), cDur, cLvl * 0.58, 0.005, cF);

      const bDur = (0.38 + ys * 0.95) * (isThermo ? 1.45 : isSub ? 1.25 : 1.0) * st;
      this._tone(
        isThermo ? 'triangle' : 'sine', t0, bDur,
        Math.max(42, (isSub ? 68 : 96) - ys * 18) * (st > 1.2 ? 0.88 : 1.0),
        isThermo || isSub ? 19 : 25,
        att * (0.55 + ys * 0.65) * (isSub ? 1.15 : 1.0),
        isSub ? 0.045 : 0.012
      );

      const tDur = (1.1 + ys * 2.5) * (isThermo ? 1.5 : 1.0) * st;
      const tCut = this._airHz(d, isSub ? 480 : 1200 + ys * 500);
      this._noise(
        this._pink, t0, tDur,
        att * (0.42 + ys * 0.55) * (isThermo ? 1.25 : 1.0), 0.035,
        [{ type: 'lowpass', f0: tCut, f1: clamp(150 + ys * 90, 120, 400) }],
        {
          loop: true,
          swells: [
            [tDur * 0.24, 0.36, 0],
            [tDur * 0.24 + 0.09, 0.44, 1],
            [tDur * 0.52, 0.17, 0],
            [tDur * 0.52 + 0.11, 0.22, 1]
          ]
        }
      );
    }

    playNuclearDetonation(yieldKt, dist) {
      if (!this._ready() || !this._white || !this._pink) return;
      const w = Math.max(0.005, Number(yieldKt) || 0.3);
      const d = Math.max(0, Number(dist) || 0);
      const ys = clamp((Math.log10(w) + 2) / 3.0, 0.35, 1.35);
      const t0 = this._ctx.currentTime + this._delay(d);
      const att = this._att(d, 90 + ys * 140, 1600);
      const st = this._stretch();

      // Double-crack shock arrival (direct + Mach stem / ground reflection)
      const cDur = (0.18 + ys * 0.22) * st;
      const cF = [
        { type: 'highpass', f0: 260 },
        { type: 'lowpass', f0: this._airHz(d, 4800) }
      ];
      this._noise(this._white, t0, cDur, att * 0.9, 0.004, cF);
      const gap = 0.14 + Math.min(0.28, d * 0.0005);
      this._noise(this._white, t0 + gap, cDur * 1.15, att * 0.72, 0.006, [
        { type: 'highpass', f0: 180 },
        { type: 'lowpass', f0: this._airHz(d, 3200) }
      ]);

      // Deep seismic sub-bass double wave
      const sDur = (2.2 + ys * 2.0) * st;
      this._tone('sine', t0, sDur, 58 - ys * 12, 14, att * 0.9, 0.03);
      this._tone('triangle', t0 + 0.08, sDur * 0.85, 36, 16, att * 0.55, 0.09);

      // Long atmospheric rumble tail
      const rDur = (3.5 + ys * 4.0) * st;
      this._noise(
        this._pink, t0, rDur, att * 0.82, 0.05,
        [{ type: 'lowpass', f0: this._airHz(d, 950), f1: 90 }],
        {
          loop: true,
          swells: [
            [rDur * 0.18, 0.58, 0],
            [rDur * 0.24, 0.66, 1],
            [rDur * 0.48, 0.34, 0],
            [rDur * 0.56, 0.42, 1],
            [rDur * 0.78, 0.18, 0]
          ]
        }
      );
    }

    playGlassShatter(dist) {
      if (!this._ready() || !this._white) return;
      const d = Math.max(0, Number(dist) || 0);
      const t0 = this._ctx.currentTime + this._delay(d);
      const att = this._att(d, 16, 320);
      if (att < 0.03) return;
      this._noise(this._white, t0, 0.28, att * 0.24, 0.008, [
        { type: 'bandpass', f0: this._airHz(d, 4600), q: 1.6 }
      ]);
      const n = 5 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) {
        const f = 2600 + Math.random() * 3800;
        this._tone(
          'sine', t0 + i * 0.028 + Math.random() * 0.045,
          0.09 + Math.random() * 0.11, f, f * (0.86 + Math.random() * 0.08),
          att * (0.05 + Math.random() * 0.06), 0.003
        );
      }
    }

    playCollapse(dist, mag) {
      if (!this._ready() || !this._pink || !this._white) return;
      const d = Math.max(0, Number(dist) || 0);
      const m = clamp(Number(mag) || 1.0, 0.3, 2.2);
      const t0 = this._ctx.currentTime + this._delay(d);
      const att = this._att(d, 26, 650);
      const dur = clamp((1.2 + m * 0.7) * this._stretch(), 1.2, 3.6);
      this._noise(
        this._pink, t0, dur, att * (0.35 + m * 0.24), 0.12,
        [{ type: 'lowpass', f0: this._airHz(d, 340 + m * 110), f1: 95 }],
        { loop: true, swells: [[dur * 0.45, 0.55, 0]] }
      );
      for (let i = 0; i < 3; i++) {
        this._noise(this._white, t0 + 0.15 + i * dur * 0.24 + Math.random() * 0.12, 0.26, att * 0.16 * m, 0.015, [
          { type: 'bandpass', f0: 650 + Math.random() * 650, q: 1.1 }
        ]);
      }
    }

    playTankCannon(dist) {
      if (!this._ready() || !this._white || !this._pink) return;
      const d = Math.max(0, Number(dist) || 0);
      const t0 = this._ctx.currentTime + this._delay(d);
      const att = this._att(d, 24, 720);
      this._noise(this._white, t0, 0.16, att * 0.78, 0.004, [{ type: 'lowpass', f0: this._airHz(d, 4400) }]);
      this._tone('triangle', t0, 0.42, 145, 30, att * 0.85, 0.008);
      this._noise(this._white, t0, 0.36, att * 0.22, 0.01, [{ type: 'bandpass', f0: 1400, q: 18 }]);
      this._noise(this._pink, t0, 0.9, att * 0.4, 0.025, [{ type: 'lowpass', f0: this._airHz(d, 980), f1: 180 }]);
    }

    playArmorRicochet(dist) {
      if (!this._ready() || !this._white) return;
      const d = Math.max(0, Number(dist) || 0);
      const t0 = this._ctx.currentTime + this._delay(d);
      const att = this._att(d, 22, 520);
      this._noise(this._white, t0, 0.12, att * 0.42, 0.002, [{ type: 'bandpass', f0: this._airHz(d, 1900), q: 10 }]);
      this._tone('sine', t0 + 0.01, 0.32, 3200 + Math.random() * 450, 950, att * 0.34, 0.006);
      this._noise(this._white, t0, 0.07, att * 0.26, 0.002, [{ type: 'highpass', f0: 2600 }]);
    }

    playArmorPenetration(dist) {
      if (!this._ready() || !this._white || !this._pink) return;
      const d = Math.max(0, Number(dist) || 0);
      const t0 = this._ctx.currentTime + this._delay(d);
      const att = this._att(d, 26, 620);
      this._tone('triangle', t0, 0.28, 190, 38, att * 0.78, 0.004);
      this._noise(this._white, t0, 0.22, att * 0.52, 0.003, [
        { type: 'bandpass', f0: 950, f1: 2600, q: 2.2, lin: true, ft: 0.16 }
      ]);
      this._noise(this._white, t0, 0.11, att * 0.65, 0.002, [{ type: 'highpass', f0: 900 }]);
      this._noise(this._pink, t0 + 0.03, 0.38, att * 0.38, 0.02, [{ type: 'lowpass', f0: 420, f1: 110 }]);
    }

    playRocketWhoosh(dist) {
      if (!this._ready() || !this._pink) return;
      const d = Math.max(0, Number(dist) || 0);
      const t0 = this._ctx.currentTime + this._delay(d);
      const att = this._att(d, 26, 620);
      this._noise(this._pink, t0, 0.65, att * 0.44, 0.16, [
        { type: 'bandpass', f0: 320, f1: 950, q: 1.9, lin: true, ft: 0.24 }
      ]);
    }

    playGau8Burst(dist) {
      if (!this._ready() || !this._pink || !this._white) return;
      const ctx = this._ctx;
      const d = Math.max(0, Number(dist) || 0);
      const t0 = ctx.currentTime + this._delay(d);
      const att = this._att(d, 35, 850);
      const dur = 0.52;

      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(66, t0);
      osc.frequency.linearRampToValueAtTime(62, t0 + dur);
      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.Q.value = 4.2;
      lpf.frequency.setValueAtTime(this._airHz(d, 880), t0);
      lpf.frequency.linearRampToValueAtTime(260, t0 + dur);
      const og = ctx.createGain();
      const pk = clamp(att * 0.52, 0.005, 0.65);
      og.gain.setValueAtTime(0.0001, t0);
      og.gain.linearRampToValueAtTime(pk, t0 + 0.025);
      og.gain.setValueAtTime(pk * 0.92, t0 + dur - 0.07);
      og.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
      osc.connect(lpf);
      lpf.connect(og);
      og.connect(this._comp);
      if (this._track(osc)) {
        osc.start(t0);
        osc.stop(t0 + dur + 0.04);
      }

      this._noise(this._pink, t0, dur + 0.14, att * 0.4, 0.02, [
        { type: 'bandpass', f0: this._airHz(d, 540), q: 0.9 }
      ], { hold: dur - 0.06, holdLvl: 0.9 });

      const cStart = Math.max(ctx.currentTime, t0 - 0.04);
      this._noise(this._white, cStart, 0.09, att * 0.25, 0.006, [{ type: 'highpass', f0: 1200 }]);
    }

    playCookoffPop(dist) {
      if (!this._ready() || !this._white) return;
      const d = Math.max(0, Number(dist) || 0);
      const t0 = this._ctx.currentTime + this._delay(d);
      const att = this._att(d, 18, 420);
      this._tone('triangle', t0, 0.12, 220, 48, att * 0.45, 0.004);
      this._noise(this._white, t0, 0.22, att * 0.22, 0.01, [
        { type: 'bandpass', f0: this._airHz(d, 2400), q: 1.4 }
      ]);
    }

    playFireCrackle(intensity) {
      if (!this._ready() || !this._white || !this._pink) return;
      if (this._fireCd > 0) return;
      this._fireCd = FIRE_MIN_INTERVAL + Math.random() * 0.1;
      const lvl = clamp(Number(intensity) || 0.5, 0.05, 1.5);
      const t0 = this._ctx.currentTime;
      this._noise(this._pink, t0, 0.34, 0.09 * lvl, 0.04, [{ type: 'lowpass', f0: 460 }]);
      const pops = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < pops; i++) {
        this._noise(this._white, t0 + Math.random() * 0.26, 0.025 + Math.random() * 0.03, (0.06 + Math.random() * 0.08) * lvl, 0.002, [
          { type: 'highpass', f0: 2100 + Math.random() * 1900 }
        ]);
      }
    }

    playProbeClick() {
      if (!this._ready()) return;
      const t0 = this._ctx.currentTime;
      this._tone('sine', t0, 0.055, 880, 880, 0.11, 0.005);
      this._tone('sine', t0 + 0.045, 0.055, 1320, 1320, 0.11, 0.005);
    }

    update(dt) {
      if (this._fireCd > 0) this._fireCd = Math.max(0, this._fireCd - (Number(dt) || 0));
    }

    reset() {
      const nodes = this._nodes.slice();
      this._nodes.length = 0;
      this._fireCd = 0;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        try { n.onended = null; n.stop(); } catch (_e) {}
        try { n.disconnect(); } catch (_e) {}
      }
    }

    dispose() {
      this.reset();
      if (this._comp) {
        try { this._comp.disconnect(); } catch (_e) {}
      }
      if (this._master) {
        try { this._master.disconnect(); } catch (_e) {}
      }
      if (this._ctx && typeof this._ctx.close === 'function' && this._ctx.state !== 'closed') {
        try {
          const p = this._ctx.close();
          if (p && p.catch) p.catch(function () {});
        } catch (_e) {}
      }
      this._ctx = null;
      this._comp = null;
      this._master = null;
      this._white = null;
      this._pink = null;
    }
  }

  BZ.Audio = BZAudio;
})();
