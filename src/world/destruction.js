/* Blast Zone v4 — Physics-Driven Destruction, Fire Grid, Vehicles, Forest, Collapse & Probes */
import * as THREE from 'three';
import * as BlastMath from '../physics/blastMath.js';
import { applyVehicleDamageVisual } from '../models/damageStates.js';

const MAX_DEB_CAP = 320;
const MAX_PRB = 12;
const G = 9.81;

const G_MIN = -380;
const G_C = 5;
const G_N = 152;
const G_NY = 10;

const F_MIN = -500;
const F_C = 12.5;
const F_N = 80;
const F_TICK = 0.4;
const F_END = 18;

const TUN = { x0: 146, x1: 214, z0: 144, z1: 176, slab: 3.0, over: 4.5 };
const VENTS = [[160, 160], [180, 160], [200, 160]];

const MCOL = {
  glass: 0x99cfe0,
  timber: 0x8b6239,
  brick: 0x9a4635,
  cmu: 0x8e918e,
  concrete: 0xa2a09a,
  rc_heavy: 0x828482,
  steel: 0x525a63,
  rha: 0x454d47,
  fuel: 0xc2542b,
  ammo: 0x5d6940
};

const LOAD = { column: 1, wall: 1, pier: 1, truss: 1 };
const TOWERS = { forest_watchtower: 1, bunker_guard_tower_1: 1, bunker_guard_tower_2: 1 };
const PLATES = {
  armor_plate_100: 'plate_100',
  armor_plate_250: 'plate_250',
  armor_plate_400: 'plate_400'
};

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const rnd = (s) => (Math.random() - 0.5) * s;

function resolveQuality(q) {
  if (q && typeof q === 'object') {
    return {
      maxDebris: clamp(Number(q.maxDebris) || 220, 40, MAX_DEB_CAP),
      maxFireEmitters: clamp(Number(q.maxFireEmitters) || 48, 12, 80),
      shadowsEnabled: q.shadowsEnabled !== false
    };
  }
  if (q === 'low' || q === 'perf') return { maxDebris: 100, maxFireEmitters: 24, shadowsEnabled: false };
  if (q === 'medium') return { maxDebris: 140, maxFireEmitters: 32, shadowsEnabled: true };
  if (q === 'ultra') return { maxDebris: 320, maxFireEmitters: 64, shadowsEnabled: true };
  return { maxDebris: 220, maxFireEmitters: 48, shadowsEnabled: true };
}

export class Destruction {
  constructor(scene, world, vfx, audio, qualityConfig) {
    this.scene = scene;
    this.world = world;
    this.vfx = vfx;
    this.audio = audio;

    const qCfg = resolveQuality(qualityConfig);
    this.maxDebris = qCfg.maxDebris;
    this.maxFireEmitters = qCfg.maxFireEmitters;
    this.shadowsEnabled = qCfg.shadowsEnabled;
    this.heatmapEnabled = false;

    // 3D solid occupancy grid for blast LOS occlusion
    this.occGrid = new Uint8Array(G_N * G_N * G_NY);
    this.occDirty = true;

    // 2D fire propagation grid (80×80 cells covering [-500, 500])
    const fc = F_N * F_N;
    this.fireFuel = new Float32Array(fc);
    this.fireHeat = new Float32Array(fc);
    this.fireBurning = new Uint8Array(fc);
    this.fireBurnTime = new Float32Array(fc);
    this.fireBurned = new Uint8Array(fc);
    this.fireTimer = 0;
    this.fireCrackleTimer = 0;

    this.floorInitialSupports = new Map();
    this._turretOrigins = new Map();
    this._blackout = false;
    this._tunnelHit = false;
    this._toppled = new Set();
    this._pancaked = new Set();
    this._cookSet = new Set();
    this._cookedTV = new Set();
    this._cookedCiv = new Set();

    this.cookoffQueue = [];
    this.toppleAnimations = [];
    this.pancakeAnimations = [];
    this.tossedTurrets = [];
    this.probes = [];
    this.probeGroup = null;
    this.lastDetEvent = null;

    this.craterCount = 0;
    this.roadsFractured = 0;
    this.treesSnapped = 0;
    this.carsDestroyed = 0;
    this.turretsTossed = 0;

    this._dm = new THREE.Object3D();
    this._col = new THREE.Color();
    this._v = new THREE.Vector3();
    this._pGeos = [];
    this._pMats = [];

    this.debrisPool = [];
    this.debrisCursor = 0;
    this.activeDebrisCount = 0;
    this.debrisMesh = null;

    this._initDebris();
    this._initProbes();
    this._cacheSupports();
    this._cacheTurretOrigins();
    this._seedFuel();
    this.rebuildOcclusion();
  }

  _els() {
    return (this.world && this.world.elements) || [];
  }

  _st(id) {
    const s = this.world && this.world.structures;
    if (!s) return null;
    return typeof s.get === 'function' ? s.get(id) || null : s[id] || null;
  }

  _el(id) {
    const a = this._els();
    if (id >= 0 && id < a.length && a[id] && a[id].id === id) return a[id];
    for (let i = 0; i < a.length; i++) if (a[i] && a[i].id === id) return a[i];
    return null;
  }

  _gy(x, z) {
    return this.world?.getTerrainHeight ? this.world.getTerrainHeight(x, z) : 0;
  }

  _trees() {
    const f = this.world?.getForestData ? this.world.getForestData() : null;
    return f && Array.isArray(f.trees) ? f.trees : [];
  }

  _tvs() {
    return Array.isArray(this.world?.targetVehicles) ? this.world.targetVehicles : [];
  }

  _civs() {
    return Array.isArray(this.world?.civVehicles) ? this.world.civVehicles : [];
  }

  _props() {
    const a = this.world?.getStreetProps ? this.world.getStreetProps() : [];
    return Array.isArray(a) ? a : [];
  }

  _camDist(x, y, z) {
    const p = this.vfx?.camera?.position || this.audio?.lastCamPos || { x: 0, y: 0, z: 0 };
    return Math.hypot(x - p.x, y - p.y, z - p.z);
  }

  _evalBlast(isNuc, yKt, tnt, sr, hr, hob, opts) {
    return isNuc
      ? BlastMath.evaluateNuclear(yKt, hr, hob, opts)
      : BlastMath.evaluate(tnt, Math.max(0.4, sr), hob, opts);
  }

  _hideDebris(i) {
    if (!this.debrisMesh) return;
    this._dm.position.set(0, -1000, 0);
    this._dm.rotation.set(0, 0, 0);
    this._dm.scale.set(0.001, 0.001, 0.001);
    this._dm.updateMatrix();
    this.debrisMesh.setMatrixAt(i, this._dm.matrix);
  }

  _initDebris() {
    for (let i = 0; i < MAX_DEB_CAP; i++) {
      this.debrisPool.push({
        active: false, x: 0, y: -100, z: 0, vx: 0, vy: 0, vz: 0,
        rx: 0, ry: 0, rz: 0, avx: 0, avy: 0, avz: 0,
        sx: 1, sy: 1, sz: 1, life: 0, maxLife: 10, settled: false
      });
    }
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.88,
      metalness: 0.1
    });
    const m = new THREE.InstancedMesh(geo, mat, MAX_DEB_CAP);
    m.name = 'destruction_debris_pool';
    m.castShadow = this.shadowsEnabled;
    m.receiveShadow = true;
    m.frustumCulled = false;
    this.debrisMesh = m;
    for (let i = 0; i < MAX_DEB_CAP; i++) {
      this._hideDebris(i);
      this._col.setHex(0x888888);
      m.setColorAt(i, this._col);
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.count = this.maxDebris;
    this.scene.add(m);
  }

  _initProbes() {
    this.probeGroup = new THREE.Group();
    this.probeGroup.name = 'blast_probes';
    this.scene.add(this.probeGroup);

    this._pGeos = [
      new THREE.CylinderGeometry(0.36, 0.44, 0.16, 10),
      new THREE.CylinderGeometry(0.08, 0.09, 2.4, 8),
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.RingGeometry(0.55, 0.72, 24)
    ];
    this._pMats = [
      new THREE.MeshStandardMaterial({ color: 0x26292d, roughness: 0.5, metalness: 0.7 }),
      new THREE.MeshStandardMaterial({ color: 0xf4c430, emissive: 0x553b00, emissiveIntensity: 0.35, roughness: 0.35, metalness: 0.25 }),
      new THREE.MeshBasicMaterial({ color: 0xffd24d, side: THREE.DoubleSide })
    ];
  }

  _cacheTurretOrigins() {
    this._turretOrigins.clear();
    this._tvs().forEach((v) => {
      const t = v?.turretGroup;
      if (!t) return;
      this._turretOrigins.set(v.id, {
        parent: t.parent || null,
        vis: t.visible !== false,
        px: t.position?.x || 0,
        py: t.position?.y || 0,
        pz: t.position?.z || 0,
        rx: t.rotation?.x || 0,
        ry: t.rotation?.y || 0,
        rz: t.rotation?.z || 0
      });
    });
  }

  _cacheSupports() {
    this.floorInitialSupports.clear();
    this._els().forEach((e) => {
      if (!e || !e.structureId || !LOAD[e.role]) return;
      const gy = e.grid ? e.grid.gy : 0;
      let m = this.floorInitialSupports.get(e.structureId);
      if (!m) {
        m = new Map();
        this.floorInitialSupports.set(e.structureId, m);
      }
      m.set(gy, (m.get(gy) || 0) + 1);
    });
  }

  _fIdx(x, z) {
    const ix = Math.floor((x - F_MIN) / F_C);
    const iz = Math.floor((z - F_MIN) / F_C);
    return ix < 0 || ix >= F_N || iz < 0 || iz >= F_N ? -1 : iz * F_N + ix;
  }

  _seedFuel() {
    this.fireFuel.fill(0);
    this.fireHeat.fill(0);
    this.fireBurning.fill(0);
    this.fireBurnTime.fill(0);
    this.fireBurned.fill(0);
    const add = (x, z, v) => {
      const i = this._fIdx(x, z);
      if (i >= 0) this.fireFuel[i] = Math.min(6, this.fireFuel[i] + v);
    };
    this._trees().forEach((t) => t && add(t.x, t.z, 0.65));
    this._els().forEach((e) => {
      if (e && (e.flammable || e.mat === 'timber' || e.mat === 'fuel' || e.mat === 'ammo')) {
        add(e.pos.x, e.pos.z, e.mat === 'fuel' ? 3.5 : e.mat === 'ammo' ? 2.5 : 1.0);
      }
    });
    this._civs().forEach((c) => c && add(c.x, c.z, 1.1));
  }

  igniteFireAt(x, z, intensity = 1, radius = F_C) {
    const it = Math.max(0.2, Number(intensity) || 1);
    const r = Math.max(F_C * 0.5, Number(radius) || F_C);
    const r2 = r * r;
    const x0 = clamp(Math.floor((x - r - F_MIN) / F_C), 0, F_N - 1);
    const x1 = clamp(Math.floor((x + r - F_MIN) / F_C), 0, F_N - 1);
    const z0 = clamp(Math.floor((z - r - F_MIN) / F_C), 0, F_N - 1);
    const z1 = clamp(Math.floor((z + r - F_MIN) / F_C), 0, F_N - 1);
    const cx0 = clamp(Math.floor((x - F_MIN) / F_C), 0, F_N - 1);
    const cz0 = clamp(Math.floor((z - F_MIN) / F_C), 0, F_N - 1);

    for (let iz = z0; iz <= z1; iz++) {
      for (let ix = x0; ix <= x1; ix++) {
        const cx = F_MIN + (ix + 0.5) * F_C;
        const cz = F_MIN + (iz + 0.5) * F_C;
        if ((cx - x) ** 2 + (cz - z) ** 2 > r2 && !(ix === cx0 && iz === cz0)) continue;
        const i = iz * F_N + ix;
        if (this.fireFuel[i] < 0.25) this.fireFuel[i] = 0.8 * it;
        this.fireHeat[i] = Math.min(5, this.fireHeat[i] + it);
        if (!this.fireBurned[i]) this.fireBurning[i] = 1;
      }
    }

    let td = false;
    this._trees().forEach((t) => {
      if (t && !t.burning && (t.x - x) ** 2 + (t.z - z) ** 2 <= r2) {
        t.scorched = t.burning = true;
        t.burnTimer = 0;
        td = true;
      }
    });
    if (td) this.world?.updateTreeInstances?.();
  }

  setQuality(qualityConfig) {
    const q = resolveQuality(qualityConfig);
    this.maxDebris = q.maxDebris;
    this.maxFireEmitters = q.maxFireEmitters;
    this.shadowsEnabled = q.shadowsEnabled;
    let act = 0;
    for (let i = 0; i < MAX_DEB_CAP; i++) {
      if (i >= this.maxDebris) this.debrisPool[i].active = false;
      else if (this.debrisPool[i].active) act++;
    }
    this.activeDebrisCount = act;
    if (this.debrisMesh) {
      this.debrisMesh.castShadow = this.shadowsEnabled;
      this.debrisMesh.count = this.maxDebris;
      for (let i = this.maxDebris; i < MAX_DEB_CAP; i++) this._hideDebris(i);
      this.debrisMesh.instanceMatrix.needsUpdate = true;
    }
  }

  setHeatmap(enabled) {
    this.heatmapEnabled = !!enabled;
    this.world?.setHeatmap?.(this.heatmapEnabled);
  }

  rebuildOcclusion() {
    const g = this.occGrid;
    g.fill(0);
    this.occDirty = false;
    const th = BlastMath.THRESHOLDS;
    this._els().forEach((e) => {
      if (!e || !e.alive || e.underground || !th[e.mat] || !th[e.mat].solid) return;
      const c = e.mat === 'steel' || e.mat === 'rha' ? 3 : e.mat === 'concrete' || e.mat === 'rc_heavy' ? 2 : 1;
      const x0 = clamp(Math.floor((e.pos.x - e.size.x * 0.5 - G_MIN) / G_C), 0, G_N - 1);
      const x1 = clamp(Math.floor((e.pos.x + e.size.x * 0.5 - G_MIN) / G_C), 0, G_N - 1);
      const y0 = clamp(Math.floor((e.pos.y - e.size.y * 0.5) / G_C), 0, G_NY - 1);
      const y1 = clamp(Math.floor((e.pos.y + e.size.y * 0.5) / G_C), 0, G_NY - 1);
      const z0 = clamp(Math.floor((e.pos.z - e.size.z * 0.5 - G_MIN) / G_C), 0, G_N - 1);
      const z1 = clamp(Math.floor((e.pos.z + e.size.z * 0.5 - G_MIN) / G_C), 0, G_N - 1);
      for (let iy = y0; iy <= y1; iy++) {
        for (let iz = z0; iz <= z1; iz++) {
          const o = (iy * G_N + iz) * G_N;
          for (let ix = x0; ix <= x1; ix++) if (c > g[o + ix]) g[o + ix] = c;
        }
      }
    });
  }

  getOcclusionTransmittance(ax, ay, az, bx, by, bz, ow = 1) {
    const w = clamp(ow, 0, 1);
    if (this.occDirty) this.rebuildOcclusion();
    const rt = this.world?.isBlockedByTerrain ? this.world.isBlockedByTerrain(ax, ay, az, bx, by, bz) : 1;
    const tT = 1 - (1 - clamp(rt, 0, 1)) * w;
    const dx = bx - ax;
    const dy = by - ay;
    const dz = bz - az;
    const dist = Math.hypot(dx, dy, dz);
    if (dist <= 5 || w <= 0.001) return clamp(tT, 0.05, 1);
    let prev = -1;
    let att = 0;
    for (let t = 2.5; t < dist - 2.5; t += 3) {
      const ix = Math.floor((ax + (dx / dist) * t - G_MIN) / G_C);
      const iy = Math.floor((ay + (dy / dist) * t) / G_C);
      const iz = Math.floor((az + (dz / dist) * t - G_MIN) / G_C);
      if (ix < 0 || ix >= G_N || iy < 0 || iy >= G_NY || iz < 0 || iz >= G_N) continue;
      const idx = (iy * G_N + iz) * G_N + ix;
      if (idx === prev) continue;
      prev = idx;
      const c = this.occGrid[idx];
      if (c > 0) {
        att += 0.65 * (c === 3 ? 1.8 : c === 2 ? 1.35 : 1) * w;
        if (att >= 3.2) break;
      }
    }
    return clamp(tT * Math.exp(-att), 0.05, 1);
  }

  _spawnDebris(x, y, z, vx, vy, vz, sx, sy, sz, hex, maxLife) {
    const cap = this.maxDebris;
    if (cap <= 0) return;
    let idx = this.debrisCursor % cap;
    for (let k = 0; k < cap; k++) {
      const p = (this.debrisCursor + k) % cap;
      if (!this.debrisPool[p].active) {
        idx = p;
        break;
      }
    }
    this.debrisCursor = (idx + 1) % cap;
    const d = this.debrisPool[idx];
    if (!d.active) this.activeDebrisCount++;
    Object.assign(d, {
      active: true,
      x, y, z, vx, vy, vz,
      rx: Math.random() * 6.28, ry: Math.random() * 6.28, rz: Math.random() * 6.28,
      avx: rnd(8), avy: rnd(8), avz: rnd(8),
      sx: clamp(sx, 0.2, 4.2), sy: clamp(sy, 0.15, 3.2), sz: clamp(sz, 0.2, 4.2),
      life: 0, maxLife: maxLife || 7.5 + Math.random() * 5, settled: false
    });
    if (this.debrisMesh) {
      this._col.setHex(hex !== undefined ? hex : 0x8f8c86);
      this.debrisMesh.setColorAt(idx, this._col);
      if (this.debrisMesh.instanceColor) this.debrisMesh.instanceColor.needsUpdate = true;
    }
  }

  _destroyEl(e, bx, by, bz, spd, cnt, aff) {
    if (!e || !e.alive) return false;
    e.alive = false;
    e.hp = 0;
    if (e.mesh) e.mesh.visible = false;
    const s = this._st(e.structureId);
    if (s) s.aliveCount = Math.max(0, (s.aliveCount || 0) - 1);
    if (aff) aff.add(e.structureId);

    const dx = e.pos.x - bx;
    const dy = e.pos.y - by + 0.6;
    const dz = e.pos.z - bz;
    const d = Math.hypot(dx, dy, dz) || 1;
    if (e.mat === 'glass') {
      this.vfx?.spawnGlassShards?.(e.pos.x, e.pos.y, e.pos.z, dx / d, dy / d, dz / d, Math.min(18, 6 + cnt * 3));
    } else if (e.role !== 'vehicle_proxy') {
      const col = e.baseColor?.getHex ? e.baseColor.getHex() : (MCOL[e.mat] || 0x8f8c86);
      for (let i = 0; i < Math.max(1, cnt || 1); i++) {
        const sp = Math.max(2, spd * (0.45 + Math.random() * 0.7));
        const cs = 0.4 + Math.random() * 0.55;
        this._spawnDebris(
          e.pos.x + rnd(Math.min(2, e.size.x * 0.7)),
          e.pos.y + rnd(Math.min(2, e.size.y * 0.7)),
          e.pos.z + rnd(Math.min(2, e.size.z * 0.7)),
          (dx / d) * sp + rnd(6),
          Math.max(1.5, (dy / d) * sp + 2.5 + Math.random() * 5),
          (dz / d) * sp + rnd(6),
          Math.min(2.4, Math.max(0.35, e.size.x * cs * 0.5)),
          Math.min(1.6, Math.max(0.28, e.size.y * cs * 0.5)),
          Math.min(2.4, Math.max(0.35, e.size.z * cs * 0.5)),
          col
        );
      }
    }
    this._scheduleCookoff(e, bx, by, bz);
    return true;
  }

  _scheduleCookoff(e, ox, oy, oz) {
    if (!e || this._cookSet.has(e.id) || (e.mat !== 'fuel' && e.mat !== 'ammo' && !e.cookoffGroup)) return;
    this._cookSet.add(e.id);
    const fuel = e.role === 'tank' || e.role === 'pipe' || e.mat === 'fuel';
    const yld = e.role === 'tank' ? 45 : e.structureId === 'urban_gas_station' ? 30 : e.structureId === 'bunker_sam_pad' ? 28 : e.role === 'pipe' ? 8 : 20;
    this.cookoffQueue.push({
      timer: 0.14 + Math.random() * 0.2,
      x: e.pos.x, y: e.pos.y, z: e.pos.z,
      fx: ox, fy: oy, fz: oz,
      tnt: yld, fuel, eid: e.id
    });
    if (!e.cookoffGroup) return;

    const sibs = this._els().filter((s) => s && s.alive && s.id !== e.id && s.cookoffGroup === e.cookoffGroup && !this._cookSet.has(s.id));
    sibs.sort((a, b) => (a.cookoffOrder || 0) - (b.cookoffOrder || 0));
    let prev = e;
    let delay = 0.42;
    sibs.forEach((s) => {
      this._cookSet.add(s.id);
      const isPipe = s.role === 'pipe';
      this.cookoffQueue.push({
        timer: delay,
        x: s.pos.x, y: s.pos.y, z: s.pos.z,
        fx: prev.pos.x, fy: prev.pos.y, fz: prev.pos.z,
        tnt: s.role === 'tank' ? 45 : isPipe ? 8 : 22,
        fuel: true, eid: s.id, pulse: true
      });
      delay += isPipe ? 0.24 : 0.48;
      prev = s;
    });
  }

  _charVehicle(v, state) {
    try {
      const targetObj = v.raw || v.rootGroup || v.hullGroup;
      if (targetObj && typeof targetObj.setDamageState === 'function') {
        targetObj.setDamageState(state || 'destroyed');
        return;
      }
      if (typeof applyVehicleDamageVisual === 'function' && targetObj) {
        applyVehicleDamageVisual(targetObj, state || 'destroyed', this.world?.textureLib);
        return;
      }
    } catch {
      // Fallback manual char tint below
    }
    const target = v.hullGroup || v.rootGroup;
    const hex = 0x26211d;
    if (target?.traverse) {
      target.traverse((m) => {
        if (m.isMesh && m.material?.color?.setHex) m.material.color.setHex(hex);
      });
    }
  }

  _tossTurret(v, bx, bz) {
    if (!v || v.turretTossed) return;
    v.turretTossed = v.destroyed = v.burning = true;
    v.alive = false;
    v.hp = 0;
    this.turretsTossed++;

    this.vfx?.spawnSpallCone?.(v.x, v.y + 1.8, v.z, 0, 1, 0, 1);
    const dx = v.x - (bx !== undefined ? bx : v.x);
    const dz = v.z - (bz !== undefined ? bz : v.z);
    const d = Math.hypot(dx, dz) || 1;
    const vx = (dx / d) * (2.5 + Math.random() * 3) + rnd(2);
    const vz = (dz / d) * (2.5 + Math.random() * 3) + rnd(2);
    const vy = 16 + Math.random() * 12;

    this._charVehicle(v, 'turret_toss');

    if (v.turretGroup) {
      const t = v.turretGroup;
      if (typeof t.getWorldPosition === 'function') {
        t.updateWorldMatrix(true, false);
        t.getWorldPosition(this._v);
      } else {
        this._v.set(v.x, v.y + 1.8, v.z);
      }
      if (t.parent && t.parent !== this.scene) {
        t.parent.remove(t);
        this.scene.add(t);
      }
      t.position.copy(this._v);
      this.tossedTurrets.push({
        obj: t,
        x: this._v.x, y: this._v.y, z: this._v.z,
        vx, vy, vz,
        rx: t.rotation?.x || 0, ry: t.rotation?.y || 0, rz: t.rotation?.z || 0,
        avx: rnd(6), avy: rnd(5), avz: rnd(6),
        settled: false, ft: 0
      });
    } else {
      this._spawnDebris(v.x, v.y + 2, v.z, vx, vy, vz, 2.4, 1, 2.8, 0x383430, 14);
    }

    if (v.elemIds) {
      v.elemIds.forEach((id) => {
        const e = this._el(id);
        if (e && e.alive) {
          e.hp = 0;
          e.alive = false;
          if (e.mesh) e.mesh.visible = false;
        }
      });
    }
    this.igniteFireAt(v.x, v.z, 1.4, 10);
  }

  _killVehicle(v, bx, by, bz) {
    if (!v || v.destroyed) return;
    v.alive = false;
    v.destroyed = v.burning = true;
    v.hp = 0;
    this._charVehicle(v, 'destroyed');
    if (v.elemIds) {
      v.elemIds.forEach((id) => {
        const e = this._el(id);
        if (e && e.alive) this._destroyEl(e, bx, by, bz, 8, 1, null);
      });
    }
    const c = BlastMath.ARMOR_CLASSES[v.vehicleClass];
    if ((v.vehicleClass === 'sam_tel' || c?.flammableFuel) && !this._cookedTV.has(v.id)) {
      this._cookedTV.add(v.id);
      this.cookoffQueue.push({
        timer: 0.35 + Math.random() * 0.4,
        x: v.x, y: v.y + 1, z: v.z,
        fx: bx, fy: by, fz: bz,
        tnt: v.vehicleClass === 'sam_tel' ? 32 : 16, fuel: true
      });
    }
    this.igniteFireAt(v.x, v.z, 1.2, 8);
  }

  _applyThermalFlash(x, y, z, yKt, air, inc, ow) {
    const trees = this._trees();
    const civs = this._civs();
    let td = false;
    let cd = false;

    if (yKt > 0) {
      trees.forEach((t) => {
        if (!t) return;
        const th = BlastMath.evaluateThermal(yKt, Math.hypot(t.x - x, t.y + 4 - y, t.z - z), air);
        if (th.fluenceCalCm2 < BlastMath.TREE_THRESHOLDS.scorchCalCm2) return;
        const Q = th.fluenceCalCm2 * this.getOcclusionTransmittance(x, y + 1, z, t.x, t.y + 4, t.z, ow);
        if (Q >= BlastMath.TREE_THRESHOLDS.scorchCalCm2 && !t.scorched) {
          t.scorched = true;
          td = true;
        }
        if (Q >= BlastMath.TREE_THRESHOLDS.igniteCalCm2) {
          t.stripped = true;
          if (!t.burning) {
            t.burning = true;
            t.burnTimer = 0;
          }
          this.igniteFireAt(t.x, t.z, 1, 12.5);
          td = true;
        }
      });

      this._els().forEach((e) => {
        if (!e || !e.alive || e.underground || !(e.flammable || e.mat === 'timber' || e.mat === 'fuel' || e.mat === 'ammo')) return;
        const th = BlastMath.evaluateThermal(yKt, Math.hypot(e.pos.x - x, e.pos.y - y, e.pos.z - z), air);
        if (th.fluenceCalCm2 < 8) return;
        const Q = th.fluenceCalCm2 * this.getOcclusionTransmittance(x, y + 1, z, e.pos.x, e.pos.y, e.pos.z, ow);
        if (Q >= 8 && !e.burning) {
          e.burning = true;
          e.burnTimer = 0;
          this.igniteFireAt(e.pos.x, e.pos.z, 1.1, 12.5);
        }
        if (Q >= 15 && (e.mat === 'fuel' || e.mat === 'ammo')) {
          this._scheduleCookoff(e, x, y, z);
        }
      });

      civs.forEach((c) => {
        if (!c) return;
        const th = BlastMath.evaluateThermal(yKt, Math.hypot(c.x - x, c.y + 1 - y, c.z - z), air);
        if (th.fluenceCalCm2 < 12) return;
        const Q = th.fluenceCalCm2 * this.getOcclusionTransmittance(x, y + 1, z, c.x, c.y + 1, c.z, ow);
        if (Q >= 12) {
          c.charred = c.burning = true;
          cd = true;
          this.igniteFireAt(c.x, c.z, 0.9, 10);
        }
        if (Q >= 22 && !c.cookedOff && !this._cookedCiv.has(c.id)) {
          this._cookedCiv.add(c.id);
          c.cookedOff = true;
          this.cookoffQueue.push({
            timer: 0.4 + Math.random() * 0.5,
            x: c.x, y: c.y + 0.8, z: c.z,
            fx: x, fy: y, fz: z, tnt: 10, fuel: true
          });
        }
      });
    } else if (inc) {
      this.igniteFireAt(x, z, 1.6, 26);
      trees.forEach((t) => {
        if (t && Math.hypot(t.x - x, t.z - z) <= 28) {
          t.scorched = t.burning = true;
          t.burnTimer = 0;
          td = true;
        }
      });
      civs.forEach((c) => {
        if (c && Math.hypot(c.x - x, c.z - z) <= 24) {
          c.burning = c.charred = true;
          cd = true;
        }
      });
    }

    if (td) this.world?.updateTreeInstances?.();
    if (cd) this.world?.updateCivVehicleInstances?.();
  }

  _checkTunnelDefeat(x, y, z, evt, craterDepth, aff) {
    if (this._tunnelHit || x < TUN.x0 - 10 || x > TUN.x1 + 10 || z < TUN.z0 - 10 || z > TUN.z1 + 10) return;
    const rc = Number(evt.penDepthRcM) || 0;
    const soil = Number(evt.penDepthSoilM) || 0;
    const defeated =
      rc > 0 || soil > 0 || (Number(evt.buriedDepth) || 0) >= 4
        ? BlastMath.checkBunkerPenetration(rc, soil, TUN.slab, TUN.over).defeated
        : craterDepth >= 3;
    if (!defeated) return;
    this._tunnelHit = true;
    this._els().forEach((e) => {
      if (e && e.alive && (e.structureId === 'bunker_command_tunnel' || e.underground)) {
        this._destroyEl(e, x, y, z, 11, 2, aff);
      }
    });
    const s = this._st('bunker_command_tunnel');
    if (s) s.collapsed = true;
    VENTS.forEach(([vx, vz]) => {
      const vy = this._gy(vx, vz) + 2;
      this.vfx?.spawnSpallCone?.(vx, vy, vz, 0, 1, 0, 1);
      this.vfx?.spawnFirePlume?.(vx, vy, vz, 1.4);
    });
  }

  _processCollapse(aff, bx, by, bz) {
    const collapsed = [];
    let detached = 0;

    aff.forEach((id) => {
      const s = this._st(id);
      if (!s) return;
      const tot = Math.max(1, s.initialCount || 1);
      const lost = (tot - (s.aliveCount || 0)) / tot;

      // Electrical Substation blackout trigger (>50% destroyed)
      if (id === 'urban_substation' && !this._blackout && lost > 0.5) {
        this._blackout = true;
        this.world?.setBlackout?.(true);
        this._props().forEach((p) => { if (p) p.lit = false; });
        this.world?.updateStreetPropInstances?.();
        this.vfx?.spawnArcFlash?.(s.center.x, s.center.y + 2.5, s.center.z);
      }

      // Timber/guard tower toppling
      if (TOWERS[id] && !this._toppled.has(id) && lost >= 0.28) {
        this._toppled.add(id);
        let dx = s.center.x - bx;
        let dz = s.center.z - bz;
        const l = Math.hypot(dx, dz);
        if (l < 0.1) { dx = 1; dz = 0; } else { dx /= l; dz /= l; }
        const px = s.center.x;
        const pz = s.center.z;
        const py = this._gy(px, pz);
        const items = [];
        s.elements.forEach((eid) => {
          const e = this._el(eid);
          if (e && e.alive && e.mesh) {
            items.push({
              elem: e,
              ox: e.pos.x - px, oy: e.pos.y - py, oz: e.pos.z - pz,
              rx: e.mesh.rotation.x, ry: e.mesh.rotation.y, rz: e.mesh.rotation.z
            });
          }
        });
        if (items.length) {
          this.toppleAnimations.push({ px, py, pz, dx, dz, angle: 0, omega: 0.2, max: 1.44, items });
        }
        if (!s.collapsed) { s.collapsed = true; collapsed.push(id); }
        return;
      }

      if (this._toppled.has(id) || this._pancaked.has(id)) return;
      const list = [];
      const map = new Map();
      const sup = new Map();
      const lvls = new Set();
      s.elements.forEach((eid) => {
        const e = this._el(eid);
        if (!e || !e.alive) return;
        list.push(e);
        map.set(e.id, e);
        const gy = e.grid ? e.grid.gy : 0;
        lvls.add(gy);
        if (LOAD[e.role]) sup.set(gy, (sup.get(gy) || 0) + 1);
      });
      if (!list.length) {
        if (!s.collapsed) { s.collapsed = true; collapsed.push(id); }
        return;
      }

      let bGy = Infinity;
      const init = this.floorInitialSupports.get(id);
      if (lvls.size >= 2 && init) {
        init.forEach((c, gy) => {
          if (c >= 2 && (sup.get(gy) || 0) < Math.ceil(c * 0.42) && gy < bGy) bGy = gy;
        });
      }

      // Pancake collapse (Parking Garage)
      if (bGy < Infinity && (s.pancakeCollapse || id === 'urban_parking_garage')) {
        this._pancaked.add(id);
        const by0 = this._gy(s.center.x, s.center.z);
        const items = [];
        list.forEach((e) => {
          const gy = e.grid ? e.grid.gy : 0;
          if (gy >= bGy) {
            items.push({ elem: e, y: e.pos.y, vy: 0, delay: (gy - bGy) * 0.18, ty: by0 + Math.max(0.35, gy * 0.55) });
          }
        });
        if (items.length) this.pancakeAnimations.push({ timer: 0, items });
        if (!s.collapsed) { s.collapsed = true; collapsed.push(id); }
        return;
      }

      // BFS anchor flood-fill
      const buck = new Set();
      const reach = new Set();
      const q = [];
      if (bGy < Infinity) list.forEach((e) => (e.grid ? e.grid.gy : 0) >= bGy && buck.add(e.id));
      list.forEach((e) => {
        if (!buck.has(e.id) && (e.anchored || e.underground || e.pos.y - e.size.y * 0.5 <= this._gy(e.pos.x, e.pos.z) + 0.6)) {
          reach.add(e.id);
          q.push(e);
        }
      });
      for (let h = 0; h < q.length; h++) {
        (q[h].neighbors || []).forEach((nid) => {
          if (!reach.has(nid) && !buck.has(nid) && map.has(nid)) {
            reach.add(nid);
            q.push(map.get(nid));
          }
        });
      }
      let here = 0;
      if (list.length > 1 || buck.size > 0) {
        list.forEach((e) => {
          if (!reach.has(e.id) && this._destroyEl(e, bx, by, bz, 3.2, 1, null)) {
            here++;
            detached++;
          }
        });
      }
      if (s.aliveCount === 0 || (lost > 0.72 && here > 0) || bGy < Infinity) {
        if (!s.collapsed) { s.collapsed = true; collapsed.push(id); }
      }
    });

    if (detached > 0) {
      this.occDirty = true;
      this.audio?.playCollapse?.(this._camDist(bx, by, bz), clamp(detached / 18, 0.3, 1.5));
    }
    return { collapsed, detached };
  }

  applyDetonation(detEvent) {
    const evt = detEvent || {};
    const x = Number(evt.x) || 0;
    const z = Number(evt.z) || 0;
    const y = evt.y !== undefined ? Number(evt.y) : this._gy(x, z);
    const yKt = Math.max(0, Number(evt.yieldKt) || 0);
    const nuc = !!evt.isNuclear || yKt > 0;
    const tnt = nuc ? Math.max(1, yKt * 1e6) : Math.max(0.01, Number(evt.tntKg) || 1);
    const hob = Number(evt.hobMeters) || 0;
    const buried = Number(evt.buriedDepth) || 0;
    const air = evt.isAirburst !== undefined ? !!evt.isAirburst : hob > 1;
    const dM = evt.durationMult !== undefined ? Number(evt.durationMult) : 1;
    const sM = evt.suctionMult !== undefined ? Number(evt.suctionMult) : 1;
    const ow = evt.occlusionWeight !== undefined ? Number(evt.occlusionWeight) : 1;
    const cM = evt.craterMult !== undefined ? Number(evt.craterMult) : 1;
    const inc = !!evt.isIncendiary || evt.weaponId === 'm825_wp';
    const c4 = evt.weaponId === 'm112_c4' || evt.weaponId === 'satchel_10kg';

    if (!evt.isSecondary || !this.lastDetEvent) {
      this.lastDetEvent = {
        weaponId: evt.weaponId || 'unknown',
        x, y, z, tntKg: tnt, yieldKt: yKt, isNuclear: nuc,
        hobMeters: hob, buriedDepth: buried, isAirburst: air,
        durationMult: dM, suctionMult: sM, occlusionWeight: ow, craterMult: cM
      };
    }

    // 1. Immediate thermal flash before shockwave
    if (nuc || inc) this._applyThermalFlash(x, y, z, yKt, air, inc, ow);

    // 2. Crater deformation & road fracturing
    const cr = BlastMath.estimateCrater(tnt, hob, buried, yKt);
    const cR = cr.radius * cM;
    const cD = cr.depth * cM;
    const cRim = cr.rimHeight * cM;
    const cSc = Math.min(cR * 1.45, cr.ejectaRadius * Math.max(0.9, cM));
    const glassed = !!cr.glassed;
    let actD = 0;
    let actDia = 0;
    let water = false;

    if (cR >= 0.35 && cD >= 0.04 && this.world?.applyCrater) {
      const res = this.world.applyCrater(x, z, cR, cD, cRim, cSc, { glassed }) || {};
      this.craterCount++;
      actD = res.actualDepth !== undefined ? res.actualDepth : cD;
      actDia = (res.maxRadius !== undefined ? res.maxRadius : cR) * 2;
      water = !!res.waterExposed;
      if (res.roadFractured) {
        const rf = typeof res.roadFractured === 'number' ? res.roadFractured : 1;
        this.roadsFractured += rf;
        this.vfx?.spawnAsphaltChunks?.(x, y + 0.3, z, Math.min(28, 8 + rf));
      }
      if (water) this.vfx?.spawnWaterBurst?.(x, y + 0.5, z);
    }

    // 3. Structural blast damage scaled by 3D LOS occlusion
    const maxR = nuc ? 1200 : Math.min(600, Math.max(10, BlastMath.radiusForOverpressure(tnt, 0.9, hob, 0) * 1.15));
    const mR2 = maxR * maxR;
    const gz = this._evalBlast(nuc, yKt, tnt, Math.max(0.5, hob || 0.5), 0, hob, { durationMult: dM, suctionMult: sM });
    let peakPso = gz.psoKpa;
    let peakImp = gz.isKpaMs;
    let destroyed = 0;
    let glass = 0;
    const aff = new Set();

    this._els().forEach((e) => {
      if (!e || !e.alive || e.underground || e.role === 'vehicle_proxy') return;
      const dx = e.pos.x - x;
      const dy = e.pos.y - y;
      const dz = e.pos.z - z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > mR2) return;
      const dist = Math.sqrt(d2);
      const oc = this.getOcclusionTransmittance(x, y + 0.5, z, e.pos.x, e.pos.y, e.pos.z, ow);
      const ev = this._evalBlast(nuc, yKt, tnt, dist, Math.hypot(dx, dz), hob, { durationMult: dM, suctionMult: sM, occlusionFactor: oc });
      if (ev.psoKpa > peakPso) peakPso = ev.psoKpa;
      if (ev.isKpaMs > peakImp) peakImp = ev.isKpaMs;

      let dmg = BlastMath.evaluateDamageFraction(ev.psoKpa, ev.isKpaMs, e.mat);
      if (inc && BlastMath.THRESHOLDS[e.mat]?.flammable && dist < 30) dmg = Math.max(dmg, 0.85);
      if (dmg < 0.08) return;

      e.hp = Math.max(0, e.hp - dmg * 0.92);
      if ((evt.isHesh || (c4 && dist < 4.5)) && (e.mat === 'concrete' || e.mat === 'rc_heavy' || e.mat === 'rha') && dist > 0.05) {
        this.vfx?.spawnSpallCone?.(
          e.pos.x + (dx / dist) * e.size.x * 0.5, e.pos.y, e.pos.z + (dz / dist) * e.size.z * 0.5,
          dx / dist, dy / dist, dz / dist, evt.isHesh ? 0.9 : 0.65
        );
      }
      if (e.hp <= 0.02 || dmg >= 1) {
        if (this._destroyEl(e, x, y, z, clamp(Math.sqrt(ev.psoKpa) * 1.45, 3, 28), e.mat === 'glass' ? 0 : (destroyed < 50 ? 2 : 1), aff)) {
          destroyed++;
          if (e.mat === 'glass') glass++;
        }
      } else {
        this.world?.updateElementVisual?.(e, this.heatmapEnabled);
        if ((e.mat === 'fuel' || e.mat === 'ammo' || e.cookoffGroup) && e.hp < 0.55) {
          this._scheduleCookoff(e, x, y, z);
        }
      }
    });

    // 4. Target Military Vehicles overpressure
    this._tvs().forEach((v) => {
      if (!v || v.destroyed) return;
      if (evt.isShapedCharge && evt.directHitVehicleId && v.id === evt.directHitVehicleId) return;
      const dx = v.x - x;
      const dy = v.y + 1 - y;
      const dz = v.z - z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > mR2) return;
      const oc = this.getOcclusionTransmittance(x, y + 0.5, z, v.x, v.y + 1.2, v.z, ow);
      const ev = this._evalBlast(nuc, yKt, tnt, Math.sqrt(d2), Math.hypot(dx, dz), hob, { durationMult: dM, suctionMult: sM, occlusionFactor: oc });
      const c = BlastMath.ARMOR_CLASSES[v.vehicleClass] || BlastMath.ARMOR_CLASSES.truck_mil;
      if (ev.psoKpa >= c.opKillKpa) {
        if (c.turretTossOnHullPen) this._tossTurret(v, x, z);
        else this._killVehicle(v, x, y, z);
      } else if (ev.psoKpa >= c.opKillKpa * 0.45) {
        v.hp = Math.max(0.1, v.hp - 0.35 * (ev.psoKpa / c.opKillKpa));
      }
    });

    // 5. Civilian Vehicles flip/crush/char/glass/cookoff
    let cDirty = false;
    this._civs().forEach((c) => {
      if (!c) return;
      const dx = c.x - x;
      const dy = c.y + 0.8 - y;
      const dz = c.z - z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > mR2) return;
      const oc = this.getOcclusionTransmittance(x, y + 0.5, z, c.x, c.y + 0.9, c.z, ow);
      const ev = this._evalBlast(nuc, yKt, tnt, Math.sqrt(d2) || 1, Math.hypot(dx, dz), hob, { durationMult: dM, suctionMult: sM, occlusionFactor: oc });
      if (ev.psoKpa < BlastMath.THRESHOLDS.glass.psoKpa) return;
      if (!c.glassBroken) { c.glassBroken = true; glass++; cDirty = true; }
      if (ev.psoKpa >= 8) {
        const inv = 1 / Math.max(1, Math.hypot(dx, dz));
        const imp = clamp(Math.sqrt(ev.psoKpa) * 1.4, 3, 26);
        c.vx = (c.vx || 0) + dx * inv * imp;
        c.vz = (c.vz || 0) + dz * inv * imp;
        c.vy = Math.max(c.vy || 0, clamp(imp * 0.55, 2.5, 16));
        c.avx = (c.avx || 0) + rnd(6);
        c.avy = (c.avy || 0) + rnd(5);
        c.avz = (c.avz || 0) + rnd(6);
        c.active = true;
        c.settled = false;
        cDirty = true;
      }
      if (ev.psoKpa >= 22 && !c.crushed) {
        c.crushed = c.charred = true;
        c.hp = 0;
        c.sy = Math.min(c.sy || 1, 0.72);
        this.carsDestroyed++;
        cDirty = true;
      }
      if (ev.psoKpa >= 40 && !c.cookedOff && !this._cookedCiv.has(c.id)) {
        this._cookedCiv.add(c.id);
        c.cookedOff = c.burning = true;
        this.cookoffQueue.push({
          timer: 0.35 + Math.random() * 0.5,
          x: c.x, y: c.y + 0.8, z: c.z,
          fx: x, fy: y, fz: z, tnt: 10, fuel: true
        });
        this.igniteFireAt(c.x, c.z, 1, 10);
      }
    });
    if (cDirty) this.world?.updateCivVehicleInstances?.();

    // 6. Trees wind-blast bend / strip / snap + wood splinters
    let tDirty = false;
    const tt = BlastMath.TREE_THRESHOLDS;
    let splintersSpawned = 0;
    this._trees().forEach((t) => {
      if (!t || t.snapped) return;
      const dx = t.x - x;
      const dy = t.y + 3 - y;
      const dz = t.z - z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > mR2) return;
      const h = Math.hypot(dx, dz) || 1;
      const oc = this.getOcclusionTransmittance(x, y + 0.5, z, t.x, t.y + 3, t.z, ow);
      const ev = this._evalBlast(nuc, yKt, tnt, Math.sqrt(d2), h, hob, { durationMult: dM, suctionMult: sM, occlusionFactor: oc });
      if (ev.psoKpa < tt.bendKpa) return;
      t.bendDirX = dx / h;
      t.bendDirZ = dz / h;
      if (ev.psoKpa >= tt.stripKpa) t.stripped = true;
      if (ev.psoKpa >= tt.snapKpa) {
        t.snapped = t.stripped = true;
        t.bendAngle = 1.48;
        t.hp = 0;
        this.treesSnapped++;
        if (splintersSpawned < 24) {
          this._spawnDebris(
            t.x, t.y + 2.8, t.z,
            (dx / h) * (8 + Math.random() * 8) + rnd(4),
            4 + Math.random() * 6,
            (dz / h) * (8 + Math.random() * 8) + rnd(4),
            0.25, 1.3, 0.25, 0x6b4d31, 6.5
          );
          splintersSpawned++;
        }
      } else {
        t.bendAngle = Math.max(t.bendAngle || 0, 0.25 + 0.7 * ((ev.psoKpa - tt.bendKpa) / (tt.snapKpa - tt.bendKpa)));
      }
      tDirty = true;
    });
    if (tDirty) this.world?.updateTreeInstances?.();

    // 7. Street props bending/snapping
    let pDirty = false;
    this._props().forEach((p) => {
      if (!p || p.snapped) return;
      const dx = p.x - x;
      const dz = p.z - z;
      const h = Math.hypot(dx, dz) || 1;
      const dist = Math.hypot(h, p.y + 2.5 - y);
      if (dist > maxR) return;
      const oc = this.getOcclusionTransmittance(x, y + 0.5, z, p.x, p.y + 2.5, p.z, ow);
      if (this._evalBlast(nuc, yKt, tnt, dist, h, hob, { durationMult: dM, suctionMult: sM, occlusionFactor: oc }).psoKpa >= 18) {
        p.snapped = true;
        p.lit = false;
        p.tiltX = (dz / h) * 1.42;
        p.tiltZ = -(dx / h) * 1.42;
        pDirty = true;
      }
    });
    if (pDirty) this.world?.updateStreetPropInstances?.();

    // 8. Check buried bunker defeat + structural collapses
    this._checkTunnelDefeat(x, y, z, evt, actD, aff);
    if (destroyed > 0 || this._tunnelHit) this.occDirty = true;
    const col = this._processCollapse(aff, x, y, z);
    destroyed += col.detached;
    if (this.occDirty) this.rebuildOcclusion();

    // Refresh probe readings
    this.probes.forEach((p) => {
      p.reading = this._probeReading(p, this.lastDetEvent);
    });

    // 9. Spawn VFX & Audio
    const cDist = this._camDist(x, y, z);
    if (nuc) this.audio?.playNuclearDetonation?.(yKt, cDist);
    else this.audio?.playDetonation?.(tnt, cDist, { isAirburst: air, isThermobaric: evt.weaponId === 'foab', isSubterranean: buried > 0.5 });
    if (glass > 0) this.audio?.playGlassShatter?.(cDist);

    const vfxEvt = {
      weaponId: evt.weaponId, x, y, z, tntKg: tnt, yieldKt: yKt, isNuclear: nuc,
      hobMeters: hob, buriedDepth: buried, isAirburst: air, isThermobaric: evt.weaponId === 'foab',
      isSecondary: !!evt.isSecondary,
      craterRadius: cR, waterExposed: water, glassed, durationMult: dM, suctionMult: sM,
      fireballRadiusM: gz.fireballRadiusM || 0
    };
    if (nuc) this.vfx?.spawnNuclearDetonation?.(vfxEvt);
    else this.vfx?.spawnDetonation?.(vfxEvt);

    if (cSc >= 1.5 || nuc) {
      this.vfx?.spawnScorchDecal?.(x, z, nuc ? Math.max(18, (gz.fireballRadiusM || 18) * 1.1) : cSc, glassed);
    }

    return {
      peakPsoKpa: peakPso,
      peakImpulseKpaMs: peakImp,
      craterDiameter: actDia,
      craterDepth: actD,
      destroyedCount: destroyed,
      collapsedStructures: col.collapsed,
      audioDelayAtCam: cDist / BlastMath.SPEED_OF_SOUND,
      thermalFluenceAtCam: nuc ? BlastMath.evaluateThermal(yKt, Math.max(1, cDist), air).fluenceCalCm2 : 0,
      glassed
    };
  }

  applyDirectImpact(impact) {
    const imp = impact || {};
    const x = Number(imp.x) || 0;
    const y = Number(imp.y) || 0;
    const z = Number(imp.z) || 0;
    const dl = Math.hypot(imp.dirX || 0, imp.dirY || 0, imp.dirZ || 0) || 1;
    const dx = (imp.dirX || 0) / dl;
    const dy = (imp.dirY || 0) / dl;
    const dz = (imp.dirZ || 1) / dl;
    const penMm = Number(imp.penMm) || 0;
    const hesh = !!imp.isHesh;
    const mode = imp.penMode || (hesh ? 'hesh' : imp.isShapedCharge ? 'ce' : 'ke');
    const tnt = Number(imp.tntKg) || 0;
    const cDist = this._camDist(x, y, z);

    const detAfter = () =>
      tnt > 0.02
        ? this.applyDetonation({
          weaponId: imp.weaponId || 'direct_hit',
          x, y, z, tntKg: tnt, hobMeters: 0,
          isShapedCharge: !!imp.isShapedCharge, isHesh: hesh, penMm
        })
        : null;

    for (const v of this._tvs()) {
      if (!v) continue;
      const hitT = imp.mesh && (imp.mesh === v.turretGroup || imp.mesh.parent === v.turretGroup);
      const match =
        (imp.vehicleId && v.id === imp.vehicleId) ||
        hitT ||
        (imp.mesh && (imp.mesh === v.hullGroup || imp.mesh.parent === v.hullGroup)) ||
        (Math.hypot(v.x - x, v.z - z) <= 4.4 && Math.abs(v.y + 1.4 - y) <= 2.9);
      if (!match) continue;

      let facing = 'front';
      let ang = 0;
      if (dy < -0.62) {
        facing = 'top';
        ang = Math.acos(clamp(-dy, 0, 1));
      } else {
        const yw = Number(v.yawRad) || 0;
        const dot = -(Math.cos(yw) * dx - Math.sin(yw) * dz) / Math.max(1e-4, Math.hypot(dx, dz));
        facing = dot > 0.65 ? 'front' : dot < -0.65 ? 'rear' : 'side';
        ang = Math.acos(clamp(facing === 'side' ? Math.sqrt(Math.max(0, 1 - dot * dot)) : Math.abs(dot), 0, 1));
      }

      const vr = BlastMath.checkVehiclePenetration(
        v.vehicleClass,
        imp.facing || facing,
        imp.angleRad !== undefined ? imp.angleRad : ang,
        penMm,
        mode,
        imp.isHull !== undefined ? imp.isHull : (!hitT && y - v.y < 1.9)
      );
      let out = vr.outcome;
      if (out === 'no_pen') {
        this.vfx?.spawnSpallCone?.(x, y, z, -dx * 0.6, 0.7, -dz * 0.6, 0.3);
        this.audio?.playArmorRicochet?.(cDist);
      } else {
        this.vfx?.spawnSpallCone?.(x + dx * 2.2, y + dy * 0.4, z + dz * 2.2, dx, dy, dz, vr.spallSeverity);
        this.audio?.playArmorPenetration?.(cDist);
        v.hp = Math.max(0, v.hp - (out === 'partial_pen' ? 0.35 : 0.85));
        if (out === 'turret_toss' || (v.hp <= 0 && BlastMath.ARMOR_CLASSES[v.vehicleClass]?.turretTossOnHullPen)) {
          this._tossTurret(v, x - dx * 5, z - dz * 5);
          out = 'turret_toss';
        } else if (v.hp <= 0) {
          this._killVehicle(v, x, y, z);
          out = 'catastrophic_kill';
        }
      }
      return { hitVehicleId: v.id, hitElementId: null, penetrated: vr.ratio >= 1, ratio: vr.ratio, spallSeverity: vr.spallSeverity, outcome: out, detonation: detAfter() };
    }

    // Check civilian vehicles
    for (const c of this._civs()) {
      if (!c || Math.hypot(c.x - x, c.z - z) > 3.2 || Math.abs(c.y + 0.9 - y) > 2.3) continue;
      if (!c.crushed) this.carsDestroyed++;
      c.crushed = c.charred = c.glassBroken = c.burning = true;
      c.hp = 0;
      c.active = true;
      c.settled = false;
      c.vx = (c.vx || 0) + dx * 8;
      c.vy = (c.vy || 0) + 4;
      c.vz = (c.vz || 0) + dz * 8;
      this.world?.updateCivVehicleInstances?.();
      this.audio?.playArmorPenetration?.(cDist);
      this.igniteFireAt(c.x, c.z, 1, 8);
      return { hitCivId: c.id, hitElementId: null, penetrated: true, ratio: 10, spallSeverity: 0.7, outcome: 'catastrophic_kill', detonation: detAfter() };
    }

    // Check structural element / armor plate / pillbox
    const els = this._els();
    let elem = imp.element || (imp.elementId !== undefined && imp.elementId !== null ? this._el(imp.elementId) : null);
    if (!elem && imp.mesh) elem = els.find((e) => e && e.alive && e.mesh === imp.mesh) || null;
    if (!elem) {
      let best = 2.5;
      els.forEach((e) => {
        if (!e || !e.alive || e.role === 'vehicle_proxy') return;
        const d = Math.hypot(e.pos.x - x, e.pos.y - y, e.pos.z - z) - Math.max(e.size.x, e.size.y, e.size.z) * 0.45;
        if (d < best) { best = d; elem = e; }
      });
    }

    const aff = new Set();
    let pr = { penetrated: false, ratio: 0, spallSeverity: 0, outcome: 'no_pen' };
    if (elem && elem.alive) {
      const vc = PLATES[elem.structureId] || (elem.structureId === 'armor_pillbox' ? 'pillbox_rc' : null);
      if (vc || elem.losThicknessMm > 0 || elem.mat === 'rha' || elem.role === 'armor') {
        if (vc) {
          const vr = BlastMath.checkVehiclePenetration(vc, 'front', 0, penMm, mode, true);
          pr = { penetrated: vr.ratio >= 1, ratio: vr.ratio, spallSeverity: vr.spallSeverity, outcome: vr.outcome };
        } else {
          const ar = BlastMath.checkArmorPenetration(elem.losThicknessMm || 200, penMm);
          pr = { ...ar, outcome: ar.penetrated ? 'pen' : ar.ratio >= 0.85 ? 'partial_pen' : 'no_pen' };
        }
        if (pr.penetrated || hesh || pr.outcome === 'partial_pen') {
          const ex = Math.max(elem.size.x, elem.size.z) * 0.6 + 0.3;
          this.vfx?.spawnSpallCone?.(x + dx * ex, y + dy * 0.3, z + dz * ex, dx, dy, dz, hesh ? 0.95 : pr.spallSeverity);
          this.audio?.playArmorPenetration?.(cDist);
          elem.hp = Math.max(0, elem.hp - (pr.penetrated ? 0.65 : 0.35));
          if (elem.hp <= 0.05) {
            this._destroyEl(elem, x - dx * 2, y - dy * 2, z - dz * 2, 12, 3, aff);
            pr.outcome = 'catastrophic_kill';
          } else {
            this.world?.updateElementVisual?.(elem, this.heatmapEnabled);
          }
        } else {
          this.vfx?.spawnSpallCone?.(x, y, z, -dx * 0.6, 0.7, -dz * 0.6, 0.3);
          this.audio?.playArmorRicochet?.(cDist);
          elem.hp = Math.max(0.05, elem.hp - 0.1 * pr.ratio);
        }
      } else {
        elem.hp = Math.max(0, elem.hp - (penMm > 50 ? 1 : Math.max(0.45, penMm / 100)));
        if (elem.hp <= 0.05) this._destroyEl(elem, x - dx * 1.5, y - dy * 1.5, z - dz * 1.5, 9, 2, aff);
        else this.world?.updateElementVisual?.(elem, this.heatmapEnabled);
      }
    }
    if (aff.size) {
      this.occDirty = true;
      this._processCollapse(aff, x, y, z);
      this.rebuildOcclusion();
    }
    return { hitElementId: elem ? elem.id : null, penetrated: pr.penetrated, ratio: pr.ratio, spallSeverity: pr.spallSeverity, outcome: pr.outcome, detonation: detAfter() };
  }

  _probeReading(p, det) {
    const tt = BlastMath.TREE_THRESHOLDS;
    const vO = (k, pso) => {
      const c = BlastMath.ARMOR_CLASSES[k];
      return pso >= c.opKillKpa ? (c.turretTossOnHullPen ? 'TURRET_TOSS' : 'KILL') : pso >= c.opKillKpa * 0.5 ? 'DAMAGED' : 'INTACT';
    };
    if (!det) {
      return {
        id: p.id, x: p.x, y: p.y, z: p.z, range: 0, slantRange: 0, Z: 0, occlusionFactor: 1,
        psoKpa: 0, prKpa: 0, isKpaMs: 0, taSec: 0, tdSec: 0, pNegKpa: 0, tNegSec: 0,
        thermalFluenceCalCm2: 0, model: 'swisdak_1994',
        outcomes: BlastMath.predictMaterialOutcomes(0, 0),
        treeOutcome: 'INTACT',
        vehicleOutcomes: { mbt_m1a2: 'INTACT', mbt_t72: 'INTACT', ifv_bmp: 'INTACT', civ_vehicle: 'INTACT' },
        waveform: BlastMath.buildWaveform({}, 64)
      };
    }
    const h = Math.hypot(p.x - det.x, p.z - det.z);
    const s = Math.hypot(h, p.y + 1.1 - det.y);
    const oc = this.getOcclusionTransmittance(det.x, det.y + 0.5, det.z, p.x, p.y + 1.1, p.z, det.occlusionWeight !== undefined ? det.occlusionWeight : 1);
    const r = this._evalBlast(det.isNuclear || det.yieldKt > 0, det.yieldKt, det.tntKg, Math.max(0.2, s), h, det.hobMeters || 0, {
      durationMult: det.durationMult || 1,
      suctionMult: det.suctionMult || 1,
      occlusionFactor: oc
    });
    const Q = r.thermalFluenceCalCm2 || 0;
    return {
      id: p.id, x: p.x, y: p.y, z: p.z, range: s, slantRange: s, horizRange: h, Z: r.Z, occlusionFactor: oc,
      psoKpa: r.psoKpa, prKpa: r.prKpa, isKpaMs: r.isKpaMs, taSec: r.taSec, tdSec: r.tdSec, pNegKpa: r.pNegKpa, tNegSec: r.tNegSec,
      thermalFluenceCalCm2: Q, model: r.model,
      outcomes: BlastMath.predictMaterialOutcomes(r.psoKpa, r.isKpaMs),
      treeOutcome: r.psoKpa >= tt.snapKpa ? 'SNAP' : Q >= tt.igniteCalCm2 ? 'IGNITE' : r.psoKpa >= tt.stripKpa ? 'STRIP' : r.psoKpa >= tt.bendKpa ? 'BEND' : Q >= tt.scorchCalCm2 ? 'SCORCH' : 'INTACT',
      vehicleOutcomes: {
        mbt_m1a2: vO('mbt_m1a2', r.psoKpa),
        mbt_t72: vO('mbt_t72', r.psoKpa),
        ifv_bmp: vO('ifv_bmp', r.psoKpa),
        civ_vehicle: vO('civ_vehicle', r.psoKpa)
      },
      waveform: BlastMath.buildWaveform(r, 64)
    };
  }

  placeProbe(x, z, lastDet) {
    if (lastDet) this.lastDetEvent = lastDet;
    const px = Number(x) || 0;
    const pz = Number(z) || 0;
    const py = this._gy(px, pz);

    if (this.probes.length >= MAX_PRB) {
      const old = this.probes.shift();
      if (old?.mesh && this.probeGroup) this.probeGroup.remove(old.mesh);
    }

    const mesh = new THREE.Group();
    [[0, 0, 0.08, 0], [1, 1, 1.28, 0], [2, 1, 2.55, 0], [3, 2, 0.09, -Math.PI / 2]].forEach(([gi, mi, yy, rx]) => {
      const m = new THREE.Mesh(this._pGeos[gi], this._pMats[mi]);
      m.position.y = yy;
      if (rx) m.rotation.x = rx;
      mesh.add(m);
    });
    mesh.position.set(px, py, pz);
    this.probeGroup.add(mesh);

    const p = { id: Date.now() + Math.floor(Math.random() * 1000), x: px, y: py, z: pz, mesh, reading: null };
    p.reading = this._probeReading(p, this.lastDetEvent);
    this.probes.push(p);
    this.audio?.playProbeClick?.();
    return p.reading;
  }

  clearProbes() {
    this.probes.forEach((p) => p.mesh && this.probeGroup.remove(p.mesh));
    this.probes.length = 0;
  }

  getProbes() {
    return this.probes.map((p) => p.reading);
  }

  _stepBody(b, dt, halfY, bounceDamp) {
    b.vy -= G * dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.z += b.vz * dt;
    b.rx = (b.rx || 0) + (b.avx || 0) * dt;
    b.ry = (b.ry || 0) + (b.avy || 0) * dt;
    b.rz = (b.rz || 0) + (b.avz || 0) * dt;
    const gy = this._gy(b.x, b.z);
    if (b.y - halfY < gy) {
      b.y = gy + halfY;
      if (Math.abs(b.vy) > 1.8) {
        b.vy = -b.vy * bounceDamp;
        b.vx *= 0.58;
        b.vz *= 0.58;
        b.avx *= 0.55;
        b.avy *= 0.55;
        b.avz *= 0.55;
      } else {
        b.vy = 0;
        b.vx *= 0.35;
        b.vz *= 0.35;
        b.avx *= 0.3;
        b.avy *= 0.3;
        b.avz *= 0.3;
        if (Math.hypot(b.vx, b.vz) < 0.3) b.settled = true;
      }
    }
  }

  update(dt) {
    const sDt = clamp(Number(dt) || 0, 0, 0.1);
    if (sDt <= 0) return;

    // 1. Debris rigid-body pool
    let act = 0;
    let dirty = false;
    const cap = this.maxDebris;
    for (let i = 0; i < cap; i++) {
      const d = this.debrisPool[i];
      if (!d.active) continue;
      if ((d.life += sDt) >= d.maxLife) {
        d.active = false;
        this._hideDebris(i);
        dirty = true;
        continue;
      }
      act++;
      if (!d.settled) {
        const dr = Math.exp(-0.22 * sDt);
        d.vx *= dr;
        d.vz *= dr;
        this._stepBody(d, sDt, d.sy * 0.5, 0.34);
      }
      const f = d.life > d.maxLife - 1.5 ? Math.max(0.01, (d.maxLife - d.life) / 1.5) : 1;
      this._dm.position.set(d.x, d.y, d.z);
      this._dm.rotation.set(d.rx, d.ry, d.rz);
      this._dm.scale.set(d.sx * f, d.sy * f, d.sz * f);
      this._dm.updateMatrix();
      this.debrisMesh.setMatrixAt(i, this._dm.matrix);
      dirty = true;
    }
    this.activeDebrisCount = act;
    if (dirty && this.debrisMesh) {
      this.debrisMesh.count = cap;
      this.debrisMesh.instanceMatrix.needsUpdate = true;
    }

    // 2. T-72 detached turret toss physics
    this.tossedTurrets.forEach((t) => {
      if (t.settled) return;
      this._stepBody(t, sDt, 0.5, 0.28);
      if (t.obj?.position) t.obj.position.set(t.x, t.y, t.z);
      if (t.obj?.rotation) t.obj.rotation.set(t.rx, t.ry, t.rz);
      if ((t.ft -= sDt) <= 0) {
        t.ft = 0.08;
        this.vfx?.spawnTurretTossFire?.(t.x, t.y, t.z);
      }
    });

    // 3. Flipped civilian vehicles physics
    let cDirty = false;
    this._civs().forEach((c) => {
      if (c && c.active && !c.settled) {
        this._stepBody(c, sDt, 0, 0.28);
        if (c.settled) c.active = false;
        cDirty = true;
      }
    });
    if (cDirty) this.world?.updateCivVehicleInstances?.();

    // 4. Sequential cook-off chain queue
    for (let i = this.cookoffQueue.length - 1; i >= 0; i--) {
      const c = this.cookoffQueue[i];
      if ((c.timer -= sDt) > 0) continue;
      this.cookoffQueue.splice(i, 1);
      this.audio?.playCookoffPop?.(this._camDist(c.x, c.y, c.z));
      const el = c.eid !== undefined ? this._el(c.eid) : null;
      if (el && el.alive) {
        this._destroyEl(el, c.x, c.y, c.z, 10, 2, null);
        this.occDirty = true;
      }
      this.igniteFireAt(c.x, c.z, 1.2, 12);
      this.applyDetonation({
        weaponId: c.fuel ? 'cookoff_fuel' : 'cookoff_ammo',
        isSecondary: true,
        x: c.x, y: c.y, z: c.z,
        tntKg: c.tnt, hobMeters: 0,
        durationMult: c.fuel ? 1.4 : 1,
        suctionMult: c.fuel ? 1.3 : 1,
        occlusionWeight: 1, craterMult: 0.45
      });
    }

    // 5. Tower topple animations
    for (let i = this.toppleAnimations.length - 1; i >= 0; i--) {
      const t = this.toppleAnimations[i];
      t.omega += 1.45 * sDt;
      t.angle += t.omega * sDt;
      const ca = Math.cos(t.angle);
      const sa = Math.sin(t.angle);
      const ax = -t.dz;
      const az = t.dx;
      t.items.forEach((it) => {
        const e = it.elem;
        if (!e || !e.alive || !e.mesh) return;
        const r = it.ox * t.dx + it.oz * t.dz;
        const l = it.ox * ax + it.oz * az;
        e.pos.x = t.px + (r * ca + it.oy * sa) * t.dx + l * ax;
        e.pos.y = t.py + (-r * sa + it.oy * ca);
        e.pos.z = t.pz + (r * ca + it.oy * sa) * t.dz + l * az;
        e.mesh.position.set(e.pos.x, e.pos.y, e.pos.z);
        e.mesh.rotation.set(it.rx + t.dz * t.angle, it.ry, it.rz - t.dx * t.angle);
      });
      if (t.angle >= t.max) {
        this.toppleAnimations.splice(i, 1);
        const ix = t.px + t.dx * 12;
        const iz = t.pz + t.dz * 12;
        const iy = this._gy(ix, iz);
        t.items.forEach((it) => this._destroyEl(it.elem, ix, iy, iz, 6.5, 2, null));
        this.occDirty = true;
        this.audio?.playCollapse?.(this._camDist(ix, iy, iz), 1.1);
      }
    }

    // 6. Pancake collapse animations (Parking Garage)
    for (let i = this.pancakeAnimations.length - 1; i >= 0; i--) {
      const p = this.pancakeAnimations[i];
      p.timer += sDt;
      let done = true;
      p.items.forEach((it, j) => {
        const e = it.elem;
        if (!e || !e.alive) return;
        if (p.timer < it.delay) { done = false; return; }
        if (it.y > it.ty) {
          it.vy -= G * 1.15 * sDt;
          it.y = Math.max(it.ty, it.y + it.vy * sDt);
          e.pos.y = it.y;
          if (e.mesh?.position) e.mesh.position.y = it.y;
          if (it.y > it.ty) done = false;
          else if (j % 6 === 0) this.vfx?.spawnFirePlume?.(e.pos.x, e.pos.y, e.pos.z, 0.5);
        }
      });
      if (done) {
        this.pancakeAnimations.splice(i, 1);
        p.items.forEach((it) => it.elem?.alive && it.elem.role !== 'slab' && this._destroyEl(it.elem, it.elem.pos.x, it.elem.pos.y, it.elem.pos.z, 3, 0, null));
        this.occDirty = true;
        const f0 = p.items[0]?.elem;
        if (f0) this.audio?.playCollapse?.(this._camDist(f0.pos.x, 4, f0.pos.z), 1.4);
      }
    }

    // 7. 2D Fire Propagation Grid tick
    if ((this.fireTimer += sDt) >= F_TICK) {
      const st = this.fireTimer;
      this.fireTimer = 0;
      const spread = [];
      let bn = 0;
      let em = 0;
      const fb = this.fireBurning;
      const fd = this.fireBurned;
      const ft = this.fireBurnTime;
      const fh = this.fireHeat;
      const ff = this.fireFuel;
      for (let iz = 0; iz < F_N; iz++) {
        for (let ix = 0; ix < F_N; ix++) {
          const i = iz * F_N + ix;
          if (!fb[i]) continue;
          bn++;
          if ((ft[i] += st) >= F_END) { fb[i] = 0; fd[i] = 1; fh[i] = 0; continue; }
          if (em < this.maxFireEmitters && ((i + Math.floor(ft[i] * 2)) & 1) === 0) {
            const cx = F_MIN + (ix + 0.5) * F_C;
            const cz = F_MIN + (iz + 0.5) * F_C;
            this.vfx?.spawnFirePlume?.(cx, this._gy(cx, cz) + 0.6, cz, Math.min(1.5, 0.6 + ff[i] * 0.25));
            em++;
          }
          const a = st * (0.45 + 0.18 * fh[i]);
          if (ix > 0) spread.push(i - 1, a);
          if (ix < F_N - 1) spread.push(i + 1, a);
          if (iz > 0) spread.push(i - F_N, a);
          if (iz < F_N - 1) spread.push(i + F_N, a);
        }
      }
      for (let i = 0; i < spread.length; i += 2) {
        const k = spread[i];
        if (!fb[k] && !fd[k] && ff[k] >= 0.35 && (fh[k] += spread[i + 1]) >= 1) fb[k] = 1;
      }
      if (bn > 0) {
        if ((this.fireCrackleTimer += st) >= 1.1) {
          this.fireCrackleTimer = 0;
          this.audio?.playFireCrackle?.(clamp(bn / 20, 0.2, 1));
        }
        let td = false;
        this._trees().forEach((t) => {
          if (t && !t.burning && !t.snapped) {
            const k = this._fIdx(t.x, t.z);
            if (k >= 0 && fb[k]) {
              t.scorched = t.burning = true;
              t.burnTimer = 0;
              td = true;
            }
          }
        });
        if (td) this.world?.updateTreeInstances?.();
      }
    }
  }

  getFireStats() {
    let burningCells = 0;
    let burnedCells = 0;
    for (let i = 0; i < this.fireBurning.length; i++) {
      if (this.fireBurning[i]) burningCells++;
      else if (this.fireBurned[i]) burnedCells++;
    }
    return { burningCells, burnedCells };
  }

  getForestStats() {
    return this.world?.getForestData ? this.world.getForestData().getStats() : { total: 0, intact: 0, scorched: 0, stripped: 0, bent: 0, snapped: 0, burning: 0 };
  }

  getVehicleStates() {
    const out = [];
    this._tvs().forEach((v) => v && out.push({
      id: v.id, kind: 'military', vehicleClass: v.vehicleClass,
      x: v.x, y: v.y, z: v.z, hp: v.hp, alive: v.alive,
      destroyed: v.destroyed, turretTossed: !!v.turretTossed, burning: !!v.burning,
      turretPos: v.turretGroup ? [v.turretGroup.position.x, v.turretGroup.position.y, v.turretGroup.position.z] : null
    }));
    this._civs().forEach((c) => c && out.push({
      id: c.id, kind: c.kind || 'civ', vehicleClass: 'civ_vehicle',
      x: c.x, y: c.y, z: c.z, hp: c.hp, alive: !c.crushed && c.hp > 0,
      crushed: !!c.crushed, charred: !!c.charred, glassBroken: !!c.glassBroken,
      burning: !!c.burning, cookedOff: !!c.cookedOff
    }));
    return out;
  }

  getActiveDebrisCount() {
    return this.activeDebrisCount;
  }

  getStats() {
    const els = this._els();
    let totalElements = 0;
    let destroyedElements = 0;
    for (let i = 0; i < els.length; i++) {
      const e = els[i];
      if (!e || e.role === 'vehicle_proxy') continue;
      totalElements++;
      if (!e.alive) destroyedElements++;
    }
    let totalStructures = 0;
    let collapsedCount = 0;
    const st = this.world?.structures;
    if (st) {
      const fn = (s) => { if (s) { totalStructures++; if (s.collapsed) collapsedCount++; } };
      if (typeof st.forEach === 'function') st.forEach(fn);
      else Object.keys(st).forEach((k) => fn(st[k]));
    }
    return {
      destroyedElements,
      totalElements,
      pctDestroyed: totalElements ? (destroyedElements / totalElements) * 100 : 0,
      collapsedCount,
      totalStructures,
      activeDebris: this.activeDebrisCount,
      activeCookoffs: this.cookoffQueue.length,
      craterCount: this.craterCount,
      burningCells: this.getFireStats().burningCells,
      treesSnapped: this.treesSnapped,
      carsDestroyed: this.carsDestroyed,
      turretsTossed: this.turretsTossed,
      roadsFractured: this.roadsFractured
    };
  }

  reset() {
    for (let i = 0; i < MAX_DEB_CAP; i++) {
      this.debrisPool[i].active = false;
      this.debrisPool[i].settled = false;
      this._hideDebris(i);
    }
    if (this.debrisMesh) this.debrisMesh.instanceMatrix.needsUpdate = true;
    this.activeDebrisCount = 0;
    this.debrisCursor = 0;

    // Re-attach tossed turrets cleanly
    this.tossedTurrets.forEach((t) => {
      if (!t.obj) return;
      for (const [id, orig] of this._turretOrigins.entries()) {
        const v = this._tvs().find((vv) => vv.id === id);
        if (v && v.turretGroup === t.obj) {
          if (orig.parent && t.obj.parent !== orig.parent) orig.parent.add(t.obj);
          t.obj.position.set(orig.px, orig.py, orig.pz);
          t.obj.rotation.set(orig.rx, orig.ry, orig.rz);
          t.obj.visible = orig.vis;
        }
      }
    });
    this.tossedTurrets.length = 0;
    this.cookoffQueue.length = 0;
    this.toppleAnimations.length = 0;
    this.pancakeAnimations.length = 0;
    this._toppled.clear();
    this._pancaked.clear();
    this._cookSet.clear();
    this._cookedTV.clear();
    this._cookedCiv.clear();
    this._blackout = false;
    this._tunnelHit = false;
    this.lastDetEvent = null;
    this.craterCount = 0;
    this.roadsFractured = 0;
    this.treesSnapped = 0;
    this.carsDestroyed = 0;
    this.turretsTossed = 0;
    this.clearProbes();
    this._seedFuel();
    this.occDirty = true;
    this.rebuildOcclusion();
  }

  dispose() {
    this.clearProbes();
    if (this.debrisMesh) {
      if (this.debrisMesh.parent) this.debrisMesh.parent.remove(this.debrisMesh);
      this.debrisMesh.geometry.dispose();
      this.debrisMesh.material.dispose();
    }
    this._pGeos.forEach((g) => g.dispose());
    this._pMats.forEach((m) => m.dispose());
    this._pGeos.length = 0;
    this._pMats.length = 0;
    if (this.probeGroup?.parent) this.probeGroup.parent.remove(this.probeGroup);
  }
}
