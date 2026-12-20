/* Blast Zone v4 — Custom GLSL VFX Manager
 * Pooled single-draw-call smoke billboards, GPU ballistic sparks, volumetric fireballs,
 * shockwave domes & Mach-stem rings, Wilson condensation domes, full toroidal nuclear
 * mushroom clouds with authentic double-flash, glinting glass shards, decals, and tracers.
 */
import * as THREE from 'three';
import {
  createFireballMaterial,
  createShockwaveDomeMaterial,
  createShockwaveRingMaterial,
  createWilsonDomeMaterial,
  createMushroomCapMaterial,
  createMushroomStemMaterial,
  createSparksMaterial,
  createSmokeBatchMaterial,
  createThermalPulseMaterial,
  createCraterGlowMaterial,
  createAerosolCloudMaterial,
  createScorchDecalMaterial,
  createContourRingMaterial
} from './shaders.js';

const DEFAULT_SUN_DIR = new THREE.Vector3(-0.82, 0.22, -0.53).normalize();

const SMOKE_HARD_CAP = 700;
const SPARK_HARD_CAP = 650;
const SHARD_HARD_CAP = 120;

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const safeNum = (v, fallback = 0) => (Number.isFinite(v) ? v : fallback);
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (lo, hi) => lo + Math.random() * (hi - lo);
const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / Math.max(1e-6, e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

export class VFXManager {
  constructor(scene, world, textureLib, qualityConfig, postPipeline) {
    this.scene = scene;
    this.world = world || null;
    this.textureLib = textureLib || null;
    this.postPipeline = postPipeline || null;
    this.camera = null;

    this.time = 0;
    this._sunDir = DEFAULT_SUN_DIR.clone();

    // Quality caps
    this.maxParticles = 400;
    this.maxSparks = 300;
    this.maxDecals = 36;
    this.maxFlashLights = 2;

    // Root container for clean reset/dispose
    this.root = new THREE.Group();
    this.root.name = 'bz_vfx_root';
    this.scene.add(this.root);

    // Shared geometries (never disposed per-effect)
    this._geoSphereHi = new THREE.SphereGeometry(1, 36, 24);
    this._geoSphereMid = new THREE.SphereGeometry(1, 24, 16);
    this._geoHemi = new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.52);
    this._geoPlane = new THREE.PlaneGeometry(2, 2);
    this._geoPlaneFlat = new THREE.PlaneGeometry(2, 2);
    this._geoPlaneFlat.rotateX(-Math.PI / 2);
    this._geoTorusCap = new THREE.TorusGeometry(1.0, 0.56, 32, 64);
    this._geoTorusCap.rotateX(Math.PI / 2);
    this._geoTorusCollar = new THREE.TorusGeometry(1.0, 0.14, 16, 48);
    this._geoTorusCollar.rotateX(Math.PI / 2);
    this._geoStem = new THREE.CylinderGeometry(0.38, 0.68, 1.0, 32, 18, true);
    this._geoStem.translate(0, 0.5, 0);
    this._geoSkirt = new THREE.CylinderGeometry(0.62, 1.65, 0.36, 32, 4, true);
    this._geoSkirt.translate(0, 0.18, 0);
    this._geoCapPlug = new THREE.SphereGeometry(0.76, 28, 18);
    this._geoShard = new THREE.TetrahedronGeometry(0.18, 0);

    // Active dynamic lists
    this._fireballs = [];
    this._shockwaves = [];
    this._wilsons = [];
    this._aerosols = [];
    this._nukes = [];
    this._craterGlows = [];
    this._decals = [];
    this._tracers = [];
    this._flashLights = [];

    // Initialize pooled GPU systems
    this._initSmokePool();
    this._initSparksPool();
    this._initShardsPool();
    this._initFlashLights();
    this._initContourRings();

    this.setQuality(qualityConfig);
  }

  /* ------------------------------------------------------------------------ */
  /* Initialization Helpers                                                   */
  /* ------------------------------------------------------------------------ */

  _initSmokePool() {
    this._smokeCap = SMOKE_HARD_CAP;
    this._smokeCursor = 0;

    // CPU simulation slots
    this._smokeData = new Array(this._smokeCap);
    for (let i = 0; i < this._smokeCap; i++) {
      this._smokeData[i] = {
        active: false,
        x: 0, y: -9999, z: 0,
        vx: 0, vy: 0, vz: 0,
        drag: 1.4,
        buoyancy: 0,
        age: 0, life: 1,
        scale0: 1, scale1: 4,
        rot: 0, rotVel: 0,
        opacity: 0,
        heat0: 0, heatDecay: 1.5,
        seed: Math.random() * 100,
        r: 0.5, g: 0.48, b: 0.45
      };
    }

    const geo = new THREE.InstancedBufferGeometry();
    geo.index = this._geoPlane.index;
    geo.attributes.position = this._geoPlane.attributes.position;
    geo.attributes.uv = this._geoPlane.attributes.uv;
    geo.instanceCount = this._smokeCap;

    this._smOffsets = new Float32Array(this._smokeCap * 3);
    this._smScales = new Float32Array(this._smokeCap);
    this._smRots = new Float32Array(this._smokeCap);
    this._smProg = new Float32Array(this._smokeCap);
    this._smOpacity = new Float32Array(this._smokeCap);
    this._smHeat = new Float32Array(this._smokeCap);
    this._smSeed = new Float32Array(this._smokeCap);
    this._smColor = new Float32Array(this._smokeCap * 3);

    this._smOffsetAttr = new THREE.InstancedBufferAttribute(this._smOffsets, 3);
    this._smScaleAttr = new THREE.InstancedBufferAttribute(this._smScales, 1);
    this._smRotAttr = new THREE.InstancedBufferAttribute(this._smRots, 1);
    this._smProgAttr = new THREE.InstancedBufferAttribute(this._smProg, 1);
    this._smOpacityAttr = new THREE.InstancedBufferAttribute(this._smOpacity, 1);
    this._smHeatAttr = new THREE.InstancedBufferAttribute(this._smHeat, 1);
    this._smSeedAttr = new THREE.InstancedBufferAttribute(this._smSeed, 1);
    this._smColorAttr = new THREE.InstancedBufferAttribute(this._smColor, 3);

    this._smOffsetAttr.setUsage(THREE.DynamicDrawUsage);
    this._smScaleAttr.setUsage(THREE.DynamicDrawUsage);
    this._smRotAttr.setUsage(THREE.DynamicDrawUsage);
    this._smProgAttr.setUsage(THREE.DynamicDrawUsage);
    this._smOpacityAttr.setUsage(THREE.DynamicDrawUsage);
    this._smHeatAttr.setUsage(THREE.DynamicDrawUsage);
    this._smColorAttr.setUsage(THREE.DynamicDrawUsage);

    for (let i = 0; i < this._smokeCap; i++) {
      this._smSeed[i] = this._smokeData[i].seed;
      this._smOffsets[i * 3 + 1] = -9999;
    }

    geo.setAttribute('aOffset', this._smOffsetAttr);
    geo.setAttribute('aScale', this._smScaleAttr);
    geo.setAttribute('aRot', this._smRotAttr);
    geo.setAttribute('aProgress', this._smProgAttr);
    geo.setAttribute('aOpacity', this._smOpacityAttr);
    geo.setAttribute('aHeat', this._smHeatAttr);
    geo.setAttribute('aSeed', this._smSeedAttr);
    geo.setAttribute('aColor', this._smColorAttr);

    this._smokeGeo = geo;
    this._smokeMat = createSmokeBatchMaterial();
    this._smokeMat.uniforms.uSunDir.value.copy(this._sunDir);
    this._smokeMesh = new THREE.Mesh(geo, this._smokeMat);
    this._smokeMesh.name = 'bz_vfx_smoke_batch';
    this._smokeMesh.frustumCulled = false;
    this._smokeMesh.renderOrder = 14;
    this.root.add(this._smokeMesh);
  }

  _initSparksPool() {
    this._sparkCap = SPARK_HARD_CAP;
    this._sparkCursor = 0;
    this._sparkExpiry = new Float32Array(this._sparkCap); // world time when slot expires

    const positions = new Float32Array(this._sparkCap * 3);
    const velocities = new Float32Array(this._sparkCap * 3);
    const births = new Float32Array(this._sparkCap);
    const lives = new Float32Array(this._sparkCap);
    const sizes = new Float32Array(this._sparkCap);
    const colors = new Float32Array(this._sparkCap * 3);

    for (let i = 0; i < this._sparkCap; i++) {
      births[i] = -999;
      lives[i] = 0.01;
      positions[i * 3 + 1] = -9999;
      this._sparkExpiry[i] = -1;
    }

    const geo = new THREE.BufferGeometry();
    this._spPosAttr = new THREE.BufferAttribute(positions, 3);
    this._spVelAttr = new THREE.BufferAttribute(velocities, 3);
    this._spBirthAttr = new THREE.BufferAttribute(births, 1);
    this._spLifeAttr = new THREE.BufferAttribute(lives, 1);
    this._spSizeAttr = new THREE.BufferAttribute(sizes, 1);
    this._spColAttr = new THREE.BufferAttribute(colors, 3);

    this._spPosAttr.setUsage(THREE.DynamicDrawUsage);
    this._spVelAttr.setUsage(THREE.DynamicDrawUsage);
    this._spBirthAttr.setUsage(THREE.DynamicDrawUsage);
    this._spLifeAttr.setUsage(THREE.DynamicDrawUsage);
    this._spSizeAttr.setUsage(THREE.DynamicDrawUsage);
    this._spColAttr.setUsage(THREE.DynamicDrawUsage);

    geo.setAttribute('position', this._spPosAttr);
    geo.setAttribute('aVelocity', this._spVelAttr);
    geo.setAttribute('aBirth', this._spBirthAttr);
    geo.setAttribute('aLife', this._spLifeAttr);
    geo.setAttribute('aSize', this._spSizeAttr);
    geo.setAttribute('aColor', this._spColAttr);

    this._sparksGeo = geo;
    this._sparksMat = createSparksMaterial();
    this._sparksMat.uniforms.uPixelRatio.value = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
    this._sparksPoints = new THREE.Points(geo, this._sparksMat);
    this._sparksPoints.name = 'bz_vfx_sparks';
    this._sparksPoints.frustumCulled = false;
    this._sparksPoints.renderOrder = 18;
    this.root.add(this._sparksPoints);
  }

  _initShardsPool() {
    this._shardCap = SHARD_HARD_CAP;
    this._shardCursor = 0;
    this._shards = new Array(this._shardCap);
    this._shardDummy = new THREE.Object3D();

    for (let i = 0; i < this._shardCap; i++) {
      this._shards[i] = {
        active: false,
        x: 0, y: -9999, z: 0,
        vx: 0, vy: 0, vz: 0,
        rx: 0, ry: 0, rz: 0,
        vrx: 0, vry: 0, vrz: 0,
        scale: 1,
        age: 0, life: 1
      };
    }

    this._shardMat = new THREE.MeshStandardMaterial({
      color: 0xe6f6ff,
      metalness: 0.92,
      roughness: 0.08,
      emissive: 0x1a3040,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.9
    });
    this._shardMesh = new THREE.InstancedMesh(this._geoShard, this._shardMat, this._shardCap);
    this._shardMesh.name = 'bz_vfx_glass_shards';
    this._shardMesh.frustumCulled = false;
    this._shardMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this._shardDummy.scale.set(0, 0, 0);
    this._shardDummy.updateMatrix();
    for (let i = 0; i < this._shardCap; i++) {
      this._shardMesh.setMatrixAt(i, this._shardDummy.matrix);
    }
    this._shardMesh.instanceMatrix.needsUpdate = true;
    this.root.add(this._shardMesh);
  }

  _initFlashLights() {
    // Allocate max 2 reusable flash PointLights so shaders never recompile mid-explosion
    for (let i = 0; i < 2; i++) {
      const light = new THREE.PointLight(0xffe0aa, 0, 420, 1.5);
      light.castShadow = false;
      light.position.set(0, -100, 0);
      this.root.add(light);
      this._flashLights.push({
        light,
        active: false,
        age: 0,
        duration: 0.5,
        peakIntensity: 0,
        baseColor: new THREE.Color(0xffdfa8),
        isDouble: false,
        t1: 0.05,
        tMin: 0.14,
        t2: 0.42
      });
    }
  }

  _initContourRings() {
    this._contourGroup = new THREE.Group();
    this._contourGroup.name = 'bz_vfx_contours';
    this._contourGroup.visible = false;
    this.root.add(this._contourGroup);

    const defs = [
      { key: 'glass', color: 0x4cc9ff, opacity: 0.72 },
      { key: 'brick', color: 0xffb338, opacity: 0.8 },
      { key: 'concrete', color: 0xff4538, opacity: 0.88 }
    ];
    this._contours = {};
    for (let i = 0; i < defs.length; i++) {
      const d = defs[i];
      const mat = createContourRingMaterial(d.color, d.opacity);
      const mesh = new THREE.Mesh(this._geoPlaneFlat, mat);
      mesh.renderOrder = 4;
      mesh.visible = false;
      this._contourGroup.add(mesh);
      this._contours[d.key] = { mesh, mat };
    }
  }

  /* ------------------------------------------------------------------------ */
  /* Public API                                                               */
  /* ------------------------------------------------------------------------ */

  setQuality(cfg) {
    if (!cfg) return;
    if (Number.isFinite(cfg.maxParticles)) {
      this.maxParticles = clamp(Math.round(cfg.maxParticles), 40, this._smokeCap);
    }
    if (Number.isFinite(cfg.maxSparks)) {
      this.maxSparks = clamp(Math.round(cfg.maxSparks), 30, this._sparkCap);
    }
    if (Number.isFinite(cfg.maxDecals)) {
      this.maxDecals = clamp(Math.round(cfg.maxDecals), 4, 96);
      this._trimDecals();
    }
    if (Number.isFinite(cfg.maxFlashLights)) {
      this.maxFlashLights = clamp(Math.round(cfg.maxFlashLights), 0, this._flashLights.length);
      for (let i = this.maxFlashLights; i < this._flashLights.length; i++) {
        this._flashLights[i].active = false;
        this._flashLights[i].light.intensity = 0;
      }
    }
    if (Number.isFinite(cfg.pixelRatioCap)) {
      const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, cfg.pixelRatioCap);
      this._sparksMat.uniforms.uPixelRatio.value = Math.max(1, dpr);
    }
  }

  _groundY(x, z) {
    if (this.world) {
      if (typeof this.world.getGroundHeight === 'function') {
        const h = this.world.getGroundHeight(x, z);
        if (Number.isFinite(h)) return h;
      }
      if (typeof this.world.getHeightAt === 'function') {
        const h = this.world.getHeightAt(x, z);
        if (Number.isFinite(h)) return h;
      }
    }
    return 0;
  }

  _triggerFlash(x, y, z, intensity, distance, duration, colorHex = 0xffe4b5, doubleOpts = null) {
    if (this.maxFlashLights <= 0) return;
    // Choose an inactive slot, or the oldest active slot within cap
    let slot = this._flashLights[0];
    for (let i = 0; i < this.maxFlashLights; i++) {
      const fl = this._flashLights[i];
      if (!fl.active) {
        slot = fl;
        break;
      }
      if (fl.age / Math.max(fl.duration, 0.01) > slot.age / Math.max(slot.duration, 0.01)) {
        slot = fl;
      }
    }
    slot.active = true;
    slot.age = 0;
    slot.duration = Math.max(0.08, safeNum(duration, 0.55));
    slot.peakIntensity = safeNum(intensity, 1200);
    slot.baseColor.setHex(colorHex);
    slot.light.color.copy(slot.baseColor);
    slot.light.position.set(x, y, z);
    slot.light.distance = Math.max(25, safeNum(distance, 260));
    slot.light.intensity = slot.peakIntensity;

    if (doubleOpts) {
      slot.isDouble = true;
      slot.t1 = Math.max(0.015, safeNum(doubleOpts.t1MaxSec, 0.04));
      slot.tMin = Math.max(slot.t1 + 0.02, safeNum(doubleOpts.tMinSec, 0.12));
      slot.t2 = Math.max(slot.tMin + 0.04, safeNum(doubleOpts.t2MaxSec, 0.42));
      slot.secondBloomDone = false;
      slot.bloomPower = safeNum(doubleOpts.bloomPower, 1.55);
    } else {
      slot.isDouble = false;
    }
  }

  _emitSmoke(opts) {
    const cap = this.maxParticles;
    const idx = this._smokeCursor % cap;
    this._smokeCursor = (this._smokeCursor + 1) % cap;

    const s = this._smokeData[idx];
    s.active = true;
    s.x = safeNum(opts.x);
    s.y = safeNum(opts.y);
    s.z = safeNum(opts.z);
    s.vx = safeNum(opts.vx);
    s.vy = safeNum(opts.vy);
    s.vz = safeNum(opts.vz);
    s.drag = safeNum(opts.drag, 1.2);
    s.buoyancy = safeNum(opts.buoyancy, 0);
    s.age = 0;
    s.life = Math.max(0.12, safeNum(opts.life, 2.5));
    s.scale0 = Math.max(0.2, safeNum(opts.scale0, 1.5));
    s.scale1 = Math.max(0.2, safeNum(opts.scale1, 6.0));
    s.rot = safeNum(opts.rot, rand(0, Math.PI * 2));
    s.rotVel = safeNum(opts.rotVel, rand(-0.45, 0.45));
    s.opacity = clamp(safeNum(opts.opacity, 0.65), 0.02, 0.96);
    s.heat0 = clamp(safeNum(opts.heat, 0), 0, 1.5);
    s.heatDecay = Math.max(0.2, safeNum(opts.heatDecay, 1.6));
    s.seed = rand(0, 100);
    const col = opts.color;
    if (col !== undefined) {
      const c = col instanceof THREE.Color ? col : new THREE.Color(col);
      s.r = c.r; s.g = c.g; s.b = c.b;
    } else {
      s.r = 0.52; s.g = 0.48; s.b = 0.44;
    }
    this._smSeed[idx] = s.seed;
    this._smSeedAttr.needsUpdate = true;
  }

  _emitSpark(x, y, z, vx, vy, vz, life, size, r = 1.0, g = 0.68, b = 0.22) {
    const cap = this.maxSparks;
    const idx = this._sparkCursor % cap;
    this._sparkCursor = (this._sparkCursor + 1) % cap;

    const i3 = idx * 3;
    this._spPosAttr.array[i3] = safeNum(x);
    this._spPosAttr.array[i3 + 1] = safeNum(y);
    this._spPosAttr.array[i3 + 2] = safeNum(z);

    this._spVelAttr.array[i3] = safeNum(vx);
    this._spVelAttr.array[i3 + 1] = safeNum(vy);
    this._spVelAttr.array[i3 + 2] = safeNum(vz);

    this._spBirthAttr.array[idx] = this.time;
    const l = clamp(safeNum(life, 1.0), 0.12, 6.0);
    this._spLifeAttr.array[idx] = l;
    this._spSizeAttr.array[idx] = clamp(safeNum(size, 2.5), 0.8, 16.0);
    this._spColAttr.array[i3] = r;
    this._spColAttr.array[i3 + 1] = g;
    this._spColAttr.array[i3 + 2] = b;
    this._sparkExpiry[idx] = this.time + l;

    this._spPosAttr.needsUpdate = true;
    this._spVelAttr.needsUpdate = true;
    this._spBirthAttr.needsUpdate = true;
    this._spLifeAttr.needsUpdate = true;
    this._spSizeAttr.needsUpdate = true;
    this._spColAttr.needsUpdate = true;
  }

  _spawnFireball(x, y, z, radius0, radius1, duration, temp = 1.15, riseSpeed = 2.0) {
    const mat = createFireballMaterial();
    mat.uniforms.uTime.value = this.time;
    mat.uniforms.uTemp.value = temp;
    mat.uniforms.uSeed.value = Math.random() * 100;

    const mesh = new THREE.Mesh(this._geoSphereHi, mat);
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(Math.max(0.2, radius0));
    mesh.renderOrder = 16;
    this.root.add(mesh);

    this._fireballs.push({
      mesh, mat,
      age: 0,
      duration: Math.max(0.3, duration),
      r0: Math.max(0.2, radius0),
      r1: Math.max(0.5, radius1),
      temp0: temp,
      riseSpeed
    });
  }

  _spawnShockwaveDome(x, y, z, r0, r1, duration, opacity = 0.20) {
    const baseOp = clamp(opacity, 0.0, 0.22);
    const mat = createShockwaveDomeMaterial();
    mat.uniforms.uTime.value = this.time;
    mat.uniforms.uOpacity.value = baseOp;

    const mesh = new THREE.Mesh(this._geoHemi, mat);
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(Math.max(0.5, r0));
    mesh.renderOrder = 15;
    this.root.add(mesh);

    this._shockwaves.push({
      mesh, mat,
      age: 0,
      duration: Math.max(0.2, duration),
      r0: Math.max(0.5, r0),
      r1: Math.max(2.0, r1),
      isDome: true,
      baseOpacity: baseOp
    });
  }

  _spawnShockwaveRing(x, y, z, r0, r1, duration, opacity = 0.38) {
    const baseOp = clamp(opacity, 0.0, 0.42);
    const mat = createShockwaveRingMaterial();
    mat.uniforms.uTime.value = this.time;
    mat.uniforms.uOpacity.value = baseOp;

    const mesh = new THREE.Mesh(this._geoPlaneFlat, mat);
    mesh.position.set(x, y + 0.25, z);
    mesh.scale.set(Math.max(0.5, r0), 1, Math.max(0.5, r0));
    mesh.renderOrder = 7;
    this.root.add(mesh);

    this._shockwaves.push({
      mesh, mat,
      age: 0,
      duration: Math.max(0.2, duration),
      r0: Math.max(0.5, r0),
      r1: Math.max(2.0, r1),
      isDome: false,
      baseOpacity: baseOp
    });
  }

  _spawnThermalPulse(x, y, z, r0, r1, duration, opacity = 0.95) {
    const mat = createThermalPulseMaterial();
    mat.uniforms.uOpacity.value = opacity;
    const mesh = new THREE.Mesh(this._geoPlaneFlat, mat);
    mesh.position.set(x, y + 0.45, z);
    mesh.scale.set(r0, 1, r0);
    mesh.renderOrder = 8;
    this.root.add(mesh);

    this._shockwaves.push({
      mesh, mat,
      age: 0,
      duration: Math.max(0.15, duration),
      r0, r1,
      isDome: false,
      baseOpacity: opacity
    });
  }

  _spawnWilsonDome(x, y, z, r0, r1, duration, opacity = 0.34) {
    const baseOp = clamp(opacity, 0.0, 0.38);
    const mat = createWilsonDomeMaterial();
    mat.uniforms.uTime.value = this.time;
    mat.uniforms.uOpacity.value = baseOp;

    const mesh = new THREE.Mesh(this._geoHemi, mat);
    mesh.position.set(x, y, z);
    mesh.scale.set(r0, r0 * 0.86, r0);
    mesh.renderOrder = 17;
    this.root.add(mesh);

    this._wilsons.push({
      mesh, mat,
      age: 0,
      duration: Math.max(0.5, duration),
      r0, r1,
      baseOpacity: baseOp
    });
  }

  spawnDetonation(evt) {
    const e = evt || {};
    const x = safeNum(e.x);
    const z = safeNum(e.z);
    const gy = this._groundY(x, z);
    const y = Number.isFinite(e.y) ? e.y : gy + safeNum(e.hobMeters, 0);
    const tntKg = Math.max(0.05, safeNum(e.tntKg, 10));
    const isAirburst = !!e.isAirburst || y - gy > 2.5;
    const cube = Math.cbrt(tntKg);

    // Secondary cook-offs: compact fiery puff, brief small flash, sparks & dark oily smoke only
    if (e.isSecondary) {
      const puffR = clamp(1.2 + cube * 0.75, 1.6, 8.5);
      const puffDur = clamp(0.5 + Math.min(cube * 0.03, 0.3), 0.5, 0.8);
      const flashInt = clamp(180 + cube * 28, 180, 350);
      const flashDur = clamp(0.14 + Math.min(cube * 0.01, 0.08), 0.12, 0.22);
      this._triggerFlash(x, Math.max(y, gy + 0.8), z, flashInt, clamp(35 + cube * 8, 35, 95), flashDur, 0xffa855);
      this._spawnFireball(x, Math.max(y, gy + puffR * 0.35), z, puffR * 0.25, puffR, puffDur, 1.05, rand(1.6, 3.2));

      const sc = Math.round(clamp(8 + cube * 2.5, 8, Math.min(34, this.maxSparks * 0.2)));
      for (let i = 0; i < sc; i++) {
        const ang = rand(0, Math.PI * 2);
        const elev = rand(0.2, 1.25);
        const spd = rand(8, 24);
        this._emitSpark(
          x + rand(-0.4, 0.4),
          Math.max(y, gy + 0.4),
          z + rand(-0.4, 0.4),
          Math.cos(ang) * Math.cos(elev) * spd,
          Math.sin(elev) * spd,
          Math.sin(ang) * Math.cos(elev) * spd,
          rand(0.5, 1.4),
          rand(1.8, 3.6),
          1.0, rand(0.42, 0.72), rand(0.08, 0.2)
        );
      }

      const smCount = Math.round(clamp(5 + cube * 0.9, 5, 14));
      for (let i = 0; i < smCount; i++) {
        this._emitSmoke({
          x: x + rand(-puffR * 0.3, puffR * 0.3),
          y: Math.max(y, gy + 0.6) + rand(0, puffR * 0.4),
          z: z + rand(-puffR * 0.3, puffR * 0.3),
          vx: rand(-2.2, 2.2),
          vy: rand(3.5, 8.5),
          vz: rand(-2.2, 2.2),
          drag: 0.72,
          buoyancy: rand(1.8, 3.2),
          life: rand(2.8, 5.6),
          scale0: clamp(puffR * 0.35, 1.0, 4.5),
          scale1: clamp(puffR * 1.45, 3.8, 16),
          opacity: rand(0.55, 0.78),
          heat: i < 2 ? rand(0.35, 0.65) : rand(0.02, 0.14),
          heatDecay: rand(1.2, 2.2),
          color: i % 2 === 0 ? 0x1e1c1a : 0x2f2a26
        });
      }
      return;
    }

    const fbR1 = clamp(1.6 + cube * 1.95, 2.0, 56);
    const fbDur = clamp(0.65 + cube * 0.075, 0.65, 1.35);
    const shockR1 = clamp(18 + cube * 19, 24, 420);
    const shockDur = clamp(0.45 + cube * 0.08, 0.45, 1.45);
    const ringDur = clamp(shockDur * 1.08, 0.48, 1.55);

    // 1. Brief flash light + subtle bloom spike
    const flashInt = clamp(420 + cube * 48, 420, 900);
    const flashDist = clamp(70 + cube * 36, 80, 520);
    const flashDur = clamp(0.12 + cube * 0.01, 0.12, 0.22);
    this._triggerFlash(x, Math.max(y, gy + 1.5), z, flashInt, flashDist, flashDur, 0xffd290);
    this.postPipeline?.triggerBloomSpike?.(
      clamp(0.14 + Math.log10(tntKg + 1) * 0.06, 0.14, 0.32),
      0.25
    );

    // 2. Volumetric turbulent orange/black-soot Fireball shell
    const fbCenterY = isAirburst ? y : gy + fbR1 * 0.36;
    this._spawnFireball(x, fbCenterY, z, fbR1 * 0.22, fbR1, fbDur, 1.12, clamp(1.8 + cube * 0.6, 1.8, 9.5));

    // 3. Subtle thin refractive shockwave dome + dusty Mach-stem ground ring
    this._spawnShockwaveDome(x, gy + 0.1, z, fbR1 * 0.3, shockR1, shockDur, clamp(0.15 + Math.log10(tntKg + 1) * 0.02, 0.15, 0.22));
    this._spawnShockwaveRing(x, gy, z, fbR1 * 0.25, shockR1 * 1.12, ringDur, clamp(0.28 + Math.log10(tntKg + 1) * 0.03, 0.28, 0.42));

    // 4. Wilson condensation dome ONLY for very large yields (MOAB/FOAB: >= 5000 kg TNT)
    if (tntKg >= 5000) {
      const wR = clamp(shockR1 * 0.58, 85, 220);
      this._spawnWilsonDome(x, gy, z, fbR1 * 0.45, wR, clamp(1.2 + (cube - 17) * 0.05, 1.2, 2.2), clamp(0.28 + Math.log10(tntKg / 5000 + 1) * 0.08, 0.28, 0.38));
    }

    // 5. Incandescent arcing GPU sparks & debris burst (life 3-6 s)
    const sparkCount = Math.round(clamp(16 + cube * 10, 14, Math.min(130, this.maxSparks * 0.45)));
    for (let i = 0; i < sparkCount; i++) {
      const ang = rand(0, Math.PI * 2);
      const elev = rand(0.22, 1.28);
      const spd = rand(14, 42 + cube * 3.8);
      this._emitSpark(
        x + rand(-0.6, 0.6),
        Math.max(y, gy + 0.5),
        z + rand(-0.6, 0.6),
        Math.cos(ang) * Math.cos(elev) * spd,
        Math.sin(elev) * spd,
        Math.sin(ang) * Math.cos(elev) * spd,
        rand(3.0, 6.0),
        rand(2.0, 4.6 + Math.min(cube * 0.15, 3.0)),
        1.0, rand(0.45, 0.85), rand(0.08, 0.22)
      );
    }

    // 6. Outward base dust surge ring
    const ringCount = Math.round(clamp(10 + cube * 2.4, 10, 30));
    for (let i = 0; i < ringCount; i++) {
      const ang = (i / ringCount) * Math.PI * 2 + rand(-0.14, 0.14);
      const spd = rand(7, 18 + cube * 2.0);
      this._emitSmoke({
        x: x + Math.cos(ang) * fbR1 * 0.35,
        y: gy + rand(0.8, 2.4),
        z: z + Math.sin(ang) * fbR1 * 0.35,
        vx: Math.cos(ang) * spd,
        vy: rand(1.2, 4.2 + cube * 0.35),
        vz: Math.sin(ang) * spd,
        drag: 1.5,
        buoyancy: 0.55,
        life: rand(2.6, 5.2 + cube * 0.18),
        scale0: clamp(1.3 + cube * 0.45, 1.3, 12),
        scale1: clamp(4.8 + cube * 1.7, 4.8, 38),
        opacity: rand(0.48, 0.72),
        heat: rand(0.04, 0.18),
        heatDecay: 1.9,
        color: i % 2 === 0 ? 0x5a4e42 : 0x463d34
      });
    }

    // 7. Rising dark grey/brown billowing dust+smoke column
    const plumeCount = Math.round(clamp(8 + cube * 2.0, 8, 26));
    for (let i = 0; i < plumeCount; i++) {
      this._emitSmoke({
        x: x + rand(-fbR1 * 0.28, fbR1 * 0.28),
        y: Math.max(y, gy + 1.0) + rand(-0.5, fbR1 * 0.35),
        z: z + rand(-fbR1 * 0.28, fbR1 * 0.28),
        vx: rand(-2.8, 2.8),
        vy: rand(5.5, 12.5 + cube * 1.25),
        vz: rand(-2.8, 2.8),
        drag: 0.65,
        buoyancy: rand(2.0, 3.8 + cube * 0.28),
        life: rand(3.8, 7.6 + cube * 0.24),
        scale0: clamp(1.8 + cube * 0.62, 1.8, 16),
        scale1: clamp(6.4 + cube * 2.3, 6.4, 48),
        opacity: rand(0.58, 0.82),
        heat: i < 3 ? rand(0.45, 0.85) : rand(0.08, 0.32),
        heatDecay: rand(1.1, 1.9),
        color: i % 2 === 0 ? 0x282421 : 0x5a4e42
      });
    }
  }

  spawnNuclearDetonation(evt) {
    const e = evt || {};
    const x = safeNum(e.x);
    const z = safeNum(e.z);
    const gy = this._groundY(x, z);
    const yieldKt = Math.max(0.005, safeNum(e.yieldKt, 0.3));
    const hob = safeNum(e.hobMeters, 0);
    const isAirburst = !!e.isAirburst || hob > 20;
    const y = Number.isFinite(e.y) ? e.y : gy + hob;

    // Scale mushroom cloud gracefully so 0.02 kt .. 5 kt all fill the 1 km battlefield majestically
    const yScale = Math.pow(yieldKt, 0.28); // 0.02->0.33, 0.3->0.71, 5->1.57
    const fbR = clamp(
      Number.isFinite(e.fireballRadiusM) && e.fireballRadiusM > 5 ? e.fireballRadiusM * 0.72 : 42 * yScale,
      20,
      118
    );
    const craterR = clamp(
      Number.isFinite(e.craterRadius) && e.craterRadius > 1 ? e.craterRadius : 16 * yScale,
      8,
      95
    );
    const capTargetR = clamp(fbR * 1.48, 34, 150);
    const capTargetH = clamp(fbR * 2.65 + (isAirburst ? hob * 0.45 : 0), 95, 340);

    const flashDur = clamp(0.45 + yScale * 0.25, 0.45, 0.85);
    const t1Max = clamp(safeNum(e.t1MaxSec, 0.03 + 0.02 * yScale), 0.02, 0.12);
    const tMin = clamp(safeNum(e.tMinSec, t1Max + 0.04 + 0.03 * yScale), t1Max + 0.02, 0.24);
    const t2Max = clamp(safeNum(e.t2MaxSec, tMin + 0.12 + 0.08 * yScale), tMin + 0.05, Math.min(flashDur * 0.72, 0.58));

    // 1. Capped Double-Flash light + controlled bloom spike (no full-screen whiteout)
    this._triggerFlash(
      x, gy + Math.max(hob, fbR * 0.55), z,
      clamp(1800 + yScale * 900, 1800, 3200),
      980,
      flashDur,
      0xffe4b8,
      {
        t1MaxSec: t1Max,
        tMinSec: tMin,
        t2MaxSec: t2Max,
        bloomPower: clamp(0.32 + yScale * 0.08, 0.32, 0.45)
      }
    );
    this.postPipeline?.triggerBloomSpike?.(clamp(0.30 + yScale * 0.1, 0.3, 0.45), 0.45);

    // 2. Brief moderate-RGB expanding thermal flash pulse ring
    this._spawnThermalPulse(x, gy, z, fbR * 0.35, clamp(340 + yScale * 260, 380, 780), clamp(0.45 + yScale * 0.18, 0.45, 0.75), 0.85);

    // 3. Thin refractive shockwave dome + dusty Mach-stem ground ring
    const shockR = clamp(320 + yScale * 240, 360, 720);
    const shockDur = clamp(1.5 + yScale * 0.65, 1.5, 2.5);
    const ringDur = clamp(shockDur * 1.12, 1.6, 2.8);
    this._spawnShockwaveDome(x, gy, z, fbR * 0.35, shockR, shockDur, 0.22);
    this._spawnShockwaveRing(x, gy, z, fbR * 0.3, shockR * 1.14, ringDur, 0.40);

    // 4. Brief wispy Wilson condensation dome (only for yieldKt >= 0.01)
    if (yieldKt >= 0.01) {
      this._spawnWilsonDome(x, gy, z, fbR * 0.55, clamp(fbR * 2.8, 110, 380), clamp(2.2 + yScale * 0.75, 2.2, 3.4), 0.36);
    }

    // 5. Initial nuclear fireball cooling quickly with dark soot crust by ~1.2 s
    this._spawnFireball(x, gy + Math.max(hob * 0.65, fbR * 0.48), z, fbR * 0.32, fbR * 1.18, clamp(2.4 + yScale * 0.5, 2.4, 3.2), 1.18, clamp(10 + yScale * 6.5, 10, 24));

    // 6. Full sculpted toroidal mushroom cloud (chunky cap torus + domed crown plug + tapered stem + base skirt + subtle brief collar rings)
    const group = new THREE.Group();
    group.name = 'bz_nuke_mushroom';
    group.position.set(x, gy, z);
    this.root.add(group);

    const capMat = createMushroomCapMaterial();
    capMat.uniforms.uSunDir.value.copy(this._sunDir);
    const stemMat = createMushroomStemMaterial();
    stemMat.uniforms.uSunDir.value.copy(this._sunDir);

    const capPivot = new THREE.Group();
    const capTorus = new THREE.Mesh(this._geoTorusCap, capMat);
    const capPlug = new THREE.Mesh(this._geoCapPlug, capMat);
    capPlug.position.y = 0.28;
    capPlug.scale.set(1.36, 0.92, 1.36);
    capPivot.add(capTorus);
    capPivot.add(capPlug);
    capPivot.renderOrder = 15;
    group.add(capPivot);

    const stemMesh = new THREE.Mesh(this._geoStem, stemMat);
    stemMesh.renderOrder = 14;
    group.add(stemMesh);

    const skirtMesh = new THREE.Mesh(this._geoSkirt, stemMat);
    skirtMesh.renderOrder = 14;
    group.add(skirtMesh);

    // Subtle, brief condensation collar rings around the stem neck (fade out by t = 5.5 s)
    const collarMat1 = createWilsonDomeMaterial();
    collarMat1.uniforms.uOpacity.value = 0.28;
    const collar1 = new THREE.Mesh(this._geoTorusCollar, collarMat1);
    collar1.renderOrder = 17;
    group.add(collar1);

    const collarMat2 = createWilsonDomeMaterial();
    collarMat2.uniforms.uOpacity.value = 0.24;
    const collar2 = new THREE.Mesh(this._geoTorusCollar, collarMat2);
    collar2.renderOrder = 17;
    group.add(collar2);

    this._nukes.push({
      group,
      capPivot,
      capMat,
      stemMesh,
      stemMat,
      skirtMesh,
      collar1,
      collarMat1,
      collar2,
      collarMat2,
      age: 0,
      duration: clamp(32 + yScale * 14, 34, 58),
      fbR,
      capTargetR,
      capTargetH,
      startY: Math.max(hob * 0.55, fbR * 0.4),
      yieldKt
    });

    // 7. Glowing vitrified crater core disk (when ground or low airburst)
    if (hob <= fbR * 1.6) {
      const cMat = createCraterGlowMaterial();
      const cMesh = new THREE.Mesh(this._geoPlaneFlat, cMat);
      cMesh.position.set(x, gy + 0.14, z);
      const glowR = craterR * 1.38;
      cMesh.scale.set(glowR, 1, glowR);
      cMesh.renderOrder = 3;
      this.root.add(cMesh);
      this._craterGlows.push({
        mesh: cMesh,
        mat: cMat,
        age: 0,
        duration: clamp(22 + yScale * 12, 24, 48)
      });
    }

    // 8. Heavy GPU sparks burst
    const spCount = Math.round(clamp(70 + yScale * 45, 50, Math.min(200, this.maxSparks * 0.6)));
    for (let i = 0; i < spCount; i++) {
      const ang = rand(0, Math.PI * 2);
      const elev = rand(0.08, 1.32);
      const spd = rand(28, 85 + yScale * 30);
      this._emitSpark(
        x + rand(-fbR * 0.25, fbR * 0.25),
        gy + rand(1, Math.max(hob, fbR * 0.3)),
        z + rand(-fbR * 0.25, fbR * 0.25),
        Math.cos(ang) * Math.cos(elev) * spd,
        Math.sin(elev) * spd,
        Math.sin(ang) * Math.cos(elev) * spd,
        rand(1.1, 3.2),
        rand(3.0, 7.2),
        1.0, rand(0.5, 0.92), rand(0.15, 0.35)
      );
    }

    // 9. Massive lingering base surge dust clouds
    const dustCount = Math.round(clamp(28 + yScale * 14, 24, 48));
    for (let i = 0; i < dustCount; i++) {
      const ang = (i / dustCount) * Math.PI * 2 + rand(-0.1, 0.1);
      const spd = rand(18, 46 + yScale * 20);
      this._emitSmoke({
        x: x + Math.cos(ang) * fbR * 0.45,
        y: gy + rand(2, 8),
        z: z + Math.sin(ang) * fbR * 0.45,
        vx: Math.cos(ang) * spd,
        vy: rand(2.0, 8.0),
        vz: Math.sin(ang) * spd,
        drag: 1.25,
        buoyancy: rand(0.8, 2.2),
        life: rand(6.0, 13.0),
        scale0: clamp(fbR * 0.18, 5, 22),
        scale1: clamp(fbR * 0.65, 18, 72),
        opacity: rand(0.45, 0.72),
        heat: rand(0.08, 0.30),
        heatDecay: 0.75,
        color: i % 2 === 0 ? 0x5a4e42 : 0x463c34
      });
    }
  }

  spawnScorchDecal(x, z, radius, isGlassed = false) {
    const px = safeNum(x);
    const pz = safeNum(z);
    const gy = this._groundY(px, pz);
    const r = clamp(safeNum(radius, 4), 0.5, 140);

    let mat = null;
    let isOwnedMat = true;
    const libMat = this.textureLib?.getMaterial?.('crater_scorch');
    if (libMat && typeof libMat.clone === 'function') {
      mat = libMat.clone();
      mat.transparent = true;
      mat.depthWrite = false;
      mat.polygonOffset = true;
      mat.polygonOffsetFactor = -2;
      mat.polygonOffsetUnits = -2;
      if (isGlassed && mat.color) {
        mat.color.setHex(0x6d8078);
        if ('roughness' in mat) mat.roughness = 0.25;
        if ('metalness' in mat) mat.metalness = 0.45;
      }
      mat.needsUpdate = true;
    } else {
      mat = createScorchDecalMaterial(!!isGlassed);
    }

    const mesh = new THREE.Mesh(this._geoPlaneFlat, mat);
    mesh.position.set(px, gy + 0.08 + (this._decals.length % 5) * 0.012, pz);
    mesh.rotation.y = rand(0, Math.PI * 2);
    mesh.scale.set(r, 1, r);
    mesh.renderOrder = 2;
    this.root.add(mesh);

    this._decals.push({ mesh, mat, isOwnedMat });
    this._trimDecals();
  }

  _trimDecals() {
    while (this._decals.length > this.maxDecals) {
      const old = this._decals.shift();
      this.root.remove(old.mesh);
      if (old.isOwnedMat && old.mat?.dispose) {
        old.mat.dispose();
      }
    }
  }

  spawnFirePlume(x, y, z, intensity = 1.0) {
    const it = clamp(safeNum(intensity, 1.0), 0.2, 4.0);
    // Warm incandescent flame core puff
    this._emitSmoke({
      x: safeNum(x) + rand(-0.4, 0.4) * it,
      y: safeNum(y) + rand(0.1, 0.5),
      z: safeNum(z) + rand(-0.4, 0.4) * it,
      vx: rand(-0.9, 0.9),
      vy: rand(2.5, 5.2) * (0.75 + 0.25 * it),
      vz: rand(-0.9, 0.9),
      drag: 0.75,
      buoyancy: 2.8,
      life: rand(0.75, 1.45),
      scale0: 0.7 * it,
      scale1: 2.8 * it,
      opacity: clamp(0.65 * it, 0.35, 0.9),
      heat: clamp(1.05 * it, 0.65, 1.4),
      heatDecay: 1.4,
      color: 0x3b332d
    });
    // Dark oily smoke trail puff
    if (Math.random() < 0.85) {
      this._emitSmoke({
        x: safeNum(x) + rand(-0.6, 0.6) * it,
        y: safeNum(y) + rand(0.8, 1.8) * it,
        z: safeNum(z) + rand(-0.6, 0.6) * it,
        vx: rand(-1.2, 1.8),
        vy: rand(3.2, 6.2) * (0.75 + 0.25 * it),
        vz: rand(-1.2, 1.2),
        drag: 0.65,
        buoyancy: 2.4,
        life: rand(2.6, 4.8),
        scale0: 1.1 * it,
        scale1: 4.8 * it,
        opacity: rand(0.45, 0.68),
        heat: 0.15,
        heatDecay: 2.2,
        color: 0x262422
      });
    }
  }

  spawnAsphaltChunks(x, y, z, count = 8) {
    const n = clamp(Math.round(safeNum(count, 8)), 1, 28);
    for (let i = 0; i < n; i++) {
      const ang = rand(0, Math.PI * 2);
      const spd = rand(4, 15);
      this._emitSmoke({
        x: safeNum(x) + rand(-1.0, 1.0),
        y: safeNum(y) + rand(0.2, 1.2),
        z: safeNum(z) + rand(-1.0, 1.0),
        vx: Math.cos(ang) * spd,
        vy: rand(4, 13),
        vz: Math.sin(ang) * spd,
        drag: 1.35,
        buoyancy: -4.5, // heavy dark debris falling back down
        life: rand(0.9, 2.0),
        scale0: rand(0.45, 1.1),
        scale1: rand(1.4, 3.0),
        opacity: rand(0.58, 0.85),
        heat: 0,
        color: i % 2 === 0 ? 0x2e2d2b : 0x524c44
      });
    }
  }

  spawnTurretTossFire(x, y, z) {
    this._emitSmoke({
      x: safeNum(x) + rand(-0.35, 0.35),
      y: safeNum(y) + rand(-0.25, 0.35),
      z: safeNum(z) + rand(-0.35, 0.35),
      vx: rand(-1.4, 1.4),
      vy: rand(1.2, 4.0),
      vz: rand(-1.4, 1.4),
      drag: 0.9,
      buoyancy: 2.2,
      life: rand(1.0, 2.2),
      scale0: 1.05,
      scale1: 4.2,
      opacity: 0.82,
      heat: 1.15,
      heatDecay: 1.15,
      color: 0x22201f
    });
    if (Math.random() < 0.7) {
      this._emitSpark(
        safeNum(x), safeNum(y), safeNum(z),
        rand(-8, 8), rand(2, 14), rand(-8, 8),
        rand(0.45, 1.0), rand(2.2, 4.0),
        1.0, 0.55, 0.12
      );
    }
  }

  spawnGlassShards(x, y, z, dx = 0, dy = 0.4, dz = 1, count = 16) {
    const n = clamp(Math.round(safeNum(count, 16)), 1, 36);
    const dir = new THREE.Vector3(safeNum(dx), safeNum(dy, 0.3), safeNum(dz));
    if (dir.lengthSq() < 1e-6) dir.set(0, 0.5, 1);
    dir.normalize();

    for (let i = 0; i < n; i++) {
      const idx = this._shardCursor % this._shardCap;
      this._shardCursor = (this._shardCursor + 1) % this._shardCap;
      const sh = this._shards[idx];
      sh.active = true;
      sh.x = safeNum(x) + rand(-0.6, 0.6);
      sh.y = safeNum(y) + rand(-0.6, 0.6);
      sh.z = safeNum(z) + rand(-0.6, 0.6);
      const spd = rand(5, 22);
      sh.vx = (dir.x + rand(-0.55, 0.55)) * spd;
      sh.vy = (dir.y + rand(0.05, 0.65)) * spd;
      sh.vz = (dir.z + rand(-0.55, 0.55)) * spd;
      sh.rx = rand(0, Math.PI * 2);
      sh.ry = rand(0, Math.PI * 2);
      sh.rz = rand(0, Math.PI * 2);
      sh.vrx = rand(-14, 14);
      sh.vry = rand(-14, 14);
      sh.vrz = rand(-14, 14);
      sh.scale = rand(0.7, 2.1);
      sh.age = 0;
      sh.life = rand(1.1, 2.6);
    }
  }

  spawnSpallCone(x, y, z, dx = 0, dy = 0.5, dz = 1, severity = 1.0) {
    const sev = clamp(safeNum(severity, 1.0), 0.2, 3.0);
    const dir = new THREE.Vector3(safeNum(dx), safeNum(dy, 0.4), safeNum(dz));
    if (dir.lengthSq() < 1e-6) dir.set(0, 1, 0);
    dir.normalize();

    const count = Math.round(clamp(16 * sev, 8, 52));
    for (let i = 0; i < count; i++) {
      const spd = rand(12, 38 * (0.7 + 0.3 * sev));
      this._emitSpark(
        safeNum(x), safeNum(y), safeNum(z),
        (dir.x + rand(-0.48, 0.48)) * spd,
        (dir.y + rand(-0.25, 0.55)) * spd,
        (dir.z + rand(-0.48, 0.48)) * spd,
        rand(0.45, 1.3),
        rand(2.0, 4.4),
        1.0, rand(0.55, 0.9), rand(0.18, 0.35)
      );
    }
    this._triggerFlash(safeNum(x), safeNum(y), safeNum(z), 480 * sev, 45, 0.16, 0xffd288);
  }

  spawnWaterBurst(x, y, z) {
    const px = safeNum(x);
    const py = safeNum(y);
    const pz = safeNum(z);
    for (let i = 0; i < 16; i++) {
      const ang = rand(0, Math.PI * 2);
      const rad = rand(0.5, 4.5);
      this._emitSmoke({
        x: px + Math.cos(ang) * rand(0, 1.2),
        y: py + rand(0.2, 1.8),
        z: pz + Math.sin(ang) * rand(0, 1.2),
        vx: Math.cos(ang) * rad,
        vy: rand(12, 26),
        vz: Math.sin(ang) * rad,
        drag: 1.05,
        buoyancy: -6.0,
        life: rand(1.4, 2.8),
        scale0: rand(1.2, 2.6),
        scale1: rand(4.5, 9.5),
        opacity: rand(0.58, 0.82),
        heat: 0,
        color: 0xe6f2fa
      });
    }
  }

  spawnArcFlash(x, y, z) {
    const px = safeNum(x);
    const py = safeNum(y);
    const pz = safeNum(z);
    this._triggerFlash(px, py, pz, 2600, 95, 0.24, 0x8be2ff);
    this.postPipeline?.triggerBloomSpike?.(0.75, 0.25);

    for (let i = 0; i < 28; i++) {
      const ang = rand(0, Math.PI * 2);
      const elev = rand(-0.2, 1.1);
      const spd = rand(10, 32);
      this._emitSpark(
        px, py, pz,
        Math.cos(ang) * Math.cos(elev) * spd,
        Math.sin(elev) * spd,
        Math.sin(ang) * Math.cos(elev) * spd,
        rand(0.25, 0.75),
        rand(2.4, 5.2),
        0.55, 0.9, 1.0
      );
    }
    for (let i = 0; i < 4; i++) {
      this._emitSmoke({
        x: px + rand(-0.4, 0.4),
        y: py + rand(-0.2, 0.4),
        z: pz + rand(-0.4, 0.4),
        vx: rand(-2, 2),
        vy: rand(2, 5),
        vz: rand(-2, 2),
        drag: 1.4,
        buoyancy: 1.2,
        life: rand(0.6, 1.3),
        scale0: 1.2,
        scale1: 4.0,
        opacity: 0.72,
        heat: 0.3,
        color: 0xdff6ff
      });
    }
  }

  spawnAerosolCloud(x, y, z, radius = 38) {
    const r = clamp(safeNum(radius, 38), 8, 160);
    const mat = createAerosolCloudMaterial();
    mat.uniforms.uTime.value = this.time;
    const mesh = new THREE.Mesh(this._geoHemi, mat);
    mesh.position.set(safeNum(x), this._groundY(safeNum(x), safeNum(z)) + Math.max(0, safeNum(y) - this._groundY(safeNum(x), safeNum(z))) * 0.25, safeNum(z));
    mesh.scale.set(r * 0.25, r * 0.16, r * 0.25);
    mesh.renderOrder = 13;
    this.root.add(mesh);

    this._aerosols.push({
      mesh, mat,
      age: 0,
      duration: 2.2,
      r0: r * 0.25,
      r1: r
    });
  }

  spawnTracer(x0, y0, z0, x1, y1, z1, color = 0xffc857, life = 0.18) {
    const pts = new Float32Array([
      safeNum(x0), safeNum(y0), safeNum(z0),
      safeNum(x1), safeNum(y1), safeNum(z1)
    ]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    const mat = new THREE.LineBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const line = new THREE.Line(geo, mat);
    line.renderOrder = 19;
    this.root.add(line);

    this._tracers.push({
      line, geo, mat,
      age: 0,
      life: Math.max(0.04, safeNum(life, 0.18))
    });
  }

  spawnWPWedge(x, y, z) {
    const px = safeNum(x);
    const py = safeNum(y);
    const pz = safeNum(z);
    // Bright dense white phosphorus streamer
    this._emitSmoke({
      x: px + rand(-0.2, 0.2),
      y: py + rand(-0.2, 0.2),
      z: pz + rand(-0.2, 0.2),
      vx: rand(-0.8, 0.8),
      vy: rand(1.4, 3.6),
      vz: rand(-0.8, 0.8),
      drag: 0.8,
      buoyancy: 1.5,
      life: rand(2.2, 4.4),
      scale0: 0.9,
      scale1: 4.5,
      opacity: 0.86,
      heat: 0.65,
      heatDecay: 2.0,
      color: 0xf4f7fa
    });
    // Incandescent white-hot WP burning ember
    this._emitSpark(
      px, py, pz,
      rand(-2.5, 2.5), rand(-1.0, 2.5), rand(-2.5, 2.5),
      rand(0.45, 0.95), rand(3.2, 5.4),
      1.0, 0.98, 0.88
    );
  }

  updateContourRings(targetX, targetZ, radii, visible) {
    if (!visible || !radii) {
      this._contourGroup.visible = false;
      return;
    }
    const tx = safeNum(targetX);
    const tz = safeNum(targetZ);
    const gy = this._groundY(tx, tz);
    this._contourGroup.visible = true;

    const rGlass = Array.isArray(radii) ? radii[0] : radii.glass;
    const rBrick = Array.isArray(radii) ? radii[1] : radii.brick;
    const rConc = Array.isArray(radii) ? radii[2] : radii.concrete;

    const map = [
      ['glass', rGlass, 0.22],
      ['brick', rBrick, 0.28],
      ['concrete', rConc, 0.34]
    ];
    for (let i = 0; i < map.length; i++) {
      const [key, r, yOff] = map[i];
      const entry = this._contours[key];
      const rv = safeNum(r, 0);
      if (rv > 0.5) {
        entry.mesh.visible = true;
        entry.mesh.position.set(tx, gy + yOff, tz);
        entry.mesh.scale.set(rv, 1, rv);
        entry.mat.uniforms.uTime.value = this.time;
      } else {
        entry.mesh.visible = false;
      }
    }
  }

  getActiveVfxCounts() {
    let particles = 0;
    for (let i = 0; i < this.maxParticles; i++) {
      if (this._smokeData[i].active) particles++;
    }
    let sparks = 0;
    for (let i = 0; i < this.maxSparks; i++) {
      if (this._sparkExpiry[i] > this.time) sparks++;
    }
    const fireballs = this._fireballs.length;
    const shockwaves = this._shockwaves.length;
    const wilsons = this._wilsons.length;
    const aerosols = this._aerosols.length;
    const nukes = this._nukes.length;
    const craterGlows = this._craterGlows.length;
    const tracers = this._tracers.length;
    const decals = this._decals.length;
    const transientMeshes = fireballs + shockwaves + wilsons + aerosols + craterGlows + tracers;
    return {
      fireballs,
      shockwaves,
      wilsons,
      aerosols,
      nukes,
      craterGlows,
      tracers,
      particles,
      sparks,
      decals,
      transientMeshes
    };
  }

  getActiveCounts() {
    return this.getActiveVfxCounts();
  }

  /* ------------------------------------------------------------------------ */
  /* Per-Frame Update                                                         */
  /* ------------------------------------------------------------------------ */

  update(dt) {
    const rawDt = Number(dt);
    if (!Number.isFinite(rawDt) || rawDt <= 0) return;
    const step = Math.min(rawDt, 0.05);
    this.time += step;

    // Update GPU shader clocks
    this._smokeMat.uniforms.uTime.value = this.time;
    this._sparksMat.uniforms.uTime.value = this.time;

    // Update flash lights (including authentic nuclear double-flash curve)
    for (let i = 0; i < this._flashLights.length; i++) {
      const fl = this._flashLights[i];
      if (!fl.active) continue;
      fl.age += step;
      if (fl.age >= fl.duration) {
        fl.active = false;
        fl.light.intensity = 0;
        continue;
      }
      if (fl.isDouble) {
        let f = 0;
        if (fl.age < fl.t1) {
          f = fl.age / fl.t1;
        } else if (fl.age < fl.tMin) {
          const u = (fl.age - fl.t1) / (fl.tMin - fl.t1);
          f = lerp(0.95, 0.24, u);
        } else if (fl.age < fl.t2) {
          const u = (fl.age - fl.tMin) / (fl.t2 - fl.tMin);
          f = lerp(0.24, 1.18, Math.sin(u * Math.PI * 0.5));
          if (!fl.secondBloomDone && u > 0.65) {
            fl.secondBloomDone = true;
            this.postPipeline?.triggerBloomSpike?.(Math.min(0.45, fl.bloomPower * 0.85), 0.45);
          }
        } else {
          const u = (fl.age - fl.t2) / Math.max(0.1, fl.duration - fl.t2);
          f = 1.18 * Math.exp(-3.6 * u);
        }
        fl.light.intensity = Math.max(0, fl.peakIntensity * f);
      } else {
        const u = fl.age / fl.duration;
        fl.light.intensity = Math.max(0, fl.peakIntensity * Math.pow(1 - u, 2.2));
      }
    }

    // Update contour shimmer
    if (this._contourGroup.visible) {
      this._contours.glass.mat.uniforms.uTime.value = this.time;
      this._contours.brick.mat.uniforms.uTime.value = this.time;
      this._contours.concrete.mat.uniforms.uTime.value = this.time;
    }

    // Update fireballs
    for (let i = this._fireballs.length - 1; i >= 0; i--) {
      const fb = this._fireballs[i];
      fb.age += step;
      const p = fb.age / fb.duration;
      if (p >= 1) {
        this.root.remove(fb.mesh);
        fb.mat.dispose();
        this._fireballs.splice(i, 1);
        continue;
      }
      const easeOut = 1 - Math.pow(1 - p, 2.6);
      const r = lerp(fb.r0, fb.r1, easeOut);
      fb.mesh.scale.set(r, r * (1.0 + p * 0.14), r);
      fb.mesh.position.y += fb.riseSpeed * step * (0.35 + p * 0.85);
      fb.mat.uniforms.uTime.value = this.time;
      fb.mat.uniforms.uProgress.value = p;
      fb.mat.uniforms.uTemp.value = fb.temp0 * (1 - p * 0.72);
    }

    // Update shockwave domes, Mach-stem rings & thermal pulses
    for (let i = this._shockwaves.length - 1; i >= 0; i--) {
      const sw = this._shockwaves[i];
      sw.age += step;
      const p = sw.age / sw.duration;
      if (p >= 1) {
        this.root.remove(sw.mesh);
        sw.mat.dispose();
        this._shockwaves.splice(i, 1);
        continue;
      }
      const ease = 1 - Math.pow(1 - p, 2.15);
      const r = lerp(sw.r0, sw.r1, ease);
      if (sw.isDome) {
        sw.mesh.scale.setScalar(r);
      } else {
        sw.mesh.scale.set(r, 1, r);
      }
      sw.mat.uniforms.uProgress.value = p;
      if (sw.mat.uniforms.uTime) sw.mat.uniforms.uTime.value = this.time;
      sw.mat.uniforms.uOpacity.value = sw.baseOpacity;
    }

    // Update Wilson condensation domes
    for (let i = this._wilsons.length - 1; i >= 0; i--) {
      const wd = this._wilsons[i];
      wd.age += step;
      const p = wd.age / wd.duration;
      if (p >= 1) {
        this.root.remove(wd.mesh);
        wd.mat.dispose();
        this._wilsons.splice(i, 1);
        continue;
      }
      const ease = 1 - Math.pow(1 - p, 2.0);
      const r = lerp(wd.r0, wd.r1, ease);
      wd.mesh.scale.set(r, r * (0.86 - p * 0.14), r);
      wd.mat.uniforms.uProgress.value = p;
      wd.mat.uniforms.uTime.value = this.time;
      wd.mat.uniforms.uOpacity.value = wd.baseOpacity;
    }

    // Update FOAB aerosol mist domes
    for (let i = this._aerosols.length - 1; i >= 0; i--) {
      const ae = this._aerosols[i];
      ae.age += step;
      const p = ae.age / ae.duration;
      if (p >= 1) {
        this.root.remove(ae.mesh);
        ae.mat.dispose();
        this._aerosols.splice(i, 1);
        continue;
      }
      const ease = 1 - Math.pow(1 - p, 2.4);
      const r = lerp(ae.r0, ae.r1, ease);
      ae.mesh.scale.set(r, r * 0.62, r);
      ae.mat.uniforms.uProgress.value = p;
      ae.mat.uniforms.uTime.value = this.time;
    }

    // Update nuclear mushroom clouds
    for (let i = this._nukes.length - 1; i >= 0; i--) {
      const nk = this._nukes[i];
      nk.age += step;
      const p = nk.age / nk.duration;
      if (p >= 1) {
        this.root.remove(nk.group);
        nk.capMat.dispose();
        nk.stemMat.dispose();
        nk.collarMat1.dispose();
        nk.collarMat2.dispose();
        this._nukes.splice(i, 1);
        continue;
      }

      // Smooth cinematic rise & toroidal expansion
      const riseEase = 1 - Math.exp(-nk.age * 0.24);
      const expandEase = 1 - Math.exp(-nk.age * 0.34);
      // Outer cauliflower shell cools rapidly over the first 6-10 s; life fade is independent
      const shellCool = clamp(nk.age / 9.0, 0, 1);
      const lifeFade = 1.0 - smoothstep(0.86, 1.0, p);

      const capY = lerp(nk.startY, nk.capTargetH, riseEase);
      const capR = lerp(nk.fbR * 0.42, nk.capTargetR, expandEase);
      const capThick = lerp(0.96, 0.88, expandEase);

      nk.capPivot.position.y = capY;
      nk.capPivot.scale.set(capR, capR * capThick, capR);
      nk.capPivot.rotation.y += step * 0.04;

      const stemBaseR = lerp(nk.fbR * 0.46, nk.capTargetR * 0.48, expandEase);
      nk.stemMesh.scale.set(stemBaseR, Math.max(8, capY + capR * 0.05), stemBaseR);
      nk.skirtMesh.scale.set(stemBaseR * 1.15, Math.max(6, nk.fbR * 0.62), stemBaseR * 1.15);

      // Subtle, brief condensation collar rings fully faded & hidden by t = 5.5 s
      const colP1 = clamp(nk.age / 5.0, 0, 1);
      const col1Alive = nk.age < 5.5 && colP1 < 0.99;
      nk.collar1.visible = col1Alive;
      if (col1Alive) {
        nk.collar1.position.y = lerp(capY * 0.42, capY * 0.78, colP1);
        const c1R = lerp(stemBaseR * 0.9, capR * 0.92, colP1);
        nk.collar1.scale.set(c1R, c1R * 0.42, c1R);
        nk.collarMat1.uniforms.uProgress.value = colP1;
        nk.collarMat1.uniforms.uTime.value = this.time;
        nk.collarMat1.uniforms.uOpacity.value = 0.28;
      }

      const colP2 = clamp((nk.age - 0.8) / 4.7, 0, 1);
      const col2Alive = nk.age > 0.8 && nk.age < 5.5 && colP2 < 0.99;
      nk.collar2.visible = col2Alive;
      if (col2Alive) {
        nk.collar2.position.y = lerp(capY * 0.25, capY * 0.58, colP2);
        const c2R = lerp(stemBaseR * 1.15, capR * 1.08, colP2);
        nk.collar2.scale.set(c2R, c2R * 0.34, c2R);
        nk.collarMat2.uniforms.uProgress.value = colP2;
        nk.collarMat2.uniforms.uTime.value = this.time;
        nk.collarMat2.uniforms.uOpacity.value = 0.24;
      }

      nk.capMat.uniforms.uTime.value = this.time;
      nk.capMat.uniforms.uAge.value = nk.age;
      nk.capMat.uniforms.uCooling.value = shellCool;
      nk.capMat.uniforms.uLifeFade.value = lifeFade;

      nk.stemMat.uniforms.uTime.value = this.time;
      nk.stemMat.uniforms.uAge.value = nk.age;
      nk.stemMat.uniforms.uCooling.value = shellCool;
      nk.stemMat.uniforms.uLifeFade.value = lifeFade;
    }

    // Update cooling crater glow disks
    for (let i = this._craterGlows.length - 1; i >= 0; i--) {
      const cg = this._craterGlows[i];
      cg.age += step;
      const p = cg.age / cg.duration;
      if (p >= 1) {
        this.root.remove(cg.mesh);
        cg.mat.dispose();
        this._craterGlows.splice(i, 1);
        continue;
      }
      cg.mat.uniforms.uTime.value = this.time;
      cg.mat.uniforms.uHeat.value = Math.pow(1 - p, 1.45) * 1.15;
    }

    // Update tracers
    for (let i = this._tracers.length - 1; i >= 0; i--) {
      const tr = this._tracers[i];
      tr.age += step;
      const p = tr.age / tr.life;
      if (p >= 1) {
        this.root.remove(tr.line);
        tr.geo.dispose();
        tr.mat.dispose();
        this._tracers.splice(i, 1);
        continue;
      }
      tr.mat.opacity = (1 - p) * 0.92;
    }

    // Update pooled billboard smoke batch (1 draw call)
    let smokeDirty = false;
    for (let i = 0; i < this._smokeCap; i++) {
      const s = this._smokeData[i];
      if (!s.active) continue;
      smokeDirty = true;
      s.age += step;
      if (s.age >= s.life) {
        s.active = false;
        this._smOpacity[i] = 0;
        this._smScales[i] = 0;
        this._smOffsets[i * 3 + 1] = -9999;
        continue;
      }
      const p = s.age / s.life;
      const dragFactor = Math.exp(-s.drag * step);
      s.vx *= dragFactor;
      s.vz *= dragFactor;
      s.vy = (s.vy + s.buoyancy * step) * dragFactor;
      s.x += s.vx * step;
      s.y += s.vy * step;
      s.z += s.vz * step;
      if (s.y < 0.25 && s.vy < 0) {
        s.y = 0.25;
        s.vy = 0;
      }
      s.rot += s.rotVel * step;

      const i3 = i * 3;
      this._smOffsets[i3] = s.x;
      this._smOffsets[i3 + 1] = s.y;
      this._smOffsets[i3 + 2] = s.z;
      this._smScales[i] = lerp(s.scale0, s.scale1, Math.pow(p, 0.72));
      this._smRots[i] = s.rot;
      this._smProg[i] = p;
      this._smOpacity[i] = s.opacity;
      this._smHeat[i] = s.heat0 * Math.exp(-s.heatDecay * s.age);
      this._smColor[i3] = s.r;
      this._smColor[i3 + 1] = s.g;
      this._smColor[i3 + 2] = s.b;
    }

    if (smokeDirty) {
      this._smOffsetAttr.needsUpdate = true;
      this._smScaleAttr.needsUpdate = true;
      this._smRotAttr.needsUpdate = true;
      this._smProgAttr.needsUpdate = true;
      this._smOpacityAttr.needsUpdate = true;
      this._smHeatAttr.needsUpdate = true;
      this._smColorAttr.needsUpdate = true;
    }

    // Update tumbling glass shards
    let shardsDirty = false;
    for (let i = 0; i < this._shardCap; i++) {
      const sh = this._shards[i];
      if (!sh.active) continue;
      shardsDirty = true;
      sh.age += step;
      if (sh.age >= sh.life) {
        sh.active = false;
        this._shardDummy.scale.set(0, 0, 0);
        this._shardDummy.updateMatrix();
        this._shardMesh.setMatrixAt(i, this._shardDummy.matrix);
        continue;
      }
      sh.vy -= 14.0 * step;
      sh.x += sh.vx * step;
      sh.y += sh.vy * step;
      sh.z += sh.vz * step;
      if (sh.y < 0.08) {
        sh.y = 0.08;
        sh.vy *= -0.35;
        sh.vx *= 0.65;
        sh.vz *= 0.65;
      }
      sh.rx += sh.vrx * step;
      sh.ry += sh.vry * step;
      sh.rz += sh.vrz * step;
      const sc = sh.scale * (1 - Math.pow(sh.age / sh.life, 3));
      this._shardDummy.position.set(sh.x, sh.y, sh.z);
      this._shardDummy.rotation.set(sh.rx, sh.ry, sh.rz);
      this._shardDummy.scale.set(sc * 1.4, sc * 0.25, sc);
      this._shardDummy.updateMatrix();
      this._shardMesh.setMatrixAt(i, this._shardDummy.matrix);
    }
    if (shardsDirty) {
      this._shardMesh.instanceMatrix.needsUpdate = true;
    }
  }

  /* ------------------------------------------------------------------------ */
  /* Reset & Dispose                                                          */
  /* ------------------------------------------------------------------------ */

  reset() {
    for (let i = 0; i < this._fireballs.length; i++) {
      this.root.remove(this._fireballs[i].mesh);
      this._fireballs[i].mat.dispose();
    }
    this._fireballs.length = 0;

    for (let i = 0; i < this._shockwaves.length; i++) {
      this.root.remove(this._shockwaves[i].mesh);
      this._shockwaves[i].mat.dispose();
    }
    this._shockwaves.length = 0;

    for (let i = 0; i < this._wilsons.length; i++) {
      this.root.remove(this._wilsons[i].mesh);
      this._wilsons[i].mat.dispose();
    }
    this._wilsons.length = 0;

    for (let i = 0; i < this._aerosols.length; i++) {
      this.root.remove(this._aerosols[i].mesh);
      this._aerosols[i].mat.dispose();
    }
    this._aerosols.length = 0;

    for (let i = 0; i < this._nukes.length; i++) {
      const nk = this._nukes[i];
      this.root.remove(nk.group);
      nk.capMat.dispose();
      nk.stemMat.dispose();
      nk.collarMat1.dispose();
      nk.collarMat2.dispose();
    }
    this._nukes.length = 0;

    for (let i = 0; i < this._craterGlows.length; i++) {
      this.root.remove(this._craterGlows[i].mesh);
      this._craterGlows[i].mat.dispose();
    }
    this._craterGlows.length = 0;

    for (let i = 0; i < this._decals.length; i++) {
      const d = this._decals[i];
      this.root.remove(d.mesh);
      if (d.isOwnedMat && d.mat?.dispose) d.mat.dispose();
    }
    this._decals.length = 0;

    for (let i = 0; i < this._tracers.length; i++) {
      const t = this._tracers[i];
      this.root.remove(t.line);
      t.geo.dispose();
      t.mat.dispose();
    }
    this._tracers.length = 0;

    for (let i = 0; i < this._flashLights.length; i++) {
      this._flashLights[i].active = false;
      this._flashLights[i].light.intensity = 0;
    }

    for (let i = 0; i < this._smokeCap; i++) {
      this._smokeData[i].active = false;
      this._smOpacity[i] = 0;
      this._smScales[i] = 0;
      this._smOffsets[i * 3 + 1] = -9999;
    }
    this._smOffsetAttr.needsUpdate = true;
    this._smScaleAttr.needsUpdate = true;
    this._smOpacityAttr.needsUpdate = true;

    for (let i = 0; i < this._sparkCap; i++) {
      this._spBirthAttr.array[i] = -999;
      this._sparkExpiry[i] = -1;
    }
    this._spBirthAttr.needsUpdate = true;

    this._shardDummy.scale.set(0, 0, 0);
    this._shardDummy.updateMatrix();
    for (let i = 0; i < this._shardCap; i++) {
      this._shards[i].active = false;
      this._shardMesh.setMatrixAt(i, this._shardDummy.matrix);
    }
    this._shardMesh.instanceMatrix.needsUpdate = true;

    this._contourGroup.visible = false;
  }

  dispose() {
    this.reset();

    // Dispose contour materials
    Object.values(this._contours).forEach((c) => {
      if (c?.mat?.dispose) c.mat.dispose();
    });

    // Dispose pooled geometries & materials
    this._smokeGeo.dispose();
    this._smokeMat.dispose();
    this._sparksGeo.dispose();
    this._sparksMat.dispose();
    this._shardMat.dispose();

    // Dispose shared geometries
    this._geoSphereHi.dispose();
    this._geoSphereMid.dispose();
    this._geoHemi.dispose();
    this._geoPlane.dispose();
    this._geoPlaneFlat.dispose();
    this._geoTorusCap.dispose();
    this._geoTorusCollar.dispose();
    this._geoStem.dispose();
    this._geoSkirt.dispose();
    this._geoCapPlug.dispose();
    this._geoShard.dispose();

    this.scene.remove(this.root);
  }
}
