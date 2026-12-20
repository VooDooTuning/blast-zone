/**
 * Procedural filmic WebAudio engine for Blast Zone v4.
 *
 * Features:
 *  - Master DynamicsCompressorNode with DC-block safety filter
 *  - Synthesized 2.6s stereo outdoor/urban ConvolverNode IR (direct click +
 *    discrete early canyon/building slapback reflections at 35, 62, 95, 138, 185 ms
 *    + smooth time-darkening diffuse urban tail)
 *  - Pre-baked stereo noise buffers (white 2s, pink 3s, brown 4s) and WaveShaper curves
 *  - Strict acoustic arrival delay (c = 343 m/s, capped at 8s, timeScale-aware)
 *  - Distance air-absorption low-pass filter (14 kHz near -> 420 Hz at 800 m+)
 *  - Inverse-distance attenuation and distance-dependent wet/dry reverb blend
 */

const SPEED_OF_SOUND = 343.0;
const MAX_ARRIVAL_DELAY = 8.0;
const MIN_TIME_SCALE_DELAY = 0.15;
const AIR_CUTOFF_NEAR = 14000;
const AIR_CUTOFF_FAR = 420;
const AIR_DIST_REF = 800;
const MAX_VOICES = 48;
const AMBIENT_VOICE_CAP = 36;
const EPS = 0.0001;

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function safeNum(v, fallback = 0) {
  return Number.isFinite(v) ? v : fallback;
}

function randRange(min, max) {
  return min + Math.random() * (max - min);
}

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.timeScale = 1.0;
    this.unlocked = false;
    this.disposed = false;

    this._masterGain = null;
    this._dcFilter = null;
    this._compressor = null;
    this._dryBus = null;
    this._reverbSend = null;
    this._convolver = null;
    this._reverbLPF = null;
    this._reverbReturn = null;
    this._worldBus = null;
    this._worldReverbSend = null;

    this._buffers = null;
    this._impulseBuffer = null;
    this._curves = null;

    this._activeSources = new Set();
    this._activeVoices = 0;
    this._lastFireCrackleAt = 0;
    this._voiceTimer = 0;
    this._unlockPromise = null;

    this._gestureEvents = ['pointerdown', 'touchstart', 'keydown'];
    this._onGesture = this._handleGesture.bind(this);
    this._listenersAttached = false;

    this._attachGestureListeners();
  }

  _attachGestureListeners() {
    if (this._listenersAttached || this.disposed || typeof window === 'undefined') return;
    for (let i = 0; i < this._gestureEvents.length; i++) {
      window.addEventListener(this._gestureEvents[i], this._onGesture, {
        passive: true,
        capture: true,
      });
    }
    this._listenersAttached = true;
  }

  _removeGestureListeners() {
    if (!this._listenersAttached || typeof window === 'undefined') return;
    for (let i = 0; i < this._gestureEvents.length; i++) {
      window.removeEventListener(this._gestureEvents[i], this._onGesture, {
        capture: true,
      });
    }
    this._listenersAttached = false;
  }

  _handleGesture() {
    this.unlock();
  }

  _initGraph() {
    if (this.ctx || this.disposed || typeof window === 'undefined') return false;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    let ctx;
    try {
      ctx = new AudioCtx();
    } catch {
      return false;
    }

    this.ctx = ctx;

    // Master bus: dry + reverb -> masterGain -> DC guard -> DynamicsCompressor -> destination
    const dcFilter = ctx.createBiquadFilter();
    dcFilter.type = 'highpass';
    dcFilter.frequency.value = 18;
    dcFilter.Q.value = 0.707;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 8;
    compressor.attack.value = 0.003;
    compressor.release.value = 0.22;

    const masterGain = ctx.createGain();
    masterGain.gain.value = this.muted ? 0 : 0.88;

    const dryBus = ctx.createGain();
    dryBus.gain.value = 0.92;

    const reverbSend = ctx.createGain();
    reverbSend.gain.value = 0.78;

    const reverbLPF = ctx.createBiquadFilter();
    reverbLPF.type = 'lowpass';
    reverbLPF.frequency.value = 4400;
    reverbLPF.Q.value = 0.55;

    const reverbReturn = ctx.createGain();
    reverbReturn.gain.value = 0.72;

    this._dcFilter = dcFilter;
    this._compressor = compressor;
    this._masterGain = masterGain;
    this._dryBus = dryBus;
    this._reverbSend = reverbSend;
    this._reverbLPF = reverbLPF;
    this._reverbReturn = reverbReturn;

    dryBus.connect(masterGain);
    masterGain.connect(dcFilter);
    dcFilter.connect(compressor);
    compressor.connect(ctx.destination);

    reverbLPF.connect(reverbReturn);
    reverbReturn.connect(masterGain);

    // Pre-bake distortion curves, noise buffers, and urban impulse response once
    this._curves = this._createCurves();
    this._buffers = this._createNoiseBuffers(ctx);
    this._impulseBuffer = this._createUrbanImpulseResponse(ctx, 2.6);

    this._rebuildWorldBuses();
    return true;
  }

  _rebuildWorldBuses() {
    const ctx = this.ctx;
    if (!ctx) return;

    const convolver = ctx.createConvolver();
    convolver.normalize = false;
    convolver.buffer = this._impulseBuffer;

    const worldBus = ctx.createGain();
    worldBus.gain.value = 1.0;

    const worldReverbSend = ctx.createGain();
    worldReverbSend.gain.value = 1.0;

    worldBus.connect(this._dryBus);
    worldReverbSend.connect(this._reverbSend);
    this._reverbSend.connect(convolver);
    convolver.connect(this._reverbLPF);

    this._convolver = convolver;
    this._worldBus = worldBus;
    this._worldReverbSend = worldReverbSend;
  }

  _createCurves() {
    const len = 2048;

    const makeSoftSat = (drive) => {
      const curve = new Float32Array(len);
      const norm = Math.tanh(drive);
      for (let i = 0; i < len; i++) {
        const x = (i * 2) / (len - 1) - 1;
        curve[i] = Math.tanh(drive * x) / norm;
      }
      return curve;
    };

    // Slightly asymmetric saturation adds even harmonics to sub-bass booms
    const subCurve = new Float32Array(len);
    const dcBias = Math.tanh(0);
    const subNorm = Math.max(Math.abs(Math.tanh(4.2 + 0.28)), Math.abs(Math.tanh(-4.2 + 0.28)));
    for (let i = 0; i < len; i++) {
      const x = (i * 2) / (len - 1) - 1;
      subCurve[i] = (Math.tanh(4.2 * x + 0.28 * x * x) - dcBias) / subNorm;
    }

    return {
      softSat: makeSoftSat(2.6),
      subDrive: subCurve,
      crack: makeSoftSat(6.2),
    };
  }

  _createNoiseBuffers(ctx) {
    const sr = ctx.sampleRate;

    // White noise: 2s stereo
    const whiteLen = Math.floor(sr * 2.0);
    const white = ctx.createBuffer(2, whiteLen, sr);
    for (let ch = 0; ch < 2; ch++) {
      const data = white.getChannelData(ch);
      for (let i = 0; i < whiteLen; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }

    // Pink noise: 3s stereo (Paul Kellet 7-pole approximation)
    const pinkLen = Math.floor(sr * 3.0);
    const pink = ctx.createBuffer(2, pinkLen, sr);
    for (let ch = 0; ch < 2; ch++) {
      const data = pink.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      let peak = 0;
      for (let i = 0; i < pinkLen; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        const val = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362;
        b6 = w * 0.115926;
        data[i] = val;
        const a = Math.abs(val);
        if (a > peak) peak = a;
      }
      const inv = peak > 0 ? 0.92 / peak : 1;
      for (let i = 0; i < pinkLen; i++) data[i] *= inv;
    }

    // Brown noise: 4s stereo with gentle DC blocker
    const brownLen = Math.floor(sr * 4.0);
    const brown = ctx.createBuffer(2, brownLen, sr);
    const hpCoeff = Math.exp((-2 * Math.PI * 14) / sr);
    for (let ch = 0; ch < 2; ch++) {
      const data = brown.getChannelData(ch);
      let last = 0;
      let prevIn = 0;
      let prevOut = 0;
      let peak = 0;
      for (let i = 0; i < brownLen; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.025 * w) / 1.025;
        const hp = hpCoeff * (prevOut + last - prevIn);
        prevIn = last;
        prevOut = hp;
        data[i] = hp;
        const a = Math.abs(hp);
        if (a > peak) peak = a;
      }
      const inv = peak > 0 ? 0.92 / peak : 1;
      for (let i = 0; i < brownLen; i++) data[i] *= inv;
    }

    // Pre-baked GAU-8 65 Hz asymmetric cyclic pulse wave for crisp audio-rate modulation
    const cycleSamples = Math.max(64, Math.round(sr / 65));
    const gauLen = Math.floor(sr * 0.65);
    const gauPulse = ctx.createBuffer(1, gauLen, sr);
    const gd = gauPulse.getChannelData(0);
    for (let i = 0; i < gauLen; i++) {
      const phase = (i % cycleSamples) / cycleSamples;
      // Sharp attack, fast exponential decay with slight inter-round floor
      const pulse = phase < 0.08
        ? phase / 0.08
        : Math.exp(-((phase - 0.08) * 5.8));
      gd[i] = 0.14 + 0.86 * pulse * randRange(0.88, 1.08);
    }

    return { white, pink, brown, gauPulse };
  }

  _createUrbanImpulseResponse(ctx, durationSec = 2.6) {
    const sr = ctx.sampleRate;
    const len = Math.floor(sr * durationSec);
    const buffer = ctx.createBuffer(2, len, sr);

    // Discrete early canyon / building slapback reflections (ms)
    const reflections = [
      { ms: 35, gL: 0.54, gR: 0.36, spreadMs: 3.5, cutoff: 4600 },
      { ms: 62, gL: 0.28, gR: 0.49, spreadMs: 4.5, cutoff: 3800 },
      { ms: 95, gL: 0.42, gR: 0.25, spreadMs: 5.5, cutoff: 3100 },
      { ms: 138, gL: 0.22, gR: 0.35, spreadMs: 6.5, cutoff: 2500 },
      { ms: 185, gL: 0.27, gR: 0.19, spreadMs: 8.0, cutoff: 1950 },
    ];

    const fadeSamples = Math.floor(sr * 0.14);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);

      // Direct click impulse at sample 0
      data[0] = 0.28;
      if (len > 1) data[1] = 0.08;

      // Smooth decaying, progressively low-passed diffuse urban tail
      let lpState = 0;
      let lpState2 = 0;
      const tailStart = Math.floor(sr * 0.022);
      for (let i = tailStart; i < len; i++) {
        const t = i / sr;
        const tNorm = i / len;

        // Dual exponential envelope: energetic early street scatter + slow far canyon rumble
        const env = 0.22 * Math.exp(-t / 0.42) + 0.14 * Math.exp(-t / 0.96);
        const rise = Math.min(1, (i - tailStart) / (sr * 0.055));

        // Progressive air + masonry absorption: ~5500 Hz early -> ~380 Hz late
        const cutoff = 5500 * Math.pow(380 / 5500, Math.pow(tNorm, 0.72));
        const a = 1 - Math.exp((-2 * Math.PI * cutoff) / sr);

        const n = Math.random() * 2 - 1;
        lpState += a * (n - lpState);
        lpState2 += a * (lpState - lpState2);

        data[i] += lpState2 * env * rise;
      }

      // Layer discrete early building slapbacks as short smeared masonry bursts
      for (let r = 0; r < reflections.length; r++) {
        const ref = reflections[r];
        const center = Math.floor((ref.ms / 1000) * sr);
        const spread = Math.max(4, Math.floor((ref.spreadMs / 1000) * sr));
        const gain = ch === 0 ? ref.gL : ref.gR;
        const a = 1 - Math.exp((-2 * Math.PI * ref.cutoff) / sr);
        let lp = 0;

        // Slight micro-offset between L/R for spacious outdoor width
        const chOffset = ch === 0 ? 0 : Math.floor(((r % 2 === 0 ? 1 : -1) * 0.0012) * sr);
        const base = Math.max(2, center + chOffset);

        if (base < len) {
          data[base] += gain * 0.42;
        }
        for (let k = 0; k < spread && base + k < len; k++) {
          const w = Math.exp(-k / (spread * 0.38));
          const n = Math.random() * 2 - 1;
          lp += a * (n - lp);
          data[base + k] += lp * gain * w * 0.85;
        }
      }

      // Gentle end fade to guarantee zero truncation click
      for (let i = 0; i < fadeSamples; i++) {
        const idx = len - 1 - i;
        if (idx >= 0) {
          data[idx] *= i / fadeSamples;
        }
      }

      // Normalize softly so parallel wet send stays consistent across sample rates
      let energy = 0;
      for (let i = 0; i < len; i++) energy += data[i] * data[i];
      const rms = Math.sqrt(energy / len);
      const norm = rms > 0 ? clamp(0.11 / rms, 0.25, 1.35) : 1;
      for (let i = 0; i < len; i++) data[i] *= norm;
    }

    return buffer;
  }

  unlock() {
    if (this.disposed) return false;
    if (!this.ctx && !this._initGraph()) return false;

    if (this.ctx.state === 'running') {
      this.unlocked = true;
      this._removeGestureListeners();
      return true;
    }

    if (this.ctx.state === 'suspended' && !this._unlockPromise) {
      try {
        const p = this.ctx.resume();
        if (p && typeof p.then === 'function') {
          this._unlockPromise = p
            .then(() => {
              this._unlockPromise = null;
              if (this.ctx && this.ctx.state === 'running') {
                this.unlocked = true;
                this._removeGestureListeners();
              }
            })
            .catch(() => {
              this._unlockPromise = null;
            });
        }
      } catch {
        this._unlockPromise = null;
      }
    }

    return this.unlocked;
  }

  setMuted(muted) {
    this.muted = !!muted;
    if (this._masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this._masterGain.gain.cancelScheduledValues(now);
      this._masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.88, now, 0.015);
    }
  }

  isMuted() {
    return this.muted;
  }

  setTimeScale(scale) {
    const s = safeNum(scale, 1.0);
    this.timeScale = clamp(s, 0.05, 4.0);
  }

  _canPlay(ambient = false) {
    if (this.disposed || this.muted || !this.ctx || !this._worldBus) return false;
    if (this.ctx.state !== 'running') return false;
    const cap = ambient ? AMBIENT_VOICE_CAP : MAX_VOICES + 8;
    if (this._activeVoices >= cap) return false;
    return true;
  }

  _arrivalDelay(dist) {
    const d = Math.max(0, safeNum(dist, 0));
    return Math.min(MAX_ARRIVAL_DELAY, d / SPEED_OF_SOUND) / Math.max(MIN_TIME_SCALE_DELAY, this.timeScale);
  }

  _timeStretch() {
    return 1.0 / clamp(this.timeScale, 0.35, 1.6);
  }

  _airCutoff(dist) {
    const d = Math.max(0, safeNum(dist, 0));
    const t = Math.min(1, d / AIR_DIST_REF);
    return AIR_CUTOFF_NEAR * Math.pow(AIR_CUTOFF_FAR / AIR_CUTOFF_NEAR, Math.pow(t, 0.72));
  }

  _distGain(dist, refDist = 38, floor = 0.03) {
    const d = Math.max(0, safeNum(dist, 0));
    const raw = refDist / (refDist + d);
    return clamp(raw, floor, 1.0);
  }

  _registerSource(source, onCleanup = null) {
    this._activeSources.add(source);
    this._activeVoices++;
    let cleaned = false;
    source.onended = () => {
      if (cleaned) return;
      cleaned = true;
      this._activeSources.delete(source);
      if (this._activeVoices > 0) this._activeVoices--;
      try {
        source.disconnect();
      } catch {}
      if (onCleanup) {
        if (typeof onCleanup === 'function') {
          onCleanup();
        } else {
          try {
            onCleanup.disconnect();
          } catch {}
        }
      }
    };
  }

  _createNoiseSource(buffer, loop = true) {
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = loop;
    return src;
  }

  _randomOffset(buffer) {
    return Math.random() * Math.max(0, buffer.duration - 0.05);
  }

  _createSpatialBus(dist, opts = {}) {
    const ctx = this.ctx;
    const d = Math.max(0, safeNum(dist, 0));
    const refDist = safeNum(opts.refDist, 40);
    const gainFloor = safeNum(opts.floor, 0.03);
    const wetBoost = safeNum(opts.reverbBoost, 1.0);
    const distNorm = clamp(d / 600, 0, 1);

    const input = ctx.createGain();
    const atten = this._distGain(d, refDist, gainFloor) * safeNum(opts.gain, 1.0);
    input.gain.value = atten;

    const airLPF = ctx.createBiquadFilter();
    airLPF.type = 'lowpass';
    airLPF.frequency.value = this._airCutoff(d);
    airLPF.Q.value = 0.62;

    let last = airLPF;
    input.connect(airLPF);

    let panner = null;
    if (typeof ctx.createStereoPanner === 'function') {
      panner = ctx.createStereoPanner();
      const panVal = Number.isFinite(opts.pan) ? opts.pan : randRange(-0.28, 0.28);
      panner.pan.value = clamp(panVal, -1, 1);
      last.connect(panner);
      last = panner;
    }

    const dryGain = ctx.createGain();
    const wetGain = ctx.createGain();
    const wetAmt = clamp((0.20 + distNorm * 0.58) * wetBoost, 0.06, 1.25);
    const dryAmt = clamp(1.0 - distNorm * 0.36, 0.42, 1.0);
    dryGain.gain.value = dryAmt;
    wetGain.gain.value = wetAmt;

    last.connect(dryGain);
    last.connect(wetGain);
    dryGain.connect(this._worldBus);
    wetGain.connect(this._worldReverbSend);

    // Track per-event sources so the bus disconnects only after its final source ends
    let pending = 0;
    let disposed = false;
    const dispose = () => {
      if (disposed) return;
      disposed = true;
      try { input.disconnect(); } catch {}
      try { airLPF.disconnect(); } catch {}
      try { if (panner) panner.disconnect(); } catch {}
      try { dryGain.disconnect(); } catch {}
      try { wetGain.disconnect(); } catch {}
    };
    const track = (source, extraNode = null) => {
      pending++;
      this._registerSource(source, () => {
        if (extraNode) {
          try { extraNode.disconnect(); } catch {}
        }
        pending--;
        if (pending <= 0) dispose();
      });
    };

    return { input, airLPF, dryGain, wetGain, track, dispose };
  }

  _createShaper(curve) {
    const ws = this.ctx.createWaveShaper();
    ws.curve = curve;
    ws.oversample = '2x';
    return ws;
  }

  /**
   * 4-layer filmic conventional detonation:
   *  1. Supersonic transient crack
   *  2. Sub-bass boom (40–60 Hz sine + triangle sweep with saturation)
   *  3. Low-mid rolling blast body (brown + pink noise scaled by tntKg^(1/3))
   *  4. Suction phase wind rush following positive phase duration td
   */
  playDetonation(tntKg, dist, opts = {}) {
    if (!this._canPlay()) return;

    const ctx = this.ctx;
    const yieldKg = Math.max(0.1, safeNum(tntKg, 10));
    const d = Math.max(0, safeNum(dist, 50));
    const cbrt = Math.cbrt(yieldKg);
    const ts = this._timeStretch();
    const t0 = ctx.currentTime + this._arrivalDelay(d);

    // Friedlander-inspired positive phase duration
    const td = clamp(0.15 + 0.145 * cbrt, 0.18, 2.25) * ts;
    const bodyDur = clamp(0.85 + 0.42 * cbrt, 0.9, 5.2) * ts;
    const intensity = clamp(0.45 + Math.log10(1 + yieldKg) * 0.28, 0.45, 1.35);

    const bus = this._createSpatialBus(d, {
      refDist: 32 + cbrt * 16,
      floor: 0.05,
      gain: clamp(0.75 + Math.log10(1 + yieldKg) * 0.18, 0.65, 1.3),
      pan: opts.pan,
      reverbBoost: safeNum(opts.reverbBoost, 1.0) * (1.0 + Math.min(0.45, cbrt * 0.04)),
    });

    // --- Layer 1: Supersonic transient crack ---
    const crackDur = clamp(0.055 + 0.016 * cbrt, 0.055, 0.22) * ts;
    const crackSrc = this._createNoiseSource(this._buffers.white, true);
    const crackBP = ctx.createBiquadFilter();
    crackBP.type = 'bandpass';
    crackBP.frequency.setValueAtTime(clamp(3200 - cbrt * 120, 1400, 3400), t0);
    crackBP.frequency.exponentialRampToValueAtTime(clamp(950 - cbrt * 35, 380, 980), t0 + crackDur);
    crackBP.Q.value = 0.85;

    const crackShaper = this._createShaper(this._curves.crack);
    const crackGain = ctx.createGain();
    crackGain.gain.setValueAtTime(EPS, t0);
    crackGain.gain.linearRampToValueAtTime(0.92 * intensity, t0 + 0.002);
    crackGain.gain.exponentialRampToValueAtTime(0.28 * intensity, t0 + Math.min(0.018, crackDur * 0.3));
    crackGain.gain.exponentialRampToValueAtTime(EPS, t0 + crackDur);

    crackSrc.connect(crackBP);
    crackBP.connect(crackShaper);
    crackShaper.connect(crackGain);
    crackGain.connect(bus.input);
    crackSrc.start(t0, this._randomOffset(this._buffers.white));
    crackSrc.stop(t0 + crackDur + 0.04);
    bus.track(crackSrc);

    // Secondary ground-bounce micro-crack 7–15 ms after primary shock
    const bounceDelay = randRange(0.008, 0.017) * ts;
    const crack2 = this._createNoiseSource(this._buffers.white, true);
    const crack2BP = ctx.createBiquadFilter();
    crack2BP.type = 'bandpass';
    crack2BP.frequency.value = randRange(1200, 2400);
    crack2BP.Q.value = 1.1;
    const crack2Gain = ctx.createGain();
    crack2Gain.gain.setValueAtTime(EPS, t0 + bounceDelay);
    crack2Gain.gain.linearRampToValueAtTime(0.42 * intensity, t0 + bounceDelay + 0.003);
    crack2Gain.gain.exponentialRampToValueAtTime(EPS, t0 + bounceDelay + crackDur * 0.85);
    crack2.connect(crack2BP);
    crack2BP.connect(crack2Gain);
    crack2Gain.connect(bus.input);
    crack2.start(t0 + bounceDelay, this._randomOffset(this._buffers.white));
    crack2.stop(t0 + bounceDelay + crackDur + 0.04);
    bus.track(crack2);

    // --- Layer 2: Sub-bass boom (40–60 Hz sine + triangle downward sweep + saturation) ---
    const subDur = clamp(td * 1.9 + 0.35 * ts, 0.45, 3.6 * ts);
    const startHz = clamp(60 - cbrt * 1.6, 40, 60);
    const endHz = clamp(28 - cbrt * 0.65, 19, 30);

    const subOsc = ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(startHz * 1.18, t0);
    subOsc.frequency.exponentialRampToValueAtTime(startHz, t0 + 0.035);
    subOsc.frequency.exponentialRampToValueAtTime(endHz, t0 + subDur);

    const triOsc = ctx.createOscillator();
    triOsc.type = 'triangle';
    triOsc.frequency.setValueAtTime(startHz * 1.52, t0);
    triOsc.frequency.exponentialRampToValueAtTime(endHz * 1.32, t0 + subDur * 0.88);

    const triMix = ctx.createGain();
    triMix.gain.value = 0.34;

    const subShaper = this._createShaper(this._curves.subDrive);
    const subLPF = ctx.createBiquadFilter();
    subLPF.type = 'lowpass';
    subLPF.frequency.value = 210;
    subLPF.Q.value = 0.7;

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(EPS, t0);
    subGain.gain.linearRampToValueAtTime(0.95 * intensity, t0 + 0.012);
    subGain.gain.setValueAtTime(0.86 * intensity, t0 + Math.min(0.08, subDur * 0.14));
    subGain.gain.exponentialRampToValueAtTime(EPS, t0 + subDur);

    subOsc.connect(subShaper);
    triOsc.connect(triMix);
    triMix.connect(subShaper);
    subShaper.connect(subLPF);
    subLPF.connect(subGain);
    subGain.connect(bus.input);

    subOsc.start(t0);
    triOsc.start(t0);
    subOsc.stop(t0 + subDur + 0.05);
    triOsc.stop(t0 + subDur + 0.05);
    bus.track(subOsc);
    bus.track(triOsc);

    // --- Layer 3: Low-mid rolling blast body (brown + pink noise) ---
    const brownSrc = this._createNoiseSource(this._buffers.brown, true);
    const brownLPF = ctx.createBiquadFilter();
    brownLPF.type = 'lowpass';
    brownLPF.frequency.setValueAtTime(clamp(920 - cbrt * 28, 360, 920), t0);
    brownLPF.frequency.exponentialRampToValueAtTime(105, t0 + bodyDur);
    brownLPF.Q.value = 0.8;

    const brownGain = ctx.createGain();
    brownGain.gain.setValueAtTime(EPS, t0);
    brownGain.gain.linearRampToValueAtTime(0.82 * intensity, t0 + 0.018);
    brownGain.gain.exponentialRampToValueAtTime(0.32 * intensity, t0 + bodyDur * 0.36);
    brownGain.gain.exponentialRampToValueAtTime(EPS, t0 + bodyDur);

    const bodySat = this._createShaper(this._curves.softSat);
    brownSrc.connect(brownLPF);
    brownLPF.connect(bodySat);
    bodySat.connect(brownGain);
    brownGain.connect(bus.input);
    brownSrc.start(t0, this._randomOffset(this._buffers.brown));
    brownSrc.stop(t0 + bodyDur + 0.05);
    bus.track(brownSrc);

    const pinkDur = bodyDur * 0.78;
    const pinkSrc = this._createNoiseSource(this._buffers.pink, true);
    const pinkLPF = ctx.createBiquadFilter();
    pinkLPF.type = 'lowpass';
    pinkLPF.frequency.setValueAtTime(clamp(1650 - cbrt * 50, 580, 1650), t0);
    pinkLPF.frequency.exponentialRampToValueAtTime(190, t0 + pinkDur);
    pinkLPF.Q.value = 0.55;

    const pinkGain = ctx.createGain();
    pinkGain.gain.setValueAtTime(EPS, t0);
    pinkGain.gain.linearRampToValueAtTime(0.55 * intensity, t0 + 0.01);
    pinkGain.gain.exponentialRampToValueAtTime(0.18 * intensity, t0 + pinkDur * 0.28);
    pinkGain.gain.exponentialRampToValueAtTime(EPS, t0 + pinkDur);

    pinkSrc.connect(pinkLPF);
    pinkLPF.connect(pinkGain);
    pinkGain.connect(bus.input);
    pinkSrc.start(t0, this._randomOffset(this._buffers.pink));
    pinkSrc.stop(t0 + pinkDur + 0.05);
    bus.track(pinkSrc);

    // --- Layer 4: Suction phase (negative-phase inflow wind rush) ---
    const sucStart = t0 + td * 0.68;
    const sucDur = clamp(0.45 + 0.22 * cbrt, 0.5, 2.8) * ts;
    const sucPeak = sucStart + sucDur * 0.42;

    const sucSrc = this._createNoiseSource(this._buffers.pink, true);
    const sucBP = ctx.createBiquadFilter();
    sucBP.type = 'bandpass';
    sucBP.Q.value = 1.65;
    sucBP.frequency.setValueAtTime(220, sucStart);
    sucBP.frequency.exponentialRampToValueAtTime(clamp(820 - cbrt * 20, 420, 880), sucPeak);
    sucBP.frequency.exponentialRampToValueAtTime(190, sucStart + sucDur);

    const sucGain = ctx.createGain();
    sucGain.gain.setValueAtTime(EPS, sucStart);
    sucGain.gain.linearRampToValueAtTime(0.32 * intensity, sucPeak);
    sucGain.gain.exponentialRampToValueAtTime(EPS, sucStart + sucDur);

    sucSrc.connect(sucBP);
    sucBP.connect(sucGain);
    sucGain.connect(bus.input);
    sucSrc.start(sucStart, this._randomOffset(this._buffers.pink));
    sucSrc.stop(sucStart + sucDur + 0.05);
    bus.track(sucSrc);
  }

  /**
   * Colossal nuclear detonation:
   *  - Double-crack Mach shock front
   *  - Seismic sub-bass drop (28–55 Hz distorted)
   *  - Prolonged 5–8s rolling multi-reflection thunder tail
   *  - Heavy suction-phase wind rush & extra reverb send
   */
  playNuclearDetonation(yieldKt, dist) {
    if (!this._canPlay()) return;

    const ctx = this.ctx;
    const kt = Math.max(0.1, safeNum(yieldKt, 15));
    const d = Math.max(0, safeNum(dist, 400));
    const S = Math.cbrt(kt);
    const ts = this._timeStretch();
    const t0 = ctx.currentTime + this._arrivalDelay(d);

    const tailDur = clamp(5.0 + Math.log10(1 + kt) * 1.18, 5.2, 8.2) * ts;
    const subDur = clamp(3.0 + Math.log10(1 + kt) * 0.72, 3.0, 5.0) * ts;

    const bus = this._createSpatialBus(d, {
      refDist: 320 + S * 220,
      floor: 0.24,
      gain: clamp(1.05 + Math.log10(1 + kt) * 0.14, 1.0, 1.45),
      pan: randRange(-0.14, 0.14),
      reverbBoost: 1.55,
    });

    // --- Double-crack shock front ---
    const secondCrackOffset = clamp(0.12 + S * 0.032, 0.12, 0.32) * ts;
    const cracks = [
      { dt: 0, gain: 1.0, freq: 2600, dur: 0.18 * ts },
      { dt: secondCrackOffset, gain: 0.86, freq: 1450, dur: 0.28 * ts },
    ];
    for (let i = 0; i < cracks.length; i++) {
      const c = cracks[i];
      const ct = t0 + c.dt;
      const src = this._createNoiseSource(this._buffers.white, true);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(c.freq, ct);
      bp.frequency.exponentialRampToValueAtTime(280, ct + c.dur);
      bp.Q.value = 0.68;
      const shaper = this._createShaper(this._curves.crack);
      const g = ctx.createGain();
      g.gain.setValueAtTime(EPS, ct);
      g.gain.linearRampToValueAtTime(c.gain, ct + 0.004);
      g.gain.exponentialRampToValueAtTime(0.28 * c.gain, ct + c.dur * 0.32);
      g.gain.exponentialRampToValueAtTime(EPS, ct + c.dur);
      src.connect(bp);
      bp.connect(shaper);
      shaper.connect(g);
      g.connect(bus.input);
      src.start(ct, this._randomOffset(this._buffers.white));
      src.stop(ct + c.dur + 0.05);
      bus.track(src);
    }

    // --- Seismic sub-bass drop (55 Hz -> 28 Hz -> 19 Hz distorted) ---
    const subA = ctx.createOscillator();
    subA.type = 'sine';
    subA.frequency.setValueAtTime(55, t0);
    subA.frequency.exponentialRampToValueAtTime(28, t0 + subDur * 0.55);
    subA.frequency.exponentialRampToValueAtTime(19, t0 + subDur);

    const subB = ctx.createOscillator();
    subB.type = 'triangle';
    subB.frequency.setValueAtTime(72, t0);
    subB.frequency.exponentialRampToValueAtTime(31, t0 + subDur * 0.6);
    subB.frequency.exponentialRampToValueAtTime(21, t0 + subDur);

    const subBMix = ctx.createGain();
    subBMix.gain.value = 0.42;

    const subShaper = this._createShaper(this._curves.subDrive);
    const subLPF = ctx.createBiquadFilter();
    subLPF.type = 'lowpass';
    subLPF.frequency.value = 145;
    subLPF.Q.value = 0.75;

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(EPS, t0);
    subGain.gain.linearRampToValueAtTime(1.1, t0 + 0.025);
    subGain.gain.setValueAtTime(0.95, t0 + 0.45 * ts);
    subGain.gain.exponentialRampToValueAtTime(0.32, t0 + subDur * 0.58);
    subGain.gain.exponentialRampToValueAtTime(EPS, t0 + subDur);

    subA.connect(subShaper);
    subB.connect(subBMix);
    subBMix.connect(subShaper);
    subShaper.connect(subLPF);
    subLPF.connect(subGain);
    subGain.connect(bus.input);

    subA.start(t0);
    subB.start(t0);
    subA.stop(t0 + subDur + 0.06);
    subB.stop(t0 + subDur + 0.06);
    bus.track(subA);
    bus.track(subB);

    // --- Prolonged 5–8s rolling multi-reflection thunder tail ---
    const thunderSrc = this._createNoiseSource(this._buffers.brown, true);
    const thunderLPF = ctx.createBiquadFilter();
    thunderLPF.type = 'lowpass';
    thunderLPF.frequency.setValueAtTime(580, t0);
    thunderLPF.frequency.exponentialRampToValueAtTime(240, t0 + tailDur * 0.38);
    thunderLPF.frequency.exponentialRampToValueAtTime(75, t0 + tailDur);
    thunderLPF.Q.value = 0.9;

    const thunderGain = ctx.createGain();
    thunderGain.gain.setValueAtTime(EPS, t0);
    thunderGain.gain.linearRampToValueAtTime(0.95, t0 + 0.06);
    // Multi-reflection skyline/horizon thunder swells
    const swellTimes = [0.65, 1.35, 2.25, 3.35, 4.55];
    for (let i = 0; i < swellTimes.length; i++) {
      const st = t0 + swellTimes[i] * (tailDur / 6.2);
      if (st < t0 + tailDur - 0.5) {
        const amp = Math.max(0.08, 0.72 * Math.pow(0.74, i));
        thunderGain.gain.linearRampToValueAtTime(amp * 0.62, st - 0.14);
        thunderGain.gain.linearRampToValueAtTime(amp, st);
      }
    }
    thunderGain.gain.exponentialRampToValueAtTime(EPS, t0 + tailDur);

    const thunderSat = this._createShaper(this._curves.softSat);
    thunderSrc.connect(thunderLPF);
    thunderLPF.connect(thunderSat);
    thunderSat.connect(thunderGain);
    thunderGain.connect(bus.input);
    thunderSrc.start(t0, this._randomOffset(this._buffers.brown));
    thunderSrc.stop(t0 + tailDur + 0.08);
    bus.track(thunderSrc);

    // Secondary distant crackling pink thunder texture
    const textureDur = tailDur * 0.85;
    const pinkSrc = this._createNoiseSource(this._buffers.pink, true);
    const pinkBP = ctx.createBiquadFilter();
    pinkBP.type = 'lowpass';
    pinkBP.frequency.setValueAtTime(920, t0);
    pinkBP.frequency.exponentialRampToValueAtTime(140, t0 + textureDur);
    const pinkGain = ctx.createGain();
    pinkGain.gain.setValueAtTime(EPS, t0);
    pinkGain.gain.linearRampToValueAtTime(0.58, t0 + 0.04);
    pinkGain.gain.exponentialRampToValueAtTime(0.18, t0 + textureDur * 0.35);
    pinkGain.gain.exponentialRampToValueAtTime(EPS, t0 + textureDur);
    pinkSrc.connect(pinkBP);
    pinkBP.connect(pinkGain);
    pinkGain.connect(bus.input);
    pinkSrc.start(t0, this._randomOffset(this._buffers.pink));
    pinkSrc.stop(t0 + textureDur + 0.05);
    bus.track(pinkSrc);

    // --- Heavy suction-phase wind rush ---
    const sucStart = t0 + clamp(0.85 + S * 0.12, 0.85, 1.8) * ts;
    const sucDur = clamp(2.8 + S * 0.35, 2.8, 5.2) * ts;
    const sucPeak = sucStart + sucDur * 0.38;

    const sucSrc = this._createNoiseSource(this._buffers.pink, true);
    const sucBP = ctx.createBiquadFilter();
    sucBP.type = 'bandpass';
    sucBP.Q.value = 1.3;
    sucBP.frequency.setValueAtTime(160, sucStart);
    sucBP.frequency.exponentialRampToValueAtTime(540, sucPeak);
    sucBP.frequency.exponentialRampToValueAtTime(140, sucStart + sucDur);

    const sucGain = ctx.createGain();
    sucGain.gain.setValueAtTime(EPS, sucStart);
    sucGain.gain.linearRampToValueAtTime(0.54, sucPeak);
    sucGain.gain.exponentialRampToValueAtTime(EPS, sucStart + sucDur);

    sucSrc.connect(sucBP);
    sucBP.connect(sucGain);
    sucGain.connect(bus.input);
    sucSrc.start(sucStart, this._randomOffset(this._buffers.pink));
    sucSrc.stop(sucStart + sucDur + 0.05);
    bus.track(sucSrc);
  }

  /**
   * Concrete/masonry building collapse: staggered brown-noise slab thuds & low rumble.
   */
  playCollapse(dist, mag = 1) {
    if (!this._canPlay()) return;

    const ctx = this.ctx;
    const d = Math.max(0, safeNum(dist, 60));
    const m = clamp(safeNum(mag, 1), 0.3, 3.0);
    const ts = this._timeStretch();
    const t0 = ctx.currentTime + this._arrivalDelay(d);

    const bus = this._createSpatialBus(d, {
      refDist: 52 + m * 16,
      floor: 0.04,
      gain: clamp(0.62 + m * 0.2, 0.5, 1.15),
      reverbBoost: 1.18,
    });

    const totalDur = clamp(1.4 + m * 0.85, 1.5, 3.8) * ts;

    // Continuous concrete rumble bed
    const rumbleSrc = this._createNoiseSource(this._buffers.brown, true);
    const rumbleLPF = ctx.createBiquadFilter();
    rumbleLPF.type = 'lowpass';
    rumbleLPF.frequency.setValueAtTime(340, t0);
    rumbleLPF.frequency.exponentialRampToValueAtTime(92, t0 + totalDur);
    const rumbleGain = ctx.createGain();
    rumbleGain.gain.setValueAtTime(EPS, t0);
    rumbleGain.gain.linearRampToValueAtTime(0.65, t0 + 0.14 * ts);
    rumbleGain.gain.exponentialRampToValueAtTime(0.28, t0 + totalDur * 0.55);
    rumbleGain.gain.exponentialRampToValueAtTime(EPS, t0 + totalDur);
    rumbleSrc.connect(rumbleLPF);
    rumbleLPF.connect(rumbleGain);
    rumbleGain.connect(bus.input);
    rumbleSrc.start(t0, this._randomOffset(this._buffers.brown));
    rumbleSrc.stop(t0 + totalDur + 0.06);
    bus.track(rumbleSrc);

    // Granular staggered slab impacts
    const count = Math.min(12, Math.max(5, Math.round(6 + m * 3)));
    for (let i = 0; i < count; i++) {
      const hitT = t0 + randRange(0, totalDur * 0.72);
      const hitDur = randRange(0.14, 0.34) * ts;
      const amp = randRange(0.32, 0.78) * (1 - (i / (count + 2)) * 0.45);

      const src = this._createNoiseSource(this._buffers.brown, true);
      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(randRange(180, 440), hitT);
      lpf.frequency.exponentialRampToValueAtTime(75, hitT + hitDur);
      lpf.Q.value = 1.05;

      const g = ctx.createGain();
      g.gain.setValueAtTime(EPS, hitT);
      g.gain.linearRampToValueAtTime(amp, hitT + 0.008);
      g.gain.exponentialRampToValueAtTime(EPS, hitT + hitDur);

      src.connect(lpf);
      lpf.connect(g);
      g.connect(bus.input);
      src.start(hitT, this._randomOffset(this._buffers.brown));
      src.stop(hitT + hitDur + 0.03);
      bus.track(src);

      // Subtle low structural thump on heavier slab hits
      if (i % 2 === 0) {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        const f = randRange(52, 88);
        osc.frequency.setValueAtTime(f, hitT);
        osc.frequency.exponentialRampToValueAtTime(f * 0.46, hitT + 0.14 * ts);
        const og = ctx.createGain();
        og.gain.setValueAtTime(EPS, hitT);
        og.gain.linearRampToValueAtTime(amp * 0.45, hitT + 0.006);
        og.gain.exponentialRampToValueAtTime(EPS, hitT + 0.15 * ts);
        osc.connect(og);
        og.connect(bus.input);
        osc.start(hitT);
        osc.stop(hitT + 0.17 * ts);
        bus.track(osc);
      }
    }
  }

  /**
   * Glass shatter: 12–22 staggered short bandpassed grains + 2.8–7.8 kHz crystal pings.
   */
  playGlassShatter(dist) {
    if (!this._canPlay(true)) return;

    const ctx = this.ctx;
    const d = Math.max(0, safeNum(dist, 40));
    const ts = this._timeStretch();
    const t0 = ctx.currentTime + this._arrivalDelay(d);

    const bus = this._createSpatialBus(d, {
      refDist: 30,
      floor: 0.02,
      gain: 0.56,
      reverbBoost: 0.9,
    });

    // Respect global voice headroom while staying in 12–22 range when free
    const room = Math.max(4, MAX_VOICES - this._activeVoices);
    const grainCount = Math.min(room, Math.floor(randRange(12, 23)));
    const spread = 0.52 * ts;

    for (let i = 0; i < grainCount; i++) {
      // Front-loaded cluster followed by scattered falling shards
      const frac = i < grainCount * 0.45 ? randRange(0, 0.16) : randRange(0.08, 1.0);
      const gt = t0 + frac * spread;
      const gDur = randRange(0.018, 0.055) * ts;

      const panNode = typeof ctx.createStereoPanner === 'function' ? ctx.createStereoPanner() : null;
      if (panNode) {
        panNode.pan.value = randRange(-0.85, 0.85);
        panNode.connect(bus.input);
      }
      const dest = panNode || bus.input;

      if (i % 3 === 0) {
        // High-frequency crystal / glass resonant ping (2.8–7.8 kHz)
        const osc = ctx.createOscillator();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        const f = randRange(2800, 7800);
        osc.frequency.setValueAtTime(f, gt);
        osc.frequency.exponentialRampToValueAtTime(f * randRange(0.92, 1.04), gt + gDur * 2.2);

        const g = ctx.createGain();
        g.gain.setValueAtTime(EPS, gt);
        g.gain.linearRampToValueAtTime(randRange(0.08, 0.2), gt + 0.002);
        g.gain.exponentialRampToValueAtTime(EPS, gt + gDur * 2.4);

        osc.connect(g);
        g.connect(dest);
        osc.start(gt);
        osc.stop(gt + gDur * 2.6 + 0.02);
        bus.track(osc, panNode);
      } else {
        // Short bandpassed noise shard burst
        const src = this._createNoiseSource(this._buffers.white, true);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = randRange(2600, 7600);
        bp.Q.value = randRange(2.4, 5.5);

        const g = ctx.createGain();
        g.gain.setValueAtTime(EPS, gt);
        g.gain.linearRampToValueAtTime(randRange(0.18, 0.42), gt + 0.002);
        g.gain.exponentialRampToValueAtTime(EPS, gt + gDur);

        src.connect(bp);
        bp.connect(g);
        g.connect(dest);
        src.start(gt, this._randomOffset(this._buffers.white));
        src.stop(gt + gDur + 0.02);
        bus.track(src, panNode);
      }
    }
  }

  /**
   * Tank main gun: punchy muzzle crack + deep barrel thump + distant echo.
   */
  playTankCannon(dist) {
    if (!this._canPlay()) return;

    const ctx = this.ctx;
    const d = Math.max(0, safeNum(dist, 40));
    const ts = this._timeStretch();
    const t0 = ctx.currentTime + this._arrivalDelay(d);

    const bus = this._createSpatialBus(d, {
      refDist: 55,
      floor: 0.05,
      gain: 0.96,
      reverbBoost: 1.25,
    });

    // Muzzle crack
    const crackDur = 0.075 * ts;
    const crack = this._createNoiseSource(this._buffers.white, true);
    const crackBP = ctx.createBiquadFilter();
    crackBP.type = 'bandpass';
    crackBP.frequency.setValueAtTime(2400, t0);
    crackBP.frequency.exponentialRampToValueAtTime(620, t0 + crackDur);
    crackBP.Q.value = 0.75;
    const crackSat = this._createShaper(this._curves.crack);
    const crackGain = ctx.createGain();
    crackGain.gain.setValueAtTime(EPS, t0);
    crackGain.gain.linearRampToValueAtTime(0.95, t0 + 0.002);
    crackGain.gain.exponentialRampToValueAtTime(EPS, t0 + crackDur);
    crack.connect(crackBP);
    crackBP.connect(crackSat);
    crackSat.connect(crackGain);
    crackGain.connect(bus.input);
    crack.start(t0, this._randomOffset(this._buffers.white));
    crack.stop(t0 + crackDur + 0.03);
    bus.track(crack);

    // Deep barrel thump
    const thumpDur = 0.36 * ts;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(142, t0);
    osc.frequency.exponentialRampToValueAtTime(36, t0 + thumpDur);
    const thumpSat = this._createShaper(this._curves.subDrive);
    const thumpGain = ctx.createGain();
    thumpGain.gain.setValueAtTime(EPS, t0);
    thumpGain.gain.linearRampToValueAtTime(0.9, t0 + 0.005);
    thumpGain.gain.exponentialRampToValueAtTime(EPS, t0 + thumpDur);
    osc.connect(thumpSat);
    thumpSat.connect(thumpGain);
    thumpGain.connect(bus.input);
    osc.start(t0);
    osc.stop(t0 + thumpDur + 0.03);
    bus.track(osc);

    // Breech/muzzle blast roar
    const bodyDur = 0.58 * ts;
    const body = this._createNoiseSource(this._buffers.brown, true);
    const bodyLPF = ctx.createBiquadFilter();
    bodyLPF.type = 'lowpass';
    bodyLPF.frequency.setValueAtTime(880, t0);
    bodyLPF.frequency.exponentialRampToValueAtTime(135, t0 + bodyDur);
    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(EPS, t0);
    bodyGain.gain.linearRampToValueAtTime(0.75, t0 + 0.01);
    bodyGain.gain.exponentialRampToValueAtTime(EPS, t0 + bodyDur);
    body.connect(bodyLPF);
    bodyLPF.connect(bodyGain);
    bodyGain.connect(bus.input);
    body.start(t0, this._randomOffset(this._buffers.brown));
    body.stop(t0 + bodyDur + 0.03);
    bus.track(body);

    // Distant slapback echo
    const echoT = t0 + 0.29 * ts;
    const echoDur = 0.65 * ts;
    const echo = this._createNoiseSource(this._buffers.brown, true);
    const echoLPF = ctx.createBiquadFilter();
    echoLPF.type = 'lowpass';
    echoLPF.frequency.setValueAtTime(420, echoT);
    echoLPF.frequency.exponentialRampToValueAtTime(120, echoT + echoDur);
    const echoGain = ctx.createGain();
    echoGain.gain.setValueAtTime(EPS, echoT);
    echoGain.gain.linearRampToValueAtTime(0.32, echoT + 0.04);
    echoGain.gain.exponentialRampToValueAtTime(EPS, echoT + echoDur);
    echo.connect(echoLPF);
    echoLPF.connect(echoGain);
    echoGain.connect(bus.input);
    echo.start(echoT, this._randomOffset(this._buffers.brown));
    echo.stop(echoT + echoDur + 0.04);
    bus.track(echo);
  }

  /**
   * Armor ricochet: metallic high-Q ping + Doppler whine (2200 -> 650 Hz).
   */
  playArmorRicochet(dist) {
    if (!this._canPlay()) return;

    const ctx = this.ctx;
    const d = Math.max(0, safeNum(dist, 30));
    const ts = this._timeStretch();
    const t0 = ctx.currentTime + this._arrivalDelay(d);

    const bus = this._createSpatialBus(d, {
      refDist: 38,
      floor: 0.03,
      gain: 0.72,
      reverbBoost: 0.85,
    });

    // Metallic high-Q impact ping
    const ping = this._createNoiseSource(this._buffers.white, true);
    const pingBP = ctx.createBiquadFilter();
    pingBP.type = 'bandpass';
    pingBP.frequency.value = randRange(3100, 4400);
    pingBP.Q.value = 14;
    const pingGain = ctx.createGain();
    pingGain.gain.setValueAtTime(EPS, t0);
    pingGain.gain.linearRampToValueAtTime(0.85, t0 + 0.002);
    pingGain.gain.exponentialRampToValueAtTime(EPS, t0 + 0.09 * ts);
    ping.connect(pingBP);
    pingBP.connect(pingGain);
    pingGain.connect(bus.input);
    ping.start(t0, this._randomOffset(this._buffers.white));
    ping.stop(t0 + 0.11 * ts);
    bus.track(ping);

    // Doppler whine (2200 -> brief glance peak -> 650 Hz)
    const whineDur = randRange(0.36, 0.52) * ts;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    const startF = 2200 * randRange(0.95, 1.08);
    osc.frequency.setValueAtTime(startF, t0);
    osc.frequency.exponentialRampToValueAtTime(startF * 1.14, t0 + 0.025 * ts);
    osc.frequency.exponentialRampToValueAtTime(650 * randRange(0.94, 1.05), t0 + whineDur);

    const whineBP = ctx.createBiquadFilter();
    whineBP.type = 'bandpass';
    whineBP.frequency.setValueAtTime(startF, t0);
    whineBP.frequency.exponentialRampToValueAtTime(680, t0 + whineDur);
    whineBP.Q.value = 3.2;

    const whineGain = ctx.createGain();
    whineGain.gain.setValueAtTime(EPS, t0);
    whineGain.gain.linearRampToValueAtTime(0.55, t0 + 0.006);
    whineGain.gain.exponentialRampToValueAtTime(0.28, t0 + whineDur * 0.35);
    whineGain.gain.exponentialRampToValueAtTime(EPS, t0 + whineDur);

    osc.connect(whineBP);
    whineBP.connect(whineGain);
    whineGain.connect(bus.input);
    osc.start(t0);
    osc.stop(t0 + whineDur + 0.03);
    bus.track(osc);
  }

  /**
   * Armor penetration: heavy steel crunch + low metallic clang + sizzling spall hiss.
   */
  playArmorPenetration(dist) {
    if (!this._canPlay()) return;

    const ctx = this.ctx;
    const d = Math.max(0, safeNum(dist, 30));
    const ts = this._timeStretch();
    const t0 = ctx.currentTime + this._arrivalDelay(d);

    const bus = this._createSpatialBus(d, {
      refDist: 42,
      floor: 0.04,
      gain: 0.88,
      reverbBoost: 0.95,
    });

    // Heavy steel crunch
    const crunchDur = 0.22 * ts;
    const crunch = this._createNoiseSource(this._buffers.pink, true);
    const crunchBP = ctx.createBiquadFilter();
    crunchBP.type = 'bandpass';
    crunchBP.frequency.setValueAtTime(1150, t0);
    crunchBP.frequency.exponentialRampToValueAtTime(280, t0 + crunchDur);
    crunchBP.Q.value = 1.1;
    const shaper = this._createShaper(this._curves.crack);
    const crunchGain = ctx.createGain();
    crunchGain.gain.setValueAtTime(EPS, t0);
    crunchGain.gain.linearRampToValueAtTime(0.95, t0 + 0.003);
    crunchGain.gain.exponentialRampToValueAtTime(EPS, t0 + crunchDur);
    crunch.connect(crunchBP);
    crunchBP.connect(shaper);
    shaper.connect(crunchGain);
    crunchGain.connect(bus.input);
    crunch.start(t0, this._randomOffset(this._buffers.pink));
    crunch.stop(t0 + crunchDur + 0.03);
    bus.track(crunch);

    // Low metallic hull clang (inharmonic modal partials)
    const partials = [
      { freq: 148, gain: 0.52, dur: 0.36 },
      { freq: 312, gain: 0.34, dur: 0.28 },
      { freq: 584, gain: 0.22, dur: 0.19 },
    ];
    for (let i = 0; i < partials.length; i++) {
      const p = partials[i];
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(p.freq * randRange(0.96, 1.04), t0);
      osc.frequency.exponentialRampToValueAtTime(p.freq * 0.88, t0 + p.dur * ts);
      const og = ctx.createGain();
      og.gain.setValueAtTime(EPS, t0);
      og.gain.linearRampToValueAtTime(p.gain, t0 + 0.004);
      og.gain.exponentialRampToValueAtTime(EPS, t0 + p.dur * ts);
      osc.connect(og);
      og.connect(bus.input);
      osc.start(t0);
      osc.stop(t0 + p.dur * ts + 0.03);
      bus.track(osc);
    }

    // Brief sizzling spall hiss
    const hissDur = 0.48 * ts;
    const hiss = this._createNoiseSource(this._buffers.white, true);
    const hissBP = ctx.createBiquadFilter();
    hissBP.type = 'bandpass';
    hissBP.frequency.setValueAtTime(4200, t0);
    hissBP.frequency.exponentialRampToValueAtTime(1900, t0 + hissDur);
    hissBP.Q.value = 1.4;
    const hissGain = ctx.createGain();
    hissGain.gain.setValueAtTime(EPS, t0);
    hissGain.gain.linearRampToValueAtTime(0.32, t0 + 0.012);
    hissGain.gain.exponentialRampToValueAtTime(EPS, t0 + hissDur);
    hiss.connect(hissBP);
    hissBP.connect(hissGain);
    hissGain.connect(bus.input);
    hiss.start(t0, this._randomOffset(this._buffers.white));
    hiss.stop(t0 + hissDur + 0.03);
    bus.track(hiss);
  }

  /**
   * Ammunition cookoff: sharp propellant pop + pressurized hiss tail.
   */
  playCookoffPop(dist) {
    if (!this._canPlay()) return;

    const ctx = this.ctx;
    const d = Math.max(0, safeNum(dist, 35));
    const ts = this._timeStretch();
    const t0 = ctx.currentTime + this._arrivalDelay(d);

    const bus = this._createSpatialBus(d, {
      refDist: 36,
      floor: 0.03,
      gain: 0.72,
      reverbBoost: 0.9,
    });

    // Sharp pop
    const pop = ctx.createOscillator();
    pop.type = 'sine';
    pop.frequency.setValueAtTime(randRange(160, 210), t0);
    pop.frequency.exponentialRampToValueAtTime(52, t0 + 0.11 * ts);
    const popGain = ctx.createGain();
    popGain.gain.setValueAtTime(EPS, t0);
    popGain.gain.linearRampToValueAtTime(0.85, t0 + 0.003);
    popGain.gain.exponentialRampToValueAtTime(EPS, t0 + 0.12 * ts);
    pop.connect(popGain);
    popGain.connect(bus.input);
    pop.start(t0);
    pop.stop(t0 + 0.14 * ts);
    bus.track(pop);

    // Pressurized hiss tail
    const hissDur = randRange(0.32, 0.58) * ts;
    const hiss = this._createNoiseSource(this._buffers.pink, true);
    const hissBP = ctx.createBiquadFilter();
    hissBP.type = 'bandpass';
    hissBP.frequency.setValueAtTime(randRange(2800, 3800), t0);
    hissBP.frequency.exponentialRampToValueAtTime(1150, t0 + hissDur);
    hissBP.Q.value = 1.8;
    const hissGain = ctx.createGain();
    hissGain.gain.setValueAtTime(EPS, t0);
    hissGain.gain.linearRampToValueAtTime(0.55, t0 + 0.015);
    hissGain.gain.exponentialRampToValueAtTime(0.24, t0 + hissDur * 0.45);
    hissGain.gain.exponentialRampToValueAtTime(EPS, t0 + hissDur);
    hiss.connect(hissBP);
    hissBP.connect(hissGain);
    hissGain.connect(bus.input);
    hiss.start(t0, this._randomOffset(this._buffers.pink));
    hiss.stop(t0 + hissDur + 0.03);
    bus.track(hiss);
  }

  /**
   * Swept bandpass rocket ignition & Doppler pass-by whoosh.
   */
  playRocketWhoosh(dist) {
    if (!this._canPlay()) return;

    const ctx = this.ctx;
    const d = Math.max(0, safeNum(dist, 45));
    const ts = this._timeStretch();
    const t0 = ctx.currentTime + this._arrivalDelay(d);
    const dur = randRange(0.78, 1.18) * ts;
    const peakT = t0 + dur * 0.42;

    const bus = this._createSpatialBus(d, {
      refDist: 52,
      floor: 0.04,
      gain: 0.8,
      reverbBoost: 0.95,
    });

    // Ignition thump
    const ign = this._createNoiseSource(this._buffers.brown, true);
    const ignLPF = ctx.createBiquadFilter();
    ignLPF.type = 'lowpass';
    ignLPF.frequency.value = 480;
    const ignGain = ctx.createGain();
    ignGain.gain.setValueAtTime(EPS, t0);
    ignGain.gain.linearRampToValueAtTime(0.72, t0 + 0.025);
    ignGain.gain.exponentialRampToValueAtTime(EPS, t0 + 0.24 * ts);
    ign.connect(ignLPF);
    ignLPF.connect(ignGain);
    ignGain.connect(bus.input);
    ign.start(t0, this._randomOffset(this._buffers.brown));
    ign.stop(t0 + 0.26 * ts);
    bus.track(ign);

    // Swept bandpass Doppler roar
    const src = this._createNoiseSource(this._buffers.pink, true);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 1.6;
    bp.frequency.setValueAtTime(360, t0);
    bp.frequency.exponentialRampToValueAtTime(1480, peakT);
    bp.frequency.exponentialRampToValueAtTime(290, t0 + dur);

    const g = ctx.createGain();
    g.gain.setValueAtTime(EPS, t0);
    g.gain.linearRampToValueAtTime(0.82, peakT);
    g.gain.exponentialRampToValueAtTime(EPS, t0 + dur);

    let target = bus.input;
    if (typeof ctx.createStereoPanner === 'function') {
      const pan = ctx.createStereoPanner();
      const dir = Math.random() < 0.5 ? 1 : -1;
      pan.pan.setValueAtTime(-0.65 * dir, t0);
      pan.pan.linearRampToValueAtTime(0.65 * dir, t0 + dur);
      pan.connect(bus.input);
      target = pan;
    }

    src.connect(bp);
    bp.connect(g);
    g.connect(target);
    src.start(t0, this._randomOffset(this._buffers.pink));
    src.stop(t0 + dur + 0.04);
    bus.track(src, target === bus.input ? null : target);
  }

  /**
   * Authentic GAU-8/A Avenger 30mm rotary cannon "BRRRT":
   * ~65 Hz pulse-modulated low-mid noise + crisp snap burst for ~0.55s.
   */
  playGau8Burst(dist) {
    if (!this._canPlay()) return;

    const ctx = this.ctx;
    const d = Math.max(0, safeNum(dist, 60));
    const ts = this._timeStretch();
    const t0 = ctx.currentTime + this._arrivalDelay(d);
    const dur = 0.55 * ts;

    const bus = this._createSpatialBus(d, {
      refDist: 90,
      floor: 0.06,
      gain: 0.96,
      reverbBoost: 1.25,
    });

    // Audio-rate 65 Hz cyclic pulse modulator buffer
    const modSrc = this._createNoiseSource(this._buffers.gauPulse, true);
    const modScale = ctx.createGain();
    modScale.gain.value = 1.0;

    // Carrier: blended distorted pink/white noise + low-mid tearing harmonic
    const noiseSrc = this._createNoiseSource(this._buffers.pink, true);
    const noiseBP = ctx.createBiquadFilter();
    noiseBP.type = 'bandpass';
    noiseBP.frequency.setValueAtTime(520, t0);
    noiseBP.frequency.exponentialRampToValueAtTime(340, t0 + dur);
    noiseBP.Q.value = 0.85;

    const snapSrc = this._createNoiseSource(this._buffers.white, true);
    const snapBP = ctx.createBiquadFilter();
    snapBP.type = 'bandpass';
    snapBP.frequency.value = 2100;
    snapBP.Q.value = 1.1;
    const snapMix = ctx.createGain();
    snapMix.gain.value = 0.42;

    const buzzOsc = ctx.createOscillator();
    buzzOsc.type = 'sawtooth';
    buzzOsc.frequency.setValueAtTime(65, t0);
    buzzOsc.frequency.linearRampToValueAtTime(62.5, t0 + dur);
    const buzzMix = ctx.createGain();
    buzzMix.gain.value = 0.28;

    const gate = ctx.createGain();
    gate.gain.value = 0.0; // Driven strictly by modSrc

    const shaper = this._createShaper(this._curves.crack);
    const bodyLPF = ctx.createBiquadFilter();
    bodyLPF.type = 'lowpass';
    bodyLPF.frequency.value = 3400;
    bodyLPF.Q.value = 0.65;

    const env = ctx.createGain();
    env.gain.setValueAtTime(EPS, t0);
    env.gain.linearRampToValueAtTime(0.95, t0 + 0.018);
    env.gain.setValueAtTime(0.92, t0 + dur - 0.035);
    env.gain.exponentialRampToValueAtTime(EPS, t0 + dur);

    noiseSrc.connect(noiseBP);
    noiseBP.connect(gate);
    snapSrc.connect(snapBP);
    snapBP.connect(snapMix);
    snapMix.connect(gate);
    buzzOsc.connect(buzzMix);
    buzzMix.connect(gate);

    modSrc.connect(modScale);
    modScale.connect(gate.gain);

    gate.connect(shaper);
    shaper.connect(bodyLPF);
    bodyLPF.connect(env);
    env.connect(bus.input);

    modSrc.start(t0);
    noiseSrc.start(t0, this._randomOffset(this._buffers.pink));
    snapSrc.start(t0, this._randomOffset(this._buffers.white));
    buzzOsc.start(t0);

    const stopAt = t0 + dur + 0.04;
    modSrc.stop(stopAt);
    noiseSrc.stop(stopAt);
    snapSrc.stop(stopAt);
    buzzOsc.stop(stopAt);

    bus.track(modSrc);
    bus.track(noiseSrc);
    bus.track(snapSrc);
    bus.track(buzzOsc);
  }

  /**
   * Soft rate-limited fire micro-crackle.
   */
  playFireCrackle(intensity = 0.5) {
    if (!this._canPlay(true)) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const k = clamp(safeNum(intensity, 0.5), 0.05, 1.0);
    const minInterval = 0.075 + (1 - k) * 0.16;
    if (now - this._lastFireCrackleAt < minInterval) return;
    this._lastFireCrackleAt = now;

    const dur = randRange(0.01, 0.026);
    const src = this._createNoiseSource(this._buffers.white, true);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = Math.random() < 0.72 ? randRange(2400, 6200) : randRange(520, 1100);
    bp.Q.value = randRange(1.8, 4.2);

    const g = ctx.createGain();
    g.gain.setValueAtTime(EPS, now);
    g.gain.linearRampToValueAtTime(randRange(0.025, 0.075) * k, now + 0.002);
    g.gain.exponentialRampToValueAtTime(EPS, now + dur);

    let dest = this._worldBus;
    let pan = null;
    if (typeof ctx.createStereoPanner === 'function') {
      pan = ctx.createStereoPanner();
      pan.pan.value = randRange(-0.75, 0.75);
      pan.connect(this._worldBus);
      dest = pan;
    }

    src.connect(bp);
    bp.connect(g);
    g.connect(dest);
    src.start(now, this._randomOffset(this._buffers.white));
    src.stop(now + dur + 0.015);
    this._registerSource(src, pan);
  }

  /**
   * Clean subtle tactical UI click (bypasses world delay and reverb).
   */
  playProbeClick() {
    if (this.disposed || this.muted || !this.ctx || !this._masterGain) return;
    if (this.ctx.state !== 'running') return;

    const ctx = this.ctx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1440, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.026);

    const g = ctx.createGain();
    g.gain.setValueAtTime(EPS, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.002);
    g.gain.exponentialRampToValueAtTime(EPS, now + 0.032);

    osc.connect(g);
    g.connect(this._masterGain);
    osc.start(now);
    osc.stop(now + 0.04);
    this._registerSource(osc);
  }

  update(dt) {
    if (this.disposed || !this.ctx) return;
    const delta = Math.max(0, safeNum(dt, 0));
    this._voiceTimer += delta;
    if (this._voiceTimer >= 2.0) {
      this._voiceTimer = 0;
      if (this._activeSources.size === 0 && this._activeVoices !== 0) {
        this._activeVoices = 0;
      }
    }
  }

  reset() {
    this._lastFireCrackleAt = 0;

    if (!this.ctx) return;

    // Immediately stop all scheduled & active world sources
    const sources = Array.from(this._activeSources);
    this._activeSources.clear();
    this._activeVoices = 0;

    for (let i = 0; i < sources.length; i++) {
      const s = sources[i];
      s.onended = null;
      try {
        s.stop(0);
      } catch {}
      try {
        s.disconnect();
      } catch {}
    }

    // Disconnect old world buses & convolver to flush pending reverb tail cleanly
    try {
      if (this._worldBus) this._worldBus.disconnect();
      if (this._worldReverbSend) this._worldReverbSend.disconnect();
      if (this._reverbSend) this._reverbSend.disconnect();
      if (this._convolver) this._convolver.disconnect();
    } catch {}

    this._rebuildWorldBuses();
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this._removeGestureListeners();
    this.reset();

    if (this.ctx) {
      const ctx = this.ctx;
      this.ctx = null;
      try {
        const p = ctx.close();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch {}
    }

    this._masterGain = null;
    this._dcFilter = null;
    this._compressor = null;
    this._dryBus = null;
    this._reverbSend = null;
    this._convolver = null;
    this._reverbLPF = null;
    this._reverbReturn = null;
    this._worldBus = null;
    this._worldReverbSend = null;
    this._buffers = null;
    this._impulseBuffer = null;
    this._curves = null;
    this.unlocked = false;
  }
}
