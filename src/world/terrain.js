/* Blast Zone v4 — 1 km Heightfield Terrain, Groundwater, Deformable Roads & Crater Rings */
import * as THREE from 'three';
import * as BlastMath from '../physics/blastMath.js';

export const ZONE_PRESETS = {
  urban: {
    name: 'Urban District',
    center: [-164, 4, -164],
    camOffset: [115, 78, 125],
    aerialOffset: [20, 220, 140]
  },
  armor: {
    name: 'Armor & Vehicle Bay',
    center: [-150, 2, 160],
    camOffset: [125, 42, 60],
    aerialOffset: [30, 210, 130]
  },
  bunker: {
    name: 'Bunker Compound',
    center: [180, 3, 180],
    camOffset: [-130, 68, -95],
    aerialOffset: [-15, 220, 135]
  },
  forest: {
    name: 'Small Forest',
    center: [180, 3, -180],
    camOffset: [-115, 62, 120],
    aerialOffset: [-15, 220, 135]
  }
};

export const ROAD_DEFS = [
  ['road_main_ns', -7, 7, -420, 420, 0.045, 'z'],
  ['road_main_ew', -420, 420, -7, 7, 0.052, 'x'],
  ['road_urb_ns_a', -112, -100, -340, -7, 0.045, 'z'],
  ['road_urb_ns_b', -228, -216, -340, -7, 0.045, 'z'],
  ['road_urb_ew_a', -340, -7, -112, -100, 0.052, 'x'],
  ['road_urb_ew_b', -340, -7, -228, -216, 0.052, 'x'],
  ['road_armor_spur', -46, -7, 110, 122, 0.048, 'x'],
  ['road_bunker_spur', 7, 74, 140, 152, 0.048, 'x'],
  ['road_forest_spur', 7, 350, -186, -174, 0.048, 'x']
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

function hash2(ix, iz) {
  let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

export function trapBerm(x, z, x0, x1, z0, z1, h, m) {
  if (x < x0 || x > x1 || z < z0 || z > z1) return 0;
  return h * smoothstep(0, m, Math.min(x - x0, x1 - x, z - z0, z1 - z));
}

function srgbToLin(c) {
  return BlastMath.srgbToLinear(c);
}

function createRoadMarkingsTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const rng = mulberry32(777);
  ctx.fillStyle = '#33363a';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6000; i++) {
    const v = 28 + Math.floor(rng() * 52);
    ctx.fillStyle = `rgba(${v},${v},${v + 2},0.35)`;
    ctx.fillRect(rng() * 256, rng() * 256, 2, 2);
  }
  // Tire wear tracks
  ctx.fillStyle = 'rgba(16,18,20,0.22)';
  ctx.fillRect(46, 0, 38, 256);
  ctx.fillRect(172, 0, 38, 256);
  // White shoulder stripes
  ctx.fillStyle = '#dbd7ca';
  ctx.fillRect(10, 0, 6, 256);
  ctx.fillRect(240, 0, 6, 256);
  // Dashed yellow centerline
  ctx.fillStyle = '#e0ae22';
  ctx.fillRect(125, 22, 6, 104);
  ctx.fillRect(125, 178, 6, 76);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createWaterNormalTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const dx = Math.cos(u * 3 + Math.sin(v * 2) * 0.5) * 0.25 + Math.cos(u * 7 - v * 5) * 0.12;
      const dy = Math.sin(v * 4 + Math.cos(u * 3) * 0.4) * 0.25 + Math.sin(v * 6 + u * 5) * 0.12;
      const i = (y * size + x) * 4;
      d[i] = Math.round((dx * 0.5 + 0.5) * 255);
      d[i + 1] = Math.round((dy * 0.5 + 0.5) * 255);
      d[i + 2] = 240;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.needsUpdate = true;
  return tex;
}

function createCraterRimGeometry(innerR, outerR, height, segments = 32, heightAt = null, edgeY = 0) {
  const geo = new THREE.BufferGeometry();
  const pos = [];
  const norm = [];
  const uv = [];
  const colors = [];
  const idx = [];
  const rings = [
    [innerR, -0.02, 0.16, 0.13, 0.10],
    [innerR + (outerR - innerR) * 0.22, height, 0.24, 0.19, 0.14],
    [innerR + (outerR - innerR) * 0.44, height * 0.88, 0.30, 0.25, 0.19],
    [outerR, -0.04, 0.36, 0.31, 0.25]
  ];
  for (let r = 0; r < rings.length; r++) {
    const [rad, yOff, cr, cg, cb] = rings[r];
    const isCrest = r === 1 || r === 2;
    const linR = srgbToLin(cr);
    const linG = srgbToLin(cg);
    const linB = srgbToLin(cb);
    for (let s = 0; s <= segments; s++) {
      const a = (s / segments) * Math.PI * 2;
      const jitter = isCrest ? 1 + 0.08 * Math.sin(a * 5 + 0.7) + 0.05 * Math.cos(a * 9) : 1;
      const lx = Math.cos(a) * rad * jitter;
      const lz = Math.sin(a) * rad * jitter;
      const th = heightAt ? heightAt(lx, lz) : edgeY;
      const baseRef = isCrest ? Math.max(edgeY, th) : th;
      const ly = baseRef + (isCrest ? yOff * (0.85 + 0.22 * Math.sin(a * 7 + 0.4)) : yOff);
      pos.push(lx, ly, lz);
      norm.push(0, 1, 0);
      uv.push(0.5 + lx / (outerR * 2.1), 0.5 + lz / (outerR * 2.1));
      colors.push(linR, linG, linB);
    }
  }
  const stride = segments + 1;
  for (let r = 0; r < rings.length - 1; r++) {
    for (let s = 0; s < segments; s++) {
      const a = r * stride + s;
      const b = a + 1;
      const c = (r + 1) * stride + s;
      const d = c + 1;
      // Outward CCW facing +Y
      idx.push(a, b, d, a, d, c);
    }
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function createCraterBowlGeometry(radius, rimHeight, segments = 32, heightAt = null, glassed = false, edgeY = 0) {
  const geo = new THREE.BufferGeometry();
  const pos = [];
  const uv = [];
  const colors = [];
  const idx = [];
  const rings = 5;

  const cIn = glassed ? [0.11, 0.14, 0.10] : [0.05, 0.04, 0.035];
  const cMid = glassed ? [0.19, 0.24, 0.16] : [0.11, 0.09, 0.075];
  const cOut = glassed ? [0.27, 0.32, 0.23] : [0.20, 0.16, 0.125];

  for (let r = 0; r <= rings; r++) {
    const u = r / rings;
    const rad = radius * u;
    let sr, sg, sb;
    if (u < 0.5) {
      const t = u * 2;
      sr = cIn[0] + (cMid[0] - cIn[0]) * t;
      sg = cIn[1] + (cMid[1] - cIn[1]) * t;
      sb = cIn[2] + (cMid[2] - cIn[2]) * t;
    } else {
      const t = (u - 0.5) * 2;
      sr = cMid[0] + (cOut[0] - cMid[0]) * t;
      sg = cMid[1] + (cOut[1] - cMid[1]) * t;
      sb = cMid[2] + (cOut[2] - cMid[2]) * t;
    }
    const linR = srgbToLin(sr);
    const linG = srgbToLin(sg);
    const linB = srgbToLin(sb);

    for (let s = 0; s <= segments; s++) {
      const a = (s / segments) * Math.PI * 2;
      const wobble = u > 0.7 ? 1 + 0.03 * Math.sin(a * 5 + 0.7) * u : 1;
      const lx = Math.cos(a) * rad * wobble;
      const lz = Math.sin(a) * rad * wobble;
      const th = heightAt ? heightAt(lx, lz) : edgeY;
      // Follow depressed heightfield inside the pit; near the outer edge tuck cleanly into rim lip
      const edgeLift = u > 0.85 ? ((u - 0.85) / 0.15) * Math.min(0.18, rimHeight * 0.25) : 0;
      const ly = th + 0.045 + edgeLift;
      pos.push(lx, ly, lz);
      uv.push(0.5 + lx / (radius * 2.4), 0.5 + lz / (radius * 2.4));
      colors.push(linR, linG, linB);
    }
  }

  const stride = segments + 1;
  for (let r = 0; r < rings; r++) {
    for (let s = 0; s < segments; s++) {
      const a = r * stride + s;
      const b = a + 1;
      const c = (r + 1) * stride + s;
      const d = c + 1;
      // Outward CCW facing +Y
      idx.push(a, b, d, a, d, c);
    }
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function createCraterScorchDiscGeometry(discRadius, rimInnerR, rimOuterR, rimHeight, segments = 32, heightAt = null, edgeY = 0) {
  const geo = new THREE.BufferGeometry();
  const pos = [];
  const uv = [];
  const idx = [];
  const rings = 6;
  for (let r = 0; r <= rings; r++) {
    const u = r / rings;
    const rad = discRadius * u;
    for (let s = 0; s <= segments; s++) {
      const a = (s / segments) * Math.PI * 2;
      const lx = Math.cos(a) * rad;
      const lz = Math.sin(a) * rad;
      const th = heightAt ? heightAt(lx, lz) : edgeY;
      // Match raised rim contour where the disc drapes over the rim ring
      let rimBump = 0;
      if (rad >= rimInnerR && rad <= rimOuterR) {
        const ru = (rad - rimInnerR) / Math.max(0.1, rimOuterR - rimInnerR);
        rimBump = Math.sin(ru * Math.PI) * rimHeight * 0.92;
      }
      const baseRef = rimBump > 0.05 ? Math.max(edgeY, th) : th;
      pos.push(lx, baseRef + rimBump + 0.075, lz);
      uv.push(0.5 + lx / (discRadius * 2), 0.5 + lz / (discRadius * 2));
    }
  }
  const stride = segments + 1;
  for (let r = 0; r < rings; r++) {
    for (let s = 0; s < segments; s++) {
      const a = r * stride + s;
      const b = a + 1;
      const c = (r + 1) * stride + s;
      const d = c + 1;
      idx.push(a, b, d, a, d, c);
    }
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

export class Terrain {
  constructor(scene, textureLib, qualityConfig) {
    this.scene = scene;
    this.textureLib = textureLib;
    this.qualityConfig = qualityConfig || {};

    this.size = 1000;
    this.segments = 200;
    this.cellSize = this.size / this.segments; // 5.0 m
    this.halfSize = this.size * 0.5;           // 500 m
    this.gridSize = this.segments + 1;         // 201
    this.groundwaterY = -2.2;

    this.waterExposed = false;
    this.craterCount = 0;
    this.roadFractureCount = 0;
    this.elapsed = 0;

    const count = this.gridSize * this.gridSize;
    this.baseHeights = new Float32Array(count);
    this.heights = new Float32Array(count);
    this.baseColors = new Float32Array(count * 3);
    this.colors = new Float32Array(count * 3);

    this.group = new THREE.Group();
    this.group.name = 'terrain_system';
    this.scene.add(this.group);

    this.roadsGroup = new THREE.Group();
    this.roadsGroup.name = 'road_network';
    this.group.add(this.roadsGroup);

    this.rimGroup = new THREE.Group();
    this.rimGroup.name = 'crater_rims';
    this.group.add(this.rimGroup);

    this.roads = [];
    this.craterRims = [];
    this._ownedGeoms = [];
    this._ownedMats = [];
    this._ownedTex = [];

    this.mesh = null;
    this.waterMesh = null;
    this._tmpNormal = new THREE.Vector3(0, 1, 0);

    this._initBaseTerrain();
    this._buildTerrainMesh();
    this._buildGroundwater();
    this._buildRoads();
  }

  _initBaseTerrain() {
    const gs = this.gridSize;
    const half = this.halfSize;
    const cs = this.cellSize;

    for (let iz = 0; iz < gs; iz++) {
      const z = -half + iz * cs;
      for (let ix = 0; ix < gs; ix++) {
        const x = -half + ix * cs;
        const idx = iz * gs + ix;
        let h = 0.0;
        let isBerm = false;
        let isRidge = false;

        // Armor Bay berms near (-150, 160), leaving gap Z[108, 124] open for access road
        const bH = Math.max(
          trapBerm(x, z, -330, -24, 22, 34, 5.5, 4.8),
          trapBerm(x, z, -34, -22, 35, 108, 5.5, 4.8),
          trapBerm(x, z, -34, -22, 124, 330, 5.5, 4.8),
          trapBerm(x, z, -344, -326, 35, 330, 10.5, 7.2)
        );
        if (bH > 0.01) {
          h = Math.max(h, bH);
          isBerm = true;
        }

        // Bunker tunnel overburden mound at (180, 160), peaking Y = +4.5 m
        const mH = trapBerm(x, z, 134, 226, 132, 188, 4.5, 16.0);
        if (mH > 0.01) {
          h = Math.max(h, mH);
          isBerm = true;
        }

        // Subtle natural undulation inside the forest quadrant (keep clearing flat)
        if (x > 20 && z < -20) {
          const distClear = Math.hypot(x - 180, z + 180);
          if (distClear > 32) {
            const forestFade = smoothstep(32, 80, distClear) * (1 - smoothstep(350, 420, Math.max(Math.abs(x), Math.abs(z))));
            const hill = (Math.sin(x * 0.032 + 0.4) * Math.cos(z * 0.028 - 0.3) + 0.5 * Math.sin((x + z) * 0.018)) * 0.9;
            h += Math.max(0, hill) * forestFade;
          }
        }

        // Perimeter hills outside |X| > 430 or |Z| > 430
        const edge = Math.max(Math.abs(x), Math.abs(z));
        if (edge > 430) {
          const t = smoothstep(430, 500, edge);
          const n =
            0.55 +
            0.25 * Math.sin(x * 0.022 + z * 0.017) +
            0.2 * Math.cos(x * 0.041 - z * 0.031);
          const pH = t * t * (16 + 22 * Math.max(0, n)) + hash2(ix, iz) * 1.4 * t;
          h = Math.max(h, pH);
          isRidge = true;
        }

        this.baseHeights[idx] = h;
        this.heights[idx] = h;

        // Zone-tinted linear RGB vertex colors blended over soil_grass PBR map
        const nVal = (hash2(ix + 11, iz + 29) - 0.5) * 0.05;
        let r = 0.72 + nVal;
        let g = 0.74 + nVal;
        let b = 0.65 + nVal;

        if (isRidge) {
          r = 0.62 + nVal;
          g = 0.58 + nVal;
          b = 0.50 + nVal;
        } else if (isBerm) {
          r = 0.68 + nVal;
          g = 0.63 + nVal;
          b = 0.52 + nVal;
        } else if (x < -12 && z < -12) {
          // Urban pad: cooler concrete/lawn tint
          r = 0.68 + nVal;
          g = 0.69 + nVal;
          b = 0.67 + nVal;
        } else if (x < -12 && z > 12) {
          // Armor bay: dry dusty range ground
          r = 0.78 + nVal;
          g = 0.71 + nVal;
          b = 0.57 + nVal;
        } else if (x > 12 && z > 12) {
          // Bunker compound: arid gravel-grass
          r = 0.71 + nVal;
          g = 0.68 + nVal;
          b = 0.60 + nVal;
        } else if (x > 12 && z < -12) {
          // Forest floor: richer mossy olive-green
          r = 0.50 + nVal;
          g = 0.64 + nVal;
          b = 0.42 + nVal;
        }

        const c3 = idx * 3;
        this.baseColors[c3] = srgbToLin(r);
        this.baseColors[c3 + 1] = srgbToLin(g);
        this.baseColors[c3 + 2] = srgbToLin(b);
        this.colors[c3] = this.baseColors[c3];
        this.colors[c3 + 1] = this.baseColors[c3 + 1];
        this.colors[c3 + 2] = this.baseColors[c3 + 2];
      }
    }
  }

  _buildTerrainMesh() {
    const geo = new THREE.PlaneGeometry(this.size, this.size, this.segments, this.segments);
    geo.rotateX(-Math.PI / 2);

    const posAttr = geo.attributes.position;
    for (let i = 0; i < this.heights.length; i++) {
      posAttr.setY(i, this.heights[i]);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));
    geo.computeVertexNormals();

    let mat;
    if (this.textureLib && typeof this.textureLib.getMaterial === 'function') {
      mat = this.textureLib.getMaterial('soil_grass', {
        vertexColors: true,
        roughness: 0.94,
        metalness: 0.02
      });
      // Clone only if shared map needs repeat tuned without mutating global cache
      if (mat && mat.map) {
        mat = mat.clone();
        const m = mat.map.clone();
        m.wrapS = THREE.RepeatWrapping;
        m.wrapT = THREE.RepeatWrapping;
        m.repeat.set(42, 42);
        m.needsUpdate = true;
        mat.map = m;
        this._ownedTex.push(m);
        if (mat.normalMap) {
          const nm = mat.normalMap.clone();
          nm.wrapS = THREE.RepeatWrapping;
          nm.wrapT = THREE.RepeatWrapping;
          nm.repeat.set(42, 42);
          nm.needsUpdate = true;
          mat.normalMap = nm;
          this._ownedTex.push(nm);
        }
        if (mat.roughnessMap) {
          const rm = mat.roughnessMap.clone();
          rm.wrapS = THREE.RepeatWrapping;
          rm.wrapT = THREE.RepeatWrapping;
          rm.repeat.set(42, 42);
          rm.needsUpdate = true;
          mat.roughnessMap = rm;
          this._ownedTex.push(rm);
        }
        mat.vertexColors = true;
        mat.needsUpdate = true;
      }
    } else {
      mat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.95,
        metalness: 0.02
      });
    }

    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.name = 'terrain_heightfield';
    this.mesh.receiveShadow = true;
    this.mesh.castShadow = false;
    this.group.add(this.mesh);
    this._ownedGeoms.push(geo);
    this._ownedMats.push(mat);
  }

  _buildGroundwater() {
    const geo = new THREE.PlaneGeometry(this.size, this.size, 1, 1);
    geo.rotateX(-Math.PI / 2);
    const waterNormal = createWaterNormalTexture();
    this._ownedTex.push(waterNormal);

    const mat = new THREE.MeshStandardMaterial({
      color: 0x1e4a5f,
      roughness: 0.14,
      metalness: 0.35,
      transparent: true,
      opacity: 0.86,
      normalMap: waterNormal,
      normalScale: new THREE.Vector2(0.45, 0.45)
    });
    this._waterNormal = waterNormal;
    this.waterMesh = new THREE.Mesh(geo, mat);
    this.waterMesh.name = 'groundwater_plane';
    this.waterMesh.position.y = this.groundwaterY;
    this.waterMesh.receiveShadow = true;
    this.group.add(this.waterMesh);
    this._ownedGeoms.push(geo);
    this._ownedMats.push(mat);
  }

  _buildRoads() {
    const markingsTex = createRoadMarkingsTexture();
    this._ownedTex.push(markingsTex);

    // Base PBR asphalt properties from textureLib combined with lane markings map
    let baseMat;
    if (this.textureLib && typeof this.textureLib.getMaterial === 'function') {
      baseMat = this.textureLib.getMaterial('asphalt', {
        vertexColors: true,
        roughness: 0.88,
        metalness: 0.05
      });
      baseMat = baseMat.clone();
      baseMat.vertexColors = true;
      baseMat.map = markingsTex;
      baseMat.roughness = 0.86;
      baseMat.metalness = 0.06;
    } else {
      baseMat = new THREE.MeshStandardMaterial({
        map: markingsTex,
        vertexColors: true,
        roughness: 0.86,
        metalness: 0.06
      });
    }
    this._ownedMats.push(baseMat);

    for (let r = 0; r < ROAD_DEFS.length; r++) {
      const [id, x0, x1, z0, z1, yOff, axis] = ROAD_DEFS[r];
      const w = x1 - x0;
      const d = z1 - z0;
      const segX = Math.max(2, Math.round(w / 3.0));
      const segZ = Math.max(2, Math.round(d / 3.0));

      const geo = new THREE.PlaneGeometry(w, d, segX, segZ);
      geo.rotateX(-Math.PI / 2);

      const cx = (x0 + x1) * 0.5;
      const cz = (z0 + z1) * 0.5;
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      const colors = new Float32Array(pos.count * 3);
      const baseColors = new Float32Array(pos.count * 3);
      const fractured = new Uint8Array(pos.count);

      const len = axis === 'x' ? w : d;
      const vRepeat = Math.max(1, len / 18);

      for (let i = 0; i < pos.count; i++) {
        const lx = pos.getX(i);
        const lz = pos.getZ(i);
        const wx = lx + cx;
        const wz = lz + cz;
        pos.setX(i, wx);
        pos.setZ(i, wz);
        pos.setY(i, this.getHeight(wx, wz) + yOff);

        const uFrac = (wx - x0) / Math.max(0.1, w);
        const vFrac = (wz - z0) / Math.max(0.1, d);
        if (axis === 'x') {
          uv.setXY(i, vFrac, uFrac * vRepeat);
        } else {
          uv.setXY(i, uFrac, vFrac * vRepeat);
        }

        const c3 = i * 3;
        colors[c3] = baseColors[c3] = 1.0;
        colors[c3 + 1] = baseColors[c3 + 1] = 1.0;
        colors[c3 + 2] = baseColors[c3 + 2] = 1.0;
      }

      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geo.computeVertexNormals();

      const mesh = new THREE.Mesh(geo, baseMat);
      mesh.name = id;
      mesh.receiveShadow = true;
      mesh.castShadow = false;
      this.roadsGroup.add(mesh);
      this._ownedGeoms.push(geo);

      this.roads.push({
        id,
        x0,
        x1,
        z0,
        z1,
        yOff,
        mesh,
        geo,
        colors,
        baseColors,
        fractured
      });
    }
  }

  getHeight(x, z) {
    const gs = this.gridSize;
    const cs = this.cellSize;
    const half = this.halfSize;
    const fx = Math.max(0, Math.min(this.segments - 0.0001, (x + half) / cs));
    const fz = Math.max(0, Math.min(this.segments - 0.0001, (z + half) / cs));
    const ix = Math.floor(fx);
    const iz = Math.floor(fz);
    const tx = fx - ix;
    const tz = fz - iz;
    const i00 = iz * gs + ix;
    const h00 = this.heights[i00];
    const h10 = this.heights[i00 + 1];
    const h01 = this.heights[i00 + gs];
    const h11 = this.heights[i00 + gs + 1];
    const h0 = h00 + (h10 - h00) * tx;
    const h1 = h01 + (h11 - h01) * tx;
    return h0 + (h1 - h0) * tz;
  }

  getNormal(x, z) {
    const eps = 1.25;
    const hL = this.getHeight(x - eps, z);
    const hR = this.getHeight(x + eps, z);
    const hD = this.getHeight(x, z - eps);
    const hU = this.getHeight(x, z + eps);
    this._tmpNormal.set(hL - hR, 2 * eps, hD - hU).normalize();
    return this._tmpNormal.clone();
  }

  applyCrater(cx, cz, radius, depth, rimHeight = 0.5, scorchRadiusOrOpts = null, maybeOpts = null) {
    let scorchRadius = radius * 1.85;
    let opts = {};
    if (scorchRadiusOrOpts && typeof scorchRadiusOrOpts === 'object') {
      opts = scorchRadiusOrOpts;
    } else if (typeof scorchRadiusOrOpts === 'number') {
      scorchRadius = scorchRadiusOrOpts;
      if (maybeOpts && typeof maybeOpts === 'object') opts = maybeOpts;
    }

    const r = Math.max(0.35, Number(radius) || 1);
    const d = Math.max(0.05, Number(depth) || 0.2);
    const rim = Math.max(0, Number(rimHeight) || 0);
    const scorchR = Math.max(r * 1.2, scorchRadius);
    const outerR = Math.max(r * 1.65, scorchR);
    const glassed = !!opts.glassed;

    const gs = this.gridSize;
    const half = this.halfSize;
    const cs = this.cellSize;

    const ix0 = Math.max(0, Math.floor((cx - outerR + half) / cs));
    const ix1 = Math.min(gs - 1, Math.ceil((cx + outerR + half) / cs));
    const iz0 = Math.max(0, Math.floor((cz - outerR + half) / cs));
    const iz1 = Math.min(gs - 1, Math.ceil((cz + outerR + half) / cs));

    const posAttr = this.mesh.geometry.attributes.position;
    const colAttr = this.mesh.geometry.attributes.color;

    let actualDepth = 0;
    let hitWater = false;

    const scorchLinR = srgbToLin(glassed ? 0.26 : 0.14);
    const scorchLinG = srgbToLin(glassed ? 0.29 : 0.12);
    const scorchLinB = srgbToLin(glassed ? 0.24 : 0.10);

    for (let iz = iz0; iz <= iz1; iz++) {
      const z = -half + iz * cs;
      for (let ix = ix0; ix <= ix1; ix++) {
        const x = -half + ix * cs;
        const dist = Math.hypot(x - cx, z - cz);
        if (dist > outerR) continue;
        const idx = iz * gs + ix;
        const baseH = this.baseHeights[idx];

        let h = this.heights[idx];
        if (dist < r) {
          const u = dist / r;
          const bowl = (1 - u * u) * d;
          const target = baseH - bowl;
          if (target < h) h = target;
          const dd = baseH - h;
          if (dd > actualDepth) actualDepth = dd;
        } else if (dist < r * 1.55) {
          const u = (dist - r) / (r * 0.55);
          const ridge = Math.sin(u * Math.PI) * rim;
          h = Math.max(h, baseH + ridge);
        }

        h = Math.max(-12, h);
        this.heights[idx] = h;
        posAttr.setY(idx, h);
        if (h < this.groundwaterY + 0.08) hitWater = true;

        // Darken/scorch or vitrify vertex color
        const tS = Math.max(0, 1 - dist / scorchR);
        const blend = Math.min(1, tS * tS * (glassed ? 0.92 : 0.85));
        const c3 = idx * 3;
        this.colors[c3] = this.colors[c3] * (1 - blend) + scorchLinR * blend;
        this.colors[c3 + 1] = this.colors[c3 + 1] * (1 - blend) + scorchLinG * blend;
        this.colors[c3 + 2] = this.colors[c3 + 2] * (1 - blend) + scorchLinB * blend;
      }
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    this.mesh.geometry.computeVertexNormals();

    if (hitWater) this.waterExposed = true;
    this.craterCount++;

    // Deform & fracture overlapping road vertices
    const roadFractured = this.deformRoads(cx, cz, r * 1.55, d);

    // Add textured crater visual: raised earthen rim ring + dark depressed inner bowl + crater_scorch PBR decal
    if (r >= 1.2) {
      const segs = r > 8 ? 36 : 28;
      const heightAt = (lx, lz) => this.getHeight(cx + lx, cz + lz);
      let edgeY = 0;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        edgeY += heightAt(Math.cos(a) * r * 1.5, Math.sin(a) * r * 1.5);
      }
      edgeY /= 8;

      const rimInnerR = r * 0.90;
      const rimOuterR = r * 1.48;
      const rimPeakH = Math.max(0.28, rim * 1.05);

      const craterGroup = new THREE.Group();
      craterGroup.position.set(cx, 0, cz);

      // 1. Opaque earthen raised rim ring (soil_grass maps tinted by vertex colors)
      const rimMat = this.textureLib && typeof this.textureLib.getMaterial === 'function'
        ? this.textureLib.getMaterial('soil_grass', {
          vertexColors: true,
          roughness: glassed ? 0.28 : 0.96,
          metalness: glassed ? 0.30 : 0.03,
          color: glassed ? 0x8ea082 : 0xffffff
        })
        : new THREE.MeshStandardMaterial({
          vertexColors: true,
          color: glassed ? 0x6f7f68 : 0xffffff,
          roughness: glassed ? 0.28 : 0.96,
          metalness: glassed ? 0.30 : 0.03
        });

      const rimGeo = createCraterRimGeometry(rimInnerR, rimOuterR, rimPeakH, segs, heightAt, edgeY);
      const rimMesh = new THREE.Mesh(rimGeo, rimMat);
      rimMesh.receiveShadow = true;
      rimMesh.castShadow = false;
      craterGroup.add(rimMesh);

      // 2. Solid dark depressed inner crater bowl / pit disc sized to exact crater radius
      const bowlMat = this.textureLib && typeof this.textureLib.getMaterial === 'function'
        ? this.textureLib.getMaterial('soil_grass', {
          vertexColors: true,
          roughness: glassed ? 0.24 : 0.98,
          metalness: glassed ? 0.34 : 0.02,
          color: glassed ? 0x99ab8f : 0xffffff,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1
        })
        : new THREE.MeshStandardMaterial({
          vertexColors: true,
          color: 0xffffff,
          roughness: glassed ? 0.24 : 0.98,
          metalness: glassed ? 0.34 : 0.02,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1
        });

      const bowlGeo = createCraterBowlGeometry(r, rimPeakH, segs, heightAt, glassed, edgeY);
      const bowlMesh = new THREE.Mesh(bowlGeo, bowlMat);
      bowlMesh.receiveShadow = true;
      bowlMesh.castShadow = false;
      craterGroup.add(bowlMesh);

      // 3. Radial crater_scorch PBR decal draping over pit & raised rim
      const scorchMat = this.textureLib && typeof this.textureLib.getMaterial === 'function'
        ? this.textureLib.getMaterial('crater_scorch', {
          roughness: glassed ? 0.25 : 0.96,
          metalness: glassed ? 0.35 : 0.04,
          color: glassed ? 0x6f8468 : 0x6c5e50,
          transparent: true,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2
        })
        : new THREE.MeshStandardMaterial({
          color: glassed ? 0x6f8468 : 0x3b3127,
          roughness: 0.96,
          metalness: 0.04,
          transparent: true,
          opacity: 0.82,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2
        });

      const scorchGeo = createCraterScorchDiscGeometry(r * 1.48, rimInnerR, rimOuterR, rimPeakH, segs, heightAt, edgeY);
      const scorchMesh = new THREE.Mesh(scorchGeo, scorchMat);
      scorchMesh.receiveShadow = true;
      scorchMesh.castShadow = false;
      craterGroup.add(scorchMesh);

      this.rimGroup.add(craterGroup);
      this.craterRims.push({
        group: craterGroup,
        geoms: [rimGeo, bowlGeo, scorchGeo],
        mats: [rimMat, bowlMat, scorchMat]
      });
      // Cap total crater assemblies to prevent unbounded draw calls
      if (this.craterRims.length > 48) {
        const old = this.craterRims.shift();
        this.rimGroup.remove(old.group);
        old.geoms.forEach((g) => g.dispose());
        old.mats.forEach((m) => m.dispose());
      }
    }

    return {
      actualDepth,
      maxRadius: r,
      waterExposed: hitWater,
      roadFractured,
      glassed
    };
  }

  deformRoads(cx, cz, radius, depth) {
    const r2 = radius * radius;
    const gravelR = srgbToLin(0.45);
    const gravelG = srgbToLin(0.40);
    const gravelB = srgbToLin(0.35);
    let newlyFractured = 0;

    for (let i = 0; i < this.roads.length; i++) {
      const road = this.roads[i];
      if (cx + radius < road.x0 || cx - radius > road.x1 || cz + radius < road.z0 || cz - radius > road.z1) {
        continue;
      }
      const pos = road.geo.attributes.position;
      const col = road.geo.attributes.color;
      let dirty = false;

      for (let v = 0; v < pos.count; v++) {
        const vx = pos.getX(v);
        const vz = pos.getZ(v);
        const dx = vx - cx;
        const dz = vz - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 > r2) continue;

        const dist = Math.sqrt(d2);
        const t = 1 - dist / radius;
        const ny = this.getHeight(vx, vz) + road.yOff - (t > 0.45 ? Math.min(0.25, depth * 0.08 * t) : 0);
        pos.setY(v, ny);

        const c3 = v * 3;
        const blend = Math.min(1, t * 1.45);
        road.colors[c3] = road.colors[c3] * (1 - blend) + gravelR * blend;
        road.colors[c3 + 1] = road.colors[c3 + 1] * (1 - blend) + gravelG * blend;
        road.colors[c3 + 2] = road.colors[c3 + 2] * (1 - blend) + gravelB * blend;

        if (!road.fractured[v] && dist < radius * 0.78) {
          road.fractured[v] = 1;
          newlyFractured++;
        }
        dirty = true;
      }

      if (dirty) {
        pos.needsUpdate = true;
        col.needsUpdate = true;
        road.geo.computeVertexNormals();
      }
    }

    this.roadFractureCount += newlyFractured;
    return newlyFractured;
  }

  raycast(raycaster) {
    if (!this.mesh || !raycaster) return null;
    const hits = raycaster.intersectObject(this.mesh, false);
    return hits.length > 0 ? hits[0].point : null;
  }

  isBlockedByTerrain(ax, ay, az, bx, by, bz) {
    const dx = bx - ax;
    const dy = by - ay;
    const dz = bz - az;
    const dist = Math.hypot(dx, dy, dz);
    if (dist < 4) return 1.0;

    const steps = Math.min(48, Math.max(6, Math.floor(dist / 6)));
    let maxBlock = 0;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const sx = ax + dx * t;
      const sy = ay + dy * t;
      const sz = az + dz * t;
      const th = this.getHeight(sx, sz);
      if (th > sy + 0.35) {
        const excess = th - sy;
        maxBlock = Math.max(maxBlock, Math.min(0.85, excess * 0.18));
        if (maxBlock >= 0.85) break;
      }
    }
    return 1.0 - maxBlock;
  }

  getMesh() {
    return this.mesh;
  }

  update(dt) {
    this.elapsed += dt;
    if (this._waterNormal) {
      this._waterNormal.offset.x = (this.elapsed * 0.02) % 1;
      this._waterNormal.offset.y = (this.elapsed * 0.015) % 1;
    }
  }

  reset() {
    this.waterExposed = false;
    this.craterCount = 0;
    this.roadFractureCount = 0;

    this.heights.set(this.baseHeights);
    this.colors.set(this.baseColors);
    const posAttr = this.mesh.geometry.attributes.position;
    for (let i = 0; i < this.heights.length; i++) {
      posAttr.setY(i, this.heights[i]);
    }
    posAttr.needsUpdate = true;
    this.mesh.geometry.attributes.color.needsUpdate = true;
    this.mesh.geometry.computeVertexNormals();

    for (let i = 0; i < this.roads.length; i++) {
      const road = this.roads[i];
      const pos = road.geo.attributes.position;
      for (let v = 0; v < pos.count; v++) {
        pos.setY(v, this.getHeight(pos.getX(v), pos.getZ(v)) + road.yOff);
      }
      road.colors.set(road.baseColors);
      road.fractured.fill(0);
      pos.needsUpdate = true;
      road.geo.attributes.color.needsUpdate = true;
      road.geo.computeVertexNormals();
    }

    for (let i = 0; i < this.craterRims.length; i++) {
      const item = this.craterRims[i];
      this.rimGroup.remove(item.group);
      item.geoms.forEach((g) => g.dispose());
      item.mats.forEach((m) => m.dispose());
    }
    this.craterRims.length = 0;
  }

  dispose() {
    for (let i = 0; i < this.craterRims.length; i++) {
      const item = this.craterRims[i];
      item.geoms.forEach((g) => g.dispose());
      item.mats.forEach((m) => m.dispose());
    }
    this.craterRims.length = 0;
    for (let i = 0; i < this._ownedGeoms.length; i++) this._ownedGeoms[i].dispose();
    for (let i = 0; i < this._ownedMats.length; i++) this._ownedMats[i].dispose();
    for (let i = 0; i < this._ownedTex.length; i++) this._ownedTex[i].dispose();
    this._ownedGeoms.length = 0;
    this._ownedMats.length = 0;
    this._ownedTex.length = 0;
    if (this.group.parent) this.group.parent.remove(this.group);
  }
}
