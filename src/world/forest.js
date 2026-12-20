/* Blast Zone v4 — Instanced Wind-Swaying Forest (420 Multi-Tier Trees) + Watchtower & Cabin */
import * as THREE from 'three';

const TOTAL_PINES = 260;
const TOTAL_DECID = 160;
const FOREST_CENTER_X = 180;
const FOREST_CENTER_Z = -180;
const CLEARING_RADIUS = 28;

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

function mergeSimpleGeometries(geoms) {
  let totalVerts = 0;
  let totalIndices = 0;
  const normalized = [];

  for (let i = 0; i < geoms.length; i++) {
    const g = geoms[i].index ? geoms[i].toNonIndexed() : geoms[i].clone();
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) {
      const uvs = new Float32Array(g.attributes.position.count * 2);
      g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    }
    totalVerts += g.attributes.position.count;
    totalIndices += g.attributes.position.count;
    normalized.push(g);
  }

  const pos = new Float32Array(totalVerts * 3);
  const norm = new Float32Array(totalVerts * 3);
  const uv = new Float32Array(totalVerts * 2);
  let vOff = 0;

  for (let i = 0; i < normalized.length; i++) {
    const g = normalized[i];
    const p = g.attributes.position.array;
    const n = g.attributes.normal.array;
    const u = g.attributes.uv.array;
    pos.set(p, vOff * 3);
    norm.set(n, vOff * 3);
    uv.set(u, vOff * 2);
    vOff += g.attributes.position.count;
    g.dispose();
  }

  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.computeBoundingSphere();
  out.computeBoundingBox();
  return out;
}

function makePineTrunkGeo() {
  const g = new THREE.CylinderGeometry(0.11, 0.28, 4.4, 7);
  g.translate(0, 2.2, 0);
  return g;
}

function makePineFoliageGeo() {
  const parts = [];
  const tiers = [
    { r: 2.35, h: 3.1, y: 3.55, rot: 0.0 },
    { r: 1.92, h: 2.8, y: 5.2, rot: 0.45 },
    { r: 1.45, h: 2.5, y: 6.75, rot: 0.9 },
    { r: 0.92, h: 2.2, y: 8.1, rot: 1.3 }
  ];
  for (let i = 0; i < tiers.length; i++) {
    const t = tiers[i];
    const c = new THREE.ConeGeometry(t.r, t.h, 8);
    c.rotateY(t.rot);
    c.translate(0, t.y, 0);
    parts.push(c);
  }
  const merged = mergeSimpleGeometries(parts);
  parts.forEach((p) => p.dispose());
  return merged;
}

function makeDecidTrunkGeo() {
  const trunk = new THREE.CylinderGeometry(0.15, 0.34, 4.2, 7);
  trunk.translate(0, 2.1, 0);
  const b1 = new THREE.CylinderGeometry(0.06, 0.14, 2.2, 5);
  b1.rotateZ(0.55);
  b1.rotateY(0.4);
  b1.translate(0.55, 3.8, 0.2);
  const b2 = new THREE.CylinderGeometry(0.06, 0.13, 2.0, 5);
  b2.rotateZ(-0.52);
  b2.rotateY(2.2);
  b2.translate(-0.5, 3.7, -0.25);
  const merged = mergeSimpleGeometries([trunk, b1, b2]);
  trunk.dispose();
  b1.dispose();
  b2.dispose();
  return merged;
}

function makeDecidFoliageGeo() {
  const parts = [];
  const clusters = [
    { x: 0.0, y: 5.6, z: 0.0, r: 2.25, sy: 0.86 },
    { x: 1.25, y: 4.95, z: 0.65, r: 1.55, sy: 0.8 },
    { x: -1.15, y: 5.1, z: -0.6, r: 1.62, sy: 0.82 },
    { x: 0.35, y: 4.9, z: -1.25, r: 1.45, sy: 0.78 },
    { x: -0.4, y: 6.75, z: 0.3, r: 1.45, sy: 0.8 }
  ];
  for (let i = 0; i < clusters.length; i++) {
    const cl = clusters[i];
    const s = new THREE.IcosahedronGeometry(cl.r, 1);
    s.scale(1, cl.sy, 1);
    s.translate(cl.x, cl.y, cl.z);
    parts.push(s);
  }
  const merged = mergeSimpleGeometries(parts);
  parts.forEach((p) => p.dispose());
  return merged;
}

function applyWindSwayShader(material, uniformRef, cacheKey, amplitude) {
  material.customProgramCacheKey = () => cacheKey;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWindTime = uniformRef;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uWindTime;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        float bzHeightFactor = clamp((position.y - 1.5) / 6.5, 0.0, 1.0);
        float bzInstSeed = 0.0;
        #ifdef USE_INSTANCING
          bzInstSeed = instanceMatrix[3][0] * 0.13 + instanceMatrix[3][2] * 0.17;
        #endif
        float bzGust = sin(uWindTime * 1.45 + bzInstSeed + position.y * 0.35)
                     + 0.45 * sin(uWindTime * 2.9 + bzInstSeed * 1.7 + position.x * 0.5);
        transformed.x += bzGust * ${amplitude.toFixed(3)} * bzHeightFactor * bzHeightFactor;
        transformed.z += cos(uWindTime * 1.15 + bzInstSeed * 1.2 + position.z * 0.4) * ${(amplitude * 0.65).toFixed(3)} * bzHeightFactor * bzHeightFactor;`
      );
  };
  material.needsUpdate = true;
}

export function buildForest(scene, ctx, textureLib) {
  const group = new THREE.Group();
  group.name = 'forest_district';
  scene.add(group);

  const ownedGeoms = [];
  const ownedMats = [];
  const windUniform = { value: 0 };

  const getMat = (key, overrides) => {
    if (textureLib && typeof textureLib.getMaterial === 'function') {
      return textureLib.getMaterial(key, overrides || {});
    }
    return new THREE.MeshStandardMaterial({
      color: overrides?.color ?? 0x4f6d3a,
      roughness: overrides?.roughness ?? 0.88,
      metalness: overrides?.metalness ?? 0.02
    });
  };

  // Materials — bark + alpha-cutout wind-swaying foliage
  const pineBarkMat = getMat('tree_bark', { roughness: 0.94, metalness: 0.02 });
  const decidBarkMat = getMat('tree_bark', { roughness: 0.92, metalness: 0.02 });
  if (decidBarkMat.clone) {
    // Keep distinct instance color tint
  }

  const pineFoliageBase = getMat('foliage', {
    roughness: 0.85,
    metalness: 0.01,
    alphaTest: 0.38,
    side: THREE.DoubleSide
  });
  const pineFoliageMat = pineFoliageBase.clone ? pineFoliageBase.clone() : pineFoliageBase;
  pineFoliageMat.alphaTest = 0.38;
  pineFoliageMat.side = THREE.DoubleSide;
  pineFoliageMat.color.setHex(0xffffff);
  applyWindSwayShader(pineFoliageMat, windUniform, 'bz4_wind_pine_v1', 0.22);
  ownedMats.push(pineFoliageMat);

  const decidFoliageMat = pineFoliageBase.clone ? pineFoliageBase.clone() : pineFoliageBase;
  decidFoliageMat.alphaTest = 0.38;
  decidFoliageMat.side = THREE.DoubleSide;
  decidFoliageMat.color.setHex(0xffffff);
  applyWindSwayShader(decidFoliageMat, windUniform, 'bz4_wind_decid_v1', 0.30);
  ownedMats.push(decidFoliageMat);

  const pineTrunkGeo = makePineTrunkGeo();
  const pineCrownGeo = makePineFoliageGeo();
  const decidTrunkGeo = makeDecidTrunkGeo();
  const decidCrownGeo = makeDecidFoliageGeo();
  ownedGeoms.push(pineTrunkGeo, pineCrownGeo, decidTrunkGeo, decidCrownGeo);

  const pineTrunks = new THREE.InstancedMesh(pineTrunkGeo, pineBarkMat, TOTAL_PINES);
  const pineCanopies = new THREE.InstancedMesh(pineCrownGeo, pineFoliageMat, TOTAL_PINES);
  const decidTrunks = new THREE.InstancedMesh(decidTrunkGeo, decidBarkMat, TOTAL_DECID);
  const decidCanopies = new THREE.InstancedMesh(decidCrownGeo, decidFoliageMat, TOTAL_DECID);

  const instList = [pineTrunks, pineCanopies, decidTrunks, decidCanopies];
  instList.forEach((m, idx) => {
    m.name = ['pine_trunks', 'pine_canopies', 'decid_trunks', 'decid_canopies'][idx];
    m.castShadow = true;
    m.receiveShadow = true;
    m.frustumCulled = false;
    group.add(m);
  });

  // Generate 420 deterministic tree placements avoiding clearing, roads, watchtower & cabin
  const rng = mulberry32(420420);
  const trees = [];
  const totalTrees = TOTAL_PINES + TOTAL_DECID;

  function isValidTreePos(x, z) {
    // Clearing around (180, -180)
    if (Math.hypot(x - FOREST_CENTER_X, z - FOREST_CENTER_Z) < CLEARING_RADIUS) return false;
    // Forest access road spur Z in [-190, -170]
    if (z > -192 && z < -168 && x < 358) return false;
    // Keep away from main roads
    if (x < 24 || z > -24) return false;
    // Watchtower (156, -156) & Timber Cabin (204, -156)
    if (Math.hypot(x - 156, z + 156) < 12) return false;
    if (Math.hypot(x - 204, z + 156) < 14) return false;
    // Bounds check
    if (x > 356 || z < -356) return false;
    return true;
  }

  for (let i = 0; i < totalTrees; i++) {
    const kind = i < TOTAL_PINES ? 'pine' : 'decid';
    let x = 200;
    let z = -200;
    for (let attempt = 0; attempt < 60; attempt++) {
      const rx = 28 + rng() * 324;
      const rz = -352 + rng() * 324;
      if (!isValidTreePos(rx, rz)) continue;
      let tooClose = false;
      for (let j = Math.max(0, trees.length - 60); j < trees.length; j++) {
        const dx = rx - trees[j].x;
        const dz = rz - trees[j].z;
        if (dx * dx + dz * dz < 42) {
          tooClose = true;
          break;
        }
      }
      if (!tooClose || attempt > 45) {
        x = rx;
        z = rz;
        break;
      }
    }
    const y = ctx.getHeight(x, z);
    const scale = kind === 'pine' ? 0.85 + rng() * 0.55 : 0.82 + rng() * 0.5;
    const yaw = rng() * Math.PI * 2;
    const tint = kind === 'pine' ? 0.82 + rng() * 0.3 : 0.85 + rng() * 0.32;
    trees.push({
      id: i,
      kind,
      slot: kind === 'pine' ? i : i - TOTAL_PINES,
      x,
      y,
      z,
      baseY: y,
      scale,
      yaw,
      tiltX: (rng() - 0.5) * 0.04,
      tiltZ: (rng() - 0.5) * 0.04,
      bendAngle: 0,
      bendDirX: 1,
      bendDirZ: 0,
      snapped: false,
      stripped: false,
      scorched: false,
      burning: false,
      burnTimer: 0,
      hp: 1.0,
      tint
    });
  }

  const tmpObj = new THREE.Object3D();
  const tmpCol = new THREE.Color();
  const tmpQ = new THREE.Quaternion();
  const tmpQ2 = new THREE.Quaternion();
  const tmpAxis = new THREE.Vector3();
  const upVec = new THREE.Vector3(0, 1, 0);

  function updateTreeInstances() {
    for (let i = 0; i < trees.length; i++) {
      const t = trees[i];
      const isPine = t.kind === 'pine';
      const trunkMesh = isPine ? pineTrunks : decidTrunks;
      const crownMesh = isPine ? pineCanopies : decidCanopies;
      const slot = t.slot;

      // Sync Y to terrain height in case crater hit underneath
      const gy = ctx.getHeight(t.x, t.z);
      t.y = gy;

      tmpObj.position.set(t.x, gy, t.z);
      tmpQ.setFromAxisAngle(upVec, t.yaw);
      if (t.bendAngle > 0.005) {
        tmpAxis.set(-t.bendDirZ, 0, t.bendDirX).normalize();
        tmpQ2.setFromAxisAngle(tmpAxis, t.bendAngle);
        tmpObj.quaternion.multiplyQuaternions(tmpQ2, tmpQ);
      } else {
        tmpAxis.set(t.tiltX, 0, t.tiltZ);
        if (tmpAxis.lengthSq() > 1e-6) {
          tmpQ2.setFromAxisAngle(tmpAxis.normalize(), 0.04);
          tmpObj.quaternion.multiplyQuaternions(tmpQ2, tmpQ);
        } else {
          tmpObj.quaternion.copy(tmpQ);
        }
      }

      if (t.snapped) {
        // Trunk falls flat on ground slightly raised so it reads clearly
        tmpObj.position.y = gy + 0.3;
        tmpObj.scale.set(t.scale, t.scale * 0.72, t.scale);
      } else {
        tmpObj.scale.set(t.scale, t.scale, t.scale);
      }
      tmpObj.updateMatrix();
      trunkMesh.setMatrixAt(slot, tmpObj.matrix);

      // Canopy hidden if stripped or severely burnt after snapping
      if (t.stripped) {
        tmpObj.scale.set(0.001, 0.001, 0.001);
        tmpObj.position.y = -500;
      } else {
        tmpObj.scale.set(t.scale, t.scale, t.scale);
      }
      tmpObj.updateMatrix();
      crownMesh.setMatrixAt(slot, tmpObj.matrix);

      // Color tint for intact vs scorched vs burning
      if (t.burning) {
        tmpCol.setRGB(0.85, 0.32, 0.08);
      } else if (t.scorched) {
        tmpCol.setRGB(0.28, 0.22, 0.17);
      } else if (isPine) {
        tmpCol.setRGB(0.56 * t.tint, 0.78 * t.tint, 0.50 * t.tint);
      } else {
        tmpCol.setRGB(0.68 * t.tint, 0.84 * t.tint, 0.44 * t.tint);
      }
      crownMesh.setColorAt(slot, tmpCol);

      if (t.scorched || t.burning) {
        tmpCol.setHex(0x2d241e);
      } else {
        tmpCol.setRGB(t.tint, t.tint * 0.96, t.tint * 0.9);
      }
      trunkMesh.setColorAt(slot, tmpCol);
    }

    pineTrunks.instanceMatrix.needsUpdate = true;
    pineCanopies.instanceMatrix.needsUpdate = true;
    decidTrunks.instanceMatrix.needsUpdate = true;
    decidCanopies.instanceMatrix.needsUpdate = true;
    if (pineCanopies.instanceColor) pineCanopies.instanceColor.needsUpdate = true;
    if (decidCanopies.instanceColor) decidCanopies.instanceColor.needsUpdate = true;
    if (pineTrunks.instanceColor) pineTrunks.instanceColor.needsUpdate = true;
    if (decidTrunks.instanceColor) decidTrunks.instanceColor.needsUpdate = true;
  }

  // Timber Watchtower at (156, -156)
  buildWatchtower(ctx, textureLib, 156, -156);

  // Timber Cabin at (204, -156)
  buildTimberCabin(ctx, textureLib, 204, -156);

  updateTreeInstances();

  function getForestData() {
    return {
      trees,
      getStats() {
        let intact = 0;
        let scorched = 0;
        let stripped = 0;
        let bent = 0;
        let snapped = 0;
        let burning = 0;
        for (let i = 0; i < trees.length; i++) {
          const t = trees[i];
          if (t.snapped) snapped++;
          if (t.burning) burning++;
          if (t.stripped) stripped++;
          if (t.scorched) scorched++;
          if (!t.snapped && t.bendAngle > 0.05) bent++;
          if (!t.snapped && !t.stripped && !t.scorched && !t.burning && t.bendAngle <= 0.05) intact++;
        }
        return { total: trees.length, intact, scorched, stripped, bent, snapped, burning };
      }
    };
  }

  function setQuality(cfg) {
    const shadows = cfg?.shadowsEnabled !== false;
    pineTrunks.castShadow = shadows;
    pineCanopies.castShadow = shadows;
    decidTrunks.castShadow = shadows;
    decidCanopies.castShadow = shadows;
  }

  function update(dt) {
    windUniform.value += dt;
  }

  function reset() {
    for (let i = 0; i < trees.length; i++) {
      const t = trees[i];
      t.y = ctx.getHeight(t.x, t.z);
      t.bendAngle = 0;
      t.bendDirX = 1;
      t.bendDirZ = 0;
      t.snapped = false;
      t.stripped = false;
      t.scorched = false;
      t.burning = false;
      t.burnTimer = 0;
      t.hp = 1.0;
    }
    updateTreeInstances();
  }

  function dispose() {
    ownedGeoms.forEach((g) => g.dispose());
    ownedMats.forEach((m) => m.dispose());
    if (group.parent) group.parent.remove(group);
  }

  return {
    group,
    trees,
    getForestData,
    updateTreeInstances,
    setQuality,
    update,
    reset,
    dispose
  };
}

function buildWatchtower(ctx, textureLib, cx, cz) {
  const sid = 'forest_watchtower';
  const gy = ctx.getHeight(cx, cz);
  ctx.registerStructure(sid, {
    id: sid,
    name: 'Timber Watchtower',
    zone: 'forest',
    center: { x: cx, y: gy + 5.5, z: cz },
    pancakeCollapse: false
  });

  // 4 concrete footing pads
  const offsets = [[-2.0, -2.0], [2.0, -2.0], [-2.0, 2.0], [2.0, 2.0]];
  offsets.forEach(([ox, oz], i) => {
    ctx.addElement({
      structureId: sid,
      zone: 'forest',
      mat: 'concrete',
      texKey: 'concrete_slab',
      role: 'pier',
      x: cx + ox,
      y: gy + 0.3,
      z: cz + oz,
      sx: 0.9,
      sy: 0.6,
      sz: 0.9,
      gy: 0,
      anchored: true,
      color: 0x8e8b82
    });
    // Timber legs
    ctx.addElement({
      structureId: sid,
      zone: 'forest',
      mat: 'timber',
      texKey: 'tree_bark',
      role: 'column',
      x: cx + ox,
      y: gy + 4.3,
      z: cz + oz,
      sx: 0.38,
      sy: 7.4,
      sz: 0.38,
      gy: 1,
      anchored: true,
      flammable: true,
      color: 0x6f5133
    });
  });

  // Deck platform
  ctx.addElement({
    structureId: sid,
    zone: 'forest',
    mat: 'timber',
    texKey: 'tree_bark',
    role: 'slab',
    x: cx,
    y: gy + 8.1,
    z: cz,
    sx: 5.4,
    sy: 0.35,
    sz: 5.4,
    gy: 2,
    flammable: true,
    color: 0x7b5b3a
  });

  // Cab walls (4 sides + windows)
  const wallDefs = [
    [0, -2.2, 4.8, 1.3, 0.25],
    [0, 2.2, 4.8, 1.3, 0.25],
    [-2.2, 0, 0.25, 1.3, 4.2],
    [2.2, 0, 0.25, 1.3, 4.2]
  ];
  wallDefs.forEach(([ox, oz, sx, sy, sz]) => {
    ctx.addElement({
      structureId: sid,
      zone: 'forest',
      mat: 'timber',
      texKey: 'tree_bark',
      role: 'wall',
      x: cx + ox,
      y: gy + 8.9,
      z: cz + oz,
      sx,
      sy,
      sz,
      gy: 2,
      flammable: true,
      color: 0x7c5c39
    });
  });

  // Glass windows
  [[0, -2.15, 3.6, 1.0, 0.12], [0, 2.15, 3.6, 1.0, 0.12], [-2.15, 0, 0.12, 1.0, 3.6], [2.15, 0, 0.12, 1.0, 3.6]].forEach(([ox, oz, sx, sy, sz]) => {
    ctx.addElement({
      structureId: sid,
      zone: 'forest',
      mat: 'glass',
      texKey: 'glass',
      role: 'window',
      x: cx + ox,
      y: gy + 10.05,
      z: cz + oz,
      sx,
      sy,
      sz,
      gy: 2,
      color: 0x8cc2d8
    });
  });

  // Corrugated roof
  ctx.addElement({
    structureId: sid,
    zone: 'forest',
    mat: 'steel',
    texKey: 'corrugated',
    role: 'roof',
    x: cx,
    y: gy + 10.85,
    z: cz,
    sx: 6.0,
    sy: 0.35,
    sz: 6.0,
    gy: 3,
    color: 0x5c6662
  });
}

function buildTimberCabin(ctx, textureLib, cx, cz) {
  const sid = 'forest_timber_cabin';
  const gy = ctx.getHeight(cx, cz);
  ctx.registerStructure(sid, {
    id: sid,
    name: 'Forest Timber Cabin',
    zone: 'forest',
    center: { x: cx, y: gy + 2.5, z: cz },
    pancakeCollapse: false
  });

  // Concrete foundation slab
  ctx.addElement({
    structureId: sid,
    zone: 'forest',
    mat: 'concrete',
    texKey: 'concrete_slab',
    role: 'slab',
    x: cx,
    y: gy + 0.25,
    z: cz,
    sx: 10.4,
    sy: 0.5,
    sz: 7.4,
    gy: 0,
    anchored: true,
    color: 0x8a877e
  });

  // Log walls
  ctx.addElement({
    structureId: sid, zone: 'forest', mat: 'timber', texKey: 'tree_bark', role: 'wall',
    x: cx, y: gy + 2.0, z: cz - 3.3, sx: 9.8, sy: 3.0, sz: 0.42, gy: 0, anchored: true, flammable: true, color: 0x765432
  });
  ctx.addElement({
    structureId: sid, zone: 'forest', mat: 'timber', texKey: 'tree_bark', role: 'wall',
    x: cx, y: gy + 2.0, z: cz + 3.3, sx: 9.8, sy: 3.0, sz: 0.42, gy: 0, anchored: true, flammable: true, color: 0x765432
  });
  ctx.addElement({
    structureId: sid, zone: 'forest', mat: 'timber', texKey: 'tree_bark', role: 'wall',
    x: cx - 4.7, y: gy + 2.0, z: cz, sx: 0.42, sy: 3.0, sz: 6.4, gy: 0, anchored: true, flammable: true, color: 0x765432
  });
  ctx.addElement({
    structureId: sid, zone: 'forest', mat: 'timber', texKey: 'tree_bark', role: 'wall',
    x: cx + 4.7, y: gy + 2.0, z: cz, sx: 0.42, sy: 3.0, sz: 6.4, gy: 0, anchored: true, flammable: true, color: 0x765432
  });

  // Cabin glass windows
  ctx.addElement({
    structureId: sid, zone: 'forest', mat: 'glass', texKey: 'glass', role: 'window',
    x: cx - 2.3, y: gy + 2.2, z: cz + 3.52, sx: 1.6, sy: 1.2, sz: 0.12, gy: 1, color: 0x99cce0
  });
  ctx.addElement({
    structureId: sid, zone: 'forest', mat: 'glass', texKey: 'glass', role: 'window',
    x: cx + 2.3, y: gy + 2.2, z: cz + 3.52, sx: 1.6, sy: 1.2, sz: 0.12, gy: 1, color: 0x99cce0
  });

  // Pitched corrugated metal roof slopes
  ctx.addElement({
    structureId: sid, zone: 'forest', mat: 'steel', texKey: 'corrugated', role: 'roof',
    x: cx, y: gy + 4.25, z: cz - 1.9, sx: 10.8, sy: 0.28, sz: 4.5, gy: 1, rotX: 0.42, color: 0x5c4f44
  });
  ctx.addElement({
    structureId: sid, zone: 'forest', mat: 'steel', texKey: 'corrugated', role: 'roof',
    x: cx, y: gy + 4.25, z: cz + 1.9, sx: 10.8, sy: 0.28, sz: 4.5, gy: 1, rotX: -0.42, color: 0x5c4f44
  });
  // Chimney
  ctx.addElement({
    structureId: sid, zone: 'forest', mat: 'brick', texKey: 'brick', role: 'wall',
    x: cx - 3.2, y: gy + 4.4, z: cz - 1.5, sx: 0.8, sy: 2.2, sz: 0.8, gy: 1, color: 0x8d4a3a
  });
}
