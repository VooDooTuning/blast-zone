import * as THREE from 'three';
import { mergeParts, makeBoxUV, buildTrackLinks } from './geometryUtils.js';
import { applyVehicleDamageVisual } from './damageStates.js';

function tagMesh(mesh, role, castShadow) {
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  mesh.userData.damageRole = role;
  return mesh;
}

function makeDualRoadWheelGeo(radius, totalWidth) {
  const parts = [];
  const halfW = totalWidth * 0.34;
  const gap = totalWidth * 0.32;

  // Twin steel wheel rims
  for (const side of [-1, 1]) {
    const ox = side * (gap * 0.5 + halfW * 0.5);
    const rim = new THREE.CylinderGeometry(radius * 0.84, radius * 0.84, halfW, 14);
    rim.rotateZ(Math.PI / 2);
    rim.translate(ox, 0, 0);
    makeBoxUV(rim, 1.8);
    parts.push(rim);

    // Subtle dished outer wheel face
    const dish = new THREE.CylinderGeometry(radius * 0.58, radius * 0.72, halfW * 0.25, 12);
    dish.rotateZ(Math.PI / 2);
    dish.translate(ox + side * (halfW * 0.48), 0, 0);
    makeBoxUV(dish, 2.0);
    parts.push(dish);
  }

  // Center axle hub cap
  const hub = new THREE.CylinderGeometry(radius * 0.24, radius * 0.28, totalWidth * 1.04, 10);
  hub.rotateZ(Math.PI / 2);
  makeBoxUV(hub, 2.4);
  parts.push(hub);

  return mergeParts(parts);
}

function makeDualTireGeo(radius, totalWidth) {
  const parts = [];
  const halfW = totalWidth * 0.35;
  const gap = totalWidth * 0.30;

  for (const side of [-1, 1]) {
    const ox = side * (gap * 0.5 + halfW * 0.5);
    const tire = new THREE.CylinderGeometry(radius, radius, halfW, 16);
    tire.rotateZ(Math.PI / 2);
    tire.translate(ox, 0, 0);
    makeBoxUV(tire, 2.0);
    parts.push(tire);
  }

  return mergeParts(parts);
}

function makeSprocketGeo(radius, width) {
  const parts = [];
  const drum = new THREE.CylinderGeometry(radius * 0.82, radius * 0.82, width * 0.85, 14);
  drum.rotateZ(Math.PI / 2);
  makeBoxUV(drum, 2.0);
  parts.push(drum);

  const teeth = 11;
  for (const side of [-1, 1]) {
    const ring = new THREE.CylinderGeometry(radius * 0.92, radius * 0.92, width * 0.14, 14);
    ring.rotateZ(Math.PI / 2);
    ring.translate(side * width * 0.42, 0, 0);
    makeBoxUV(ring, 2.0);
    parts.push(ring);

    for (let t = 0; t < teeth; t++) {
      const a = (t / teeth) * Math.PI * 2;
      const tooth = new THREE.BoxGeometry(width * 0.12, radius * 0.16, radius * 0.28);
      tooth.rotateX(-a);
      tooth.translate(side * width * 0.42, Math.sin(a) * radius * 0.94, Math.cos(a) * radius * 0.94);
      makeBoxUV(tooth, 2.5);
      parts.push(tooth);
    }
  }

  const hub = new THREE.CylinderGeometry(radius * 0.36, radius * 0.4, width * 1.15, 10);
  hub.rotateZ(Math.PI / 2);
  makeBoxUV(hub, 2.2);
  parts.push(hub);

  return mergeParts(parts);
}

/**
 * Create a detailed multi-part M1A2 Abrams main battle tank facing +Z, ground at Y = 0.
 *
 * @param {object} textureLib
 * @param {object} [opts]
 * @param {'tan'|'od'} [opts.colorVariant='tan']
 * @param {boolean} [opts.isPlayerTurret=false]
 * @param {boolean} [opts.castShadow=true]
 */
export function createAbrams(textureLib, opts = {}) {
  const colorVariant = opts.colorVariant === 'od' ? 'od' : 'tan';
  const castShadow = opts.castShadow !== false;
  const armorKey = colorVariant === 'od' ? 'armor_od' : 'armor_tan';

  const armorMat = textureLib.getMaterial(armorKey, { roughness: 0.72, metalness: 0.24 });
  const armorDarkMat = textureLib.getMaterial(armorKey, { roughness: 0.78, metalness: 0.28, color: colorVariant === 'od' ? 0x454f3c : 0xa38e6d });
  const steelMat = textureLib.getMaterial('steel_dark', { roughness: 0.46, metalness: 0.78 });
  const rubberMat = textureLib.getMaterial('rubber', { roughness: 0.92, metalness: 0.05 });
  const glassMat = textureLib.getMaterial('glass', { roughness: 0.14, metalness: 0.85, color: 0x1a282e });
  const canvasMat = textureLib.getMaterial('canvas_tarp', { roughness: 0.9, metalness: 0.04 });

  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xfff5d6,
    emissive: 0xffdf9e,
    emissiveIntensity: 1.5,
    roughness: 0.2,
    metalness: 0.1,
  });
  const taillightMat = new THREE.MeshStandardMaterial({
    color: 0x770e0e,
    emissive: 0xdd1818,
    emissiveIntensity: 1.3,
    roughness: 0.3,
    metalness: 0.1,
  });
  const boreMat = new THREE.MeshStandardMaterial({
    color: 0x050505,
    roughness: 1.0,
    metalness: 0.0,
  });

  const group = new THREE.Group();
  group.name = 'Abrams_M1A2';

  const hullGroup = new THREE.Group();
  hullGroup.name = 'Abrams_Hull';
  group.add(hullGroup);

  const trackOffsetX = 1.41;
  const trackWidth = 0.62;
  const trackLength = 6.55;
  const trackHeight = 0.96;
  const idlerRadius = 0.33;

  // ===================== HULL ARMOR =====================
  const hullArmorParts = [];

  // Main hull body side profile extruded along X (width 2.20m between sponsons)
  // Shape coordinates: x -> world Z, y -> world Y
  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(-3.82, 0.56);
  bodyShape.lineTo(-3.55, 0.46);
  bodyShape.lineTo(2.92, 0.46);
  bodyShape.lineTo(3.86, 1.08);   // lower glacis slope
  bodyShape.lineTo(3.96, 1.18);   // nose tip
  bodyShape.lineTo(1.75, 1.54);   // iconic long shallow upper glacis
  bodyShape.lineTo(-1.35, 1.56);  // turret ring deck
  bodyShape.lineTo(-1.72, 1.66);  // raised rear engine deck step
  bodyShape.lineTo(-3.76, 1.64);  // engine deck rear
  bodyShape.lineTo(-3.92, 1.24);  // rear upper transom
  bodyShape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 2.24,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  bodyGeo.translate(0, 0, -1.12);
  bodyGeo.rotateY(-Math.PI / 2); // shape +x -> +Z
  makeBoxUV(bodyGeo, 0.45);
  hullArmorParts.push(bodyGeo);

  // Upper sponsons spanning over the tracks (left & right)
  for (const side of [-1, 1]) {
    const sponsonShape = new THREE.Shape();
    sponsonShape.moveTo(-3.88, 1.04);
    sponsonShape.lineTo(3.72, 1.04);
    sponsonShape.lineTo(3.96, 1.18);
    sponsonShape.lineTo(1.75, 1.54);
    sponsonShape.lineTo(-1.35, 1.56);
    sponsonShape.lineTo(-1.72, 1.66);
    sponsonShape.lineTo(-3.86, 1.64);
    sponsonShape.lineTo(-3.94, 1.24);
    sponsonShape.closePath();

    const sponson = new THREE.ExtrudeGeometry(sponsonShape, {
      depth: 0.72,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 1,
    });
    sponson.translate(0, 0, -0.36);
    sponson.rotateY(-Math.PI / 2);
    sponson.translate(side * 1.44, 0, 0);
    makeBoxUV(sponson, 0.45);
    hullArmorParts.push(sponson);

    // Armored ballistic side skirts (7 distinct segmented panels per side)
    const panelCount = 7;
    const skirtStartZ = -3.38;
    const skirtEndZ = 3.55;
    const panelSpan = (skirtEndZ - skirtStartZ) / panelCount;
    for (let p = 0; p < panelCount; p++) {
      const pz = skirtStartZ + (p + 0.5) * panelSpan;
      const isFront = p === panelCount - 1;
      const h = isFront ? 0.62 : 0.72;
      const y = isFront ? 0.90 : 0.85;
      const thick = p >= 4 ? 0.11 : 0.085; // heavier front ballistic skirts
      const panel = new THREE.BoxGeometry(thick, h, panelSpan - 0.035);
      panel.translate(side * 1.80, y, pz);
      makeBoxUV(panel, 0.65);
      hullArmorParts.push(panel);
    }

    // Front flared armored mudguard fender
    const mudShape = new THREE.Shape();
    mudShape.moveTo(0, 0);
    mudShape.lineTo(0.46, 0.02);
    mudShape.lineTo(0.56, -0.38);
    mudShape.lineTo(0.44, -0.44);
    mudShape.lineTo(0.0, -0.10);
    mudShape.closePath();
    const mud = new THREE.ExtrudeGeometry(mudShape, { depth: 0.68, bevelEnabled: false });
    mud.translate(0, 0, -0.34);
    mud.rotateY(-Math.PI / 2);
    mud.translate(side * 1.46, 1.18, 3.52);
    makeBoxUV(mud, 0.8);
    hullArmorParts.push(mud);

    // Headlight armored brush guard pod
    const pod = new THREE.BoxGeometry(0.32, 0.18, 0.28);
    pod.translate(side * 1.44, 1.38, 3.38);
    makeBoxUV(pod, 1.2);
    hullArmorParts.push(pod);

    // Rear taillight armored housing
    const tailPod = new THREE.BoxGeometry(0.28, 0.16, 0.14);
    tailPod.translate(side * 1.48, 1.40, -3.92);
    makeBoxUV(tailPod, 1.2);
    hullArmorParts.push(tailPod);
  }

  // Driver hatch & recessed ring on upper glacis center-front
  const driverRing = new THREE.CylinderGeometry(0.36, 0.40, 0.09, 14);
  driverRing.rotateX(-0.14);
  driverRing.translate(0, 1.54, 2.22);
  makeBoxUV(driverRing, 1.0);
  hullArmorParts.push(driverRing);

  // Rear engine deck access door ridges
  for (const ox of [-0.62, 0.62]) {
    const deckDoor = new THREE.BoxGeometry(0.86, 0.04, 1.12);
    deckDoor.translate(ox, 1.67, -2.50);
    makeBoxUV(deckDoor, 0.7);
    hullArmorParts.push(deckDoor);
  }

  // Upper glacis hinge bolts / tow cleat pads
  for (const side of [-1, 1]) {
    const pad = new THREE.BoxGeometry(0.22, 0.14, 0.24);
    pad.translate(side * 0.72, 1.02, 3.84);
    makeBoxUV(pad, 1.2);
    hullArmorParts.push(pad);

    const rearPad = new THREE.BoxGeometry(0.22, 0.14, 0.22);
    rearPad.translate(side * 0.78, 1.18, -3.92);
    makeBoxUV(rearPad, 1.2);
    hullArmorParts.push(rearPad);
  }

  const hullArmorMesh = tagMesh(new THREE.Mesh(mergeParts(hullArmorParts), armorMat), 'armor', castShadow);
  hullGroup.add(hullArmorMesh);

  // ===================== HULL STEEL DETAILS =====================
  const hullSteelParts = [];

  // Rear engine exhaust louvers (turbine exhaust center-rear + side grilles)
  for (let i = 0; i < 6; i++) {
    const slat = new THREE.BoxGeometry(1.74, 0.04, 0.09);
    slat.rotateX(0.38);
    slat.translate(0, 1.24 + i * 0.068, -3.93 + i * 0.015);
    makeBoxUV(slat, 1.4);
    hullSteelParts.push(slat);
  }

  // Engine deck intake louver grille strips
  for (let r = 0; r < 10; r++) {
    const bar = new THREE.BoxGeometry(2.14, 0.03, 0.06);
    bar.translate(0, 1.68, -3.65 + r * 0.10);
    makeBoxUV(bar, 1.5);
    hullSteelParts.push(bar);
  }

  // Front & rear forged tow hooks / shackles
  for (const side of [-1, 1]) {
    const fHook = new THREE.TorusGeometry(0.10, 0.032, 6, 12);
    fHook.rotateY(Math.PI / 2);
    fHook.translate(side * 0.72, 1.00, 3.97);
    makeBoxUV(fHook, 2.0);
    hullSteelParts.push(fHook);

    const rHook = new THREE.TorusGeometry(0.09, 0.028, 6, 12);
    rHook.rotateY(Math.PI / 2);
    rHook.translate(side * 0.78, 1.15, -4.04);
    makeBoxUV(rHook, 2.0);
    hullSteelParts.push(rHook);

    // Side skirt grab handle / hinge strips
    for (let s = 0; s < 7; s++) {
      const hinge = new THREE.BoxGeometry(0.05, 0.06, 0.18);
      hinge.translate(side * 1.84, 1.18, -2.90 + s * 0.99);
      makeBoxUV(hinge, 2.0);
      hullSteelParts.push(hinge);
    }
  }

  // Spare track cable / tow cable on upper hull deck
  for (const side of [-1, 1]) {
    const cable = new THREE.CylinderGeometry(0.026, 0.026, 2.6, 6);
    cable.rotateX(Math.PI / 2);
    cable.translate(side * 1.24, 1.67, -2.15);
    makeBoxUV(cable, 2.0);
    hullSteelParts.push(cable);
  }

  // Driver periscopes (housing)
  for (const ox of [-0.22, 0, 0.22]) {
    const peri = new THREE.BoxGeometry(0.12, 0.07, 0.10);
    peri.translate(ox, 1.59, 2.40);
    makeBoxUV(peri, 2.2);
    hullSteelParts.push(peri);
  }

  // ===================== RUNNING GEAR (7 dual road wheels / side) =====================
  const wheelRimParts = [];
  const wheelTireParts = [];
  const roadWheelR = 0.32;
  const roadWheelY = 0.068 + roadWheelR;
  const roadWheelZs = [-2.26, -1.50, -0.74, 0.02, 0.78, 1.54, 2.30];

  for (const side of [-1, 1]) {
    const wx = side * trackOffsetX;

    // 7 dual road wheels
    for (let i = 0; i < roadWheelZs.length; i++) {
      const wz = roadWheelZs[i];
      const rim = makeDualRoadWheelGeo(roadWheelR, trackWidth * 0.92);
      rim.translate(wx, roadWheelY, wz);
      wheelRimParts.push(rim);

      const tire = makeDualTireGeo(roadWheelR, trackWidth * 0.92);
      tire.translate(wx, roadWheelY, wz);
      wheelTireParts.push(tire);

      // Torsion bar swing arm connecting hull to wheel hub
      const arm = new THREE.BoxGeometry(0.16, 0.12, 0.36);
      arm.rotateX(0.32);
      arm.translate(side * (trackOffsetX - 0.32), roadWheelY + 0.08, wz + 0.12);
      makeBoxUV(arm, 1.8);
      hullSteelParts.push(arm);
    }

    // Front idler wheel (slightly elevated)
    const idlerY = trackHeight - idlerRadius - 0.04;
    const idlerZ = trackLength * 0.5 - idlerRadius - 0.03;
    const idlerRim = makeDualRoadWheelGeo(idlerRadius * 0.92, trackWidth * 0.88);
    idlerRim.translate(wx, idlerY, idlerZ);
    wheelRimParts.push(idlerRim);
    const idlerTire = makeDualTireGeo(idlerRadius * 0.94, trackWidth * 0.88);
    idlerTire.translate(wx, idlerY, idlerZ);
    wheelTireParts.push(idlerTire);

    // Rear toothed drive sprocket
    const sprocketZ = -(trackLength * 0.5 - idlerRadius - 0.03);
    const sprocket = makeSprocketGeo(idlerRadius * 0.98, trackWidth * 0.96);
    sprocket.translate(wx, idlerY, sprocketZ);
    hullSteelParts.push(sprocket);

    // Return rollers (2 visible inside track loop)
    for (const rz of [-1.25, 0.55]) {
      const roller = new THREE.CylinderGeometry(0.11, 0.11, trackWidth * 0.65, 10);
      roller.rotateZ(Math.PI / 2);
      roller.translate(wx, 0.78, rz);
      makeBoxUV(roller, 2.0);
      wheelTireParts.push(roller);
    }

    // Instanced grooved tank track links
    const trackInst = buildTrackLinks(trackLength, trackHeight, idlerRadius, 82, steelMat, trackWidth);
    trackInst.position.x = wx;
    trackInst.castShadow = castShadow;
    hullGroup.add(trackInst);
  }

  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(hullSteelParts), steelMat), 'metal', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(wheelRimParts), armorDarkMat), 'armor', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(wheelTireParts), rubberMat), 'rubber', castShadow));

  // Hull Lights
  const lightParts = [];
  for (const side of [-1, 1]) {
    const hl = new THREE.BoxGeometry(0.18, 0.09, 0.04);
    hl.translate(side * 1.44, 1.38, 3.53);
    lightParts.push(hl);
  }
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(lightParts), headlightMat), 'light', false));

  const tailParts = [];
  for (const side of [-1, 1]) {
    const tl = new THREE.BoxGeometry(0.18, 0.08, 0.04);
    tl.translate(side * 1.48, 1.40, -4.00);
    tailParts.push(tl);
  }
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(tailParts), taillightMat), 'light', false));

  // Driver optic glass
  const drvGlassParts = [];
  for (const ox of [-0.22, 0, 0.22]) {
    const g = new THREE.BoxGeometry(0.09, 0.04, 0.02);
    g.translate(ox, 1.59, 2.455);
    drvGlassParts.push(g);
  }
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(drvGlassParts), glassMat), 'glass', false));

  // ===================== TURRET GROUP =====================
  const turretGroup = new THREE.Group();
  turretGroup.name = 'Abrams_Turret';
  turretGroup.position.set(0, 1.56, 0.18);
  group.add(turretGroup);

  const turretArmorParts = [];
  const turretDarkParts = [];
  const turretSteelParts = [];
  const turretGlassParts = [];

  // Iconic Abrams turret shell: wide low sloped composite silhouette
  const tShape = new THREE.Shape();
  tShape.moveTo(-1.05, 1.52);   // front right edge beside mantlet
  tShape.lineTo(1.05, 1.52);    // front left edge
  tShape.lineTo(1.66, 0.48);    // wide sloped cheek armor corner
  tShape.lineTo(1.62, -1.05);   // mid flank
  tShape.lineTo(1.48, -2.52);   // rear bustle corner
  tShape.lineTo(-1.48, -2.52);  // rear bustle right
  tShape.lineTo(-1.62, -1.05);
  tShape.lineTo(-1.66, 0.48);
  tShape.closePath();

  const tBase = new THREE.ExtrudeGeometry(tShape, {
    depth: 0.62,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 2,
  });
  tBase.rotateX(Math.PI / 2); // shape X->X, shape Y->+Z, extrude along -Y
  tBase.translate(0, 0.68, 0);
  makeBoxUV(tBase, 0.45);
  turretArmorParts.push(tBase);

  // Turret roof cap plate slightly stepped inward
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-0.92, 1.26);
  roofShape.lineTo(0.92, 1.26);
  roofShape.lineTo(1.40, 0.36);
  roofShape.lineTo(1.38, -1.00);
  roofShape.lineTo(1.30, -2.38);
  roofShape.lineTo(-1.30, -2.38);
  roofShape.lineTo(-1.38, -1.00);
  roofShape.lineTo(-1.40, 0.36);
  roofShape.closePath();
  const roof = new THREE.ExtrudeGeometry(roofShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.05,
    bevelSegments: 1,
  });
  roof.rotateX(Math.PI / 2);
  roof.translate(0, 0.84, 0);
  makeBoxUV(roof, 0.45);
  turretArmorParts.push(roof);

  // Sloped wedge composite cheek armor plates (left & right of mantlet)
  for (const side of [-1, 1]) {
    const cheek = new THREE.BoxGeometry(1.18, 0.68, 0.72);
    cheek.rotateX(-0.34); // slope backward
    cheek.rotateY(side * -0.58); // angle outward-back
    cheek.translate(side * 1.06, 0.42, 0.96);
    makeBoxUV(cheek, 0.55);
    turretArmorParts.push(cheek);

    // Side turret cheek flare panel
    const sideArmor = new THREE.BoxGeometry(0.18, 0.62, 2.02);
    sideArmor.rotateZ(side * -0.14);
    sideArmor.translate(side * 1.66, 0.38, -0.82);
    makeBoxUV(sideArmor, 0.55);
    turretArmorParts.push(sideArmor);
  }

  // Rear bustle blowout panels (3 armored plates across rear roof)
  for (const bx of [-0.76, 0, 0.76]) {
    const blowout = new THREE.BoxGeometry(0.66, 0.06, 0.94);
    blowout.translate(bx, 0.87, -1.86);
    makeBoxUV(blowout, 0.8);
    turretDarkParts.push(blowout);
  }

  // Turret ring armored collar at base
  const ringCollar = new THREE.CylinderGeometry(1.18, 1.24, 0.14, 18);
  ringCollar.translate(0, 0.06, 0.0);
  makeBoxUV(ringCollar, 0.8);
  turretDarkParts.push(ringCollar);

  // Rear bustle stowage rack frame (tubular cage)
  const rackZ0 = -2.52;
  const rackZ1 = -3.14;
  const rackW = 2.66;
  const rackY0 = 0.28;
  const rackY1 = 0.74;
  // Horizontal rail loops
  for (const ry of [rackY0, rackY1]) {
    const rearBar = new THREE.CylinderGeometry(0.025, 0.025, rackW, 6);
    rearBar.rotateZ(Math.PI / 2);
    rearBar.translate(0, ry, rackZ1);
    makeBoxUV(rearBar, 2.0);
    turretSteelParts.push(rearBar);

    for (const side of [-1, 1]) {
      const sideBar = new THREE.CylinderGeometry(0.025, 0.025, rackZ0 - rackZ1, 6);
      sideBar.rotateX(Math.PI / 2);
      sideBar.translate(side * (rackW * 0.5), ry, (rackZ0 + rackZ1) * 0.5);
      makeBoxUV(sideBar, 2.0);
      turretSteelParts.push(sideBar);
    }
  }
  // Vertical struts
  for (const vx of [-1.33, -0.66, 0, 0.66, 1.33]) {
    const strut = new THREE.CylinderGeometry(0.022, 0.022, rackY1 - rackY0, 6);
    strut.translate(vx, (rackY0 + rackY1) * 0.5, rackZ1);
    makeBoxUV(strut, 2.0);
    turretSteelParts.push(strut);

    const floorBar = new THREE.CylinderGeometry(0.02, 0.02, rackZ0 - rackZ1, 6);
    floorBar.rotateX(Math.PI / 2);
    floorBar.translate(vx, rackY0, (rackZ0 + rackZ1) * 0.5);
    makeBoxUV(floorBar, 2.0);
    turretSteelParts.push(floorBar);
  }

  // Bustle rack canvas stowage packs / rucksacks
  const stowParts = [];
  const bag1 = new THREE.BoxGeometry(0.72, 0.34, 0.44);
  bag1.translate(-0.78, 0.47, -2.84);
  makeBoxUV(bag1, 1.1);
  stowParts.push(bag1);
  const bag2 = new THREE.CylinderGeometry(0.18, 0.19, 0.68, 10);
  bag2.rotateZ(Math.PI / 2);
  bag2.translate(0.06, 0.47, -2.82);
  makeBoxUV(bag2, 1.1);
  stowParts.push(bag2);
  const bag3 = new THREE.BoxGeometry(0.62, 0.32, 0.42);
  bag3.translate(0.84, 0.46, -2.84);
  makeBoxUV(bag3, 1.1);
  stowParts.push(bag3);

  // Side bustle storage bins (left & right armored panniers)
  for (const side of [-1, 1]) {
    const bin = new THREE.BoxGeometry(0.24, 0.44, 1.64);
    bin.translate(side * 1.72, 0.48, -1.62);
    makeBoxUV(bin, 0.8);
    turretDarkParts.push(bin);
  }

  // 2x4 Smoke grenade dischargers (left & right front cheek corners)
  for (const side of [-1, 1]) {
    const mount = new THREE.BoxGeometry(0.26, 0.26, 0.16);
    mount.rotateY(side * -0.42);
    mount.translate(side * 1.48, 0.64, 0.72);
    makeBoxUV(mount, 1.6);
    turretSteelParts.push(mount);

    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 4; col++) {
        const tube = new THREE.CylinderGeometry(0.036, 0.036, 0.28, 8);
        tube.rotateX(Math.PI / 2 - 0.38 - row * 0.18);
        tube.rotateY(side * (-0.32 - col * 0.10));
        tube.translate(
          side * (1.40 + col * 0.07),
          0.66 + row * 0.095,
          0.84 + col * 0.015
        );
        makeBoxUV(tube, 2.2);
        turretSteelParts.push(tube);
      }
    }
  }

  // Gunner Primary Sight (GPS) "doghouse" on right-front roof
  const gps = new THREE.BoxGeometry(0.54, 0.34, 0.56);
  gps.translate(-0.74, 1.00, 0.62);
  makeBoxUV(gps, 1.0);
  turretArmorParts.push(gps);
  const gpsGlass = new THREE.BoxGeometry(0.38, 0.18, 0.04);
  gpsGlass.translate(-0.74, 1.02, 0.90);
  turretGlassParts.push(gpsGlass);

  // CITV (Commander's Independent Thermal Viewer) armored drum tower on left-front roof
  const citvBase = new THREE.CylinderGeometry(0.24, 0.28, 0.24, 12);
  citvBase.translate(0.76, 0.96, 0.42);
  makeBoxUV(citvBase, 1.2);
  turretArmorParts.push(citvBase);
  const citvHead = new THREE.CylinderGeometry(0.21, 0.21, 0.22, 12);
  citvHead.translate(0.76, 1.18, 0.42);
  makeBoxUV(citvHead, 1.2);
  turretDarkParts.push(citvHead);
  const citvGlass = new THREE.BoxGeometry(0.22, 0.13, 0.05);
  citvGlass.translate(0.76, 1.18, 0.62);
  turretGlassParts.push(citvGlass);

  // Loader hatch (left roof)
  const loaderHatch = new THREE.CylinderGeometry(0.34, 0.36, 0.10, 12);
  loaderHatch.translate(0.68, 0.89, -0.44);
  makeBoxUV(loaderHatch, 1.0);
  turretDarkParts.push(loaderHatch);

  // Commander cupola (right roof) with hatch & periscope blocks
  const cupRing = new THREE.CylinderGeometry(0.38, 0.42, 0.18, 12);
  cupRing.translate(-0.66, 0.93, -0.52);
  makeBoxUV(cupRing, 1.0);
  turretArmorParts.push(cupRing);

  const cupHatch = new THREE.CylinderGeometry(0.32, 0.34, 0.06, 12);
  cupHatch.translate(-0.66, 1.04, -0.52);
  makeBoxUV(cupHatch, 1.0);
  turretDarkParts.push(cupHatch);

  for (let p = 0; p < 6; p++) {
    const a = (p / 6) * Math.PI * 2;
    const periBlock = new THREE.BoxGeometry(0.11, 0.06, 0.06);
    periBlock.rotateY(-a);
    periBlock.translate(-0.66 + Math.sin(a) * 0.34, 0.98, -0.52 + Math.cos(a) * 0.34);
    turretGlassParts.push(periBlock);
  }

  // Commander M2 .50 cal HB machine gun on pintle mount
  const mgMountX = -0.66;
  const mgMountY = 1.06;
  const mgMountZ = -0.22;
  const pintle = new THREE.CylinderGeometry(0.035, 0.045, 0.28, 8);
  pintle.translate(mgMountX, mgMountY + 0.14, mgMountZ);
  makeBoxUV(pintle, 2.5);
  turretSteelParts.push(pintle);

  const receiver = new THREE.BoxGeometry(0.11, 0.13, 0.56);
  receiver.translate(mgMountX, mgMountY + 0.31, mgMountZ + 0.06);
  makeBoxUV(receiver, 2.4);
  turretSteelParts.push(receiver);

  const ammoBox = new THREE.BoxGeometry(0.14, 0.16, 0.24);
  ammoBox.translate(mgMountX - 0.13, mgMountY + 0.28, mgMountZ + 0.12);
  makeBoxUV(ammoBox, 2.0);
  turretDarkParts.push(ammoBox);

  const jacket = new THREE.CylinderGeometry(0.036, 0.038, 0.38, 8);
  jacket.rotateX(Math.PI / 2);
  jacket.translate(mgMountX, mgMountY + 0.32, mgMountZ + 0.50);
  makeBoxUV(jacket, 2.6);
  turretSteelParts.push(jacket);

  const mgBarrel = new THREE.CylinderGeometry(0.017, 0.02, 0.68, 8);
  mgBarrel.rotateX(Math.PI / 2);
  mgBarrel.translate(mgMountX, mgMountY + 0.32, mgMountZ + 0.94);
  makeBoxUV(mgBarrel, 2.8);
  turretSteelParts.push(mgBarrel);

  // Twin flexible whip antennas angled slightly backward (separate mesh so bbox checks exclude thin whips)
  const antennaParts = [];
  for (const side of [-1, 1]) {
    const baseSpring = new THREE.CylinderGeometry(0.04, 0.05, 0.18, 8);
    baseSpring.translate(side * 1.18, 0.92, -2.02);
    makeBoxUV(baseSpring, 2.4);
    antennaParts.push(baseSpring);

    const whip = new THREE.CylinderGeometry(0.008, 0.018, 2.15, 6);
    whip.rotateX(-0.18);
    whip.translate(side * 1.18, 2.02, -2.21);
    makeBoxUV(whip, 2.0);
    antennaParts.push(whip);
  }

  turretGroup.add(tagMesh(new THREE.Mesh(mergeParts(turretArmorParts), armorMat), 'armor', castShadow));
  turretGroup.add(tagMesh(new THREE.Mesh(mergeParts(turretDarkParts), armorDarkMat), 'armor', castShadow));
  turretGroup.add(tagMesh(new THREE.Mesh(mergeParts(turretSteelParts), steelMat), 'metal', castShadow));
  turretGroup.add(tagMesh(new THREE.Mesh(mergeParts(turretGlassParts), glassMat), 'glass', false));
  turretGroup.add(tagMesh(new THREE.Mesh(mergeParts(stowParts), canvasMat), 'canvas', castShadow));

  const antennaMesh = tagMesh(new THREE.Mesh(mergeParts(antennaParts), steelMat), 'metal', false);
  antennaMesh.name = 'Abrams_WhipAntennas';
  antennaMesh.userData.isAntenna = true;
  turretGroup.add(antennaMesh);

  // ===================== GUN GROUP (120mm M256 Smoothbore) =====================
  const gunGroup = new THREE.Group();
  gunGroup.name = 'Abrams_Gun120mm';
  gunGroup.position.set(0, 0.44, 1.38);
  turretGroup.add(gunGroup);

  const mantletArmorParts = [];
  const gunBarrelParts = [];

  // Heavy recessed armored mantlet shield
  const mantlet = new THREE.BoxGeometry(0.92, 0.56, 0.44);
  mantlet.translate(0, 0, 0.06);
  makeBoxUV(mantlet, 0.9);
  mantletArmorParts.push(mantlet);

  const collar = new THREE.CylinderGeometry(0.19, 0.22, 0.36, 12);
  collar.rotateX(Math.PI / 2);
  collar.translate(0, 0, 0.32);
  makeBoxUV(collar, 1.5);
  mantletArmorParts.push(collar);

  // Coaxial machine gun port (right of barrel)
  const coax = new THREE.CylinderGeometry(0.025, 0.025, 0.24, 6);
  coax.rotateX(Math.PI / 2);
  coax.translate(-0.28, -0.02, 0.30);
  makeBoxUV(coax, 2.5);
  gunBarrelParts.push(coax);

  // Rear thermal shroud tube
  const rearTube = new THREE.CylinderGeometry(0.105, 0.118, 1.65, 14);
  rearTube.rotateX(Math.PI / 2);
  rearTube.translate(0, 0, 1.25);
  makeBoxUV(rearTube, 1.2);
  gunBarrelParts.push(rearTube);

  // Iconic offset cylindrical bore evacuator (fume extractor)
  const evac = new THREE.CylinderGeometry(0.155, 0.155, 1.06, 16);
  evac.rotateX(Math.PI / 2);
  evac.translate(0, -0.022, 2.38);
  makeBoxUV(evac, 1.2);
  gunBarrelParts.push(evac);

  const evacFrontCone = new THREE.CylinderGeometry(0.10, 0.155, 0.16, 16);
  evacFrontCone.rotateX(Math.PI / 2);
  evacFrontCone.translate(0, -0.012, 2.98);
  makeBoxUV(evacFrontCone, 1.2);
  gunBarrelParts.push(evacFrontCone);

  const evacRearCone = new THREE.CylinderGeometry(0.155, 0.105, 0.16, 16);
  evacRearCone.rotateX(Math.PI / 2);
  evacRearCone.translate(0, -0.012, 1.78);
  makeBoxUV(evacRearCone, 1.2);
  gunBarrelParts.push(evacRearCone);

  // Forward barrel tube (tuned so total M1A2 length incl. gun matches real ~9.8 m)
  const fwdTube = new THREE.CylinderGeometry(0.088, 0.098, 1.24, 14);
  fwdTube.rotateX(Math.PI / 2);
  fwdTube.translate(0, 0, 3.64);
  makeBoxUV(fwdTube, 1.2);
  gunBarrelParts.push(fwdTube);

  // Thermal shroud retaining clamp rings
  for (const rz of [0.85, 1.62, 3.16, 3.70, 4.18]) {
    const band = new THREE.CylinderGeometry(rz < 1.8 ? 0.12 : 0.102, rz < 1.8 ? 0.12 : 0.102, 0.05, 14);
    band.rotateX(Math.PI / 2);
    band.translate(0, 0, rz);
    makeBoxUV(band, 2.0);
    gunBarrelParts.push(band);
  }

  // Reinforced muzzle collar
  const barrelTipZ = 4.34;
  const muzzleCollar = new THREE.CylinderGeometry(0.098, 0.094, 0.18, 14);
  muzzleCollar.rotateX(Math.PI / 2);
  muzzleCollar.translate(0, 0, barrelTipZ - 0.09);
  makeBoxUV(muzzleCollar, 2.0);
  gunBarrelParts.push(muzzleCollar);

  // Muzzle Reference Sensor (MRS) mast on top of muzzle
  const mrsPost = new THREE.BoxGeometry(0.032, 0.14, 0.042);
  mrsPost.translate(0, 0.13, barrelTipZ - 0.12);
  makeBoxUV(mrsPost, 3.0);
  gunBarrelParts.push(mrsPost);
  const mrsHead = new THREE.CylinderGeometry(0.025, 0.025, 0.05, 8);
  mrsHead.rotateX(Math.PI / 2);
  mrsHead.translate(0, 0.21, barrelTipZ - 0.12);
  makeBoxUV(mrsHead, 3.0);
  gunBarrelParts.push(mrsHead);

  gunGroup.add(tagMesh(new THREE.Mesh(mergeParts(mantletArmorParts), armorMat), 'armor', castShadow));
  gunGroup.add(tagMesh(new THREE.Mesh(mergeParts(gunBarrelParts), armorDarkMat), 'armor', castShadow));

  // Recessed bore dark circle
  const boreDisk = new THREE.Mesh(new THREE.CircleGeometry(0.062, 12), boreMat);
  boreDisk.position.set(0, 0, barrelTipZ + 0.004);
  boreDisk.userData.ignoreDamageState = true;
  gunGroup.add(boreDisk);

  // Exact muzzle anchor at barrel tip
  const muzzleAnchor = new THREE.Object3D();
  muzzleAnchor.name = 'Abrams_MuzzleAnchor';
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
    isPlayerTurret: Boolean(opts.isPlayerTurret),

    setAim(yawRad, pitchRad) {
      turretGroup.rotation.y = yawRad;
      const clampedPitch = Math.max(-0.18, Math.min(0.40, pitchRad));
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
