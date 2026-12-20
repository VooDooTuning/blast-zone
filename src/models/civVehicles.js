import * as THREE from 'three';
import { mergeParts, makeBoxUV } from './geometryUtils.js';

function makeCarWheelGeos(radius, width) {
  const tireParts = [];
  const rimParts = [];

  const tire = new THREE.CylinderGeometry(radius, radius, width, 16);
  tire.rotateZ(Math.PI / 2);
  makeBoxUV(tire, 2.2);
  tireParts.push(tire);

  const rim = new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, width * 1.03, 12);
  rim.rotateZ(Math.PI / 2);
  makeBoxUV(rim, 2.4);
  rimParts.push(rim);

  // Subtle 5-spoke face on outer rim
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const spoke = new THREE.BoxGeometry(width * 1.07, radius * 0.14, radius * 0.56);
    spoke.rotateX(-a);
    spoke.translate(0, Math.sin(a) * radius * 0.24, Math.cos(a) * radius * 0.24);
    makeBoxUV(spoke, 3.0);
    rimParts.push(spoke);
  }

  return {
    tireGeo: mergeParts(tireParts),
    rimGeo: mergeParts(rimParts),
  };
}

function addFourWheels(tireParts, rimParts, wheelR, wheelW, trackX, frontZ, rearZ) {
  const baseWheel = makeCarWheelGeos(wheelR, wheelW);
  const positions = [
    [-trackX, wheelR, frontZ],
    [trackX, wheelR, frontZ],
    [-trackX, wheelR, rearZ],
    [trackX, wheelR, rearZ],
  ];
  for (const [wx, wy, wz] of positions) {
    const t = baseWheel.tireGeo.clone();
    t.translate(wx, wy, wz);
    tireParts.push(t);
    const r = baseWheel.rimGeo.clone();
    r.translate(wx, wy, wz);
    rimParts.push(r);
  }
  baseWheel.tireGeo.dispose();
  baseWheel.rimGeo.dispose();
}

function buildSedanPrototype() {
  const bodyParts = [];
  const trimParts = [];
  const glassParts = [];
  const tireParts = [];
  const rimParts = [];
  const hlParts = [];
  const tlParts = [];

  const wheelR = 0.34;
  const wheelW = 0.22;

  // Lower sculpted sedan body profile extruded across width (facing +Z)
  const lowerShape = new THREE.Shape();
  lowerShape.moveTo(-2.18, 0.32);
  lowerShape.lineTo(2.18, 0.32);
  lowerShape.lineTo(2.26, 0.54);
  lowerShape.lineTo(2.16, 0.88);
  lowerShape.lineTo(0.86, 0.96);
  lowerShape.lineTo(-1.32, 0.96);
  lowerShape.lineTo(-2.22, 0.90);
  lowerShape.lineTo(-2.26, 0.52);
  lowerShape.closePath();

  const lower = new THREE.ExtrudeGeometry(lowerShape, {
    depth: 1.72,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  lower.translate(0, 0, -0.86);
  lower.rotateY(-Math.PI / 2);
  makeBoxUV(lower, 0.55);
  bodyParts.push(lower);

  // Upper cabin roof & pillars silhouette (slightly narrower for automotive tumblehome)
  const cabinShape = new THREE.Shape();
  cabinShape.moveTo(-1.38, 0.94);
  cabinShape.lineTo(0.92, 0.94);
  cabinShape.lineTo(0.32, 1.48);
  cabinShape.lineTo(-0.88, 1.48);
  cabinShape.closePath();

  const roofCap = new THREE.ExtrudeGeometry(cabinShape, {
    depth: 1.38,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  roofCap.translate(0, 0, -0.69);
  roofCap.rotateY(-Math.PI / 2);
  makeBoxUV(roofCap, 0.6);
  bodyParts.push(roofCap);

  // Reflective glass shell slightly wider/taller around window band for crisp recessed look
  const wsFront = new THREE.BoxGeometry(1.36, 0.56, 0.05);
  wsFront.rotateX(-0.74);
  wsFront.translate(0, 1.21, 0.66);
  glassParts.push(wsFront);

  const wsRear = new THREE.BoxGeometry(1.34, 0.52, 0.05);
  wsRear.rotateX(0.76);
  wsRear.translate(0, 1.21, -1.16);
  glassParts.push(wsRear);

  for (const side of [-1, 1]) {
    const sideWin = new THREE.BoxGeometry(0.04, 0.42, 1.54);
    sideWin.translate(side * 0.745, 1.20, -0.24);
    glassParts.push(sideWin);

    // Side wing mirrors
    const mirror = new THREE.BoxGeometry(0.16, 0.10, 0.10);
    mirror.translate(side * 0.92, 1.00, 0.58);
    makeBoxUV(mirror, 2.5);
    bodyParts.push(mirror);

    // Door handles
    for (const hz of [-0.62, 0.12]) {
      const h = new THREE.BoxGeometry(0.05, 0.04, 0.16);
      h.translate(side * 0.92, 0.84, hz);
      makeBoxUV(h, 2.5);
      trimParts.push(h);
    }
  }

  // Front & rear bumpers, radiator grille, wheel-well shadow liners
  const fBump = new THREE.BoxGeometry(1.86, 0.22, 0.16);
  fBump.translate(0, 0.36, 2.26);
  makeBoxUV(fBump, 0.8);
  trimParts.push(fBump);

  const rBump = new THREE.BoxGeometry(1.86, 0.22, 0.16);
  rBump.translate(0, 0.36, -2.26);
  makeBoxUV(rBump, 0.8);
  trimParts.push(rBump);

  const grille = new THREE.BoxGeometry(0.96, 0.22, 0.06);
  grille.translate(0, 0.62, 2.27);
  makeBoxUV(grille, 1.8);
  trimParts.push(grille);

  const belly = new THREE.BoxGeometry(1.66, 0.14, 3.85);
  belly.translate(0, 0.28, 0);
  makeBoxUV(belly, 0.6);
  trimParts.push(belly);

  // Lights
  for (const side of [-1, 1]) {
    const hl = new THREE.BoxGeometry(0.32, 0.14, 0.06);
    hl.translate(side * 0.68, 0.72, 2.24);
    hlParts.push(hl);

    const tl = new THREE.BoxGeometry(0.36, 0.15, 0.06);
    tl.translate(side * 0.66, 0.76, -2.24);
    tlParts.push(tl);
  }

  addFourWheels(tireParts, rimParts, wheelR, wheelW, 0.82, 1.40, -1.36);

  return {
    bodyGeo: mergeParts(bodyParts),
    trimGeo: mergeParts(trimParts),
    glassGeo: mergeParts(glassParts),
    tireGeo: mergeParts(tireParts),
    rimGeo: mergeParts(rimParts),
    hlGeo: mergeParts(hlParts),
    tlGeo: mergeParts(tlParts),
  };
}

function buildSUVPrototype() {
  const bodyParts = [];
  const trimParts = [];
  const glassParts = [];
  const tireParts = [];
  const rimParts = [];
  const hlParts = [];
  const tlParts = [];

  const wheelR = 0.40;
  const wheelW = 0.26;

  // Boxy tall modern SUV lower hull
  const lowerShape = new THREE.Shape();
  lowerShape.moveTo(-2.34, 0.40);
  lowerShape.lineTo(2.26, 0.40);
  lowerShape.lineTo(2.36, 0.66);
  lowerShape.lineTo(2.26, 1.08);
  lowerShape.lineTo(0.92, 1.14);
  lowerShape.lineTo(-2.30, 1.14);
  lowerShape.lineTo(-2.38, 0.64);
  lowerShape.closePath();

  const lower = new THREE.ExtrudeGeometry(lowerShape, {
    depth: 1.88,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  lower.translate(0, 0, -0.94);
  lower.rotateY(-Math.PI / 2);
  makeBoxUV(lower, 0.5);
  bodyParts.push(lower);

  // Full-length SUV cabin greenhouse
  const cabinShape = new THREE.Shape();
  cabinShape.moveTo(-2.22, 1.12);
  cabinShape.lineTo(0.98, 1.12);
  cabinShape.lineTo(0.46, 1.80);
  cabinShape.lineTo(-2.06, 1.80);
  cabinShape.closePath();

  const cabin = new THREE.ExtrudeGeometry(cabinShape, {
    depth: 1.62,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  cabin.translate(0, 0, -0.81);
  cabin.rotateY(-Math.PI / 2);
  makeBoxUV(cabin, 0.55);
  bodyParts.push(cabin);

  // Roof rack rails
  for (const side of [-1, 1]) {
    const rail = new THREE.BoxGeometry(0.06, 0.06, 2.08);
    rail.translate(side * 0.68, 1.88, -0.82);
    makeBoxUV(rail, 1.5);
    trimParts.push(rail);
  }
  for (const cz of [-1.62, -0.12]) {
    const bar = new THREE.BoxGeometry(1.42, 0.04, 0.07);
    bar.translate(0, 1.90, cz);
    makeBoxUV(bar, 1.5);
    trimParts.push(bar);
  }

  // Reflective windows
  const wsFront = new THREE.BoxGeometry(1.56, 0.68, 0.05);
  wsFront.rotateX(-0.62);
  wsFront.translate(0, 1.47, 0.78);
  glassParts.push(wsFront);

  const wsRear = new THREE.BoxGeometry(1.52, 0.58, 0.05);
  wsRear.rotateX(0.24);
  wsRear.translate(0, 1.47, -2.18);
  glassParts.push(wsRear);

  for (const side of [-1, 1]) {
    const sideWin = new THREE.BoxGeometry(0.04, 0.52, 2.38);
    sideWin.translate(side * 0.865, 1.46, -0.78);
    glassParts.push(sideWin);

    const mirror = new THREE.BoxGeometry(0.18, 0.14, 0.10);
    mirror.translate(side * 1.04, 1.22, 0.62);
    makeBoxUV(mirror, 2.5);
    bodyParts.push(mirror);

    // Side running board step
    const step = new THREE.BoxGeometry(0.16, 0.06, 2.06);
    step.translate(side * 0.98, 0.38, -0.02);
    makeBoxUV(step, 1.0);
    trimParts.push(step);
  }

  // Heavy bumpers, grille, undercarriage
  const fBump = new THREE.BoxGeometry(2.02, 0.28, 0.20);
  fBump.translate(0, 0.46, 2.34);
  makeBoxUV(fBump, 0.8);
  trimParts.push(fBump);

  const rBump = new THREE.BoxGeometry(2.02, 0.26, 0.18);
  rBump.translate(0, 0.46, -2.36);
  makeBoxUV(rBump, 0.8);
  trimParts.push(rBump);

  const grille = new THREE.BoxGeometry(1.12, 0.32, 0.06);
  grille.translate(0, 0.82, 2.34);
  makeBoxUV(grille, 1.6);
  trimParts.push(grille);

  const belly = new THREE.BoxGeometry(1.80, 0.16, 4.18);
  belly.translate(0, 0.36, -0.02);
  makeBoxUV(belly, 0.6);
  trimParts.push(belly);

  // Lights
  for (const side of [-1, 1]) {
    const hl = new THREE.BoxGeometry(0.34, 0.18, 0.06);
    hl.translate(side * 0.76, 0.88, 2.32);
    hlParts.push(hl);

    const tl = new THREE.BoxGeometry(0.22, 0.38, 0.06);
    tl.translate(side * 0.84, 0.96, -2.36);
    tlParts.push(tl);
  }

  addFourWheels(tireParts, rimParts, wheelR, wheelW, 0.90, 1.48, -1.46);

  return {
    bodyGeo: mergeParts(bodyParts),
    trimGeo: mergeParts(trimParts),
    glassGeo: mergeParts(glassParts),
    tireGeo: mergeParts(tireParts),
    rimGeo: mergeParts(rimParts),
    hlGeo: mergeParts(hlParts),
    tlGeo: mergeParts(tlParts),
  };
}

function buildPickupPrototype() {
  const bodyParts = [];
  const trimParts = [];
  const glassParts = [];
  const tireParts = [];
  const rimParts = [];
  const hlParts = [];
  const tlParts = [];

  const wheelR = 0.42;
  const wheelW = 0.28;

  // Pickup truck hood + cab lower body
  const frontBody = new THREE.BoxGeometry(1.94, 0.74, 2.68);
  frontBody.translate(0, 0.82, 1.24);
  makeBoxUV(frontBody, 0.5);
  bodyParts.push(frontBody);

  // Pickup cab upper greenhouse
  const cabShape = new THREE.Shape();
  cabShape.moveTo(-0.12, 1.18);
  cabShape.lineTo(1.22, 1.18);
  cabShape.lineTo(0.84, 1.84);
  cabShape.lineTo(-0.08, 1.84);
  cabShape.closePath();

  const cab = new THREE.ExtrudeGeometry(cabShape, {
    depth: 1.70,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  cab.translate(0, 0, -0.85);
  cab.rotateY(-Math.PI / 2);
  makeBoxUV(cab, 0.55);
  bodyParts.push(cab);

  // Rear pickup cargo bed (open top with hollow recessed floor!)
  const bedFloor = new THREE.BoxGeometry(1.92, 0.28, 2.38);
  bedFloor.translate(0, 0.58, -1.36);
  makeBoxUV(bedFloor, 0.5);
  trimParts.push(bedFloor);

  for (const side of [-1, 1]) {
    const bedWall = new THREE.BoxGeometry(0.16, 0.58, 2.40);
    bedWall.translate(side * 0.89, 0.96, -1.36);
    makeBoxUV(bedWall, 0.55);
    bodyParts.push(bedWall);

    const mirror = new THREE.BoxGeometry(0.20, 0.16, 0.10);
    mirror.translate(side * 1.08, 1.28, 0.82);
    makeBoxUV(mirror, 2.5);
    bodyParts.push(mirror);

    // Side glass window
    const sideWin = new THREE.BoxGeometry(0.04, 0.52, 0.92);
    sideWin.translate(side * 0.90, 1.50, 0.44);
    glassParts.push(sideWin);
  }
  const tailgate = new THREE.BoxGeometry(1.94, 0.58, 0.14);
  tailgate.translate(0, 0.96, -2.50);
  makeBoxUV(tailgate, 0.55);
  bodyParts.push(tailgate);

  // Bed front wall behind cab
  const bedFront = new THREE.BoxGeometry(1.92, 0.58, 0.12);
  bedFront.translate(0, 0.96, -0.18);
  makeBoxUV(bedFront, 0.6);
  bodyParts.push(bedFront);

  // Front & rear glass
  const wsFront = new THREE.BoxGeometry(1.64, 0.68, 0.05);
  wsFront.rotateX(-0.52);
  wsFront.translate(0, 1.50, 1.06);
  glassParts.push(wsFront);

  const wsRear = new THREE.BoxGeometry(1.56, 0.48, 0.05);
  wsRear.translate(0, 1.52, -0.13);
  glassParts.push(wsRear);

  // Chassis frame, bumpers, grille
  const frame = new THREE.BoxGeometry(1.52, 0.22, 4.92);
  frame.translate(0, 0.40, 0.02);
  makeBoxUV(frame, 0.55);
  trimParts.push(frame);

  const fBump = new THREE.BoxGeometry(2.04, 0.28, 0.22);
  fBump.translate(0, 0.52, 2.64);
  makeBoxUV(fBump, 0.8);
  trimParts.push(fBump);

  const rBump = new THREE.BoxGeometry(2.04, 0.22, 0.18);
  rBump.translate(0, 0.52, -2.62);
  makeBoxUV(rBump, 0.8);
  trimParts.push(rBump);

  const grille = new THREE.BoxGeometry(1.18, 0.36, 0.06);
  grille.translate(0, 0.90, 2.60);
  makeBoxUV(grille, 1.6);
  trimParts.push(grille);

  // Lights
  for (const side of [-1, 1]) {
    const hl = new THREE.BoxGeometry(0.32, 0.20, 0.06);
    hl.translate(side * 0.76, 0.94, 2.58);
    hlParts.push(hl);

    const tl = new THREE.BoxGeometry(0.18, 0.34, 0.06);
    tl.translate(side * 0.88, 0.96, -2.57);
    tlParts.push(tl);
  }

  addFourWheels(tireParts, rimParts, wheelR, wheelW, 0.92, 1.72, -1.56);

  return {
    bodyGeo: mergeParts(bodyParts),
    trimGeo: mergeParts(trimParts),
    glassGeo: mergeParts(glassParts),
    tireGeo: mergeParts(tireParts),
    rimGeo: mergeParts(rimParts),
    hlGeo: mergeParts(hlParts),
    tlGeo: mergeParts(tlParts),
  };
}

const DEFAULT_COLORS = [
  0xc83228, // crimson red
  0x2c5c8f, // steel blue
  0xd8d8d4, // pearl white
  0x5a626a, // metallic grey
  0x2f6b47, // forest green
  0xd49c2a, // taxi/amber gold
  0x8a4224, // burnt bronze
  0x1d232b, // charcoal black
];

/**
 * Create a pool of independently transformable, crushable, and charrable multi-part
 * civilian vehicles (sedan, suv, pickup truck) using PBR materials from textureLib.
 *
 * @param {THREE.Scene} scene
 * @param {object} textureLib
 * @param {Array<{id:string|number, kind:'sedan'|'suv'|'truck', x:number, y:number, z:number, yaw:number, color?:number|string}>} [specs=[]]
 */
export function createCivVehiclePool(scene, textureLib, specs = []) {
  const poolGroup = new THREE.Group();
  poolGroup.name = 'CivVehiclePool';
  if (scene && typeof scene.add === 'function') {
    scene.add(poolGroup);
  }

  // Build shared geometry prototypes once per kind
  const protos = {
    sedan: buildSedanPrototype(),
    suv: buildSUVPrototype(),
    truck: buildPickupPrototype(),
  };

  // Shared PBR materials from textureLib
  const steelMat = textureLib.getMaterial('steel_dark', { roughness: 0.50, metalness: 0.72 });
  const rubberMat = textureLib.getMaterial('rubber', { roughness: 0.94, metalness: 0.04 });
  const rimMat = textureLib.getMaterial('steel_dark', { roughness: 0.28, metalness: 0.88, color: 0xaab0b6 });
  const glassMat = textureLib.getMaterial('glass', { roughness: 0.12, metalness: 0.88, color: 0x1e3038 });
  const rustBase = textureLib.getMaterial('rust_burnt', { roughness: 0.94, metalness: 0.25 });

  const charredBodyMat = rustBase.clone();
  if (charredBodyMat.color) charredBodyMat.color.setHex(0x3b2c24);
  charredBodyMat.roughness = 0.95;
  charredBodyMat.metalness = 0.22;

  const burningBodyMat = rustBase.clone();
  if (burningBodyMat.color) burningBodyMat.color.setHex(0x52362a);
  burningBodyMat.roughness = 0.90;
  burningBodyMat.metalness = 0.28;
  if (burningBodyMat.emissive) {
    burningBodyMat.emissive.setHex(0x381100);
    burningBodyMat.emissiveIntensity = 0.42;
  }

  const brokenGlassMat = glassMat.clone();
  if (brokenGlassMat.color) brokenGlassMat.color.setHex(0x161414);
  brokenGlassMat.roughness = 0.92;
  brokenGlassMat.metalness = 0.06;
  brokenGlassMat.transparent = true;
  brokenGlassMat.opacity = 0.42;

  const charredTrimMat = steelMat.clone();
  if (charredTrimMat.color) charredTrimMat.color.setHex(0x221c1a);
  charredTrimMat.roughness = 0.95;

  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xfff5dc,
    emissive: 0xffe2a8,
    emissiveIntensity: 1.2,
    roughness: 0.2,
    metalness: 0.1,
  });
  const taillightMat = new THREE.MeshStandardMaterial({
    color: 0x801010,
    emissive: 0xdd1818,
    emissiveIntensity: 1.1,
    roughness: 0.3,
    metalness: 0.1,
  });
  const deadLightMat = new THREE.MeshStandardMaterial({
    color: 0x161618,
    roughness: 0.85,
    metalness: 0.2,
  });

  // Track unique paint materials for clean disposal
  const paintMaterials = [];

  const vehicles = [];
  const initSpecs = [];

  for (let i = 0; i < specs.length; i++) {
    const spec = specs[i] || {};
    const kind = spec.kind === 'suv' || spec.kind === 'truck' ? spec.kind : 'sedan';
    const proto = protos[kind];

    const paintColor =
      spec.color !== undefined ? spec.color : DEFAULT_COLORS[i % DEFAULT_COLORS.length];

    // Automotive clearcoat PBR material borrowing micro-surface normal/roughness maps
    // from steel_dark without darkening bright car paint albedos.
    const bodyMat = new THREE.MeshStandardMaterial({
      color: paintColor,
      roughness: 0.34,
      metalness: 0.46,
      normalMap: steelMat.normalMap || null,
      roughnessMap: steelMat.roughnessMap || null,
    });
    if (bodyMat.normalScale && steelMat.normalMap) {
      bodyMat.normalScale.set(0.18, 0.18);
    }
    paintMaterials.push(bodyMat);

    const g = new THREE.Group();
    g.name = `Civ_${kind}_${spec.id !== undefined ? spec.id : i}`;
    g.rotation.order = 'YXZ';

    const bodyMesh = new THREE.Mesh(proto.bodyGeo, bodyMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    bodyMesh.userData.origMaterial = bodyMat;
    g.add(bodyMesh);

    const trimMesh = new THREE.Mesh(proto.trimGeo, steelMat);
    trimMesh.castShadow = true;
    trimMesh.receiveShadow = true;
    trimMesh.userData.origMaterial = steelMat;
    g.add(trimMesh);

    const glassMesh = new THREE.Mesh(proto.glassGeo, glassMat);
    glassMesh.castShadow = false;
    glassMesh.receiveShadow = true;
    glassMesh.userData.origMaterial = glassMat;
    g.add(glassMesh);

    const tireMesh = new THREE.Mesh(proto.tireGeo, rubberMat);
    tireMesh.castShadow = true;
    tireMesh.receiveShadow = true;
    tireMesh.userData.origMaterial = rubberMat;
    g.add(tireMesh);

    const rimMesh = new THREE.Mesh(proto.rimGeo, rimMat);
    rimMesh.castShadow = false;
    rimMesh.receiveShadow = true;
    rimMesh.userData.origMaterial = rimMat;
    g.add(rimMesh);

    const hlMesh = new THREE.Mesh(proto.hlGeo, headlightMat);
    hlMesh.userData.origMaterial = headlightMat;
    g.add(hlMesh);

    const tlMesh = new THREE.Mesh(proto.tlGeo, taillightMat);
    tlMesh.userData.origMaterial = taillightMat;
    g.add(tlMesh);

    const x = spec.x || 0;
    const y = spec.y || 0;
    const z = spec.z || 0;
    const yaw = spec.yaw || 0;

    const record = {
      id: spec.id !== undefined ? spec.id : i,
      kind,
      x,
      y,
      z,
      vx: 0,
      vy: 0,
      vz: 0,
      rx: 0,
      ry: yaw,
      rz: 0,
      avx: 0,
      avy: 0,
      avz: 0,
      sx: 1,
      sy: 1,
      sz: 1,
      yaw,
      hp: 100,
      crushed: false,
      charred: false,
      glassBroken: false,
      burning: false,
      cookedOff: false,
      settled: true,
      active: true,
      group: g,
      bodyMesh,
      glassMesh,
      _trimMesh: trimMesh,
      _hlMesh: hlMesh,
      _tlMesh: tlMesh,
    };

    initSpecs.push({ x, y, z, yaw });
    vehicles.push(record);
    poolGroup.add(g);
    updateVisual(record);
  }

  function updateVisual(v) {
    if (!v || !v.group) return;

    v.group.visible = v.active !== false;
    v.group.position.set(v.x || 0, v.y || 0, v.z || 0);
    const ry = v.ry !== undefined ? v.ry : v.yaw || 0;
    v.group.rotation.set(v.rx || 0, ry, v.rz || 0);

    const sx = Math.max(0.25, v.sx !== undefined ? v.sx : 1);
    const sy = Math.max(0.25, v.sy !== undefined ? v.sy : 1);
    const sz = Math.max(0.25, v.sz !== undefined ? v.sz : 1);
    v.group.scale.set(sx, sy, sz);

    // Body material swap based on burning / charred state
    if (v.bodyMesh) {
      if (v.burning) {
        if (v.bodyMesh.material !== burningBodyMat) v.bodyMesh.material = burningBodyMat;
      } else if (v.charred || v.cookedOff) {
        if (v.bodyMesh.material !== charredBodyMat) v.bodyMesh.material = charredBodyMat;
      } else if (v.bodyMesh.material !== v.bodyMesh.userData.origMaterial) {
        v.bodyMesh.material = v.bodyMesh.userData.origMaterial;
      }
    }

    // Trim & lights
    const dead = v.charred || v.burning || v.cookedOff;
    if (v._trimMesh) {
      const targetTrim = dead ? charredTrimMat : v._trimMesh.userData.origMaterial;
      if (v._trimMesh.material !== targetTrim) v._trimMesh.material = targetTrim;
    }
    if (v._hlMesh) {
      const targetHl = dead ? deadLightMat : v._hlMesh.userData.origMaterial;
      if (v._hlMesh.material !== targetHl) v._hlMesh.material = targetHl;
    }
    if (v._tlMesh) {
      const targetTl = dead ? deadLightMat : v._tlMesh.userData.origMaterial;
      if (v._tlMesh.material !== targetTl) v._tlMesh.material = targetTl;
    }

    // Glass break visual
    if (v.glassMesh) {
      const targetGlass =
        v.glassBroken || dead ? brokenGlassMat : v.glassMesh.userData.origMaterial;
      if (v.glassMesh.material !== targetGlass) v.glassMesh.material = targetGlass;
    }
  }

  function setAllFromRecords(records) {
    if (!Array.isArray(records)) return;
    for (let i = 0; i < records.length; i++) {
      const rec = records[i];
      if (!rec) continue;
      // Match directly if it's our own record, else lookup by index/id
      if (rec.group) {
        updateVisual(rec);
      } else if (vehicles[i]) {
        Object.assign(vehicles[i], rec);
        updateVisual(vehicles[i]);
      }
    }
  }

  function reset() {
    for (let i = 0; i < vehicles.length; i++) {
      const v = vehicles[i];
      const init = initSpecs[i];
      v.x = init.x;
      v.y = init.y;
      v.z = init.z;
      v.vx = 0;
      v.vy = 0;
      v.vz = 0;
      v.rx = 0;
      v.ry = init.yaw;
      v.rz = 0;
      v.avx = 0;
      v.avy = 0;
      v.avz = 0;
      v.sx = 1;
      v.sy = 1;
      v.sz = 1;
      v.yaw = init.yaw;
      v.hp = 100;
      v.crushed = false;
      v.charred = false;
      v.glassBroken = false;
      v.burning = false;
      v.cookedOff = false;
      v.settled = true;
      v.active = true;
      updateVisual(v);
    }
  }

  function dispose() {
    if (poolGroup.parent) {
      poolGroup.parent.remove(poolGroup);
    }
    for (const kind of Object.keys(protos)) {
      const p = protos[kind];
      for (const geoKey of Object.keys(p)) {
        if (p[geoKey] && typeof p[geoKey].dispose === 'function') {
          p[geoKey].dispose();
        }
      }
    }
    for (const m of paintMaterials) {
      m.dispose();
    }
    charredBodyMat.dispose();
    burningBodyMat.dispose();
    brokenGlassMat.dispose();
    charredTrimMat.dispose();
    headlightMat.dispose();
    taillightMat.dispose();
    deadLightMat.dispose();
  }

  return {
    vehicles,
    group: poolGroup,
    updateVisual,
    setAllFromRecords,
    reset,
    dispose,
  };
}
