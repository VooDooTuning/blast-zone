/* Blast Zone v4 — WebGLRenderer, Lights, Fog & Tight Texel-Snapped Sun Shadows */
import * as THREE from 'three';
import { SUN_DIRECTION } from './sky.js';

const SHADOW_FRUSTUM_HALF = 185;
const SUN_DISTANCE = 260;

export function createRenderContext(container, qualityConfig) {
  const width = Math.max(1, container?.clientWidth || window.innerWidth || 1280);
  const height = Math.max(1, container?.clientHeight || window.innerHeight || 720);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false
  });

  const dpr = Math.min(window.devicePixelRatio || 1, qualityConfig.pixelRatioCap || 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(width, height);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.96;
  renderer.shadowMap.enabled = !!qualityConfig.shadowsEnabled;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  if (container) {
    container.replaceChildren(renderer.domElement);
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x6fa2d4);
  // Bluish atmospheric perspective fog keeping 1 km world, skyline, and hills crisp
  scene.fog = new THREE.FogExp2(0x8bb6dc, 0.00040);

  const camera = new THREE.PerspectiveCamera(54, width / height, 0.6, 1800);

  const hemiLight = new THREE.HemisphereLight(0x8ac4ff, 0x4d473c, 0.68);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xffe8c2, 2.15);
  sunLight.position.copy(SUN_DIRECTION).multiplyScalar(SUN_DISTANCE);
  sunLight.castShadow = !!qualityConfig.shadowsEnabled;
  const mapSize = qualityConfig.shadowMapSize || 2048;
  sunLight.shadow.mapSize.set(mapSize || 1024, mapSize || 1024);
  sunLight.shadow.camera.left = -SHADOW_FRUSTUM_HALF;
  sunLight.shadow.camera.right = SHADOW_FRUSTUM_HALF;
  sunLight.shadow.camera.top = SHADOW_FRUSTUM_HALF;
  sunLight.shadow.camera.bottom = -SHADOW_FRUSTUM_HALF;
  sunLight.shadow.camera.near = 25;
  sunLight.shadow.camera.far = 720;
  sunLight.shadow.bias = -0.00045;
  sunLight.shadow.normalBias = 0.04;
  scene.add(sunLight);
  scene.add(sunLight.target);

  const fillLight = new THREE.DirectionalLight(0x7aaee0, 0.38);
  fillLight.position.set(-150, 90, -140);
  scene.add(fillLight);

  let currentShadowSize = mapSize || 1024;
  let currentShadowsEnabled = !!qualityConfig.shadowsEnabled;

  function updateShadowFollow(target) {
    if (!currentShadowsEnabled || !target) return;
    // Snap target to shadow map texel grid to prevent shimmering/swimming
    const texelWorld = (SHADOW_FRUSTUM_HALF * 2) / currentShadowSize;
    const sx = Math.round(target.x / texelWorld) * texelWorld;
    const sz = Math.round(target.z / texelWorld) * texelWorld;
    const sy = 0;
    sunLight.target.position.set(sx, sy, sz);
    sunLight.position.set(
      sx + SUN_DIRECTION.x * SUN_DISTANCE,
      sy + SUN_DIRECTION.y * SUN_DISTANCE,
      sz + SUN_DIRECTION.z * SUN_DISTANCE
    );
    sunLight.target.updateMatrixWorld();
  }

  function applyQuality(cfg) {
    const newDpr = Math.min(window.devicePixelRatio || 1, cfg.pixelRatioCap || 2);
    renderer.setPixelRatio(newDpr);
    const w = Math.max(1, container?.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, container?.clientHeight || window.innerHeight || 720);
    renderer.setSize(w, h);

    currentShadowsEnabled = !!cfg.shadowsEnabled;
    renderer.shadowMap.enabled = currentShadowsEnabled;
    sunLight.castShadow = currentShadowsEnabled;
    const nextSize = cfg.shadowMapSize || 1024;
    if (currentShadowsEnabled && nextSize !== currentShadowSize) {
      currentShadowSize = nextSize;
      sunLight.shadow.mapSize.set(nextSize, nextSize);
      if (sunLight.shadow.map) {
        sunLight.shadow.map.dispose();
        sunLight.shadow.map = null;
      }
    }
    renderer.shadowMap.needsUpdate = true;
    return { width: w, height: h, dpr: newDpr };
  }

  function resize(w, h, dprCap) {
    const safeW = Math.max(1, w);
    const safeH = Math.max(1, h);
    const safeDpr = Math.min(window.devicePixelRatio || 1, dprCap || 2);
    renderer.setPixelRatio(safeDpr);
    renderer.setSize(safeW, safeH);
    camera.aspect = safeW / safeH;
    camera.updateProjectionMatrix();
    return { width: safeW, height: safeH, dpr: safeDpr };
  }

  function dispose() {
    if (sunLight.shadow.map) {
      sunLight.shadow.map.dispose();
    }
    renderer.dispose();
  }

  return {
    renderer,
    scene,
    camera,
    sunLight,
    hemiLight,
    fillLight,
    updateShadowFollow,
    applyQuality,
    resize,
    dispose
  };
}
