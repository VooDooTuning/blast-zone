import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * Generate clean world-scale box-projected UVs for any BufferGeometry.
 * Uses face/vertex normals to choose the dominant projection plane per vertex.
 * @param {THREE.BufferGeometry} geometry
 * @param {number} [scale=1]
 * @returns {THREE.BufferGeometry}
 */
export function makeBoxUV(geometry, scale = 1) {
  if (!geometry || !geometry.attributes.position) return geometry;
  const s = scale === 0 ? 1 : scale;

  if (!geometry.attributes.normal) {
    geometry.computeVertexNormals();
  }

  const pos = geometry.attributes.position;
  const nrm = geometry.attributes.normal;
  const count = pos.count;
  const uvs = new Float32Array(count * 2);

  for (let i = 0; i < count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const nx = Math.abs(nrm.getX(i));
    const ny = Math.abs(nrm.getY(i));
    const nz = Math.abs(nrm.getZ(i));

    let u, v;
    if (ny >= nx && ny >= nz) {
      // Top / bottom faces: project XZ
      u = x * s;
      v = z * s;
    } else if (nx >= ny && nx >= nz) {
      // Left / right faces: project ZY
      u = z * s;
      v = y * s;
    } else {
      // Front / back faces: project XY
      u = x * s;
      v = y * s;
    }

    uvs[i * 2] = u;
    uvs[i * 2 + 1] = v;
  }

  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  return geometry;
}

/**
 * Safely merge an array of BufferGeometries into a single non-indexed geometry
 * with consistent position, normal, and uv attributes.
 * Disposes all temporary input geometries passed in.
 * @param {THREE.BufferGeometry[]} geometries
 * @returns {THREE.BufferGeometry}
 */
export function mergeParts(geometries) {
  if (!Array.isArray(geometries) || geometries.length === 0) {
    throw new Error('mergeParts requires a non-empty array of BufferGeometry instances.');
  }

  const normalized = [];

  for (let i = 0; i < geometries.length; i++) {
    const src = geometries[i];
    if (!src) continue;

    let g = src.index ? src.toNonIndexed() : src.clone();

    if (!g.attributes.position || g.attributes.position.count === 0) {
      g.dispose();
      continue;
    }

    // Remove mismatched/extra attributes so mergeGeometries never fails
    const attrNames = Object.keys(g.attributes);
    for (let a = 0; a < attrNames.length; a++) {
      const name = attrNames[a];
      if (name !== 'position' && name !== 'normal' && name !== 'uv') {
        g.deleteAttribute(name);
      }
    }

    if (!g.attributes.normal) {
      g.computeVertexNormals();
    }
    if (!g.attributes.uv) {
      makeBoxUV(g, 0.5);
    }

    normalized.push(g);
  }

  // Dispose all input geometries passed to mergeParts
  for (let i = 0; i < geometries.length; i++) {
    const src = geometries[i];
    if (src && typeof src.dispose === 'function') {
      src.dispose();
    }
  }

  if (normalized.length === 0) {
    throw new Error('mergeParts: no valid non-empty geometries remained after normalization.');
  }

  const merged = mergeGeometries(normalized, false);

  for (let i = 0; i < normalized.length; i++) {
    normalized[i].dispose();
  }

  if (!merged) {
    throw new Error('mergeParts: BufferGeometryUtils.mergeGeometries returned null.');
  }

  merged.computeBoundingBox();
  merged.computeBoundingSphere();
  return merged;
}

/**
 * Helper to create a detailed grooved single track shoe geometry.
 * Centered at X=0, Y=0 (mid-thickness of plate), Z=0 (along track direction).
 * Outward ground-contacting face points along -Y (when tangent is +Z).
 */
function createTrackShoeGeometry(width, pitch, thickness) {
  const parts = [];

  // Main flat shoe plate
  const plate = new THREE.BoxGeometry(width, thickness * 0.55, pitch * 0.86);
  plate.translate(0, 0, 0);
  makeBoxUV(plate, 1.5);
  parts.push(plate);

  // Outer rubber contact pads (twin blocks facing -Y / outward)
  const padW = width * 0.36;
  const padH = thickness * 0.48;
  const padL = pitch * 0.62;
  const padOffsetX = width * 0.24;

  const padLGeo = new THREE.BoxGeometry(padW, padH, padL);
  padLGeo.translate(-padOffsetX, -thickness * 0.28, 0);
  makeBoxUV(padLGeo, 1.5);
  parts.push(padLGeo);

  const padRGeo = new THREE.BoxGeometry(padW, padH, padL);
  padRGeo.translate(padOffsetX, -thickness * 0.28, 0);
  makeBoxUV(padRGeo, 1.5);
  parts.push(padRGeo);

  // End connector pin hinges (left, center, right knuckles)
  const pinR = thickness * 0.34;
  const pinOffsetsX = [-width * 0.48, 0, width * 0.48];
  const pinW = width * 0.08;
  for (let i = 0; i < pinOffsetsX.length; i++) {
    const pin = new THREE.CylinderGeometry(pinR, pinR, pinW, 6);
    pin.rotateZ(Math.PI / 2);
    pin.translate(pinOffsetsX[i], 0, pitch * 0.44);
    makeBoxUV(pin, 2.0);
    parts.push(pin);
  }

  // Inner center guide horn (rides between dual road wheels, pointing +Y inward)
  const hornShape = new THREE.Shape();
  const hHalfZ = pitch * 0.24;
  const hHeight = thickness * 1.45;
  hornShape.moveTo(-hHalfZ, 0);
  hornShape.lineTo(hHalfZ, 0);
  hornShape.lineTo(hHalfZ * 0.32, hHeight);
  hornShape.lineTo(-hHalfZ * 0.32, hHeight);
  hornShape.closePath();

  const horn = new THREE.ExtrudeGeometry(hornShape, {
    depth: width * 0.1,
    bevelEnabled: false,
    steps: 1,
  });
  horn.translate(0, 0, -width * 0.05);
  horn.rotateY(Math.PI / 2);
  horn.translate(0, thickness * 0.24, 0);
  makeBoxUV(horn, 2.0);
  parts.push(horn);

  return mergeParts(parts);
}

/**
 * Sample a closed, smooth rounded track loop in the (Z, Y) plane.
 * Bottom outer edge touches Y = 0, top outer edge touches Y = height,
 * centered in Z around 0 with total outer length `length`.
 */
function buildTrackLoopCurve(length, height, wheelRadius, shoeThickness) {
  const outerOffset = shoeThickness * 0.52;
  const effH = Math.max(0.24, height - outerOffset * 2);
  const effL = Math.max(effH + 0.2, length - outerOffset * 2);
  const halfL = effL * 0.5;
  const yBot = outerOffset;
  const yTop = yBot + effH;

  // Radius for the front idler and rear drive sprocket loops
  const rMax = effH * 0.5;
  const rEnd = Math.min(Math.max(wheelRadius, effH * 0.26), rMax);
  const isStadium = rEnd >= rMax * 0.88;

  const samples = [];
  const pushPoint = (z, y) => {
    const prev = samples[samples.length - 1];
    if (!prev || Math.hypot(z - prev.z, y - prev.y) > 1e-4) {
      samples.push({ z, y });
    }
  };

  if (isStadium) {
    const r = rMax;
    const yc = yBot + r;
    const zC = Math.max(0.05, halfL - r);
    const arcSteps = 28;

    // Front semicircle: bottom (+zC, yBot) -> front (+halfL, yc) -> top (+zC, yTop)
    for (let i = 0; i <= arcSteps; i++) {
      const a = -Math.PI / 2 + (Math.PI * i) / arcSteps;
      pushPoint(zC + Math.cos(a) * r, yc + Math.sin(a) * r);
    }
    // Rear semicircle: top (-zC, yTop) -> rear (-halfL, yc) -> bottom (-zC, yBot)
    for (let i = 0; i <= arcSteps; i++) {
      const a = Math.PI / 2 + (Math.PI * i) / arcSteps;
      pushPoint(-zC + Math.cos(a) * r, yc + Math.sin(a) * r);
    }
  } else {
    // Classic armored-vehicle silhouette: flat bottom run, angled rise to front idler
    // and rear drive sprocket, flat upper run.
    const r = rEnd;
    const ycEnd = yTop - r;
    const zEnd = Math.max(0.15, halfL - r);
    // Flat bottom segment ends roughly 15% inward from end centers
    const slopeInset = Math.min(zEnd * 0.36, (ycEnd - yBot) * 1.15 + r * 0.3);
    const zBot = Math.max(0.1, zEnd - slopeInset);

    // Exact external tangent point from P(zBot, yBot) to front circle C(zEnd, ycEnd, r)
    const dz = zBot - zEnd;
    const dy = yBot - ycEnd;
    const d = Math.hypot(dz, dy);
    const tanTheta = r < d ? Math.acos(r / d) : Math.PI * 0.5;
    const baseAngle = Math.atan2(dy, dz);
    // Lower/outer tangent on the front wheel is baseAngle + tanTheta (closer to -PI/2)
    const tFrontA = baseAngle + tanTheta;
    // Ensure tFrontA sweeps CCW up through 0 to +PI/2
    let fStart = tFrontA;
    while (fStart > Math.PI * 0.5) fStart -= Math.PI * 2;
    while (fStart < -Math.PI) fStart += Math.PI * 2;

    const arcSteps = 22;

    // Bottom flat run left-to-right
    pushPoint(-zBot, yBot);
    pushPoint(zBot, yBot);

    // Front wheel arc CCW: fStart -> PI/2
    for (let i = 0; i <= arcSteps; i++) {
      const a = fStart + ((Math.PI * 0.5 - fStart) * i) / arcSteps;
      pushPoint(zEnd + Math.cos(a) * r, ycEnd + Math.sin(a) * r);
    }

    // Rear wheel arc CCW: PI/2 -> (PI - fStart)
    const rEndAngle = Math.PI - fStart;
    for (let i = 0; i <= arcSteps; i++) {
      const a = Math.PI * 0.5 + ((rEndAngle - Math.PI * 0.5) * i) / arcSteps;
      pushPoint(-zEnd + Math.cos(a) * r, ycEnd + Math.sin(a) * r);
    }
  }

  // Close loop and compute cumulative arc lengths
  const n = samples.length;
  const cumLen = new Float32Array(n + 1);
  cumLen[0] = 0;
  for (let i = 0; i < n; i++) {
    const p0 = samples[i];
    const p1 = samples[(i + 1) % n];
    cumLen[i + 1] = cumLen[i] + Math.hypot(p1.z - p0.z, p1.y - p0.y);
  }

  const totalLen = cumLen[n];
  return { samples, cumLen, totalLen };
}

/**
 * Create an InstancedMesh of detailed grooved track shoe segments arrayed
 * seamlessly along a rounded tank track oval path (centered in local X=0,
 * running along Z, outer bottom face touching Y=0).
 *
 * @param {number} length Total outer track length along Z
 * @param {number} height Total outer track height along Y (bottom at Y=0)
 * @param {number} wheelRadius End idler / drive sprocket radius
 * @param {number} count Number of instanced track links
 * @param {THREE.Material} mat PBR material for track shoes
 * @param {number} [width=0.58] Track shoe width along X
 * @returns {THREE.InstancedMesh}
 */
export function buildTrackLinks(length, height, wheelRadius, count, mat, width = 0.58) {
  const linkCount = Math.max(16, Math.floor(count || 72));
  const thickness = 0.068;

  const { samples, cumLen, totalLen } = buildTrackLoopCurve(length, height, wheelRadius, thickness);
  const pitch = totalLen / linkCount;
  const linkGeo = createTrackShoeGeometry(width, pitch, thickness);

  const inst = new THREE.InstancedMesh(linkGeo, mat, linkCount);
  inst.castShadow = true;
  inst.receiveShadow = true;

  const n = samples.length;
  const dummy = new THREE.Object3D();

  const sampleAt = (s) => {
    let dist = s % totalLen;
    if (dist < 0) dist += totalLen;
    // Linear scan is fast for ~50-60 polyline vertices
    let idx = 0;
    while (idx < n - 1 && cumLen[idx + 1] < dist) idx++;
    const d0 = cumLen[idx];
    const d1 = cumLen[idx + 1];
    const t = d1 > d0 ? (dist - d0) / (d1 - d0) : 0;
    const p0 = samples[idx];
    const p1 = samples[(idx + 1) % n];
    return {
      z: p0.z + (p1.z - p0.z) * t,
      y: p0.y + (p1.y - p0.y) * t,
    };
  };

  for (let i = 0; i < linkCount; i++) {
    const s = (i + 0.5) * pitch;
    const p = sampleAt(s);
    const pPrev = sampleAt(s - pitch * 0.25);
    const pNext = sampleAt(s + pitch * 0.25);

    const tz = pNext.z - pPrev.z;
    const ty = pNext.y - pPrev.y;
    const tLen = Math.hypot(tz, ty) || 1;
    const nz = tz / tLen;
    const ny = ty / tLen;

    // Outward normal for CCW loop in (Z, Y) plane: (+ny, -nz)
    // Our shoe geometry's local +Z is along track tangent, local -Y is outward.
    // Rotation around X by angle rx maps:
    //   local +Z (0, 0, 1) -> (0, -sin(rx), cos(rx))
    //   local +Y (0, 1, 0) -> (0,  cos(rx), sin(rx))
    // Setting (0, -sin(rx), cos(rx)) = (0, ny, nz) gives rx = atan2(-ny, nz).
    // Check bottom run: tangent = (0, 0, +1) -> rx = atan2(0, 1) = 0 -> outward (-Y) points DOWN.
    const rx = Math.atan2(-ny, nz);

    dummy.position.set(0, p.y, p.z);
    dummy.rotation.set(rx, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);
  }

  inst.instanceMatrix.needsUpdate = true;
  inst.computeBoundingBox();
  inst.computeBoundingSphere();
  inst.userData.damageRole = 'track';
  return inst;
}
