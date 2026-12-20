/* Blast Zone v4 — Bunker Compound District */
import * as THREE from 'three';

function createArchSegmentGeometry(lengthX, rIn, rOut, t0, t1, steps = 6) {
  const segs = Math.max(2, steps);
  const hx = lengthX * 0.5;
  const pos = [];
  const norm = [];
  const uv = [];
  const idx = [];
  const quad = (p0, p1, p2, p3, n0, n1, n2, n3, u0, v0, u1, v1) => {
    const b = pos.length / 3;
    pos.push(
      p0[0], p0[1], p0[2],
      p1[0], p1[1], p1[2],
      p2[0], p2[1], p2[2],
      p3[0], p3[1], p3[2]
    );
    norm.push(
      n0[0], n0[1], n0[2],
      n1[0], n1[1], n1[2],
      n2[0], n2[1], n2[2],
      n3[0], n3[1], n3[2]
    );
    uv.push(u0, v0, u1, v0, u1, v1, u0, v1);
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  };

  for (let i = 0; i < segs; i++) {
    const a0 = t0 + (t1 - t0) * (i / segs);
    const a1 = t0 + (t1 - t0) * ((i + 1) / segs);
    const s0 = Math.sin(a0);
    const c0 = Math.cos(a0);
    const s1 = Math.sin(a1);
    const c1 = Math.cos(a1);
    const u0 = i / segs;
    const u1 = (i + 1) / segs;
    const oL0 = [-hx, rOut * s0, rOut * c0];
    const oR0 = [hx, rOut * s0, rOut * c0];
    const oR1 = [hx, rOut * s1, rOut * c1];
    const oL1 = [-hx, rOut * s1, rOut * c1];
    const iL0 = [-hx, rIn * s0, rIn * c0];
    const iR0 = [hx, rIn * s0, rIn * c0];
    const iR1 = [hx, rIn * s1, rIn * c1];
    const iL1 = [-hx, rIn * s1, rIn * c1];
    quad(oL0, oR0, oR1, oL1, [0, s0, c0], [0, s0, c0], [0, s1, c1], [0, s1, c1], u0, 0, u1, 1);
    quad(iL0, iL1, iR1, iR0, [0, -s0, -c0], [0, -s1, -c1], [0, -s1, -c1], [0, -s0, -c0], u0, 0, u1, 1);
    quad(oR0, iR0, iR1, oR1, [1, 0, 0], [1, 0, 0], [1, 0, 0], [1, 0, 0], u0, 0, u1, 1);
    quad(oL0, oL1, iL1, iL0, [-1, 0, 0], [-1, 0, 0], [-1, 0, 0], [-1, 0, 0], u0, 0, u1, 1);
  }
  const s0 = Math.sin(t0), c0 = Math.cos(t0), s1 = Math.sin(t1), c1 = Math.cos(t1);
  quad([-hx, rIn * s0, rIn * c0], [hx, rIn * s0, rIn * c0], [hx, rOut * s0, rOut * c0], [-hx, rOut * s0, rOut * c0], [0, -c0, s0], [0, -c0, s0], [0, -c0, s0], [0, -c0, s0], 0, 0, 1, 1);
  quad([-hx, rOut * s1, rOut * c1], [hx, rOut * s1, rOut * c1], [hx, rIn * s1, rIn * c1], [-hx, rIn * s1, rIn * c1], [0, c1, -s1], [0, c1, -s1], [0, c1, -s1], [0, c1, -s1], 0, 0, 1, 1);

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}

function createSamTelModel(textureLib, x, y, z, yawRad) {
  const getMat = (key, overrides) =>
    textureLib && typeof textureLib.getMaterial === 'function'
      ? textureLib.getMaterial(key, overrides || {})
      : new THREE.MeshStandardMaterial({ color: overrides?.color ?? 0x4f5a44, roughness: 0.72, metalness: 0.3 });

  const root = new THREE.Group();
  root.name = 'bunker_sam_tel';
  root.position.set(x, y, z);
  root.rotation.y = yawRad;

  const hullGroup = new THREE.Group();
  root.add(hullGroup);

  const odMat = getMat('armor_od', { roughness: 0.72, metalness: 0.25 });
  const darkMat = getMat('steel_dark', { roughness: 0.48, metalness: 0.75 });
  const rubberMat = getMat('rubber', { roughness: 0.92, metalness: 0.05 });
  const glassMat = getMat('glass', { roughness: 0.12, metalness: 0.4, color: 0x6ea0b5 });

  const geoms = [];
  const addBox = (parent, w, h, d, px, py, pz, mat, rx = 0, ry = 0, rz = 0) => {
    const g = new THREE.BoxGeometry(w, h, d);
    geoms.push(g);
    const m = new THREE.Mesh(g, mat);
    m.position.set(px, py, pz);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // 8x8 heavy chassis deck
  addBox(hullGroup, 11.4, 0.85, 2.9, 0, 1.15, 0, odMat);
  // Forward armored cab
  addBox(hullGroup, 2.8, 1.9, 2.7, 4.1, 2.45, 0, odMat);
  // Cab windshield
  addBox(hullGroup, 0.12, 0.85, 2.35, 5.52, 2.75, 0, glassMat);
  // Side stabilizers / outriggers
  [-1.95, 1.95].forEach((oz) => {
    addBox(hullGroup, 0.6, 0.35, 1.4, -4.2, 0.8, oz, darkMat);
    addBox(hullGroup, 0.45, 0.95, 0.45, -4.2, 0.48, oz + Math.sign(oz) * 0.4, darkMat);
  });

  // 8 wheels (4 axles)
  const wGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.48, 16);
  wGeo.rotateX(Math.PI / 2);
  geoms.push(wGeo);
  [-4.4, -1.9, 1.4, 3.8].forEach((ax) => {
    [-1.48, 1.48].forEach((az) => {
      const w = new THREE.Mesh(wGeo, rubberMat);
      w.position.set(ax, 0.62, az);
      w.castShadow = true;
      w.receiveShadow = true;
      hullGroup.add(w);
    });
  });

  // Erected launcher cradle + 4 angled missile canisters
  const launcherGroup = new THREE.Group();
  launcherGroup.position.set(-2.0, 1.75, 0);
  launcherGroup.rotation.z = 0.68;
  hullGroup.add(launcherGroup);

  addBox(launcherGroup, 5.8, 0.45, 2.4, 1.5, 0, 0, darkMat);

  const canGeo = new THREE.CylinderGeometry(0.38, 0.42, 6.2, 14);
  canGeo.rotateZ(Math.PI / 2);
  geoms.push(canGeo);
  const capGeo = new THREE.CylinderGeometry(0.41, 0.41, 0.2, 14);
  capGeo.rotateZ(Math.PI / 2);
  geoms.push(capGeo);

  const offsets = [
    [-0.55, 0.65], [0.55, 0.65],
    [-0.55, 1.52], [0.55, 1.52]
  ];
  offsets.forEach(([oz, oy]) => {
    const can = new THREE.Mesh(canGeo, odMat);
    can.position.set(1.6, oy, oz);
    can.castShadow = true;
    launcherGroup.add(can);
    const capF = new THREE.Mesh(capGeo, darkMat);
    capF.position.set(4.7, oy, oz);
    launcherGroup.add(capF);
    const capR = new THREE.Mesh(capGeo, darkMat);
    capR.position.set(-1.5, oy, oz);
    launcherGroup.add(capR);
  });

  // Folding radar mast on chassis behind cab
  addBox(hullGroup, 0.22, 4.2, 0.22, 1.9, 3.6, 0.9, darkMat);
  const dishGeo = new THREE.BoxGeometry(0.24, 1.15, 1.85);
  geoms.push(dishGeo);
  const radar = new THREE.Mesh(dishGeo, odMat);
  radar.position.set(1.9, 5.75, 0.9);
  hullGroup.add(radar);

  return { root, hullGroup, turretGroup: launcherGroup, geoms };
}

export function buildBunkerCompound(scene, ctx, textureLib) {
  const group = new THREE.Group();
  group.name = 'bunker_compound_district';
  scene.add(group);

  const ownedGeoms = [];
  const ownedMats = [];
  const ownedTex = [];
  const targetVehicles = [];

  const getMat = (key, overrides) =>
    textureLib && typeof textureLib.getMaterial === 'function'
      ? textureLib.getMaterial(key, overrides || {})
      : new THREE.MeshStandardMaterial({
        color: overrides?.color ?? 0x80837e,
        roughness: overrides?.roughness ?? 0.86,
        metalness: overrides?.metalness ?? 0.12
      });

  const makeTiledApronMat = (repX, repY) => {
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
      m.color.setHex(0x706e68);
      m.roughness = 0.93;
      m.metalness = 0.03;
      m.envMapIntensity = 0.45;
      m.needsUpdate = true;
      ownedMats.push(m);
      return m;
    }
    const fallback = new THREE.MeshStandardMaterial({
      color: 0x706e68,
      roughness: 0.93,
      metalness: 0.03,
      envMapIntensity: 0.45
    });
    ownedMats.push(fallback);
    return fallback;
  };

  const rcMat = getMat('rc_bunker', { roughness: 0.9, metalness: 0.06 });
  const corrMat = getMat('corrugated', { roughness: 0.58, metalness: 0.52 });
  const steelMat = getMat('steel_dark', { roughness: 0.45, metalness: 0.78 });
  const slabMat = makeTiledApronMat(22, 22);

  // Compound apron tarmac
  const apronGeo = new THREE.BoxGeometry(195, 0.18, 195);
  const apron = new THREE.Mesh(apronGeo, slabMat);
  apron.position.set(185, 0.04, 195);
  apron.receiveShadow = true;
  group.add(apron);
  ownedGeoms.push(apronGeo);

  // =========================================================================
  // 1. Buried Command Bunker at (180, 160) — mound peaks Y = +4.5m
  //    bursterSlabM: 3.0, overburdenM: 4.5, underground: true
  // =========================================================================
  const tunId = 'bunker_command_tunnel';
  ctx.registerStructure(tunId, {
    id: tunId,
    name: 'Buried Command Bunker',
    zone: 'bunker',
    center: { x: 180, y: 1.5, z: 160 },
    undergroundDepthM: 10.0,
    bursterSlabM: 3.0,
    overburdenM: 4.5,
    pancakeCollapse: false
  });

  // Entrance portal on West face (X = 135, Z = 146..174)
  ctx.addElement({
    structureId: tunId, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
    x: 136, y: 2.2, z: 148, sx: 8.5, sy: 4.8, sz: 2.6, gy: 0, anchored: true, losThicknessMm: 600, color: 0x7c7f7b
  });
  ctx.addElement({
    structureId: tunId, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
    x: 136, y: 2.2, z: 172, sx: 8.5, sy: 4.8, sz: 2.6, gy: 0, anchored: true, losThicknessMm: 600, color: 0x7c7f7b
  });
  // Portal lintel / brow
  ctx.addElement({
    structureId: tunId, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'slab',
    x: 135, y: 4.4, z: 160, sx: 9.0, sy: 1.8, sz: 26.5, gy: 1, anchored: true, losThicknessMm: 600, color: 0x777a76
  });
  // Heavy twin steel blast doors
  ctx.addElement({
    structureId: tunId, zone: 'bunker', mat: 'steel', texKey: 'steel_dark', role: 'door',
    x: 133.5, y: 2.1, z: 155.5, sx: 0.7, sy: 3.8, sz: 8.2, gy: 0, anchored: true, color: 0x3b4249
  });
  ctx.addElement({
    structureId: tunId, zone: 'bunker', mat: 'steel', texKey: 'steel_dark', role: 'door',
    x: 133.5, y: 2.1, z: 164.5, sx: 0.7, sy: 3.8, sz: 8.2, gy: 0, anchored: true, color: 0x3b4249
  });

  // Buried burster slab (underground metadata)
  ctx.addElement({
    structureId: tunId, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'slab',
    x: 180, y: -1.5, z: 160, sx: 68, sy: 3.0, sz: 32, gy: 0,
    anchored: true, underground: true, bursterSlabM: 3.0, overburdenM: 4.5, visible: false
  });
  // Underground command room walls/floor
  ctx.addElement({
    structureId: tunId, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
    x: 180, y: -5.8, z: 160, sx: 58, sy: 5.0, sz: 24, gy: 0,
    anchored: true, underground: true, bursterSlabM: 3.0, overburdenM: 4.5, visible: false
  });

  // 3 cylindrical reinforced vent shafts poking above the mound
  [160, 180, 200].forEach((vx) => {
    const gy = ctx.getHeight(vx, 160);
    const vGeo = new THREE.CylinderGeometry(1.45, 1.65, 3.2, 16);
    const capGeo = new THREE.CylinderGeometry(1.9, 1.9, 0.45, 16);
    ownedGeoms.push(vGeo, capGeo);
    const shaft = new THREE.Mesh(vGeo, rcMat);
    shaft.position.set(vx, gy + 1.2, 160);
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    group.add(shaft);
    const cap = new THREE.Mesh(capGeo, steelMat);
    cap.position.set(vx, gy + 2.85, 160);
    cap.castShadow = true;
    group.add(cap);
    // Trackable vent hood element
    ctx.addElement({
      structureId: tunId, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'vent',
      x: vx, y: gy + 2.2, z: 160, sx: 3.2, sy: 2.2, sz: 3.2, gy: 1, anchored: true, color: 0x7e827d, visible: false
    });
  });

  // =========================================================================
  // 2. Hardened Aircraft Shelter (HAS) at (180, 240)
  // =========================================================================
  const hasId = 'bunker_has';
  const hasY = ctx.getHeight(180, 240);
  ctx.registerStructure(hasId, {
    id: hasId,
    name: 'Hardened Aircraft Shelter',
    zone: 'bunker',
    center: { x: 180, y: hasY + 5.5, z: 240 },
    pancakeCollapse: false
  });

  // Ribbed concrete arch vault segments
  const archSegGeo = createArchSegmentGeometry(5.6, 10.2, 11.4, 0, Math.PI, 12);
  ownedGeoms.push(archSegGeo);
  for (let i = -3; i <= 3; i++) {
    const ax = 180 + i * 5.8;
    const mesh = new THREE.Mesh(archSegGeo, i % 2 === 0 ? rcMat : corrMat);
    mesh.position.set(ax, hasY + 0.1, 240);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    ctx.addElement({
      structureId: hasId, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
      x: ax, y: hasY + 6.5, z: 240, sx: 5.5, sy: 10.0, sz: 21.0, gy: 1,
      anchored: true, losThicknessMm: 500, visible: false
    });
  }
  // Rear wall
  ctx.addElement({
    structureId: hasId, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
    x: 201, y: hasY + 5.2, z: 240, sx: 2.2, sy: 10.4, sz: 22.0, gy: 0, anchored: true, losThicknessMm: 600, color: 0x7b7e78
  });
  // Recessed heavy sliding blast doors (facing West)
  ctx.addElement({
    structureId: hasId, zone: 'bunker', mat: 'steel', texKey: 'steel_dark', role: 'door',
    x: 159.5, y: hasY + 4.4, z: 235.5, sx: 1.0, sy: 8.6, sz: 9.0, gy: 0, anchored: true, color: 0x454d55
  });
  ctx.addElement({
    structureId: hasId, zone: 'bunker', mat: 'steel', texKey: 'steel_dark', role: 'door',
    x: 159.5, y: hasY + 4.4, z: 244.5, sx: 1.0, sy: 8.6, sz: 9.0, gy: 0, anchored: true, color: 0x454d55
  });

  // =========================================================================
  // 3. SAM TEL Launcher at (118, 236)
  // =========================================================================
  const samY = ctx.getHeight(118, 236) + 0.13;
  const samModel = createSamTelModel(textureLib, 118, samY, 236, -0.45);
  group.add(samModel.root);
  ownedGeoms.push(...samModel.geoms);

  const samId = 'bunker_sam_pad';
  ctx.registerStructure(samId, {
    id: samId,
    name: 'SAM TEL Launcher',
    zone: 'bunker',
    vehicleClass: 'sam_tel',
    facingYawRad: -0.45,
    center: { x: 118, y: samY + 2.0, z: 236 },
    pancakeCollapse: false
  });
  const samProxy = ctx.addElement({
    structureId: samId, zone: 'bunker', mat: 'ammo', texKey: 'armor_od', role: 'ammo',
    x: 118, y: samY + 2.2, z: 236, sx: 11.4, sy: 3.4, sz: 3.2, gy: 0,
    anchored: true, flammable: true, visible: false, cookoffGroup: 'bunker_sam_tel'
  });
  targetVehicles.push({
    id: samId,
    structureId: samId,
    vehicleClass: 'sam_tel',
    x: 118,
    y: samY,
    z: 236,
    yawRad: -0.45,
    baseYaw: -0.45,
    hp: 1.0,
    alive: true,
    destroyed: false,
    turretTossed: false,
    burning: false,
    rootGroup: samModel.root,
    hullGroup: samModel.hullGroup,
    turretGroup: samModel.turretGroup,
    elemIds: [samProxy.id]
  });

  // =========================================================================
  // 4. Rotating Radar Tower at (262, 112)
  // =========================================================================
  const radId = 'bunker_radar_tower';
  const radY = ctx.getHeight(262, 112);
  ctx.registerStructure(radId, {
    id: radId,
    name: 'Air Surveillance Radar Tower',
    zone: 'bunker',
    center: { x: 262, y: radY + 12.0, z: 112 },
    pancakeCollapse: false
  });

  // Concrete equipment building at base
  ctx.addElement({
    structureId: radId, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
    x: 262, y: radY + 1.8, z: 112, sx: 8.6, sy: 3.6, sz: 8.6, gy: 0, anchored: true, color: 0x82847e
  });
  // 4 steel lattice legs
  [[-2.2, -2.2], [2.2, -2.2], [-2.2, 2.2], [2.2, 2.2]].forEach(([ox, oz]) => {
    ctx.addElement({
      structureId: radId, zone: 'bunker', mat: 'steel', texKey: 'steel_dark', role: 'column',
      x: 262 + ox, y: radY + 12.5, z: 112 + oz, sx: 0.48, sy: 18.0, sz: 0.48, gy: 1, anchored: true, color: 0x4b535b
    });
  });
  // Cross braces / platforms
  [7.5, 13.0, 18.5, 21.6].forEach((hy, idx) => {
    ctx.addElement({
      structureId: radId, zone: 'bunker', mat: 'steel', texKey: 'steel_dark', role: 'slab',
      x: 262, y: radY + hy, z: 112, sx: 5.2 - idx * 0.15, sy: 0.32, sz: 5.2 - idx * 0.15, gy: 1 + idx, color: 0x525a62
    });
  });

  // Spinning radar dish mesh
  const radarPivot = new THREE.Group();
  radarPivot.name = 'radar_dish_pivot';
  radarPivot.position.set(262, radY + 23.0, 112);
  group.add(radarPivot);

  const pedGeo = new THREE.CylinderGeometry(0.65, 0.9, 1.4, 12);
  const dishGeo = new THREE.BoxGeometry(10.8, 2.6, 0.45);
  const hornGeo = new THREE.BoxGeometry(0.45, 0.45, 2.4);
  ownedGeoms.push(pedGeo, dishGeo, hornGeo);

  const ped = new THREE.Mesh(pedGeo, steelMat);
  ped.position.y = -0.3;
  radarPivot.add(ped);
  const dishBar = new THREE.Mesh(dishGeo, corrMat);
  dishBar.position.set(0, 1.35, 0);
  dishBar.castShadow = true;
  radarPivot.add(dishBar);
  const horn = new THREE.Mesh(hornGeo, steelMat);
  horn.position.set(0, 1.35, 1.35);
  radarPivot.add(horn);

  // =========================================================================
  // 5. 2× Guard Towers
  // =========================================================================
  [
    ['bunker_guard_tower_1', 'Guard Tower West', 96, 120],
    ['bunker_guard_tower_2', 'Guard Tower East', 268, 260]
  ].forEach(([id, label, gx, gz]) => {
    const gy = ctx.getHeight(gx, gz);
    ctx.registerStructure(id, {
      id, name: label, zone: 'bunker', center: { x: gx, y: gy + 5.5, z: gz }, pancakeCollapse: false
    });
    [[-1.8, -1.8], [1.8, -1.8], [-1.8, 1.8], [1.8, 1.8]].forEach(([ox, oz]) => {
      ctx.addElement({
        structureId: id, zone: 'bunker', mat: 'steel', texKey: 'steel_dark', role: 'column',
        x: gx + ox, y: gy + 4.0, z: gz + oz, sx: 0.36, sy: 8.0, sz: 0.36, gy: 0, anchored: true, color: 0x4b535b
      });
    });
    ctx.addElement({
      structureId: id, zone: 'bunker', mat: 'concrete', texKey: 'rc_bunker', role: 'slab',
      x: gx, y: gy + 8.2, z: gz, sx: 5.0, sy: 0.4, sz: 5.0, gy: 1, color: 0x82847e
    });
    ctx.addElement({
      structureId: id, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
      x: gx, y: gy + 9.2, z: gz - 2.1, sx: 4.4, sy: 1.5, sz: 0.35, gy: 1, color: 0x7d807b
    });
    ctx.addElement({
      structureId: id, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
      x: gx, y: gy + 9.2, z: gz + 2.1, sx: 4.4, sy: 1.5, sz: 0.35, gy: 1, color: 0x7d807b
    });
    ctx.addElement({
      structureId: id, zone: 'bunker', mat: 'glass', texKey: 'glass', role: 'window',
      x: gx, y: gy + 10.45, z: gz, sx: 4.1, sy: 1.0, sz: 4.1, gy: 1, color: 0x8dc2d6
    });
    ctx.addElement({
      structureId: id, zone: 'bunker', mat: 'steel', texKey: 'corrugated', role: 'roof',
      x: gx, y: gy + 11.1, z: gz, sx: 5.6, sy: 0.3, sz: 5.6, gy: 2, color: 0x5c6466
    });
  });

  // =========================================================================
  // 6. 2× Ammo Bunkers
  // =========================================================================
  [
    ['bunker_ammo_1', 'Ammo Magazine #1', 120, 190],
    ['bunker_ammo_2', 'Ammo Magazine #2', 238, 232]
  ].forEach(([id, label, ax, az]) => {
    const gy = ctx.getHeight(ax, az);
    ctx.registerStructure(id, {
      id, name: label, zone: 'bunker', center: { x: ax, y: gy + 2.2, z: az }, pancakeCollapse: false
    });
    ctx.addElement({
      structureId: id, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
      x: ax, y: gy + 2.0, z: az - 5.2, sx: 14.0, sy: 4.0, sz: 1.1, gy: 0, anchored: true, color: 0x7c7f7a
    });
    ctx.addElement({
      structureId: id, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
      x: ax, y: gy + 2.0, z: az + 5.2, sx: 14.0, sy: 4.0, sz: 1.1, gy: 0, anchored: true, color: 0x7c7f7a
    });
    ctx.addElement({
      structureId: id, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'wall',
      x: ax + 6.4, y: gy + 2.0, z: az, sx: 1.1, sy: 4.0, sz: 9.4, gy: 0, anchored: true, color: 0x7c7f7a
    });
    ctx.addElement({
      structureId: id, zone: 'bunker', mat: 'steel', texKey: 'steel_dark', role: 'door',
      x: ax - 6.6, y: gy + 1.8, z: az, sx: 0.6, sy: 3.4, sz: 4.2, gy: 0, anchored: true, color: 0x454d55
    });
    ctx.addElement({
      structureId: id, zone: 'bunker', mat: 'rc_heavy', texKey: 'rc_bunker', role: 'roof',
      x: ax, y: gy + 4.35, z: az, sx: 14.6, sy: 0.85, sz: 11.8, gy: 1, color: 0x787b76
    });
    // Internal explosive ammo stack (chain cook-off)
    ctx.addElement({
      structureId: id, zone: 'bunker', mat: 'ammo', texKey: 'armor_od', role: 'ammo',
      x: ax + 1.2, y: gy + 1.3, z: az, sx: 4.2, sy: 2.0, sz: 4.2, gy: 0,
      flammable: true, cookoffGroup: id, cookoffOrder: 1, color: 0x57633b
    });
  });

  // =========================================================================
  // 7. Fuel Tank Farm at (259, 180) — 3 cylindrical tanks with hazard bands
  // =========================================================================
  const fuelId = 'bunker_fuel_farm';
  const fy = ctx.getHeight(259, 180);
  ctx.registerStructure(fuelId, {
    id: fuelId,
    name: 'Fuel Storage Tank Farm',
    zone: 'bunker',
    center: { x: 259, y: fy + 3.8, z: 180 },
    pancakeCollapse: false
  });

  // Containment bund walls
  [
    [259, 159, 28, 1.5, 0.9],
    [259, 201, 28, 1.5, 0.9],
    [245, 180, 0.9, 1.5, 42],
    [273, 180, 0.9, 1.5, 42]
  ].forEach(([bx, bz, sx, sy, sz]) => {
    ctx.addElement({
      structureId: fuelId, zone: 'bunker', mat: 'concrete', texKey: 'concrete_slab', role: 'wall',
      x: bx, y: fy + 0.75, z: bz, sx, sy, sz, gy: 0, anchored: true, color: 0x8d8b82
    });
  });

  const tankGeo = new THREE.CylinderGeometry(4.4, 4.4, 7.6, 20);
  const bandGeo = new THREE.CylinderGeometry(4.48, 4.48, 0.95, 20);
  const bandMat = new THREE.MeshStandardMaterial({ color: 0xd98a1c, roughness: 0.45, metalness: 0.3 });
  ownedGeoms.push(tankGeo, bandGeo);
  ownedMats.push(bandMat);

  [168, 180, 192].forEach((tz, i) => {
    const tankElem = ctx.addElement({
      structureId: fuelId,
      zone: 'bunker',
      mat: 'fuel',
      texKey: 'corrugated',
      role: 'tank',
      x: 259,
      y: fy + 3.85,
      z: tz,
      sx: 8.8,
      sy: 7.6,
      sz: 8.8,
      gy: 0,
      anchored: true,
      flammable: true,
      cookoffGroup: fuelId,
      cookoffOrder: i + 1,
      geometry: tankGeo,
      color: 0xd4cfc4
    });

    // Attach hazard stripe band as child of tank mesh so it hides automatically when destroyed
    const band = new THREE.Mesh(bandGeo, bandMat);
    band.position.y = 1.6;
    tankElem.mesh.add(band);

    // Connecting steel transfer pipe between tanks
    if (i < 2) {
      ctx.addElement({
        structureId: fuelId,
        zone: 'bunker',
        mat: 'fuel',
        texKey: 'steel_dark',
        role: 'pipe',
        x: 255.2,
        y: fy + 1.1,
        z: tz + 6.0,
        sx: 0.65,
        sy: 0.65,
        sz: 4.5,
        gy: 0,
        anchored: true,
        flammable: true,
        cookoffGroup: fuelId,
        cookoffOrder: i + 1.5,
        color: 0xb8522b
      });
    }
  });

  function resetVehicles() {
    targetVehicles.forEach((v) => {
      v.hp = 1.0;
      v.alive = true;
      v.destroyed = false;
      v.turretTossed = false;
      v.burning = false;
      if (v.rootGroup) {
        v.rootGroup.position.set(v.x, v.y, v.z);
        v.rootGroup.rotation.set(0, v.baseYaw, 0);
      }
    });
  }

  function update(dt) {
    radarPivot.rotation.y += dt * 0.85;
  }

  function reset() {
    resetVehicles();
    radarPivot.rotation.y = 0;
  }

  function dispose() {
    ownedGeoms.forEach((g) => g.dispose());
    ownedMats.forEach((m) => m.dispose());
    ownedTex.forEach((t) => t.dispose());
    if (group.parent) group.parent.remove(group);
  }

  return {
    group,
    radarDish: { mesh: radarPivot },
    targetVehicles,
    resetVehicles,
    update,
    reset,
    dispose
  };
}
