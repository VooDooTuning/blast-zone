/* Blast Zone v4 — Armor & Vehicle Bay District */
import * as THREE from 'three';
import { createAbrams } from '../models/abrams.js';
import { createT72 } from '../models/t72.js';
import { createBMP2 } from '../models/bmp2.js';
import { createMilTruck } from '../models/truck.js';

function normalizeVehicleResult(res, fallbackId, vehicleClass, x, y, z, yawRad, textureLib) {
  const root = res?.group || res?.root || res?.mesh || res;
  const hullGroup = res?.hullGroup || res?.hull || root;
  const turretGroup = res?.turretGroup || res?.turret || null;
  const yawGroup = res?.yawGroup || turretGroup || null;
  const pitchGroup = res?.pitchGroup || res?.barrelGroup || res?.gun || null;
  const muzzlePoint = res?.muzzlePoint || res?.muzzle || null;

  if (root && root.position) {
    root.position.set(x, y, z);
    root.rotation.y = yawRad;
  }

  return {
    id: fallbackId,
    structureId: fallbackId,
    vehicleClass,
    x,
    y,
    z,
    yawRad,
    baseY: y,
    baseYaw: yawRad,
    hp: 1.0,
    alive: true,
    destroyed: false,
    turretTossed: false,
    burning: false,
    rootGroup: root,
    hullGroup,
    turretGroup,
    yawGroup,
    pitchGroup,
    muzzlePoint,
    raw: res,
    elemIds: []
  };
}

function createRhaPlateStand(ctx, sid, name, cx, cz, thicknessMm, texKeyStand, yaw = 0) {
  const gy = ctx.getHeight(cx, cz);
  const plateThicknessM = Math.max(0.18, thicknessMm / 1000);
  ctx.registerStructure(sid, {
    id: sid,
    name,
    zone: 'armor',
    center: { x: cx, y: gy + 1.8, z: cz },
    pancakeCollapse: false
  });

  // Heavy concrete base plinth
  ctx.addElement({
    structureId: sid,
    zone: 'armor',
    mat: 'concrete',
    texKey: texKeyStand,
    role: 'slab',
    x: cx,
    y: gy + 0.35,
    z: cz,
    sx: 4.8,
    sy: 0.7,
    sz: 3.4,
    gy: 0,
    anchored: true,
    color: 0x8f8c84
  });

  // Rear diagonal steel gussets / supports
  [-1.6, 1.6].forEach((ox) => {
    ctx.addElement({
      structureId: sid,
      zone: 'armor',
      mat: 'steel',
      texKey: 'steel_dark',
      role: 'column',
      x: cx + ox,
      y: gy + 1.45,
      z: cz - 0.9,
      sx: 0.28,
      sy: 2.1,
      sz: 0.38,
      gy: 0,
      rotX: -0.35,
      anchored: true,
      color: 0x454c54
    });
  });

  // Actual RHA armor test plate
  ctx.addElement({
    structureId: sid,
    zone: 'armor',
    mat: 'rha',
    texKey: 'steel_dark',
    role: 'armor',
    x: cx,
    y: gy + 1.95,
    z: cz,
    sx: 3.6,
    sy: 2.5,
    sz: plateThicknessM,
    gy: 1,
    rotY: yaw,
    anchored: true,
    losThicknessMm: thicknessMm,
    color: 0x3b4441
  });

  // Yellow range marker top cap
  ctx.addElement({
    structureId: sid,
    zone: 'armor',
    mat: 'steel',
    texKey: 'steel_dark',
    role: 'trim',
    x: cx,
    y: gy + 3.28,
    z: cz,
    sx: 3.6,
    sy: 0.16,
    sz: plateThicknessM + 0.08,
    gy: 1,
    color: 0xc29b2e
  });
}

function createPillbox(ctx, cx, cz) {
  const sid = 'armor_pillbox';
  const gy = ctx.getHeight(cx, cz);
  ctx.registerStructure(sid, {
    id: sid,
    name: 'RC Fighting Pillbox',
    zone: 'armor',
    center: { x: cx, y: gy + 1.6, z: cz },
    pancakeCollapse: false
  });

  // Foundation slab
  ctx.addElement({
    structureId: sid, zone: 'armor', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'slab',
    x: cx, y: gy + 0.25, z: cz, sx: 10.6, sy: 0.5, sz: 8.6, gy: 0, anchored: true, color: 0x7e807d
  });

  // Thick walls with front embrasure slit facing South (+Z)
  ctx.addElement({
    structureId: sid, zone: 'armor', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
    x: cx - 3.3, y: gy + 1.75, z: cz + 3.1, sx: 3.2, sy: 2.5, sz: 1.2, gy: 0, anchored: true, losThicknessMm: 420, color: 0x7f827d
  });
  ctx.addElement({
    structureId: sid, zone: 'armor', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
    x: cx + 3.3, y: gy + 1.75, z: cz + 3.1, sx: 3.2, sy: 2.5, sz: 1.2, gy: 0, anchored: true, losThicknessMm: 420, color: 0x7f827d
  });
  // Lower embrasure apron
  ctx.addElement({
    structureId: sid, zone: 'armor', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
    x: cx, y: gy + 1.05, z: cz + 3.1, sx: 3.4, sy: 1.1, sz: 1.2, gy: 0, anchored: true, losThicknessMm: 420, color: 0x7a7d78
  });
  // Upper embrasure lintel
  ctx.addElement({
    structureId: sid, zone: 'armor', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
    x: cx, y: gy + 2.6, z: cz + 3.1, sx: 3.4, sy: 0.8, sz: 1.2, gy: 0, anchored: true, losThicknessMm: 420, color: 0x7a7d78
  });

  // Side walls & rear wall
  ctx.addElement({
    structureId: sid, zone: 'armor', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
    x: cx - 4.3, y: gy + 1.75, z: cz, sx: 1.2, sy: 2.5, sz: 5.0, gy: 0, anchored: true, losThicknessMm: 420, color: 0x7f827d
  });
  ctx.addElement({
    structureId: sid, zone: 'armor', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
    x: cx + 4.3, y: gy + 1.75, z: cz, sx: 1.2, sy: 2.5, sz: 5.0, gy: 0, anchored: true, losThicknessMm: 420, color: 0x7f827d
  });
  ctx.addElement({
    structureId: sid, zone: 'armor', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
    x: cx - 1.7, y: gy + 1.75, z: cz - 3.1, sx: 5.8, sy: 2.5, sz: 1.2, gy: 0, anchored: true, losThicknessMm: 320, color: 0x7c7f7a
  });

  // Heavy overhanging RC roof slab
  ctx.addElement({
    structureId: sid, zone: 'armor', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'roof',
    x: cx, y: gy + 3.35, z: cz, sx: 11.4, sy: 0.9, sz: 9.2, gy: 1, losThicknessMm: 460, color: 0x787b76
  });

  // Rear blast baffle wall
  ctx.addElement({
    structureId: sid, zone: 'armor', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
    x: cx + 2.6, y: gy + 1.5, z: cz - 5.2, sx: 4.8, sy: 2.5, sz: 0.85, gy: 0, anchored: true, color: 0x80837e
  });

  // Interior ammo crate (cook-off capable)
  ctx.addElement({
    structureId: sid, zone: 'armor', mat: 'ammo', texKey: 'armor_od', role: 'ammo',
    x: cx - 1.2, y: gy + 1.0, z: cz + 0.2, sx: 1.8, sy: 1.0, sz: 1.2, gy: 0, flammable: true, color: 0x57633b
  });
}

export function buildArmorBay(scene, ctx, textureLib) {
  const group = new THREE.Group();
  group.name = 'armor_bay_district';
  scene.add(group);

  const ownedGeoms = [];
  const ownedMats = [];
  const ownedTex = [];
  const targetVehicles = [];

  const getMat = (key, overrides) => {
    if (textureLib && typeof textureLib.getMaterial === 'function') {
      return textureLib.getMaterial(key, overrides || {});
    }
    return new THREE.MeshStandardMaterial({
      color: overrides?.color ?? 0x8c8a80,
      roughness: overrides?.roughness ?? 0.86,
      metalness: overrides?.metalness ?? 0.08
    });
  };

  const makeTiledConcreteMat = (repX, repY) => {
    const baseMat = textureLib?.materials?.concrete_slab;
    if (baseMat && baseMat.map) {
      const m = baseMat.clone();
      ['map', 'normalMap', 'roughnessMap'].forEach((prop) => {
        if (m[prop]) {
          const cloned = m[prop].clone();
          cloned.wrapS = THREE.RepeatWrapping;
          cloned.wrapT = THREE.RepeatWrapping;
          cloned.repeat.set(repX, repY);
          cloned.needsUpdate = true;
          m[prop] = cloned;
          ownedTex.push(cloned);
        }
      });
      m.color.setHex(0x6c6a64);
      m.roughness = 0.94;
      m.metalness = 0.03;
      m.envMapIntensity = 0.45;
      m.needsUpdate = true;
      ownedMats.push(m);
      return m;
    }
    const fallback = new THREE.MeshStandardMaterial({
      color: 0x6c6a64,
      roughness: 0.94,
      metalness: 0.03,
      envMapIntensity: 0.45
    });
    ownedMats.push(fallback);
    return fallback;
  };

  const mulberry32 = (seed) => {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  // Pad world dimensions & center
  const padCX = -165;
  const padCZ = 160;
  const padW = 108;
  const padD = 130;

  const createPadDecalTexture = (spots) => {
    const W = 1024;
    const H = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const c = canvas.getContext('2d');
    const rng = mulberry32(41029);

    const w2c = (wx, wz) => [
      ((wx - (padCX - padW * 0.5)) / padW) * W,
      ((wz - (padCZ - padD * 0.5)) / padD) * H
    ];

    c.clearRect(0, 0, W, H);

    // 1. Subtle weathered expansion joint lines & slab tone variation
    const cols = 14;
    const rows = 16;
    const cw = W / cols;
    const ch = H / rows;
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const shade = rng();
        if (shade < 0.4) {
          c.fillStyle = `rgba(38,34,29,${(0.03 + rng() * 0.06).toFixed(3)})`;
          c.fillRect(col * cw, r * ch, cw, ch);
        } else if (shade > 0.72) {
          c.fillStyle = `rgba(116,106,86,${(0.03 + rng() * 0.05).toFixed(3)})`;
          c.fillRect(col * cw, r * ch, cw, ch);
        }
      }
    }

    c.strokeStyle = 'rgba(28,25,21,0.34)';
    c.lineWidth = 1.6;
    for (let col = 1; col < cols; col++) {
      c.beginPath();
      c.moveTo(col * cw, 0);
      c.lineTo(col * cw, H);
      c.stroke();
    }
    for (let r = 1; r < rows; r++) {
      c.beginPath();
      c.moveTo(0, r * ch);
      c.lineTo(W, r * ch);
      c.stroke();
    }

    // 2. Subtle soot / windblown desert dust patches
    for (let i = 0; i < 65; i++) {
      const px = rng() * W;
      const py = rng() * H;
      const rad = 28 + rng() * 96;
      const isDust = rng() > 0.42;
      const grad = c.createRadialGradient(px, py, rad * 0.08, px, py, rad);
      if (isDust) {
        grad.addColorStop(0, `rgba(138,118,86,${(0.08 + rng() * 0.08).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(138,118,86,0)');
      } else {
        grad.addColorStop(0, `rgba(22,20,18,${(0.09 + rng() * 0.11).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(22,20,18,0)');
      }
      c.fillStyle = grad;
      c.beginPath();
      c.arc(px, py, rad, 0, Math.PI * 2);
      c.fill();
    }

    // 3. Faded tactical range / stall markings & distance ticks
    c.save();
    c.strokeStyle = 'rgba(198,176,102,0.30)';
    c.lineWidth = 3.2;
    c.setLineDash([14, 10]);
    for (const wx of [-125, -145, -165, -185, -205]) {
      const [x0, y0] = w2c(wx, 105);
      const [x1, y1] = w2c(wx, 218);
      c.beginPath();
      c.moveTo(x0, y0);
      c.lineTo(x1, y1);
      c.stroke();
    }
    c.setLineDash([]);

    // Range distance ticks running E-W (facing firing line at X=-54)
    c.strokeStyle = 'rgba(212,206,190,0.28)';
    c.lineWidth = 2.4;
    for (let wx = -120; wx >= -210; wx -= 15) {
      const [tx, ty0] = w2c(wx, 102);
      const [, ty1] = w2c(wx, 108);
      c.beginPath();
      c.moveTo(tx, ty0);
      c.lineTo(tx, ty1);
      c.stroke();

      const [, by0] = w2c(wx, 215);
      const [, by1] = w2c(wx, 221);
      c.beginPath();
      c.moveTo(tx, by0);
      c.lineTo(tx, by1);
      c.stroke();
    }
    c.restore();

    // Faded painted bay outlines under key vehicle spots
    spots.forEach((s) => {
      const [sx, sy] = w2c(s.x, s.z);
      const bw = (s.w / padW) * W * 1.28;
      const bd = (s.l / padD) * H * 1.28;
      c.save();
      c.translate(sx, sy);
      c.rotate(-s.yaw);
      c.strokeStyle = 'rgba(205,186,118,0.25)';
      c.lineWidth = 2.4;
      c.strokeRect(-bw * 0.5, -bd * 0.5, bw, bd);
      c.restore();
    });

    // 4. Curved approach track/tire marks across pad
    const drawTrackPair = (wx0, wz0, wx1, wz1, gaugeM, widthPx, alpha, isTracked) => {
      const [x0, y0] = w2c(wx0, wz0);
      const [x1, y1] = w2c(wx1, wz1);
      const dx = x1 - x0;
      const dy = y1 - y0;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const halfG = ((gaugeM * 0.5) / padW) * W;

      for (const side of [-1, 1]) {
        const ox = nx * halfG * side;
        const oy = ny * halfG * side;
        c.save();
        c.strokeStyle = `rgba(22,20,18,${alpha.toFixed(3)})`;
        c.lineWidth = widthPx;
        c.lineCap = 'round';
        if (isTracked) c.setLineDash([7, 5]);
        c.beginPath();
        c.moveTo(x0 + ox, y0 + oy);
        c.quadraticCurveTo(
          (x0 + x1) * 0.5 + ox + (rng() - 0.5) * 18,
          (y0 + y1) * 0.5 + oy + (rng() - 0.5) * 18,
          x1 + ox,
          y1 + oy
        );
        c.stroke();
        c.restore();
      }
    };

    // Heavy armored approach trails from East edge toward parked vehicles
    drawTrackPair(-112, 146, -146, 154, 2.8, 7.5, 0.34, true);
    drawTrackPair(-112, 152, -134, 160, 2.7, 7.2, 0.32, true);
    drawTrackPair(-112, 120, -178, 128, 2.5, 6.0, 0.26, true);
    drawTrackPair(-122, 168, -192, 162, 2.5, 6.0, 0.25, true);
    drawTrackPair(-140, 182, -210, 192, 2.7, 7.0, 0.28, true);
    // Truck tire lanes along South apron
    drawTrackPair(-112, 212, -175, 218, 2.0, 4.2, 0.24, false);
    drawTrackPair(-112, 200, -185, 206, 2.0, 3.8, 0.18, false);

    // 5. Short straight track grooves & dark oil/grease stains under every vehicle spot
    spots.forEach((s) => {
      const [sx, sy] = w2c(s.x, s.z);
      const trackHalf = ((s.w * 0.38) / padW) * W;
      const trackLen = ((s.l * 0.72) / padD) * H;
      const barW = s.isTracked ? 7.2 : 4.2;

      c.save();
      c.translate(sx, sy);
      c.rotate(-s.yaw);

      // Footprint track/tire scuffs
      c.fillStyle = s.isTracked ? 'rgba(18,16,14,0.34)' : 'rgba(20,18,16,0.26)';
      c.fillRect(-trackHalf - barW * 0.5, -trackLen * 0.55, barW, trackLen * 1.1);
      c.fillRect(trackHalf - barW * 0.5, -trackLen * 0.55, barW, trackLen * 1.1);

      // Oil / hydraulic grease drip stains under engine/hull
      const stainCount = s.isTracked ? 3 : 2;
      for (let i = 0; i < stainCount; i++) {
        const ox = (rng() - 0.5) * trackHalf * 0.9;
        const oy = (rng() - 0.5) * trackLen * 0.5;
        const rx = 10 + rng() * 14;
        const grad = c.createRadialGradient(ox, oy, rx * 0.12, ox, oy, rx);
        grad.addColorStop(0, `rgba(14,12,10,${(0.42 + rng() * 0.20).toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(26,22,18,${(0.24 + rng() * 0.12).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(26,22,18,0)');
        c.fillStyle = grad;
        c.beginPath();
        c.ellipse(ox, oy, rx, rx * (0.75 + rng() * 0.5), rng() * Math.PI, 0, Math.PI * 2);
        c.fill();
      }
      c.restore();
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    ownedTex.push(tex);
    return tex;
  };

  // Firing line concrete apron & target bay pad (cloned world-scale tiled concrete)
  const firingPadMat = makeTiledConcreteMat(4, 6);
  const padGeo = new THREE.BoxGeometry(28, 0.22, 46);
  const firingPad = new THREE.Mesh(padGeo, firingPadMat);
  const py = ctx.getHeight(-54, 160);
  firingPad.position.set(-54, py + 0.08, 160);
  firingPad.receiveShadow = true;
  group.add(firingPad);
  ownedGeoms.push(padGeo);

  // Target concrete deck apron around target range
  const targetPadMat = makeTiledConcreteMat(14, 16);
  const tPadGeo = new THREE.BoxGeometry(padW, 0.16, padD);
  const tPad = new THREE.Mesh(tPadGeo, targetPadMat);
  const tPadBaseY = ctx.getHeight(padCX, padCZ);
  tPad.position.set(padCX, tPadBaseY + 0.05, padCZ);
  tPad.receiveShadow = true;
  group.add(tPad);
  ownedGeoms.push(tPadGeo);

  // Procedural decal overlay for tracks, oil stains, joint lines & range markings
  const decalSpots = [
    { x: -146, z: 154, yaw: 0.32, w: 3.7, l: 8.2, isTracked: true },
    { x: -134, z: 160, yaw: -0.22, w: 3.5, l: 7.0, isTracked: true },
    { x: -210, z: 192, yaw: -0.35, w: 3.5, l: 7.0, isTracked: true },
    { x: -178, z: 128, yaw: 0.15, w: 3.15, l: 6.7, isTracked: true },
    { x: -192, z: 162, yaw: -0.18, w: 3.15, l: 6.7, isTracked: true },
    { x: -118, z: 212, yaw: 0.08, w: 2.5, l: 7.6, isTracked: false },
    { x: -140, z: 216, yaw: -0.05, w: 2.5, l: 7.6, isTracked: false },
    { x: -162, z: 218, yaw: 0.12, w: 2.5, l: 7.6, isTracked: false }
  ];
  const decalTex = createPadDecalTexture(decalSpots);
  const decalGeo = new THREE.PlaneGeometry(padW, padD);
  decalGeo.rotateX(-Math.PI / 2);
  const decalMat = new THREE.MeshStandardMaterial({
    map: decalTex,
    transparent: true,
    depthWrite: false,
    roughness: 0.96,
    metalness: 0.02,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const decalMesh = new THREE.Mesh(decalGeo, decalMat);
  decalMesh.name = 'armor_pad_decal';
  decalMesh.position.set(padCX, tPadBaseY + 0.145, padCZ);
  decalMesh.receiveShadow = true;
  group.add(decalMesh);
  ownedGeoms.push(decalGeo);
  ownedMats.push(decalMat);

  // Dragon's teeth anti-tank line (concrete tetrahedra)
  const dtGeo = new THREE.ConeGeometry(1.15, 1.85, 4);
  dtGeo.rotateY(Math.PI / 4);
  const dtMat = getMat('concrete_slab', { roughness: 0.92, metalness: 0.04 });
  const dtCount = 14;
  const dtInst = new THREE.InstancedMesh(dtGeo, dtMat, dtCount);
  dtInst.name = 'dragons_teeth';
  dtInst.castShadow = true;
  dtInst.receiveShadow = true;
  const dummy = new THREE.Object3D();
  for (let i = 0; i < dtCount; i++) {
    const x = -112 - i * 8.5;
    const z = 96 + (i % 2) * 3.2;
    dummy.position.set(x, ctx.getHeight(x, z) + 0.88, z);
    dummy.rotation.set(0, (i % 2) * 0.2, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    dtInst.setMatrixAt(i, dummy.matrix);
  }
  dtInst.instanceMatrix.needsUpdate = true;
  group.add(dtInst);
  ownedGeoms.push(dtGeo);

  // Concrete revetment walls flanking target vehicles
  const revId = 'armor_revetments';
  ctx.registerStructure(revId, {
    id: revId,
    name: 'Concrete Revetment Walls',
    zone: 'armor',
    center: { x: -165, y: 2.0, z: 165 },
    pancakeCollapse: false
  });
  [
    [-128, 152, 1.2, 2.8, 14],
    [-128, 184, 1.2, 2.8, 14],
    [-232, 172, 1.4, 3.2, 24],
    [-186, 206, 16, 2.6, 1.2]
  ].forEach(([rx, rz, sx, sy, sz]) => {
    const gy = ctx.getHeight(rx, rz);
    ctx.addElement({
      structureId: revId, zone: 'armor', mat: 'concrete', texKey: 'rc_bunker', role: 'wall',
      x: rx, y: gy + sy * 0.5, z: rz, sx, sy, sz, gy: 0, anchored: true, color: 0x8e8d84
    });
  });

  // 3× RHA armor test plates on stands
  createRhaPlateStand(ctx, 'armor_plate_100', '100 mm RHA Plate', -120, 118, 100, 'concrete_slab', 0.08);
  createRhaPlateStand(ctx, 'armor_plate_250', '250 mm RHA Plate', -150, 108, 250, 'concrete_slab', 0.0);
  createRhaPlateStand(ctx, 'armor_plate_400', '400 mm RHA Plate', -180, 118, 400, 'concrete_slab', -0.08);

  // Reinforced concrete pillbox at (-150, 82)
  createPillbox(ctx, -150, 82);

  // Helper to attach vehicle and register target metadata
  function registerVehicle(v, structureName, elemPosSize) {
    if (v.rootGroup) group.add(v.rootGroup);
    ctx.registerStructure(v.id, {
      id: v.id,
      name: structureName,
      zone: 'armor',
      vehicleClass: v.vehicleClass,
      facingYawRad: v.yawRad,
      center: { x: v.x, y: v.y + 1.4, z: v.z },
      pancakeCollapse: false
    });
    // Invisible or lightweight hitbox proxy element kept in elements so raycasts/occlusion know about it
    const e = ctx.addElement({
      structureId: v.id,
      zone: 'armor',
      mat: v.vehicleClass === 'truck_mil' ? 'timber' : 'rha',
      texKey: 'armor_od',
      role: 'vehicle_proxy',
      x: v.x,
      y: v.y + elemPosSize[1] * 0.5,
      z: v.z,
      sx: elemPosSize[0],
      sy: elemPosSize[1],
      sz: elemPosSize[2],
      gy: 0,
      anchored: true,
      losThicknessMm: v.vehicleClass.startsWith('mbt') ? 450 : v.vehicleClass === 'ifv_bmp' ? 38 : 6,
      visible: false
    });
    v.elemIds.push(e.id);
    targetVehicles.push(v);
    return v;
  }

  // Playable/firing M1A2 Abrams at (-54, 160) facing West (-X: forward is +Z so yaw = -PI/2)
  const playerY = ctx.getHeight(-54, 160) + 0.19;
  const playerRaw = createAbrams(textureLib, { isPlayerTurret: true, colorVariant: 'tan' });
  const playerRoot = playerRaw?.group || playerRaw?.root || playerRaw?.mesh || playerRaw;
  if (playerRoot && playerRoot.position) {
    playerRoot.position.set(-54, playerY, 160);
    playerRoot.rotation.y = -Math.PI * 0.5; // face West toward Armor Bay targets
    group.add(playerRoot);
  }

  const playerTurretGroup = playerRaw?.turretGroup || playerRaw?.turret || playerRaw?.yawGroup || null;
  const playerPitchGroup = playerRaw?.gunGroup || playerRaw?.pitchGroup || playerRaw?.barrelGroup || null;
  const playerMuzzle = playerRaw?.muzzleAnchor || playerRaw?.muzzlePoint || playerRaw?.muzzle || null;

  const turret = {
    baseMesh: playerRoot,
    yawGroup: playerTurretGroup || playerRoot,
    pitchGroup: playerPitchGroup || playerTurretGroup || playerRoot,
    muzzlePoint: playerMuzzle,
    yawRad: 0,
    pitchRad: 0,
    raw: playerRaw,
    setAim(yaw, pitch) {
      this.yawRad = Number(yaw) || 0;
      this.pitchRad = Math.max(-0.18, Math.min(0.4, Number(pitch) || 0));
      if (playerRaw && typeof playerRaw.setAim === 'function') {
        playerRaw.setAim(this.yawRad, this.pitchRad);
      } else {
        if (playerTurretGroup && playerTurretGroup !== playerRoot && playerTurretGroup.rotation) {
          playerTurretGroup.rotation.y = this.yawRad;
        }
        if (playerPitchGroup && playerPitchGroup !== playerTurretGroup && playerPitchGroup.rotation) {
          playerPitchGroup.rotation.x = -this.pitchRad;
        }
      }
    },
    getMuzzleWorld() {
      if (playerRaw && typeof playerRaw.getMuzzleWorld === 'function') {
        return playerRaw.getMuzzleWorld();
      }
      const out = new THREE.Vector3();
      if (this.muzzlePoint && typeof this.muzzlePoint.getWorldPosition === 'function') {
        this.muzzlePoint.updateWorldMatrix(true, false);
        this.muzzlePoint.getWorldPosition(out);
        const dir = new THREE.Vector3();
        this.muzzlePoint.getWorldDirection(dir);
        return { pos: out, dir: dir.normalize() };
      }
      const totalYaw = -Math.PI * 0.5 + this.yawRad;
      out.set(
        -54 + Math.sin(totalYaw) * 5.9,
        playerY + 2.35 + Math.sin(this.pitchRad) * 4.5,
        160 + Math.cos(totalYaw) * 5.9
      );
      return { pos: out, dir: new THREE.Vector3(Math.sin(totalYaw), Math.sin(this.pitchRad), Math.cos(totalYaw)).normalize() };
    }
  };

  // Target M1A2 Abrams at (-146, 154) yaw 0.32
  const m1Y = ctx.getHeight(-146, 154) + 0.13;
  const m1 = normalizeVehicleResult(
    createAbrams(textureLib, { isPlayerTurret: false, colorVariant: 'tan' }),
    'armor_mbt_m1a2',
    'mbt_m1a2',
    -146, m1Y, 154, 0.32, textureLib
  );
  registerVehicle(m1, 'Target M1A2 Abrams', [7.8, 2.5, 3.7]);

  // 2× T-72B3 at (-134, 160) yaw -0.22 and (-210, 192) — turretTossOnHullPen: true
  const t72aY = ctx.getHeight(-134, 160) + 0.13;
  const t72a = normalizeVehicleResult(
    createT72(textureLib, { colorVariant: 'od' }),
    'armor_mbt_t72_1',
    'mbt_t72',
    -134, t72aY, 160, -0.22, textureLib
  );
  registerVehicle(t72a, 'T-72B3 MBT #1', [6.9, 2.3, 3.5]);

  const t72bY = ctx.getHeight(-210, 192) + 0.13;
  const t72b = normalizeVehicleResult(
    createT72(textureLib, { colorVariant: 'od' }),
    'armor_mbt_t72_2',
    'mbt_t72',
    -210, t72bY, 192, -0.35, textureLib
  );
  registerVehicle(t72b, 'T-72B3 MBT #2', [6.9, 2.3, 3.5]);

  // 2× BMP-2 at (-178, 128) and (-192, 162)
  const bmp1Y = ctx.getHeight(-178, 128) + 0.13;
  const bmp1 = normalizeVehicleResult(
    createBMP2(textureLib, { colorVariant: 'od' }),
    'armor_ifv_bmp_1',
    'ifv_bmp',
    -178, bmp1Y, 128, 0.15, textureLib
  );
  registerVehicle(bmp1, 'BMP-2 IFV #1', [6.7, 2.4, 3.15]);

  const bmp2Y = ctx.getHeight(-192, 162) + 0.13;
  const bmp2 = normalizeVehicleResult(
    createBMP2(textureLib, { colorVariant: 'od' }),
    'armor_ifv_bmp_2',
    'ifv_bmp',
    -192, bmp2Y, 162, -0.18, textureLib
  );
  registerVehicle(bmp2, 'BMP-2 IFV #2', [6.7, 2.4, 3.15]);

  // 3× Military cargo trucks at (-118, 212), (-140, 216), (-162, 218)
  const truckSpecs = [
    ['armor_truck_1', 'Military Cargo Truck #1', -118, 212, 0.08],
    ['armor_truck_2', 'Military Cargo Truck #2', -140, 216, -0.05],
    ['armor_truck_3', 'Military Cargo Truck #3', -162, 218, 0.12]
  ];
  truckSpecs.forEach(([id, label, tx, tz, yaw]) => {
    const ty = ctx.getHeight(tx, tz) + 0.13;
    const tr = normalizeVehicleResult(
      createMilTruck(textureLib, { colorVariant: 'od' }),
      id,
      'truck_mil',
      tx, ty, tz, yaw, textureLib
    );
    registerVehicle(tr, label, [7.6, 3.1, 2.5]);
  });

  function resetVehicles() {
    targetVehicles.forEach((v) => {
      v.hp = 1.0;
      v.alive = true;
      v.destroyed = false;
      v.turretTossed = false;
      v.burning = false;
      v.y = ctx.getHeight(v.x, v.z) + 0.13;
      if (v.raw && typeof v.raw.reset === 'function') {
        v.raw.reset();
      }
      if (v.rootGroup) {
        v.rootGroup.position.set(v.x, v.y, v.z);
        v.rootGroup.rotation.set(0, v.baseYaw, 0);
      }
      if (v.turretGroup && v.turretGroup.parent !== v.rootGroup && v.rootGroup) {
        v.rootGroup.add(v.turretGroup);
      }
    });
    turret.setAim(0, 0);
  }

  function update() {}

  function reset() {
    resetVehicles();
  }

  function dispose() {
    ownedGeoms.forEach((g) => g.dispose());
    ownedMats.forEach((m) => m.dispose());
    ownedTex.forEach((t) => t.dispose());
    if (group.parent) group.parent.remove(group);
  }

  return {
    group,
    turret,
    targetVehicles,
    resetVehicles,
    update,
    reset,
    dispose
  };
}
