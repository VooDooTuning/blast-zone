/* Blast Zone v4 — Main Entry Point, Loop, Wiring & window.__bz Debug Hooks */
import './ui/styles.css';
import * as THREE from 'three';
import { WEAPONS, getWeaponById } from './physics/weapons.js';
import * as BlastMath from './physics/blastMath.js';
import { Munitions } from './physics/munitions.js';
import { loadQuality, saveQuality, getPresetConfig } from './core/quality.js';
import { SkySystem } from './core/sky.js';
import { createRenderContext } from './core/renderer.js';
import { PostPipeline } from './core/post.js';
import { CameraController } from './core/input.js';
import { loadTextureLibrary } from './core/textures.js';
import { WorldManager } from './world/worldManager.js';
import { Destruction } from './world/destruction.js';
import { VFXManager } from './vfx/vfxManager.js';
import { AudioEngine } from './audio/audioEngine.js';
import { BlastZoneHUD } from './ui/hud.js';

const DEFAULT_WEAPON_ID = 'mk84_2000lb';

function setLoading(pct, text) {
  const bar = document.getElementById('bz-load-bar');
  const status = document.getElementById('bz-load-status');
  if (bar) bar.style.width = `${Math.max(4, Math.min(100, pct))}%`;
  if (status && text) status.textContent = text;
}

function hideLoading() {
  const el = document.getElementById('bz-loading');
  if (el) {
    el.classList.add('is-hidden');
    setTimeout(() => el.remove(), 500);
  }
}

async function boot() {
  const canvasWrap = document.getElementById('canvas-wrap');
  const hudRoot = document.getElementById('hud-root');

  let qualityKey = loadQuality();
  let qualityCfg = getPresetConfig(qualityKey);

  // Initialize window.__bz early with ready: false
  const bzApi = {
    setCamera: () => {},
    detonate: () => null,
    selectWeapon: () => false,
    openWeapons: () => {},
    getCameraState: () => ({ theta: 0, phi: 1, radius: 150, target: { x: 0, y: 0, z: 0 } }),
    fps: 60,
    ready: false,
    weapons: WEAPONS.map((w) => w.id)
  };
  window.__bz = bzApi;

  setLoading(16, 'Creating WebGL renderer & sky…');
  const renderCtx = createRenderContext(canvasWrap, qualityCfg);
  const { renderer, scene, camera } = renderCtx;

  const sky = new SkySystem(scene);
  sky.createEnvMap(renderer);

  const post = new PostPipeline(renderer, scene, camera, qualityCfg);

  setLoading(36, 'Loading baked PBR textures…');
  const textureLib = await loadTextureLibrary(renderer, qualityCfg);

  setLoading(62, 'Constructing 1 km range & vehicle models…');
  const world = new WorldManager(scene, textureLib, qualityCfg);

  setLoading(80, 'Compiling GLSL shaders & audio engine…');
  const vfx = new VFXManager(scene, world, textureLib, qualityCfg, post);
  vfx.camera = camera;

  const audio = new AudioEngine();
  audio.lastCamPos = camera.position;

  const destruction = new Destruction(scene, world, vfx, audio, qualityCfg);
  const munitions = new Munitions(scene, world, destruction, vfx, audio);
  munitions.selectWeapon(DEFAULT_WEAPON_ID);

  // Shared state
  let timeScale = 1.0;
  let probeMode = false;
  let fpsSmooth = 60;
  let lastHudSync = 0;
  let lastTelemetry = null;
  const hoverPoint = new THREE.Vector3(-164, 0, -164);
  let hoverValid = false;

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();

  function raycastToGround(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    return world.raycastGround(raycaster);
  }

  function refreshContours() {
    const w = munitions.getSelectedWeapon();
    if (!w || !hoverValid || probeMode) {
      vfx.updateContourRings(0, 0, null, false);
      return;
    }
    const hob = w.allowAirburst ? munitions.airburstMeters : w.defaultHob || 0;
    const radii = BlastMath.getContourRadii(w.tntKg || 0.1, hob, w.yieldKt || 0);
    vfx.updateContourRings(hoverPoint.x, hoverPoint.z, radii, true);
  }

  // Camera controller
  const camCtrl = new CameraController(camera, renderer.domElement, world, {
    onTap(clientX, clientY) {
      audio.unlock();
      const hit = raycastToGround(clientX, clientY);
      if (!hit) return;
      if (probeMode) {
        audio.playProbeClick();
        const reading = destruction.placeProbe(hit.x, hit.z);
        hud.updateProbe(reading);
        hud.showToast(`Probe placed (${Math.round(hit.x)}, ${Math.round(hit.z)})`);
        return;
      }
      const w = munitions.getSelectedWeapon();
      munitions.fireAt(hit.x, hit.y, hit.z);
      if (w?.delivery === 'placed') {
        hud.setState({ placedCount: munitions.getPlacedCount() });
        hud.showToast(`${w.shortName} placed — click Detonate`);
      } else {
        hud.showToast(`${w?.shortName || 'Ordnance'} inbound`);
      }
    },
    onPointerMoveWorld(clientX, clientY) {
      const hit = raycastToGround(clientX, clientY);
      if (hit) {
        hoverPoint.copy(hit);
        hoverValid = true;
      } else {
        hoverValid = false;
      }
      refreshContours();
    }
  });

  // Wrap applyDetonation to trigger camera shake, sky flash & telemetry
  const origApplyDetonation = destruction.applyDetonation.bind(destruction);
  destruction.applyDetonation = (detEvent) => {
    const res = origApplyDetonation(detEvent);
    const evt = detEvent || {};
    const isNuk = !!evt.isNuclear || (evt.yieldKt || 0) > 0;
    const tntKg = Math.max(0.01, Number(evt.tntKg) || (isNuk ? (evt.yieldKt || 0.02) * 1e6 : 1));
    const camDist = Math.hypot(
      (Number(evt.x) || 0) - camera.position.x,
      (Number(evt.y) || 0) - camera.position.y,
      (Number(evt.z) || 0) - camera.position.z
    );

    // Overpressure-scaled camera shake delayed by distance / 343 m/s
    const blastAtCam = isNuk
      ? BlastMath.evaluateNuclear(evt.yieldKt || 0.02, camDist, evt.hobMeters || 0)
      : BlastMath.evaluate(tntKg, Math.max(1, camDist), evt.hobMeters || 0);
    const shakeMag = Math.min(isNuk ? 4.2 : 2.8, Math.max(0.12, Math.pow(blastAtCam.psoKpa || 0.5, 0.36) * 0.45));
    camCtrl.addShake(shakeMag, camDist);

    if (isNuk) {
      sky.triggerFlash(Math.min(1.6, 0.55 + Math.log10(Math.max(0.02, evt.yieldKt || 0.02) * 100) * 0.35));
    }

    if (!evt.isSecondary || !lastTelemetry) {
      lastTelemetry = {
        peakPsoKpa: res?.peakPsoKpa,
        peakImpulseKpaMs: res?.peakImpulseKpaMs,
        craterDiameter: res?.craterDiameter || 0,
        craterDepth: res?.craterDepth || 0
      };
    }
    return res;
  };

  // Build HUD
  const hud = new BlastZoneHUD(hudRoot, {
    onSelectWeapon(id) {
      audio.unlock();
      munitions.selectWeapon(id);
      refreshContours();
    },
    onAirburstChange(m) {
      munitions.setAirburst(m);
      refreshContours();
    },
    onFuzeChange(s) {
      munitions.setFuze(s);
    },
    onTimeScaleChange(s) {
      timeScale = s;
      audio.setTimeScale(s);
      hud.setState({ timeScale: s });
      hud.showToast(`Time scale: ${s}x`);
    },
    onCameraPreset(key) {
      camCtrl.setCamera(key);
    },
    onDetonateAll() {
      audio.unlock();
      const n = munitions.detonateAllPlaced();
      hud.setState({ placedCount: 0 });
      hud.showToast(n > 0 ? `Detonated ${n} charge(s)` : 'No placed charges');
    },
    onFireAtView() {
      audio.unlock();
      const t = camCtrl.target;
      const gy = world.getTerrainHeight(t.x, t.z);
      munitions.fireAt(t.x, gy, t.z);
      const w = munitions.getSelectedWeapon();
      hud.showToast(`${w?.shortName || 'Weapon'} firing at view target`);
    },
    onProbeToggle(enabled) {
      probeMode = !!enabled;
      hud.setState({ probeMode });
      refreshContours();
      hud.showToast(probeMode ? 'Inspect mode: click/tap terrain' : 'Inspect mode off');
    },
    onClearProbe() {
      destruction.clearProbes();
    },
    onQualityChange(nextKey) {
      qualityKey = saveQuality(nextKey);
      qualityCfg = getPresetConfig(qualityKey);
      const dims = renderCtx.applyQuality(qualityCfg);
      post.resize(dims.width, dims.height, dims.dpr);
      post.applyQuality(qualityCfg);
      textureLib.setAnisotropy(qualityCfg.anisotropy);
      world.setQuality?.(qualityCfg);
      destruction.setQuality?.(qualityCfg);
      vfx.setQuality?.(qualityCfg);
      hud.setState({ quality: qualityKey });
      hud.showToast(`Quality: ${qualityCfg.label}`);
    },
    onMuteToggle(m) {
      audio.unlock();
      audio.setMuted(m);
      hud.setState({ muted: m });
    },
    onReset() {
      munitions.reset();
      destruction.reset();
      vfx.reset();
      world.reset();
      audio.reset();
      lastTelemetry = null;
      hud.updateProbe(null);
      hud.setState({ placedCount: 0 });
      hud.showToast('Range reset');
    }
  });

  hud.setWeapons(WEAPONS, DEFAULT_WEAPON_ID);
  hud.setActiveCamera('urban');
  hud.setState({
    quality: qualityKey,
    timeScale: 1.0,
    probeMode: false,
    muted: false,
    placedCount: 0
  });

  // Resize handler
  const onResize = () => {
    const w = Math.max(1, canvasWrap?.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, canvasWrap?.clientHeight || window.innerHeight || 720);
    const dims = renderCtx.resize(w, h, qualityCfg.pixelRatioCap);
    post.resize(dims.width, dims.height, dims.dpr);
  };
  window.addEventListener('resize', onResize);

  // Wire window.__bz debug hooks (kept in production, harmless)
  bzApi.setCamera = (presetName) => {
    const key = camCtrl.setCamera(presetName, true);
    hud.setActiveCamera(key);
    renderCtx.updateShadowFollow(camCtrl.target);
    return key;
  };
  bzApi.detonate = (weaponId, x = 0, z = 0) => {
    const id = weaponId || munitions.getSelectedWeapon()?.id || DEFAULT_WEAPON_ID;
    const w = getWeaponById(id);
    if (!w) return null;
    const gy = world.getTerrainHeight(x, z);
    const hob = w.defaultHob || 0;
    return munitions.detonateImmediate(x, gy + hob, z, id, { hobMeters: hob });
  };
  bzApi.selectWeapon = (id) => {
    const ok = munitions.selectWeapon(id);
    if (ok) {
      hud.selectWeapon(id);
      refreshContours();
    }
    return ok;
  };
  bzApi.openWeapons = (open = true) => {
    hud.openWeaponSheet(open);
    return true;
  };
  bzApi.getCameraState = () => camCtrl.getCameraState();
  bzApi.getVfxCounts = () => (vfx.getActiveVfxCounts ? vfx.getActiveVfxCounts() : vfx.getActiveCounts?.());
  bzApi.getLastTelemetry = () => (lastTelemetry ? { ...lastTelemetry } : null);
  bzApi.getModelBounds = (vehicleId) => {
    const v = world.targetVehicles.find((tv) => tv && tv.id === vehicleId);
    const root = v?.rootGroup;
    if (!root) return null;
    root.updateMatrixWorld(true);
    const invRoot = new THREE.Matrix4().copy(root.matrixWorld).invert();
    const box = new THREE.Box3();
    const tmpBox = new THREE.Box3();
    const tmpMat = new THREE.Matrix4();
    root.traverse((obj) => {
      if (!obj.isMesh || !obj.geometry || obj.userData?.isAntenna || obj.userData?.ignoreDamageState) return;
      if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox();
      tmpMat.multiplyMatrices(invRoot, obj.matrixWorld);
      tmpBox.copy(obj.geometry.boundingBox).applyMatrix4(tmpMat);
      box.union(tmpBox);
    });
    if (box.isEmpty()) return null;
    const size = new THREE.Vector3();
    box.getSize(size);
    return {
      width: Number(size.x.toFixed(3)),
      height: Number(size.y.toFixed(3)),
      length: Number(size.z.toFixed(3))
    };
  };
  Object.defineProperty(bzApi, 'fps', {
    get: () => Math.round(fpsSmooth),
    enumerable: true,
    configurable: true
  });

  // Render initial frame so shaders compile and textures upload before ready=true
  setLoading(94, 'Warming up scene…');
  camCtrl.update(0.016);
  renderCtx.updateShadowFollow(camCtrl.target);
  sky.update(0.016, camera.position);
  post.render();

  bzApi.ready = true;
  setLoading(100, 'Ready');
  hideLoading();

  // Main animation loop
  let lastTs = performance.now();
  const loop = (ts) => {
    const rawDt = Math.min(0.05, Math.max(0.001, (ts - lastTs) * 0.001));
    lastTs = ts;
    const instFps = 1 / rawDt;
    fpsSmooth = fpsSmooth * 0.9 + Math.min(144, instFps) * 0.1;

    const simDt = rawDt * timeScale;

    camCtrl.update(rawDt);
    renderCtx.updateShadowFollow(camCtrl.target);
    sky.update(rawDt, camera.position);
    world.update(simDt);
    munitions.update(simDt);
    destruction.update(simDt);
    vfx.update(simDt);
    audio.update(rawDt);
    post.update(rawDt);

    post.render();

    if (ts - lastHudSync > 160) {
      lastHudSync = ts;
      const stats = destruction.getStats?.() || {};
      hud.updateTelemetry({
        peakPsoKpa: lastTelemetry?.peakPsoKpa,
        peakImpulseKpaMs: lastTelemetry?.peakImpulseKpaMs,
        craterDiameter: lastTelemetry?.craterDiameter || 0,
        destroyedPct: stats.pctDestroyed || 0,
        treesSnapped: stats.treesSnapped || 0,
        placedCount: munitions.getPlacedCount(),
        fps: fpsSmooth
      });
    }

    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

boot().catch((err) => {
  console.error('[BlastZone v4] Fatal boot error:', err);
  setLoading(100, 'Boot error: ' + (err?.message || err));
});
