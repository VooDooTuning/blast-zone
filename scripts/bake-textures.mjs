/* Blast Zone v4 — Procedural Periodic PBR Texture Baker
 * Generates 14 x 512x512 PBR texture sets (albedo, normal, roughness) = 42 PNGs
 * into public/textures/ using deterministic periodic noise & 3x3 Sobel normals.
 *
 * Run: node scripts/bake-textures.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUT_DIR = path.resolve(__dirname, '../public/textures');
const SIZE = 512;

// ---------------------------------------------------------------------------
// Deterministic PRNG & Periodic Math Helpers
// ---------------------------------------------------------------------------

function clamp(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

function clamp01(x) {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function mod(n, m) {
  return ((n % m) + m) % m;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(ix, iy, seed) {
  let h = Math.imul(ix | 0, 374761393) ^ Math.imul(iy | 0, 668265263) ^ Math.imul(seed | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function hash2b(ix, iy, seed) {
  return hash2(ix + 19, iy - 37, seed + 1013);
}

// 16 unit gradient vectors for periodic gradient noise
const GRADS = new Float32Array(32);
for (let i = 0; i < 16; i++) {
  const a = (i / 16) * Math.PI * 2;
  GRADS[i * 2] = Math.cos(a);
  GRADS[i * 2 + 1] = Math.sin(a);
}

function periodicValue(u, v, px, py, seed) {
  const x = u * px;
  const y = v * py;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = fade(x - x0);
  const fy = fade(y - y0);

  const ix0 = mod(x0, px);
  const iy0 = mod(y0, py);
  const ix1 = mod(x0 + 1, px);
  const iy1 = mod(y0 + 1, py);

  const n00 = hash2(ix0, iy0, seed);
  const n10 = hash2(ix1, iy0, seed);
  const n01 = hash2(ix0, iy1, seed);
  const n11 = hash2(ix1, iy1, seed);

  return lerp(lerp(n00, n10, fx), lerp(n01, n11, fx), fy);
}

function periodicGrad(u, v, px, py, seed) {
  const x = u * px;
  const y = v * py;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const dx = x - x0;
  const dy = y - y0;
  const fx = fade(dx);
  const fy = fade(dy);

  const ix0 = mod(x0, px);
  const iy0 = mod(y0, py);
  const ix1 = mod(x0 + 1, px);
  const iy1 = mod(y0 + 1, py);

  const g00 = ((hash2(ix0, iy0, seed) * 16) | 0) & 15;
  const g10 = ((hash2(ix1, iy0, seed) * 16) | 0) & 15;
  const g01 = ((hash2(ix0, iy1, seed) * 16) | 0) & 15;
  const g11 = ((hash2(ix1, iy1, seed) * 16) | 0) & 15;

  const d00 = GRADS[g00 * 2] * dx + GRADS[g00 * 2 + 1] * dy;
  const d10 = GRADS[g10 * 2] * (dx - 1) + GRADS[g10 * 2 + 1] * dy;
  const d01 = GRADS[g01 * 2] * dx + GRADS[g01 * 2 + 1] * (dy - 1);
  const d11 = GRADS[g11 * 2] * (dx - 1) + GRADS[g11 * 2 + 1] * (dy - 1);

  return lerp(lerp(d00, d10, fx), lerp(d01, d11, fx), fy) * 0.7071 + 0.5;
}

function fbmValue(u, v, px, py, octaves, seed, persistence = 0.5) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let fx = px;
  let fy = py;
  for (let o = 0; o < octaves; o++) {
    sum += periodicValue(u, v, fx, fy, seed + o * 97) * amp;
    norm += amp;
    amp *= persistence;
    fx *= 2;
    fy *= 2;
  }
  return sum / norm;
}

function fbmGrad(u, v, px, py, octaves, seed, persistence = 0.5) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let fx = px;
  let fy = py;
  for (let o = 0; o < octaves; o++) {
    sum += periodicGrad(u, v, fx, fy, seed + o * 131) * amp;
    norm += amp;
    amp *= persistence;
    fx *= 2;
    fy *= 2;
  }
  return clamp01(sum / norm);
}

function fbmRidge(u, v, px, py, octaves, seed, persistence = 0.52) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let fx = px;
  let fy = py;
  for (let o = 0; o < octaves; o++) {
    const n = periodicGrad(u, v, fx, fy, seed + o * 173) * 2 - 1;
    const r = 1 - Math.abs(n);
    sum += r * r * amp;
    norm += amp;
    amp *= persistence;
    fx *= 2;
    fy *= 2;
  }
  return clamp01(sum / norm);
}

function periodicWorley(u, v, cx, cy, seed, jitter = 0.92) {
  const x = u * cx;
  const y = v * cy;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  let f1 = 999;
  let f2 = 999;
  let id = 0;

  for (let oy = -1; oy <= 1; oy++) {
    for (let ox = -1; ox <= 1; ox++) {
      const gx = mod(ix + ox, cx);
      const gy = mod(iy + oy, cy);
      const jx = 0.5 + (hash2(gx, gy, seed) - 0.5) * jitter;
      const jy = 0.5 + (hash2b(gx, gy, seed) - 0.5) * jitter;
      const dx = ix + ox + jx - x;
      const dy = iy + oy + jy - y;
      const d2 = dx * dx + dy * dy;
      if (d2 < f1) {
        f2 = f1;
        f1 = d2;
        id = hash2(gx + 7, gy + 13, seed + 557);
      } else if (d2 < f2) {
        f2 = d2;
      }
    }
  }
  const d1 = Math.sqrt(f1);
  const d2 = Math.sqrt(f2);
  return { f1: d1, f2: d2, edge: d2 - d1, id };
}

function mixRgb(r0, g0, b0, r1, g1, b1, t) {
  return [lerp(r0, r1, t), lerp(g0, g1, t), lerp(b0, b1, t)];
}

function hsvToRgb(h, s, v) {
  const c = v * s;
  const hp = mod(h, 1) * 6;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r = 0, g = 0, b = 0;
  if (hp < 1) { r = c; g = x; }
  else if (hp < 2) { r = x; g = c; }
  else if (hp < 3) { g = c; b = x; }
  else if (hp < 4) { g = x; b = c; }
  else if (hp < 5) { r = x; b = c; }
  else { r = c; b = x; }
  const m = v - c;
  return [r + m, g + m, b + m];
}

// ---------------------------------------------------------------------------
// Buffers, 3x3 Sobel Normal Map Generator & PNG Writer
// ---------------------------------------------------------------------------

function createBuffers(size = SIZE) {
  return {
    size,
    albedo: new Uint8Array(size * size * 4),
    height: new Float32Array(size * size),
    rough: new Float32Array(size * size)
  };
}

function setPixel(buf, idx, r, g, b, a, h, rough) {
  const o = idx * 4;
  buf.albedo[o] = clamp(Math.round(r), 0, 255);
  buf.albedo[o + 1] = clamp(Math.round(g), 0, 255);
  buf.albedo[o + 2] = clamp(Math.round(b), 0, 255);
  buf.albedo[o + 3] = clamp(Math.round(a), 0, 255);
  buf.height[idx] = h;
  buf.rough[idx] = clamp01(rough);
}

/**
 * 3x3 Sobel normal generator (OpenGL +X right, +Y up, +Z out for flipY=true PNGs).
 * Note: PNG row y=0 is top (UV v=1), so dy = (top - bottom) * 0.25 = dh/dv.
 * Thus normal = normalize(-dx * strength, -dy * strength, 1).
 */
function generateNormalBuffer(height, size, strength, wrap = true) {
  const out = new Uint8Array(size * size * 4);
  const sample = (x, y) => {
    let sx = x;
    let sy = y;
    if (wrap) {
      sx = mod(x, size);
      sy = mod(y, size);
    } else {
      sx = clamp(x, 0, size - 1);
      sy = clamp(y, 0, size - 1);
    }
    return height[sy * size + sx];
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * 0.25;
      const dy = (tl + 2 * t + tr - (bl + 2 * b + br)) * 0.25;

      let nx = -dx * strength;
      let ny = -dy * strength;
      let nz = 1.0;
      const invLen = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;

      const o = (y * size + x) * 4;
      out[o] = clamp(Math.round((nx * 0.5 + 0.5) * 255), 0, 255);
      out[o + 1] = clamp(Math.round((ny * 0.5 + 0.5) * 255), 0, 255);
      out[o + 2] = clamp(Math.round((nz * 0.5 + 0.5) * 255), 0, 255);
      out[o + 3] = 255;
    }
  }
  return out;
}

function roughnessToRgba(rough, size) {
  const out = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    const v = clamp(Math.round(rough[i] * 255), 0, 255);
    const o = i * 4;
    out[o] = v;
    out[o + 1] = v;
    out[o + 2] = v;
    out[o + 3] = 255;
  }
  return out;
}

function writePng(filename, data, size = SIZE) {
  const png = new PNG({ width: size, height: size, colorType: 6 });
  png.data = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
  const fullPath = path.join(OUT_DIR, filename);
  const buf = PNG.sync.write(png, { deflateLevel: 6 });
  fs.writeFileSync(fullPath, buf);
}

function saveSet(key, buf, normalStrength, wrap = true) {
  const normal = generateNormalBuffer(buf.height, buf.size, normalStrength, wrap);
  const roughRgba = roughnessToRgba(buf.rough, buf.size);
  writePng(`${key}_albedo.png`, buf.albedo, buf.size);
  writePng(`${key}_normal.png`, normal, buf.size);
  writePng(`${key}_roughness.png`, roughRgba, buf.size);
}

// ---------------------------------------------------------------------------
// 1. BRICK — Running-bond clay brick wall with recessed rough mortar
// ---------------------------------------------------------------------------
function bakeBrick() {
  const buf = createBuffers();
  const rows = 16;
  const cols = 6;
  const seed = 101;

  for (let y = 0; y < SIZE; y++) {
    const v = y / SIZE;
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const idx = y * SIZE + x;

      // Subtle organic mortar edge wobble
      const warpX = (fbmGrad(u, v, 12, 12, 3, seed + 1) - 0.5) * 0.0045;
      const warpY = (fbmGrad(u, v, 12, 12, 3, seed + 2) - 0.5) * 0.0038;

      const vv = mod(v + warpY, 1) * rows;
      const rowIdx = Math.floor(vv);
      const localV = vv - rowIdx;

      const rowShift = (rowIdx & 1) * 0.5;
      const uu = mod(u + warpX + rowShift / cols, 1) * cols;
      const colIdx = Math.floor(uu);
      const localU = uu - colIdx;

      const mortarU = 0.032; // horizontal gap per brick width
      const mortarV = 0.115; // vertical gap per brick height

      const edgeU = Math.min(localU, 1 - localU);
      const edgeV = Math.min(localV, 1 - localV);

      const bevelU = smoothstep(mortarU * 0.42, mortarU * 0.92, edgeU);
      const bevelV = smoothstep(mortarV * 0.42, mortarV * 0.92, edgeV);
      const brickMask = bevelU * bevelV;

      const brickRand = hash2(colIdx, rowIdx, seed + 17);
      const brickRand2 = hash2b(colIdx, rowIdx, seed + 29);

      const nLarge = fbmValue(u, v, 6, 6, 4, seed + 41);
      const nMed = fbmGrad(u, v, 18, 18, 4, seed + 53);
      const nFine = fbmGrad(u, v, 48, 48, 3, seed + 71);
      const nGrit = hash2(x, y, seed + 89);
      const pWarpU = mod(u + (nMed - 0.5) * 0.04, 1);
      const pWarpV = mod(v + (nLarge - 0.5) * 0.04, 1);
      const pits = fbmRidge(pWarpU, pWarpV, 24, 24, 3, seed + 111);
      const pitMask = smoothstep(0.76, 0.94, pits) * smoothstep(0.45, 0.85, nFine) * 0.72;

      // Vertical weathering / rain streaks
      const streak = fbmValue(u, v, 14, 2, 4, seed + 131);
      const grime = smoothstep(0.45, 0.85, streak) * (0.35 + 0.65 * (1 - v * 0.15));

      // Brick color palette: terracotta, burnt sienna, deep red-brown, occasional dark clinker
      let br, bg, bb;
      if (brickRand < 0.14) {
        // Dark clinker / kiln-burnt brick
        br = lerp(82, 112, brickRand2);
        bg = lerp(52, 68, brickRand2);
        bb = lerp(44, 54, brickRand2);
      } else if (brickRand < 0.55) {
        // Warm terracotta / red clay
        br = lerp(138, 178, brickRand2);
        bg = lerp(66, 92, brickRand2);
        bb = lerp(48, 66, brickRand2);
      } else if (brickRand < 0.82) {
        // Burnt sienna / rust clay
        br = lerp(124, 158, brickRand2);
        bg = lerp(70, 96, brickRand2);
        bb = lerp(52, 70, brickRand2);
      } else {
        // Muted ochre-tan brick
        br = lerp(148, 174, brickRand2);
        bg = lerp(96, 118, brickRand2);
        bb = lerp(68, 84, brickRand2);
      }

      // Per-brick variation, pitting, and subtle efflorescence
      const shade = 0.84 + nMed * 0.24 + (nFine - 0.5) * 0.14 + (nGrit - 0.5) * 0.08 - pitMask * 0.28;
      br *= shade;
      bg *= shade;
      bb *= shade;

      // Subtle mineral efflorescence salt dust
      const salt = smoothstep(0.72, 0.90, nLarge) * smoothstep(0.4, 0.8, nMed) * 0.24;
      br = lerp(br, 198, salt);
      bg = lerp(bg, 190, salt);
      bb = lerp(bb, 178, salt);

      // Mortar color: warm light grey-buff sandy mortar
      const mTone = 148 + (nMed - 0.5) * 28 + (nFine - 0.5) * 22 + (nGrit - 0.5) * 14;
      let mr = mTone * 1.03;
      let mg = mTone * 0.99;
      let mb = mTone * 0.91;

      // Ambient occlusion darkening into mortar recessed edges
      const ao = lerp(0.68, 1.0, brickMask);
      mr *= 0.88 + 0.12 * nLarge;
      mg *= 0.88 + 0.12 * nLarge;
      mb *= 0.88 + 0.12 * nLarge;

      let r = lerp(mr, br, brickMask) * ao;
      let g = lerp(mg, bg, brickMask) * ao;
      let b = lerp(mb, bb, brickMask) * ao;

      // Apply subtle vertical rain-streak darkening
      const wDark = 1 - grime * 0.20;
      r *= wDark;
      g *= wDark * 0.99;
      b *= wDark * 0.97;

      // Height: recessed rough mortar, raised bevelled varied bricks with pitting
      const brickHeight = 0.72 + (brickRand - 0.5) * 0.16 + (nMed - 0.5) * 0.1 + (nFine - 0.5) * 0.06 - pitMask * 0.24;
      const mortarHeight = 0.14 + (nFine - 0.5) * 0.09 + (nGrit - 0.5) * 0.05;
      const h = lerp(mortarHeight, brickHeight, brickMask);

      // Roughness: mortar very rough, brick medium-rough, pits rougher
      const brickRough = 0.72 + (nMed - 0.5) * 0.12 + pitMask * 0.18 + salt * 0.1;
      const mortarRough = 0.90 + (nFine - 0.5) * 0.08;
      const rough = lerp(mortarRough, brickRough, brickMask);

      setPixel(buf, idx, r, g, b, 255, h, rough);
    }
  }
  saveSet('brick', buf, 10.5, true);
}

// ---------------------------------------------------------------------------
// 2. CONCRETE FACADE — Precast architectural panels with recessed windows
// ---------------------------------------------------------------------------
function bakeConcreteFacade() {
  const buf = createBuffers();
  const cols = 4;
  const rows = 4;
  const seed = 202;

  for (let y = 0; y < SIZE; y++) {
    const v = y / SIZE;
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const idx = y * SIZE + x;

      const gx = u * cols;
      const gy = v * rows;
      const cellX = Math.floor(gx);
      const cellY = Math.floor(gy);
      const lx = gx - cellX;
      const ly = gy - cellY;

      const cellRand = hash2(cellX, cellY, seed + 13);
      const cellRand2 = hash2b(cellX, cellY, seed + 29);

      const nPanel = fbmValue(u, v, 8, 8, 4, seed + 3);
      const nFine = fbmGrad(u, v, 32, 32, 3, seed + 7);
      const nGrit = periodicValue(u, v, 128, 128, seed + 19);
      const nStreak = fbmValue(u, v, 20, 2, 4, seed + 41);

      // Concrete base tone (cool-warm architectural precast grey)
      const pVar = (cellRand - 0.5) * 14;
      let cr = 166 + pVar + (nPanel - 0.5) * 26 + (nFine - 0.5) * 14 + (nGrit - 0.5) * 10;
      let cg = 162 + pVar + (nPanel - 0.5) * 24 + (nFine - 0.5) * 14 + (nGrit - 0.5) * 10;
      let cb = 154 + pVar + (nPanel - 0.5) * 22 + (nFine - 0.5) * 12 + (nGrit - 0.5) * 9;

      // Vertical grime drips, strongest beneath sills & panel tops
      const drip = smoothstep(0.42, 0.85, nStreak);
      const beneathSill = smoothstep(0.75, 0.84, ly) * smoothstep(1.0, 0.80, ly);
      const nearTop = smoothstep(0.08, 0.0, ly);
      const grimeAmt = drip * (0.14 + beneathSill * 0.28 + nearTop * 0.20);
      cr *= 1 - grimeAmt;
      cg *= 1 - grimeAmt * 0.98;
      cb *= 1 - grimeAmt * 1.05;

      // Panel expansion seams at bay borders
      const seamDist = Math.min(lx, 1 - lx, ly, 1 - ly);
      const isSeam = smoothstep(0.025, 0.008, seamDist);
      const hSeam = -isSeam * 0.26;
      cr = lerp(cr, cr * 0.52, isSeam);
      cg = lerp(cg, cg * 0.52, isSeam);
      cb = lerp(cb, cb * 0.50, isSeam);

      // Window aperture bounds inside each bay
      const wL = 0.16, wR = 0.84, wT = 0.15, wB = 0.75;
      const inWinX = lx >= wL && lx <= wR;
      const inWinY = ly >= wT && ly <= wB;
      const inWindow = inWinX && inWinY;

      let r = cr, g = cg, b = cb;
      let h = 0.78 + hSeam + (nFine - 0.5) * 0.06 + (nGrit - 0.5) * 0.03;
      let rough = 0.78 + (nPanel - 0.5) * 0.12 + grimeAmt * 0.14;

      // Projecting concrete window sill
      if (lx >= wL - 0.05 && lx <= wR + 0.05 && ly > wB && ly <= wB + 0.075) {
        const sillT = smoothstep(wB + 0.075, wB + 0.01, ly);
        r = lerp(r, cr * 1.08 + 10, sillT);
        g = lerp(g, cg * 1.07 + 9, sillT);
        b = lerp(b, cb * 1.05 + 8, sillT);
        h = 0.92 + (nGrit - 0.5) * 0.02;
        rough = 0.72;
      }

      // Lintel header subtle shadow strip
      if (lx >= wL - 0.04 && lx <= wR + 0.04 && ly >= wT - 0.055 && ly < wT) {
        r *= 0.84;
        g *= 0.84;
        b *= 0.83;
        h = 0.86;
      }

      if (inWindow) {
        const wx = (lx - wL) / (wR - wL);
        const wy = (ly - wT) / (wB - wT);

        // Dark anodized aluminum outer frame & central mullion
        const frameThickX = 0.055;
        const frameThickY = 0.065;
        const isOuterFrame = wx < frameThickX || wx > 1 - frameThickX || wy < frameThickY || wy > 1 - frameThickY;
        const isCenterMullion = Math.abs(wx - 0.5) < 0.024;
        const isTransom = Math.abs(wy - 0.36) < 0.022;

        if (isOuterFrame || isCenterMullion || isTransom) {
          r = 46 + (nGrit - 0.5) * 8;
          g = 50 + (nGrit - 0.5) * 8;
          b = 56 + (nGrit - 0.5) * 8;
          h = isOuterFrame ? 0.36 : 0.33;
          rough = 0.38;
        } else {
          // Recessed dark reflective glass with subtle interior depth/blinds
          const litRoom = cellRand > 0.78;
          const blindDepth = cellRand2 * 0.55;
          const skyGrad = 1 - wy; // brighter toward upper sky reflection
          const blindLine = wy < blindDepth ? (0.85 + 0.15 * Math.sin(wy * 110)) : 1.0;

          if (litRoom) {
            const warm = 0.55 + 0.45 * cellRand2;
            r = lerp(42, 118 * warm, skyGrad * 0.45 + 0.25) * blindLine;
            g = lerp(52, 110 * warm, skyGrad * 0.45 + 0.25) * blindLine;
            b = lerp(62, 92, skyGrad * 0.45 + 0.25) * blindLine;
          } else {
            r = lerp(22, 54, skyGrad * 0.75) * blindLine + (cellRand2 - 0.5) * 10;
            g = lerp(34, 78, skyGrad * 0.75) * blindLine + (cellRand2 - 0.5) * 10;
            b = lerp(46, 98, skyGrad * 0.75) * blindLine + (cellRand2 - 0.5) * 12;
          }

          // Subtle diagonal interior reflection sheen
          const refl = Math.exp(-Math.pow((wx + wy - 0.72) * 3.8, 2)) * 22;
          r += refl * 0.8;
          g += refl * 0.95;
          b += refl * 1.1;

          // Recessed AO shadow near top/sides of window reveal
          const revealAo = smoothstep(0, 0.14, wy) * smoothstep(0, 0.09, Math.min(wx, 1 - wx));
          const ao = lerp(0.58, 1.0, revealAo);
          r *= ao;
          g *= ao;
          b *= ao;

          h = 0.12 + (nFine - 0.5) * 0.015;
          rough = 0.08 + (nPanel - 0.5) * 0.04;
        }
      }

      setPixel(buf, idx, r, g, b, 255, h, rough);
    }
  }
  saveSet('concrete_facade', buf, 9.5, true);
}

// ---------------------------------------------------------------------------
// 3. GLASS — Architectural blue-teal reflective curtain-wall panes
// ---------------------------------------------------------------------------
function bakeGlass() {
  const buf = createBuffers();
  const cols = 4;
  const rows = 4;
  const seed = 303;

  for (let y = 0; y < SIZE; y++) {
    const v = y / SIZE;
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const idx = y * SIZE + x;

      const gx = u * cols;
      const gy = v * rows;
      const cx = Math.floor(gx);
      const cy = Math.floor(gy);
      const lx = gx - cx;
      const ly = gy - cy;

      const pRand = hash2(cx, cy, seed + 5);
      const pRand2 = hash2b(cx, cy, seed + 17);
      const nSub = fbmGrad(u, v, 8, 8, 3, seed + 23);

      const mullionW = 0.036;
      const bevelW = 0.056;
      const edge = Math.min(lx, 1 - lx, ly, 1 - ly);

      if (edge < mullionW) {
        const shade = 0.78 + 0.22 * smoothstep(0, mullionW, edge);
        setPixel(buf, idx, 36 * shade, 42 * shade, 48 * shade, 255, 0.88, 0.34);
      } else {
        const bevelT = smoothstep(mullionW, bevelW, edge);
        // Subtle sky gradient + pane-to-pane tint variation
        const skyT = 1 - ly;
        const baseR = lerp(52, 92, skyT) + (pRand - 0.5) * 18;
        const baseG = lerp(96, 148, skyT) + (pRand2 - 0.5) * 20;
        const baseB = lerp(124, 178, skyT) + (pRand - 0.5) * 22;

        // Faint diagonal specular band
        const sheen = Math.exp(-Math.pow((lx * 0.75 + ly * 0.55 - 0.42 - (pRand - 0.5) * 0.25) * 4.2, 2)) * 26;
        const r = (baseR + sheen * 0.75) * lerp(0.72, 1.0, bevelT);
        const g = (baseG + sheen * 0.92) * lerp(0.72, 1.0, bevelT);
        const b = (baseB + sheen * 1.08) * lerp(0.72, 1.0, bevelT);

        // Very subtle architectural glass bow (roller-wave normal distortion)
        const bow = Math.sin(lx * Math.PI) * Math.sin(ly * Math.PI) * 0.05 + (nSub - 0.5) * 0.02;
        const h = lerp(0.68, 0.46 + bow, bevelT);
        const rough = lerp(0.24, 0.06 + pRand * 0.06 + (nSub - 0.5) * 0.02, bevelT);

        setPixel(buf, idx, r, g, b, 255, h, clamp(rough, 0.05, 0.14));
      }
    }
  }
  saveSet('glass', buf, 4.5, true);
}

// ---------------------------------------------------------------------------
// 4. ASPHALT — Dark aggregate asphalt with cracks & faint dashed road line
// ---------------------------------------------------------------------------
function bakeAsphalt() {
  const buf = createBuffers();
  const seed = 404;

  for (let y = 0; y < SIZE; y++) {
    const v = y / SIZE;
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const idx = y * SIZE + x;

      const nMacro = fbmValue(u, v, 4, 4, 4, seed + 1);
      const nMed = fbmGrad(u, v, 16, 16, 4, seed + 11);
      const nFine = fbmGrad(u, v, 48, 48, 3, seed + 23);
      const nMicro = hash2(x, y, seed + 37);
      const gravel = hash2b(x, y, seed + 59);

      // Subtle tire-wear tracks along V
      const trackL = Math.exp(-Math.pow((u - 0.28) * 9, 2));
      const trackR = Math.exp(-Math.pow((u - 0.72) * 9, 2));
      const trackWear = (trackL + trackR) * 0.16;

      // Crushed aggregate asphalt base
      let tone = 54 + (nMacro - 0.5) * 18 + (nMed - 0.5) * 14 + (nFine - 0.5) * 18 + (nMicro - 0.5) * 20;
      const stoneBright = smoothstep(0.84, 0.98, gravel) * 0.85;
      const stoneDark = smoothstep(0.18, 0.02, gravel) * 0.75;
      tone += stoneBright * 46 - stoneDark * 20 - trackWear * 18;

      let r = tone * 0.99;
      let g = tone * 1.00;
      let b = tone * 1.03;

      // Periodic branching cracks via warped Worley cell edges
      const warpX = (fbmGrad(u, v, 6, 6, 3, seed + 101) - 0.5) * 0.08;
      const warpY = (fbmGrad(u, v, 6, 6, 3, seed + 107) - 0.5) * 0.08;
      const cw = periodicWorley(mod(u + warpX, 1), mod(v + warpY, 1), 3, 3, seed + 127, 0.95);
      const cw2 = periodicWorley(mod(u + warpX * 1.4, 1), mod(v + warpY * 1.4, 1), 7, 7, seed + 149, 0.92);

      const crackMaskMain = smoothstep(0.026, 0.004, cw.edge) * smoothstep(0.35, 0.65, nMacro);
      const crackMaskSub = smoothstep(0.020, 0.003, cw2.edge) * smoothstep(0.50, 0.80, nMed) * 0.65;
      const crack = clamp01(Math.max(crackMaskMain, crackMaskSub));

      r = lerp(r, 22, crack);
      g = lerp(g, 23, crack);
      b = lerp(b, 25, crack);

      // Faint worn dashed road centerline (2 dashes per tile V)
      const dashCycle = mod(v * 2, 1);
      const inDashV = dashCycle > 0.14 && dashCycle < 0.64;
      const inDashU = Math.abs(u - 0.5) < 0.022;
      let paint = 0;
      if (inDashU && inDashV) {
        const edgeU = smoothstep(0.022, 0.016, Math.abs(u - 0.5));
        const edgeV = smoothstep(0.14, 0.17, dashCycle) * smoothstep(0.64, 0.61, dashCycle);
        const wearNoise = fbmGrad(u, v, 36, 36, 4, seed + 191) * 0.65 + nMicro * 0.35;
        const wearMask = smoothstep(0.36, 0.62, wearNoise);
        paint = edgeU * edgeV * wearMask * (1 - crack) * 0.72;
        r = lerp(r, 212, paint);
        g = lerp(g, 196, paint);
        b = lerp(b, 142, paint);
      }

      const h = 0.56 + (nFine - 0.5) * 0.16 + (nMicro - 0.5) * 0.10 + stoneBright * 0.14 - crack * 0.46 + paint * 0.03;
      const rough = 0.86 + (nFine - 0.5) * 0.10 - trackWear * 0.14 - paint * 0.10 + crack * 0.10;

      setPixel(buf, idx, r, g, b, 255, h, clamp(rough, 0.58, 0.98));
    }
  }
  saveSet('asphalt', buf, 7.5, true);
}

// ---------------------------------------------------------------------------
// 5. CONCRETE SLAB — Poured concrete with expansion joints & staining
// ---------------------------------------------------------------------------
function bakeConcreteSlab() {
  const buf = createBuffers();
  const tiles = 2;
  const seed = 505;

  for (let y = 0; y < SIZE; y++) {
    const v = y / SIZE;
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const idx = y * SIZE + x;

      const gx = u * tiles;
      const gy = v * tiles;
      const cx = Math.floor(gx);
      const cy = Math.floor(gy);
      const lx = gx - cx;
      const ly = gy - cy;

      const sRand = hash2(cx, cy, seed + 17);
      const nMacro = fbmValue(u, v, 4, 4, 4, seed + 1);
      const nMed = fbmGrad(u, v, 14, 14, 4, seed + 11);
      const nFine = periodicValue(u, v, 80, 80, seed + 29);
      const nMicro = periodicValue(u, v, 200, 200, seed + 47);

      // Subtle blotchy water/oil stain
      const stain = smoothstep(0.60, 0.88, fbmValue(u, v, 5, 5, 3, seed + 73)) * 0.18;

      let tone = 158 + (sRand - 0.5) * 14 + (nMacro - 0.5) * 28 + (nMed - 0.5) * 18 + (nFine - 0.5) * 12 + (nMicro - 0.5) * 9;
      tone *= 1 - stain;

      let r = tone * 1.01;
      let g = tone * 0.99;
      let b = tone * 0.94;

      // Tiny warm aggregate pebbles
      const agg = periodicWorley(u, v, 96, 96, seed + 89, 0.9);
      const pebble = smoothstep(0.24, 0.06, agg.f1) * smoothstep(0.70, 0.95, agg.id);
      r = lerp(r, r + 26, pebble * 0.5);
      g = lerp(g, g + 22, pebble * 0.5);
      b = lerp(b, b + 14, pebble * 0.5);

      // Hairline micro-crack
      const wx = (fbmGrad(u, v, 8, 8, 2, seed + 111) - 0.5) * 0.06;
      const wy = (fbmGrad(u, v, 8, 8, 2, seed + 113) - 0.5) * 0.06;
      const crk = periodicWorley(mod(u + wx, 1), mod(v + wy, 1), 3, 3, seed + 131);
      const hairCrack = smoothstep(0.010, 0.002, crk.edge) * smoothstep(0.55, 0.82, nMacro) * 0.55;
      r *= 1 - hairCrack * 0.42;
      g *= 1 - hairCrack * 0.42;
      b *= 1 - hairCrack * 0.40;

      // Recessed expansion joint seam
      const edge = Math.min(lx, 1 - lx, ly, 1 - ly);
      const joint = smoothstep(0.018, 0.006, edge);
      const jointBevel = smoothstep(0.032, 0.010, edge);
      r = lerp(r, 76, joint);
      g = lerp(g, 74, joint);
      b = lerp(b, 69, joint);

      const h = 0.72 + (nMed - 0.5) * 0.08 + (nFine - 0.5) * 0.04 - hairCrack * 0.14 - jointBevel * 0.10 - joint * 0.36;
      const rough = 0.74 + (nMacro - 0.5) * 0.14 + (nFine - 0.5) * 0.08 - stain * 0.12 + joint * 0.18;

      setPixel(buf, idx, r, g, b, 255, h, clamp(rough, 0.56, 0.96));
    }
  }
  saveSet('concrete_slab', buf, 8.0, true);
}

// ---------------------------------------------------------------------------
// 6 & 7. ARMOR PLATES (shared steel plate/weld/rivet generator)
// ---------------------------------------------------------------------------
function bakeArmorPlate(key, seed, baseRgb, rustTintRgb, dustAmount) {
  const buf = createBuffers();
  const cols = 2;
  const rows = 2;

  for (let y = 0; y < SIZE; y++) {
    const v = y / SIZE;
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const idx = y * SIZE + x;

      const gy = v * rows;
      const rIdx = Math.floor(gy);
      const ly = gy - rIdx;

      const shift = (rIdx & 1) * 0.5;
      const gx = mod(u + shift / cols, 1) * cols;
      const cIdx = Math.floor(gx);
      const lx = gx - cIdx;

      const pRand = hash2(cIdx, rIdx, seed + 17);
      const nMacro = fbmValue(u, v, 6, 6, 4, seed + 3);
      const nFine = fbmGrad(u, v, 28, 28, 3, seed + 11);
      const nBrushed = periodicValue(u, v, 16, 192, seed + 23);
      const nScratch = fbmRidge(u, v, 10, 10, 3, seed + 37);

      const toneShift = 0.91 + pRand * 0.18 + (nMacro - 0.5) * 0.14 + (nFine - 0.5) * 0.08 + (nBrushed - 0.5) * 0.04;
      let r = baseRgb[0] * toneShift;
      let g = baseRgb[1] * toneShift;
      let b = baseRgb[2] * toneShift;

      // Subtle dust/grime mottling
      const grime = smoothstep(0.45, 0.85, nMacro) * dustAmount;
      r = lerp(r, rustTintRgb[0], grime);
      g = lerp(g, rustTintRgb[1], grime);
      b = lerp(b, rustTintRgb[2], grime);

      // Panel seams & weld beads
      const edgeX = Math.min(lx, 1 - lx);
      const edgeY = Math.min(ly, 1 - ly);
      const edge = Math.min(edgeX, edgeY);
      const seam = smoothstep(0.018, 0.005, edge);
      const bevel = smoothstep(0.036, 0.014, edge);

      // Scalloped weld bead along horizontal/vertical seams
      const weldZone = smoothstep(0.032, 0.018, edge) * (1 - seam);
      const along = edgeX < edgeY ? ly : lx;
      const weldBead = weldZone * (0.55 + 0.45 * Math.sin(along * Math.PI * 52));

      // Edge-wear bare steel scratches near plate borders & ridge noise
      const scratchLine = smoothstep(0.92, 0.985, nScratch) * smoothstep(0.45, 0.78, nMacro);
      const edgeWear = smoothstep(0.048, 0.018, edge) * smoothstep(0.35, 0.75, nFine) * 0.65;
      const bareMetal = clamp01(Math.max(scratchLine * 0.8, edgeWear));

      // Dome rivets along plate perimeter with subtle AO collar
      let rivetH = 0;
      let rivetMask = 0;
      let rivetAo = 0;
      const rivetInset = 0.068;
      const rCount = 5;
      const checkRivet = (rx, ry) => {
        const dx = lx - rx;
        const dy = ly - ry;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 0.028) {
          rivetAo = Math.max(rivetAo, smoothstep(0.028, 0.018, d) * smoothstep(0.013, 0.020, d));
        }
        if (d < 0.021) {
          const t = clamp01(1 - d / 0.021);
          const dome = Math.sqrt(1 - (1 - t) * (1 - t));
          if (dome > rivetH) rivetH = dome;
          rivetMask = Math.max(rivetMask, smoothstep(0.021, 0.014, d));
        }
      };
      for (let i = 0; i < rCount; i++) {
        const p = lerp(rivetInset, 1 - rivetInset, i / (rCount - 1));
        checkRivet(p, rivetInset);
        checkRivet(p, 1 - rivetInset);
        if (i > 0 && i < rCount - 1) {
          checkRivet(rivetInset, p);
          checkRivet(1 - rivetInset, p);
        }
      }

      // Apply bare scratched steel color
      r = lerp(r, 152, bareMetal * 0.65);
      g = lerp(g, 155, bareMetal * 0.65);
      b = lerp(b, 158, bareMetal * 0.65);

      // Weld bead subtle metallic/darkened tint
      r = lerp(r, r * 0.82 + 24, weldBead * 0.55);
      g = lerp(g, g * 0.82 + 24, weldBead * 0.55);
      b = lerp(b, b * 0.82 + 22, weldBead * 0.55);

      // Crevice AO / grime in seam
      const ao = lerp(1.0, 0.36, seam);
      r *= ao;
      g *= ao;
      b *= ao;

      // Rivet highlight + subtle ring AO
      const rAoMul = 1 - rivetAo * 0.42;
      r *= rAoMul;
      g *= rAoMul;
      b *= rAoMul;
      r = lerp(r, r * 1.16 + 16, rivetMask * 0.78);
      g = lerp(g, g * 1.16 + 16, rivetMask * 0.78);
      b = lerp(b, b * 1.14 + 14, rivetMask * 0.78);

      const h = 0.54 + (nBrushed - 0.5) * 0.02 + (nFine - 0.5) * 0.04 - bevel * 0.06 - seam * 0.34 + weldBead * 0.09 + rivetH * 0.32;
      let rough = 0.58 + (nMacro - 0.5) * 0.14 + grime * 0.22 + seam * 0.26 - bareMetal * 0.28 - rivetMask * 0.12;

      setPixel(buf, idx, r, g, b, 255, h, clamp(rough, 0.24, 0.94));
    }
  }
  saveSet(key, buf, 9.0, true);
}

function bakeArmorOd() {
  bakeArmorPlate('armor_od', 606, [86, 98, 66], [96, 82, 58], 0.26);
}

function bakeArmorTan() {
  bakeArmorPlate('armor_tan', 707, [176, 154, 118], [134, 110, 76], 0.30);
}

// ---------------------------------------------------------------------------
// 8. RUST BURNT — Scorched blackened metal with orange-brown rust pitting
// ---------------------------------------------------------------------------
function bakeRustBurnt() {
  const buf = createBuffers();
  const seed = 808;

  for (let y = 0; y < SIZE; y++) {
    const v = y / SIZE;
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const idx = y * SIZE + x;

      const nMacro = fbmGrad(u, v, 5, 5, 4, seed + 1);
      const nMed = fbmGrad(u, v, 14, 14, 4, seed + 13);
      const nFine = fbmGrad(u, v, 42, 42, 3, seed + 29);
      const nMicro = hash2(x, y, seed + 41);

      // Domain-warped organic flaking & corrosion pitting (avoids regular Voronoi web)
      const wu = mod(u + (nMed - 0.5) * 0.14 + (nFine - 0.5) * 0.04, 1);
      const wv = mod(v + (nMacro - 0.5) * 0.14 + (nFine - 0.5) * 0.04, 1);
      const crustRidge = fbmRidge(wu, wv, 10, 10, 4, seed + 47);
      const pitsRidge = fbmRidge(wu, wv, 28, 28, 3, seed + 61);

      const rustMask = smoothstep(0.32, 0.66, nMacro * 0.55 + nMed * 0.30 + crustRidge * 0.25);
      const orangeRust = smoothstep(0.50, 0.80, nMed * 0.45 + nFine * 0.35 + crustRidge * 0.25) * rustMask;
      const sootMask = smoothstep(0.58, 0.86, fbmGrad(u, v, 4, 4, 3, seed + 83));
      const pitDepth = smoothstep(0.70, 0.94, pitsRidge) * smoothstep(0.3, 0.8, rustMask) * 0.85;

      // Scorched dark char metal base
      let r = 40 + (nFine - 0.5) * 18 + (nMicro - 0.5) * 12;
      let g = 36 + (nFine - 0.5) * 16 + (nMicro - 0.5) * 10;
      let b = 34 + (nFine - 0.5) * 16 + (nMicro - 0.5) * 10;

      // Dark umber-brown rust layer
      r = lerp(r, 98 + (nFine - 0.5) * 32 + (nMicro - 0.5) * 14, rustMask);
      g = lerp(g, 52 + (nFine - 0.5) * 20 + (nMicro - 0.5) * 10, rustMask);
      b = lerp(b, 29 + (nFine - 0.5) * 14 + (nMicro - 0.5) * 8, rustMask);

      // Brighter oxidized burnt-orange flakes
      r = lerp(r, 174 + (nFine - 0.5) * 34 + (nMicro - 0.5) * 18, orangeRust * 0.86);
      g = lerp(g, 80 + (nFine - 0.5) * 24 + (nMicro - 0.5) * 12, orangeRust * 0.86);
      b = lerp(b, 32 + (nFine - 0.5) * 14 + (nMicro - 0.5) * 8, orangeRust * 0.86);

      // Soot mottling
      r = lerp(r, 20, sootMask * 0.72);
      g = lerp(g, 19, sootMask * 0.72);
      b = lerp(b, 18, sootMask * 0.72);

      // Pitting darkens crevices
      const pitAo = lerp(1.0, 0.50, pitDepth);
      r *= pitAo;
      g *= pitAo;
      b *= pitAo;

      const h = 0.58 + (nMed - 0.5) * 0.16 + rustMask * 0.12 + orangeRust * 0.10 + (nMicro - 0.5) * 0.04 - pitDepth * 0.34 - (1 - crustRidge) * 0.06;
      const rough = lerp(0.52, 0.90, rustMask) + sootMask * 0.08 + pitDepth * 0.08 + (nFine - 0.5) * 0.06;

      setPixel(buf, idx, r, g, b, 255, h, clamp(rough, 0.42, 0.98));
    }
  }
  saveSet('rust_burnt', buf, 10.5, true);
}

// ---------------------------------------------------------------------------
// 9. SOIL & GRASS — Natural earthy soil mottled with dry/green meadow grass
// ---------------------------------------------------------------------------
function bakeSoilGrass() {
  const buf = createBuffers();
  const seed = 909;

  for (let y = 0; y < SIZE; y++) {
    const v = y / SIZE;
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const idx = y * SIZE + x;

      const nMacro = fbmGrad(u, v, 4, 4, 4, seed + 3);
      const nMed = fbmGrad(u, v, 12, 12, 4, seed + 17);
      const nBlade = fbmGrad(u, v, 44, 64, 3, seed + 31);
      const nMicro = hash2(x, y, seed + 43);
      const nBlade2 = nBlade * 0.55 + nMicro * 0.45;
      const stones = periodicWorley(u, v, 48, 48, seed + 61, 0.94);

      const grassMask = smoothstep(0.34, 0.66, nMacro * 0.62 + nMed * 0.38);
      const dryGrassMask = smoothstep(0.44, 0.76, fbmGrad(u, v, 6, 6, 3, seed + 79)) * grassMask;

      // Rich loamy soil
      let sr = 92 + (nMed - 0.5) * 28 + (nBlade - 0.5) * 22 + (nMicro - 0.5) * 18;
      let sg = 75 + (nMed - 0.5) * 22 + (nBlade - 0.5) * 18 + (nMicro - 0.5) * 14;
      let sb = 53 + (nMed - 0.5) * 16 + (nBlade - 0.5) * 12 + (nMicro - 0.5) * 10;

      // Lush muted meadow olive-green grass
      let gr = 70 + (nBlade - 0.5) * 26 + (nBlade2 - 0.5) * 22;
      let gg = 94 + (nBlade - 0.5) * 32 + (nBlade2 - 0.5) * 26;
      let gb = 49 + (nBlade - 0.5) * 18 + (nBlade2 - 0.5) * 14;

      // Dry straw-olive grass mottling
      gr = lerp(gr, 120 + (nBlade2 - 0.5) * 28, dryGrassMask * 0.66);
      gg = lerp(gg, 114 + (nBlade2 - 0.5) * 24, dryGrassMask * 0.66);
      gb = lerp(gb, 62 + (nBlade2 - 0.5) * 16, dryGrassMask * 0.66);

      let r = lerp(sr, gr, grassMask);
      let g = lerp(sg, gg, grassMask);
      let b = lerp(sb, gb, grassMask);

      // Tiny scattered soil pebbles (subtle, varied warm-grey tones)
      const isStone = smoothstep(0.16, 0.05, stones.f1) * smoothstep(0.76, 0.98, stones.id) * (1 - grassMask * 0.70);
      r = lerp(r, 128 + (stones.id - 0.5) * 30, isStone * 0.78);
      g = lerp(g, 120 + (stones.id - 0.5) * 28, isStone * 0.78);
      b = lerp(b, 106 + (stones.id - 0.5) * 24, isStone * 0.78);

      const h = 0.44 + (nMed - 0.5) * 0.14 + grassMask * 0.16 + (nBlade2 - 0.5) * 0.16 * grassMask + (nMicro - 0.5) * 0.06 + isStone * 0.22;
      const rough = lerp(0.92, 0.86, grassMask) - isStone * 0.22 + (nBlade - 0.5) * 0.06;

      setPixel(buf, idx, r, g, b, 255, h, clamp(rough, 0.60, 0.98));
    }
  }
  saveSet('soil_grass', buf, 7.0, true);
}

// ---------------------------------------------------------------------------
// 10. CRATER SCORCH — Non-tileable radial RGBA blast decal
// ---------------------------------------------------------------------------
function bakeCraterScorch() {
  const buf = createBuffers();
  const seed = 1010;

  for (let y = 0; y < SIZE; y++) {
    const v = y / SIZE;
    const ny = (v - 0.5) * 2;
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const nx = (u - 0.5) * 2;
      const idx = y * SIZE + x;

      const rad = Math.sqrt(nx * nx + ny * ny);
      const ang = (Math.atan2(ny, nx) + Math.PI) / (Math.PI * 2); // [0,1)

      // Periodic angular rays for radial supersonic blast streaks
      const ray1 = fbmValue(ang, rad * 0.35, 24, 2, 4, seed + 5);
      const ray2 = fbmGrad(ang, rad * 0.65, 48, 4, 3, seed + 19);
      const nMed = fbmGrad(u, v, 10, 10, 4, seed + 37);
      const nFine = periodicValue(u, v, 84, 84, seed + 53);
      const fleck = periodicWorley(u, v, 56, 56, seed + 71, 0.95);

      const radialWarp = (ray1 - 0.5) * 0.28 + (nMed - 0.5) * 0.14;
      const rEff = rad + radialWarp * smoothstep(0.10, 0.72, rad);

      // Core soot black, warm ash ejecta ring, jagged feathered outer rays
      const coreMask = smoothstep(0.46, 0.10, rEff);
      const rayMask = smoothstep(0.44, 0.82, ray1 * 0.65 + ray2 * 0.35) * smoothstep(0.95, 0.25, rEff);
      const ashRing = Math.exp(-Math.pow((rEff - 0.48) * 5.2, 2)) * (0.6 + 0.4 * nMed);

      // Base scorched carbon-ash tones
      let r = lerp(52, 18, coreMask) + ashRing * 32 + (nFine - 0.5) * 14;
      let g = lerp(45, 16, coreMask) + ashRing * 28 + (nFine - 0.5) * 12;
      let b = lerp(38, 15, coreMask) + ashRing * 22 + (nFine - 0.5) * 10;

      // Dark radial soot streaks
      r *= 1 - rayMask * 0.42;
      g *= 1 - rayMask * 0.44;
      b *= 1 - rayMask * 0.45;

      // Vitrified dark glossy slag flecks near inner core
      const vitrified = smoothstep(0.18, 0.04, fleck.f1) * smoothstep(0.75, 0.96, fleck.id) * smoothstep(0.44, 0.08, rad);
      r = lerp(r, 38, vitrified * 0.65);
      g = lerp(g, 35, vitrified * 0.65);
      b = lerp(b, 33, vitrified * 0.65);

      // Strict feathered alpha=0 perimeter so no decal box edge ever shows
      const hardBound = smoothstep(0.98, 0.62, rad);
      const organicAlpha = smoothstep(0.95, 0.26, rEff) * (0.78 + 0.22 * rayMask);
      const alpha = clamp01(Math.max(coreMask, organicAlpha * 0.94)) * hardBound;

      // Subtle depressed bowl + raised jagged rim
      const h = 0.50 - coreMask * 0.26 + ashRing * 0.18 + (nFine - 0.5) * 0.06 + vitrified * 0.08;
      const rough = lerp(0.94, 0.28, vitrified * 0.85) - ashRing * 0.04;

      setPixel(buf, idx, r, g, b, alpha * 255, h, clamp(rough, 0.24, 0.98));
    }
  }
  saveSet('crater_scorch', buf, 6.5, false);
}

// ---------------------------------------------------------------------------
// 11. TREE BARK — Deep vertical fissured bark ridges with moss/lichen flecks
// ---------------------------------------------------------------------------
function bakeTreeBark() {
  const buf = createBuffers();
  const seed = 1111;

  for (let y = 0; y < SIZE; y++) {
    const v = y / SIZE;
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const idx = y * SIZE + x;

      // Vertical warp so bark furrows meander naturally & seamlessly
      const warpU = (fbmGrad(u, v, 8, 3, 3, seed + 1) - 0.5) * 0.065;
      const wu = mod(u + warpU, 1);

      const ridgeMain = fbmRidge(wu, v, 14, 3, 4, seed + 13);
      const ridgeSub = fbmRidge(wu, v, 32, 6, 3, seed + 29);
      const plate = periodicWorley(wu, v, 12, 4, seed + 47, 0.92);
      const nFine = periodicValue(u, v, 96, 48, seed + 67);
      const nLichen = fbmValue(u, v, 8, 6, 3, seed + 89);

      const fissure = smoothstep(0.18, 0.02, plate.edge);
      const heightBase = ridgeMain * 0.62 + ridgeSub * 0.24 + (1 - fissure) * 0.20 + (nFine - 0.5) * 0.08;
      const h = clamp01(heightBase);

      // Deep dark brown-grey furrow to warm grey-brown outer ridge
      let r = lerp(34, 108, h) + (nFine - 0.5) * 16;
      let g = lerp(27, 88, h) + (nFine - 0.5) * 13;
      let b = lerp(23, 72, h) + (nFine - 0.5) * 11;

      // Subtle cool sage lichen / moss flecks on ridges & damp seams
      const mossMask = smoothstep(0.66, 0.86, nLichen) * smoothstep(0.35, 0.72, h) * 0.55;
      r = lerp(r, 88, mossMask);
      g = lerp(g, 106, mossMask);
      b = lerp(b, 72, mossMask);

      const rough = lerp(0.96, 0.82, h) + (nFine - 0.5) * 0.06;

      setPixel(buf, idx, r, g, b, 255, h, clamp(rough, 0.78, 0.98));
    }
  }
  saveSet('tree_bark', buf, 12.0, true);
}

// ---------------------------------------------------------------------------
// 12. FOLIAGE — RGBA alpha-cutout lush layered pine/deciduous leaf clusters
// ---------------------------------------------------------------------------
function bakeFoliage() {
  const buf = createBuffers();
  const rng = mulberry32(1212);

  // Use offscreen float arrays to stamp crisp overlapping botanical twigs & leaves
  const colR = new Float32Array(SIZE * SIZE);
  const colG = new Float32Array(SIZE * SIZE);
  const colB = new Float32Array(SIZE * SIZE);
  const alphaArr = new Uint8Array(SIZE * SIZE);
  const hArr = new Float32Array(SIZE * SIZE);
  const rArr = new Float32Array(SIZE * SIZE);
  rArr.fill(0.76);

  // Helper: stamp a tapered dark twig line
  function drawTwig(x0, y0, x1, y1, w0, w1, rgb) {
    const minX = Math.max(0, Math.floor(Math.min(x0, x1) - Math.max(w0, w1) - 2));
    const maxX = Math.min(SIZE - 1, Math.ceil(Math.max(x0, x1) + Math.max(w0, w1) + 2));
    const minY = Math.max(0, Math.floor(Math.min(y0, y1) - Math.max(w0, w1) - 2));
    const maxY = Math.min(SIZE - 1, Math.ceil(Math.max(y0, y1) + Math.max(w0, w1) + 2));
    const vx = x1 - x0;
    const vy = y1 - y0;
    const len2 = vx * vx + vy * vy + 1e-6;

    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const t = clamp01(((x - x0) * vx + (y - y0) * vy) / len2);
        const px = x0 + vx * t;
        const py = y0 + vy * t;
        const d = Math.hypot(x - px, y - py);
        const rad = lerp(w0, w1, t);
        if (d <= rad) {
          const idx = y * SIZE + x;
          const round = Math.sqrt(Math.max(0, 1 - (d / rad) * (d / rad)));
          colR[idx] = rgb[0] * (0.72 + 0.28 * round);
          colG[idx] = rgb[1] * (0.72 + 0.28 * round);
          colB[idx] = rgb[2] * (0.72 + 0.28 * round);
          alphaArr[idx] = 255;
          hArr[idx] = 0.24 + round * 0.14;
          rArr[idx] = 0.88;
        }
      }
    }
  }

  // Helper: stamp a crisp pointed botanical leaf
  function drawLeaf(cx, cy, angle, len, wid, layerZ, hueShift, shadeMul) {
    const ca = Math.cos(angle);
    const sa = Math.sin(angle);
    const pad = len + wid + 2;
    const minX = Math.max(0, Math.floor(cx - pad));
    const maxX = Math.min(SIZE - 1, Math.ceil(cx + pad));
    const minY = Math.max(0, Math.floor(cy - pad));
    const maxY = Math.min(SIZE - 1, Math.ceil(cy + pad));

    const [lr, lg, lb] = hsvToRgb(0.265 + hueShift, 0.46 + rng() * 0.14, clamp(0.42 * shadeMul, 0.16, 0.68));
    const baseR = lr * 255;
    const baseG = lg * 255;
    const baseB = lb * 255;

    for (let y = minY; y <= maxY; y++) {
      const dy = y - cy;
      for (let x = minX; x <= maxX; x++) {
        const dx = x - cx;
        // Local coords along leaf axis: u in [0, len], v perpendicular
        const lu = dx * ca + dy * sa;
        if (lu < 0 || lu > len) continue;
        const lv = -dx * sa + dy * ca;
        const t = lu / len;
        // Pointed elliptical leaf silhouette profile
        const halfW = wid * Math.sin(Math.pow(t, 0.72) * Math.PI);
        if (Math.abs(lv) > halfW) continue;

        const idx = y * SIZE + x;
        const edgeFrac = Math.abs(lv) / (halfW + 1e-4);
        const vein = Math.exp(-Math.pow(lv * 0.9, 2));
        const tipLight = 0.82 + 0.30 * t;
        const micro = (hash2(x, y, 777) - 0.5) * 0.08;
        const lShade = tipLight * (0.86 + 0.16 * (1 - edgeFrac)) * (0.94 + 0.12 * vein) + micro;

        colR[idx] = clamp(baseR * lShade, 14, 240);
        colG[idx] = clamp(baseG * lShade, 22, 245);
        colB[idx] = clamp(baseB * lShade, 12, 210);
        alphaArr[idx] = 255;
        hArr[idx] = clamp01(0.28 + layerZ * 0.50 + (1 - edgeFrac) * 0.16 + vein * 0.08);
        rArr[idx] = clamp(0.68 + (1 - layerZ) * 0.14 - vein * 0.06, 0.58, 0.88);
      }
    }
  }

  // Primary branching woody twigs radiating from center-bottom
  const cx = SIZE * 0.5;
  const cy = SIZE * 0.52;
  const branchCount = 9;
  const branches = [];
  for (let i = 0; i < branchCount; i++) {
    const a = (i / branchCount) * Math.PI * 2 + (rng() - 0.5) * 0.35;
    const len = lerp(120, 205, rng());
    const x1 = cx + Math.cos(a) * len;
    const y1 = cy + Math.sin(a) * len;
    branches.push({ x0: cx, y0: cy, x1, y1, a, len });
    drawTwig(cx, cy, x1, y1, 5.5, 1.5, [68, 52, 38]);
  }

  // 3 depth layers of rich overlapping leaf/needle clusters (back dark -> front sunlit)
  const layers = [
    { count: 150, shadeLo: 0.56, shadeHi: 0.78, lenLo: 36, lenHi: 62, widLo: 10, widHi: 18, z: 0.15 },
    { count: 180, shadeLo: 0.78, shadeHi: 1.04, lenLo: 30, lenHi: 52, widLo: 8, widHi: 15, z: 0.52 },
    { count: 165, shadeLo: 1.02, shadeHi: 1.32, lenLo: 22, lenHi: 42, widLo: 6, widHi: 12, z: 0.88 }
  ];

  for (const layer of layers) {
    for (let i = 0; i < layer.count; i++) {
      const br = branches[Math.floor(rng() * branches.length)];
      const t = 0.08 + rng() * 0.90;
      const ox = (rng() - 0.5) * 58;
      const oy = (rng() - 0.5) * 58;
      const px = clamp(lerp(br.x0, br.x1, t) + ox, 32, SIZE - 32);
      const py = clamp(lerp(br.y0, br.y1, t) + oy, 32, SIZE - 32);

      // Keep crisp organic circular-ish margin so card never clips squarely
      if (Math.hypot(px - cx, py - cy) > SIZE * 0.415) continue;

      const side = rng() < 0.5 ? -1 : 1;
      const angle = br.a + side * (0.28 + rng() * 0.92);
      const len = lerp(layer.lenLo, layer.lenHi, rng());
      const wid = lerp(layer.widLo, layer.widHi, rng());
      const hueShift = (rng() - 0.48) * 0.065;
      const shadeMul = lerp(layer.shadeLo, layer.shadeHi, rng());
      drawLeaf(px, py, angle, len, wid, layer.z, hueShift, shadeMul);
    }
  }

  for (let i = 0; i < SIZE * SIZE; i++) {
    if (alphaArr[i] === 0) {
      // Fill transparent RGB with muted dark green so mipmap filtering avoids white halos
      setPixel(buf, i, 44, 62, 34, 0, 0.0, 0.82);
    } else {
      setPixel(buf, i, colR[i], colG[i], colB[i], 255, hArr[i], rArr[i]);
    }
  }
  saveSet('foliage', buf, 6.0, false);
}

// ---------------------------------------------------------------------------
// 13. CORRUGATED — Sinusoidal ribbed galvanized steel with rivets & rust drips
// ---------------------------------------------------------------------------
function bakeCorrugated() {
  const buf = createBuffers();
  const ribs = 16;
  const seed = 1313;

  for (let y = 0; y < SIZE; y++) {
    const v = y / SIZE;
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const idx = y * SIZE + x;

      // Sinusoidal corrugated rib wave
      const phase = u * ribs * Math.PI * 2;
      const ribWave = Math.sin(phase) * 0.5 + 0.5;
      const ribCrest = smoothstep(0.6, 1.0, ribWave);

      // Galvanized zinc crystal spangle + vertical weathering
      const spangle = periodicWorley(u, v, 36, 36, seed + 7, 0.95);
      const nMed = fbmGrad(u, v, 10, 10, 3, seed + 19);
      const nStreak = fbmValue(u, v, 26, 2, 4, seed + 31);

      let base = 154 + (spangle.id - 0.5) * 26 + (nMed - 0.5) * 20;
      // Subtle shading reinforcement in rib troughs
      base *= 0.82 + 0.24 * ribWave;

      let r = base * 0.96;
      let g = base * 0.99;
      let b = base * 1.03;

      // Horizontal sheet overlap seam at v = 0.5 (and v = 0/1 wraps)
      const seamDist = Math.min(Math.abs(v - 0.5), Math.min(v, 1 - v));
      const isOverlap = smoothstep(0.018, 0.004, seamDist);
      const overlapShadow = v > 0.5 && v < 0.53 ? smoothstep(0.53, 0.502, v) : 0;

      // Rivet heads on every 2nd rib crest along overlap rows
      let rivetH = 0;
      let rivetMask = 0;
      const ribCell = mod(u * ribs, 2);
      const ribDistU = Math.abs(ribCell - 0.25);
      for (const rv of [0.025, 0.48]) {
        const dv = Math.abs(v - rv);
        const d = Math.hypot(ribDistU / ribs, dv);
        if (d < 0.009) {
          const t = clamp01(1 - d / 0.009);
          rivetH = Math.max(rivetH, Math.sqrt(1 - (1 - t) * (1 - t)));
          rivetMask = Math.max(rivetMask, smoothstep(0.009, 0.006, d));
        }
      }

      // Rust drips hanging down from rivets and sheet seams
      const dripZone1 = v > 0.02 && v < 0.36 ? smoothstep(0.36, 0.02, v) : 0;
      const dripZone2 = v > 0.48 && v < 0.84 ? smoothstep(0.84, 0.48, v) : 0;
      const rustStreak = smoothstep(0.54, 0.82, nStreak) * (dripZone1 + dripZone2) * smoothstep(0.045, 0.0, ribDistU / ribs);
      const seamRust = isOverlap * smoothstep(0.4, 0.8, nMed) * 0.65;
      const rustAmt = clamp01(rustStreak * 0.9 + seamRust);

      r = lerp(r, 128 + (nMed - 0.5) * 28, rustAmt);
      g = lerp(g, 66 + (nMed - 0.5) * 18, rustAmt);
      b = lerp(b, 38 + (nMed - 0.5) * 12, rustAmt);

      // Overlap shadow & darkening
      r *= 1 - overlapShadow * 0.42 - isOverlap * 0.24;
      g *= 1 - overlapShadow * 0.42 - isOverlap * 0.24;
      b *= 1 - overlapShadow * 0.40 - isOverlap * 0.22;

      // Bright galvanized rivet head
      r = lerp(r, 178, rivetMask * 0.65);
      g = lerp(g, 182, rivetMask * 0.65);
      b = lerp(b, 186, rivetMask * 0.65);

      const stepH = v < 0.5 ? 0.04 : 0.0;
      const h = 0.20 + ribWave * 0.58 + stepH + (spangle.id - 0.5) * 0.02 + rivetH * 0.18;
      const rough = 0.36 + (spangle.id - 0.5) * 0.10 + (nMed - 0.5) * 0.08 + rustAmt * 0.48 - ribCrest * 0.04;

      setPixel(buf, idx, r, g, b, 255, h, clamp(rough, 0.26, 0.94));
    }
  }
  saveSet('corrugated', buf, 11.5, true);
}

// ---------------------------------------------------------------------------
// 14. RC BUNKER — Board-formed reinforced concrete with tie-rods & rust drips
// ---------------------------------------------------------------------------
function bakeRcBunker() {
  const buf = createBuffers();
  const planks = 12;
  const tieCols = 4;
  const tieRows = 3;
  const seed = 1414;

  for (let y = 0; y < SIZE; y++) {
    const v = y / SIZE;
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const idx = y * SIZE + x;

      // Horizontal formwork planks
      const pv = v * planks;
      const pIdx = Math.floor(pv);
      const lp = pv - pIdx;
      const pRand = hash2(pIdx, 3, seed + 5);

      // Subtle transferred horizontal wood-grain imprint
      const woodGrain = fbmGrad(u, mod(v + pRand * 0.2, 1), 6, 48, 3, seed + 17);
      const nMacro = fbmGrad(u, v, 5, 5, 4, seed + 29);
      const nFine = fbmGrad(u, v, 48, 48, 3, seed + 43);
      const nGrit = hash2(x, y, seed + 51);
      const pitsRidge = fbmRidge(mod(u + (nFine - 0.5) * 0.03, 1), mod(v + (nMacro - 0.5) * 0.03, 1), 32, 32, 3, seed + 61);
      const pitMask = smoothstep(0.76, 0.95, pitsRidge) * smoothstep(0.42, 0.85, nMacro) * 0.8;

      // Cool weathered bunker concrete
      let tone = 134 + (pRand - 0.5) * 18 + (woodGrain - 0.5) * 18 + (nMacro - 0.5) * 26 + (nFine - 0.5) * 14 + (nGrit - 0.5) * 10;
      tone *= 1 - pitMask * 0.30;

      let r = tone * 0.98;
      let g = tone * 0.99;
      let b = tone * 0.95;

      // Raised formwork seam ridges between planks
      const edgeP = Math.min(lp, 1 - lp);
      const plankSeam = smoothstep(0.06, 0.015, edgeP);
      r = lerp(r, r * 0.72, plankSeam * 0.85);
      g = lerp(g, g * 0.72, plankSeam * 0.85);
      b = lerp(b, b * 0.70, plankSeam * 0.85);

      // Recessed conical tie-rod holes + vertical rust-rebar drips
      let tieHole = 0;
      let rustDrip = 0;
      const nDrip = fbmValue(u, v, 32, 3, 3, seed + 83);
      for (let tr = 0; tr < tieRows; tr++) {
        const ty = (tr + 0.5) / tieRows;
        for (let tc = 0; tc < tieCols; tc++) {
          const tx = (tc + 0.5) / tieCols;
          // Torus-wrapped shortest distance for seamless tiling
          let dx = Math.abs(u - tx);
          if (dx > 0.5) dx = 1 - dx;
          let dy = Math.abs(v - ty);
          if (dy > 0.5) dy = 1 - dy;
          const d = Math.hypot(dx, dy);
          if (d < 0.017) {
            tieHole = Math.max(tieHole, smoothstep(0.017, 0.007, d));
          }
          // Vertical rust weep running downward from tie-rod hole
          const dDown = mod(v - ty, 1);
          const hasDrip = hash2(tc, tr, seed + 109) > 0.25;
          if (hasDrip && dDown < 0.34 && dx < 0.028) {
            const wMask = smoothstep(0.026 * (1 - dDown * 1.4), 0.002, dx);
            const lenMask = smoothstep(0.34, 0.02, dDown);
            rustDrip = Math.max(rustDrip, wMask * lenMask * (0.45 + 0.55 * nDrip));
          }
        }
      }

      // Apply rust streaks & deep tie-rod cavity AO
      r = lerp(r, 114, rustDrip * 0.78);
      g = lerp(g, 58, rustDrip * 0.78);
      b = lerp(b, 32, rustDrip * 0.78);

      r = lerp(r, 24, tieHole);
      g = lerp(g, 23, tieHole);
      b = lerp(b, 21, tieHole);

      const h = 0.62 + (woodGrain - 0.5) * 0.08 + plankSeam * 0.14 - pitMask * 0.28 - tieHole * 0.52 + (nFine - 0.5) * 0.05;
      const rough = 0.78 + (nMacro - 0.5) * 0.12 + pitMask * 0.18 + rustDrip * 0.10 + (nFine - 0.5) * 0.06;

      setPixel(buf, idx, r, g, b, 255, h, clamp(rough, 0.66, 0.98));
    }
  }
  saveSet('rc_bunker', buf, 10.5, true);
}

// ---------------------------------------------------------------------------
// Main Runner
// ---------------------------------------------------------------------------
function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const t0 = performance.now();

  const jobs = [
    ['brick', bakeBrick],
    ['concrete_facade', bakeConcreteFacade],
    ['glass', bakeGlass],
    ['asphalt', bakeAsphalt],
    ['concrete_slab', bakeConcreteSlab],
    ['armor_od', bakeArmorOd],
    ['armor_tan', bakeArmorTan],
    ['rust_burnt', bakeRustBurnt],
    ['soil_grass', bakeSoilGrass],
    ['crater_scorch', bakeCraterScorch],
    ['tree_bark', bakeTreeBark],
    ['foliage', bakeFoliage],
    ['corrugated', bakeCorrugated],
    ['rc_bunker', bakeRcBunker]
  ];

  for (const [name, fn] of jobs) {
    const js = performance.now();
    fn();
    const dt = (performance.now() - js).toFixed(0);
    console.log(`Baked ${name} (albedo, normal, roughness) in ${dt}ms`);
  }

  console.log(`Done: ${jobs.length * 3} PNG textures written to ${OUT_DIR} in ${(performance.now() - t0).toFixed(0)}ms`);
}

main();
