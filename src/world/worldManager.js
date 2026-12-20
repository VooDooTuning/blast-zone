/* Blast Zone v4 — WorldManager (1 km Proving Ground Orchestrator) */
import * as THREE from 'three';
import { Terrain, ZONE_PRESETS } from './terrain.js';
import { buildUrbanDistrict } from './urban.js';
import { buildArmorBay } from './armorBay.js';
import { buildBunkerCompound } from './bunker.js';
import { buildForest } from './forest.js';

const C_INTACT = new THREE.Color(0x2ecc71);
const C_DMG = new THREE.Color(0xf39c12);
const C_CRIT = new THREE.Color(0xe74c3c);

export class WorldManager {
  constructor(scene, textureLib, qualityConfig) {
    this.scene = scene;
    this.textureLib = textureLib;
    this.qualityConfig = qualityConfig || {};

    this.elements = [];
    this.structures = new Map();
    this.targetVehicles = [];
    this.civVehicles = [];
    this.civPool = null;
    this.turret = null;
    this.radarDish = null;
    this.heatmapEnabled = false;
    this.blackout = false;

    this.structuresGroup = new THREE.Group();
    this.structuresGroup.name = 'proving_ground_structures';
    this.scene.add(this.structuresGroup);

    this._unitBox = new THREE.BoxGeometry(1, 1, 1);
    this._ownedGeoms = [this._unitBox];
    this._ownedMats = [];
    this._raycastMeshes = [];
    this._matCache = new Map();
    this._litWindowElements = [];

    // 1. Build Terrain & Deformable Roads
    this.terrain = new Terrain(scene, textureLib, this.qualityConfig);

    // Builder context shared by all 4 districts
    const ctx = {
      getHeight: (x, z) => this.getTerrainHeight(x, z),
      registerStructure: (id, meta) => this._registerStructure(id, meta),
      addElement: (spec) => this._addElement(spec),
      elements: this.elements,
      structures: this.structures
    };

    // 2. Build 4 Themed Districts
    this.urban = buildUrbanDistrict(scene, ctx, textureLib);
    this.armorBay = buildArmorBay(scene, ctx, textureLib);
    this.bunker = buildBunkerCompound(scene, ctx, textureLib);
    this.forest = buildForest(scene, ctx, textureLib);

    // Expose key references directly on WorldManager
    this.turret = this.armorBay.turret;
    this.radarDish = this.bunker.radarDish;
    this.civPool = this.urban.civPool;
    this.civVehicles = this.urban.civVehicles;
    this.targetVehicles = [
      ...this.armorBay.targetVehicles,
      ...this.bunker.targetVehicles
    ];

    // Precompute structural element neighbor graph for BFS floor collapse
    this._computeAllNeighbors();
    this._refreshRaycastMeshes();
    this.setQuality(this.qualityConfig);
  }

  _getElementMaterial(texKey, matType, colorHex, isWindow = false) {
    const key = `${texKey || matType}_${colorHex || 0}_${isWindow ? 'w' : 's'}`;
    if (this._matCache.has(key)) return this._matCache.get(key);

    let mat;
    const isGlass = matType === 'glass' || texKey === 'glass';
    const isSteel = matType === 'steel' || texKey === 'steel_dark' || matType === 'rha';
    const overrides = {
      color: colorHex !== undefined ? colorHex : 0xffffff,
      roughness: isGlass ? 0.12 : isSteel ? 0.45 : 0.86,
      metalness: isGlass ? 0.35 : isSteel ? 0.68 : 0.06
    };
    if (isGlass) {
      overrides.transparent = true;
      overrides.opacity = 0.62;
    }

    if (this.textureLib && typeof this.textureLib.getMaterial === 'function') {
      const base = this.textureLib.getMaterial(texKey || 'concrete_facade', overrides);
      mat = base.clone ? base.clone() : base;
      if (colorHex !== undefined && mat.color) mat.color.setHex(colorHex);
      if (isGlass) {
        mat.transparent = true;
        mat.opacity = 0.62;
        mat.roughness = 0.12;
        mat.metalness = 0.35;
      }
      if (isWindow && mat.emissive) {
        mat.emissive.setHex(0xffe0a8);
        mat.emissiveIntensity = 0.18;
      }
    } else {
      mat = new THREE.MeshStandardMaterial({
        ...overrides,
        emissive: isWindow ? 0xffe0a8 : 0x000000,
        emissiveIntensity: isWindow ? 0.18 : 0
      });
    }

    this._ownedMats.push(mat);
    this._matCache.set(key, mat);
    return mat;
  }

  _registerStructure(id, meta) {
    this.structures.set(id, {
      id,
      name: meta.name || id,
      zone: meta.zone || 'urban',
      center: meta.center || { x: 0, y: 0, z: 0 },
      elements: [],
      initialCount: 0,
      aliveCount: 0,
      collapsed: false,
      pancakeCollapse: !!meta.pancakeCollapse,
      undergroundDepthM: meta.undergroundDepthM || 0,
      bursterSlabM: meta.bursterSlabM || 0,
      overburdenM: meta.overburdenM || 0,
      vehicleClass: meta.vehicleClass || null,
      facingYawRad: meta.facingYawRad || 0
    });
  }

  _addElement(spec) {
    const id = this.elements.length;
    const isWindow = !!spec.isWindow;
    const mat = this._getElementMaterial(spec.texKey, spec.mat, spec.color, isWindow);
    const useCustomGeo = !!spec.geometry;
    const geo = useCustomGeo ? spec.geometry : this._unitBox;

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(spec.x, spec.y, spec.z);
    if (!useCustomGeo) {
      mesh.scale.set(spec.sx, spec.sy, spec.sz);
    }
    if (spec.rotX) mesh.rotation.x = spec.rotX;
    if (spec.rotY) mesh.rotation.y = spec.rotY;
    if (spec.rotZ) mesh.rotation.z = spec.rotZ;

    const visible = spec.visible !== false;
    mesh.visible = visible;
    mesh.castShadow = visible && spec.mat !== 'glass';
    mesh.receiveShadow = visible;
    mesh.userData.elementId = id;
    mesh.userData.structureId = spec.structureId;

    this.structuresGroup.add(mesh);

    const baseColor = mat.color ? mat.color.clone() : new THREE.Color(spec.color ?? 0x999999);
    const elem = {
      id,
      structureId: spec.structureId,
      zone: spec.zone || 'urban',
      mat: spec.mat || 'concrete',
      role: spec.role || 'wall',
      mesh,
      pos: { x: spec.x, y: spec.y, z: spec.z },
      basePos: { x: spec.x, y: spec.y, z: spec.z },
      baseRot: { x: spec.rotX || 0, y: spec.rotY || 0, z: spec.rotZ || 0 },
      size: { x: spec.sx, y: spec.sy, z: spec.sz },
      grid: { gx: 0, gy: spec.gy || 0, gz: 0 },
      hp: 1.0,
      alive: true,
      baseVisible: visible,
      anchored: !!spec.anchored,
      baseColor,
      losThicknessMm: spec.losThicknessMm || 0,
      slopeDeg: spec.slopeDeg || 0,
      cookoffGroup: spec.cookoffGroup || null,
      cookoffOrder: spec.cookoffOrder || 0,
      neighbors: [],
      underground: !!spec.underground,
      bursterSlabM: spec.bursterSlabM || 0,
      overburdenM: spec.overburdenM || 0,
      flammable: !!spec.flammable || spec.mat === 'timber' || spec.mat === 'fuel' || spec.mat === 'ammo',
      burning: false,
      burnTimer: 0
    };

    this.elements.push(elem);
    if (isWindow) this._litWindowElements.push(elem);

    const s = this.structures.get(spec.structureId);
    if (s) {
      s.elements.push(id);
      s.initialCount++;
      s.aliveCount++;
    }

    return elem;
  }

  _computeAllNeighbors() {
    this.structures.forEach((s) => {
      const ids = s.elements;
      if (ids.length <= 1) return;
      for (let i = 0; i < ids.length; i++) {
        const a = this.elements[ids[i]];
        if (!a) continue;
        for (let j = i + 1; j < ids.length; j++) {
          const b = this.elements[ids[j]];
          if (!b) continue;
          const touchX = Math.abs(a.pos.x - b.pos.x) <= (a.size.x + b.size.x) * 0.5 + 0.55;
          const touchY = Math.abs(a.pos.y - b.pos.y) <= (a.size.y + b.size.y) * 0.5 + 0.55;
          const touchZ = Math.abs(a.pos.z - b.pos.z) <= (a.size.z + b.size.z) * 0.5 + 0.55;
          if (touchX && touchY && touchZ) {
            a.neighbors.push(b.id);
            b.neighbors.push(a.id);
          }
        }
      }
    });
  }

  _refreshRaycastMeshes() {
    this._raycastMeshes.length = 0;
    if (this.terrain && this.terrain.mesh) {
      this._raycastMeshes.push(this.terrain.mesh);
    }
    for (let i = 0; i < this.elements.length; i++) {
      const e = this.elements[i];
      if (e && e.mesh && e.baseVisible && !e.underground) {
        this._raycastMeshes.push(e.mesh);
      }
    }
    for (let i = 0; i < this.targetVehicles.length; i++) {
      const v = this.targetVehicles[i];
      if (v && v.rootGroup) this._raycastMeshes.push(v.rootGroup);
    }
  }

  // =========================================================================
  // Public WorldManager API
  // =========================================================================

  getTerrainHeight(x, z) {
    return this.terrain.getHeight(x, z);
  }

  getTerrainNormal(x, z) {
    return this.terrain.getNormal(x, z);
  }

  applyCrater(cx, cz, radius, depth, rimHeight = 0.5, scorchRadiusOrOpts = null, maybeOpts = null) {
    return this.terrain.applyCrater(cx, cz, radius, depth, rimHeight, scorchRadiusOrOpts, maybeOpts);
  }

  deformRoads(cx, cz, radius, depth) {
    return this.terrain.deformRoads(cx, cz, radius, depth);
  }

  raycastGround(raycaster) {
    return this.terrain.raycast(raycaster);
  }

  raycastTerrain(raycaster) {
    return this.terrain.raycast(raycaster);
  }

  getRaycastMeshes() {
    return this._raycastMeshes;
  }

  getMesh() {
    return this.terrain.getMesh();
  }

  isBlockedByTerrain(ax, ay, az, bx, by, bz) {
    return this.terrain.isBlockedByTerrain(ax, ay, az, bx, by, bz);
  }

  setBlackout(isBlackout) {
    this.blackout = !!isBlackout;
    this.urban.setBlackout(this.blackout);
    for (let i = 0; i < this._litWindowElements.length; i++) {
      const e = this._litWindowElements[i];
      if (e && e.mesh && e.mesh.material && e.mesh.material.emissiveIntensity !== undefined) {
        e.mesh.material.emissiveIntensity = this.blackout ? 0.0 : 0.18;
      }
    }
  }

  getForestData() {
    return this.forest.getForestData();
  }

  updateTreeInstances() {
    this.forest.updateTreeInstances();
  }

  getStreetProps() {
    return this.urban.streetProps;
  }

  updateStreetPropInstances() {
    this.urban.updateStreetPropInstances();
  }

  getTargetVehicles() {
    return this.targetVehicles;
  }

  getCivVehicles() {
    return this.civVehicles;
  }

  updateCivVehicleInstances() {
    this.urban.updateCivVehicleInstances();
  }

  updateElementVisual(elem, heatmapEnabled) {
    if (!elem || !elem.mesh || !elem.baseVisible) return;
    const mat = elem.mesh.material;
    if (!mat || !mat.color) return;
    const useHeat = heatmapEnabled !== undefined ? !!heatmapEnabled : this.heatmapEnabled;
    if (useHeat) {
      if (elem.hp > 0.7) mat.color.copy(C_INTACT);
      else if (elem.hp > 0.35) mat.color.copy(C_DMG);
      else mat.color.copy(C_CRIT);
    } else if (elem.baseColor) {
      mat.color.copy(elem.baseColor);
      if (elem.hp < 0.75) {
        const dark = 0.45 + 0.55 * elem.hp;
        mat.color.multiplyScalar(dark);
      }
    }
  }

  setHeatmap(enabled) {
    this.heatmapEnabled = !!enabled;
    for (let i = 0; i < this.elements.length; i++) {
      const e = this.elements[i];
      if (e && e.alive && e.baseVisible) {
        this.updateElementVisual(e, this.heatmapEnabled);
      }
    }
  }

  getStructureStates() {
    const out = [];
    this.structures.forEach((s) => {
      out.push({
        id: s.id,
        name: s.name,
        zone: s.zone,
        aliveCount: s.aliveCount,
        initialCount: s.initialCount,
        pctIntact: s.initialCount ? Math.round((s.aliveCount / s.initialCount) * 100) : 100,
        collapsed: s.collapsed,
        vehicleClass: s.vehicleClass
      });
    });
    return out;
  }

  getZonePreset(zoneId) {
    return ZONE_PRESETS[zoneId] || ZONE_PRESETS.urban;
  }

  setQuality(cfg) {
    this.qualityConfig = cfg || {};
    this.forest.setQuality(this.qualityConfig);
    const shadows = this.qualityConfig.shadowsEnabled !== false;
    for (let i = 0; i < this.elements.length; i++) {
      const e = this.elements[i];
      if (e && e.mesh && e.baseVisible && e.mat !== 'glass') {
        e.mesh.castShadow = shadows;
      }
    }
  }

  update(dt) {
    this.terrain.update(dt);
    this.urban.update(dt);
    this.armorBay.update(dt);
    this.bunker.update(dt);
    this.forest.update(dt);
  }

  reset() {
    this.terrain.reset();

    for (let i = 0; i < this.elements.length; i++) {
      const e = this.elements[i];
      if (!e) continue;
      e.alive = true;
      e.hp = 1.0;
      e.burning = false;
      e.burnTimer = 0;
      e.pos.x = e.basePos.x;
      e.pos.y = e.basePos.y;
      e.pos.z = e.basePos.z;
      if (e.mesh) {
        e.mesh.visible = e.baseVisible;
        e.mesh.position.set(e.basePos.x, e.basePos.y, e.basePos.z);
        e.mesh.rotation.set(e.baseRot.x, e.baseRot.y, e.baseRot.z);
        this.updateElementVisual(e, this.heatmapEnabled);
      }
    }

    this.structures.forEach((s) => {
      s.aliveCount = s.initialCount;
      s.collapsed = false;
    });

    this.setBlackout(false);
    this.urban.reset();
    this.armorBay.reset();
    this.bunker.reset();
    this.forest.reset();
  }

  dispose() {
    this.terrain.dispose();
    this.urban.dispose();
    this.armorBay.dispose();
    this.bunker.dispose();
    this.forest.dispose();
    this._ownedGeoms.forEach((g) => g.dispose());
    this._ownedMats.forEach((m) => m.dispose());
    this._ownedGeoms.length = 0;
    this._ownedMats.length = 0;
    this._matCache.clear();
    if (this.structuresGroup.parent) this.structuresGroup.parent.remove(this.structuresGroup);
  }
}
