/* Blast Zone v4 — Urban District, Hero Landmarks, High-Rise Skyline, Sidewalks, Street Props & 24 Civ Vehicles */
import * as THREE from 'three';
import { createCivVehiclePool } from '../models/civVehicles.js';

const SIDEWALK_H = 0.22;

const BLOCK_X_SPANS = [
  [-98, -9],
  [-214, -114],
  [-338, -230]
];

const BLOCK_Z_SPANS = [
  [-98, -9],
  [-214, -114],
  [-338, -230]
];

const CIV_SPECS = [
  { kind: 'sedan', x: -94, z: -36, yaw: 1.57, color: 0x355c7d },
  { kind: 'suv', x: -94, z: -78, yaw: 1.57, color: 0x5c6b4f },
  { kind: 'sedan', x: -118, z: -32, yaw: -1.57, color: 0xc0523c },
  { kind: 'truck', x: -118, z: -74, yaw: -1.57, color: 0xd4d0c5 },
  { kind: 'sedan', x: -94, z: -138, yaw: 1.57, color: 0x2c4b66 },
  { kind: 'suv', x: -118, z: -124, yaw: -1.57, color: 0x8b4536 },
  { kind: 'sedan', x: -94, z: -192, yaw: 1.57, color: 0xd49a2a },
  { kind: 'truck', x: -118, z: -206, yaw: -1.57, color: 0x456078 },
  { kind: 'sedan', x: -210, z: -40, yaw: 1.57, color: 0x7c8690 },
  { kind: 'suv', x: -234, z: -46, yaw: -1.57, color: 0x3b6e4c },
  { kind: 'sedan', x: -210, z: -130, yaw: 1.57, color: 0xa83e31 },
  { kind: 'truck', x: -234, z: -134, yaw: -1.57, color: 0xe2dfd6 },
  { kind: 'sedan', x: -210, z: -252, yaw: 1.57, color: 0x4e5d6c },
  { kind: 'truck', x: -234, z: -264, yaw: -1.57, color: 0xc47e2c },
  { kind: 'sedan', x: -42, z: -94, yaw: 0, color: 0x3c6e8c },
  { kind: 'suv', x: -74, z: -94, yaw: 3.14, color: 0x4f4640 },
  { kind: 'sedan', x: -138, z: -94, yaw: 0, color: 0xb8b4a8 },
  { kind: 'truck', x: -190, z: -118, yaw: 3.14, color: 0x2e4a38 },
  { kind: 'sedan', x: -172, z: -74, yaw: 0, color: 0x62707c },
  { kind: 'suv', x: -156, z: -74, yaw: 0, color: 0x993d2e },
  { kind: 'truck', x: -142, z: -74, yaw: 3.14, color: 0xd8c8a2 },
  { kind: 'sedan', x: -164, z: -175, yaw: 0, color: 0x346488 },
  { kind: 'truck', x: -181, z: -188, yaw: 1.57, color: 0xbf4d30 },
  { kind: 'suv', x: -150, z: -202, yaw: 0, color: 0x6b7c54 }
];

// 17 Supporting mid-rise / warehouse buildings across the 3x3 city blocks
const SUPPORT_BLOCKS = [
  ['uf_se_off1', 'SE Corner Office (5F)', -27, -30, 18, 20, 5, 'concrete_facade', 0xb6b2a8],
  ['uf_se_shop1', 'Plaza Row Shops (2F)', -56, -27, 22, 14, 2, 'brick', 0xc2937d],
  ['uf_se_apt1', 'Southside Flats (5F)', -80, -34, 15, 22, 5, 'brick', 0xba8b76],
  ['uf_sc_off1', 'Civic Office (4F)', -134, -30, 16, 20, 4, 'concrete_facade', 0xb0b4b8],
  ['uf_sc_apt1', 'West Corner Apts (5F)', -194, -32, 16, 22, 5, 'brick', 0xb88974],
  ['uf_sw_wh1', 'South Depot Warehouse', -252, -34, 18, 24, 1, 'corrugated', 0x9a968c],
  ['uf_sw_apt1', 'Westside Brick Apts (4F)', -322, -66, 26, 16, 4, 'brick', 0xb98a76],
  ['uf_me_off1', 'Midtown Tower (7F)', -27, -136, 18, 20, 7, 'concrete_facade', 0xa8aeb4],
  ['uf_me_apt1', 'East Avenue Apts (5F)', -27, -166, 18, 22, 5, 'brick', 0xc2927d],
  ['uf_mc_off1', 'Central Plaza Tower (6F)', -132, -138, 16, 20, 6, 'concrete_facade', 0xa6aeb5],
  ['uf_mw_school', 'District Brick School (2F)', -272, -136, 30, 16, 2, 'brick', 0xc08b74],
  ['uf_mw_wh1', 'West Logistics Hall', -322, -164, 28, 26, 1, 'corrugated', 0x9c9890],
  ['uf_ne_row1', 'North Blvd Rows (4F)', -58, -246, 34, 14, 4, 'brick', 0xc0927e],
  ['uf_ne_off1', 'Northpoint Limestone (8F)', -68, -292, 24, 22, 8, 'concrete_facade', 0xb9b3a6],
  ['uf_nc_strip1', 'Northside Strip (3F)', -144, -246, 28, 14, 3, 'concrete_facade', 0xbdb7ab],
  ['uf_nw_row1', 'NW Corner Rows (3F)', -266, -246, 30, 14, 3, 'brick', 0xbe907b],
  ['uf_nw_wh1', 'NW Mill Shed', -322, -254, 26, 22, 1, 'corrugated', 0x9a948a]
];

// 5 True High-Rises framing the NW/NC/MW urban skyline from the SE camera view
const HIGH_RISE_SPECS = [
  {
    sid: 'urban_sky_glass_28f',
    name: 'Apex Glass Skyscraper (28F)',
    cx: -170,
    cz: -290,
    style: 'glass_steel',
    baseColor: 0x264056,
    podiumColor: 0x5c6670,
    spandrelColor: 0x6f8799,
    mullionColor: 0x2a343d,
    glassPalette: [0x4c7fa0, 0x3b6685, 0x6494b5, 0x2e4e68],
    litProb: 0.25,
    masts: [
      { ox: -3.2, oz: -2.0, r: 0.14, h: 12.0, color: 0x8d969e },
      { ox: 2.8, oz: 2.2, r: 0.11, h: 8.5, color: 0x7a838c }
    ],
    tiers: [
      { w: 28, d: 26, h: 6.5, role: 'podium', mat: 'concrete', texKey: 'concrete_facade', color: 0x68727c, floors: 1 },
      { w: 24, d: 22, h: 40.0, role: 'wall', mat: 'steel', texKey: 'steel_dark', floors: 12 },
      { w: 19, d: 17, h: 33.0, role: 'wall', mat: 'steel', texKey: 'steel_dark', floors: 10 },
      { w: 13, d: 12, h: 17.0, role: 'wall', mat: 'steel', texKey: 'steel_dark', floors: 5 },
      { w: 10, d: 9, h: 4.0, role: 'roof', mat: 'concrete', texKey: 'concrete_slab', color: 0x4c5864, floors: 0 }
    ]
  },
  {
    sid: 'urban_sky_corp_22f',
    name: 'Metro Corporate Tower (22F)',
    cx: -260,
    cz: -296,
    style: 'silver_corp',
    baseColor: 0x364f62,
    podiumColor: 0x8a9299,
    spandrelColor: 0x9aa6b0,
    mullionColor: 0x35404a,
    glassPalette: [0x678da6, 0x4f748c, 0x7da2b8, 0x395469],
    litProb: 0.23,
    spire: { r: 0.42, h: 14.5, color: 0x9aa4ad },
    masts: [
      { ox: 3.4, oz: -3.2, r: 0.14, h: 7.5, color: 0x879099 }
    ],
    tiers: [
      { w: 24, d: 24, h: 5.5, role: 'podium', mat: 'concrete', texKey: 'concrete_facade', color: 0x8a9198, floors: 1 },
      { w: 20, d: 20, h: 39.0, role: 'wall', mat: 'steel', texKey: 'steel_dark', floors: 12 },
      { w: 15, d: 15, h: 32.0, role: 'wall', mat: 'steel', texKey: 'steel_dark', floors: 10 },
      { w: 11, d: 11, h: 4.2, role: 'roof', mat: 'concrete', texKey: 'concrete_slab', color: 0x76818a, floors: 0 }
    ]
  },
  {
    sid: 'urban_sky_bronze_19f',
    name: 'Mercantile Bronze Tower (19F)',
    cx: -132,
    cz: -288,
    style: 'bronze',
    baseColor: 0x4b3b2f,
    podiumColor: 0x857567,
    spandrelColor: 0x8d7660,
    mullionColor: 0x342921,
    glassPalette: [0x7c6854, 0x625040, 0x927c63, 0x493b30],
    litProb: 0.24,
    masts: [
      { ox: -2.4, oz: 1.8, r: 0.13, h: 7.0, color: 0x787e85 }
    ],
    tiers: [
      { w: 22, d: 22, h: 5.2, role: 'podium', mat: 'concrete', texKey: 'concrete_facade', color: 0x847466, floors: 1 },
      { w: 19, d: 19, h: 33.0, role: 'wall', mat: 'steel', texKey: 'steel_dark', floors: 10 },
      { w: 16, d: 16, h: 28.0, role: 'wall', mat: 'steel', texKey: 'steel_dark', floors: 9 },
      { w: 10, d: 10, h: 4.0, role: 'roof', mat: 'concrete', texKey: 'concrete_slab', color: 0x625448, floors: 0 }
    ]
  },
  {
    sid: 'urban_sky_concrete_17f',
    name: 'Civic Concrete-Glass Tower (17F)',
    cx: -272,
    cz: -196,
    style: 'concrete_modern',
    baseColor: 0x9da3a8,
    podiumColor: 0x93989c,
    spandrelColor: 0xbac0c4,
    mullionColor: 0x383f47,
    glassPalette: [0x4c7894, 0x3d627a, 0x5c89a6, 0x2d4354],
    litProb: 0.21,
    coolingTower: true,
    tiers: [
      { w: 24, d: 20, h: 4.8, role: 'podium', mat: 'concrete', texKey: 'concrete_facade', color: 0x8f959a, floors: 1 },
      { w: 21, d: 17, h: 30.0, role: 'wall', mat: 'concrete', texKey: 'concrete_facade', floors: 9 },
      { w: 18, d: 15, h: 25.0, role: 'wall', mat: 'concrete', texKey: 'concrete_facade', floors: 8 },
      { w: 9, d: 8, h: 3.4, role: 'roof', mat: 'concrete', texKey: 'concrete_slab', color: 0x7b8085, floors: 0 }
    ]
  },
  {
    sid: 'urban_sky_res_15f',
    name: 'Harborview Residential Tower (15F)',
    cx: -298,
    cz: -298,
    style: 'limestone_res',
    baseColor: 0xbab1a2,
    podiumColor: 0x9b9284,
    spandrelColor: 0xc8c0b2,
    mullionColor: 0x45433f,
    glassPalette: [0x587f96, 0x426478, 0x6c8fa3, 0x324959],
    litProb: 0.24,
    tiers: [
      { w: 22, d: 18, h: 4.2, role: 'podium', mat: 'concrete', texKey: 'concrete_facade', color: 0x9c9385, floors: 1 },
      { w: 19, d: 15, h: 26.0, role: 'wall', mat: 'concrete', texKey: 'concrete_facade', floors: 8 },
      { w: 17, d: 13.5, h: 23.0, role: 'wall', mat: 'concrete', texKey: 'concrete_facade', floors: 7 },
      { w: 8, d: 7, h: 3.2, role: 'roof', mat: 'concrete', texKey: 'concrete_slab', color: 0x867e72, floors: 0 }
    ]
  }
];

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function isOnSidewalkBlock(x, z) {
  let inX = false;
  for (let i = 0; i < BLOCK_X_SPANS.length; i++) {
    if (x >= BLOCK_X_SPANS[i][0] && x <= BLOCK_X_SPANS[i][1]) {
      inX = true;
      break;
    }
  }
  if (!inX) return false;
  for (let i = 0; i < BLOCK_Z_SPANS.length; i++) {
    if (z >= BLOCK_Z_SPANS[i][0] && z <= BLOCK_Z_SPANS[i][1]) return true;
  }
  return false;
}

function createDetailCollector() {
  const buckets = {
    winDark: [],
    winLitWarm: [],
    winLitCool: [],
    spandrel: [],
    mullion: [],
    hvac: [],
    mast: []
  };
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const p = new THREE.Vector3();
  const e = new THREE.Euler();

  function push(bucket, sid, x, y, z, sx, sy, sz, colorHex, ry = 0) {
    const mat = new THREE.Matrix4();
    e.set(0, ry, 0);
    q.setFromEuler(e);
    p.set(x, y, z);
    s.set(sx, sy, sz);
    mat.compose(p, q, s);
    buckets[bucket].push({
      sid,
      matrix: mat,
      color: new THREE.Color(colorHex)
    });
  }

  return { buckets, push };
}

function addFacadeGrid(collector, rng, opts) {
  const {
    sid,
    cx,
    cz,
    y0,
    w,
    d,
    h,
    floors,
    winW,
    winH,
    bayX,
    bayZ,
    glassPalette,
    litProb,
    spandrelColor,
    mullionColor,
    curtainWall,
    addSpandrels = true,
    addMullions = true
  } = opts;

  if (floors <= 0 || h < 2.2) return;
  const fh = h / floors;
  const paneH = Math.min(winH, fh * (curtainWall ? 0.68 : 0.56));

  const nX = Math.max(2, Math.floor((w - 1.2) / bayX));
  const nZ = Math.max(2, Math.floor((d - 1.2) / bayZ));
  const spanX = (w - 1.4) / nX;
  const spanZ = (d - 1.4) / nZ;
  const actualWinW_X = curtainWall ? spanX * 0.86 : Math.min(winW, spanX * 0.62);
  const actualWinW_Z = curtainWall ? spanZ * 0.86 : Math.min(winW, spanZ * 0.62);

  // Horizontal spandrel bands per floor (or every floor for curtain walls / every 1-2 for mid-rises)
  if (addSpandrels) {
    const step = floors > 8 ? 1 : 1;
    const bandH = curtainWall ? Math.max(0.36, fh * 0.24) : 0.3;
    for (let f = 1; f <= floors; f += step) {
      const by = y0 + f * fh - bandH * 0.5;
      const isCrown = f === floors;
      const pad = isCrown ? 0.68 : 0.36;
      const ch = isCrown ? Math.max(bandH, 0.52) : bandH;
      collector.push('spandrel', sid, cx, by, cz, w + pad, ch, d + pad, spandrelColor);
    }
  }

  // Vertical mullions on all 4 facades
  if (addMullions) {
    const mulW = curtainWall ? 0.22 : 0.18;
    const mulD = 0.16;
    const zPos = d * 0.5 + 0.11;
    const xPos = w * 0.5 + 0.11;
    const mulStepX = nX > 8 ? 2 : 1;
    const mulStepZ = nZ > 8 ? 2 : 1;

    for (let i = 0; i <= nX; i += mulStepX) {
      const mx = cx - (w - 1.4) * 0.5 + i * spanX;
      collector.push('mullion', sid, mx, y0 + h * 0.5, cz + zPos, mulW, h - 0.1, mulD, mullionColor);
      collector.push('mullion', sid, mx, y0 + h * 0.5, cz - zPos, mulW, h - 0.1, mulD, mullionColor);
    }
    for (let j = 0; j <= nZ; j += mulStepZ) {
      const mz = cz - (d - 1.4) * 0.5 + j * spanZ;
      collector.push('mullion', sid, cx + xPos, y0 + h * 0.5, mz, mulD, h - 0.1, mulW, mullionColor);
      collector.push('mullion', sid, cx - xPos, y0 + h * 0.5, mz, mulD, h - 0.1, mulW, mullionColor);
    }
  }

  // Windows on all 4 faces (mix of reflective tinted glass + sub-HDR lit warm/cool panes)
  const addWindow = (wx, wy, wz, sx, sy, sz) => {
    const r = rng();
    if (r < litProb) {
      const warm = rng() < 0.64;
      const b = 0.72 + rng() * 0.34;
      const base = warm ? new THREE.Color(0xffdf9e) : new THREE.Color(0xd8eeff);
      base.multiplyScalar(b);
      collector.push(warm ? 'winLitWarm' : 'winLitCool', sid, wx, wy, wz, sx, sy, sz, base.getHex());
    } else {
      const c = glassPalette[Math.floor(rng() * glassPalette.length)];
      collector.push('winDark', sid, wx, wy, wz, sx, sy, sz, c);
    }
  };

  for (let f = 0; f < floors; f++) {
    const wy = y0 + (f + 0.5) * fh;
    const zFace = d * 0.5 + 0.06;
    const xFace = w * 0.5 + 0.06;
    // South (+Z) and North (-Z)
    for (let i = 0; i < nX; i++) {
      const wx = cx - (w - 1.4) * 0.5 + (i + 0.5) * spanX;
      addWindow(wx, wy, cz + zFace, actualWinW_X, paneH, 0.08);
      addWindow(wx, wy, cz - zFace, actualWinW_X, paneH, 0.08);
    }
    // East (+X) and West (-X)
    for (let j = 0; j < nZ; j++) {
      const wz = cz - (d - 1.4) * 0.5 + (j + 0.5) * spanZ;
      addWindow(cx + xFace, wy, wz, 0.08, paneH, actualWinW_Z);
      addWindow(cx - xFace, wy, wz, 0.08, paneH, actualWinW_Z);
    }
  }
}

function addRooftopClutter(collector, rng, sid, cx, cz, roofY, w, d, floors, opts = {}) {
  // Perimeter parapet trim walls (4 strips)
  const pH = opts.parapetH ?? (floors >= 8 ? 1.15 : 0.72);
  const pT = 0.55;
  const pColor = opts.parapetColor ?? 0x8f8c84;
  collector.push('hvac', sid, cx, roofY + pH * 0.5, cz - d * 0.5 + pT * 0.5, w + 0.4, pH, pT, pColor);
  collector.push('hvac', sid, cx, roofY + pH * 0.5, cz + d * 0.5 - pT * 0.5, w + 0.4, pH, pT, pColor);
  collector.push('hvac', sid, cx - w * 0.5 + pT * 0.5, roofY + pH * 0.5, cz, pT, pH, d - pT * 2 + 0.2, pColor);
  collector.push('hvac', sid, cx + w * 0.5 - pT * 0.5, roofY + pH * 0.5, cz, pT, pH, d - pT * 2 + 0.2, pColor);

  // HVAC chiller units
  const hvacCount = floors >= 10 ? 3 : floors >= 4 ? 2 : 1;
  for (let i = 0; i < hvacCount; i++) {
    const ux = 2.0 + rng() * 2.2;
    const uy = 1.1 + rng() * 0.85;
    const uz = 1.6 + rng() * 1.8;
    const ox = (rng() - 0.5) * Math.max(1.5, w * 0.45);
    const oz = (rng() - 0.5) * Math.max(1.5, d * 0.45);
    collector.push('hvac', sid, cx + ox, roofY + uy * 0.5, cz + oz, ux, uy, uz, i % 2 === 0 ? 0x6f777f : 0x5c646c);
  }

  // Cooling tower cylinder on taller modern towers
  if (opts.coolingTower) {
    collector.push('mast', sid, cx - w * 0.22, roofY + 1.5, cz - d * 0.18, 2.6, 3.0, 2.6, 0x8d959c);
    collector.push('mast', sid, cx + w * 0.2, roofY + 1.25, cz + d * 0.2, 2.1, 2.5, 2.1, 0x7b848c);
  }

  // Elevator penthouse on mid-rises >= 4F (high-rises already have structural penthouses)
  if (opts.addPenthouse) {
    const pw = Math.min(6.2, w * 0.34);
    const pd = Math.min(5.2, d * 0.32);
    const ph = 2.6 + rng() * 1.1;
    const px = cx + (rng() - 0.5) * Math.max(1.0, w * 0.18);
    const pz = cz + (rng() - 0.5) * Math.max(1.0, d * 0.18);
    collector.push('hvac', sid, px, roofY + ph * 0.5, pz, pw, ph, pd, 0x7d8084);
  }

  // Wooden water tower on select brick apartments
  if (opts.waterTower) {
    const wx = cx + (rng() < 0.5 ? -1 : 1) * Math.min(4.2, w * 0.22);
    const wz = cz - Math.min(3.5, d * 0.2);
    const legH = 2.6;
    const tankH = 3.1;
    collector.push('hvac', sid, wx - 1.0, roofY + legH * 0.5, wz - 1.0, 0.22, legH, 0.22, 0x3f464d);
    collector.push('hvac', sid, wx + 1.0, roofY + legH * 0.5, wz - 1.0, 0.22, legH, 0.22, 0x3f464d);
    collector.push('hvac', sid, wx - 1.0, roofY + legH * 0.5, wz + 1.0, 0.22, legH, 0.22, 0x3f464d);
    collector.push('hvac', sid, wx + 1.0, roofY + legH * 0.5, wz + 1.0, 0.22, legH, 0.22, 0x3f464d);
    collector.push('mast', sid, wx, roofY + legH + tankH * 0.5, wz, 3.4, tankH, 3.4, 0x87623d);
  }

  // Slim rooftop comms masts
  if (Array.isArray(opts.masts)) {
    opts.masts.forEach((m) => {
      collector.push('mast', sid, cx + m.ox, roofY + m.h * 0.5, cz + m.oz, m.r * 2, m.h, m.r * 2, m.color);
    });
  }
}

// ============================================================================
// 7 Hero Urban Landmarks (exact IDs, footprints & destruction behavior intact)
// ============================================================================

function buildOfficeTower(ctx, cx, cz) {
  const sid = 'urban_office_tower';
  const gy = ctx.getHeight(cx, cz);
  const w = 20;
  const d = 20;
  const floorH = 3.8;
  const floors = 7;

  ctx.registerStructure(sid, {
    id: sid,
    name: 'Office Tower (7F)',
    zone: 'urban',
    center: { x: cx, y: gy + (floors * floorH) * 0.5, z: cz },
    pancakeCollapse: false
  });

  // Ground lobby podium slab
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'slab',
    x: cx, y: gy + 0.25, z: cz, sx: w + 1.4, sy: 0.5, sz: d + 1.4, gy: 0, anchored: true, color: 0x99978f
  });

  for (let f = 0; f < floors; f++) {
    const y0 = gy + 0.5 + f * floorH;
    // 4 precast corner columns
    [[-w * 0.45, -d * 0.45], [w * 0.45, -d * 0.45], [-w * 0.45, d * 0.45], [w * 0.45, d * 0.45]].forEach(([ox, oz]) => {
      ctx.addElement({
        structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_facade', role: 'column',
        x: cx + ox, y: y0 + floorH * 0.5, z: cz + oz, sx: 1.6, sy: floorH, sz: 1.6,
        gy: f, anchored: f === 0, color: 0xb6b4ac
      });
    });

    // Central elevator core
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'column',
      x: cx, y: y0 + floorH * 0.5, z: cz, sx: 6.2, sy: floorH, sz: 6.2,
      gy: f, anchored: f === 0, color: 0x8f908b
    });

    // Recessed reflective glass curtain walls on all 4 facades
    const gColor = f === 0 ? 0x6ba0b8 : 0x7cb0c7;
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'glass', texKey: 'glass', role: 'window',
      x: cx, y: y0 + floorH * 0.52, z: cz - d * 0.47, sx: w - 3.0, sy: floorH - 1.15, sz: 0.25,
      gy: f, color: gColor, isWindow: true
    });
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'glass', texKey: 'glass', role: 'window',
      x: cx, y: y0 + floorH * 0.52, z: cz + d * 0.47, sx: w - 3.0, sy: floorH - 1.15, sz: 0.25,
      gy: f, color: gColor, isWindow: true
    });
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'glass', texKey: 'glass', role: 'window',
      x: cx - w * 0.47, y: y0 + floorH * 0.52, z: cz, sx: 0.25, sy: floorH - 1.15, sz: d - 3.0,
      gy: f, color: gColor, isWindow: true
    });
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'glass', texKey: 'glass', role: 'window',
      x: cx + w * 0.47, y: y0 + floorH * 0.52, z: cz, sx: 0.25, sy: floorH - 1.15, sz: d - 3.0,
      gy: f, color: gColor, isWindow: true
    });

    // Vertical steel mullions on front/back
    [-5.5, 0, 5.5].forEach((m) => {
      ctx.addElement({
        structureId: sid, zone: 'urban', mat: 'steel', texKey: 'steel_dark', role: 'trim',
        x: cx + m, y: y0 + floorH * 0.52, z: cz + d * 0.49, sx: 0.28, sy: floorH - 0.9, sz: 0.35, gy: f, color: 0x4b535c
      });
      ctx.addElement({
        structureId: sid, zone: 'urban', mat: 'steel', texKey: 'steel_dark', role: 'trim',
        x: cx + m, y: y0 + floorH * 0.52, z: cz - d * 0.49, sx: 0.28, sy: floorH - 0.9, sz: 0.35, gy: f, color: 0x4b535c
      });
    });

    // Precast concrete spandrel floor slab
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_facade', role: 'slab',
      x: cx, y: y0 + floorH - 0.4, z: cz, sx: w + 0.5, sy: 0.85, sz: d + 0.5, gy: f + 1, color: 0xbcb9b0
    });
  }

  // Cornice & parapet walls
  const roofY = gy + 0.5 + floors * floorH;
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'trim',
    x: cx, y: roofY + 0.45, z: cz - d * 0.5, sx: w + 1.2, sy: 0.9, sz: 0.65, gy: floors, color: 0x9b9990
  });
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'trim',
    x: cx, y: roofY + 0.45, z: cz + d * 0.5, sx: w + 1.2, sy: 0.9, sz: 0.65, gy: floors, color: 0x9b9990
  });
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'trim',
    x: cx - w * 0.5, y: roofY + 0.45, z: cz, sx: 0.65, sy: 0.9, sz: d + 0.4, gy: floors, color: 0x9b9990
  });
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'trim',
    x: cx + w * 0.5, y: roofY + 0.45, z: cz, sx: 0.65, sy: 0.9, sz: d + 0.4, gy: floors, color: 0x9b9990
  });

  // Rooftop HVAC chiller units + penthouse
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'steel', texKey: 'corrugated', role: 'roof',
    x: cx - 3.5, y: roofY + 1.4, z: cz - 2.5, sx: 5.5, sy: 2.2, sz: 4.5, gy: floors, color: 0x6f777d
  });
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'steel', texKey: 'steel_dark', role: 'roof',
    x: cx + 4.8, y: roofY + 0.9, z: cz + 3.2, sx: 3.4, sy: 1.4, sz: 2.4, gy: floors, color: 0x5c646b
  });
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'steel', texKey: 'steel_dark', role: 'roof',
    x: cx + 4.8, y: roofY + 0.9, z: cz - 3.8, sx: 2.8, sy: 1.4, sz: 2.2, gy: floors, color: 0x5c646b
  });
}

function buildParkingGarage(ctx, cx, cz) {
  const sid = 'urban_parking_garage';
  const gy = ctx.getHeight(cx, cz);
  const w = 32;
  const d = 22;
  const floorH = 3.2;
  const floors = 4;

  ctx.registerStructure(sid, {
    id: sid,
    name: 'Parking Garage (4F Pancake)',
    zone: 'urban',
    center: { x: cx, y: gy + (floors * floorH) * 0.5, z: cz },
    pancakeCollapse: true
  });

  // Base slab
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'slab',
    x: cx, y: gy + 0.25, z: cz, sx: w + 1.0, sy: 0.5, sz: d + 1.0, gy: 0, anchored: true, color: 0x908e86
  });

  for (let f = 0; f < floors; f++) {
    const y0 = gy + 0.5 + f * floorH;
    // Grid of concrete columns (3 × 4)
    [-14, -4.6, 4.6, 14].forEach((ox) => {
      [-9.2, 0, 9.2].forEach((oz) => {
        ctx.addElement({
          structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'column',
          x: cx + ox, y: y0 + floorH * 0.5, z: cz + oz, sx: 0.85, sy: floorH, sz: 0.85,
          gy: f, anchored: f === 0, color: 0x9a9890
        });
      });
    });

    // Deck floor slab
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'slab',
      x: cx, y: y0 + floorH - 0.25, z: cz, sx: w, sy: 0.55, sz: d, gy: f + 1, color: 0x9c9a92
    });

    // Half-height concrete guardrail spandrels
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_facade', role: 'trim',
      x: cx, y: y0 + floorH + 0.45, z: cz + d * 0.49, sx: w, sy: 0.95, sz: 0.35, gy: f + 1, color: 0xa6a49c
    });
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_facade', role: 'trim',
      x: cx, y: y0 + floorH + 0.45, z: cz - d * 0.49, sx: w, sy: 0.95, sz: 0.35, gy: f + 1, color: 0xa6a49c
    });
  }
}

function buildBrickApartment(ctx, cx, cz, ownedGeoms, ownedMats) {
  const sid = 'urban_apartment_brick';
  const gy = ctx.getHeight(cx, cz);
  const w = 26;
  const d = 22;
  const floorH = 3.3;
  const floors = 5;

  ctx.registerStructure(sid, {
    id: sid,
    name: 'Brick Apartment Block (5F)',
    zone: 'urban',
    center: { x: cx, y: gy + (floors * floorH) * 0.5, z: cz },
    pancakeCollapse: false
  });

  // Base foundation
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'slab',
    x: cx, y: gy + 0.25, z: cz, sx: w + 0.8, sy: 0.5, sz: d + 0.8, gy: 0, anchored: true, color: 0x8e8c84
  });

  for (let f = 0; f < floors; f++) {
    const y0 = gy + 0.5 + f * floorH;
    // Outer brick masonry walls
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'brick', texKey: 'brick', role: 'wall',
      x: cx, y: y0 + floorH * 0.5, z: cz - d * 0.47, sx: w, sy: floorH, sz: 0.75, gy: f, anchored: f === 0, color: 0xa55842
    });
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'brick', texKey: 'brick', role: 'wall',
      x: cx, y: y0 + floorH * 0.5, z: cz + d * 0.47, sx: w, sy: floorH, sz: 0.75, gy: f, anchored: f === 0, color: 0xa55842
    });
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'brick', texKey: 'brick', role: 'wall',
      x: cx - w * 0.48, y: y0 + floorH * 0.5, z: cz, sx: 0.75, sy: floorH, sz: d - 1.2, gy: f, anchored: f === 0, color: 0x9c523e
    });
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'brick', texKey: 'brick', role: 'wall',
      x: cx + w * 0.48, y: y0 + floorH * 0.5, z: cz, sx: 0.75, sy: floorH, sz: d - 1.2, gy: f, anchored: f === 0, color: 0x9c523e
    });

    // Recessed window panes across North/South faces
    [-9.0, -3.0, 3.0, 9.0].forEach((wx) => {
      ctx.addElement({
        structureId: sid, zone: 'urban', mat: 'glass', texKey: 'glass', role: 'window',
        x: cx + wx, y: y0 + floorH * 0.52, z: cz + d * 0.505, sx: 2.1, sy: 1.65, sz: 0.14, gy: f, color: 0x7cb0c7, isWindow: true
      });
      ctx.addElement({
        structureId: sid, zone: 'urban', mat: 'glass', texKey: 'glass', role: 'window',
        x: cx + wx, y: y0 + floorH * 0.52, z: cz - d * 0.505, sx: 2.1, sy: 1.65, sz: 0.14, gy: f, color: 0x7cb0c7, isWindow: true
      });
    });

    // Floor slab
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'slab',
      x: cx, y: y0 + floorH - 0.15, z: cz, sx: w + 0.3, sy: 0.35, sz: d + 0.3, gy: f + 1, color: 0x9c9890
    });
  }

  // Stone cornice + parapet
  const roofY = gy + 0.5 + floors * floorH;
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'trim',
    x: cx, y: roofY + 0.35, z: cz, sx: w + 1.4, sy: 0.65, sz: d + 1.4, gy: floors, color: 0xbcb6aa
  });

  // Rooftop wooden water tower on steel legs
  const wtX = cx - 6.0;
  const wtZ = cz - 4.0;
  [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]].forEach(([ox, oz]) => {
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'steel', texKey: 'steel_dark', role: 'column',
      x: wtX + ox, y: roofY + 2.2, z: wtZ + oz, sx: 0.24, sy: 3.6, sz: 0.24, gy: floors, color: 0x454d55
    });
  });
  const tankGeo = new THREE.CylinderGeometry(2.1, 2.2, 3.6, 14);
  const capGeo = new THREE.ConeGeometry(2.45, 1.5, 14);
  const capMat = new THREE.MeshStandardMaterial({ color: 0x4b535a, roughness: 0.7, metalness: 0.35 });
  ownedGeoms.push(tankGeo, capGeo);
  ownedMats.push(capMat);
  const tankElem = ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'timber', texKey: 'tree_bark', role: 'roof',
    x: wtX, y: roofY + 5.7, z: wtZ, sx: 4.4, sy: 3.6, sz: 4.4, gy: floors, flammable: true,
    geometry: tankGeo, color: 0x87623d
  });
  const capMesh = new THREE.Mesh(capGeo, capMat);
  capMesh.position.y = 2.55;
  tankElem.mesh.add(capMesh);
}

function buildCommercialStrip(ctx, cx, cz) {
  const sid = 'urban_commercial_strip';
  const gy = ctx.getHeight(cx, cz);
  const w = 36;
  const d = 14;
  ctx.registerStructure(sid, {
    id: sid, name: 'Commercial Strip (2F)', zone: 'urban', center: { x: cx, y: gy + 3.8, z: cz }, pancakeCollapse: false
  });
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_facade', role: 'wall',
    x: cx, y: gy + 3.4, z: cz - d * 0.45, sx: w, sy: 6.8, sz: 0.8, gy: 0, anchored: true, color: 0xbcb7ad
  });
  [-17.6, -6, 6, 17.6].forEach((ox) => {
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_facade', role: 'column',
      x: cx + ox, y: gy + 3.4, z: cz, sx: 0.85, sy: 6.8, sz: d - 1.2, gy: 0, anchored: true, color: 0xb4afa4
    });
  });
  // Storefront glass panes
  [-11.8, 0, 11.8].forEach((ox) => {
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'glass', texKey: 'glass', role: 'window',
      x: cx + ox, y: gy + 2.0, z: cz + d * 0.46, sx: 10.2, sy: 3.0, sz: 0.2, gy: 0, color: 0x89bfd6, isWindow: true
    });
    // Awning overhang
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'steel', texKey: 'canvas_tarp', role: 'trim',
      x: cx + ox, y: gy + 3.85, z: cz + d * 0.56, sx: 10.8, sy: 0.22, sz: 2.2, gy: 1, rotX: 0.35, color: 0x8e3b2e
    });
    // Upper floor windows
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'glass', texKey: 'glass', role: 'window',
      x: cx + ox, y: gy + 5.4, z: cz + d * 0.46, sx: 9.0, sy: 1.6, sz: 0.2, gy: 1, color: 0x7cb0c7, isWindow: true
    });
  });
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'roof',
    x: cx, y: gy + 7.0, z: cz, sx: w + 0.8, sy: 0.6, sz: d + 0.8, gy: 1, color: 0x99958c
  });
}

function buildGasStation(ctx, cx, cz) {
  const sid = 'urban_gas_station';
  const gy = ctx.getHeight(cx, cz);
  ctx.registerStructure(sid, {
    id: sid, name: 'Gas Station & Underground Tank', zone: 'urban', center: { x: cx, y: gy + 3.0, z: cz }, pancakeCollapse: false
  });
  // Concrete forecourt pad
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'slab',
    x: cx, y: gy + 0.12, z: cz, sx: 24, sy: 0.25, sz: 18, gy: 0, anchored: true, color: 0x9a978e
  });
  // Canopy steel columns
  [[-8, -5], [8, -5], [-8, 5], [8, 5]].forEach(([ox, oz]) => {
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'steel', texKey: 'steel_dark', role: 'column',
      x: cx + ox, y: gy + 2.9, z: cz + oz, sx: 0.55, sy: 5.5, sz: 0.55, gy: 0, anchored: true, color: 0xd8d8d4
    });
  });
  // Canopy fascia roof
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'steel', texKey: 'corrugated', role: 'roof',
    x: cx, y: gy + 5.8, z: cz, sx: 22, sy: 0.85, sz: 14, gy: 1, color: 0xc23828
  });
  // Fuel pumps (cook-off group)
  [-4.5, 0, 4.5].forEach((ox, i) => {
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'fuel', texKey: 'steel_dark', role: 'pump',
      x: cx + ox, y: gy + 1.15, z: cz, sx: 0.9, sy: 2.0, sz: 0.7, gy: 0, anchored: true,
      flammable: true, cookoffGroup: 'gas_station', cookoffOrder: i + 1, color: 0xd99e26
    });
  });
  // Underground fuel tank cook-off core
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'fuel', texKey: 'rust_burnt', role: 'tank',
    x: cx + 7.5, y: gy + 0.55, z: cz - 6.5, sx: 4.5, sy: 1.0, sz: 2.5, gy: 0, anchored: true,
    flammable: true, cookoffGroup: 'gas_station', cookoffOrder: 4, color: 0xb8522b
  });
}

function buildSubstation(ctx, cx, cz) {
  const sid = 'urban_substation';
  const gy = ctx.getHeight(cx, cz);
  ctx.registerStructure(sid, {
    id: sid, name: 'Electrical Substation (Blackout Grid)', zone: 'urban', center: { x: cx, y: gy + 2.8, z: cz }, pancakeCollapse: false
  });
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'slab',
    x: cx, y: gy + 0.2, z: cz, sx: 22, sy: 0.4, sz: 18, gy: 0, anchored: true, color: 0x8d8b84
  });
  // 3 heavy oil-filled transformers
  [-6.5, 0, 6.5].forEach((ox) => {
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'steel', texKey: 'steel_dark', role: 'transformer',
      x: cx + ox, y: gy + 2.1, z: cz - 2.0, sx: 3.4, sy: 3.4, sz: 2.6, gy: 0, anchored: true, flammable: true, color: 0x52616e
    });
    // Ceramic insulator bushings on top
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'cmu', texKey: 'concrete_facade', role: 'insulator',
      x: cx + ox - 0.8, y: gy + 4.4, z: cz - 2.0, sx: 0.42, sy: 1.4, sz: 0.42, gy: 1, color: 0xb8b2a6
    });
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'cmu', texKey: 'concrete_facade', role: 'insulator',
      x: cx + ox + 0.8, y: gy + 4.4, z: cz - 2.0, sx: 0.42, sy: 1.4, sz: 0.42, gy: 1, color: 0xb8b2a6
    });
  });
  // Steel gantry H-frame
  [-9, 9].forEach((ox) => {
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'steel', texKey: 'steel_dark', role: 'column',
      x: cx + ox, y: gy + 5.0, z: cz + 4.5, sx: 0.55, sy: 9.2, sz: 0.55, gy: 0, anchored: true, color: 0x4b535b
    });
  });
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'steel', texKey: 'steel_dark', role: 'truss',
    x: cx, y: gy + 8.6, z: cz + 4.5, sx: 19.0, sy: 0.55, sz: 0.55, gy: 1, color: 0x4b535b
  });
}

function buildSteelTrussBridge(ctx, cx, cz) {
  const sid = 'urban_truss_bridge';
  const gy = ctx.getHeight(cx, cz);
  const len = 38;
  const w = 13;
  ctx.registerStructure(sid, {
    id: sid, name: 'Steel Truss Bridge', zone: 'urban', center: { x: cx, y: gy + 4.5, z: cz }, pancakeCollapse: false
  });
  // Concrete abutment piers
  [-17.5, 17.5].forEach((ox) => {
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'rc_bunker', role: 'pier',
      x: cx + ox, y: gy + 1.8, z: cz, sx: 3.0, sy: 3.6, sz: w + 1.4, gy: 0, anchored: true, color: 0x82847e
    });
  });
  // Bridge steel deck
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'steel', texKey: 'steel_dark', role: 'slab',
    x: cx, y: gy + 3.4, z: cz, sx: len, sy: 0.65, sz: w, gy: 1, color: 0x4b535c
  });
  // Side truss chords + vertical posts
  [-w * 0.48, w * 0.48].forEach((oz) => {
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'steel', texKey: 'steel_dark', role: 'truss',
      x: cx, y: gy + 8.8, z: cz + oz, sx: len - 2, sy: 0.6, sz: 0.6, gy: 2, color: 0x5c646d
    });
    for (let px = -15; px <= 15; px += 7.5) {
      ctx.addElement({
        structureId: sid, zone: 'urban', mat: 'steel', texKey: 'steel_dark', role: 'truss',
        x: cx + px, y: gy + 6.1, z: cz + oz, sx: 0.52, sy: 5.2, sz: 0.52, gy: 1, color: 0x525a63
      });
    }
  });
  // Overhead cross portal struts
  [-15, 0, 15].forEach((px) => {
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: 'steel', texKey: 'steel_dark', role: 'truss',
      x: cx + px, y: gy + 8.8, z: cz, sx: 0.48, sy: 0.48, sz: w, gy: 2, color: 0x525a63
    });
  });
}

// ============================================================================
// High-Rises & Upgraded Supporting Mid-Rises (lean structural elements + instanced details)
// ============================================================================

function buildHighRise(ctx, collector, rng, spec) {
  const { sid, name, cx, cz, tiers } = spec;
  const baseGy = ctx.getHeight(cx, cz) + SIDEWALK_H;
  const totalH = tiers.reduce((acc, t) => acc + t.h, 0);

  ctx.registerStructure(sid, {
    id: sid,
    name,
    zone: 'urban',
    center: { x: cx, y: baseGy + totalH * 0.5, z: cz },
    pancakeCollapse: false
  });

  let yCursor = baseGy;
  for (let i = 0; i < tiers.length; i++) {
    const t = tiers[i];
    const color = t.color !== undefined ? t.color : spec.baseColor;
    ctx.addElement({
      structureId: sid,
      zone: 'urban',
      mat: t.mat,
      texKey: t.texKey,
      role: t.role,
      x: cx,
      y: yCursor + t.h * 0.5,
      z: cz,
      sx: t.w,
      sy: t.h,
      sz: t.d,
      gy: i,
      anchored: i === 0,
      color
    });

    if (t.floors >= 2) {
      const curtain = spec.style !== 'concrete_modern' && spec.style !== 'limestone_res';
      addFacadeGrid(collector, rng, {
        sid,
        cx,
        cz,
        y0: yCursor,
        w: t.w,
        d: t.d,
        h: t.h,
        floors: t.floors,
        winW: curtain ? 2.4 : 2.1,
        winH: curtain ? 2.3 : 1.9,
        bayX: curtain ? 3.2 : 3.4,
        bayZ: curtain ? 3.2 : 3.4,
        glassPalette: spec.glassPalette,
        litProb: spec.litProb,
        spandrelColor: spec.spandrelColor,
        mullionColor: spec.mullionColor,
        curtainWall: curtain,
        addSpandrels: true,
        addMullions: true
      });
    } else if (t.role === 'podium') {
      // Ground lobby glazing strip + crisp podium cornice
      addFacadeGrid(collector, rng, {
        sid,
        cx,
        cz,
        y0: yCursor + 0.6,
        w: t.w,
        d: t.d,
        h: t.h - 1.1,
        floors: 1,
        winW: 2.8,
        winH: t.h - 1.8,
        bayX: 4.0,
        bayZ: 4.0,
        glassPalette: spec.glassPalette,
        litProb: 0.35,
        spandrelColor: spec.spandrelColor,
        mullionColor: spec.mullionColor,
        curtainWall: true,
        addSpandrels: true,
        addMullions: true
      });
    }

    // Add projecting setback ledge trim + corner roof equipment on upper setbacks
    if (i > 0 && t.role === 'wall') {
      const prev = tiers[i - 1];
      if (prev.w > t.w + 1.5 || prev.d > t.d + 1.5) {
        collector.push('spandrel', sid, cx, yCursor + 0.3, cz, prev.w + 0.6, 0.6, prev.d + 0.6, spec.spandrelColor);
      }
    }

    yCursor += t.h;
  }

  // Optional structural spire element
  if (spec.spire) {
    ctx.addElement({
      structureId: sid,
      zone: 'urban',
      mat: 'steel',
      texKey: 'steel_dark',
      role: 'truss',
      x: cx,
      y: yCursor + spec.spire.h * 0.5,
      z: cz,
      sx: spec.spire.r * 2,
      sy: spec.spire.h,
      sz: spec.spire.r * 2,
      gy: tiers.length,
      color: spec.spire.color
    });
  }

  const topTier = tiers[tiers.length - 1];
  addRooftopClutter(collector, rng, sid, cx, cz, yCursor, topTier.w, topTier.d, 16, {
    parapetH: 0.9,
    parapetColor: spec.spandrelColor,
    coolingTower: !!spec.coolingTower,
    masts: spec.masts
  });
}

function buildSupportBlock(ctx, collector, rng, [sid, name, cx, cz, w, d, floors, texKey, color]) {
  const gy = ctx.getHeight(cx, cz) + SIDEWALK_H;
  const floorH = 3.25;
  const totalH = floors * floorH;
  const matType = texKey === 'brick' ? 'brick' : texKey === 'corrugated' ? 'steel' : 'concrete';
  const isBrick = texKey === 'brick';
  const isWarehouse = texKey === 'corrugated';

  ctx.registerStructure(sid, {
    id: sid,
    name,
    zone: 'urban',
    center: { x: cx, y: gy + totalH * 0.5, z: cz },
    pancakeCollapse: false
  });

  // Stack 2 tiers on mid-rises >= 4F so blast destruction can damage/collapse realistically
  if (floors >= 4) {
    const lowFloors = Math.ceil(floors * 0.5);
    const highFloors = floors - lowFloors;
    const lowH = lowFloors * floorH;
    const highH = highFloors * floorH;
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: matType, texKey, role: 'wall',
      x: cx, y: gy + lowH * 0.5, z: cz, sx: w, sy: lowH, sz: d,
      gy: 0, anchored: true, color
    });
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: matType, texKey, role: 'wall',
      x: cx, y: gy + lowH + highH * 0.5, z: cz, sx: w, sy: highH, sz: d,
      gy: 1, anchored: false, color
    });
  } else {
    ctx.addElement({
      structureId: sid, zone: 'urban', mat: matType, texKey, role: 'wall',
      x: cx, y: gy + totalH * 0.5, z: cz, sx: w, sy: totalH, sz: d,
      gy: 0, anchored: true, color
    });
  }

  // Roof slab with stone cornice overhang
  const roofY = gy + totalH;
  const corniceColor = isBrick ? 0xbeb5a6 : isWarehouse ? 0x7b7d7c : 0x9e9b93;
  ctx.addElement({
    structureId: sid, zone: 'urban', mat: 'concrete', texKey: 'concrete_slab', role: 'roof',
    x: cx, y: roofY + 0.25, z: cz, sx: w + 0.85, sy: 0.5, sz: d + 0.85,
    gy: Math.max(1, floors >= 4 ? 2 : 1), color: corniceColor
  });

  // Instanced facade windows, mullions, spandrel bands & rooftop equipment
  if (floors >= 2) {
    const glassPalette = isBrick
      ? [0x3d5c70, 0x4f748c, 0x2c4252, 0x5d8299]
      : [0x507d99, 0x3c627a, 0x6794b0, 0x304859];
    addFacadeGrid(collector, rng, {
      sid,
      cx,
      cz,
      y0: gy,
      w,
      d,
      h: totalH,
      floors,
      winW: isBrick ? 1.65 : 2.1,
      winH: 1.75,
      bayX: isBrick ? 3.5 : 3.2,
      bayZ: isBrick ? 3.5 : 3.2,
      glassPalette,
      litProb: 0.2,
      spandrelColor: isBrick ? 0xb8aea0 : 0x9a9c9e,
      mullionColor: isBrick ? 0x3b3530 : 0x383f47,
      curtainWall: !isBrick,
      addSpandrels: true,
      addMullions: true
    });

    addRooftopClutter(collector, rng, sid, cx, cz, roofY + 0.5, w, d, floors, {
      parapetH: floors >= 5 ? 0.85 : 0.6,
      parapetColor: corniceColor,
      addPenthouse: floors >= 4,
      waterTower: isBrick && floors >= 4 && rng() < 0.72,
      coolingTower: !isBrick && floors >= 6
    });
  } else {
    // Low warehouse roof HVAC & parapet trim
    addRooftopClutter(collector, rng, sid, cx, cz, roofY + 0.5, w, d, 1, {
      parapetH: 0.45,
      parapetColor: 0x737678
    });
  }
}

export function buildUrbanDistrict(scene, ctx, textureLib) {
  const group = new THREE.Group();
  group.name = 'urban_district';
  scene.add(group);

  const ownedGeoms = [];
  const ownedMats = [];
  const ownedTextures = [];
  const rng = mulberry32(42079);
  const collector = createDetailCollector();

  const getMat = (key, overrides) =>
    textureLib && typeof textureLib.getMaterial === 'function'
      ? textureLib.getMaterial(key, overrides || {})
      : new THREE.MeshStandardMaterial({ color: overrides?.color ?? 0x454d55, roughness: 0.6, metalness: 0.6 });

  // =========================================================================
  // 1. City Blocks: Raised Concrete Sidewalks & Granite Curbs (2 draw calls!)
  // =========================================================================
  const sidewalkMat = getMat('concrete_slab', {
    color: 0x7c7a74,
    roughness: 0.92,
    metalness: 0.04,
    envMapIntensity: 0.7
  });
  // Clone textures before setting repeat tiling so shared concrete_slab isn't mutated
  ['map', 'normalMap', 'roughnessMap'].forEach((prop) => {
    const tex = sidewalkMat[prop];
    if (tex && typeof tex.clone === 'function') {
      const cloned = tex.clone();
      cloned.wrapS = THREE.RepeatWrapping;
      cloned.wrapT = THREE.RepeatWrapping;
      cloned.repeat.set(16, 16);
      cloned.needsUpdate = true;
      sidewalkMat[prop] = cloned;
      ownedTextures.push(cloned);
    }
  });
  ownedMats.push(sidewalkMat);

  const curbMat = new THREE.MeshStandardMaterial({
    color: 0x5c5b58,
    roughness: 0.86,
    metalness: 0.06,
    envMapIntensity: 0.7
  });
  ownedMats.push(curbMat);

  const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  ownedGeoms.push(unitBoxGeo);

  const blockCount = BLOCK_X_SPANS.length * BLOCK_Z_SPANS.length;
  const sidewalkInst = new THREE.InstancedMesh(unitBoxGeo, sidewalkMat, blockCount);
  const curbInst = new THREE.InstancedMesh(unitBoxGeo, curbMat, blockCount * 4);
  sidewalkInst.name = 'urban_sidewalks';
  curbInst.name = 'urban_curbs';
  sidewalkInst.castShadow = false;
  sidewalkInst.receiveShadow = true;
  curbInst.castShadow = false;
  curbInst.receiveShadow = true;

  const dummy = new THREE.Object3D();
  let bIdx = 0;
  let cIdx = 0;
  for (let ix = 0; ix < BLOCK_X_SPANS.length; ix++) {
    const [x0, x1] = BLOCK_X_SPANS[ix];
    const bw = x1 - x0;
    const bcx = (x0 + x1) * 0.5;
    for (let iz = 0; iz < BLOCK_Z_SPANS.length; iz++) {
      const [z0, z1] = BLOCK_Z_SPANS[iz];
      const bd = z1 - z0;
      const bcz = (z0 + z1) * 0.5;
      const gy = ctx.getHeight(bcx, bcz);

      // Raised pad: 0.32 m tall centered at gy + 0.06 -> top precisely at gy + 0.22 m
      dummy.position.set(bcx, gy + 0.06, bcz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(bw, 0.32, bd);
      dummy.updateMatrix();
      sidewalkInst.setMatrixAt(bIdx++, dummy.matrix);

      // Granite curb border strips (4 sides, 0.45 m thick, top lip at gy + 0.24 m)
      const lipT = 0.45;
      const lipH = 0.34;
      const lipY = gy + 0.07;

      // North (-Z)
      dummy.position.set(bcx, lipY, z0 - lipT * 0.5);
      dummy.scale.set(bw + lipT * 2, lipH, lipT);
      dummy.updateMatrix();
      curbInst.setMatrixAt(cIdx++, dummy.matrix);

      // South (+Z)
      dummy.position.set(bcx, lipY, z1 + lipT * 0.5);
      dummy.scale.set(bw + lipT * 2, lipH, lipT);
      dummy.updateMatrix();
      curbInst.setMatrixAt(cIdx++, dummy.matrix);

      // West (-X)
      dummy.position.set(x0 - lipT * 0.5, lipY, bcz);
      dummy.scale.set(lipT, lipH, bd);
      dummy.updateMatrix();
      curbInst.setMatrixAt(cIdx++, dummy.matrix);

      // East (+X)
      dummy.position.set(x1 + lipT * 0.5, lipY, bcz);
      dummy.scale.set(lipT, lipH, bd);
      dummy.updateMatrix();
      curbInst.setMatrixAt(cIdx++, dummy.matrix);
    }
  }
  sidewalkInst.instanceMatrix.needsUpdate = true;
  curbInst.instanceMatrix.needsUpdate = true;
  group.add(sidewalkInst, curbInst);

  // =========================================================================
  // 2. Hero Urban Landmarks (all 7 intact)
  // =========================================================================
  buildOfficeTower(ctx, -56, -56);
  buildParkingGarage(ctx, -164, -56);
  buildBrickApartment(ctx, -56, -164, ownedGeoms, ownedMats);
  buildCommercialStrip(ctx, -164, -148);
  buildGasStation(ctx, -164, -188);
  buildSubstation(ctx, -276, -60);
  buildSteelTrussBridge(ctx, -222, -164);

  // =========================================================================
  // 3. Densified Skyline: 5 High-Rises + 17 Upgraded Mid-Rises/Warehouses
  // =========================================================================
  HIGH_RISE_SPECS.forEach((spec) => buildHighRise(ctx, collector, rng, spec));
  SUPPORT_BLOCKS.forEach((b) => buildSupportBlock(ctx, collector, rng, b));

  // =========================================================================
  // 4. Instanced Architectural Details (7 draw calls total, collapse-tracked)
  // =========================================================================
  const cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 10);
  ownedGeoms.push(cylGeo);

  const winDarkMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0.5,
    roughness: 0.08,
    envMapIntensity: 2.2
  });
  const winLitWarmMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffdf9e,
    emissiveIntensity: 0.82,
    roughness: 0.14,
    metalness: 0.25,
    envMapIntensity: 1.4
  });
  const winLitCoolMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xd8eeff,
    emissiveIntensity: 0.72,
    roughness: 0.14,
    metalness: 0.25,
    envMapIntensity: 1.4
  });
  const spandrelMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.82,
    metalness: 0.14,
    envMapIntensity: 0.85
  });
  const mullionMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.42,
    metalness: 0.62,
    envMapIntensity: 1.1
  });
  const hvacMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.76,
    metalness: 0.26,
    envMapIntensity: 0.85
  });
  const mastMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.68,
    metalness: 0.35,
    envMapIntensity: 0.9
  });
  ownedMats.push(winDarkMat, winLitWarmMat, winLitCoolMat, spandrelMat, mullionMat, hvacMat, mastMat);

  const detailSpecs = [
    ['winDark', unitBoxGeo, winDarkMat, 'urban_detail_win_dark'],
    ['winLitWarm', unitBoxGeo, winLitWarmMat, 'urban_detail_win_lit_warm'],
    ['winLitCool', unitBoxGeo, winLitCoolMat, 'urban_detail_win_lit_cool'],
    ['spandrel', unitBoxGeo, spandrelMat, 'urban_detail_spandrels'],
    ['mullion', unitBoxGeo, mullionMat, 'urban_detail_mullions'],
    ['hvac', unitBoxGeo, hvacMat, 'urban_detail_hvac'],
    ['mast', cylGeo, mastMat, 'urban_detail_masts']
  ];

  const detailMeshes = [];
  const detailByStructure = new Map();
  const collapsedState = new Map();
  const zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);

  detailSpecs.forEach(([key, geo, mat, meshName]) => {
    const items = collector.buckets[key];
    if (!items || items.length === 0) return;
    const im = new THREE.InstancedMesh(geo, mat, items.length);
    im.name = meshName;
    im.castShadow = false;
    im.receiveShadow = key === 'spandrel' || key === 'hvac';
    im.frustumCulled = false;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      im.setMatrixAt(i, it.matrix);
      im.setColorAt(i, it.color);
      let list = detailByStructure.get(it.sid);
      if (!list) {
        list = [];
        detailByStructure.set(it.sid, list);
      }
      list.push({ mesh: im, index: i, matrix: it.matrix });
    }
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    group.add(im);
    detailMeshes.push(im);
  });

  function syncCollapsedDetails(forceRestore = false) {
    const dirtyMeshes = new Set();
    detailByStructure.forEach((entries, sid) => {
      const st = ctx.structures.get(sid);
      const shouldHide = forceRestore ? false : (!st || st.collapsed || st.aliveCount === 0);
      const prev = collapsedState.get(sid) === true;
      if (!forceRestore && shouldHide === prev) return;
      collapsedState.set(sid, shouldHide);
      for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        entry.mesh.setMatrixAt(entry.index, shouldHide ? zeroMat : entry.matrix);
        dirtyMeshes.add(entry.mesh);
      }
    });
    dirtyMeshes.forEach((m) => {
      m.instanceMatrix.needsUpdate = true;
    });
  }

  // =========================================================================
  // 5. Instanced Street Furniture: 60 lamps, 16 traffic lights, 24 power poles
  // =========================================================================
  const streetProps = [];
  const lampXs = [-320, -280, -240, -196, -152, -120, -84, -44, -12, 24, 68, 120, 168, 224, 280];
  for (let i = 0; i < 60; i++) {
    const row = Math.floor(i / 15);
    const col = i % 15;
    let x = lampXs[col];
    let z = row === 0 ? -9 : row === 1 ? 9 : row === 2 ? -98 : -214;
    if (row >= 2 && x > -12) x = -335 + col * 21;
    streetProps.push({
      id: i,
      kind: 'lamp',
      slot: i,
      x,
      y: ctx.getHeight(x, z) + (isOnSidewalkBlock(x, z) ? SIDEWALK_H : 0),
      z,
      yaw: row % 2 === 0 ? 0 : Math.PI,
      tiltX: 0,
      tiltZ: 0,
      snapped: false,
      lit: true
    });
  }

  // 16 traffic lights at urban intersections
  const inter = [[-106, -106], [-222, -106], [-106, -222], [-222, -222]];
  inter.forEach(([ix, iz], gi) => {
    [[-8, -8], [8, -8], [-8, 8], [8, 8]].forEach(([ox, oz], ci) => {
      const slot = gi * 4 + ci;
      const sx = ix + ox;
      const sz = iz + oz;
      streetProps.push({
        id: 60 + slot,
        kind: 'signal',
        slot,
        x: sx,
        y: ctx.getHeight(sx, sz) + (isOnSidewalkBlock(sx, sz) ? SIDEWALK_H : 0),
        z: sz,
        yaw: ci * (Math.PI * 0.5),
        tiltX: 0,
        tiltZ: 0,
        snapped: false,
        lit: true
      });
    });
  });

  // 24 wooden utility power poles along outer urban avenue & substation feeder
  for (let i = 0; i < 24; i++) {
    const x = i < 12 ? -338 + i * 28 : -276 + (i - 12) * 23;
    const z = i < 12 ? -10 : -58;
    streetProps.push({
      id: 76 + i,
      kind: 'pole',
      slot: i,
      x,
      y: ctx.getHeight(x, z) + (isOnSidewalkBlock(x, z) ? SIDEWALK_H : 0),
      z,
      yaw: 0,
      tiltX: 0,
      tiltZ: 0,
      snapped: false,
      lit: false
    });
  }

  const poleSteelMat = getMat('steel_dark', { roughness: 0.48, metalness: 0.72 });
  const poleWoodMat = getMat('tree_bark', { roughness: 0.92, metalness: 0.04 });
  const lampGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffebb8,
    emissive: 0xffcc66,
    emissiveIntensity: 1.4,
    roughness: 0.3
  });
  const sigGlowMat = new THREE.MeshStandardMaterial({
    color: 0x33dd66,
    emissive: 0x22cc55,
    emissiveIntensity: 1.2,
    roughness: 0.3
  });
  ownedMats.push(lampGlowMat, sigGlowMat);

  const lampGeo = new THREE.CylinderGeometry(0.11, 0.16, 6.2, 6);
  lampGeo.translate(0, 3.1, 0);
  const bulbGeo = new THREE.BoxGeometry(0.95, 0.24, 0.45);
  bulbGeo.translate(0, 6.25, 0.45);
  const sigGeo = new THREE.CylinderGeometry(0.1, 0.13, 4.8, 6);
  sigGeo.translate(0, 2.4, 0);
  const sigHeadGeo = new THREE.BoxGeometry(0.45, 1.05, 0.35);
  sigHeadGeo.translate(0, 4.65, 0.2);
  const woodGeo = new THREE.CylinderGeometry(0.16, 0.22, 8.2, 7);
  woodGeo.translate(0, 4.1, 0);
  ownedGeoms.push(lampGeo, bulbGeo, sigGeo, sigHeadGeo, woodGeo);

  const lampInst = new THREE.InstancedMesh(lampGeo, poleSteelMat, 60);
  const bulbInst = new THREE.InstancedMesh(bulbGeo, lampGlowMat, 60);
  const sigInst = new THREE.InstancedMesh(sigGeo, poleSteelMat, 16);
  const sigHeadInst = new THREE.InstancedMesh(sigHeadGeo, sigGlowMat, 16);
  const woodInst = new THREE.InstancedMesh(woodGeo, poleWoodMat, 24);
  [lampInst, bulbInst, sigInst, sigHeadInst, woodInst].forEach((m) => {
    m.castShadow = false;
    m.receiveShadow = true;
    m.frustumCulled = false;
    group.add(m);
  });

  function updateStreetPropInstances() {
    for (let i = 0; i < streetProps.length; i++) {
      const p = streetProps[i];
      p.y = ctx.getHeight(p.x, p.z) + (isOnSidewalkBlock(p.x, p.z) ? SIDEWALK_H : 0);
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.tiltX, p.yaw, p.tiltZ);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      if (p.kind === 'lamp') {
        lampInst.setMatrixAt(p.slot, dummy.matrix);
        bulbInst.setMatrixAt(p.slot, dummy.matrix);
      } else if (p.kind === 'signal') {
        sigInst.setMatrixAt(p.slot, dummy.matrix);
        sigHeadInst.setMatrixAt(p.slot, dummy.matrix);
      } else if (p.kind === 'pole') {
        woodInst.setMatrixAt(p.slot, dummy.matrix);
      }
    }
    lampInst.instanceMatrix.needsUpdate = true;
    bulbInst.instanceMatrix.needsUpdate = true;
    sigInst.instanceMatrix.needsUpdate = true;
    sigHeadInst.instanceMatrix.needsUpdate = true;
    woodInst.instanceMatrix.needsUpdate = true;
  }

  function setBlackout(isBlackout) {
    lampGlowMat.emissiveIntensity = isBlackout ? 0.0 : 1.4;
    sigGlowMat.emissiveIntensity = isBlackout ? 0.0 : 1.2;
    lampGlowMat.color.setHex(isBlackout ? 0x3b3d40 : 0xffebb8);
    sigGlowMat.color.setHex(isBlackout ? 0x222528 : 0x33dd66);

    // Sub-HDR lit building windows drop cleanly to zero on substation blackout
    winLitWarmMat.emissiveIntensity = isBlackout ? 0.0 : 0.82;
    winLitCoolMat.emissiveIntensity = isBlackout ? 0.0 : 0.72;
    winLitWarmMat.color.setHex(isBlackout ? 0x20262e : 0xffffff);
    winLitCoolMat.color.setHex(isBlackout ? 0x1d232b : 0xffffff);

    for (let i = 0; i < streetProps.length; i++) {
      streetProps[i].lit = !isBlackout && !streetProps[i].snapped;
    }
  }

  updateStreetPropInstances();

  // =========================================================================
  // 6. 24 Parked Civilian Vehicles via createCivVehiclePool
  // =========================================================================
  const specsWithY = CIV_SPECS.map((s, idx) => ({
    id: `civ_${idx}`,
    ...s,
    y: ctx.getHeight(s.x, s.z) + (isOnSidewalkBlock(s.x, s.z) ? SIDEWALK_H + 0.02 : 0.05)
  }));
  const civPool = createCivVehiclePool(scene, textureLib, specsWithY);
  const civVehicles = Array.isArray(civPool?.vehicles)
    ? civPool.vehicles
    : Array.isArray(civPool?.civVehicles)
      ? civPool.civVehicles
      : specsWithY.map((s) => ({
        ...s,
        vx: 0, vy: 0, vz: 0, rx: 0, ry: s.yaw, rz: 0, avx: 0, avy: 0, avz: 0,
        sx: 1, sy: 1, sz: 1, hp: 1.0, crushed: false, charred: false,
        glassBroken: false, burning: false, cookedOff: false, settled: true, active: false
      }));

  function updateCivVehicleInstances() {
    if (civPool && typeof civPool.setAllFromRecords === 'function') {
      civPool.setAllFromRecords(civVehicles);
    } else if (civPool && typeof civPool.updateInstances === 'function') {
      civPool.updateInstances();
    } else if (civPool && typeof civPool.update === 'function') {
      civPool.update(0);
    }
  }

  function reset() {
    for (let i = 0; i < streetProps.length; i++) {
      const p = streetProps[i];
      p.tiltX = 0;
      p.tiltZ = 0;
      p.snapped = false;
      p.lit = p.kind !== 'pole';
      p.y = ctx.getHeight(p.x, p.z) + (isOnSidewalkBlock(p.x, p.z) ? SIDEWALK_H : 0);
    }
    setBlackout(false);
    updateStreetPropInstances();
    syncCollapsedDetails(true);

    if (civPool && typeof civPool.reset === 'function') {
      civPool.reset();
    } else {
      civVehicles.forEach((c, idx) => {
        const s = specsWithY[idx];
        if (!s) return;
        c.x = s.x;
        c.y = ctx.getHeight(s.x, s.z) + (isOnSidewalkBlock(s.x, s.z) ? SIDEWALK_H + 0.02 : 0.05);
        c.z = s.z;
        c.vx = c.vy = c.vz = c.rx = c.rz = c.avx = c.avy = c.avz = 0;
        c.ry = s.yaw;
        c.sx = c.sy = c.sz = 1;
        c.hp = 1.0;
        c.crushed = c.charred = c.glassBroken = c.burning = c.cookedOff = c.active = false;
        c.settled = true;
      });
    }
    updateCivVehicleInstances();
  }

  function update() {
    syncCollapsedDetails(false);
  }

  function dispose() {
    ownedGeoms.forEach((g) => g.dispose());
    ownedMats.forEach((m) => m.dispose());
    ownedTextures.forEach((t) => t.dispose());
    if (civPool && typeof civPool.dispose === 'function') civPool.dispose();
    if (group.parent) group.parent.remove(group);
  }

  return {
    group,
    streetProps,
    updateStreetPropInstances,
    setBlackout,
    civPool,
    civVehicles,
    updateCivVehicleInstances,
    update,
    reset,
    dispose
  };
}
