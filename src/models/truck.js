import * as THREE from 'three';
import { mergeParts, makeBoxUV } from './geometryUtils.js';
import { applyVehicleDamageVisual } from './damageStates.js';

function tagMesh(mesh, role, castShadow) {
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  mesh.userData.damageRole = role;
  return mesh;
}

function makeTruckWheelTireGeo(radius, width) {
  const parts = [];
  const base = new THREE.CylinderGeometry(radius * 0.96, radius * 0.96, width, 20);
  base.rotateZ(Math.PI / 2);
  makeBoxUV(base, 1.8);
  parts.push(base);

  // Chunky off-road tread lug blocks around circumference
  const lugs = 16;
  for (let i = 0; i < lugs; i++) {
    const a = (i / lugs) * Math.PI * 2;
    const lug = new THREE.BoxGeometry(width * 0.96, radius * 0.15, radius * 0.072);
    lug.rotateX(-a);
    lug.translate(0, Math.sin(a) * radius * 0.96, Math.cos(a) * radius * 0.96);
    makeBoxUV(lug, 2.2);
    parts.push(lug);
  }
  return mergeParts(parts);
}

function makeTruckWheelRimGeo(radius, width) {
  const parts = [];
  const rim = new THREE.CylinderGeometry(radius * 0.56, radius * 0.56, width * 0.94, 14);
  rim.rotateZ(Math.PI / 2);
  makeBoxUV(rim, 2.0);
  parts.push(rim);

  const hub = new THREE.CylinderGeometry(radius * 0.24, radius * 0.28, width * 1.12, 10);
  hub.rotateZ(Math.PI / 2);
  makeBoxUV(hub, 2.4);
  parts.push(hub);

  // Lug nut ring bolts on outer face (placed at x = 0, caller flips or shifts)
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const nut = new THREE.CylinderGeometry(0.024, 0.024, 0.06, 6);
      nut.rotateZ(Math.PI / 2);
      nut.translate(side * width * 0.46, Math.sin(a) * radius * 0.36, Math.cos(a) * radius * 0.36);
      makeBoxUV(nut, 3.0);
      parts.push(nut);
    }
  }
  return mergeParts(parts);
}

/**
 * Create a 6x6 military cargo truck (~7.2m long, 2.5m wide, ground at Y = 0) facing +Z.
 *
 * @param {object} textureLib
 * @param {object} [opts]
 * @param {'od'|'tan'} [opts.colorVariant='od']
 * @param {boolean} [opts.castShadow=true]
 */
export function createMilTruck(textureLib, opts = {}) {
  const colorVariant = opts.colorVariant === 'tan' ? 'tan' : 'od';
  const castShadow = opts.castShadow !== false;
  const armorKey = colorVariant === 'tan' ? 'armor_tan' : 'armor_od';

  const bodyMat = textureLib.getMaterial(armorKey, { roughness: 0.72, metalness: 0.22 });
  const bodyDarkMat = textureLib.getMaterial(armorKey, {
    roughness: 0.78,
    metalness: 0.26,
    color: colorVariant === 'tan' ? 0x9c8867 : 0x3b4534,
  });
  const steelMat = textureLib.getMaterial('steel_dark', { roughness: 0.48, metalness: 0.78 });
  const rubberMat = textureLib.getMaterial('rubber', { roughness: 0.94, metalness: 0.04 });
  const glassMat = textureLib.getMaterial('glass', { roughness: 0.12, metalness: 0.85, color: 0x1d2f36 });
  const tarpMat = textureLib.getMaterial('canvas_tarp', {
    roughness: 0.92,
    metalness: 0.02,
    color: colorVariant === 'tan' ? 0xbcae8c : 0x555e44,
  });

  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xfff3d0,
    emissive: 0xffd78c,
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
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xffa620,
    emissive: 0xff8800,
    emissiveIntensity: 1.6,
    roughness: 0.2,
    metalness: 0.1,
  });

  const group = new THREE.Group();
  group.name = 'MilTruck_6x6';

  const hullGroup = new THREE.Group();
  hullGroup.name = 'MilTruck_Hull';
  group.add(hullGroup);

  const bodyParts = [];
  const darkParts = [];
  const steelParts = [];
  const glassParts = [];
  const tireParts = [];
  const rimParts = [];
  const tarpParts = [];

  // ===================== CHASSIS & AXLES =====================
  // Twin heavy C-channel steel frame rails
  for (const side of [-1, 1]) {
    const rail = new THREE.BoxGeometry(0.14, 0.26, 6.72);
    rail.translate(side * 0.48, 0.78, -0.02);
    makeBoxUV(rail, 0.6);
    steelParts.push(rail);
  }
  // Crossmembers
  for (const cz of [-3.18, -1.78, -0.25, 1.35, 3.16]) {
    const xmem = new THREE.BoxGeometry(0.98, 0.18, 0.14);
    xmem.translate(0, 0.78, cz);
    makeBoxUV(xmem, 0.8);
    steelParts.push(xmem);
  }

  // Heavy front steel bumper with angled ends & twin forged tow shackles
  const bumper = new THREE.BoxGeometry(2.44, 0.34, 0.26);
  bumper.translate(0, 0.84, 3.48);
  makeBoxUV(bumper, 0.7);
  steelParts.push(bumper);

  // Brush guard bars in front of grille
  for (const ox of [-0.55, 0.55]) {
    const post = new THREE.BoxGeometry(0.06, 0.74, 0.06);
    post.translate(ox, 1.36, 3.42);
    makeBoxUV(post, 2.0);
    steelParts.push(post);
  }
  for (const oy of [1.24, 1.56]) {
    const rail = new THREE.BoxGeometry(1.18, 0.05, 0.05);
    rail.translate(0, oy, 3.42);
    makeBoxUV(rail, 2.0);
    steelParts.push(rail);
  }

  for (const side of [-1, 1]) {
    const shackle = new THREE.TorusGeometry(0.085, 0.026, 6, 10);
    shackle.rotateY(Math.PI / 2);
    shackle.translate(side * 0.56, 0.84, 3.63);
    makeBoxUV(shackle, 2.2);
    steelParts.push(shackle);
  }

  // Rear underride bar / pintle hitch
  const hitch = new THREE.BoxGeometry(0.22, 0.20, 0.26);
  hitch.translate(0, 0.74, -3.48);
  makeBoxUV(hitch, 1.6);
  steelParts.push(hitch);

  // 3 Axles with differential pumpkins & 6 chunky treaded wheels (Y=0 contact!)
  const wheelR = 0.52;
  const wheelW = 0.36;
  const wheelX = 1.06;
  const axleZs = [2.36, -1.18, -2.38];

  for (const az of axleZs) {
    // Axle beam & differential housing
    const axle = new THREE.CylinderGeometry(0.075, 0.075, 2.04, 10);
    axle.rotateZ(Math.PI / 2);
    axle.translate(0, wheelR, az);
    makeBoxUV(axle, 1.2);
    steelParts.push(axle);

    const diff = new THREE.SphereGeometry(0.16, 10, 8);
    diff.translate(0, wheelR, az);
    makeBoxUV(diff, 1.8);
    steelParts.push(diff);

    // Leaf spring packs
    for (const side of [-1, 1]) {
      const leaf = new THREE.BoxGeometry(0.10, 0.14, 0.88);
      leaf.translate(side * 0.56, wheelR + 0.14, az);
      makeBoxUV(leaf, 1.4);
      steelParts.push(leaf);

      // Left & right chunky tires + rims
      const tire = makeTruckWheelTireGeo(wheelR, wheelW);
      tire.translate(side * wheelX, wheelR, az);
      tireParts.push(tire);

      const rim = makeTruckWheelRimGeo(wheelR, wheelW);
      rim.translate(side * wheelX, wheelR, az);
      rimParts.push(rim);
    }
  }

  // Twin side-mounted fuel tanks between front & rear axles
  for (const side of [-1, 1]) {
    const tank = new THREE.CylinderGeometry(0.24, 0.24, 1.18, 14);
    tank.rotateX(Math.PI / 2);
    tank.translate(side * 0.90, 0.80, 0.26);
    makeBoxUV(tank, 1.0);
    steelParts.push(tank);

    for (const sz of [-0.15, 0.65]) {
      const strap = new THREE.TorusGeometry(0.248, 0.018, 6, 14);
      strap.translate(side * 0.90, 0.80, sz);
      makeBoxUV(strap, 2.0);
      steelParts.push(strap);
    }
  }

  // Vertical diesel exhaust stack behind cab (right side)
  const stack = new THREE.CylinderGeometry(0.055, 0.06, 2.15, 10);
  stack.translate(-1.02, 2.02, 0.44);
  makeBoxUV(stack, 1.6);
  steelParts.push(stack);
  const stackTip = new THREE.CylinderGeometry(0.052, 0.055, 0.28, 10);
  stackTip.rotateZ(0.45);
  stackTip.translate(-1.08, 3.16, 0.44);
  makeBoxUV(stackTip, 1.6);
  steelParts.push(stackTip);

  // ===================== HOOD & ARMORED CAB =====================
  // Lower engine bay / hood side profile (sloped forward slightly)
  const hoodShape = new THREE.Shape();
  hoodShape.moveTo(1.78, 0.98);
  hoodShape.lineTo(3.38, 0.98);
  hoodShape.lineTo(3.32, 1.72);
  hoodShape.lineTo(1.78, 1.88);
  hoodShape.closePath();

  const hood = new THREE.ExtrudeGeometry(hoodShape, {
    depth: 1.48,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  hood.translate(0, 0, -0.74);
  hood.rotateY(-Math.PI / 2);
  makeBoxUV(hood, 0.55);
  bodyParts.push(hood);

  // Radiator grille slats on front of hood
  for (let i = 0; i < 6; i++) {
    const slat = new THREE.BoxGeometry(1.18, 0.045, 0.06);
    slat.translate(0, 1.16 + i * 0.10, 3.36);
    makeBoxUV(slat, 1.6);
    steelParts.push(slat);
  }
  // Hood side cooling louvers
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const l = new THREE.BoxGeometry(0.05, 0.04, 0.48);
      l.translate(side * 0.77, 1.38 + i * 0.075, 2.45);
      makeBoxUV(l, 1.8);
      darkParts.push(l);
    }
  }

  // Front flared fenders & side cab boarding steps
  for (const side of [-1, 1]) {
    const fender = new THREE.BoxGeometry(0.56, 0.12, 1.48);
    fender.translate(side * 1.00, 1.18, 2.38);
    makeBoxUV(fender, 0.8);
    bodyParts.push(fender);

    const fLip = new THREE.BoxGeometry(0.56, 0.28, 0.08);
    fLip.rotateX(0.32);
    fLip.translate(side * 1.00, 1.06, 3.12);
    makeBoxUV(fLip, 0.9);
    bodyParts.push(fLip);

    // Entry steps below cab doors
    const step = new THREE.BoxGeometry(0.28, 0.06, 0.86);
    step.translate(side * 1.12, 0.68, 1.24);
    makeBoxUV(step, 1.5);
    steelParts.push(step);
    const stepHanger = new THREE.BoxGeometry(0.08, 0.34, 0.78);
    stepHanger.translate(side * 1.02, 0.84, 1.24);
    makeBoxUV(stepHanger, 1.5);
    steelParts.push(stepHanger);
  }

  // Armored cab lower body (doors/firewall)
  const cabLower = new THREE.BoxGeometry(2.26, 0.96, 1.38);
  cabLower.translate(0, 1.48, 1.20);
  makeBoxUV(cabLower, 0.55);
  bodyParts.push(cabLower);

  // Recessed interior dark cab core behind glass
  const cabCore = new THREE.BoxGeometry(2.04, 0.72, 1.16);
  cabCore.translate(0, 2.26, 1.14);
  makeBoxUV(cabCore, 0.8);
  darkParts.push(cabCore);

  // Cab roof cap
  const cabRoof = new THREE.BoxGeometry(2.22, 0.14, 1.34);
  cabRoof.translate(0, 2.66, 1.16);
  makeBoxUV(cabRoof, 0.55);
  bodyParts.push(cabRoof);

  // Corner A/B pillars + center windshield mullion
  for (const side of [-1, 1]) {
    const aPillar = new THREE.BoxGeometry(0.11, 0.78, 0.12);
    aPillar.rotateX(-0.18);
    aPillar.translate(side * 1.06, 2.28, 1.78);
    makeBoxUV(aPillar, 1.2);
    bodyParts.push(aPillar);

    const bPillar = new THREE.BoxGeometry(0.14, 0.76, 0.16);
    bPillar.translate(side * 1.06, 2.28, 0.56);
    makeBoxUV(bPillar, 1.2);
    bodyParts.push(bPillar);

    // Side window frame bottom sill
    const doorLip = new THREE.BoxGeometry(0.14, 0.10, 1.22);
    doorLip.translate(side * 1.08, 1.96, 1.18);
    makeBoxUV(doorLip, 1.0);
    bodyParts.push(doorLip);

    // Side mirror bracket & rectangular mirror
    const arm = new THREE.CylinderGeometry(0.015, 0.015, 0.36, 6);
    arm.rotateZ(Math.PI / 2);
    arm.translate(side * 1.28, 2.34, 1.64);
    makeBoxUV(arm, 2.5);
    steelParts.push(arm);
    const mirror = new THREE.BoxGeometry(0.06, 0.34, 0.18);
    mirror.translate(side * 1.44, 2.26, 1.64);
    makeBoxUV(mirror, 2.0);
    steelParts.push(mirror);
  }
  const mullion = new THREE.BoxGeometry(0.08, 0.76, 0.09);
  mullion.rotateX(-0.18);
  mullion.translate(0, 2.28, 1.79);
  makeBoxUV(mullion, 1.5);
  bodyParts.push(mullion);

  // Split reflective glass windshield & side door windows
  for (const side of [-1, 1]) {
    const ws = new THREE.BoxGeometry(0.96, 0.64, 0.04);
    ws.rotateX(-0.18);
    ws.translate(side * 0.53, 2.28, 1.78);
    glassParts.push(ws);

    const sideWin = new THREE.BoxGeometry(0.04, 0.58, 1.02);
    sideWin.translate(side * 1.08, 2.29, 1.18);
    glassParts.push(sideWin);
  }

  // Cab roof circular hatch ring + warning beacon base
  const hatch = new THREE.CylinderGeometry(0.32, 0.34, 0.09, 12);
  hatch.translate(0.48, 2.75, 1.10);
  makeBoxUV(hatch, 1.2);
  darkParts.push(hatch);

  const beaconBase = new THREE.CylinderGeometry(0.08, 0.09, 0.08, 10);
  beaconBase.translate(-0.62, 2.75, 1.38);
  makeBoxUV(beaconBase, 2.0);
  steelParts.push(beaconBase);

  // ===================== REAR FLATBED & RIBBED CANVAS TARP CANOPY =====================
  // Flatbed floor deck
  const bedFloor = new THREE.BoxGeometry(2.44, 0.14, 3.88);
  bedFloor.translate(0, 1.12, -1.56);
  makeBoxUV(bedFloor, 0.45);
  darkParts.push(bedFloor);

  // Flatbed side walls with vertical stake ribs
  for (const side of [-1, 1]) {
    const sideWall = new THREE.BoxGeometry(0.10, 0.72, 3.84);
    sideWall.translate(side * 1.18, 1.54, -1.56);
    makeBoxUV(sideWall, 0.55);
    bodyParts.push(sideWall);

    for (let r = 0; r < 6; r++) {
      const rz = -3.30 + r * 0.70;
      const stake = new THREE.BoxGeometry(0.13, 0.76, 0.08);
      stake.translate(side * 1.20, 1.54, rz);
      makeBoxUV(stake, 1.2);
      steelParts.push(stake);
    }
  }

  // Front bulkhead behind cab
  const bulkhead = new THREE.BoxGeometry(2.44, 0.96, 0.10);
  bulkhead.translate(0, 1.66, 0.34);
  makeBoxUV(bulkhead, 0.55);
  bodyParts.push(bulkhead);

  // Slatted rear tailgate with hinges
  const tailgate = new THREE.BoxGeometry(2.38, 0.70, 0.09);
  tailgate.translate(0, 1.54, -3.46);
  makeBoxUV(tailgate, 0.55);
  bodyParts.push(tailgate);
  for (const tx of [-0.88, -0.30, 0.30, 0.88]) {
    const rib = new THREE.BoxGeometry(0.08, 0.68, 0.12);
    rib.translate(tx, 1.54, -3.48);
    makeBoxUV(rib, 1.5);
    steelParts.push(rib);
  }

  // Arched canvas tarp canopy (ExtrudeGeometry cross-section)
  const archW = 1.20;
  const wallTopY = 1.90;
  const shoulderY = 2.66;
  const peakY = 3.04;

  const tarpShape = new THREE.Shape();
  tarpShape.moveTo(-archW, wallTopY - 0.06);
  tarpShape.lineTo(-archW, shoulderY);
  tarpShape.quadraticCurveTo(-archW * 0.92, peakY, 0, peakY + 0.06);
  tarpShape.quadraticCurveTo(archW * 0.92, peakY, archW, shoulderY);
  tarpShape.lineTo(archW, wallTopY - 0.06);
  tarpShape.closePath();

  const tarpGeo = new THREE.ExtrudeGeometry(tarpShape, {
    depth: 3.74,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  tarpGeo.translate(0, 0, -3.42);
  makeBoxUV(tarpGeo, 0.48);
  tarpParts.push(tarpGeo);

  // Subtle exterior bow rib ridges over the canvas tarp (authentic ribbed look!)
  for (let b = 0; b < 5; b++) {
    const bz = -3.18 + b * 0.80;
    const ribOuter = new THREE.Shape();
    ribOuter.moveTo(-(archW + 0.028), wallTopY);
    ribOuter.lineTo(-(archW + 0.028), shoulderY);
    ribOuter.quadraticCurveTo(-(archW + 0.028) * 0.92, peakY + 0.03, 0, peakY + 0.09);
    ribOuter.quadraticCurveTo((archW + 0.028) * 0.92, peakY + 0.03, archW + 0.028, shoulderY);
    ribOuter.lineTo(archW + 0.028, wallTopY);
    ribOuter.lineTo(archW - 0.02, wallTopY);
    ribOuter.lineTo(archW - 0.02, shoulderY);
    ribOuter.quadraticCurveTo(archW * 0.90, peakY - 0.01, 0, peakY + 0.04);
    ribOuter.quadraticCurveTo(-archW * 0.90, peakY - 0.01, -(archW - 0.02), shoulderY);
    ribOuter.lineTo(-(archW - 0.02), wallTopY);
    ribOuter.closePath();

    const bow = new THREE.ExtrudeGeometry(ribOuter, { depth: 0.07, bevelEnabled: false });
    bow.translate(0, 0, bz);
    makeBoxUV(bow, 0.9);
    tarpParts.push(bow);
  }

  // Rear dark tarp flap recess shadow
  const flapRecess = new THREE.BoxGeometry(2.04, 0.88, 0.06);
  flapRecess.translate(0, 2.38, -3.44);
  makeBoxUV(flapRecess, 0.9);
  darkParts.push(flapRecess);

  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(bodyParts), bodyMat), 'armor', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(darkParts), bodyDarkMat), 'armor', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(steelParts), steelMat), 'metal', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(tireParts), rubberMat), 'rubber', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(rimParts), bodyDarkMat), 'armor', castShadow));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(glassParts), glassMat), 'glass', false));
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(tarpParts), tarpMat), 'canvas', castShadow));

  // Lights: headlights, taillights, amber roof beacon
  const hlParts = [];
  for (const side of [-1, 1]) {
    const hl = new THREE.CylinderGeometry(0.085, 0.085, 0.04, 10);
    hl.rotateX(Math.PI / 2);
    hl.translate(side * 0.98, 1.24, 3.38);
    hlParts.push(hl);
  }
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(hlParts), headlightMat), 'light', false));

  const tlParts = [];
  for (const side of [-1, 1]) {
    const tl = new THREE.BoxGeometry(0.20, 0.09, 0.04);
    tl.translate(side * 0.96, 1.00, -3.51);
    tlParts.push(tl);
  }
  hullGroup.add(tagMesh(new THREE.Mesh(mergeParts(tlParts), taillightMat), 'light', false));

  const beacon = new THREE.CylinderGeometry(0.065, 0.075, 0.14, 10);
  beacon.translate(-0.62, 2.86, 1.38);
  hullGroup.add(tagMesh(new THREE.Mesh(beacon, beaconMat), 'light', false));

  const basePosition = group.position.clone();

  const api = {
    group,
    hullGroup,
    turretGroup: null,
    basePosition,
    damageState: 'intact',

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
      api.setDamageState('intact');
    },
  };

  return api;
}
