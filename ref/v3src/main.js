/* Blast Zone v3 — Main Loop, Wiring, Input, StrictMode Lifecycle & Verification API */
(function () {
  'use strict';

  const BZ = (window.BZ = window.BZ || {});
  const THREE = window.__BZ_THREE__;

  const DEFAULT_WEAPON_ID = 'mk84_2000lb';
  const MAX_SIM_SUBSTEP = 1 / 30;
  const MAX_RAW_DT = 0.05;

  let activeDispose = null;

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function detectMobile() {
    const w = window.innerWidth || 1280;
    let coarse = false;
    try {
      coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    } catch (_e) {}
    return w <= 768 || (coarse && w <= 920);
  }

  function bootBlastZoneV3(wrapEl, hudEl) {
    if (activeDispose) {
      try { activeDispose(); } catch (_e) {}
      activeDispose = null;
    }

    const T = window.__BZ_THREE__ || THREE;
    const canvasWrap = wrapEl || document.getElementById('canvas-wrap');
    const hudRoot = hudEl || document.getElementById('hud-root');

    const isMobileInit = detectMobile();
    const state = {
      simTime: 0,
      paused: false,
      timeScale: 1.0,
      quality: isMobileInit ? 'perf' : 'high',
      heatmap: false,
      probeMode: false,
      muted: false,
      lastTelemetry: null,
      blackoutNotified: false,
      hoverPoint: { x: -164, y: 0, z: -100 },
      hoverValid: false,
    };

    const initW = Math.max(1, (canvasWrap && canvasWrap.clientWidth) || window.innerWidth || 1280);
    const initH = Math.max(1, (canvasWrap && canvasWrap.clientHeight) || window.innerHeight || 720);

    function maxDprFor(q) {
      return detectMobile() ? 1.5 : (q === 'perf' ? 1.0 : 2.0);
    }

    const renderer = new T.WebGLRenderer({
      antialias: !isMobileInit,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDprFor(state.quality)));
    renderer.setSize(initW, initH);
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    if (canvasWrap) {
      canvasWrap.replaceChildren(renderer.domElement);
    }

    const scene = new T.Scene();
    scene.background = new T.Color(0x8bb8db);
    scene.fog = new T.Fog(0xbdd1de, 380, 1100);

    let envRT = null;
    try {
      const envCanvas = document.createElement('canvas');
      envCanvas.width = 256;
      envCanvas.height = 128;
      const ectx = envCanvas.getContext('2d');
      if (ectx) {
        const eg = ectx.createLinearGradient(0, 0, 0, 128);
        eg.addColorStop(0.0, '#6aa6dc');
        eg.addColorStop(0.45, '#cfe6fa');
        eg.addColorStop(0.52, '#f5e8cf');
        eg.addColorStop(0.60, '#b5926b');
        eg.addColorStop(1.0, '#5a4633');
        ectx.fillStyle = eg;
        ectx.fillRect(0, 0, 256, 128);
        const sg = ectx.createRadialGradient(178, 30, 2, 178, 30, 28);
        sg.addColorStop(0.0, '#ffffff');
        sg.addColorStop(0.35, '#fff3d4');
        sg.addColorStop(1.0, 'rgba(255,243,212,0)');
        ectx.fillStyle = sg;
        ectx.fillRect(140, 0, 80, 70);
        const envTex = new T.CanvasTexture(envCanvas);
        envTex.mapping = T.EquirectangularReflectionMapping;
        if (T.SRGBColorSpace) envTex.colorSpace = T.SRGBColorSpace;
        const pmrem = new T.PMREMGenerator(renderer);
        pmrem.compileEquirectangularShader();
        envRT = pmrem.fromEquirectangular(envTex);
        scene.environment = envRT.texture;
        envTex.dispose();
        pmrem.dispose();
      }
    } catch (_envErr) {}

    const camera = new T.PerspectiveCamera(56, initW / initH, 0.5, 1600);

    const hemiLight = new T.HemisphereLight(0xd9efff, 0x8e7252, 0.85);
    scene.add(hemiLight);

    const initShadow = (isMobileInit || state.quality === 'perf') ? 1024 : 2048;
    const sunLight = new T.DirectionalLight(0xfff1d6, 2.05);
    sunLight.position.set(160, 220, 120);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(initShadow, initShadow);
    sunLight.shadow.camera.left = -260;
    sunLight.shadow.camera.right = 260;
    sunLight.shadow.camera.top = 260;
    sunLight.shadow.camera.bottom = -260;
    sunLight.shadow.camera.near = 20;
    sunLight.shadow.camera.far = 720;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const fillLight = new T.DirectionalLight(0xa8cef0, 0.48);
    fillLight.position.set(-140, 95, -150);
    scene.add(fillLight);

    // ---------- Instantiate Subsystems ----------
    const textures = BZ.Textures.createAll();
    const world = new BZ.World(scene, textures, state.quality);
    const buildings = new BZ.Buildings(scene, textures, world);
    const vfx = new BZ.VFX(scene, world, state.quality);
    vfx.camera = camera;

    const audio = new BZ.Audio();
    audio.lastCamPos = camera.position;

    const destruction = new BZ.Destruction(scene, world, buildings, vfx, audio, state.quality);
    const munitions = new BZ.Munitions(scene, world, buildings, destruction, vfx, audio);
    const cameras = new BZ.Cameras(camera, renderer.domElement, world, buildings);

    munitions.selectWeapon(DEFAULT_WEAPON_ID);

    let ui = null;
    let lastHudSync = 0;
    let fpsSmooth = 60;
    let disposed = false;
    let rafId = 0;

    function refreshContourRings() {
      const w = munitions.getSelectedWeapon();
      if (!w || !state.hoverValid || state.probeMode || cameras.getMode() === 'gunner') {
        vfx.updateContourRings(0, 0, null, false);
        return;
      }
      const hob = w.allowAirburst ? munitions.airburstMeters : (w.defaultHob || 0);
      const radii = BZ.BlastMath.getContourRadii(w.tntKg || 0.1, hob, w.yieldKt || 0);
      vfx.updateContourRings(state.hoverPoint.x, state.hoverPoint.z, radii, true);
    }

    function syncTelemetryToUI() {
      if (!ui || disposed) return;
      const stats = destruction.getStats();
      const w = munitions.getSelectedWeapon();
      const last = state.lastTelemetry;
      ui.updateTelemetry({
        weaponName: last ? last.weaponName : (w ? (w.shortName || w.name) : 'Ready'),
        tntKg: last ? last.tntKg : (w ? w.tntKg : 0),
        yieldKt: last ? last.yieldKt : (w ? w.yieldKt : 0),
        isNuclear: last ? last.isNuclear : !!(w && w.isNuclear),
        peakPsoKpa: last ? last.peakPsoKpa : undefined,
        peakImpulseKpaMs: last ? last.peakImpulseKpaMs : undefined,
        arrivalSec: last ? last.arrivalSec : undefined,
        craterDiameter: last ? last.craterDiameter : 0,
        craterDepth: last ? last.craterDepth : 0,
        activeDebris: stats.activeDebris,
        destroyedPct: stats.pctDestroyed,
        treesSnapped: stats.treesSnapped,
        carsDestroyed: stats.carsDestroyed,
        burningCells: stats.burningCells,
        placedCount: munitions.getPlacedCount(),
        fps: fpsSmooth,
        simTime: state.simTime,
        isApprox: last ? last.isApprox : (w ? w.isApprox : false),
        sourceNote: last ? last.sourceNote : (w ? w.sourceNote : ''),
      });
    }

    function syncProbeToUI() {
      if (!ui || disposed) return;
      const probes = destruction.getProbes();
      if (probes && probes.length > 0) {
        ui.updateProbe(probes[probes.length - 1]);
      } else {
        ui.updateProbe(null);
      }
    }

    // Wrap applyDetonation for shake, telemetry, probes & toasts
    const origApplyDetonation = destruction.applyDetonation.bind(destruction);
    destruction.applyDetonation = function (detEvent) {
      const res = origApplyDetonation(detEvent);
      const evt = detEvent || {};
      const w = evt.weaponId ? munitions.getById(evt.weaponId) : munitions.getSelectedWeapon();
      const isNuk = !!(evt.isNuclear || (w && w.isNuclear) || evt.yieldKt > 0);
      const yieldKt = Number(evt.yieldKt) || (w ? w.yieldKt : 0) || 0;
      const tntKg = Math.max(0.01, Number(evt.tntKg) || (isNuk ? yieldKt * 1e6 : (w ? w.tntKg : 1)));

      const dx = (Number(evt.x) || 0) - camera.position.x;
      const dy = (Number(evt.y) || 0) - camera.position.y;
      const dz = (Number(evt.z) || 0) - camera.position.z;
      const camDist = Math.hypot(dx, dy, dz);

      const yieldShake = clamp(Math.pow(tntKg, 0.22) * 0.38, 0.14, isNuk ? 4.2 : 2.8);
      const attRef = isNuk ? 180 : 56;
      const distAtt = attRef / (attRef + camDist);
      cameras.addShake(yieldShake * distAtt * 1.4, camDist);

      const label = w
        ? (w.shortName || w.name)
        : (evt.weaponId === 'cookoff_fuel' ? 'Fuel Cook-off' : evt.weaponId === 'cookoff_ammo' ? 'Ammo Cook-off' : 'Detonation');

      if (!evt.isSecondary || !state.lastTelemetry) {
        state.lastTelemetry = {
          weaponName: label,
          tntKg,
          yieldKt,
          isNuclear: isNuk,
          peakPsoKpa: res.peakPsoKpa,
          peakImpulseKpaMs: res.peakImpulseKpaMs,
          arrivalSec: res.audioDelayAtCam,
          craterDiameter: res.craterDiameter,
          craterDepth: res.craterDepth,
          thermalFluenceAtCam: res.thermalFluenceAtCam || 0,
          glassed: !!res.glassed,
          destroyedCount: res.destroyedCount,
          collapsedStructures: res.collapsedStructures || [],
          isApprox: isNuk || (w ? !!w.isApprox : true),
          sourceNote: isNuk ? 'G&D 1977 fit' : (w ? (w.sourceNote || '') : 'Secondary cook-off'),
        };
      }

      if (ui && !disposed) {
        if (world.blackout && !state.blackoutNotified) {
          state.blackoutNotified = true;
          ui.showToast('Substation offline — Urban blackout');
        } else if (!evt.isSecondary && res.collapsedStructures && res.collapsedStructures.length > 0) {
          const cid = res.collapsedStructures[0];
          const stMap = buildings.structures;
          const st = stMap && (typeof stMap.get === 'function' ? stMap.get(cid) : stMap[cid]);
          ui.showToast('Collapsed: ' + (st ? st.label : cid));
        }
        syncProbeToUI();
        syncTelemetryToUI();
      }
      return res;
    };

    // ---------- Control Helpers ----------
    function selectWeapon(id) {
      const ok = munitions.selectWeapon(id);
      if (!ok) return false;
      const w = munitions.getSelectedWeapon();
      if (ui) {
        ui.setState({ weaponId: w.id, airburst: munitions.airburstMeters });
      }
      refreshContourRings();
      syncTelemetryToUI();
      return true;
    }

    function setAirburst(meters) {
      const val = munitions.setAirburst(meters);
      if (ui) ui.setState({ airburst: val });
      refreshContourRings();
      return val;
    }

    function setFuze(seconds) {
      const val = munitions.setFuze(seconds);
      if (ui) ui.setState({ fuze: val });
      return val;
    }

    function setTimeScale(scale) {
      const val = clamp(Number(scale) || 1.0, 0.02, 1.0);
      state.timeScale = val;
      audio.setTimeScale(val);
      if (ui) ui.setState({ timeScale: val });
      return val;
    }

    function setPaused(flag) {
      state.paused = !!flag;
      if (ui) ui.setState({ paused: state.paused });
      return state.paused;
    }

    function setCameraMode(mode) {
      const actual = cameras.setMode(mode);
      if (ui) ui.setState({ cameraMode: actual });
      refreshContourRings();
      return actual;
    }

    function jumpToZone(zoneId) {
      cameras.jumpToZone(zoneId);
      if (ui) ui.setState({ cameraMode: cameras.getMode() });
      refreshContourRings();
    }

    function setQuality(preset) {
      const q = preset === 'perf' ? 'perf' : 'high';
      state.quality = q;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDprFor(q)));

      const shadowSize = (detectMobile() || q === 'perf') ? 1024 : 2048;
      sunLight.shadow.mapSize.set(shadowSize, shadowSize);
      if (sunLight.shadow.map) {
        sunLight.shadow.map.dispose();
        sunLight.shadow.map = null;
      }

      vfx.setQuality(q);
      destruction.setQuality(q);
      if (ui) {
        ui.setState({ quality: q });
        ui.showToast('Quality preset: ' + (q === 'high' ? 'High' : 'Perf'));
      }
      return q;
    }

    function setHeatmap(flag) {
      state.heatmap = !!flag;
      destruction.setHeatmap(state.heatmap);
      if (ui) ui.setState({ heatmap: state.heatmap });
      return state.heatmap;
    }

    function setProbeMode(flag) {
      state.probeMode = !!flag;
      if (ui) {
        ui.setState({ probeMode: state.probeMode });
        ui.showToast(state.probeMode ? 'Probe mode ON — tap to plant gauge' : 'Probe mode OFF');
      }
      refreshContourRings();
      return state.probeMode;
    }

    function setMuted(flag) {
      state.muted = !!flag;
      audio.setMuted(state.muted);
      if (ui) ui.setState({ muted: state.muted });
      return state.muted;
    }

    function placeProbe(x, z) {
      const reading = destruction.placeProbe(x, z, destruction.lastDetEvent);
      syncProbeToUI();
      if (ui && reading) {
        const psoStr = destruction.lastDetEvent
          ? reading.psoKpa.toFixed(reading.psoKpa >= 100 ? 0 : 1) + ' kPa'
          : 'no detonation yet';
        ui.showToast('Probe placed: ' + psoStr);
      }
      return reading;
    }

    function fireAt(x, y, z, opts) {
      const res = munitions.fireAt(x, y, z, opts);
      if (res && res.type === 'placed' && ui) {
        const n = munitions.getPlacedCount();
        ui.setState({ placedCount: n });
        ui.showToast('Charge placed (' + n + ' armed)');
      }
      syncTelemetryToUI();
      return res;
    }

    function fireTank() {
      audio.unlock();
      const cur = munitions.getSelectedWeapon();
      if (!cur || cur.category !== 'armor') {
        selectWeapon('m829a4_apfsds');
      }
      if (buildings.turret && typeof buildings.turret.getMuzzleWorld === 'function') {
        const muzzle = buildings.turret.getMuzzleWorld();
        const pos = muzzle.pos || muzzle;
        const dir = muzzle.dir || { x: -1, y: 0, z: 0 };
        return fireAt(pos.x + dir.x * 80, pos.y + dir.y * 80, pos.z + dir.z * 80, { useCurrentTurretAim: true });
      }
      return fireAt(-140, 1.8, 160, { useCurrentTurretAim: false });
    }

    function detonateAllPlaced() {
      audio.unlock();
      const count = munitions.detonateAllPlaced();
      if (ui) {
        ui.setState({ placedCount: munitions.getPlacedCount() });
        ui.showToast(count > 0 ? 'Detonating ' + count + ' placed charge(s)' : 'No placed charges armed');
      }
      return count;
    }

    function resetAll() {
      state.simTime = 0;
      state.lastTelemetry = null;
      state.blackoutNotified = false;

      munitions.reset();
      world.reset();
      buildings.reset();
      destruction.reset();
      vfx.reset();
      audio.reset();
      cameras.reset();
      cameras.jumpToZone('urban');
      cameras.update(0.016);

      if (ui) {
        ui.updateProbe(null);
        ui.setState({
          cameraMode: cameras.getMode(),
          paused: state.paused,
          timeScale: state.timeScale,
          placedCount: 0,
        });
        ui.showToast('Proving ground reset');
      }
      refreshContourRings();
      syncTelemetryToUI();
    }

    // ---------- UI Wiring ----------
    ui = new BZ.UI(hudRoot, {
      onSelectWeapon: function (id) { audio.unlock(); selectWeapon(id); },
      onAirburstChange: setAirburst,
      onFuzeChange: setFuze,
      onTimeScaleChange: setTimeScale,
      onPauseToggle: function () { setPaused(!state.paused); },
      onStep: function () { stepSimulation(MAX_SIM_SUBSTEP * state.timeScale); },
      onCameraMode: setCameraMode,
      onZoneJump: jumpToZone,
      onDetonateAll: detonateAllPlaced,
      onProbeToggle: setProbeMode,
      onHeatmapToggle: setHeatmap,
      onQualityToggle: setQuality,
      onMuteToggle: setMuted,
      onReset: resetAll,
      onFireTank: fireTank,
    });
    ui.setWeapons(munitions.WEAPONS, DEFAULT_WEAPON_ID);
    ui.setState({
      weaponId: DEFAULT_WEAPON_ID,
      cameraMode: cameras.getMode(),
      paused: state.paused,
      timeScale: state.timeScale,
      airburst: munitions.airburstMeters,
      fuze: munitions.fuzeSeconds,
      quality: state.quality,
      heatmap: state.heatmap,
      probeMode: state.probeMode,
      muted: state.muted,
      placedCount: 0,
    });

    // ---------- Raycasting & Listeners ----------
    const raycaster = new T.Raycaster();
    const pointerNDC = new T.Vector2();

    function raycastScene(clientX, clientY) {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);
      const targets = world.getTargetables().concat(buildings.getRaycastMeshes());
      const hits = raycaster.intersectObjects(targets, false);
      return (hits && hits.length > 0) ? hits[0].point : null;
    }

    function handleCanvasTap(clientX, clientY) {
      if (disposed) return;
      audio.unlock();
      if (cameras.getMode() === 'gunner') {
        fireTank();
        return;
      }
      const pt = raycastScene(clientX, clientY);
      if (!pt) return;
      state.hoverPoint.x = pt.x;
      state.hoverPoint.y = pt.y;
      state.hoverPoint.z = pt.z;
      state.hoverValid = true;
      if (state.probeMode) {
        placeProbe(pt.x, pt.z);
      } else {
        fireAt(pt.x, pt.y, pt.z);
        refreshContourRings();
      }
    }

    const domEl = renderer.domElement;

    function onPointerMove(e) {
      if (e.pointerType === 'touch') return;
      const pt = raycastScene(e.clientX, e.clientY);
      if (pt) {
        state.hoverPoint.x = pt.x;
        state.hoverPoint.y = pt.y;
        state.hoverPoint.z = pt.z;
        state.hoverValid = true;
      } else {
        state.hoverValid = false;
      }
      refreshContourRings();
    }

    function onCanvasClick(e) {
      if (cameras.isDragging()) return;
      handleCanvasTap(e.clientX, e.clientY);
    }

    let touchStartX = 0, touchStartY = 0, touchStartTime = 0, touchMulti = false;
    function onTouchStart(e) {
      if (!e.touches) return;
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartTime = performance.now();
        touchMulti = false;
      } else {
        touchMulti = true;
      }
    }
    function onTouchEnd(e) {
      if (touchMulti || !e.changedTouches || e.changedTouches.length !== 1) return;
      const dtMs = performance.now() - touchStartTime;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (dtMs < 350 && Math.hypot(dx, dy) < 10) {
        handleCanvasTap(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
      }
    }

    function onKeyDown(e) {
      const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const code = e.code || '';
      if (code === 'Space') { e.preventDefault(); setPaused(!state.paused); }
      else if (code === 'Period') { stepSimulation(MAX_SIM_SUBSTEP * state.timeScale); }
      else if (code === 'Enter') {
        if (munitions.getPlacedCount() > 0) detonateAllPlaced();
        else fireTank();
      }
      else if (code === 'KeyR') { resetAll(); }
      else if (code === 'Digit1') { setCameraMode('orbit'); }
      else if (code === 'Digit2') { setCameraMode('follow'); }
      else if (code === 'Digit3') { setCameraMode('ground'); }
      else if (code === 'Digit4') { setCameraMode('aerial'); }
      else if (code === 'Digit5') { setCameraMode('gunner'); }
      else if (code === 'KeyH') { setHeatmap(!state.heatmap); }
      else if (code === 'KeyP') { setProbeMode(!state.probeMode); }
      else if (code === 'KeyM') { setMuted(!state.muted); }
    }

    function onResize() {
      if (disposed) return;
      const w = Math.max(1, (canvasWrap && canvasWrap.clientWidth) || window.innerWidth || 1280);
      const h = Math.max(1, (canvasWrap && canvasWrap.clientHeight) || window.innerHeight || 720);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDprFor(state.quality)));
      renderer.setSize(w, h);
      cameras.resize(w, h);
    }

    domEl.addEventListener('pointermove', onPointerMove);
    domEl.addEventListener('click', onCanvasClick);
    domEl.addEventListener('touchstart', onTouchStart, { passive: true });
    domEl.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    // ---------- Sim Loop ----------
    function advanceSim(dt) {
      if (dt <= 0) return;
      munitions.update(dt);
      destruction.update(dt);
      vfx.update(dt);
      world.update(dt);
      buildings.update(dt, world.blackout);
      audio.update(dt);
      cameras.setFollowTarget(munitions.getFollowTarget());
      state.simTime += dt;
    }

    function stepSimulation(dtSeconds) {
      if (disposed) return;
      let rem = Math.max(0, Number(dtSeconds) || 0.016);
      while (rem > 0) {
        const sub = Math.min(rem, MAX_SIM_SUBSTEP);
        advanceSim(sub);
        rem -= sub;
      }
      cameras.update(0.016);
      renderer.render(scene, camera);
      syncTelemetryToUI();
    }

    cameras.jumpToZone('urban');
    cameras.update(0.016);
    cameras.setPose([-72, 66, 10], [-152, 5, -98]);
    renderer.render(scene, camera);
    syncTelemetryToUI();

    let lastFrameMs = performance.now();
    function animate(nowMs) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const rawDt = clamp((nowMs - lastFrameMs) / 1000, 0.001, MAX_RAW_DT);
      lastFrameMs = nowMs;

      fpsSmooth = fpsSmooth * 0.9 + (1 / rawDt) * 0.1;
      if (!state.paused) {
        advanceSim(rawDt * state.timeScale);
      }
      cameras.update(rawDt);
      renderer.render(scene, camera);

      if (nowMs - lastHudSync > 100) {
        lastHudSync = nowMs;
        syncTelemetryToUI();
      }
    }

    function dispose() {
      if (disposed) return;
      disposed = true;
      simApi.ready = false;

      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }

      domEl.removeEventListener('pointermove', onPointerMove);
      domEl.removeEventListener('click', onCanvasClick);
      domEl.removeEventListener('touchstart', onTouchStart);
      domEl.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);

      const safeCall = (obj, fn) => {
        try { if (obj && typeof obj[fn] === 'function') obj[fn](); } catch (_e) {}
      };
      safeCall(ui, 'dispose');
      safeCall(cameras, 'dispose');
      safeCall(audio, 'dispose');
      safeCall(munitions, 'dispose');
      safeCall(destruction, 'dispose');
      safeCall(vfx, 'dispose');
      safeCall(buildings, 'dispose');
      safeCall(world, 'dispose');
      safeCall(BZ.Textures, 'disposeAll');

      if (envRT) {
        try { envRT.dispose(); } catch (_e) {}
        envRT = null;
      }
      scene.environment = null;
      if (sunLight.shadow && sunLight.shadow.map) {
        try { sunLight.shadow.map.dispose(); } catch (_e) {}
        sunLight.shadow.map = null;
      }

      try { renderer.dispose(); } catch (_e) {}
      try {
        const gl = renderer.getContext ? renderer.getContext() : null;
        const ext = gl && gl.getExtension && gl.getExtension('WEBGL_lose_context');
        if (ext && typeof ext.loseContext === 'function') ext.loseContext();
      } catch (_e) {}

      if (canvasWrap && canvasWrap.replaceChildren) canvasWrap.replaceChildren();
      if (hudRoot && hudRoot.replaceChildren) hudRoot.replaceChildren();

      if (window.__SIM__ === simApi) {
        window.__SIM__ = null;
      }
      if (activeDispose === dispose) {
        activeDispose = null;
      }
    }

    const simApi = {
      version: '3.0.0',
      ready: true,
      getState: function () {
        return {
          time: state.simTime,
          paused: state.paused,
          timeScale: state.timeScale,
          weaponId: munitions.getSelectedWeapon() ? munitions.getSelectedWeapon().id : null,
          airburst: munitions.airburstMeters,
          fuze: munitions.fuzeSeconds,
          cameraMode: cameras.getMode(),
          cameraPose: cameras.getPose(),
          quality: state.quality,
          heatmap: state.heatmap,
          probeMode: state.probeMode,
          muted: state.muted,
          placedCount: munitions.getPlacedCount(),
          fps: Math.round(fpsSmooth),
          lastTelemetry: state.lastTelemetry,
          stats: destruction.getStats(),
          vfxCounts: vfx.getActiveCounts(),
          fireStats: destruction.getFireStats(),
          forestStats: destruction.getForestStats(),
        };
      },
      selectWeapon,
      setAirburst,
      setFuze,
      setTimeScale,
      setPaused,
      step: stepSimulation,
      setCameraMode,
      jumpToZone,
      setCameraPose: function (posArr, targetArr) {
        cameras.setPose(posArr, targetArr);
        renderer.render(scene, camera);
      },
      setQuality,
      setHeatmap,
      setProbeMode,
      setMuted,
      fireAt,
      detonateImmediate: function (x, y, z, weaponId, opts) {
        return munitions.detonateImmediate(x, y, z, weaponId, opts);
      },
      detonateAllPlaced,
      placeProbe,
      getTerrainHeight: function (x, z) {
        return world.getTerrainHeight(x, z);
      },
      getStructureStates: function () {
        return buildings.getStructureStates();
      },
      getVehicleStates: function () {
        return destruction.getVehicleStates();
      },
      getForestStats: function () {
        return destruction.getForestStats();
      },
      evaluateBlast: function (tntKg, range, hob, opts) {
        return BZ.BlastMath.evaluate(tntKg, range, hob, opts);
      },
      evaluateNuclear: function (yieldKt, range, hob, opts) {
        return BZ.BlastMath.evaluateNuclear(yieldKt, range, hob, opts);
      },
      reset: function () {
        resetAll();
        renderer.render(scene, camera);
      },
      dispose,
    };

    window.__SIM__ = simApi;
    activeDispose = dispose;
    rafId = requestAnimationFrame(animate);

    return { sim: simApi, dispose };
  }

  window.bootBlastZoneV3 = bootBlastZoneV3;
})();
