import * as THREE from 'three';

const VALID_STATES = new Set(['intact', 'damaged', 'burning', 'turret_toss', 'destroyed']);

// Cache derived damage materials per textureLib instance to avoid leaking GPU state.
const matCache = new WeakMap();

function getCache(textureLib) {
  const key = textureLib && typeof textureLib === 'object' ? textureLib : fallbackKey;
  let entry = matCache.get(key);
  if (!entry) {
    entry = new Map();
    matCache.set(key, entry);
  }
  return entry;
}

const fallbackKey = {};

function makeDerivedMaterial(cache, cacheKey, factory) {
  let mat = cache.get(cacheKey);
  if (!mat) {
    mat = factory();
    cache.set(cacheKey, mat);
  }
  return mat;
}

function getScorchedClone(origMat, cache, keyPrefix, colorMult, roughnessFloor, emissiveHex = 0x000000, emissiveIntensity = 0) {
  const cacheKey = `${keyPrefix}:${origMat.uuid}`;
  return makeDerivedMaterial(cache, cacheKey, () => {
    const m = origMat.clone();
    if (m.color) {
      m.color.multiplyScalar(colorMult);
    }
    if (typeof m.roughness === 'number') {
      m.roughness = Math.max(m.roughness, roughnessFloor);
    }
    if (typeof m.metalness === 'number') {
      m.metalness = Math.min(m.metalness, 0.45);
    }
    if (emissiveHex !== 0 && m.emissive) {
      m.emissive.setHex(emissiveHex);
      m.emissiveIntensity = emissiveIntensity;
    } else if (m.emissive && m.emissiveIntensity > 0 && colorMult < 0.5) {
      m.emissiveIntensity *= 0.2;
    }
    m.needsUpdate = true;
    return m;
  });
}

function getBurntMaterial(textureLib, cache, variant) {
  const cacheKey = `burnt:${variant}`;
  return makeDerivedMaterial(cache, cacheKey, () => {
    const base =
      textureLib && typeof textureLib.getMaterial === 'function'
        ? textureLib.getMaterial('rust_burnt', {})
        : new THREE.MeshStandardMaterial({ color: 0x3a2419, roughness: 0.92, metalness: 0.3 });

    const m = base.clone();
    if (variant === 'burning') {
      if (m.color) m.color.setHex(0x6e4b3c);
      m.roughness = 0.88;
      m.metalness = 0.32;
      if (m.emissive) {
        m.emissive.setHex(0x331100);
        m.emissiveIntensity = 0.38;
      }
    } else if (variant === 'turret_toss') {
      if (m.color) m.color.setHex(0x4a352c);
      m.roughness = 0.95;
      m.metalness = 0.22;
      if (m.emissive) {
        m.emissive.setHex(0x1a0800);
        m.emissiveIntensity = 0.14;
      }
    } else if (variant === 'destroyed') {
      if (m.color) m.color.setHex(0x453229);
      m.roughness = 0.94;
      m.metalness = 0.26;
      if (m.emissive) {
        m.emissive.setHex(0x000000);
        m.emissiveIntensity = 0;
      }
    } else {
      // scorched soot variant for canvas / interior
      if (m.color) m.color.setHex(0x28211e);
      m.roughness = 0.98;
      m.metalness = 0.08;
    }
    m.needsUpdate = true;
    return m;
  });
}

function getDeadLightMaterial(cache) {
  return makeDerivedMaterial(cache, 'light:dead', () => {
    return new THREE.MeshStandardMaterial({
      color: 0x161618,
      roughness: 0.85,
      metalness: 0.2,
      emissive: 0x000000,
      emissiveIntensity: 0,
    });
  });
}

function getShatteredGlassMaterial(textureLib, cache, state) {
  const cacheKey = `glass:${state}`;
  return makeDerivedMaterial(cache, cacheKey, () => {
    const base =
      textureLib && typeof textureLib.getMaterial === 'function'
        ? textureLib.getMaterial('glass', {})
        : new THREE.MeshStandardMaterial({ color: 0x222628, transparent: true, opacity: 0.65 });

    const m = base.clone();
    if (state === 'damaged') {
      if (m.color) m.color.setHex(0x444c52);
      m.roughness = 0.65;
      m.metalness = 0.25;
      m.transparent = true;
      m.opacity = 0.72;
    } else {
      if (m.color) m.color.setHex(0x161414);
      m.roughness = 0.92;
      m.metalness = 0.08;
      m.transparent = true;
      m.opacity = 0.45;
      if (m.emissive) {
        m.emissive.setHex(state === 'burning' ? 0x260d00 : 0x000000);
        m.emissiveIntensity = state === 'burning' ? 0.25 : 0;
      }
    }
    m.needsUpdate = true;
    return m;
  });
}

/**
 * Apply visual damage state to a vehicle controller object or Three.js Group.
 * Saves each mesh's original material in `userData.origMaterial` on first call
 * so resetting to `'intact'` restores originals cleanly.
 *
 * @param {object|THREE.Object3D} vehicleObj
 * @param {'intact'|'damaged'|'burning'|'turret_toss'|'destroyed'} state
 * @param {object} textureLib
 */
export function applyVehicleDamageVisual(vehicleObj, state, textureLib) {
  if (!vehicleObj) return;
  const targetState = VALID_STATES.has(state) ? state : 'intact';
  const root = vehicleObj.isObject3D ? vehicleObj : vehicleObj.group;
  if (!root || !root.traverse) return;

  const cache = getCache(textureLib);

  root.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    if (obj.userData.ignoreDamageState) return;

    // Save original material once
    if (!obj.userData.origMaterial) {
      obj.userData.origMaterial = obj.material;
    }
    const origMat = obj.userData.origMaterial;

    if (targetState === 'intact') {
      obj.material = origMat;
      return;
    }

    const role = obj.userData.damageRole || 'armor';

    if (role === 'light') {
      if (targetState === 'damaged') {
        obj.material = getScorchedClone(origMat, cache, 'light:damaged', 0.55, 0.5);
      } else {
        obj.material = getDeadLightMaterial(cache);
      }
      return;
    }

    if (role === 'glass') {
      obj.material = getShatteredGlassMaterial(textureLib, cache, targetState);
      return;
    }

    if (role === 'rubber' || role === 'track') {
      if (targetState === 'damaged') {
        obj.material = getScorchedClone(origMat, cache, `${role}:damaged`, 0.72, 0.9);
      } else {
        const emissive = targetState === 'burning' ? 0x1a0800 : 0x000000;
        obj.material = getScorchedClone(origMat, cache, `${role}:${targetState}`, 0.36, 0.96, emissive, 0.25);
      }
      return;
    }

    if (role === 'canvas') {
      if (targetState === 'damaged') {
        obj.material = getScorchedClone(origMat, cache, 'canvas:damaged', 0.65, 0.95);
      } else {
        obj.material = getBurntMaterial(textureLib, cache, 'soot');
      }
      return;
    }

    // Primary armor / metal / body meshes
    if (targetState === 'damaged') {
      obj.material = getScorchedClone(origMat, cache, 'armor:damaged', 0.62, 0.78);
    } else if (targetState === 'burning') {
      obj.material = getBurntMaterial(textureLib, cache, 'burning');
    } else if (targetState === 'turret_toss') {
      obj.material = getBurntMaterial(textureLib, cache, 'turret_toss');
    } else {
      obj.material = getBurntMaterial(textureLib, cache, 'destroyed');
    }
  });

  vehicleObj.damageState = targetState;
}
