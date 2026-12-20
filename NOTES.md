# Blast Zone v4 — Build Notes

Multi-file Vite + Three.js (`^0.170.0`) static web application (`base: './'`, zero CDN imports) upgrading Blast Zone v3 with baked tileable PBR textures, detailed multi-part procedural vehicle models, atmospheric sky dome + PMREM reflections, post-processing bloom, custom GLSL explosion/nuclear VFX, and layered WebAudio sound design.

## Project Structure

- `index.html`, `vite.config.js`, `package.json` — Root entry with loading screen, inline SVG favicon, `base: './'`, scripts: `dev`, `build`, `preview`, `bake-textures`.
- `scripts/bake-textures.mjs` — Deterministic periodic noise + 3×3 Sobel normal map baker using `pngjs`. Generated **42 PNGs** (14 PBR sets × albedo/normal/roughness at 512×512) in `public/textures/`.
- `scripts/verify-headless.mjs` — Playwright verification script testing desktop (`1280×720`) and mobile portrait (`390×844`) against `vite preview --port 4173`.
- `src/physics/`
  - `blastMath.js` — Ported intact from `ref/v3src/blast_math.js`: Swisdak 1994 / Kingery-Bulmash 1984 fits, Glasstone & Dolan 1977 analytical nuclear & thermal fluence fits, Friedlander `P(t)` waveform solver (positive + negative/suction phase), UFC 3-340-02 thresholds, `TREE_THRESHOLDS`, `ARMOR_CLASSES`, armor/vehicle/bunker penetration checks.
  - `weapons.js` — All 22 verified weapons (including `m388_davy_crockett` 0.02 kt, `b61_mod12` 0.3 kt, `w80_tactical` 5 kt) plus v2/v3 aliases.
  - `munitions.js` — ES module port of delivery/ballistics engine (placed charges, grenade, mortar, shell, salvo, dive, bomb, glide, penetrator, strafe, airburst, nuclear airburst, tank AP/HEAT/HESH/HE).
- `src/core/`
  - `quality.js` — `low` / `medium` / `high` / `ultra` presets (DPR cap, shadows, bloom, anisotropy, pool limits), auto-default `medium` on mobile/touch and `ultra` on desktop, persisted in `localStorage` (`bz4_quality`).
  - `sky.js` — Custom Rayleigh/Mie atmospheric sky dome `ShaderMaterial` with sun disk, Mie halo, drifting procedural FBM clouds, brief nuclear sky flash, and `PMREMGenerator.fromScene` environment map.
  - `renderer.js` — `WebGLRenderer`, `ACESFilmicToneMapping`, `SRGBColorSpace`, `PCFSoftShadowMap`, `FogExp2`, directional sun with tight texel-snapped shadow camera following the orbit target.
  - `post.js` — `EffectComposer` + `RenderPass` + `UnrealBloomPass` + `OutputPass` with detonation bloom spike support.
  - `textures.js` — Relative-path (`./textures/...`) PBR loader (`SRGBColorSpace` on albedo only, linear normal/roughness, `RepeatWrapping` / `ClampToEdgeWrapping` for scorch decal, anisotropy control, tuned `MeshStandardMaterial`s including `rubber`, `steel_dark`, `canvas_tarp`).
  - `input.js` — Desktop orbit/wheel/right-drag-pan/click-fire controls, hardened mobile touch controls using `touch.clientX`/`touch.clientY` exclusively with `Number.isFinite` guards, two-finger pinch zoom + pan, tap-to-fire (`<10px`, `<300ms`), 5 camera presets (`urban`, `armor`, `bunker`, `forest`, `overview`), delayed overpressure camera shake.
- `src/models/`
  - `geometryUtils.js` — Safe `mergeParts()` wrapper around `mergeGeometries`, box-UV helper, `buildTrackLinks()` instanced track segments.
  - `damageStates.js` — Reversible material swapper (`intact` / `damaged` / `burning` / `turret_toss` / `destroyed`) using `rust_burnt` PBR maps.
  - `abrams.js` — Multi-part M1A2 Abrams (sloped hull/glacis, wedge turret, 120mm gun + bore evacuator, CITV, commander cupola + M2 MG, antennas, 7 road wheels/side, idlers, sprockets, instanced tracks, skirts, lights).
  - `t72.js` — T-72B3 (cast Lathe turret, Kontakt-5 ERA bricks, snorkel, rear fuel drums, 6 road wheels/side, IR searchlight, 125mm gun, detachable `turretGroup` for turret toss).
  - `bmp2.js` — BMP-2 (boat hull, trim vane, 30mm autocannon, Konkurs ATGM launcher, 6 road wheels/side).
  - `truck.js` — 6×6 military cargo truck (cab with reflective glass, hood, bed with ribbed `canvas_tarp`, 6 treaded wheels).
  - `civVehicles.js` — Multi-part sedan, SUV, and pickup truck pool for the Urban District.
- `src/world/`
  - `terrain.js` — 1000×1000 m (`200×200`) heightfield with Armor Bay berms, Bunker overburden mound, perimeter hills, groundwater plane (`Y = -2.2`), deformable subdivided PBR `asphalt` road network, raised crater rim rings.
  - `urban.js` — Office tower, 4-floor parking garage (`pancakeCollapse`), brick apartment block w/ water tower, commercial strip, gas station (cook-off), substation (blackout), steel truss bridge, 100 instanced street furniture props, 24 civilian vehicles.
  - `armorBay.js` — Playable M1A2 turret + target M1A2, 2× T-72B3, 2× BMP-2, 3× cargo trucks, 3× RHA plates, RC pillbox, dragon's teeth, revetments.
  - `bunker.js` — Buried command bunker (blast doors, 3 vents, 3 m slab + 4.5 m overburden), ribbed Hardened Aircraft Shelter, SAM TEL launcher, rotating radar tower, 2× guard towers, 2× ammo bunkers, fuel tank farm (sequential cook-off).
  - `forest.js` — 420 multi-tier instanced trees (260 pines + 160 deciduous) with alpha-cutout `foliage` PBR and vertex-shader wind sway (`onBeforeCompile`), watchtower, timber cabin.
  - `worldManager.js` — Aggregates terrain & all 4 districts with unified API.
  - `destruction.js` — 3D LOS occlusion grid, 80×80 fire propagation grid, instanced rigid-body debris integrator, BFS & pancake collapse, glass breaking, cook-offs, armor penetration, detached T-72 turret toss physics, tree thermal ignition/wind snap, inspect probes with Friedlander waveform.
- `src/vfx/`
  - `shaders.js` — GLSL 100-compatible shaders for volumetric fireball (blackbody ramp + noise displacement), shockwave dome/ring, Wilson condensation dome, toroidal mushroom cap + stem, GPU ballistic sparks, soft smoke puffs, thermal pulse, crater glow, aerosol cloud, contour rings.
  - `vfxManager.js` — Pooled GPU VFX manager wired to detonation flash lights, bloom spikes, scorch decals, mushroom clouds, shards, spall cones, tracers, and contour preview rings.
- `src/audio/audioEngine.js` — Layered WebAudio engine with synthesized 2.6 s stereo outdoor/urban `ConvolverNode` impulse response, `DynamicsCompressorNode`, pre-baked noise/waveshaper buffers, `distance / 343` acoustic delay, air-absorption LPF, supersonic crack + distorted 40–60 Hz sub-bass boom + suction-phase wind rush, nuclear double-crack thunder, granular collapse rumble, multi-grain glass shatter, armor ricochet/penetration/cook-off, tank cannon, rocket whoosh, GAU-8 BRRRT, rate-limited fire crackle, and gesture unlock.
- `src/ui/`
  - `styles.css`, `hud.js` — Responsive tactical HUD: desktop side panel + telemetry/quality card, mobile portrait bottom thumb-dock (`Fire`, `Weapon`, `Inspect`, `Camera`, `More`) + slide-up weapons sheet defaulting to all 22 weapons with yields (filterable by category tabs), inspect probe card with live 2D Friedlander `P(t)` waveform `<canvas>`.
- `src/main.js` — Wires all subsystems and exposes `window.__bz` (`setCamera`, `detonate`, `selectWeapon`, `openWeapons`, `getCameraState`, `fps`, `ready`, `weapons`).

## Verification Results

- `node scripts/bake-textures.mjs`: **42 PNGs** created in `public/textures/` (14 sets × 3 maps, 512×512).
- `npm run build`: **Succeeded** in 1.88 s, zero errors/warnings (`dist/` generated with relative paths).
- Headless Playwright verification (`scripts/verify-headless.mjs` with `/usr/bin/google-chrome` + SwiftShader WebGL against `npx vite preview --port 4173`):
  - **Exit code 0**, **zero console errors**, **zero page errors**.
  - Desktop `1280×720`: `__bz.ready === true`, `weaponsCount: 22`, all 3 nukes present, all 5 camera presets (`urban`, `armor`, `bunker`, `forest`, `overview`) returned finite coordinates.
  - Detonations verified: `mk84_2000lb` (`peakPsoKpa: 17310.36`, `craterDiameter: 13.33 m`, `destroyedCount: 16`), `m388_davy_crockett` (`peakPsoKpa: 4471.89`).
  - Mobile portrait `390×844`: thumb-dock visible, weapon sheet opens, single-finger touch drag orbited `theta` (`0.78 -> 0.4293...`) with all camera angles finite.
- Preview server stopped cleanly after verification.

## Honest Gaps & Notes

- Bundle size: `dist/assets/index-*.js` is ~886 kB uncompressed (~242 kB gzipped), dominated by Three.js + postprocessing modules. Manual code-splitting wasn't added since it builds cleanly and gzips well under 250 kB.
- Shockwave distortion: Uses a custom translucent Fresnel + radial shimmer GLSL shell and ring rather than a full-scene framebuffer refraction pass (keeps mobile performance high without adding an extra full-resolution render target copy).
- Headless visual inspection of final rendered WebGL screenshots was not done in this pass (only console/state verification via Playwright and texture-map visual checks by the texture sub-agent).
- Audio: Fully procedural WebAudio (no baked `.wav` assets needed). Works immediately after first user gesture; headless Chromium runs muted/unlocked cleanly.
- Nuclear physics: Glasstone & Dolan (1977) analytical fits are approximate and explicitly flagged `isApprox: true` — not a hydrocode simulation.
- Building fracture: Buildings are pre-split per floor/element (columns, walls, slabs, glass) and fracture into instanced rigid-body rubble/rebar chunks rather than Voronoi-shattering arbitrary meshes at runtime.
