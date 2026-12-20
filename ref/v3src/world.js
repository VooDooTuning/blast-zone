/* Blast Zone v3 - 1 km Heightfield, Deformable Roads, 450 Trees & Props (BZ.World) */
(function () {
  'use strict';
  const BZ = (window.BZ = window.BZ || {});
  const THREE = window.__BZ_THREE__;

  function srgbToLin(c) {
    if (typeof BZ.srgbToLinear === 'function') return BZ.srgbToLinear(c);
    const v = Math.max(0, Math.min(1, c));
    return Math.pow(v, 2.2);
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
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

  function trapBerm(x, z, x0, x1, z0, z1, h, m) {
    if (x < x0 || x > x1 || z < z0 || z > z1) return 0;
    return h * smoothstep(0, m, Math.min(x - x0, x1 - x, z - z0, z1 - z));
  }

  const ROAD_DEFS = [
    ['road_main_ns', -7, 7, -410, 410, 0.04, 'z'],
    ['road_main_ew', -410, 410, -7, 7, 0.046, 'x'],
    ['road_urb_ns_a', -112, -100, -340, -7, 0.04, 'z'],
    ['road_urb_ns_b', -228, -216, -340, -7, 0.04, 'z'],
    ['road_urb_ew_a', -340, -7, -112, -100, 0.046, 'x'],
    ['road_urb_ew_b', -340, -7, -228, -216, 0.046, 'x'],
    ['road_armor_spur', -44, -7, 110, 122, 0.043, 'x'],
    ['road_bunker_spur', 7, 68, 140, 152, 0.043, 'x'],
    ['road_forest_spur', 7, 350, -186, -174, 0.043, 'x'],
  ];

  // Building AABBs in Zone 1 Urban to keep lamps/poles cleanly clear
  const URBAN_BLDGS = [
    [-67, -45, -67, -45], [-181, -147, -68, -44], [-71, -41, -178, -150],
    [-184, -144, -156, -140], [-176, -152, -196, -180], [-288, -264, -70, -50],
    [-244, -200, -170, -158], [-292, -260, -175, -153], [-80, -36, -275, -261],
    [-160, -144, -275, -261], [-192, -176, -275, -261], [-272, -256, -275, -261],
    [-304, -288, -275, -261], [-98, -93, -59, -53], [-98, -93, -167, -161],
    [-167, -161, -98, -93], [-59, -53, -98, -93],
  ];

  const ZONE_PRESETS = {
    urban: { name: 'Urban District', center: [-164, 4, -164], camOffset: [115, 78, 125], aerialOffset: [20, 220, 140] },
    armor: { name: 'Armor & Vehicle Bay', center: [-150, 2, 160], camOffset: [125, 42, 60], aerialOffset: [30, 210, 130] },
    bunker: { name: 'Bunker Compound', center: [180, 3, 180], camOffset: [-130, 68, -95], aerialOffset: [-15, 220, 135] },
    forest: { name: 'Small Forest', center: [180, 3, -180], camOffset: [-115, 62, 120], aerialOffset: [-15, 220, 135] },
  };

  function inRects(x, z, rects, pad) {
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i];
      if (x >= r[0] - pad && x <= r[1] + pad && z >= r[2] - pad && z <= r[3] + pad) return true;
    }
    return false;
  }

  function makeRoadTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const rng = mulberry32(777);
    ctx.fillStyle = '#33363a';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 6500; i++) {
      const v = 30 + Math.floor(rng() * 54);
      ctx.fillStyle = 'rgba(' + v + ',' + v + ',' + (v + 3) + ',0.35)';
      ctx.fillRect(rng() * 256, rng() * 256, 2, 2);
    }
    // Tire wear lanes
    ctx.fillStyle = 'rgba(18,20,22,0.16)';
    ctx.fillRect(46, 0, 38, 256);
    ctx.fillRect(172, 0, 38, 256);
    // White shoulder lines
    ctx.fillStyle = '#dcd8cb';
    ctx.fillRect(10, 0, 6, 256);
    ctx.fillRect(240, 0, 6, 256);
    // Dashed yellow centerline
    ctx.fillStyle = '#e0ae22';
    ctx.fillRect(125, 24, 6, 108);
    ctx.fillRect(125, 180, 6, 76);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  class World {
    constructor(scene, textures, quality) {
      this.scene = scene;
      this.textures = textures || (BZ.Textures ? BZ.Textures.createAll() : {});
      this.quality = quality || 'high';

      this.size = 1000;
      this.segments = 200;
      this.cellSize = this.size / this.segments; // 5.0 m
      this.halfSize = this.size * 0.5;           // 500 m
      this.gridSize = this.segments + 1;         // 201
      this.groundwaterY = -2.2;

      this.waterExposed = false;
      this.blackout = false;
      this.craterCount = 0;
      this.roadFractureCount = 0;
      this.elapsed = 0;

      const count = this.gridSize * this.gridSize;
      this.baseHeights = new Float32Array(count);
      this.heights = new Float32Array(count);
      this.baseColors = new Float32Array(count * 3);
      this.colors = new Float32Array(count * 3);

      this.targetables = [];
      this.roads = [];
      this.trees = [];
      this.streetProps = [];
      this._ownedGeoms = [];
      this._ownedMats = [];
      this._ownedTex = [];

      this._tmpObj = new THREE.Object3D();
      this._tmpCol = new THREE.Color();
      this._tmpQ = new THREE.Quaternion();
      this._tmpQ2 = new THREE.Quaternion();
      this._tmpAxis = new THREE.Vector3();
      this._upVec = new THREE.Vector3(0, 1, 0);

      this.propsGroup = new THREE.Group();
      this.propsGroup.name = 'world_props';
      this.scene.add(this.propsGroup);

      this._initBaseTerrain();
      this._buildTerrainMesh();
      this._buildGroundwater();
      this._buildRoads();
      this._buildUrbanDressing();
      this._buildForest();
      this._buildStreetProps();
    }

    _initBaseTerrain() {
      const gs = this.gridSize, half = this.halfSize, cs = this.cellSize;
      for (let iz = 0; iz < gs; iz++) {
        const z = -half + iz * cs;
        for (let ix = 0; ix < gs; ix++) {
          const x = -half + ix * cs;
          const idx = iz * gs + ix;
          let h = 0.0, isBerm = false, isRidge = false;

          // Armor Bay safety berms (gap Z[108,124] open for road_armor_spur)
          const bH = Math.max(
            trapBerm(x, z, -330, -24, 22, 34, 5.5, 4.8),
            trapBerm(x, z, -34, -22, 35, 108, 5.5, 4.8),
            trapBerm(x, z, -34, -22, 124, 330, 5.5, 4.8),
            trapBerm(x, z, -344, -326, 35, 330, 10.5, 7.2)
          );
          if (bH > 0.01) { h = Math.max(h, bH); isBerm = true; }

          // Bunker command tunnel earth overburden mound (peak +4.5 m, west portal notch kept low)
          let ovH = trapBerm(x, z, 146, 214, 144, 176, 4.5, 10.5);
          if (ovH > 0.01) {
            if (x < 160 && z > 152 && z < 168) {
              const notchX = smoothstep(150, 160, x);
              const notchZ = smoothstep(0, 3.5, Math.max(155 - z, z - 165));
              ovH *= Math.max(notchX, notchZ);
            }
            if (ovH > 0.05) { h = Math.max(h, ovH); isBerm = true; }
          }

          // Smooth perimeter horizon hills outside |X|>430 or |Z|>430
          const edgeDist = Math.max(Math.abs(x), Math.abs(z));
          if (edgeDist > 430) {
            const ramp = smoothstep(430, 498, edgeDist);
            const wave = 0.55 + 0.25 * Math.sin(x * 0.016 + z * 0.012) + 0.16 * Math.cos(x * 0.037 - z * 0.029) + 0.08 * Math.sin(x * 0.07 + z * 0.055);
            const rh = ramp * (20 + 26 * Math.max(0, wave));
            if (rh > 0.01) { h = Math.max(h, rh); isRidge = true; }
          }

          this.baseHeights[idx] = h;
          this.heights[idx] = h;

          // Biome sRGB -> linear RGB
          let sr = 0.68, sg = 0.61, sb = 0.49;
          if (x < -8 && z < -8) {
            sr = 0.66; sg = 0.61; sb = 0.53; // Urban gravel
          } else if (x > 8 && z < -8) {
            // NE Forest mossy loam + central clearing meadow
            const dClr = Math.hypot(x - 180, z + 180);
            const m = 1.0 - smoothstep(16, 36, dClr);
            sr = 0.36 + 0.12 * m; sg = 0.42 + 0.12 * m; sb = 0.27 + 0.07 * m;
          } else if (x < -8 && z > 8) {
            sr = 0.72; sg = 0.56; sb = 0.42; // Armor ochre
          } else if (x > 8 && z > 8) {
            sr = 0.64; sg = 0.59; sb = 0.48; // Bunker hardpack
          }

          if (isBerm) {
            const bl = smoothstep(0.05, 2.2, h);
            sr = sr * (1 - bl) + 0.52 * bl;
            sg = sg * (1 - bl) + 0.39 * bl;
            sb = sb * (1 - bl) + 0.28 * bl;
          } else if (isRidge) {
            const rf = smoothstep(1.5, 22.0, h);
            sr = sr * (1 - rf) + 0.60 * rf;
            sg = sg * (1 - rf) + 0.46 * rf;
            sb = sb * (1 - rf) + 0.34 * rf;
          }

          const g = (hash2(ix, iz) - 0.5) * 0.045;
          const ci = idx * 3;
          const lr = srgbToLin(sr + g), lg = srgbToLin(sg + g * 0.9), lb = srgbToLin(sb + g * 0.75);
          this.baseColors[ci] = lr; this.baseColors[ci + 1] = lg; this.baseColors[ci + 2] = lb;
          this.colors[ci] = lr; this.colors[ci + 1] = lg; this.colors[ci + 2] = lb;
        }
      }
    }

    _buildTerrainMesh() {
      const gs = this.gridSize, segs = this.segments, half = this.halfSize, cs = this.cellSize;
      const vCount = gs * gs;
      const pos = new Float32Array(vCount * 3);
      const norm = new Float32Array(vCount * 3);
      const uv = new Float32Array(vCount * 2);

      for (let iz = 0; iz < gs; iz++) {
        const z = -half + iz * cs;
        for (let ix = 0; ix < gs; ix++) {
          const x = -half + ix * cs;
          const idx = iz * gs + ix, pi = idx * 3, ui = idx * 2;
          pos[pi] = x; pos[pi + 1] = this.heights[idx]; pos[pi + 2] = z;
          uv[ui] = (x + half) / 20.0; uv[ui + 1] = (z + half) / 20.0;
        }
      }

      const indices = new Uint32Array(segs * segs * 6);
      let p = 0;
      for (let iz = 0; iz < segs; iz++) {
        for (let ix = 0; ix < segs; ix++) {
          const a = iz * gs + ix, b = a + 1, c = a + gs, d = c + 1;
          indices[p++] = a; indices[p++] = c; indices[p++] = b;
          indices[p++] = b; indices[p++] = c; indices[p++] = d;
        }
      }

      const geom = new THREE.BufferGeometry();
      geom._setAttr('position', new THREE.BufferAttribute(pos, 3));
      geom._setAttr('normal', new THREE.BufferAttribute(norm, 3));
      geom._setAttr('uv', new THREE.BufferAttribute(uv, 2));
      geom._setAttr('color', new THREE.BufferAttribute(this.colors, 3));
      geom.setIndex(new THREE.BufferAttribute(indices, 1));
      this._ownedGeoms.push(geom);

      this.terrainGeom = geom;
      this._recomputeNormalsRegion(0, gs - 1, 0, gs - 1);

      const mat = new THREE.MeshStandardMaterial({
        map: this.textures.desert || null,
        vertexColors: true,
        roughness: 0.96,
        metalness: 0.0,
      });
      this._ownedMats.push(mat);

      this.terrainMesh = new THREE.Mesh(geom, mat);
      this.terrainMesh.name = 'terrain';
      this.terrainMesh.receiveShadow = true;
      this.terrainMesh.castShadow = false;
      this.scene.add(this.terrainMesh);
      this.targetables.push(this.terrainMesh);
    }

    _recomputeNormalsRegion(minIx, maxIx, minIz, maxIz) {
      const gs = this.gridSize, cs = this.cellSize;
      const normAttr = this.terrainGeom.getAttribute('normal');
      const arr = normAttr.array;
      const x0 = Math.max(0, minIx), x1 = Math.min(gs - 1, maxIx);
      const z0 = Math.max(0, minIz), z1 = Math.min(gs - 1, maxIz);

      for (let iz = z0; iz <= z1; iz++) {
        const izU = Math.max(0, iz - 1), izD = Math.min(gs - 1, iz + 1);
        for (let ix = x0; ix <= x1; ix++) {
          const ixL = Math.max(0, ix - 1), ixR = Math.min(gs - 1, ix + 1);
          const dx = (this.heights[iz * gs + ixR] - this.heights[iz * gs + ixL]) / ((ixR - ixL) * cs || cs * 2);
          const dz = (this.heights[izD * gs + ix] - this.heights[izU * gs + ix]) / ((izD - izU) * cs || cs * 2);
          const inv = 1.0 / Math.sqrt(dx * dx + 1.0 + dz * dz);
          const ni = (iz * gs + ix) * 3;
          arr[ni] = -dx * inv; arr[ni + 1] = inv; arr[ni + 2] = -dz * inv;
        }
      }
      normAttr.needsUpdate = true;
    }

    _buildGroundwater() {
      const geom = new THREE.PlaneGeometry(980, 980);
      geom.rotateX(-Math.PI * 0.5);
      this._ownedGeoms.push(geom);

      let nTex = null;
      if (this.textures.waterNormal) {
        nTex = this.textures.waterNormal.clone();
        nTex.image = this.textures.waterNormal.image;
        nTex.wrapS = THREE.RepeatWrapping; nTex.wrapT = THREE.RepeatWrapping;
        nTex.repeat.set(32, 32); nTex.needsUpdate = true;
        this._ownedTex.push(nTex);
      }
      this.waterNormalTex = nTex;

      const mat = new THREE.MeshStandardMaterial({
        color: 0x1e5c6b,
        normalMap: nTex,
        normalScale: new THREE.Vector2(0.55, 0.55),
        roughness: 0.14,
        metalness: 0.35,
        transparent: true,
        opacity: 0.86,
      });
      this._ownedMats.push(mat);

      this.waterMesh = new THREE.Mesh(geom, mat);
      this.waterMesh.position.y = this.groundwaterY;
      this.waterMesh.receiveShadow = true;
      this.waterMesh.visible = false;
      this.waterMesh.name = 'groundwater_pool';
      this.scene.add(this.waterMesh);
    }

    _buildRoads() {
      this._roadTex = makeRoadTexture();
      this._ownedTex.push(this._roadTex);
      const roadMat = new THREE.MeshStandardMaterial({
        map: this._roadTex,
        vertexColors: true,
        roughness: 0.94,
        metalness: 0.04,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      });
      this._ownedMats.push(roadMat);

      for (let r = 0; r < ROAD_DEFS.length; r++) {
        const def = ROAD_DEFS[r];
        const id = def[0], x0 = def[1], x1 = def[2], z0 = def[3], z1 = def[4], yOff = def[5], axis = def[6];
        const isZ = axis === 'z';
        const length = isZ ? (z1 - z0) : (x1 - x0);
        const segL = Math.max(4, Math.ceil(length / 3.0));
        const segW = 4;
        const rows = segL + 1, cols = segW + 1;
        const vCount = rows * cols;

        const pos = new Float32Array(vCount * 3);
        const norm = new Float32Array(vCount * 3);
        const uv = new Float32Array(vCount * 2);
        const baseColors = new Float32Array(vCount * 3);
        const colors = new Float32Array(vCount * 3);
        const fractured = new Uint8Array(vCount);

        for (let il = 0; il < rows; il++) {
          const tl = il / segL;
          for (let iw = 0; iw < cols; iw++) {
            const tw = iw / segW;
            const x = isZ ? (x0 + (x1 - x0) * tw) : (x0 + (x1 - x0) * tl);
            const z = isZ ? (z0 + (z1 - z0) * tl) : (z0 + (z1 - z0) * tw);
            const y = this.getTerrainHeight(x, z) + yOff;
            const idx = il * cols + iw, pi = idx * 3, ui = idx * 2;
            pos[pi] = x; pos[pi + 1] = y; pos[pi + 2] = z;
            norm[pi] = 0; norm[pi + 1] = 1; norm[pi + 2] = 0;
            uv[ui] = tw; uv[ui + 1] = (tl * length) / 10.0;
            // Neutral white linear vertex color so asphalt map renders true
            baseColors[pi] = 1; baseColors[pi + 1] = 1; baseColors[pi + 2] = 1;
            colors[pi] = 1; colors[pi + 1] = 1; colors[pi + 2] = 1;
          }
        }

        // Outward (+Y) CCW winding
        const indices = new Uint32Array(segL * segW * 6);
        let p = 0;
        for (let il = 0; il < segL; il++) {
          for (let iw = 0; iw < segW; iw++) {
            const a = il * cols + iw, b = a + 1, c = a + cols, d = c + 1;
            if (isZ) {
              indices[p++] = a; indices[p++] = c; indices[p++] = b;
              indices[p++] = b; indices[p++] = c; indices[p++] = d;
            } else {
              indices[p++] = a; indices[p++] = b; indices[p++] = c;
              indices[p++] = b; indices[p++] = d; indices[p++] = c;
            }
          }
        }

        const geom = new THREE.BufferGeometry();
        geom._setAttr('position', new THREE.BufferAttribute(pos, 3));
        geom._setAttr('normal', new THREE.BufferAttribute(norm, 3));
        geom._setAttr('uv', new THREE.BufferAttribute(uv, 2));
        geom._setAttr('color', new THREE.BufferAttribute(colors, 3));
        geom.setIndex(new THREE.BufferAttribute(indices, 1));
        this._ownedGeoms.push(geom);

        const mesh = new THREE.Mesh(geom, roadMat);
        mesh.name = id;
        mesh.receiveShadow = true;
        this.propsGroup.add(mesh);
        this.targetables.push(mesh);

        this.roads.push({ id, x0, x1, z0, z1, yOff, isZ, rows, cols, geom, mesh, baseColors, colors, fractured, dirty: false });
      }
    }

    _buildUrbanDressing() {
      const box = new THREE.BoxGeometry(1, 1, 1);
      this._ownedGeoms.push(box);
      const o = this._tmpObj;
      const concItems = [], asphItems = [], markItems = [];
      const addRect = (arr, x0, x1, z0, z1, h, y) => arr.push([(x0 + x1) * 0.5, y, (z0 + z1) * 0.5, x1 - x0, h, z1 - z0]);
      const zSegs = [[-100, -7], [-216, -112], [-340, -228]];
      const xSegs = [[-100, -7], [-216, -112], [-340, -228]];
      [-8.6, -98.4, -113.6, -214.4, -229.6].forEach((x) => {
        zSegs.forEach((s) => addRect(concItems, x - 1.6, x + 1.6, s[0], s[1], 0.16, 0.08));
      });
      [-8.6, -98.4, -113.6, -214.4, -229.6].forEach((z) => {
        xSegs.forEach((s) => addRect(concItems, s[0], s[1], z - 1.6, z + 1.6, 0.16, 0.08));
      });
      // Concrete civic plazas
      [[-91, -12, -91, -12], [-91, -12, -210, -120], [-291, -241, -48, -18]].forEach((p) => addRect(concItems, p[0], p[1], p[2], p[3], 0.06, 0.03));
      // Asphalt parking lots
      [[-184, -124, -79, -68], [-182, -144, -44, -34], [-185, -142, -206, -135], [-294, -248, -184, -145], [-82, -36, -282, -253], [-194, -142, -282, -253]].forEach((p) => addRect(asphItems, p[0], p[1], p[2], p[3], 0.06, 0.03));
      // Parking stall dividers
      for (let x = -180; x <= -130; x += 4) markItems.push([x, 0.065, -74, 0.18, 0.02, 4.8]);
      for (let x = -180; x <= -148; x += 4) markItems.push([x, 0.065, -164, 0.18, 0.02, 4.8]);
      // Crosswalk bars at the 4 main urban intersections
      [[-106, -106], [-222, -106], [-106, -222], [-222, -222]].forEach((ic) => {
        [-3.6, -1.2, 1.2, 3.6].forEach((off) => {
          markItems.push([ic[0] + off, 0.056, ic[1] - 6.6, 0.9, 0.02, 2.2]);
          markItems.push([ic[0] + off, 0.056, ic[1] + 6.6, 0.9, 0.02, 2.2]);
          markItems.push([ic[0] - 6.6, 0.056, ic[1] + off, 2.2, 0.02, 0.9]);
          markItems.push([ic[0] + 6.6, 0.056, ic[1] + off, 2.2, 0.02, 0.9]);
        });
      });
      const mkInst = (items, mat, name) => {
        this._ownedMats.push(mat);
        const im = new THREE.InstancedMesh(box, mat, items.length);
        im.name = name;
        im.receiveShadow = true;
        im.castShadow = false;
        for (let i = 0; i < items.length; i++) {
          const it = items[i];
          o.position.set(it[0], it[1], it[2]);
          o.rotation.set(0, 0, 0);
          o.scale.set(it[3], it[4], it[5]);
          o.updateMatrix();
          im.setMatrixAt(i, o.matrix);
        }
        im.instanceMatrix.needsUpdate = true;
        this.propsGroup.add(im);
      };
      mkInst(concItems, new THREE.MeshStandardMaterial({ map: this.textures.concrete || null, color: 0xc8c3b8, roughness: 0.92, metalness: 0.02, polygonOffset: true, polygonOffsetFactor: -1 }), 'urban_sidewalks');
      mkInst(asphItems, new THREE.MeshStandardMaterial({ map: this.textures.asphalt || null, color: 0x42464b, roughness: 0.94, metalness: 0.02, polygonOffset: true, polygonOffsetFactor: -1 }), 'urban_parking_lots');
      mkInst(markItems, new THREE.MeshStandardMaterial({ color: 0xdedad0, roughness: 0.9, metalness: 0.0 }), 'urban_markings');
    }

    deformRoads(cx, cz, radius, depth) {
      const r = Math.max(0.5, radius || 1.0);
      const d = Math.max(0.0, depth || 0.0);
      const reach = r * 1.9;
      const gR = srgbToLin(0.46), gG = srgbToLin(0.40), gB = srgbToLin(0.32); // crushed gravel/rebar
      const sR = srgbToLin(0.14), sG = srgbToLin(0.12), sB = srgbToLin(0.10); // scorch rim
      let newlyFractured = 0;

      for (let i = 0; i < this.roads.length; i++) {
        const rd = this.roads[i];
        if (cx + reach < rd.x0 || cx - reach > rd.x1 || cz + reach < rd.z0 || cz - reach > rd.z1) continue;
        const posAttr = rd.geom.getAttribute('position');
        const normAttr = rd.geom.getAttribute('normal');
        const colAttr = rd.geom.getAttribute('color');
        const pa = posAttr.array, na = normAttr.array, ca = colAttr.array;
        let touched = false;

        for (let vi = 0; vi < posAttr.count; vi++) {
          const pi = vi * 3;
          const x = pa[pi], z = pa[pi + 2];
          const dx = x - cx, dz = z - cz;
          const dist2 = dx * dx + dz * dz;
          if (dist2 > reach * reach) continue;

          const dist = Math.sqrt(dist2);
          const th = this.getTerrainHeight(x, z);
          const coreCut = d > 0.35 && dist < r * 0.62;
          const targetY = coreCut ? th - 0.14 : th + rd.yOff;
          pa[pi + 1] = targetY;

          const n = this.getTerrainNormal(x, z);
          na[pi] = n.x; na[pi + 1] = n.y; na[pi + 2] = n.z;

          if (dist < r * 1.4) {
            if (!rd.fractured[vi] && dist < r * 1.05 && d > 0.15) {
              rd.fractured[vi] = 1;
              newlyFractured += 1;
              this.roadFractureCount += 1;
            }
            const t = 1.0 - smoothstep(0, r * 1.4, dist);
            const gMix = dist < r * 0.9 ? 0.68 * t : 0.0;
            const tr = gMix > 0 ? gR * gMix + sR * (1 - gMix) : sR;
            const tg = gMix > 0 ? gG * gMix + sG * (1 - gMix) : sG;
            const tb = gMix > 0 ? gB * gMix + sB * (1 - gMix) : sB;
            const w = Math.min(0.85, t * (d > 0.25 ? 0.9 : 0.55));
            ca[pi] = ca[pi] * (1 - w) + tr * w;
            ca[pi + 1] = ca[pi + 1] * (1 - w) + tg * w;
            ca[pi + 2] = ca[pi + 2] * (1 - w) + tb * w;
          }
          touched = true;
        }
        if (touched) {
          posAttr.needsUpdate = true;
          normAttr.needsUpdate = true;
          colAttr.needsUpdate = true;
          rd.geom.computeBoundingSphere();
          rd.dirty = true;
        }
      }
      return newlyFractured;
    }

    _buildForest() {
      const rng = mulberry32(450450);
      const PINE_COUNT = 280, DECID_COUNT = 170, TOTAL = PINE_COUNT + DECID_COUNT;
      const minDist2 = 6.5 * 6.5;
      let attempts = 0;

      while (this.trees.length < TOTAL && attempts < 25000) {
        attempts += 1;
        const x = 34 + rng() * 306;
        const z = -340 + rng() * 306;
        // Exclusions: road_forest_spur, clearing (r=28 around 180,-180), watchtower, cabin
        if (z > -191 && z < -169) continue;
        if ((x - 180) * (x - 180) + (z + 180) * (z + 180) < 28 * 28) continue;
        if (x > 147 && x < 165 && z > -165 && z < -147) continue;
        if (x > 193 && x < 215 && z > -166 && z < -146) continue;

        let ok = true;
        for (let i = 0; i < this.trees.length; i++) {
          const t = this.trees[i];
          const dx = x - t.x, dz = z - t.z;
          if (dx * dx + dz * dz < minDist2) { ok = false; break; }
        }
        if (!ok) continue;

        const kind = this.trees.length < PINE_COUNT ? 'pine' : 'decid';
        this.trees.push({
          id: this.trees.length,
          kind: kind,
          x: x, y: this.getTerrainHeight(x, z), z: z,
          scale: 0.78 + rng() * 0.52,
          yaw: rng() * Math.PI * 2,
          tiltX: 0, tiltZ: 0, bendAngle: 0, bendDirX: 1, bendDirZ: 0,
          snapped: false, stripped: false, scorched: false, burning: false,
          burnTimer: 0, hp: 1.0,
        });
      }

      const pTrunkGeo = new THREE.CylinderGeometry(0.18, 0.34, 5.2, 6); pTrunkGeo.translate(0, 2.6, 0);
      const pCanGeo = new THREE.ConeGeometry(2.3, 8.2, 7); pCanGeo.translate(0, 6.8, 0);
      const dTrunkGeo = new THREE.CylinderGeometry(0.22, 0.38, 4.4, 6); dTrunkGeo.translate(0, 2.2, 0);
      const dCanGeo = new THREE.IcosahedronGeometry(2.8, 1); dCanGeo.scale(1, 0.9, 1); dCanGeo.translate(0, 6.2, 0);
      this._ownedGeoms.push(pTrunkGeo, pCanGeo, dTrunkGeo, dCanGeo);

      const pTrunkMat = new THREE.MeshStandardMaterial({ map: this.textures.pineBark || null, color: 0xffffff, roughness: 0.94 });
      const pCanMat = new THREE.MeshStandardMaterial({ map: this.textures.pineFoliage || null, color: 0xffffff, roughness: 0.88 });
      const dTrunkMat = new THREE.MeshStandardMaterial({ map: this.textures.decidBark || null, color: 0xffffff, roughness: 0.92 });
      const dCanMat = new THREE.MeshStandardMaterial({ map: this.textures.decidFoliage || null, color: 0xffffff, roughness: 0.85 });
      this._ownedMats.push(pTrunkMat, pCanMat, dTrunkMat, dCanMat);

      this.pineCount = this.trees.filter((t) => t.kind === 'pine').length;
      this.decidCount = this.trees.length - this.pineCount;

      this.pineTrunks = new THREE.InstancedMesh(pTrunkGeo, pTrunkMat, Math.max(1, this.pineCount));
      this.pineCanopies = new THREE.InstancedMesh(pCanGeo, pCanMat, Math.max(1, this.pineCount));
      this.decidTrunks = new THREE.InstancedMesh(dTrunkGeo, dTrunkMat, Math.max(1, this.decidCount));
      this.decidCanopies = new THREE.InstancedMesh(dCanGeo, dCanMat, Math.max(1, this.decidCount));

      [this.pineTrunks, this.pineCanopies, this.decidTrunks, this.decidCanopies].forEach((m) => {
        m.castShadow = true; m.receiveShadow = true;
        m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        // Initialize instanceColor attribute
        for (let i = 0; i < m.count; i++) m.setColorAt(i, this._tmpCol.setHex(0xffffff));
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
        this.propsGroup.add(m);
      });

      this.updateTreeInstances();
    }

    updateTreeInstances() {
      const o = this._tmpObj, col = this._tmpCol, q = this._tmpQ, q2 = this._tmpQ2, ax = this._tmpAxis;
      let pi = 0, di = 0;

      for (let i = 0; i < this.trees.length; i++) {
        const t = this.trees[i];
        const isPine = t.kind === 'pine';
        const trMesh = isPine ? this.pineTrunks : this.decidTrunks;
        const cnMesh = isPine ? this.pineCanopies : this.decidCanopies;
        const idx = isPine ? pi++ : di++;

        t.y = this.getTerrainHeight(t.x, t.z);
        o.position.set(t.x, t.y, t.z);

        q.setFromAxisAngle(this._upVec, t.yaw);
        if (t.snapped || t.bendAngle > 0.001) {
          const ang = t.snapped ? 1.48 : Math.min(1.15, t.bendAngle);
          // Lean axis perpendicular to radial direction (bendDirX, 0, bendDirZ)
          ax.set(-t.bendDirZ, 0, t.bendDirX);
          if (ax.lengthSq() < 0.0001) ax.set(0, 0, 1); else ax.normalize();
          q2.setFromAxisAngle(ax, ang);
          o.quaternion.multiplyQuaternions(q2, q);
          if (t.snapped) o.position.y += 0.35;
        } else {
          o.quaternion.copy(q);
          if (t.tiltX || t.tiltZ) {
            o.rotation.x += t.tiltX;
            o.rotation.z += t.tiltZ;
          }
        }

        const sc = t.scale;
        o.scale.set(sc, sc, sc);
        o.updateMatrix();
        trMesh.setMatrixAt(idx, o.matrix);

        if (t.stripped) {
          o.scale.set(0.001, 0.001, 0.001);
          o.updateMatrix();
        }
        cnMesh.setMatrixAt(idx, o.matrix);

        if (t.burning) col.setHex(0xff5a1a);
        else if (t.snapped || t.hp <= 0.1) col.setHex(0x2d241c);
        else if (t.scorched) col.setHex(0x6e5436);
        else col.setHex(0xffffff);
        trMesh.setColorAt(idx, col);

        if (t.burning) col.setHex(0xff7420);
        else if (t.scorched) col.setHex(0x7a5c32);
        else col.setHex(0xffffff);
        cnMesh.setColorAt(idx, col);
      }

      [this.pineTrunks, this.pineCanopies, this.decidTrunks, this.decidCanopies].forEach((m) => {
        m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
      });
    }

    getForestData() {
      const trees = this.trees;
      return {
        trees: trees,
        getStats: function () {
          let intact = 0, scorched = 0, stripped = 0, bent = 0, snapped = 0, burning = 0;
          for (let i = 0; i < trees.length; i++) {
            const t = trees[i];
            if (t.snapped) snapped += 1;
            if (t.burning) burning += 1;
            if (t.stripped) stripped += 1;
            if (t.scorched) scorched += 1;
            if (!t.snapped && t.bendAngle > 0.08) bent += 1;
            if (!t.snapped && !t.stripped && !t.scorched && !t.burning && t.bendAngle <= 0.08) intact += 1;
          }
          return { total: trees.length, intact, scorched, stripped, bent, snapped, burning };
        },
      };
    }

    _buildStreetProps() {
      const roadRects = ROAD_DEFS.map((d) => [d[1], d[2], d[3], d[4]]);
      const props = this.streetProps;
      const addProp = (kind, x, z, yaw) => {
        if (inRects(x, z, URBAN_BLDGS, 1.2) || inRects(x, z, roadRects, 0.8)) return false;
        for (let j = 0; j < props.length; j++) {
          if (Math.hypot(props[j].x - x, props[j].z - z) < 3.0) return false;
        }
        props.push({ id: props.length, kind, x, y: this.getTerrainHeight(x, z), z, yaw, tiltX: 0, tiltZ: 0, snapped: false, lit: true });
        return true;
      };

      // 16 traffic signals: 4 at each urban intersection
      const ints = [[-106, -106], [-222, -106], [-106, -222], [-222, -222]];
      for (let i = 0; i < ints.length; i++) {
        const ix = ints[i][0], iz = ints[i][1];
        [[-8.5, -8.5, 0.78], [8.5, -8.5, 2.35], [-8.5, 8.5, -0.78], [8.5, 8.5, -2.35]].forEach((c) => {
          addProp('signal', ix + c[0], iz + c[1], c[2]);
        });
      }

      // 24 power poles radiating from substation (-276,-60)
      const poleCandidates = [];
      for (let x = -258; x <= -20; x += 28) poleCandidates.push([x, -76, 0]);
      for (let z = -88; z >= -320; z -= 24) poleCandidates.push([-298, z, Math.PI * 0.5]);
      for (let x = -298; x <= -34; x += 24) poleCandidates.push([x, -304, 0]);
      for (let i = 0; i < poleCandidates.length && props.filter((p) => p.kind === 'pole').length < 24; i++) {
        addProp('pole', poleCandidates[i][0], poleCandidates[i][1], poleCandidates[i][2]);
      }

      // 60 streetlights along urban roads (pad clear of buildings & roads)
      const lampPts = [];
      for (let z = -330; z <= -20; z += 22) {
        lampPts.push([-97, z, Math.PI], [-115, z, 0], [-213, z, Math.PI], [-231, z, 0], [-10, z, Math.PI]);
      }
      for (let x = -330; x <= -20; x += 24) {
        lampPts.push([x, -97, Math.PI * 0.5], [x, -115, -Math.PI * 0.5], [x, -213, Math.PI * 0.5], [x, -231, -Math.PI * 0.5], [x, -10, Math.PI * 0.5]);
      }
      for (let i = 0; i < lampPts.length && props.filter((p) => p.kind === 'lamp').length < 60; i++) {
        const lx = lampPts[i][0], lz = lampPts[i][1];
        let dup = false;
        for (let j = 0; j < props.length; j++) {
          if (Math.hypot(props[j].x - lx, props[j].z - lz) < 4.5) { dup = true; break; }
        }
        if (!dup) addProp('lamp', lx, lz, lampPts[i][2]);
      }

      this._lamps = props.filter((p) => p.kind === 'lamp');
      this._signals = props.filter((p) => p.kind === 'signal');
      this._poles = props.filter((p) => p.kind === 'pole');

      const lPoleGeo = new THREE.CylinderGeometry(0.09, 0.14, 6.8, 6); lPoleGeo.translate(0, 3.4, 0);
      const lHeadGeo = new THREE.BoxGeometry(1.4, 0.18, 0.3); lHeadGeo.translate(0.7, 6.75, 0);
      const sPoleGeo = new THREE.CylinderGeometry(0.11, 0.15, 5.8, 6); sPoleGeo.translate(0, 2.9, 0);
      const sHeadGeo = new THREE.BoxGeometry(0.45, 1.1, 0.4); sHeadGeo.translate(0, 5.4, 0);
      const pPoleGeo = new THREE.CylinderGeometry(0.16, 0.22, 9.6, 6); pPoleGeo.translate(0, 4.8, 0);
      const pArmGeo = new THREE.BoxGeometry(3.2, 0.22, 0.22); pArmGeo.translate(0, 8.9, 0);
      this._ownedGeoms.push(lPoleGeo, lHeadGeo, sPoleGeo, sHeadGeo, pPoleGeo, pArmGeo);

      const metalMat = new THREE.MeshStandardMaterial({ color: 0x3b4046, roughness: 0.55, metalness: 0.7 });
      const woodMat = new THREE.MeshStandardMaterial({ map: this.textures.timber || null, color: 0x6f5438, roughness: 0.92 });
      this._lampHeadMat = new THREE.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xffd078, emissiveIntensity: 1.5, roughness: 0.25 });
      this._signalHeadMat = new THREE.MeshStandardMaterial({ color: 0x22262a, emissive: 0x2ee06b, emissiveIntensity: 1.2, roughness: 0.3 });
      this._ownedMats.push(metalMat, woodMat, this._lampHeadMat, this._signalHeadMat);

      this.lampPoles = new THREE.InstancedMesh(lPoleGeo, metalMat, Math.max(1, this._lamps.length));
      this.lampHeads = new THREE.InstancedMesh(lHeadGeo, this._lampHeadMat, Math.max(1, this._lamps.length));
      this.signalPoles = new THREE.InstancedMesh(sPoleGeo, metalMat, Math.max(1, this._signals.length));
      this.signalHeads = new THREE.InstancedMesh(sHeadGeo, this._signalHeadMat, Math.max(1, this._signals.length));
      this.powerPoles = new THREE.InstancedMesh(pPoleGeo, woodMat, Math.max(1, this._poles.length));
      this.powerCrossarms = new THREE.InstancedMesh(pArmGeo, woodMat, Math.max(1, this._poles.length));

      [this.lampPoles, this.lampHeads, this.signalPoles, this.signalHeads, this.powerPoles, this.powerCrossarms].forEach((m) => {
        m.castShadow = true; m.receiveShadow = true;
        m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        this.propsGroup.add(m);
      });
      this.updateStreetPropInstances();
    }

    updateStreetPropInstances() {
      const o = this._tmpObj;
      const sync = (list, m1, m2) => {
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          p.y = this.getTerrainHeight(p.x, p.z);
          o.position.set(p.x, p.y, p.z);
          o.rotation.set(p.snapped ? 1.45 : p.tiltX, p.yaw, p.tiltZ);
          o.scale.set(1, 1, 1);
          o.updateMatrix();
          m1.setMatrixAt(i, o.matrix);
          m2.setMatrixAt(i, o.matrix);
        }
        m1.instanceMatrix.needsUpdate = true;
        m2.instanceMatrix.needsUpdate = true;
      };
      sync(this._lamps, this.lampPoles, this.lampHeads);
      sync(this._signals, this.signalPoles, this.signalHeads);
      sync(this._poles, this.powerPoles, this.powerCrossarms);
    }

    getStreetProps() { return this.streetProps; }

    getTerrainHeight(x, z) {
      const half = this.halfSize, cs = this.cellSize, gs = this.gridSize;
      const fx = Math.max(0, Math.min(this.segments - 0.0001, (x + half) / cs));
      const fz = Math.max(0, Math.min(this.segments - 0.0001, (z + half) / cs));
      const ix = Math.floor(fx), iz = Math.floor(fz);
      const tx = fx - ix, tz = fz - iz;
      const a = this.heights[iz * gs + ix], b = this.heights[iz * gs + ix + 1];
      const c = this.heights[(iz + 1) * gs + ix], d = this.heights[(iz + 1) * gs + ix + 1];
      return (a + (b - a) * tx) * (1 - tz) + (c + (d - c) * tx) * tz;
    }

    getTerrainNormal(x, z) {
      const e = this.cellSize * 0.5;
      return new THREE.Vector3(
        this.getTerrainHeight(x - e, z) - this.getTerrainHeight(x + e, z),
        2 * e,
        this.getTerrainHeight(x, z - e) - this.getTerrainHeight(x, z + e)
      ).normalize();
    }

    applyCrater(cx, cz, radius, depth, rimHeight, scorchRadius, opts) {
      const r = Math.max(0.5, radius || 1.0);
      const d = Math.max(0.0, depth || 0.0);
      const rim = Math.max(0.0, rimHeight !== undefined ? rimHeight : d * 0.22);
      const sr = Math.max(r * 1.4, scorchRadius || r * 1.9);
      const glassed = !!(opts && opts.glassed);

      const reach = Math.max(r * 1.85, sr);
      const half = this.halfSize, cs = this.cellSize, gs = this.gridSize;
      const minIx = Math.max(0, Math.floor((cx - reach + half) / cs));
      const maxIx = Math.min(gs - 1, Math.ceil((cx + reach + half) / cs));
      const minIz = Math.max(0, Math.floor((cz - reach + half) / cs));
      const maxIz = Math.min(gs - 1, Math.ceil((cz + reach + half) / cs));

      const posAttr = this.terrainGeom.getAttribute('position'), pa = posAttr.array;
      const colAttr = this.terrainGeom.getAttribute('color'), ca = colAttr.array;

      const sR = srgbToLin(0.14), sG = srgbToLin(0.12), sB = srgbToLin(0.10);
      const subR = srgbToLin(0.36), subG = srgbToLin(0.28), subB = srgbToLin(0.21);
      const glR = srgbToLin(0.24), glG = srgbToLin(0.38), glB = srgbToLin(0.26);

      let minY = this.getTerrainHeight(cx, cz), maxCut = 0;

      for (let iz = minIz; iz <= maxIz; iz++) {
        const z = -half + iz * cs, dz = z - cz;
        for (let ix = minIx; ix <= maxIx; ix++) {
          const x = -half + ix * cs, dx = x - cx;
          const dist = Math.sqrt(dx * dx + dz * dz);
          if (dist > reach) continue;

          const idx = iz * gs + ix, ci = idx * 3;
          let h = this.heights[idx], prevH = h;
          if (dist < r && d > 0) {
            const u = dist / r, carve = d * (1 - u * u);
            h -= carve; if (carve > maxCut) maxCut = carve;
          }
          if (rim > 0 && dist >= r * 0.68 && dist < r * 1.85) {
            const sig = r * 0.24, dl = dist - r * 1.08;
            h += rim * Math.exp(-(dl * dl) / (2 * sig * sig));
          }
          h = Math.max(-18.0, h);
          this.heights[idx] = h; pa[ci + 1] = h;
          if (h < minY) minY = h;
          if (h < this.groundwaterY) this.waterExposed = true;

          if (dist < sr) {
            const st = 1 - smoothstep(0, sr, dist);
            const w = Math.min(0.9, st * (d > 0.25 ? 0.92 : 0.65));
            const inside = dist < r;
            const tr = glassed && inside ? glR : (inside ? sR * 0.65 + subR * 0.35 : sR);
            const tg = glassed && inside ? glG : (inside ? sG * 0.65 + subG * 0.35 : sG);
            const tb = glassed && inside ? glB : (inside ? sB * 0.65 + subB * 0.35 : sB);
            ca[ci] = ca[ci] * (1 - w) + tr * w;
            ca[ci + 1] = ca[ci + 1] * (1 - w) + tg * w;
            ca[ci + 2] = ca[ci + 2] * (1 - w) + tb * w;
          }
          if (h - prevH > 0.05) {
            const rt = Math.min(0.45, (h - prevH) * 0.35);
            ca[ci] = ca[ci] * (1 - rt) + subR * rt;
            ca[ci + 1] = ca[ci + 1] * (1 - rt) + subG * rt;
            ca[ci + 2] = ca[ci + 2] * (1 - rt) + subB * rt;
          }
        }
      }

      posAttr.needsUpdate = true; colAttr.needsUpdate = true;
      this._recomputeNormalsRegion(minIx - 2, maxIx + 2, minIz - 2, maxIz + 2);
      this.terrainGeom.computeBoundingSphere();
      if (this.waterExposed && this.waterMesh) this.waterMesh.visible = true;
      this.craterCount += 1;

      const roadFractured = this.deformRoads(cx, cz, r, d);
      return { actualDepth: maxCut, maxRadius: r, waterExposed: this.waterExposed, roadFractured, glassed, minY };
    }

    raycastTerrain(raycaster) {
      const hits = raycaster.intersectObjects(this.targetables, false);
      return hits && hits.length > 0 ? hits[0].point.clone() : null;
    }

    isBlockedByTerrain(ax, ay, az, bx, by, bz) {
      const dx = bx - ax, dy = by - ay, dz = bz - az;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < 1.5) return 1.0;
      const steps = Math.min(64, Math.max(6, Math.ceil(dist / 3.0)));
      let blocked = 0;
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const th = this.getTerrainHeight(ax + dx * t, az + dz * t);
        const py = ay + dy * t;
        if (th > py + 0.35) blocked += Math.min(4.0, th - py);
      }
      return blocked <= 0 ? 1.0 : Math.max(0.08, Math.min(1.0, Math.exp(-blocked * 0.32)));
    }

    setBlackout(isBlackout) {
      this.blackout = !!isBlackout;
      if (this._lampHeadMat) this._lampHeadMat.emissiveIntensity = this.blackout ? 0.0 : 1.5;
      if (this._signalHeadMat) this._signalHeadMat.emissiveIntensity = this.blackout ? 0.0 : 1.2;
      for (let i = 0; i < this.streetProps.length; i++) this.streetProps[i].lit = !this.blackout;
    }

    update(dt) {
      this.elapsed += dt || 0;
      if (this.waterExposed && this.waterNormalTex) {
        this.waterNormalTex.offset.x = (this.elapsed * 0.03) % 1;
        this.waterNormalTex.offset.y = (this.elapsed * 0.022) % 1;
      }
    }

    reset() {
      this.heights.set(this.baseHeights);
      this.colors.set(this.baseColors);
      const posAttr = this.terrainGeom.getAttribute('position'), pa = posAttr.array;
      for (let i = 0; i < this.heights.length; i++) pa[i * 3 + 1] = this.heights[i];
      posAttr.needsUpdate = true;
      this.terrainGeom.getAttribute('color').needsUpdate = true;
      this._recomputeNormalsRegion(0, this.gridSize - 1, 0, this.gridSize - 1);
      this.terrainGeom.computeBoundingSphere();

      // Restore all roads
      for (let i = 0; i < this.roads.length; i++) {
        const rd = this.roads[i];
        const rPos = rd.geom.getAttribute('position'), rNorm = rd.geom.getAttribute('normal'), rCol = rd.geom.getAttribute('color');
        const rp = rPos.array, rn = rNorm.array;
        for (let vi = 0; vi < rPos.count; vi++) {
          const pi = vi * 3;
          rp[pi + 1] = this.getTerrainHeight(rp[pi], rp[pi + 2]) + rd.yOff;
          rn[pi] = 0; rn[pi + 1] = 1; rn[pi + 2] = 0;
        }
        rd.colors.set(rd.baseColors);
        rd.fractured.fill(0);
        rd.dirty = false;
        rPos.needsUpdate = true; rNorm.needsUpdate = true; rCol.needsUpdate = true;
        rd.geom.computeBoundingSphere();
      }
      this.roadFractureCount = 0;

      // Restore trees
      for (let i = 0; i < this.trees.length; i++) {
        const t = this.trees[i];
        t.tiltX = 0; t.tiltZ = 0; t.bendAngle = 0;
        t.snapped = false; t.stripped = false; t.scorched = false;
        t.burning = false; t.burnTimer = 0; t.hp = 1.0;
      }
      this.updateTreeInstances();

      // Restore street props
      for (let i = 0; i < this.streetProps.length; i++) {
        const p = this.streetProps[i];
        p.tiltX = 0; p.tiltZ = 0; p.snapped = false; p.lit = true;
      }
      this.updateStreetPropInstances();

      this.waterExposed = false; this.craterCount = 0;
      if (this.waterMesh) this.waterMesh.visible = false;
      this.setBlackout(false);
    }

    dispose() {
      if (this.terrainMesh && this.scene) this.scene.remove(this.terrainMesh);
      if (this.waterMesh && this.scene) this.scene.remove(this.waterMesh);
      if (this.propsGroup && this.scene) this.scene.remove(this.propsGroup);
      for (let i = 0; i < this._ownedGeoms.length; i++) this._ownedGeoms[i].dispose();
      for (let i = 0; i < this._ownedMats.length; i++) this._ownedMats[i].dispose();
      for (let i = 0; i < this._ownedTex.length; i++) this._ownedTex[i].dispose();
      this._ownedGeoms = []; this._ownedMats = []; this._ownedTex = [];
      this.roads = []; this.trees = []; this.streetProps = []; this.targetables = [];
    }

    getZonePreset(zoneId) {
      const p = ZONE_PRESETS[zoneId] || ZONE_PRESETS.urban;
      return { name: p.name, center: p.center.slice(), camOffset: p.camOffset.slice(), aerialOffset: p.aerialOffset.slice() };
    }

    getMesh() { return this.terrainMesh; }
    getTargetables() { return this.targetables.slice(); }
  }

  BZ.World = World;
})();
