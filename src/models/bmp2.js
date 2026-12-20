import * as THREE from 'three';
import { mergeParts, makeBoxUV, buildTrackLinks } from './geometryUtils.js';
import { applyVehicleDamageVisual } from './damageStates.js';

function tagMesh(mesh, role, castShadow) {
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  mesh.userData.damageRole = role;
  return mesh;
}

function makeBmpWheelGeo(radius, width) {
  const parts = [];
  const rim = new THREE.CylinderGeometry(radius * 0.84, radius * 0.84, width * 0.84, 14);
  rim.rotateZ(Math.PI / 2);
  makeBoxUV(rim, 2.0);
  parts.push(rim);

  const hub = new THREE.CylinderGeometry(radius * 0.3, radius * 0.34, width * 1.15, 10);
  hub.rotateZ(Math.PI / 2);
  makeBoxUV(hub, 2.4);
  parts.push(hub);

  return mergeParts(parts);
}

function makeBmpTireGeo(radius, width) {
  const g = new THREE.CylinderGeometry(radius, radius, width * 0.86, 16);
  g.rotateZ(Math.PI / 2);
  makeBoxUV(g, 2.0);
  return g;
}

function makeBmpSprocketGeo(radius, width) {
  const parts = [];
  const drum = new THREE.CylinderGeometry(radius * 0.78, radius * 0.78, width * 0.88, 12);
  drum.rotateZ(Math.PI / 2);
  makeBoxUV(drum, 2.0);
  parts.push(drum);

  const teeth = 10;
  for (const side of [-1, 1]) {
    const ring = new THREE.CylinderGeometry(radius * 0.88, radius * 0.88, width * 0.14, 12);
    ring.rotateZ(Math.PI / 2);
    ring.translate(side * width * 0.42, 0, 0);
    makeBoxUV(ring, 2.0);
    parts.push(ring);
    for (let t = 0; t < teeth; t++) {
      const a = (t / teeth) * Math.PI * 2;
      const tooth = new THREE.BoxGeometry(width * 0.12, radius * 0.15, radius * 0.25);
      tooth.rotateX(-a);
      tooth.translate(side * width * 0.42, Math.sin(a) * radius * 0.92, Math.cos(a) * radius * 0.92);
      makeBoxUV(tooth, 2.5);
      parts.push(tooth);
    }
  }

  return mergeParts(parts);
}

/**
 * Create a detailed BMP-2 infantry fighting vehicle facing +Z, ground at Y = 0.
 *
 * @param {object} textureLib
 * @param {object} [opts]
 * @param {'od'|'tan'} [opts.colorVariant='od']
 * @param {boolean} [opts.castShadow=true]
 */
export function createBMP2(textureLib, opts = {}) {
  const colorVariant = opts.colorVariant === 'tan' ? 'tan' : 'od';
  const castShadow = opts.castShadow !== false;
  const armorKey = colorVariant === 'tan' ? 'armor_tan' : 'armor_od';

  const armorMat = textureLib.getMaterial(armorKey, { roughness: 0.72, metalness: 0.25 });
  const armorDarkMat = textureLib.getMaterial(armorKey, {
    roughness: 0.76,
    metalness: 0.28,
    color: colorVariant === 'tan' ? 0x998464 : 0x3b4534,
  });
  const steelMat = textureLib.getMaterial('steel_dark', { roughness: 0.46, metalness: 0.80 });
  const rubberMat = textureLib.getMaterial('rubber', { roughness: 0.94, metalness: 0.04 });
  const glassMat = textureLib.getMaterial('glass', { roughness: 0.14, metalness: 0.85, color: 0x16242a });

  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xfff3d0,
    emissive: 0xffd78c,
    emissiveIntensity: 1.4,
    roughness: 0.2,
    metalness: 0.1,
  });
  const boreMat = new THREE.MeshStandardMaterial({
    color: 0x050505,
    roughness: 1.0,
    metalness: 0.0,
  });

  const group = new THREE.Group();
  group.name = 'BMP2';

  const hullGroup = new THREE.Group();
  hullGroup.name = 'BMP2_Hull';
  group.add(hullGroup);

  const trackOffsetX = 1.28;
  const trackWidth = 0.34;
  const trackLength = 5.65;
  const trackHeight = 0.74;
  const endWheelR = 0.25;

  // ===================== BOAT-SHAPED HULL =====================
  const hullArmorParts = [];
  const hullDarkParts = [];
  const hullSteelParts = [];
  const hullGlassParts = [];

  // Long sharp amphibious boat-shaped hull profile
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-3.26, 0.56);
  hullShape.lineTo(-2.98, 0.40);
  hullShape.lineTo(2.42, 0.40);
  hullShape.lineTo(3.38, 1.04);  // sharp prow nose edge!
  hullShape.lineTo(1.12, 1.42);  // long sharply raked ribbed upper glacis
  hullShape.lineTo(-3.04, 1.44); // long flat troop compartment roof
  hullShape.lineTo(-3.36, 1.32); // angled rear troop door bevel
  hullShape.lineTo(-3.36, 0.66); // lower rear transom
  hullShape.closePath();

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 2.08,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  hullGeo.translate(0, 0, -1.04);
  hullGeo.rotateY(-Math.PI / 2);
  makeBoxUV(hullGeo, 0.48);
  hullArmorParts.push(hullGeo);

  // Upper track sponsons curving sharply down into thin side skirts
  for (const side of [-1, 1]) {
    const sponson = new THREE.BoxGeometry(0.56, 0.24, 6.24);
    sponson.translate(side * 1.26, 0.96, -0.02);
    makeBoxUV(sponson, 0.55);
    hullArmorParts.push(sponson);

    // Thin armored side skirt covering upper track run
    const skirt = new THREE.BoxGeometry(0.055, 0.34, 5.56);
    skirt.translate(side * 1.54, 0.72, -0.04);
    makeBoxUV(skirt, 0.7);
    hullDarkParts.push(skirt);

    // Angled side flank upper armor slope
    const flank = new THREE.BoxGeometry(0.22, 0.46, 5.05);
    flank.rotateZ(side * 0.42);
    flank.translate(side * 1.16, 1.22, -0.62);
    makeBoxUV(flank, 0.55);
    hullArmorParts.push(flank);

    // Front flared hydrodynamic fenders
    const fFender = new THREE.BoxGeometry(0.54, 0.14, 0.62);
    fFender.rotateX(0.32);
    fFender.translate(side * 1.26, 0.92, 3.06);
    makeBoxUV(fFender, 0.8);
    hullDarkParts.push(fFender);

    // Front headlight guard & housing
    const hPod = new THREE.BoxGeometry(0.18, 0.14, 0.22);
    hPod.translate(side * 1.06, 1.20, 2.38);
    makeBoxUV(hPod, 1.6);
    hullSteelParts.push(hPod);

    // Side infantry firing ports (3 along rear flanks)
    for (let f = 0; f < 3; f++) {
      const fz = -0.88 - f * 0.82;
      const port = new THREE.CylinderGeometry(0.06, 0.065, 0.08, 8);
      port.rotateZ(Math.PI / 2);
      port.translate(side * 1.25, 1.20, fz);
      makeBoxUV(port, 2.5);
      hullSteelParts.push(port);

      const vBlock = new THREE.BoxGeometry(0.04, 0.05, 0.14);
      vBlock.translate(side * 1.16, 1.38, fz);
      hullGlassParts.push(vBlock);
    }

    // Front tow hooks
    const hook = new THREE.TorusGeometry(0.075, 0.024, 6, 10);
    hook.rotateY(Math.PI / 2);
    hook.translate(side * 0.68, 0.94, 3.38);
    makeBoxUV(hook, 2.2);
    hullSteelParts.push(hook);
  }

  // Iconic ribbed upper glacis engine hatch & wave deflector (trim vane)
  const glacisAngle = Math.atan2(1.42 - 1.04, 3.38 - 1.12); // ~0.167 rad
  const trimVane = new THREE.BoxGeometry(2.38, 0.05, 0.56);
  trimVane.rotateX(glacisAngle + 0.06);
  trimVane.translate(0, 1.12, 3.04);
  makeBoxUV(trimVane, 0.7);
  hullDarkParts.push(trimVane);

  // Ribbed engine access panel on upper glacis
  for (let r = 0; r < 6; r++) {
    const rib = new THREE.BoxGeometry(1.12, 0.035, 0.06);
    rib.rotateX(glacisAngle);
    rib.translate(-0.12, 1.23 + r * 0.025, 2.48 - r * 0.16);
    makeBoxUV(rib, 1.5);
    hullDarkParts.push(rib);
  }

  // Prominent right-side engine exhaust louver grille housing
  const exhBox = new THREE.BoxGeometry(0.68, 0.09, 1.12);
  exhBox.rotateX(glacisAngle);
  exhBox.translate(-0.74, 1.33, 1.88);
  makeBoxUV(exhBox, 1.2);
  hullSteelParts.push(exhBox);
  for (let l = 0; l < 6; l++) {
    const louver = new THREE.BoxGeometry(0.58, 0.04, 0.06);
    louver.translate(-0.74, 1.38 + l * 0.008, 2.26 - l * 0.16);
    makeBoxUV(louver, 1.8);
    hullSteelParts.push(louver);
  }

  // Driver hatch & periscopes (left front behind engine deck)
  const drvHatch = new THREE.CylinderGeometry(0.28, 0.30, 0.07, 12);
  drvHatch.translate(0.56, 1.46, 0.92);
  makeBoxUV(drvHatch, 1.2);
  hullDarkParts.push(drvHatch);

  for (const ox of [0.42, 0.56, 0.70]) {
    const peri = new THREE.BoxGeometry(0.09, 0.055, 0.08);
    peri.translate(ox, 1.50, 1.12);
    makeBoxUV(peri, 2.2);
    hullSteelParts.push(peri);
    const pg = new THREE.BoxGeometry(0.07, 0.03, 0.02);
    pg.translate(ox, 1.50, 1.165);
    hullGlassParts.push(pg);
  }

  // Twin rear troop fuel-tank doors with recessed ribs, hinges, handles & firing ports
  for (const side of [-1, 1]) {
    const doorX = side * 0.50;
    const door = new THREE.BoxGeometry(0.88, 0.68, 0.11);
    door.translate(doorX, 1.00, -3.38);
    makeBoxUV(door, 0.9);
    hullArmorParts.push(door);

    // Recessed frame surround
    const frame = new THREE.BoxGeometry(0.76, 0.56, 0.05);
    frame.translate(doorX, 1.00, -3.44);
    makeBoxUV(frame, 1.1);
    hullDarkParts.push(frame);

    // Vertical stiffening ribs
    for (const rx of [-0.22, 0.22]) {
      const dRib = new THREE.BoxGeometry(0.04, 0.52, 0.07);
      dRib.translate(doorX + rx, 1.00, -3.45);
      makeBoxUV(dRib, 1.8);
      hullSteelParts.push(dRib);
    }

    // Center hinges & handle
    for (const hy of [0.80, 1.20]) {
      const hinge = new THREE.CylinderGeometry(0.025, 0.025, 0.10, 6);
      hinge.translate(side * 0.94, hy, -3.43);
      makeBoxUV(hinge, 2.5);
      hullSteelParts.push(hinge);
    }
    const handle = new THREE.BoxGeometry(0.14, 0.035, 0.06);
    handle.translate(side * 0.18, 0.98, -3.48);
    makeBoxUV(handle, 2.5);
    hullSteelParts.push(handle);

    // Door vision block
    const dGlass = new THREE.BoxGeometry(0.14, 0.06, 0.03);
    dGlass.translate(doorX, 1.18, -3.465);
    hullGlassParts.push(dGlass);
  }

  // Rear troop compartment roof hatches (2 pairs)
  for (const side of [-1, 1]) {
    const rHatch = new THREE.BoxGeometry(0.58, 0.06, 0.88);
    rHatch.translate(side * 0.44, 1.47, -2.42);
    makeBoxUV(rHatch, 1.0);
    hullDarkParts.push(rHatch);
  }

  // ===================== RUNNING GEAR (6 road wheels / side, FRONT drive sprocket) =====================
  const wheelRimParts = [];
  const wheelTireParts = [];
  const roadWheelR = 0.275;
  const roadWheelY = 0.068 + roadWheelR;
  const roadWheelZs = [-1.96, -1.18, -0.40, 0.38, 1.16, 1.94];

  for (const side of [-1, 1]) {
    const wx = side * trackOffsetX;

    for (let i = 0; i < roadWheelZs.length; i++) {
      const wz = roadWheelZs[i];
      const rim = makeBmpWheelGeo(roadWheelR, trackWidth * 0.92);
      rim.translate(wx, roadWheelY, wz);
      wheelRimParts.push(rim);

      const tire = makeBmpTireGeo(roadWheelR, trackWidth * 0.92);
      tire.translate(wx, roadWheelY, wz);
      wheelTireParts.push(tire);
    }

    const endY = trackHeight - endWheelR - 0.035;
    const endZ = trackLength * 0.5 - endWheelR - 0.025;

    // Front toothed drive sprocket (BMP-2 front-engine layout)
    const sprocket = makeBmpSprocketGeo(endWheelR * 0.96, trackWidth * 0.96);
    sprocket.translate(wx, endY, endZ);
    hullSteelParts.push(sprocket);

    // Rear idler wheel
    const idlerRim = makeBmpWheelGeo(endWheelR * 0.88, trackWidth * 0.86);
    idlerRim.translate(wx, endY, -endZ);
    wheelRimParts.push(idlerRim);
    const idlerTire = makeBmpTireGeo(endWheelR * 0.92, trackWidth * 0.86);
    idlerTire.translate(wx, endY, -endZ);
    wheelTireParts.push(idlerTire);

    // 3 small return rollers
    for (const rz of [-1.18, 0.0, 1.18]) {
      const roller = new THREE.CylinderGeometry(0.08, 0.08, trackWidth * 0.65, 8);
      roller.rotateZ(Math.PI / 2);
      roller.translate(wx, 0.63, rz);
      makeBoxUV(roller, 2.0);
      wheelTireParts.push(roller);
    }

    // Instanced narrow BMP track links
    const trackInst = buildTrackLinks(trackLength, trackHeight, endWheelR, 74, steelMat, trackWidth);
    trackInst.position.x = wx;
    trackInst.castShadow = castShadow;
    hullGroup.add(trackInst);
  }

  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(hullArmorParts), armorMat), 'armor', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(hullDarkParts), armorDarkMat), 'armor', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(hullSteelParts), steelMat), 'metal', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(hullGlassParts), glassMat), 'glass', false));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(wheelRimParts), armorDarkMat), 'armor', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(wheelTireParts), rubberMat), 'rubber', castShadow));

  // Hull headlights
  const hlParts = [];
  for (const side of [-1, 1]) {
    const hl = new THREE.CylinderGeometry(0.055, 0.055, 0.04, 10);
    hl.rotateX(Math.PI / 2);
    hl.translate(side * 1.06, 1.20, 2.50);
    hlParts.push(hl);
  }
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(hlParts), headlightMat), 'light', false));

  // ===================== TURRET GROUP (Low wide two-man BMP-2 turret) =====================
  const turretGroup = new THREE.Group();
  turretGroup.name = 'BMP2_Turret';
  turretGroup.position.set(0, 1.44, -0.36);
  group.add(turretGroup);

  const turretArmorParts = [];
  const turretDarkParts = [];
  const turretSteelParts = [];
  const turretGlassParts = [];

  // Low wide conical-polygonal turret shell via LatheGeometry scaled wide
  const tProfile = [
    new THREE.Vector2(0.0, 0.56),
    new THREE.Vector2(0.86, 0.56),
    new THREE.Vector2(1.06, 0.34),
    new THREE.Vector2(1.16, 0.04),
    new THREE.Vector2(0.0, 0.0),
  ];
  const tDome = new THREE.LatheGeometry(tProfile, 16);
  tDome.scale(1.12, 1.0, 1.18);
  makeBoxUV(tDome, 0.58);
  turretArmorParts.push(tDome);

  // Extended rear bustle stowage shelf
  const tRear = new THREE.BoxGeometry(1.52, 0.28, 0.44);
  tRear.translate(0, 0.36, -1.16);
  makeBoxUV(tRear, 0.9);
  turretDarkParts.push(tRear);

  // Gunner & Commander twin roof hatches
  for (const side of [-1, 1]) {
    const hatch = new THREE.CylinderGeometry(0.29, 0.31, 0.08, 12);
    hatch.translate(side * 0.44, 0.58, -0.18);
    makeBoxUV(hatch, 1.2);
    turretDarkParts.push(hatch);
  }

  // Gunner primary optic sight housing (left front)
  const gSight = new THREE.BoxGeometry(0.26, 0.22, 0.34);
  gSight.translate(0.56, 0.64, 0.46);
  makeBoxUV(gSight, 1.4);
  turretArmorParts.push(gSight);
  const gGlass = new THREE.BoxGeometry(0.18, 0.11, 0.03);
  gGlass.translate(0.56, 0.64, 0.64);
  turretGlassParts.push(gGlass);

  // Commander IR spotlight (small housing right front)
  const cIr = new THREE.CylinderGeometry(0.09, 0.09, 0.16, 10);
  cIr.rotateX(Math.PI / 2);
  cIr.translate(-0.56, 0.66, 0.44);
  makeBoxUV(cIr, 1.8);
  turretSteelParts.push(cIr);
  const cGlass = new THREE.CircleGeometry(0.075, 10);
  cGlass.translate(-0.56, 0.66, 0.525);
  turretGlassParts.push(cGlass);

  // Roof-mounted 9P135 Konkurs ATGM launcher tube on pintle post
  const atgmPost = new THREE.CylinderGeometry(0.04, 0.055, 0.32, 8);
  atgmPost.translate(-0.18, 0.72, -0.05);
  makeBoxUV(atgmPost, 2.2);
  turretSteelParts.push(atgmPost);

  const atgmBox = new THREE.BoxGeometry(0.22, 0.16, 0.24);
  atgmBox.translate(-0.18, 0.90, -0.05);
  makeBoxUV(atgmBox, 1.8);
  turretSteelParts.push(atgmBox);

  const atgmTube = new THREE.CylinderGeometry(0.082, 0.086, 1.18, 12);
  atgmTube.rotateX(Math.PI / 2 - 0.05);
  atgmTube.translate(-0.18, 0.95, 0.18);
  makeBoxUV(atgmTube, 1.4);
  turretDarkParts.push(atgmTube);

  for (const rz of [-0.36, 0.72]) {
    const cap = new THREE.CylinderGeometry(0.096, 0.096, 0.06, 12);
    cap.rotateX(Math.PI / 2 - 0.05);
    cap.translate(-0.18, 0.95 + (rz > 0 ? 0.025 : -0.025), 0.18 + rz);
    makeBoxUV(cap, 2.0);
    turretSteelParts.push(cap);
  }

  // Twin 3-tube smoke grenade launcher clusters on rear flanks
  for (const side of [-1, 1]) {
    const mount = new THREE.BoxGeometry(0.18, 0.14, 0.14);
    mount.translate(side * 1.12, 0.38, -0.46);
    makeBoxUV(mount, 1.8);
    turretSteelParts.push(mount);

    for (let t = 0; t < 3; t++) {
      const tube = new THREE.CylinderGeometry(0.032, 0.032, 0.24, 8);
      tube.rotateX(Math.PI / 2 - 0.38);
      tube.rotateY(side * (-0.30 - t * 0.14));
      tube.translate(side * (1.16 + t * 0.05), 0.44, -0.32 + t * 0.03);
      makeBoxUV(tube, 2.4);
      turretSteelParts.push(tube);
    }
  }

  // Rear whip antenna
  const ant = new THREE.CylinderGeometry(0.008, 0.015, 1.85, 6);
  ant.rotateX(-0.14);
  ant.translate(0.68, 1.46, -1.10);
  makeBoxUV(ant, 2.0);
  turretSteelParts.push(ant);

  turretGroup.add(tagMesh(new THREE.Mesh(mergeParts(turretArmorParts), armorMat), 'armor', castShadow));
  turretGroup.add(tagMesh(new THREE.Mesh(mergeParts(turretDarkParts), armorDarkMat), 'armor', castShadow));
  turretGroup.add(tagMesh(new THREE.Mesh(mergeParts(turretSteelParts), steelMat), 'metal', castShadow));
  turretGroup.add(tagMesh(new THREE.Mesh(mergeParts(turretGlassParts), glassMat), 'glass', false));

  // ===================== GUN GROUP (30mm 2A42 Autocannon) =====================
  const gunGroup = new THREE.Group();
  gunGroup.name = 'BMP2_Gun30mm';
  gunGroup.position.set(0, 0.30, 1.12);
  turretGroup.add(gunGroup);

  const mantletParts = [];
  const gunSteelParts = [];

  // Sloped armor mantlet & recoil cradle housing
  const mantlet = new THREE.BoxGeometry(0.56, 0.34, 0.32);
  mantlet.translate(0, 0, 0.04);
  makeBoxUV(mantlet, 1.2);
  mantletParts.push(mantlet);

  const cradle = new THREE.BoxGeometry(0.16, 0.15, 0.62);
  cradle.translate(0, 0, 0.36);
  makeBoxUV(cradle, 1.8);
  gunSteelParts.push(cradle);

  // Coaxial PKT 7.62mm machine gun port
  const coax = new THREE.CylinderGeometry(0.018, 0.02, 0.42, 6);
  coax.rotateX(Math.PI / 2);
  coax.translate(-0.19, 0.0, 0.34);
  makeBoxUV(coax, 2.8);
  gunSteelParts.push(coax);

  // Slender tapered 30mm 2A42 autocannon barrel
  const barrelBase = new THREE.CylinderGeometry(0.042, 0.056, 0.72, 10);
  barrelBase.rotateX(Math.PI / 2);
  barrelBase.translate(0, 0, 0.96);
  makeBoxUV(barrelBase, 1.8);
  gunSteelParts.push(barrelBase);

  const barrelLong = new THREE.CylinderGeometry(0.026, 0.038, 1.56, 10);
  barrelLong.rotateX(Math.PI / 2);
  barrelLong.translate(0, 0, 2.08);
  makeBoxUV(barrelLong, 1.8);
  gunSteelParts.push(barrelLong);

  // Iconic dual-baffle rectangular perforated muzzle brake
  const brakeTipZ = 2.98;
  const brake = new THREE.BoxGeometry(0.072, 0.092, 0.22);
  brake.translate(0, 0, brakeTipZ - 0.10);
  makeBoxUV(brake, 2.8);
  gunSteelParts.push(brake);

  for (const bz of [-0.14, -0.05]) {
    const baffle = new THREE.BoxGeometry(0.088, 0.102, 0.026);
    baffle.translate(0, 0, brakeTipZ + bz);
    makeBoxUV(baffle, 3.0);
    gunSteelParts.push(baffle);
  }

  gunGroup.add(tagMesh(new THREE.Mesh(mergeParts(mantletParts), armorDarkMat), 'armor', castShadow));
  gunGroup.add(tagMesh(new THREE.Mesh(mergeParts(gunSteelParts), steelMat), 'metal', castShadow));

  const boreDisk = new THREE.Mesh(new THREE.CircleGeometry(0.02, 10), boreMat);
  boreDisk.position.set(0, 0, brakeTipZ + 0.012);
  boreDisk.userData.ignoreDamageState = true;
  gunGroup.add(boreDisk);

  const muzzleAnchor = new THREE.Object3D();
  muzzleAnchor.name = 'BMP2_MuzzleAnchor';
  muzzleAnchor.position.set(0, 0, brakeTipZ + 0.04);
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

    setAim(yawRad, pitchRad) {
      turretGroup.rotation.y = yawRad;
      // BMP-2 2A42 has high anti-aircraft elevation (~+74°)
      const clampedPitch = Math.max(-0.10, Math.min(1.05, pitchRad));
      gunGroup.rotation.x = -clampedPitch;
    },

    getMuzzleWorld() {
      group.updateMatrixWorld(true);
      muzzleAnchor.getWorldPosition(_pos);
      muzzleAnchor.getWorldDirection(_dir);
      return { pos: _pos.clone(), dir: _dir.normalize().clone() };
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
      turretGroup.position.copy(turretBasePos);
      turretGroup.rotation.copy(turretBaseRot);
      turretGroup.visible = true;
      gunGroup.rotation.copy(gunBaseRot);
      api.setDamageState('intact');
    },
  };

  return api;
}
