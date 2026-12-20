# Blast Zone v3 — Module & Integration Contract

> **Self-contained single source of truth** for parallel Workers A, B, C, D and the Phase 3 Integrator.
> Every constraint, allowed Three.js symbol, physics equation, coordinate rule, class/method signature, data shape, DOM ID, CSS breakpoint, and `window.__SIM__` hook is frozen here.

---

## 1. Hard Gates & Canvas Sandbox Rules

Every worker **must** pass all 6 gates with zero exceptions.

### 1.1 Size Budget & Per-Module Unminified Source Caps

Published single-file output **must be `< 750 KB`**: tree-shaken minified Three.js (`44` symbols) is `~485 KB`, so all minified game JS must be `<= 230 KB` and inline CSS `<= 15 KB`.

| Module | Owner | Max Unminified Cap | Notes |
|---|---|---:|---|
| `src/blast_math.js` | Worker A | `22 KB` | Swisdak, G&D nuclear fits, Friedlander, armor/bunker math |
| `src/destruction.js` | Worker A | `60 KB` | Roads fracture, cars, armor/turret toss, trees, fire grid, BFS collapse |
| `src/munitions.js` | Worker B | `50 KB` | 22 weapons (incl. 3 nukes), ballistics/salvo/strafe/turret |
| `src/vfx.js` | Worker B | `60 KB` | Double flash, Wilson, toroidal mushroom+stem, thermal/fire, scorch, spall, debris |
| `src/textures.js` | Worker C | `25 KB` | Procedural `CanvasTexture` PBR maps + material cache |
| `src/world.js` | Worker C | `45 KB` | 1 km heightfield, deformable roads, 450 instanced trees, street props, water |
| `src/buildings.js` | Worker C | `90 KB` | Urban + Armor Bay + Bunker Compound + Forest props + 24 civ vehicles |
| `src/audio.js` | Worker D | `22 KB` | 343 m/s Web Audio synth (conventional, nuke, armor, fire, BRRRT) |
| `src/cameras.js` | Worker D | `30 KB` | 5 camera modes + shake + mobile touch |
| `src/ui.js` | Worker D | `38 KB` | Mobile-first thumb-dock, tabbed weapon sheet, Friedlander 2D canvas, desktop panels |
| `src/main.js` | Integrator | `28 KB` | `bootBlastZoneV3`, loop, raycast, `window.__SIM__`, `dispose()` |
| **Total Game JS** | — | **`470 KB`** | Minifies to `<= 230 KB` |
| `src/template.html` CSS | Worker D | `15 KB` | Inline CSS only, zero external fonts/URLs |

*Size discipline*: prefer compact data tables, procedural helper functions, and `InstancedMesh` over repeated hand-written geometry; no large comment blocks; no dead code.

### 1.2 NEVER Read or Write `window.THREE` — Allowed 44 Symbols

The host defines `window.THREE` read-only. **Every module must start with:**
```js
const BZ = (window.BZ = window.BZ || {});
const THREE = window.__BZ_THREE__;
```
Never reference `window.THREE` anywhere in `src/*.js`. Workers may ONLY use these **44** exported symbols matching `/workspace/blastzone-v3/entry_three_bz.js` (adding a symbol requires updating both this list and `entry_three_bz.js`):

```
ACESFilmicToneMapping  AdditiveBlending       BoxGeometry            BufferAttribute
BufferGeometry         CanvasTexture          Color                  ConeGeometry
CylinderGeometry       DirectionalLight       DoubleSide             DynamicDrawUsage
EquirectangularReflectionMapping  Float32BufferAttribute  Fog         FrontSide
Group                  HemisphereLight        IcosahedronGeometry    InstancedMesh
LineBasicMaterial      LineSegments           Mesh                   MeshBasicMaterial
MeshLambertMaterial    MeshStandardMaterial   Object3D               OctahedronGeometry
PCFSoftShadowMap       PMREMGenerator         PerspectiveCamera      PlaneGeometry
PointLight             Quaternion             Raycaster              RepeatWrapping
RingGeometry           SRGBColorSpace         Scene                  ShaderMaterial
SphereGeometry         Vector2                Vector3                WebGLRenderer
```

### 1.3 Forbidden Strings in All Game JS

Build lint rejects any occurrence of:
- `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `DOMParser`, `document.write`
- `eval(`, `new Function`
- `setAttribute` — forbidden on BOTH DOM elements AND `BufferGeometry`! Use **`geom._setAttr(name, attr)`** (the bootstrap/build aliases `BufferGeometry.prototype._setAttr = BufferGeometry.prototype.setAttribute`).
- ES `import` / `export` statements
- Any `http://` or `https://` string
- `fetch`, `XMLHttpRequest`
- `window.THREE`

All DOM must be built using `document.createElement`, `textContent`, `className`, `classList`, `dataset`, `style.*`, `appendChild`, `replaceChildren`, and direct JS element properties (`id`, `type`, `min`, `max`, `step`, `value`, `title`, `disabled`, `checked`, `width`, `height`).

### 1.4 React StrictMode Safe Boot & Dispose Lifecycle

- `src/main.js` exposes `window.bootBlastZoneV3 = function(wrapEl, hudEl) { ... return { sim, dispose }; };`.
- Calling `bootBlastZoneV3` when an instance is already mounted **automatically disposes** the prior instance first.
- No module-level one-shot flags that block remounting. Every module implements a `dispose()` method (or `disposeAll()` on `BZ.Textures`) that removes all DOM/window listeners, cancels rAF loops and timers, closes/stops `AudioContext`, disposes geometries/materials/textures, calls `renderer.dispose()` (and drops WebGL cleanly), and clears `wrapEl`/`hudEl`.
- `window.__SIM__.dispose()` invokes the active teardown.

### 1.5 Linear RGB Vertex Colors & Outward CCW Winding

- Three.js r160 interprets vertex color buffers as **linear RGB**. Convert every sRGB channel `c ∈ [0, 1]` with `BZ.srgbToLinear(c)`.
- All custom `BufferGeometry` meshes (arch vaults, mushroom torus/stem, condensation domes, deformable road strips) must use outward CCW triangle winding and valid outward normals.

### 1.6 Mobile Performance Budgets (30+ fps Target)

- Shadow map: `2048` desktop, `1024` mobile (`innerWidth <= 768` or `perf` preset).
- `devicePixelRatio`: capped at `1.5` on mobile (`innerWidth <= 768` or coarse pointer), `2.0` on desktop.

| Pool | `high` Preset | `perf` Preset |
|---|---:|---:|
| Dynamic rigid-body debris chunks | `220` | `100` |
| VFX fire/smoke/dust particles | `450` | `200` |
| Glass shards | `160` | `70` |
| Glowing embers | `120` | `50` |
| Scorch decals | `32` | `16` |
| Simultaneous flash point lights | `2` | `1` |
| Active fire grid cells (visual emitters) | `64` | `28` |

---

## 2. Namespace, Coordinates, Load Order & Worker Ownership

- **Namespace**: `const BZ = (window.BZ = window.BZ || {});`
- **Coordinate System**: Right-handed **Y-up**, `1 unit = 1 meter`, base ground `Y = 0.0`, `+X` East, `-X` West, `-Z` North, `+Z` South.
- **Map Bounds**: `X, Z ∈ [-500, +500]` (`1000 m × 1000 m`), heightfield `200 × 200` segments (`5.0 m` cell), groundwater plane `Y = -2.2 m`.
- **Exact Script Load Order**:
  1. `src/blast_math.js`
  2. `src/textures.js`
  3. `src/world.js`
  4. `src/buildings.js`
  5. `src/destruction.js`
  6. `src/munitions.js`
  7. `src/vfx.js`
  8. `src/audio.js`
  9. `src/cameras.js`
  10. `src/ui.js`
  11. `src/main.js`

| Owner | Exclusively Owned Files |
|---|---|
| **Worker A** | `src/blast_math.js`, `src/destruction.js` |
| **Worker B** | `src/munitions.js`, `src/vfx.js` |
| **Worker C** | `src/textures.js`, `src/world.js`, `src/buildings.js` |
| **Worker D** | `src/audio.js`, `src/cameras.js`, `src/ui.js`, `src/template.html` |
| **Phase 3 Integrator** | `src/main.js`, `build.mjs`, `scripts/verify.mjs` |

No worker may modify files outside its owned list.

---

## 3. Exact Physics Equations & Verification Numbers

### 3.1 Conventional Airblast — Swisdak (1994) / Kingery-Bulmash (1984)

`effW = Math.max(0.01, hob > 1.0 ? tntKg / 1.8 : tntKg)`, `W13 = Math.cbrt(effW)`, `Z = Math.max(0.2, range / W13)`, `l = Math.log(Z)`, `P0 = 101.325 kPa`, `c0 = 343 m/s`.

- **`Pso(Z)` [kPa]**:
  - `Z < 2.9`: `exp(7.2106 - 2.1069*l - 0.3229*l^2 + 0.1117*l^3 + 0.0685*l^4)`
  - `2.9 <= Z < 23.8`: `exp(7.5938 - 3.0523*l + 0.40977*l^2 + 0.0261*l^3 - 0.01267*l^4)`
  - `Z >= 23.8`: `exp(6.0536 - 1.4066*l)`
- **`Pr(Z)` [kPa]**:
  - `Z < 2.0`: `min(14*Pso, exp(9.006 - 2.6893*l - 0.6295*l^2 + 0.1011*l^3 + 0.29255*l^4))`
  - `2.0 <= Z < 40.0`: `min(14*Pso, exp(8.8396 - 1.733*l - 2.64*l^2 + 2.293*l^3 - 0.8232*l^4 + 0.14247*l^5 - 0.0099*l^6))`
  - `Z >= 40.0`: `2 * Pso * (7*P0 + 4*Pso) / (7*P0 + Pso)`
- **`Is / W^(1/3)` [kPa·ms / kg^(1/3)]**:
  - `Z < 0.96`: `exp(5.522 + 1.117*l + 0.6*l^2 - 0.292*l^3 - 0.087*l^4)`
  - `0.96 <= Z < 2.38`: `exp(5.465 - 0.308*l - 1.464*l^2 + 1.362*l^3 - 0.432*l^4)`
  - `2.38 <= Z < 33.7`: `exp(5.2749 - 0.4677*l - 0.2499*l^2 + 0.0588*l^3 - 0.00554*l^4)`
  - `Z >= 33.7`: `exp(5.9825 - 1.062*l)` (`Is = isScaled * W13`)
- **`ta / W^(1/3)` [ms / kg^(1/3)]**:
  - `Z < 1.32`: `exp(-0.7604 + 1.8058*l + 0.1257*l^2 - 0.0437*l^3 - 0.031*l^4 - 0.00669*l^5)`
  - `1.32 <= Z < 40.0`: `exp(-0.7137 + 1.5732*l + 0.5561*l^2 - 0.4213*l^3 + 0.1054*l^4 - 0.00929*l^5)`
  - `Z >= 40.0`: `ta40 + (Z - 40.0) / 0.343` (`taSec = taScaled * W13 / 1000`)
- **`td / W^(1/3)` [ms / kg^(1/3)]**:
  - `Z < 1.02`: `exp(0.5426 + 3.2299*l - 1.5931*l^2 - 5.9667*l^3 - 4.0815*l^4 - 0.9149*l^5)`
  - `1.02 <= Z < 2.8`: `exp(0.544 + 2.7082*l - 9.7354*l^2 + 14.3425*l^3 - 9.7791*l^4 + 2.8535*l^5)`
  - `2.8 <= Z < 40.0`: `exp(-2.4608 + 7.1639*l - 5.6215*l^2 + 2.2711*l^3 - 0.44994*l^4 + 0.03486*l^5)`
  - `Z >= 40.0`: `td40 * (Z / 40.0)^0.18` (`tdSec = tdScaled * W13 / 1000`)
- **Shock velocity `U` [m/s]**: `343 * sqrt(1 + (6/7) * (Pso / 101.325))`
- **Negative phase (approx)**: `pNegKpa = -min(35, Pso * 0.28 / (1 + 0.015 * Pso))`, `tNegSec = tdSec * 2.4`, `iNegKpaMs = 0.45 * abs(pNegKpa) * tNegSec * 1000`.

### 3.2 Nuclear — Glasstone & Dolan (1977) Analytical Fits (NOT Hydrocode)

Explicitly flagged `model: 'glasstone_dolan_fit'` and `isApprox: true` in API responses & UI telemetry. Let `W = Math.max(0.001, yieldKt)`, `W13 = Math.cbrt(W)`, `slant = Math.max(1, Math.hypot(horizRange, hob))`, `r1 = Math.max(10, slant / W13)`, `isAir = hob > 1.0`.

- **Free-air overpressure fit**: `gdFreeAirPso(r) = 101.325 * (2.6e6 / r^3 + 6.8e3 / r^1.82 + 84 / r^1.08)` [kPa]
- **Surface burst (`!isAir`)**: `psoKpa = gdFreeAirPso(r1 / Math.cbrt(1.8))`
- **Airburst (`isAir`)**: `ratio = horizRange / Math.max(1, hob)`, `machFactor = Math.min(1.9, 1.15 + 0.72 * (ratio / (0.85 + ratio)))`, `psoKpa = gdFreeAirPso(r1) * machFactor`
- **Reflected `prKpa`**: Rankine-Hugoniot `2 * pso * (7*P0 + 4*pso) / (7*P0 + pso)`
- **Arrival, duration & impulse**: `U_avg = 343 * sqrt(1 + 0.55 * (psoKpa / P0))`, `taSec = slant / U_avg`, `tdSec = W13 * (0.14 + 0.16 * Math.log(1 + r1 / 80))`, `isKpaMs = 0.36 * psoKpa * tdSec * 1000`
- **Thermal fluence (`cal/cm²`)**: `fTh = isAir ? 0.35 : 0.25`, `transmittance = Math.exp(-slant / 6000)` (20 km visibility clear air), `Q = (fTh * W * 1e8 / (4 * Math.PI * slant * slant)) * transmittance`
- **Fireball & double flash**: `fireballRadiusM = (isAir ? 44.2 : 54.9) * Math.pow(W, 0.4)`, `t1MaxSec = 0.0025 * Math.pow(W, 0.44)`, `tMinSec = 0.006 * Math.pow(W, 0.44)`, `t2MaxSec = 0.0417 * Math.pow(W, 0.44)`
- **Nuclear crater**: `hobFactor = hob <= 0 ? 1.0 : Math.max(0, 1.0 - hob / (1.2 * fireballRadiusM))`, `craterRadius = 19.0 * Math.pow(W, 0.30) * hobFactor`, `craterDepth = 4.6 * Math.pow(W, 0.30) * hobFactor`, `glassed = W >= 0.01 && craterDepth >= 0.8`.

**Sanity Targets (verify in tests)**:
| Case | `R_fb` | `t_2max` | Crater `R/D` | `Pso` @ 150 m | `Pso` @ 500 m | `Pso` @ 1000 m | `Q` @ 500 m |
|---|---:|---:|---:|---:|---:|---:|---:|
| M388 `0.02 kt`, `HOB 12 m` | `9.2 m` | `7.5 ms` | `0 / 0 m` | `32.5 kPa` | `6.2 kPa` | `2.7 kPa` | `0.2 cal/cm²` |
| B61-12 `0.3 kt`, `HOB 0 m` | `33.9 m` | `24.6 ms` | `13.2 / 3.2 m` | `124.5 kPa` | `15.2 kPa` | `5.7 kPa` | `2.2 cal/cm²` |
| B61-12 `0.3 kt`, `HOB 35 m` | `27.3 m` | `24.6 ms` | `0 / 0 m` | `140.4 kPa` | `20.8 kPa` | `8.1 kPa` | `3.1 cal/cm²` |
| W80 `5.0 kt`, `HOB 160 m` | `84.1 m` | `84.7 ms` | `0 / 0 m` | `412.8 kPa` | `80.9 kPa` | `28.7 kPa` | `46.3 cal/cm²` |

### 3.3 Friedlander `P(t)` Waveform

`P(t) = Pso * (1 - t/td) * exp(-b * t/td)` for `t ∈ [0, td + tNeg]`. Decay parameter `b` solves `(b - 1 + e^-b) / b^2 = clamp((Is / 1000) / (Pso * td), 0.05, 0.495)` by 24-step bisection on `[0.01, 20.0]`. Peak suction is `min(pNegKpa, sampleFriedlander(t_negPeak))`.

### 3.4 Armor / Vehicle Penetration Matrix (`BZ.BlastMath.ARMOR_CLASSES`)

Each entry: `{ front: [ke, ce], side: [ke, ce], rear: [ke, ce], top: [ke, ce], opKillKpa, turretTossOnHullPen, flammableFuel }`.

| Key | Front `[KE,CE]` | Side `[KE,CE]` | Rear `[KE,CE]` | Top `[KE,CE]` | OP Kill | Special |
|---|---:|---:|---:|---:|---:|---|
| `mbt_m1a2` | `[720,1200]` | `[200,320]` | `[70,90]` | `[55,70]` | `220` | Heavy composite |
| `mbt_t72` | `[520,780]` | `[120,220]` | `[60,80]` | `[40,55]` | `180` | `turretTossOnHullPen: true` |
| `ifv_bmp` | `[38,55]` | `[20,28]` | `[16,20]` | `[12,16]` | `75` | Shredded by 30 mm / HEAT |
| `truck_mil` | `[6,6]` | `[4,4]` | `[4,4]` | `[3,3]` | `28` | `flammableFuel: true` |
| `sam_tel` | `[12,15]` | `[8,10]` | `[6,8]` | `[5,6]` | `35` | Missile canister cook-off |
| `civ_vehicle` | `[4,4]` | `[3,3]` | `[3,3]` | `[2,2]` | `22` | `flammableFuel: true`, flip/crush |
| `plate_100` | `[200,200]` | `[200,200]` | `[200,200]` | `[100,100]` | `450` | Test plate |
| `plate_250` | `[500,500]` | `[500,500]` | `[500,500]` | `[250,250]` | `450` | Test plate |
| `plate_400` | `[800,800]` | `[800,800]` | `[800,800]` | `[400,400]` | `450` | Test plate |
| `pillbox_rc` | `[420,500]` | `[420,500]` | `[320,380]` | `[420,500]` | `140` | Interior ammo cook-off |

Outcome: `ratio = penMm / losMm`. `< 0.85` → `'no_pen'`; `< 1.0` → `'partial_pen'`; `>= 1.0` → `'pen'`; lethal HP → `'catastrophic_kill'`; `turretTossOnHullPen` + hull pen (or OP >= 180) → `'turret_toss'`.

---

## 4. Exact Zone & Coordinate Summary

| Zone ID | Label | X Bounds | Z Bounds | Center `(X, Y, Z)` | Key Landmarks |
|---|---|---|---|---|---|
| `urban` | Urban District | `[-360, -14]` | `[-360, -14]` | `(-164, 0, -164)` | Office tower `(-56,-56)`, Garage `(-164,-56)`, Apt `(-56,-164)`, Strip `(-164,-148)`, Gas `(-164,-188)`, Substation `(-276,-60)`, Truss bridge `(-222,-164)`, 24 cars, 100 poles |
| `armor` | Armor & Vehicle Bay | `[-360, -14]` | `[+14, +360]` | `(-150, 0, +160)` | Playable turret `(-54,160)`, M1A2 `(-154,132)`, 2× T-72 `(-140,160)`/`(-210,192)`, 2× BMP, 3× trucks, 3× RHA plates, Pillbox `(-150,82)`, Dragon's Teeth, Revetment |
| `bunker` | Bunker Compound | `[+14, +360]` | `[+14, +360]` | `(+180, 0, +180)` | Command tunnel `(180,160)` (`Y=-10..-2`, `3 m` RC slab, 3 vents), HAS `(180,240)`, SAM/TEL `(118,236)`, Radar `(262,112)`, 2× Guard towers, 2× Ammo, Fuel farm `(259,180)` |
| `forest` | Small Forest | `[+14, +360]` | `[-360, -14]` | `(+180, 0, -180)` | 450 instanced trees (280 pines + 170 deciduous), clearing `r=28 m`, Watchtower `(156,-156)`, Timber cabin `(204,-156)` |

---

## 5. Module Contracts (All 11 Modules)

### 5.1 `src/blast_math.js` → `BZ.srgbToLinear`, `BZ.BlastMath` (Worker A)

- `BZ.srgbToLinear(c)` → `Math.pow(Math.max(0, Math.min(1, c)), 2.2)`
- Constants: `P0_KPA = 101.325`, `SPEED_OF_SOUND = 343`, `TNT_EQ`, `THRESHOLDS` (v2 keys: `glass`, `timber`, `brick`, `cmu`, `concrete`, `rc_heavy`, `steel`, `rha`, `fuel`, `ammo`), `ARMOR_CLASSES`, `TREE_THRESHOLDS`:
  ```js
  TREE_THRESHOLDS = { scorchCalCm2: 4.0, igniteCalCm2: 8.0, bendKpa: 14.0, stripKpa: 20.0, snapKpa: 28.0 }
  ```
- Methods:
  - `getTntEquivalence(explosiveMassKg, explosiveType)` → `number`
  - `evaluate(tntKg, rangeMeters, hobMeters = 0, options = {})` → `{ model: 'swisdak_1994', tntKg, effectiveW, range, hob, Z, psoKpa, prKpa, isKpaMs, taSec, tdSec, shockVelocityMs, pNegKpa, tNegSec, iNegKpaMs, machFactor, isAirburst, audioDelaySec, thermalFluenceCalCm2: 0 }`
  - `evaluateNuclear(yieldKt, horizRangeMeters, hobMeters = 0, options = {})` → `{ model: 'glasstone_dolan_fit', isApprox: true, yieldKt, tntKg, range, slantRange, hob, psoKpa, prKpa, isKpaMs, taSec, tdSec, shockVelocityMs, pNegKpa, tNegSec, iNegKpaMs, machFactor, isAirburst, audioDelaySec, thermalFluenceCalCm2, transmittance, fireballRadiusM, t1MaxSec, tMinSec, t2MaxSec, craterRadius, craterDepth, glassed }`
  - `evaluateThermal(yieldKt, slantRangeMeters, isAirburst = true)` → `{ fluenceCalCm2, transmittance, scorch, ignite }`
  - `solveFriedlanderB(psoKpa, tdSec, isKpaMs)` → `number` (`b`)
  - `sampleFriedlander(tSec, psoKpa, tdSec, b)` → `number` (kPa)
  - `buildWaveform(blastResult, sampleCount = 64)` → exact shape consumed by UI mini-graph:
    ```js
    {
      taSec, psoKpa, tdSec, isKpaMs, peakSuctionKpa, tNegSec, b,
      totalDurSec,                // tdSec + tNegSec
      timesSec: Float32Array,     // length sampleCount, 0..totalDurSec (relative to taSec)
      pressuresKpa: Float32Array, // length sampleCount, P(t) in kPa (positive then negative)
      minKpa, maxKpa
    }
    ```
  - `radiusForOverpressure(tntKg, targetPsoKpa, hobMeters = 0, yieldKt = 0)` → `number` (meters; searches `[0.1, 1200]`)
  - `getContourRadii(tntKg, hobMeters = 0, yieldKt = 0)` → `{ glass: r_1_28, brick: r_11_0, concrete: r_26_6 }`
  - `estimateCrater(tntKg, hobMeters = 0, buriedDepth = 0, yieldKt = 0)` → `{ radius, depth, rimHeight, ejectaRadius, glassed }`
  - `evaluateDamageFraction(psoKpa, isKpaMs, matKey)` → `number`
  - `predictMaterialOutcomes(psoKpa, isKpaMs)` → `{ glass, timber, brick, cmu, concrete, steel }`
  - `checkArmorPenetration(losThicknessMm, penMm)` → `{ penetrated, ratio, spallSeverity }`
  - `checkVehiclePenetration(vehicleClass, facing, angleRad, penMm, penMode, isHull)` → `{ facing, losMm, penMm, ratio, outcome, spallSeverity }` (`facing`: `'front'|'side'|'rear'|'top'`; `penMode`: `'ke'|'ce'|'hesh'|'he'|'bunker'`; `outcome`: `'no_pen'|'partial_pen'|'pen'|'catastrophic_kill'|'turret_toss'`)
  - `checkBunkerPenetration(penDepthRcM, penDepthSoilM, bursterSlabM, overburdenM)` → `{ defeated, depthAchievedM, effectiveSlabMm, ratio }`

### 5.2 `src/textures.js` → `BZ.Textures` (Worker C)

Procedural `CanvasTexture` generator (zero external images, `SRGBColorSpace` for albedo maps, `geom._setAttr` never needed here).
- `createAll()` → cached map: v2 keys (`concrete`, `brick`, `cmu`, `timber`, `glass`, `steel`, `rha`, `asphalt`, `desert`, `scorch`, `woodDeck`, `hazardStripe`, `fuelTank`, `shippingContainer`, `ringPad`, `waterNormal`) + v3 additions: `roadGravelRebar`, `charredMetal`, `glassedCrater`, `pineBark`, `pineFoliage`, `decidBark`, `decidFoliage`, `hesco`.
- `getMaterial(name, opts)` → cached/configured `THREE.MeshStandardMaterial`.
- `disposeAll()` → disposes all cached textures and materials and resets caches so StrictMode remounts regenerate cleanly.

### 5.3 `src/world.js` → `BZ.World` (Worker C)

Class `BZ.World(scene, textures, quality)`:
- Terrain spec: `size: 1000`, `segments: 200`, `cellSize: 5.0`, `halfSize: 500`, `groundwaterY: -2.2`.
- Pre-sculpts Armor Bay berms (`armor_berm_n/e1/e2/w`), bunker tunnel overburden mound (`(180,160)`, peaking `Y = +4.5 m`), and perimeter hills outside `|X|>430` or `|Z|>430`.
- **Destructible roads**: subdivided road strip meshes (`~3 m` segments) conform to `getTerrainHeight(x, z) + 0.04 m`. When `deformRoads(cx, cz, radius, depth)` runs, road vertices inside craters drop seamlessly with the heightfield, crater core vertices blend to gravel/rebar vertex color (linear RGB) and mark `roadFractureCount` — zero floating road quads.
- **450-tree instanced forest**: `4` `InstancedMesh`es (`pineTrunks`, `pineCanopies`, `decidTrunks`, `decidCanopies`, `280` pines + `170` deciduous). Each tree record: `{ id, kind: 'pine'|'decid', x, y, z, scale, yaw, tiltX, tiltZ, bendAngle, bendDirX, bendDirZ, snapped, stripped, scorched, burning, burnTimer, hp }`.
- **100 street furniture props**: `60` streetlights, `16` traffic signals, `24` power poles (`InstancedMesh`). Each record: `{ id, kind: 'lamp'|'signal'|'pole', x, y, z, yaw, tiltX, tiltZ, snapped, lit }`.
- **Public API**:
  - `getTerrainHeight(x, z)` → `number`
  - `getTerrainNormal(x, z)` → `THREE.Vector3`
  - `applyCrater(cx, cz, radius, depth, rimHeight, scorchRadius, opts)` → `{ actualDepth, maxRadius, waterExposed, roadFractured, glassed }` (`opts`: `{ glassed: boolean }`)
  - `deformRoads(cx, cz, radius, depth)` → `number` (count of fractured road vertices)
  - `raycastTerrain(raycaster)` → `THREE.Vector3 | null`
  - `isBlockedByTerrain(ax, ay, az, bx, by, bz)` → `number` (`0..1`)
  - `setBlackout(isBlackout)` → toggles Urban streetlamp/signal/window emissives
  - `getForestData()` → `{ trees, getStats() }`
  - `updateTreeInstances()` → syncs dirty tree states into the 4 `InstancedMesh`es
  - `getStreetProps()` → array of 100 furniture records
  - `updateStreetPropInstances()` → syncs snapped/bent poles & lamps
  - `getZonePreset(zoneId)` → `{ name, center: [x,y,z], camOffset: [x,y,z], aerialOffset: [x,y,z] }` for `'urban' | 'armor' | 'bunker' | 'forest'`
  - `getMesh()`, `getTargetables()`
  - `update(dt)`, `reset()`, `dispose()`

### 5.4 `src/buildings.js` → `BZ.Buildings` (Worker C)

Class `BZ.Buildings(scene, textures, world)`:
Builds every structure in `DESIGN_V3.md` §2 at exact non-overlapping coordinates.
- **Structure Element Data Shape** (v2-compatible + v3 fields):
  ```js
  {
    id, structureId, zone, mat, role, mesh,
    pos: { x, y, z }, size: { x, y, z }, grid: { gx, gy, gz },
    hp: 1.0, alive: true, anchored: boolean, baseColor,
    losThicknessMm: 0, slopeDeg: 0,
    cookoffGroup: null, cookoffOrder: 0, neighbors: [],
    // v3 additions:
    underground: false, bursterSlabM: 0, overburdenM: 0,
    flammable: false, burning: false, burnTimer: 0
  }
  ```
- **Structure Metadata Shape**: v2 fields + `{ undergroundDepthM, bursterSlabM, overburdenM, vehicleClass, facingYawRad, pancakeCollapse }`.
- **24 Civilian Vehicles** (3 pooled `InstancedMesh`es: chassis, cabin/glass, wheels):
  Each record: `{ id, kind: 'sedan'|'suv'|'truck', x, y, z, vx, vy, vz, rx, ry, rz, avx, avy, avz, sx, sy, sz, yaw, hp, crushed, charred, glassBroken, burning, cookedOff, settled, active }`.
- **Military Target Vehicles** (`getTargetVehicles()`):
  Each record: `{ id, structureId, vehicleClass, x, y, z, yawRad, hp, alive, destroyed, turretTossed, burning, hullGroup, turretGroup, baseColor, elemIds }`.
  Covers `armor_mbt_m1a2`, `armor_mbt_t72_1`, `armor_mbt_t72_2`, `armor_ifv_bmp_1`, `armor_ifv_bmp_2`, `armor_truck_1..3`, `bunker_sam_pad`.
- **Public API**:
  - `elements`, `structures`, `turret` (`{ baseMesh, yawGroup, pitchGroup, muzzlePoint, yawRad, pitchRad, setAim(yaw, pitch), getMuzzleWorld() }`), `radarDish` (`{ mesh }`)
  - `getCivVehicles()`, `updateCivVehicleInstances()`
  - `getTargetVehicles()`, `resetVehicles()`
  - `setHeatmap(enabled)`, `updateElementVisual(elem, heatmapEnabled)`
  - `getRaycastMeshes()`, `getStructureStates()`
  - `update(dt, blackout)`, `reset()`, `dispose()`

### 5.5 `src/destruction.js` → `BZ.Destruction` (Worker A)

Class `BZ.Destruction(scene, world, buildings, vfx, audio, quality)`:
- Coarse 3D solid occupancy grid covering `[-380, +380]` in `5.0 m` cells (`152 × 152 × 10`, `Y ∈ [0, 50]`).
- Pooled dynamic rigid-body debris `InstancedMesh` (`220` High / `100` Perf).
- **2D Fire Propagation Grid**: `80 × 80` cells covering `[-500, +500]` (`12.5 m` cell), storing `fuel`, `heat`, `burning`, `burnTime`. Spreads every `0.4 s` sim tick to 4-neighbors holding unburned trees, timber houses, vehicles, or fuel.
- **Public API**:
  - `setQuality(preset)`, `setHeatmap(enabled)`
  - `rebuildOcclusion()`, `getOcclusionTransmittance(ax, ay, az, bx, by, bz, occlusionWeight = 1.0)`
  - `applyDetonation(detEvent)`:
    ```js
    detEvent = {
      weaponId, x, y, z, tntKg, yieldKt, isNuclear,
      hobMeters, buriedDepth, isAirburst,
      durationMult, suctionMult, occlusionWeight, craterMult,
      penMm, penMode, penDepthRcM, penDepthSoilM,
      isShapedCharge, isHesh, isIncendiary
    }
    ```
    Sequence:
    1. If `isNuclear` or `isIncendiary`: apply **immediate thermal flash** BEFORE shockwave arrives (strips/ignites trees `>= 8 cal/cm²`, scorches `>= 4 cal/cm²`, ignites timber/civ cars, seeds fire grid).
    2. Apply crater via `world.applyCrater(..., { glassed })` (also fractures roads + spawns asphalt chunks via `vfx.spawnAsphaltChunks`).
    3. Evaluate `BZ.BlastMath.evaluate` or `evaluateNuclear` on alive elements, military vehicles, 24 civ cars, 450 trees, and 100 street props scaled by LOS occlusion.
    4. Trigger BFS anchor flood-fill + **pancake collapse** (`urban_parking_garage`), `urban_substation` blackout (>50% loss), `bunker_fuel_farm` sequential pipeline cook-off, `urban_gas_station` buried tank cook-off, **T-72 turret toss**, civ car flip/crush/char/glass/cook-off, tree radial bend/snap.
    5. Check `bunker_command_tunnel` defeat via `checkBunkerPenetration` for penetrator weapons.
    6. Spawn `vfx.spawnNuclearDetonation` (if nuclear) or `vfx.spawnDetonation`, directional `vfx.spawnScorchDecal`, and `audio.playNuclearDetonation` / `audio.playDetonation`.
    7. Return `{ peakPsoKpa, peakImpulseKpaMs, craterDiameter, craterDepth, destroyedCount, collapsedStructures, audioDelayAtCam, thermalFluenceAtCam, glassed }`.
  - `applyDirectImpact(impact)` → handles armor/hull/pillbox/truck/civ/building hits using `checkVehiclePenetration`; spawns exit-face spall cones, ricochet vs pen audio, catastrophic kill, turret toss.
  - `igniteFireAt(x, z, intensity, radius)` → seeds fire grid cells (used by WP wedges, fuel cook-offs, thermal flash).
  - `placeProbe(x, z, lastDetEvent)` → places yellow stake and returns:
    ```js
    {
      x, y, z, range, slantRange, Z, occlusionFactor,
      psoKpa, prKpa, isKpaMs, taSec, tdSec, pNegKpa, tNegSec,
      thermalFluenceCalCm2, model,
      outcomes,           // { glass, timber, brick, cmu, concrete, steel }
      treeOutcome,        // 'INTACT'|'SCORCH'|'STRIP'|'IGNITE'|'BEND'|'SNAP'
      vehicleOutcomes,    // { mbt_m1a2, mbt_t72, ifv_bmp, civ_vehicle }
      waveform            // BZ.BlastMath.buildWaveform(...) shape
    }
    ```
  - `clearProbes()`, `getProbes()`
  - `getVehicleStates()` → summary array for all military + civ vehicles
  - `getForestStats()` → `{ total, intact, scorched, stripped, bent, snapped, burning }`
  - `getFireStats()` → `{ burningCells, burnedCells }`
  - `getActiveDebrisCount()`, `getStats()` (v2 fields + `burningCells`, `treesSnapped`, `carsDestroyed`, `turretsTossed`, `roadsFractured`)
  - `update(dt)`, `reset()`, `dispose()`

### 5.6 `src/munitions.js` → `BZ.Munitions` (Worker B)

Defines **22 weapons** (`BZ.Munitions.WEAPONS` + `getById(id)` with v2 alias fallback: `m934_mortar → m821_mortar_81`, `m107_155mm → m795_155mm`).
Each weapon spec:
```js
{
  id, name, shortName,
  category,        // 'small'|'arty'|'bombs'|'missiles'|'armor'|'nukes'
  explosiveMassKg, explosiveType, tntKg,
  yieldKt, isNuclear,
  delivery,        // 'placed'|'grenade'|'mortar'|'shell'|'salvo'|'dive'|'bomb'|'glide'|'penetrator'|'strafe'|'airburst'|'nuke_airburst'|'tank_ap'|'tank_heat'|'tank_hesh'|'tank_he'
  defaultHob, allowAirburst, allowFuze, maxHob, // maxHob: 350 for nukes, 80 otherwise
  defaultEdgePoint, // [400, 0, -400] for w80_tactical, null otherwise
  durationMult, suctionMult, occlusionWeight, craterMult,
  penMm, penMode,  // 'ke'|'ce'|'hesh'|'he'|'bunker'|null
  penDepthRcM, penDepthSoilM,
  color, isApprox, sourceNote, desc
}
```
Class `BZ.Munitions(scene, world, buildings, destruction, vfx, audio)`:
- Public API: `WEAPONS`, `getById(id)`, `getSelectedWeapon()`, `selectWeapon(id)`, `setAirburst(meters)` (`0..350`), `setFuze(seconds)` (`0..5`), `fireAt(x, y, z, opts)`, `detonateImmediate(x, y, z, weaponId, opts)`, `detonateAllPlaced()`, `getPlacedCount()`, `getFollowTarget()`, `update(dt)`, `reset()`, `dispose()`.

### 5.7 `src/vfx.js` → `BZ.VFX` (Worker B)

Class `BZ.VFX(scene, world, quality)`:
Built strictly with the 44 allowed symbols (toroidal mushroom cap built via parametric ring/lathe `BufferGeometry` + `geom._setAttr`).
- Public API:
  - `setQuality(preset)`
  - `spawnDetonation(evt)` (flash light, shock dome, Mach stem skirt, fireball, dust ring, smoke plume, embers)
  - `spawnNuclearDetonation(evt)` → **double-flash** pulse (`t1Max → tMin → t2Max`), fast expanding **thermal flash ring/wave** (arriving ahead of shock), **Wilson condensation cloud dome**, rising **toroidal mushroom cap + dirt stem**, glowing **vitrified crater core**
  - `spawnScorchDecal(x, z, radius, dirX, dirZ, isGlassed)` → directional scorch decals + radial debris streaks
  - `spawnFirePlume(x, y, z, intensity)`, `spawnAsphaltChunks(x, y, z, count)`, `spawnTurretTossFire(x, y, z)`
  - `spawnGlassShards(x, y, z, dx, dy, dz, count)`, `spawnSpallCone(x, y, z, dx, dy, dz, severity)`
  - `spawnWaterBurst(x, y, z)`, `spawnArcFlash(x, y, z)`, `spawnAerosolCloud(x, y, z, radius)`, `spawnTracer(x0,y0,z0,x1,y1,z1,color,life)`, `spawnWPWedge(x, y, z)`
  - `updateContourRings(targetX, targetZ, radii, visible)`
  - `getActiveCounts()` → `{ particles, shards, embers, shockwaves, nukes, decals }`
  - `update(dt)`, `reset()`, `dispose()`

### 5.8 `src/audio.js` → `BZ.Audio` (Worker D)

Class `BZ.Audio()`:
Pure procedural Web Audio API; strict `distance / 343` delay (`min(8.0, dist / 343) / max(0.15, timeScale)`).
- Public API: `unlock()`, `setMuted(m)`, `isMuted()`, `setTimeScale(s)`, `playDetonation(tntKg, dist, opts)`, `playNuclearDetonation(yieldKt, dist)`, `playGlassShatter(dist)`, `playCollapse(dist, mag)`, `playTankCannon(dist)`, `playArmorRicochet(dist)`, `playArmorPenetration(dist)`, `playRocketWhoosh(dist)`, `playGau8Burst(dist)`, `playCookoffPop(dist)`, `playFireCrackle(intensity)`, `playProbeClick()`, `update(dt)`, `reset()`, `dispose()`.

### 5.9 `src/cameras.js` → `BZ.Cameras` (Worker D)

Class `BZ.Cameras(camera, domElement, world, buildings)`:
- 5 modes: `'orbit' | 'follow' | 'ground' | 'aerial' | 'gunner'`.
- 1 km bounds clamp (`X, Z ∈ [-490, +490]`), height clamp `>= getTerrainHeight(x,z) + 1.0`.
- 4 zone presets: `'urban' | 'armor' | 'bunker' | 'forest'`.
- Public API: `getMode()`, `setMode(m)`, `jumpToZone(z)`, `setPose(pos, target)`, `getPose()`, `isDragging()`, `addShake(intensity, dist)`, `setFollowTarget(t)`, `resize(w, h)`, `update(dt)`, `reset()`, `dispose()`.

### 5.10 `src/ui.js` & `src/template.html` (Worker D)

- **Template Placeholders**: `/*__INLINE_THREE__*/`, `/*__INLINE_GAME__*/`; root markup contains only `#bz-root > #canvas-wrap + #hud-root`.
- **Exact DOM IDs** (all created via `document.createElement` + `textContent` + properties; zero `innerHTML`/`setAttribute`):
  - `#bz-root`, `#canvas-wrap`, `#hud-root`
  - `#bz-topbar` (mobile `<= 44 px`: title + compact telemetry)
  - `#bz-dock` (mobile bottom thumb-dock `<= 76 px` + `env(safe-area-inset-bottom)`):
    `#bz-dock-weapon` (Weapon Pill), `#bz-dock-slomo` (`1x / 0.2x / 0.05x`), `#bz-dock-cam`, `#bz-dock-zone`, `#bz-dock-inspect` (Probe/X-Ray), `#bz-dock-reset`
  - `#bz-weapon-sheet` (bottom sheet drawer), `#bz-sheet-backdrop`, `#bz-sheet-handle`, `#bz-sheet-tabs` (`Small | Arty | Bombs | Missiles | Armor | Nukes`), `#bz-sheet-list` (buttons `>= 44 px` tall with yield badges; closes on select / handle tap / backdrop tap)
  - `#bz-panel-left`, `#bz-panel-right`, `#bz-bottombar` (desktop collapsible panels + slow-mo bar)
  - `#bz-probe-card`, `#bz-friedlander-canvas` (2D `<canvas>` drawing `P(t)` waveform with zero-axis, positive fill, negative suction fill, `ta`, `Pso`, `td`, `Is`, peak suction labels)
  - `#bz-reticle`, `#bz-toast`
- **CSS Breakpoints**:
  - `@media (max-width: 768px)`: hides `#bz-panel-left`, `#bz-panel-right`, `#bz-bottombar`; shows `#bz-dock`; `#bz-topbar` height `<= 44px`; open 3D viewport `>= 85%` on `390×844`; all dock/sheet buttons `min-height: 44px`.
  - `@media (min-width: 769px)`: hides `#bz-dock`; shows collapsible `#bz-panel-left`, `#bz-panel-right`, `#bz-bottombar`.
- **Class `BZ.UI(rootEl, callbacks)`**:
  - `callbacks`: `{ onSelectWeapon, onAirburstChange, onFuzeChange, onTimeScaleChange, onPauseToggle, onStep, onCameraMode, onZoneJump, onDetonateAll, onProbeToggle, onHeatmapToggle, onQualityToggle, onMuteToggle, onReset, onFireTank }`
  - Public API: `setWeapons(weapons, selectedId)`, `updateTelemetry(data)`, `updateProbe(reading | null)`, `openWeaponSheet(bool)`, `setState(partial)`, `showToast(msg)`, `setCollapsed(bool)`, `dispose()`.

### 5.11 `src/main.js` & `window.__SIM__` (Phase 3 Integrator)

- Exports `window.bootBlastZoneV3(wrapEl, hudEl)` → `{ sim, dispose }`.
- Exposes `window.__SIM__`:
  ```js
  window.__SIM__ = {
    version: '3.0.0',
    ready: boolean,
    getState(),              // time, paused, timeScale, weaponId, airburst, fuze, cameraMode, cameraPose, quality, heatmap, probeMode, muted, placedCount, fps, lastTelemetry, stats, vfxCounts, fireStats, forestStats
    selectWeapon(id),        // boolean
    setAirburst(m),          // 0..350
    setFuze(s),              // 0..5
    setTimeScale(s),         // 0.02..1.0
    setPaused(bool),
    step(dtSeconds),
    setCameraMode(mode),     // 'orbit'|'follow'|'ground'|'aerial'|'gunner'
    jumpToZone(zoneId),      // 'urban'|'armor'|'bunker'|'forest'
    setCameraPose(pos, tgt), // ([x,y,z], [x,y,z])
    setQuality(preset),      // 'high'|'perf'
    setHeatmap(bool),
    setProbeMode(bool),
    setMuted(bool),
    fireAt(x, y, z, opts),
    detonateImmediate(x, y, z, weaponId, opts),
    detonateAllPlaced(),
    placeProbe(x, z),        // returns probe reading w/ Friedlander waveform
    getTerrainHeight(x, z),
    getStructureStates(),
    getVehicleStates(),
    getForestStats(),
    evaluateBlast(tntKg, range, hob, opts),
    evaluateNuclear(yieldKt, range, hob, opts),
    reset(),
    dispose()                // full React StrictMode teardown
  };
  ```
