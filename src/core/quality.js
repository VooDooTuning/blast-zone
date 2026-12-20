/* Blast Zone v4 — Quality Presets (Low / Medium / High / Ultra) */

const STORAGE_KEY = 'bz4_quality';

export const QUALITY_PRESETS = {
  low: {
    key: 'low',
    label: 'Low',
    pixelRatioCap: 1.0,
    shadowsEnabled: false,
    shadowMapSize: 0,
    bloomEnabled: false,
    bloomStrength: 0,
    anisotropy: 1,
    maxDebris: 80,
    maxParticles: 140,
    maxSparks: 80,
    maxDecals: 12,
    maxFireEmitters: 20,
    maxFlashLights: 1,
    treeDensity: 0.6
  },
  medium: {
    key: 'medium',
    label: 'Medium',
    pixelRatioCap: 1.25,
    shadowsEnabled: true,
    shadowMapSize: 1024,
    bloomEnabled: false,
    bloomStrength: 0.0,
    anisotropy: 4,
    maxDebris: 140,
    maxParticles: 240,
    maxSparks: 160,
    maxDecals: 24,
    maxFireEmitters: 32,
    maxFlashLights: 1,
    treeDensity: 0.8
  },
  high: {
    key: 'high',
    label: 'High',
    pixelRatioCap: 1.75,
    shadowsEnabled: true,
    shadowMapSize: 2048,
    bloomEnabled: true,
    bloomStrength: 0.22,
    anisotropy: 8,
    maxDebris: 220,
    maxParticles: 400,
    maxSparks: 300,
    maxDecals: 36,
    maxFireEmitters: 48,
    maxFlashLights: 2,
    treeDensity: 1.0
  },
  ultra: {
    key: 'ultra',
    label: 'Ultra',
    pixelRatioCap: 2.0,
    shadowsEnabled: true,
    shadowMapSize: 2048,
    bloomEnabled: true,
    bloomStrength: 0.28,
    anisotropy: 16,
    maxDebris: 320,
    maxParticles: 600,
    maxSparks: 500,
    maxDecals: 48,
    maxFireEmitters: 64,
    maxFlashLights: 2,
    treeDensity: 1.0
  }
};

export const QUALITY_ORDER = ['low', 'medium', 'high', 'ultra'];

export function isMobileOrTouch() {
  if (typeof window === 'undefined') return false;
  const w = window.innerWidth || 1280;
  let coarse = false;
  try {
    coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  } catch {
    coarse = false;
  }
  const hasTouch = 'ontouchstart' in window || (navigator?.maxTouchPoints || 0) > 0;
  return w <= 768 || (coarse && w <= 1024) || (hasTouch && w <= 900);
}

export function getDefaultQuality() {
  return isMobileOrTouch() ? 'medium' : 'ultra';
}

export function loadQuality() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && Object.prototype.hasOwnProperty.call(QUALITY_PRESETS, saved)) {
      return saved;
    }
  } catch {
    // ignore storage restrictions
  }
  return getDefaultQuality();
}

export function saveQuality(key) {
  const valid = Object.prototype.hasOwnProperty.call(QUALITY_PRESETS, key) ? key : getDefaultQuality();
  try {
    window.localStorage.setItem(STORAGE_KEY, valid);
  } catch {
    // ignore storage restrictions
  }
  return valid;
}

export function getPresetConfig(key) {
  if (key && Object.prototype.hasOwnProperty.call(QUALITY_PRESETS, key)) {
    return QUALITY_PRESETS[key];
  }
  return QUALITY_PRESETS[getDefaultQuality()];
}
