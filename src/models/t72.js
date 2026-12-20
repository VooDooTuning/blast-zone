import * as THREE from 'three';
import { mergeParts, makeBoxUV, buildTrackLinks } from './geometryUtils.js';
import { applyVehicleDamageVisual } from './damageStates.js';

function tagMesh(mesh, role, castShadow) {
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  mesh.userData.damageRole = role;
  return mesh;
}

function makeT72RoadWheelGeo(radius, width) {
  const parts = [];
  const dish = new THREE.CylinderGeometry(radius * 0.87, radius * 0.87, width * 0.82, 16);
  dish.rotateZ(Math.PI / 2);
  makeBoxUV(dish, 1.8);
  parts.push(dish);

  // Classic Soviet radial rib spokes on outer face
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const rib = new THREE.BoxGeometry(width * 0.14, 0.045, radius * 0.62);
      rib.rotateX(-a);
      rib.translate(side * width * 0.41, Math.sin(a) * radius * 0.42, Math.cos(a) * radius * 0.42);
      makeBoxUV(rib, 2.5);
      parts.push(rib);
    }
  }

  const hub = new THREE.CylinderGeometry(radius * 0.25, radius * 0.30, width * 1.12, 10);
  hub.rotateZ(Math.PI / 2);
  makeBoxUV(hub, 2.2);
  parts.push(hub);

  return mergeParts(parts);
}

function makeT72TireGeo(radius, width) {
  const g = new THREE.CylinderGeometry(radius, radius, width * 0.86, 18);
  g.rotateZ(Math.PI / 2);
  makeBoxUV(g, 2.0);
  return g;
}

function makeSprocketGeo(radius, width) {
  const parts = [];
  const drum = new THREE.CylinderGeometry(radius * 0.8, radius * 0.8, width * 0.85, 14);
  drum.rotateZ(Math.PI / 2);
  makeBoxUV(drum, 2.0);
  parts.push(drum);

  const teeth = 12;
  for (const side of [-1, 1]) {
    const ring = new THREE.CylinderGeometry(radius * 0.9, radius * 0.9, width * 0.12, 14);
    ring.rotateZ(Math.PI / 2);
    ring.translate(side * width * 0.42, 0, 0);
    makeBoxUV(ring, 2.0);
    parts.push(ring);
    for (let t = 0; t < teeth; t++) {
      const a = (t / teeth) * Math.PI * 2;
      const tooth = new THREE.BoxGeometry(width * 0.11, radius * 0.14, radius * 0.24);
      tooth.rotateX(-a);
      tooth.translate(side * width * 0.42, Math.sin(a) * radius * 0.92, Math.cos(a) * radius * 0.92);
      makeBoxUV(tooth, 2.5);
      parts.push(tooth);
    }
  }

  const hub = new THREE.CylinderGeometry(radius * 0.34, radius * 0.38, width * 1.15, 10);
  hub.rotateZ(Math.PI / 2);
  makeBoxUV(hub, 2.2);
  parts.push(hub);

  return mergeParts(parts);
}

/**
 * Create a detailed T-72B3 main battle tank facing +Z, ground at Y = 0.
 *
 * @param {object} textureLib
 * @param {object} [opts]
 * @param {'od'|'tan'} [opts.colorVariant='od']
 * @param {boolean} [opts.isPlayerTurret=false]
 * @param {boolean} [opts.castShadow=true]
 */
export function createT72(textureLib, opts = {}) {
  const colorVariant = opts.colorVariant === 'tan' ? 'tan' : 'od';
  const castShadow = opts.castShadow !== false;
  const armorKey = colorVariant === 'tan' ? 'armor_tan' : 'armor_od';

  const armorMat = textureLib.getMaterial(armorKey, { roughness: 0.72, metalness: 0.26 });
  const armorDarkMat = textureLib.getMaterial(armorKey, {
    roughness: 0.76,
    metalness: 0.30,
    color: colorVariant === 'tan' ? 0x998464 : 0x3b4534,
  });
  const eraMat = textureLib.getMaterial(armorKey, {
    roughness: 0.68,
    metalness: 0.32,
    color: colorVariant === 'tan' ? 0xb09b79 : 0x4b5740,
  });
  const steelMat = textureLib.getMaterial('steel_dark', { roughness: 0.48, metalness: 0.78 });
  const rubberMat = textureLib.getMaterial('rubber', { roughness: 0.94, metalness: 0.04 });
  const glassMat = textureLib.getMaterial('glass', { roughness: 0.14, metalness: 0.85, color: 0x16242a });
  const barkMat = textureLib.getMaterial('tree_bark', { roughness: 0.92, metalness: 0.02 });

  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xfff3d0,
    emissive: 0xffd78c,
    emissiveIntensity: 1.4,
    roughness: 0.2,
    metalness: 0.1,
  });
  const irLensMat = new THREE.MeshStandardMaterial({
    color: 0x220c10,
    emissive: 0x3a060e,
    emissiveIntensity: 0.5,
    roughness: 0.15,
    metalness: 0.75,
  });
  const boreMat = new THREE.MeshStandardMaterial({
    color: 0x050505,
    roughness: 1.0,
    metalness: 0.0,
  });

  const group = new THREE.Group();
  group.name = 'T72B3';

  const hullGroup = new THREE.Group();
  hullGroup.name = 'T72_Hull';
  group.add(hullGroup);

  const trackOffsetX = 1.38;
  const trackWidth = 0.58;
  const trackLength = 5.95;
  const trackHeight = 0.92;
  const idlerRadius = 0.31;

  // ===================== HULL =====================
  const hullArmorParts = [];
  const hullEraParts = [];
  const hullSteelParts = [];
  const hullRubberParts = [];

  // Compact low Soviet hull side profile
  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(-3.40, 0.56);
  bodyShape.lineTo(-3.16, 0.44);
  bodyShape.lineTo(2.42, 0.44);
  bodyShape.lineTo(3.46, 0.98);  // sharp lower glacis
  bodyShape.lineTo(1.52, 1.38);  // steep sloped upper glacis
  bodyShape.lineTo(-1.38, 1.38); // turret deck
  bodyShape.lineTo(-1.60, 1.46); // slight engine deck rise
  bodyShape.lineTo(-3.36, 1.44); // rear deck
  bodyShape.lineTo(-3.48, 0.98); // rear transom
  bodyShape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 2.18,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  bodyGeo.translate(0, 0, -1.09);
  bodyGeo.rotateY(-Math.PI / 2);
  makeBoxUV(bodyGeo, 0.48);
  hullArmorParts.push(bodyGeo);

  // Upper track fenders / sponsons
  for (const side of [-1, 1]) {
    const fender = new THREE.BoxGeometry(0.68, 0.07, 6.72);
    fender.translate(side * 1.38, 1.02, -0.02);
    makeBoxUV(fender, 0.5);
    hullArmorParts.push(fender);

    // Front sloped mud flap
    const flap = new THREE.BoxGeometry(0.68, 0.34, 0.06);
    flap.rotateX(-0.55);
    flap.translate(side * 1.38, 0.89, 3.38);
    makeBoxUV(flap, 0.8);
    hullRubberParts.push(flap);

    // Long rubber side skirts hanging over upper road wheels (5 segments)
    for (let s = 0; s < 5; s++) {
      const sz = -2.55 + s * 1.25;
      const skirt = new THREE.BoxGeometry(0.04, 0.52, 1.18);
      skirt.translate(side * 1.72, 0.74, sz);
      makeBoxUV(skirt, 0.8);
      hullRubberParts.push(skirt);
    }

    // Heavy Kontakt-5 ERA flank blocks mounted on the forward 3 skirt panels
    for (let e = 0; e < 3; e++) {
      const ez = 0.25 + e * 1.04;
      const eraBlock = new THREE.BoxGeometry(0.11, 0.46, 0.94);
      eraBlock.translate(side * 1.78, 0.80, ez);
      makeBoxUV(eraBlock, 1.2);
      hullEraParts.push(eraBlock);
    }

    // External fender stowage boxes along track guards
    const fBox = new THREE.BoxGeometry(0.42, 0.24, 1.48);
    fBox.translate(side * 1.36, 1.18, -0.45);
    makeBoxUV(fBox, 0.9);
    hullArmorParts.push(fBox);

    // Side armored exhaust port box (left rear prominent on T-72)
    if (side === 1) {
      const exhaust = new THREE.BoxGeometry(0.24, 0.22, 0.86);
      exhaust.translate(1.52, 1.18, -1.96);
      makeBoxUV(exhaust, 1.2);
      hullSteelParts.push(exhaust);
      // Exhaust grille fins
      for (let f = 0; f < 5; f++) {
        const fin = new THREE.BoxGeometry(0.06, 0.16, 0.04);
        fin.translate(1.66, 1.18, -2.28 + f * 0.16);
        makeBoxUV(fin, 2.0);
        hullSteelParts.push(fin);
      }
    }

    // Front tow hooks
    const hook = new THREE.TorusGeometry(0.09, 0.028, 6, 10);
    hook.rotateY(Math.PI / 2);
    hook.translate(side * 0.72, 0.96, 3.52);
    makeBoxUV(hook, 2.0);
    hullSteelParts.push(hook);

    // Headlight pod on left/right front fender
    const hPod = new THREE.BoxGeometry(0.22, 0.16, 0.20);
    hPod.translate(side * 1.18, 1.16, 2.86);
    makeBoxUV(hPod, 1.6);
    hullSteelParts.push(hPod);
  }

  // Kontakt-5 ERA bricks arrayed across the sloped upper glacis (3 rows × 5 cols)
  const glacisAngle = Math.atan2(1.38 - 0.98, 3.46 - 1.52); // ~0.203 rad
  for (let row = 0; row < 3; row++) {
    const t = 0.18 + row * 0.30;
    const zPos = 3.46 - t * (3.46 - 1.52);
    const yPos = 0.98 + t * (1.38 - 0.98) + 0.06;
    for (let col = -2; col <= 2; col++) {
      // Leave small notch for driver periscope on top-center
      if (row === 2 && col === 0) continue;
      const brick = new THREE.BoxGeometry(0.38, 0.095, 0.42);
      brick.rotateX(-glacisAngle);
      brick.translate(col * 0.41, yPos, zPos);
      makeBoxUV(brick, 1.4);
      hullEraParts.push(brick);
    }
  }

  // Lower glacis splash rail (V-shaped deflector bar)
  for (const side of [-1, 1]) {
    const vBar = new THREE.BoxGeometry(1.12, 0.09, 0.05);
    vBar.rotateY(side * 0.28);
    vBar.translate(side * 0.50, 1.14, 2.98);
    makeBoxUV(vBar, 1.6);
    hullSteelParts.push(vBar);
  }

  // Driver hatch & periscope
  const drvHatch = new THREE.CylinderGeometry(0.28, 0.30, 0.07, 12);
  drvHatch.translate(0, 1.40, 1.62);
  makeBoxUV(drvHatch, 1.2);
  hullArmorParts.push(drvHatch);

  // Engine deck intake louvers
  for (let i = 0; i < 8; i++) {
    const slat = new THREE.BoxGeometry(1.88, 0.035, 0.07);
    slat.translate(0, 1.47, -2.18 - i * 0.12);
    makeBoxUV(slat, 1.5);
    hullSteelParts.push(slat);
  }

  // Rear external twin 200L fuel drums mounted on angled steel cradles
  for (const side of [-1, 1]) {
    const drumX = side * 0.58;
    const drum = new THREE.CylinderGeometry(0.28, 0.28, 0.88, 16);
    drum.rotateZ(Math.PI / 2);
    drum.translate(drumX, 1.38, -3.56);
    makeBoxUV(drum, 1.1);
    hullArmorParts.push(drum);

    // Drum reinforcing ribs
    for (const rx of [-0.26, 0, 0.26]) {
      const rib = new THREE.TorusGeometry(0.285, 0.016, 6, 16);
      rib.rotateY(Math.PI / 2);
      rib.translate(drumX + rx, 1.38, -3.56);
      makeBoxUV(rib, 2.0);
      hullSteelParts.push(rib);
    }

    // Steel mounting straps connecting drum to rear transom
    for (const sx of [-0.30, 0.30]) {
      const strap = new THREE.BoxGeometry(0.05, 0.44, 0.52);
      strap.translate(drumX + sx, 1.28, -3.44);
      makeBoxUV(strap, 2.0);
      hullSteelParts.push(strap);
    }
  }

  // Rear deep-fording snorkel tube (strapped horizontally beside engine deck)
  const snorkel = new THREE.CylinderGeometry(0.11, 0.11, 2.15, 12);
  snorkel.rotateZ(Math.PI / 2);
  snorkel.translate(0, 1.56, -3.14);
  makeBoxUV(snorkel, 1.2);
  hullSteelParts.push(snorkel);

  // Classic Soviet rear unditching log below fuel drums
  const logGeo = new THREE.CylinderGeometry(0.13, 0.14, 2.86, 10);
  logGeo.rotateZ(Math.PI / 2);
  logGeo.translate(0, 0.94, -3.52);
  makeBoxUV(logGeo, 1.0);
  hullGroup.add(tagMesh(new THREE.Mesh(logGeo, barkMat), 'canvas', castShadow));

  // ===================== RUNNING GEAR (6 road wheels / side) =====================
  const wheelRimParts = [];
  const wheelTireParts = [];
  const roadWheelR = 0.35;
  const roadWheelY = 0.068 + roadWheelR;
  const roadWheelZs = [-2.02, -1.21, -0.40, 0.41, 1.22, 2.03];

  for (const side of [-1, 1]) {
    const wx = side * trackOffsetX;

    for (let i = 0; i < roadWheelZs.length; i++) {
      const wz = roadWheelZs[i];
      const rim = makeT72RoadWheelGeo(roadWheelR, trackWidth * 0.92);
      rim.translate(wx, roadWheelY, wz);
      wheelRimParts.push(rim);

      const tire = makeT72TireGeo(roadWheelR, trackWidth * 0.92);
      tire.translate(wx, roadWheelY, wz);
      wheelTireParts.push(tire);
    }

    // Front idler
    const endY = trackHeight - idlerRadius - 0.04;
    const idlerZ = trackLength * 0.5 - idlerRadius - 0.03;
    const idlerRim = makeT72RoadWheelGeo(idlerRadius * 0.88, trackWidth * 0.85);
    idlerRim.translate(wx, endY, idlerZ);
    wheelRimParts.push(idlerRim);
    const idlerTire = makeT72TireGeo(idlerRadius * 0.92, trackWidth * 0.85);
    idlerTire.translate(wx, endY, idlerZ);
    wheelTireParts.push(idlerTire);

    // Rear drive sprocket
    const sprocketZ = -(trackLength * 0.5 - idlerRadius - 0.03);
    const sprocket = makeSprocketGeo(idlerRadius * 0.96, trackWidth * 0.94);
    sprocket.translate(wx, endY, sprocketZ);
    hullSteelParts.push(sprocket);

    // 3 Return rollers
    for (const rz of [-1.25, 0.0, 1.25]) {
      const roller = new THREE.CylinderGeometry(0.10, 0.10, trackWidth * 0.65, 10);
      roller.rotateZ(Math.PI / 2);
      roller.translate(wx, 0.77, rz);
      makeBoxUV(roller, 2.0);
      wheelTireParts.push(roller);
    }

    const trackInst = buildTrackLinks(trackLength, trackHeight, idlerRadius, 76, steelMat, trackWidth);
    trackInst.position.x = wx;
    trackInst.castShadow = castShadow;
    hullGroup.add(trackInst);
  }

  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(hullArmorParts), armorMat), 'armor', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(hullEraParts), eraMat), 'armor', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(hullSteelParts), steelMat), 'metal', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(wheelRimParts), armorDarkMat), 'armor', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(wheelTireParts), rubberMat), 'rubber', castShadow));

  // Hull headlights
  const hlParts = [];
  for (const side of [-1, 1]) {
    const hl = new THREE.CylinderGeometry(0.065, 0.065, 0.04, 10);
    hl.rotateX(Math.PI / 2);
    hl.translate(side * 1.18, 1.16, 2.97);
    hlParts.push(hl);
  }
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(hlParts), headlightMat), 'light', false));

  // ===================== TURRET GROUP (Cleanly detachable!) =====================
  const turretGroup = new THREE.Group();
  turretGroup.name = 'T72_Turret';
  turretGroup.position.set(0, 1.40, 0.24);
  group.add(turretGroup);

  const turretArmorParts = [];
  const turretEraParts = [];
  const turretSteelParts = [];
  const turretGlassParts = [];

  // Rounded cast turret dome via LatheGeometry
  const profile = [
    new THREE.Vector2(0.0, 0.78),
    new THREE.Vector2(0.86, 0.78),
    new THREE.Vector2(1.16, 0.70),
    new THREE.Vector2(1.38, 0.48),
    new THREE.Vector2(1.48, 0.20),
    new THREE.Vector2(1.42, 0.02),
    new THREE.Vector2(0.0, 0.0),
  ];
  const domeGeo = new THREE.LatheGeometry(profile, 22);
  domeGeo.scale(1.06, 1.0, 1.14); // slightly elongated front-to-back like real cast T-72 turret
  makeBoxUV(domeGeo, 0.48);
  turretArmorParts.push(domeGeo);

  // Sculpted angled front cheek armor pads flanking mantlet
  for (const side of [-1, 1]) {
    const cheek = new THREE.BoxGeometry(0.82, 0.56, 0.74);
    cheek.rotateX(-0.26);
    cheek.rotateY(side * -0.52);
    cheek.translate(side * 0.78, 0.36, 1.12);
    makeBoxUV(cheek, 0.65);
    turretArmorParts.push(cheek);
  }

  // Iconic Kontakt-5 ERA wedge bricks curving around the front turret arc
  const eraAngles = [-1.10, -0.78, -0.46, 0.46, 0.78, 1.10];
  for (const ang of eraAngles) {
    const dist = 1.56;
    const ex = Math.sin(ang) * dist;
    const ez = Math.cos(ang) * dist * 1.06;
    // Upper wedge brick angled sharply backward
    const wedge = new THREE.BoxGeometry(0.46, 0.38, 0.24);
    wedge.rotateX(-0.34);
    wedge.rotateY(ang);
    wedge.translate(ex, 0.42, ez);
    makeBoxUV(wedge, 1.2);
    turretEraParts.push(wedge);

    // Lower cheek lip
    const lip = new THREE.BoxGeometry(0.44, 0.22, 0.16);
    lip.rotateX(0.32);
    lip.rotateY(ang);
    lip.translate(ex * 0.99, 0.19, ez * 0.99);
    makeBoxUV(lip, 1.2);
    turretEraParts.push(lip);
  }

  // Rear turret stowage box
  const rearBox = new THREE.BoxGeometry(1.52, 0.42, 0.52);
  rearBox.translate(0, 0.42, -1.62);
  makeBoxUV(rearBox, 0.8);
  turretArmorParts.push(rearBox);

  // Side turret stowage cans/boxes
  for (const side of [-1, 1]) {
    const sBox = new THREE.BoxGeometry(0.28, 0.32, 0.98);
    sBox.rotateY(side * 0.22);
    sBox.translate(side * 1.56, 0.38, -0.58);
    makeBoxUV(sBox, 0.9);
    turretArmorParts.push(sBox);
  }

  // IR Searchlight (Luna-2) mounted to the right of the gun barrel
  const lunaBracket = new THREE.BoxGeometry(0.14, 0.12, 0.36);
  lunaBracket.translate(-0.72, 0.44, 1.52);
  makeBoxUV(lunaBracket, 1.8);
  turretSteelParts.push(lunaBracket);

  const lunaHousing = new THREE.CylinderGeometry(0.19, 0.18, 0.26, 14);
  lunaHousing.rotateX(Math.PI / 2);
  lunaHousing.translate(-0.76, 0.54, 1.68);
  makeBoxUV(lunaHousing, 1.5);
  turretArmorParts.push(lunaHousing);

  const lunaHood = new THREE.CylinderGeometry(0.20, 0.20, 0.12, 14, 1, true);
  lunaHood.rotateX(Math.PI / 2);
  lunaHood.translate(-0.76, 0.54, 1.84);
  makeBoxUV(lunaHood, 1.8);
  turretSteelParts.push(lunaHood);

  const lunaLens = new THREE.CircleGeometry(0.16, 14);
  lunaLens.translate(-0.76, 0.54, 1.815);
  turretGroup.add(tagMesh(new THREE.Mesh(lunaLens, irLensMat), 'glass', false));

  // Gunner Sosna-U thermal sight housing (left-front roof)
  const sightBox = new THREE.BoxGeometry(0.36, 0.26, 0.40);
  sightBox.translate(0.58, 0.88, 0.56);
  makeBoxUV(sightBox, 1.2);
  turretArmorParts.push(sightBox);
  const sightGlass = new THREE.BoxGeometry(0.24, 0.14, 0.04);
  sightGlass.translate(0.58, 0.89, 0.77);
  turretGlassParts.push(sightGlass);

  // Twin 902B Tucha smoke grenade launcher clusters (4 tubes per side)
  for (const side of [-1, 1]) {
    const cluster = new THREE.BoxGeometry(0.26, 0.16, 0.16);
    cluster.translate(side * 1.46, 0.54, 0.58);
    makeBoxUV(cluster, 1.6);
    turretSteelParts.push(cluster);
    for (let t = 0; t < 4; t++) {
      const tube = new THREE.CylinderGeometry(0.036, 0.036, 0.30, 8);
      tube.rotateX(Math.PI / 2 - 0.36 - (t % 2) * 0.16);
      tube.rotateY(side * (-0.28 - t * 0.08));
      tube.translate(side * (1.42 + t * 0.055), 0.58 + (t % 2) * 0.075, 0.74);
      makeBoxUV(tube, 2.2);
      turretSteelParts.push(tube);
    }
  }

  // Commander cupola (right roof) with hatch & NSVT 12.7mm AA MG
  const cmdRing = new THREE.CylinderGeometry(0.38, 0.42, 0.18, 12);
  cmdRing.translate(-0.56, 0.85, -0.34);
  makeBoxUV(cmdRing, 1.1);
  turretArmorParts.push(cmdRing);

  const cmdHatch = new THREE.CylinderGeometry(0.31, 0.33, 0.06, 12);
  cmdHatch.translate(-0.56, 0.96, -0.34);
  makeBoxUV(cmdHatch, 1.1);
  turretEraParts.push(cmdHatch);

  // NSVT MG on commander cupola
  const mgX = -0.56;
  const mgY = 0.98;
  const mgZ = -0.02;
  const mgPost = new THREE.CylinderGeometry(0.03, 0.04, 0.24, 8);
  mgPost.translate(mgX, mgY + 0.12, mgZ);
  makeBoxUV(mgPost, 2.5);
  turretSteelParts.push(mgPost);

  const mgBody = new THREE.BoxGeometry(0.11, 0.13, 0.62);
  mgBody.translate(mgX, mgY + 0.28, mgZ + 0.10);
  makeBoxUV(mgBody, 2.4);
  turretSteelParts.push(mgBody);

  const mgAmmo = new THREE.BoxGeometry(0.14, 0.16, 0.26);
  mgAmmo.translate(mgX + 0.13, mgY + 0.25, mgZ + 0.12);
  makeBoxUV(mgAmmo, 2.0);
  turretEraParts.push(mgAmmo);

  const mgBarrel = new THREE.CylinderGeometry(0.018, 0.024, 0.96, 8);
  mgBarrel.rotateX(Math.PI / 2);
  mgBarrel.translate(mgX, mgY + 0.29, mgZ + 0.82);
  makeBoxUV(mgBarrel, 2.6);
  turretSteelParts.push(mgBarrel);

  // Gunner hatch (left roof)
  const gnrHatch = new THREE.CylinderGeometry(0.30, 0.33, 0.09, 12);
  gnrHatch.translate(0.56, 0.81, -0.36);
  makeBoxUV(gnrHatch, 1.1);
  turretEraParts.push(gnrHatch);

  // Whip antenna
  const ant = new THREE.CylinderGeometry(0.008, 0.016, 2.0, 6);
  ant.rotateX(-0.16);
  ant.translate(0.92, 1.72, -1.24);
  makeBoxUV(ant, 2.0);
  turretSteelParts.push(ant);

  turretGroup.add(tagMesh(new THREE.Mesh(mergeParts(turretArmorParts), armorMat), 'armor', castShadow));
  turretGroup.add(tagMesh(new THREE.Mesh(mergeParts(turretEraParts), eraMat), 'armor', castShadow));
  turretGroup.add(tagMesh(new THREE.Mesh(mergeParts(turretSteelParts), steelMat), 'metal', castShadow));
  turretGroup.add(tagMesh(new THREE.Mesh(mergeParts(turretGlassParts), glassMat), 'glass', false));

  // ===================== GUN GROUP (125mm 2A46M Smoothbore) =====================
  const gunGroup = new THREE.Group();
  gunGroup.name = 'T72_Gun125mm';
  gunGroup.position.set(0, 0.38, 1.44);
  turretGroup.add(gunGroup);

  const mantletParts = [];
  const barrelParts = [];

  const mantlet = new THREE.BoxGeometry(0.68, 0.44, 0.36);
  mantlet.translate(0, 0, 0.02);
  makeBoxUV(mantlet, 1.0);
  mantletParts.push(mantlet);

  const canvasBoot = new THREE.CylinderGeometry(0.17, 0.21, 0.30, 12);
  canvasBoot.rotateX(Math.PI / 2);
  canvasBoot.translate(0, 0, 0.26);
  makeBoxUV(canvasBoot, 1.5);
  mantletParts.push(canvasBoot);

  // Rear thermal sleeve
  const rearTube = new THREE.CylinderGeometry(0.10, 0.112, 1.95, 14);
  rearTube.rotateX(Math.PI / 2);
  rearTube.translate(0, 0, 1.32);
  makeBoxUV(rearTube, 1.2);
  barrelParts.push(rearTube);

  // Central bore evacuator (fume extractor)
  const evac = new THREE.CylinderGeometry(0.148, 0.148, 0.92, 16);
  evac.rotateX(Math.PI / 2);
  evac.translate(0, 0, 2.72);
  makeBoxUV(evac, 1.2);
  barrelParts.push(evac);

  const eRear = new THREE.CylinderGeometry(0.148, 0.10, 0.16, 16);
  eRear.rotateX(Math.PI / 2);
  eRear.translate(0, 0, 2.18);
  makeBoxUV(eRear, 1.2);
  barrelParts.push(eRear);

  const eFront = new THREE.CylinderGeometry(0.095, 0.148, 0.16, 16);
  eFront.rotateX(Math.PI / 2);
  eFront.translate(0, 0, 3.26);
  makeBoxUV(eFront, 1.2);
  barrelParts.push(eFront);

  // Forward barrel tube
  const fwdTube = new THREE.CylinderGeometry(0.082, 0.092, 1.68, 14);
  fwdTube.rotateX(Math.PI / 2);
  fwdTube.translate(0, 0, 4.16);
  makeBoxUV(fwdTube, 1.2);
  barrelParts.push(fwdTube);

  // Sleeve retaining rings
  for (const rz of [0.85, 1.65, 3.65, 4.55]) {
    const band = new THREE.CylinderGeometry(0.112, 0.112, 0.045, 14);
    band.rotateX(Math.PI / 2);
    band.translate(0, 0, rz);
    makeBoxUV(band, 2.0);
    barrelParts.push(band);
  }

  const barrelTipZ = 5.05;
  const muzzle = new THREE.CylinderGeometry(0.092, 0.088, 0.16, 14);
  muzzle.rotateX(Math.PI / 2);
  muzzle.translate(0, 0, barrelTipZ - 0.08);
  makeBoxUV(muzzle, 2.0);
  barrelParts.push(muzzle);

  gunGroup.add(tagMesh(new THREE.Mesh(mergeParts(mantletParts), armorDarkMat), 'armor', castShadow));
  gunGroup.add(tagMesh(new THREE.Mesh(mergeParts(barrelParts), armorDarkMat), 'armor', castShadow));

  const boreDisk = new THREE.Mesh(new THREE.CircleGeometry(0.06, 12), boreMat);
  boreDisk.position.set(0, 0, barrelTipZ + 0.004);
  boreDisk.userData.ignoreDamageState = true;
  gunGroup.add(boreDisk);

  const muzzleAnchor = new THREE.Object3D();
  muzzleAnchor.name = 'T72_MuzzleAnchor';
  muzzleAnchor.position.set(0, 0, barrelTipZ + 0.04);
  gunGroup.add(muzzleAnchor);

  const basePosition = group.position.clone();
  const turretBasePos = turretGroup.position.clone();
  const turretBaseRot = turretGroup.rotation.clone();
  const gunBaseRot = gunGroup.rotation.clone();

  const _pos = new THREE.Vector3();
  const _dir = new THREE.Vector3();

  const api = {
    group,
    hullGroup,
    turretGroup,
    gunGroup,
    muzzleAnchor,
    basePosition,
    damageState: 'intact',
    turretDetached: false,

    setAim(yawRad, pitchRad) {
      turretGroup.rotation.y = yawRad;
      const clampedPitch = Math.max(-0.12, Math.min(0.30, pitchRad));
      gunGroup.rotation.x = -clampedPitch;
    },

    getMuzzleWorld() {
      group.updateMatrixWorld(true);
      muzzleAnchor.getWorldPosition(_pos);
      muzzleAnchor.getWorldDirection(_dir);
      return { pos: _pos.clone(), dir: _dir.normalize().clone() };
    },

    detachTurret(newParent = null) {
      if (api.turretDetached) return turretGroup;
      if (newParent && newParent !== turretGroup.parent) {
        turretGroup.updateMatrixWorld(true);
        newParent.attach(turretGroup);
      }
      api.turretDetached = true;
      return turretGroup;
    },

    reattachTurret() {
      if (turretGroup.parent !== group) {
        group.add(turretGroup);
      }
      turretGroup.position.copy(turretBasePos);
      turretGroup.rotation.copy(turretBaseRot);
      turretGroup.visible = true;
      api.turretDetached = false;
    },

    setDamageState(state) {
      applyVehicleDamageVisual(api, state, textureLib);
    },

    getRaycastTargets() {
      const targets = [];
      group.traverse((obj) => {
        if (obj.isMesh && !obj.userData.ignoreDamageState) {
          targets.push(obj);
        }
      });
      return targets;
    },

    reset() {
      group.position.copy(basePosition);
      group.rotation.set(0, 0, 0);
      api.reattachTurret();
      gunGroup.rotation.copy(gunBaseRot);
      api.setDamageState('intact');
    },
  };

  return api;
}
