/* Blast Zone v4 — Verified Physics (ported intact from v3)
 * Swisdak 1994 / Kingery-Bulmash 1984, Glasstone & Dolan 1977 nuclear fit,
 * Friedlander P(t) waveform, UFC 3-340-02 thresholds, Armor/Bunker penetration.
 */

export const srgbToLinear = (c) => Math.pow(Math.max(0, Math.min(1, c)), 2.2);

export const P0_KPA = 101.325;
export const SPEED_OF_SOUND = 343;
const CBRT_18 = Math.cbrt(1.8);

export const TNT_EQ = {
  tnt: 1,
  comp_b: 1.33,
  c4: 1.37,
  tritonal: 1.07,
  h6: 1.35,
  afx757: 1.35,
  pbxn109: 1.17,
  foab: 6.197,
  wp: 0.25
};

const mkTh = (p, i, d, s, f, src) => ({
  psoKpa: p,
  impulseKpaMs: i,
  density: d,
  solid: s,
  flammable: f,
  source: src
});

export const THRESHOLDS = {
  glass: mkTh(1.28, 25, 2500, false, false, 'FEMA 426'),
  timber: mkTh(10.3, 220, 600, false, true, 'G&D 1977 T5.145'),
  brick: mkTh(11.0, 350, 1900, true, false, 'UFC/Empirical'),
  cmu: mkTh(16.2, 350, 1400, true, false, 'UFC/Empirical'),
  concrete: mkTh(26.6, 1668, 2400, true, false, 'UFC 3-340-02'),
  rc_heavy: mkTh(65.0, 3200, 2450, true, false, 'UFC/Approx'),
  steel: mkTh(140.0, 5000, 7850, true, false, 'Approx'),
  rha: mkTh(450.0, 12000, 7850, true, false, 'Approx'),
  fuel: mkTh(12.0, 180, 850, false, true, 'Approx'),
  ammo: mkTh(18.0, 200, 1100, false, true, 'Approx')
};

export const TREE_THRESHOLDS = {
  scorchCalCm2: 4.0,
  igniteCalCm2: 8.0,
  bendKpa: 14.0,
  stripKpa: 20.0,
  snapKpa: 28.0
};

const mkArm = (front, side, rear, top, opKillKpa, tt, ff) => ({
  front,
  side,
  rear,
  top,
  opKillKpa,
  turretTossOnHullPen: !!tt,
  flammableFuel: !!ff
});

export const ARMOR_CLASSES = {
  mbt_m1a2: mkArm([720, 1200], [200, 320], [70, 90], [55, 70], 220, 0, 0),
  mbt_t72: mkArm([520, 780], [120, 220], [60, 80], [40, 55], 180, 1, 0),
  ifv_bmp: mkArm([38, 55], [20, 28], [16, 20], [12, 16], 75, 0, 1),
  truck_mil: mkArm([6, 6], [4, 4], [4, 4], [3, 3], 28, 0, 1),
  sam_tel: mkArm([12, 15], [8, 10], [6, 8], [5, 6], 35, 0, 1),
  civ_vehicle: mkArm([4, 4], [3, 3], [3, 3], [2, 2], 22, 0, 1),
  plate_100: mkArm([200, 200], [200, 200], [200, 200], [100, 100], 450, 0, 0),
  plate_250: mkArm([500, 500], [500, 500], [500, 500], [250, 250], 450, 0, 0),
  plate_400: mkArm([800, 800], [800, 800], [800, 800], [400, 400], 450, 0, 0),
  pillbox_rc: mkArm([420, 500], [420, 500], [320, 380], [420, 500], 140, 0, 0)
};

const OUTCOME_MATERIALS = ['glass', 'timber', 'brick', 'cmu', 'concrete', 'steel'];
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const poly = (c, l) => {
  let s = 0;
  let p = 1;
  for (let i = 0; i < c.length; i++) {
    s += c[i] * p;
    p *= l;
  }
  return Math.exp(s);
};
const rhPr = (p) => (2 * p * (7 * P0_KPA + 4 * p)) / (7 * P0_KPA + p);

const calcPso = (Z) => {
  const l = Math.log(Z);
  if (Z < 2.9) return poly([7.2106, -2.1069, -0.3229, 0.1117, 0.0685], l);
  if (Z < 23.8) return poly([7.5938, -3.0523, 0.40977, 0.0261, -0.01267], l);
  return poly([6.0536, -1.4066], l);
};

const calcPr = (Z, pso) => {
  if (Z >= 40) return rhPr(pso);
  const l = Math.log(Z);
  const v =
    Z < 2
      ? poly([9.006, -2.6893, -0.6295, 0.1011, 0.29255], l)
      : poly([8.8396, -1.733, -2.64, 2.293, -0.8232, 0.14247, -0.0099], l);
  return Math.min(14 * pso, v);
};

const calcIsScaled = (Z) => {
  const l = Math.log(Z);
  if (Z < 0.96) return poly([5.522, 1.117, 0.6, -0.292, -0.087], l);
  if (Z < 2.38) return poly([5.465, -0.308, -1.464, 1.362, -0.432], l);
  if (Z < 33.7) return poly([5.2749, -0.4677, -0.2499, 0.0588, -0.00554], l);
  return poly([5.9825, -1.062], l);
};

const TA_MID = [-0.7137, 1.5732, 0.5561, -0.4213, 0.1054, -0.00929];
const TD_HI = [-2.4608, 7.1639, -5.6215, 2.2711, -0.44994, 0.03486];
const L40 = Math.log(40);
const TA40 = poly(TA_MID, L40);
const TD40 = poly(TD_HI, L40);

const calcTaScaled = (Z) =>
  Z < 1.32
    ? poly([-0.7604, 1.8058, 0.1257, -0.0437, -0.031, -0.00669], Math.log(Z))
    : Z < 40
      ? poly(TA_MID, Math.log(Z))
      : TA40 + (Z - 40) / 0.343;

const calcTdScaled = (Z) =>
  Z < 1.02
    ? poly([0.5426, 3.2299, -1.5931, -5.9667, -4.0815, -0.9149], Math.log(Z))
    : Z < 2.8
      ? poly([0.544, 2.7082, -9.7354, 14.3425, -9.7791, 2.8535], Math.log(Z))
      : Z < 40
        ? poly(TD_HI, Math.log(Z))
        : TD40 * Math.pow(Z / 40, 0.18);

const calcMachFactor = (range, hob) => {
  if (hob <= 1) return 1;
  const r = Math.sqrt(Math.max(0, range * range - hob * hob)) / Math.max(0.1, hob);
  return clamp(1.3 + 0.55 * (r / (0.65 + r)) * (0.55 + 0.45 * Math.exp(-Math.pow((r - 1.8) / 3, 2))), 1, 2);
};

const gdFreeAirPso = (r) =>
  P0_KPA * (2.6e6 / (r * r * r) + 6.8e3 / Math.pow(r, 1.82) + 84 / Math.pow(r, 1.08));

export function getTntEquivalence(massKg, type) {
  const k = typeof type === 'string' ? type.toLowerCase() : 'tnt';
  return Math.max(0, Number(massKg) || 0) * (has(TNT_EQ, k) ? TNT_EQ[k] : 1);
}

export function evaluate(tntKg, rangeMeters, hobMeters = 0, options = {}) {
  const tnt = Math.max(0.01, Number(tntKg) || 0);
  const hob = Number(hobMeters) || 0;
  const o = options || {};
  const dM = o.durationMult !== undefined ? o.durationMult : 1;
  const sM = o.suctionMult !== undefined ? o.suctionMult : 1;
  const occ = o.occlusionFactor !== undefined ? clamp(o.occlusionFactor, 0, 1) : 1;
  const isAirburst = hob > 1;
  const effectiveW = Math.max(0.01, isAirburst ? tnt / 1.8 : tnt);
  const W13 = Math.cbrt(effectiveW);
  const range = Math.max(0.01, Number(rangeMeters) || 0);
  const Z = Math.max(0.2, range / W13);
  const machFactor = isAirburst ? calcMachFactor(range, hob) : 1;
  const basePso = calcPso(Z);
  const basePr = calcPr(Z, basePso);
  const psoKpa = basePso * machFactor * occ;
  const prKpa =
    machFactor === 1 && occ === 1
      ? basePr
      : Math.min(14 * psoKpa, Math.max(rhPr(psoKpa), basePr * machFactor * occ));
  const isKpaMs = calcIsScaled(Z) * W13 * machFactor * dM * occ;
  const taSec = (calcTaScaled(Z) * W13) / 1000;
  const tdSec = ((calcTdScaled(Z) * W13) / 1000) * dM;
  const pNegKpa = -Math.min(35 * sM, ((psoKpa * 0.28) / (1 + 0.015 * psoKpa)) * sM);
  const tNegSec = tdSec * 2.4;
  return {
    model: 'swisdak_1994',
    tntKg: tnt,
    effectiveW,
    range,
    hob,
    Z,
    psoKpa,
    prKpa,
    isKpaMs,
    taSec,
    tdSec,
    shockVelocityMs: SPEED_OF_SOUND * Math.sqrt(1 + (6 / 7) * (psoKpa / P0_KPA)),
    pNegKpa,
    tNegSec,
    iNegKpaMs: 0.45 * Math.abs(pNegKpa) * tNegSec * 1000,
    machFactor,
    isAirburst,
    audioDelaySec: range / SPEED_OF_SOUND,
    thermalFluenceCalCm2: 0
  };
}

export function evaluateThermal(yieldKt, slantRangeMeters, isAirburst = true) {
  const W = Math.max(0, Number(yieldKt) || 0);
  if (W <= 0) return { fluenceCalCm2: 0, transmittance: 1, scorch: false, ignite: false };
  const slant = Math.max(1, Number(slantRangeMeters) || 1);
  const fTh = isAirburst === false ? 0.25 : 0.35;
  const transmittance = Math.exp(-slant / 6000);
  const fluenceCalCm2 = ((fTh * W * 1e8) / (4 * Math.PI * slant * slant)) * transmittance;
  return {
    fluenceCalCm2,
    transmittance,
    scorch: fluenceCalCm2 >= TREE_THRESHOLDS.scorchCalCm2,
    ignite: fluenceCalCm2 >= TREE_THRESHOLDS.igniteCalCm2
  };
}

export function evaluateNuclear(yieldKt, horizRangeMeters, hobMeters = 0, options = {}) {
  const W = Math.max(0.001, Number(yieldKt) || 0.001);
  const W13 = Math.cbrt(W);
  const hob = Math.max(0, Number(hobMeters) || 0);
  const horiz = Math.max(0, Number(horizRangeMeters) || 0);
  const o = options || {};
  const dM = o.durationMult !== undefined ? o.durationMult : 1;
  const sM = o.suctionMult !== undefined ? o.suctionMult : 1;
  const occ = o.occlusionFactor !== undefined ? clamp(o.occlusionFactor, 0, 1) : 1;
  const slantRange = Math.max(1, Math.hypot(horiz, hob));
  const r1 = Math.max(10, slantRange / W13);
  const isAirburst = hob > 1;
  let machFactor = 1;
  let basePso;
  if (isAirburst) {
    const ratio = horiz / Math.max(1, hob);
    machFactor = Math.min(1.9, 1.15 + 0.72 * (ratio / (0.85 + ratio)));
    basePso = gdFreeAirPso(r1) * machFactor;
  } else {
    basePso = gdFreeAirPso(r1 / CBRT_18);
  }
  const psoKpa = basePso * occ;
  const prKpa = rhPr(psoKpa);
  const taSec = slantRange / (SPEED_OF_SOUND * Math.sqrt(1 + 0.55 * (basePso / P0_KPA)));
  const tdSec = W13 * (0.14 + 0.16 * Math.log(1 + r1 / 80)) * dM;
  const isKpaMs = 0.36 * psoKpa * tdSec * 1000;
  const pNegKpa = -Math.min(35 * sM, ((psoKpa * 0.28) / (1 + 0.015 * psoKpa)) * sM);
  const tNegSec = tdSec * 2.4;
  const th = evaluateThermal(W, slantRange, isAirburst);
  const fireballRadiusM = (isAirburst ? 44.2 : 54.9) * Math.pow(W, 0.4);
  const w044 = Math.pow(W, 0.44);
  const hobF = hob <= 0 ? 1 : Math.max(0, 1 - hob / (1.2 * fireballRadiusM));
  const w030 = Math.pow(W, 0.3);
  const craterRadius = 19 * w030 * hobF;
  const craterDepth = 4.6 * w030 * hobF;
  const tntKg = W * 1e6;
  return {
    model: 'glasstone_dolan_fit',
    isApprox: true,
    yieldKt: W,
    tntKg,
    range: horiz,
    slantRange,
    hob,
    Z: slantRange / Math.cbrt(tntKg),
    psoKpa,
    prKpa,
    isKpaMs,
    taSec,
    tdSec,
    shockVelocityMs: SPEED_OF_SOUND * Math.sqrt(1 + (6 / 7) * (psoKpa / P0_KPA)),
    pNegKpa,
    tNegSec,
    iNegKpaMs: 0.45 * Math.abs(pNegKpa) * tNegSec * 1000,
    machFactor,
    isAirburst,
    audioDelaySec: slantRange / SPEED_OF_SOUND,
    thermalFluenceCalCm2: th.fluenceCalCm2 * occ,
    transmittance: th.transmittance,
    fireballRadiusM,
    t1MaxSec: 0.0025 * w044,
    tMinSec: 0.006 * w044,
    t2MaxSec: 0.0417 * w044,
    craterRadius,
    craterDepth,
    glassed: W >= 0.01 && craterDepth >= 0.8
  };
}

export function solveFriedlanderB(psoKpa, tdSec, isKpaMs) {
  if (psoKpa <= 0 || tdSec <= 0 || isKpaMs <= 0) return 1.5;
  const target = clamp(isKpaMs / 1000 / (psoKpa * tdSec), 0.05, 0.495);
  let lo = 0.01;
  let hi = 20;
  for (let i = 0; i < 24; i++) {
    const m = 0.5 * (lo + hi);
    if ((m - 1 + Math.exp(-m)) / (m * m) > target) lo = m;
    else hi = m;
  }
  return 0.5 * (lo + hi);
}

export const sampleFriedlander = (t, pso, td, b) =>
  t < 0 || td <= 0 || pso <= 0 ? 0 : pso * (1 - t / td) * Math.exp(-b * (t / td));

export function buildWaveform(blastResult, sampleCount = 64) {
  const r = blastResult || {};
  const n = Math.max(8, Math.floor(Number(sampleCount) || 64));
  const taSec = Math.max(0, Number(r.taSec) || 0);
  const psoKpa = Math.max(0, Number(r.psoKpa) || 0);
  const tdSec = Math.max(0, Number(r.tdSec) || 0);
  const isKpaMs = Math.max(0, Number(r.isKpaMs) || 0);
  const tNegSec = Math.max(0, Number(r.tNegSec) || tdSec * 2.4);
  const totalDurSec = tdSec + tNegSec;
  const timesSec = new Float32Array(n);
  const pressuresKpa = new Float32Array(n);
  if (psoKpa <= 0 || totalDurSec <= 0) {
    return {
      taSec,
      psoKpa,
      tdSec,
      isKpaMs,
      peakSuctionKpa: 0,
      tNegSec,
      b: 1.5,
      totalDurSec,
      timesSec,
      pressuresKpa,
      minKpa: 0,
      maxKpa: 0
    };
  }
  const b = solveFriedlanderB(psoKpa, tdSec, isKpaMs);
  const fMin = sampleFriedlander(tdSec * (1 + 1 / Math.max(0.05, b)), psoKpa, tdSec, b);
  const peakSuctionKpa = Math.min(Number(r.pNegKpa) || 0, fMin);
  const useTail = fMin < -1e-6 && Math.abs(fMin) > Math.abs(peakSuctionKpa) * 0.05;
  const tailScale = useTail ? peakSuctionKpa / fMin : 0;
  let minKpa = 0;
  let maxKpa = psoKpa;
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1)) * totalDurSec;
    timesSec[i] = t;
    const p =
      i === 0
        ? psoKpa
        : t <= tdSec
          ? sampleFriedlander(t, psoKpa, tdSec, b)
          : useTail
            ? sampleFriedlander(t, psoKpa, tdSec, b) * tailScale
            : peakSuctionKpa *
              Math.sin(Math.PI * Math.pow(clamp((t - tdSec) / Math.max(1e-6, tNegSec), 0, 1), 0.72));
    pressuresKpa[i] = p;
    if (p < minKpa) minKpa = p;
    if (p > maxKpa) maxKpa = p;
  }
  return {
    taSec,
    psoKpa,
    tdSec,
    isKpaMs,
    peakSuctionKpa,
    tNegSec,
    b,
    totalDurSec,
    timesSec,
    pressuresKpa,
    minKpa,
    maxKpa
  };
}

export function radiusForOverpressure(tntKg, targetPsoKpa, hobMeters = 0, yieldKt = 0) {
  const target = Number(targetPsoKpa) || 0;
  const hob = Math.max(0, Number(hobMeters) || 0);
  const yKt = Number(yieldKt) || 0;
  const tnt = Number(tntKg) || 0;
  if (target <= 0 || (yKt <= 0 && tnt <= 0)) return 0;
  const pAt =
    yKt > 0
      ? (r) => evaluateNuclear(yKt, r, hob).psoKpa
      : (r) => evaluate(tnt, Math.hypot(r, hob), hob).psoKpa;
  if (pAt(0.1) < target) return 0;
  if (pAt(1200) >= target) return 1200;
  let lo = 0.1;
  let hi = 1200;
  for (let i = 0; i < 34; i++) {
    const m = 0.5 * (lo + hi);
    if (pAt(m) >= target) lo = m;
    else hi = m;
  }
  return lo;
}

export const getContourRadii = (tnt, hob = 0, yKt = 0) => ({
  glass: radiusForOverpressure(tnt, THRESHOLDS.glass.psoKpa, hob || 0, yKt || 0),
  brick: radiusForOverpressure(tnt, THRESHOLDS.brick.psoKpa, hob || 0, yKt || 0),
  concrete: radiusForOverpressure(tnt, THRESHOLDS.concrete.psoKpa, hob || 0, yKt || 0)
});

export function estimateCrater(tntKg, hobMeters = 0, buriedDepth = 0, yieldKt = 0) {
  const yKt = Number(yieldKt) || 0;
  const hob = Number(hobMeters) || 0;
  if (yKt > 0) {
    const W = Math.max(0.001, yKt);
    const rFb = (hob > 1 ? 44.2 : 54.9) * Math.pow(W, 0.4);
    const hf = hob <= 0 ? 1 : Math.max(0, 1 - hob / (1.2 * rFb));
    const w03 = Math.pow(W, 0.3);
    const radius = 19 * w03 * hf;
    const depth = 4.6 * w03 * hf;
    return {
      radius,
      depth,
      rimHeight: Math.min(4, depth * 0.24),
      ejectaRadius: radius * 1.9,
      glassed: W >= 0.01 && depth >= 0.8
    };
  }
  const tnt = Number(tntKg) || 0;
  if (tnt < 0.05) return { radius: 0, depth: 0, rimHeight: 0, ejectaRadius: 0, glassed: false };
  const W13 = Math.cbrt(tnt);
  const effB = Math.max(Number(buriedDepth) || 0, hob < 0 ? -hob : 0);
  const effH = Math.max(0, hob);
  let rM = 1;
  let dM = 1;
  if (effB > 0) {
    const sb = effB / Math.max(0.5, W13);
    if (sb <= 0.4) {
      const t = sb / 0.4;
      dM = 1 + 1.2 * t;
      rM = 1 + 0.35 * t;
    } else if (sb <= 1.2) {
      dM = 2.2;
      rM = 1.35;
    } else {
      const tp = Math.max(0.75, 1 - 0.12 * (sb - 1.2));
      dM = 2.2 * tp;
      rM = 1.35 * tp;
    }
  } else if (effH > 0) {
    const sh = effH / Math.max(0.25, W13);
    if (sh >= 1.6) return { radius: 0, depth: 0, rimHeight: 0, ejectaRadius: 0, glassed: false };
    dM = Math.pow(1 - sh / 1.6, 1.35);
    rM = Math.pow(dM, 0.7);
  }
  const radius = Math.min(32, 0.72 * W13 * rM);
  const depth = Math.min(12, 0.28 * W13 * dM);
  return {
    radius,
    depth,
    rimHeight: Math.min(2.8, depth * 0.22),
    ejectaRadius: radius * 1.85,
    glassed: false
  };
}

export function evaluateDamageFraction(pso, imp, matKey) {
  if (pso <= 0 || imp <= 0) return 0;
  const th = has(THRESHOLDS, matKey) ? THRESHOLDS[matKey] : THRESHOLDS.concrete;
  const p = pso / th.psoKpa;
  const i = imp / th.impulseKpaMs;
  return 1 / (0.88 / p + 0.12 / (i + 0.05 * p));
}

export function predictMaterialOutcomes(pso, imp) {
  const out = {};
  for (let k = 0; k < OUTCOME_MATERIALS.length; k++) {
    const m = OUTCOME_MATERIALS[k];
    const d = evaluateDamageFraction(pso, imp, m);
    out[m] = d >= 1 ? 'FAIL' : d >= 0.45 ? 'DAMAGED' : 'SURVIVE';
  }
  return out;
}

export function checkArmorPenetration(losMm, penMm) {
  const ratio = Math.max(0, Number(penMm) || 0) / Math.max(1, Number(losMm) || 1);
  const penetrated = ratio >= 1;
  const spallSeverity = penetrated
    ? Math.min(1, 0.55 + 0.45 * Math.min(1, ratio - 1))
    : ratio >= 0.65
      ? 0.25 * ((ratio - 0.65) / 0.35)
      : 0;
  return { penetrated, ratio, spallSeverity };
}

export function checkVehiclePenetration(vehicleClass, facing, angleRad, penMm, penMode, isHull) {
  const cls = has(ARMOR_CLASSES, vehicleClass) ? ARMOR_CLASSES[vehicleClass] : ARMOR_CLASSES.civ_vehicle;
  const f = facing === 'side' || facing === 'rear' || facing === 'top' ? facing : 'front';
  const mode = penMode === 'ce' ? 'ce' : penMode || 'ke';
  const losMm = cls[f][mode === 'ce' ? 1 : 0] / Math.max(0.25, Math.abs(Math.cos(Number(angleRad) || 0)));
  const pen = Math.max(0, Number(penMm) || 0);
  const ratio = pen / Math.max(1, losMm);
  let outcome = 'no_pen';
  let spallSeverity = 0;
  if (ratio >= 1) {
    outcome = cls.turretTossOnHullPen && isHull !== false ? 'turret_toss' : 'pen';
    spallSeverity = Math.min(1, 0.55 + 0.45 * Math.min(1, ratio - 1));
  } else if (ratio >= 0.85) {
    outcome = 'partial_pen';
    spallSeverity = mode === 'hesh' ? 0.65 : 0.35;
  } else if (mode === 'hesh' && ratio >= 0.45) {
    outcome = 'partial_pen';
    spallSeverity = 0.55;
  }
  return { facing: f, losMm, penMm: pen, ratio, outcome, spallSeverity };
}

export function checkBunkerPenetration(penDepthRcM, penDepthSoilM, bursterSlabM, overburdenM) {
  const penRc = Math.max(0, Number(penDepthRcM) || 0);
  const penSoil = Math.max(0, Number(penDepthSoilM) || 0);
  const slab = Math.max(0.1, Number(bursterSlabM) || 0.1);
  const soil = Math.max(0, Number(overburdenM) || 0);
  const soilFrac = penSoil > 0 ? Math.min(1, soil / penSoil) : soil > 0 ? 1 : 0;
  const remRc = penRc * Math.max(0, 1 - soilFrac);
  const depthAchievedM = penSoil > 0 ? Math.min(soil, penSoil) + Math.min(slab, remRc) : Math.min(slab, penRc);
  return { defeated: remRc >= slab, depthAchievedM, effectiveSlabMm: slab * 1000, ratio: remRc / slab };
}

export const BlastMath = {
  srgbToLinear,
  P0_KPA,
  SPEED_OF_SOUND,
  TNT_EQ,
  THRESHOLDS,
  TREE_THRESHOLDS,
  ARMOR_CLASSES,
  getTntEquivalence,
  evaluate,
  evaluateNuclear,
  evaluateThermal,
  solveFriedlanderB,
  sampleFriedlander,
  buildWaveform,
  radiusForOverpressure,
  getContourRadii,
  estimateCrater,
  evaluateDamageFraction,
  predictMaterialOutcomes,
  checkArmorPenetration,
  checkVehiclePenetration,
  checkBunkerPenetration
};

export default BlastMath;
