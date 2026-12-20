# Blast Zone v3 — Architecture & Design Specification

> **Phase 1 deliverable.** Single-file, zero-network 3D WebGL destruction & munitions proving ground built with **Three.js r160** (tree-shaken **44-symbol** bundle, inlined via `window.__BZ_THREE__`) for desktop (`1280×720+`) and portrait phones (`390×844` Samsung Galaxy S23+) inside a strict no-network Canvas Page sandbox.

---

## 1. Overview & v2 → v3 Delta

Blast Zone v3 evolves directly from the working v2 codebase (`/workspace/blastzone-v2`), preserving the `window.BZ` global namespace, 11-module structure, script load order, and `window.__SIM__` verification API style.

| Dimension | Blast Zone v2 | Blast Zone v3 |
|---|---|---|
| Proving ground size | `480 m × 480 m` (`X, Z ∈ [-240, +240]`) | **`1000 m × 1000 m`** (`X, Z ∈ [-500, +500]`) |
| Terrain mesh | `192 × 192` (`2.5 m` cell) | `200 × 200` (`5.0 m` cell, `40,401` verts), groundwater `Y = -2.2 m` |
| Zones | Urban, Open Blast Flats (filler), Armor Bay, Bunker | **Expanded Urban District**, **Expanded Armor & Vehicle Bay**, **Expanded Bunker Compound**, **Small Forest** (v2 flats/dunes dropped) |
| Roads | Static flat strips | **Destructible deformable strips** following heightfield + crater cutout, asphalt chunks, gravel/rebar rim, scorch rings |
| Vehicles | Static parked props + 1 target hull | **24 physics-reactive civilian cars/trucks** (instanced, flip/tumble, crushed/charred swap, glass shatter, cook-off) + **8 military bay targets** (M1A2, 2× T-72 w/ turret toss, 2× BMP, 3× supply trucks) + Zone 3 SAM/TEL |
| Forest & fire | None | **450 instanced trees** (280 pines + 170 deciduous), thermal strip/ignite, radial blast bend/snap, **2D cell fire propagation grid** |
| Underground target | Surface bunker only | **Underground command tunnel** (`Y = -10..-2 m`, `3.0 m` RC burster slab, overburden, 3 vent shafts — GBU-57 MOP target) |
| Arsenal | 19 conventional weapons (5 categories) | **22 weapons (6 tabs: `Small | Arty | Bombs | Missiles | Armor | Nukes`)** incl. 3 Glasstone & Dolan (1977) analytical nukes, `81 mm M821A2`, `155 mm M795 HE` |
| Probe & waveform | Scalar telemetry readout | **Friedlander `P(t)` mini-graph** (2D canvas, negative phase, `ta`, `Pso`, `td`, `Is`, peak suction) + thermal fluence + tree/vehicle outcomes |
| Nuclear VFX | None | Double flash, thermal wave ahead of shock, Wilson condensation cloud, rising **toroidal mushroom cap + dirt stem**, vitrified crater glow |
| Mobile HUD | Collapsible side drawers | **Mobile-first portrait HUD** (`<= 44 px` top bar, `<= 76 px` thumb-dock, `>= 85%` open 3D viewport on `390×844`, tabbed bottom-sheet weapon drawer, `>= 44 px` tap targets) |
| Three.js & lifecycle | Full UMD `window.THREE`, no `dispose()` | **Never touches `window.THREE`** (`window.__BZ_THREE__`, 44 symbols), `geom._setAttr()`, **React StrictMode safe** `bootBlastZoneV3(wrapEl, hudEl)` + `dispose()` |
| Size budget | `~1.1 MB` total | **`< 750 KB` published** (~485 KB Three.js + `<= 230 KB` minified game JS + `<= 15 KB` CSS) |

---

## 2. Exact 1 km × 1 km Proving Ground Layout (0 Pairwise Overlaps)

- **World bounds**: `1000 m × 1000 m`, `X, Z ∈ [-500, +500]`, right-handed **Y-up**, `1 unit = 1 m`, base ground `Y = 0.0`.
- **Compass**: `+X` East, `-X` West, `-Z` North, `+Z` South.
- **Perimeter hills**: Smoothly rise outside `|X| > 430` or `|Z| > 430` to frame the proving ground horizon.
- **Groundwater plane**: `Y = -2.2 m` (visible when cumulative cratering cuts deeper than `-2.2 m`).
- **Overlap check**: All **54** structure/berm/prop footprints below were verified programmatically for **zero pairwise overlap** and **zero structure-road overlap** (only road intersections cross; the truss bridge deck spans overhead at `Y = 6.8 m` with piers completely clear of `road_urb_ns_b`).

```mermaid
flowchart TB
  subgraph NW["Zone 1: Expanded Urban District (NW) — X[-360,-14], Z[-360,-14]"]
    U1["5-Story Office · 4-Level Parking Garage · Apartment Block · Commercial Strip · Gas Station + Buried Tank · Substation · 44m Truss Bridge · Warehouse · Townhouses · CMU & Timber · 4 Bus Stops · 24 Cars/Trucks · 100 Street Poles"]
  end
  subgraph NE["Zone 4: Small Forest (NE) — X[14,360], Z[-360,-14]"]
    F1["450 Instanced Trees (280 Pines + 170 Deciduous) · Central Clearing · Fire Watchtower · Timber Cabin · 2D Fire Spread Grid"]
  end
  subgraph SW["Zone 2: Expanded Armor & Vehicle Bay (SW) — X[-360,-14], Z[14,360]"]
    A1["Safety Berms (N/E/W) · Playable M1A2 Turret · Target M1A2 · 2x T-72 (Turret Toss) · 2x BMP · 3x Supply Trucks · RHA Plates (100/250/400mm) · 600mm RC Pillbox · Dragon's Teeth · Ammo Revetment"]
  end
  subgraph SE["Zone 3: Expanded Bunker Compound (SE) — X[14,360], Z[14,360]"]
    B1["HESCO Perimeter + W Gate · Underground Command Tunnel + 3 Vent Shafts · HAS Vault · SAM/TEL Pad · Radar Station · 2 Guard Towers · 2 Ammo Depots · Fuel Bladder Farm + Pipeline"]
  end
  NW ---|"Main N-S / E-W Roads"| NE
  SW ---|"Main N-S / E-W Roads"| SE
  NW --- SW
  NE --- SE
```

### 2.1 Destructible Road Network Corridors

All roads are deformable mesh strips sampled from `getTerrainHeight(x, z) + 0.04 m`. Detonations fracture impacted road quads into asphalt chunks, expose sub-base gravel/rebar crater rims, and apply scorch rings so roads **never** float above craters.

| Corridor ID | X Range (m) | Z Range (m) | Width | Connects |
|---|---|---|---|---|
| `road_main_ns` | `[-7, +7]` | `[-410, +410]` | `14 m` | N–S arterial spine |
| `road_main_ew` | `[-410, +410]` | `[-7, +7]` | `14 m` | E–W arterial spine |
| `road_urb_ns_a` | `[-112, -100]` | `[-340, -7]` | `12 m` | Urban Ave A |
| `road_urb_ns_b` | `[-228, -216]` | `[-340, -7]` | `12 m` | Urban Ave B (under truss bridge) |
| `road_urb_ew_a` | `[-340, -7]` | `[-112, -100]` | `12 m` | Urban St A |
| `road_urb_ew_b` | `[-340, -7]` | `[-228, -216]` | `12 m` | Urban St B |
| `road_armor_spur` | `[-44, -7]` | `[110, 122]` | `12 m` | Main N–S → Armor Bay entry |
| `road_bunker_spur` | `[7, 68]` | `[140, 152]` | `12 m` | Main N–S → Bunker West gate |
| `road_forest_spur` | `[7, 350]` | `[-186, -174]` | `12 m` | Main N–S → Forest access road |

### 2.2 Zone 1 — Expanded Urban District (NW, Largest Zone)

- **Zone bounds**: `X ∈ [-360, -14]`, `Z ∈ [-360, -14]` (`346 m × 346 m`), **center**: `(-164, 0, -164)`.

| ID | Description | Center `(X, Z)` | X Bounds | Z Bounds | Height |
|---|---|---|---|---|---|
| `urban_office_tower` | 5-story RC frame + glass curtain wall | `(-56, -56)` | `[-67, -45]` | `[-67, -45]` | `22.0 m` |
| `urban_parking_garage` | 4-level RC open-deck (pancake collapse) | `(-164, -56)` | `[-181, -147]` | `[-68, -44]` | `13.6 m` |
| `urban_apartment_block` | 4-story corner brick + RC frame | `(-56, -164)` | `[-71, -41]` | `[-178, -150]` | `14.4 m` |
| `urban_commercial_strip` | 2-story RC storefront row | `(-164, -148)` | `[-184, -144]` | `[-156, -140]` | `8.4 m` |
| `urban_gas_station` | Canopy + kiosk + 2 pumps + buried tank cook-off | `(-164, -188)` | `[-176, -152]` | `[-196, -180]` | `5.4 m` |
| `urban_substation` | HV transformer bay (>50% dmg → urban blackout + arc flash) | `(-276, -60)` | `[-288, -264]` | `[-70, -50]` | `6.5 m` |
| `urban_truss_bridge` | 44 m elevated steel truss deck (`Y = 6.8 m`) over Ave B | `(-222, -164)` | `[-244, -200]` | `[-170, -158]` | `12.0 m` |
| `urban_bridge_pier_w` | West RC bridge pier (clear of Ave B) | `(-240, -164)` | `[-244, -236]` | `[-170, -158]` | `6.8 m` |
| `urban_bridge_pier_e` | East RC bridge pier (clear of Ave B) | `(-204, -164)` | `[-208, -200]` | `[-170, -158]` | `6.8 m` |
| `urban_warehouse` | Brick perimeter + steel roof trusses | `(-276, -164)` | `[-292, -260]` | `[-175, -153]` | `9.6 m` |
| `urban_townhouses` | Row of 4 brick townhouses | `(-58, -268)` | `[-80, -36]` | `[-275, -261]` | `9.6 m` |
| `urban_cmu_1` | 2-story CMU block house | `(-152, -268)` | `[-160, -144]` | `[-275, -261]` | `6.4 m` |
| `urban_cmu_2` | 2-story CMU block house | `(-184, -268)` | `[-192, -176]` | `[-275, -261]` | `6.4 m` |
| `urban_timber_1` | 2-story timber-frame house (flammable) | `(-264, -268)` | `[-272, -256]` | `[-275, -261]` | `6.4 m` |
| `urban_timber_2` | 2-story timber-frame house (flammable) | `(-296, -268)` | `[-304, -288]` | `[-275, -261]` | `6.4 m` |
| `urban_bus_stop_1` | Glass + steel bus shelter | `(-95.5, -56)` | `[-98, -93]` | `[-59, -53]` | `3.2 m` |
| `urban_bus_stop_2` | Glass + steel bus shelter | `(-95.5, -164)` | `[-98, -93]` | `[-167, -161]` | `3.2 m` |
| `urban_bus_stop_3` | Glass + steel bus shelter | `(-164, -95.5)` | `[-167, -161]` | `[-98, -93]` | `3.2 m` |
| `urban_bus_stop_4` | Glass + steel bus shelter | `(-56, -95.5)` | `[-59, -53]` | `[-98, -93]` | `3.2 m` |

- **Batched street furniture (`InstancedMesh`)**: `60` streetlights, `16` traffic signals at urban intersections, `24` power poles running from `urban_substation` — snap radially when `Pso >= 18 kPa` and extinguish emissives on substation blackout.
- **24 physics-reactive civilian vehicles** (`16` sedans/SUVs + `8` delivery/pickup trucks rendered via `3` pooled `InstancedMesh`es: chassis, cabin/glass, wheels) parked along urban curbs, parking garage apron, and gas station forecourt. Impulse flips/tumbles vehicles, swaps to crushed/charred state, bursts glass, and cooks off fuel tanks under high thermal/overpressure.

### 2.3 Zone 2 — Expanded Armor & Vehicle Bay (SW)

- **Zone bounds**: `X ∈ [-360, -14]`, `Z ∈ [+14, +360]` (`346 m × 346 m`), **center**: `(-150, 0, +160)`.

| ID | Description | Center `(X, Z)` | X Bounds | Z Bounds | Height |
|---|---|---|---|---|---|
| `armor_berm_n` | Sculpted north earthen safety berm | `(-177, 28)` | `[-330, -24]` | `[22, 34]` | `5.5 m` |
| `armor_berm_e1` | East safety berm (north of entry) | `(-28, 71.5)` | `[-34, -22]` | `[35, 108]` | `5.5 m` |
| `armor_berm_e2` | East safety berm (south of entry) | `(-28, 227)` | `[-34, -22]` | `[124, 330]` | `5.5 m` |
| `armor_berm_w` | West impact backstop berm | `(-335, 182.5)` | `[-344, -326]` | `[35, 330]` | `10.5 m` |
| `armor_tank_turret` | Playable M1A2-style 120 mm turret (facing `-X`) | `(-54, 160)` | `[-60, -48]` | `[155, 165]` | `3.2 m` |
| `armor_plate_100` | 100 mm RHA sloped 60° (200 mm LOS) | `(-90, 148)` | `[-92, -88]` | `[145, 151]` | `3.0 m` |
| `armor_plate_250` | 250 mm RHA sloped 60° (500 mm LOS) | `(-108, 160)` | `[-110, -106]` | `[157, 163]` | `3.4 m` |
| `armor_plate_400` | 400 mm RHA composite sloped 60° (800 mm LOS) | `(-168, 164)` | `[-170, -166]` | `[161, 167]` | `3.8 m` |
| `armor_mbt_m1a2` | Target M1A2 heavy composite MBT (facing `+X`) | `(-154, 132)` | `[-160, -148]` | `[128, 136]` | `2.8 m` |
| `armor_mbt_t72_1` | Target T-72/T-90 MBT (carousel cook-off + turret toss) | `(-140, 160)` | `[-146, -134]` | `[156, 164]` | `2.6 m` |
| `armor_mbt_t72_2` | Target T-72/T-90 MBT (angled 35°, turret toss) | `(-210, 192)` | `[-216, -204]` | `[187, 197]` | `2.6 m` |
| `armor_ifv_bmp_1` | Target BMP/IFV | `(-124, 194)` | `[-129, -119]` | `[190, 198]` | `2.3 m` |
| `armor_ifv_bmp_2` | Target BMP/IFV | `(-186, 124)` | `[-191, -181]` | `[120, 128]` | `2.3 m` |
| `armor_truck_1` | Supply truck (convoy target) | `(-128, 234)` | `[-133, -123]` | `[230, 238]` | `3.0 m` |
| `armor_truck_2` | Supply truck (convoy target) | `(-152, 234)` | `[-157, -147]` | `[230, 238]` | `3.0 m` |
| `armor_truck_3` | Supply truck (convoy target) | `(-176, 234)` | `[-181, -171]` | `[230, 238]` | `3.0 m` |
| `armor_pillbox` | 600 mm RC pillbox w/ embrasure & interior ammo | `(-150, 82)` | `[-156, -144]` | `[76, 88]` | `4.4 m` |
| `armor_dragons_teeth` | 24 concrete anti-tank tetrahedra | `(-240, 160)` | `[-246, -234]` | `[110, 210]` | `1.4 m` |
| `armor_ammo_revetment` | Earth-bermed 3-sided RC revetment + ammo crates | `(-244, 254)` | `[-262, -226]` | `[240, 268]` | `4.2 m` |

### 2.4 Zone 3 — Expanded Bunker Compound (SE)

- **Zone bounds**: `X ∈ [+14, +360]`, `Z ∈ [+14, +360]` (`346 m × 346 m`), **center**: `(+180, 0, +180)`.
- **Perimeter HESCO bastions** (`H = 3.6 m`, West gate gap `Z ∈ [136, 156]`): `bunker_hesco_n` `X[56,310] Z[54,58]`, `bunker_hesco_s` `X[56,310] Z[308,312]`, `bunker_hesco_e` `X[308,312] Z[59,307]`, `bunker_hesco_w1` `X[54,58] Z[59,136]`, `bunker_hesco_w2` `X[54,58] Z[156,307]`.

| ID | Description | Center `(X, Z)` | X Bounds | Z Bounds | Height / Depth |
|---|---|---|---|---|---|
| `bunker_command_tunnel` | Underground RC command tunnel (`3.0 m` burster slab + earth overburden + 3 surface vent shafts + blast portal — **GBU-57 MOP target**) | `(180, 160)` | `[146, 214]` | `[144, 176]` | `-10..+4.5 m` (vents `+8.0 m`) |
| `bunker_has` | Hardened Aircraft Shelter arched RC/steel vault | `(180, 240)` | `[163, 197]` | `[228, 252]` | `10.0 m` |
| `bunker_sam_pad` | Concrete pad + mobile 8×8 SAM/TEL (4 canisters, cook-off) | `(118, 236)` | `[106, 130]` | `[224, 248]` | `6.5 m` |
| `bunker_radar` | RC pedestal + rotating dish + control shed | `(262, 112)` | `[252, 272]` | `[102, 122]` | `16.0 m` |
| `bunker_guard_tower_1` | Elevated West-gate guard tower | `(66, 126)` | `[62, 70]` | `[122, 130]` | `11.0 m` |
| `bunker_guard_tower_2` | Elevated NE-corner guard tower | `(294, 72)` | `[290, 298]` | `[68, 76]` | `11.0 m` |
| `bunker_ammo_1` | 3-sided RC depot + ammo crates | `(112, 104)` | `[102, 122]` | `[94, 114]` | `3.6 m` |
| `bunker_ammo_2` | 3-sided RC depot + ammo crates | `(258, 248)` | `[248, 268]` | `[238, 258]` | `3.6 m` |
| `bunker_fuel_farm` | 4 fuel bladders + 2 vertical tanks + elevated cook-off pipeline | `(259, 180)` | `[232, 286]` | `[154, 206]` | `8.5 m` |

### 2.5 Zone 4 — Small Forest (NE)

- **Zone bounds**: `X ∈ [+14, +360]`, `Z ∈ [-360, -14]` (`346 m × 346 m`), **center**: `(+180, 0, -180)`.
- **Trees**: `450` instanced trees (`280` pines/conifers + `170` deciduous, rendered in **4 `InstancedMesh`es**: pine trunks, pine canopies, deciduous trunks, deciduous canopies) seeded across `X ∈ [34, 340]`, `Z ∈ [-340, -34]`, excluding `road_forest_spur`, a `r = 28 m` central clearing around `(180, -180)`, and the two structures below.

| ID | Description | Center `(X, Z)` | X Bounds | Z Bounds | Height |
|---|---|---|---|---|---|
| `forest_watchtower` | Timber fire-watch tower (flammable) | `(156, -156)` | `[152, 160]` | `[-160, -152]` | `14.0 m` |
| `forest_cabin` | Timber ranger cabin (flammable) | `(204, -156)` | `[198, 210]` | `[-161, -151]` | `5.5 m` |

**Tree Response Thresholds** (Tunguska / nuclear blast-line model):
- Thermal scorch: `>= 4.0 cal/cm²` (darkened foliage tint).
- Thermal foliage strip + ignition: `>= 8.0 cal/cm²` (canopy stripped, tree ignites before shock arrives; spreads via 2D fire grid).
- Blast bend: `>= 14.0 kPa` (permanent radial lean away from GZ proportional to overpressure).
- Blast foliage strip: `>= 20.0 kPa` (canopy scale drops / stripped).
- Trunk snap / blowdown: `>= 28.0 kPa` (tree falls radially away from GZ).

---

## 3. Complete 22-Weapon Arsenal

Six UI category tabs: `Small` | `Arty` | `Bombs` | `Missiles` | `Armor` | `Nukes`.

| # | ID | Name | Tab | Fill (kg) | Explosive | TNT Eq | TNTe (kg) | Delivery | Default HOB | Pen / Notes | Basis |
|---|---|---|---|---:|---|---:|---:|---|---:|---|---|
| 1 | `m67_grenade` | M67 Frag Grenade | Small | 0.184 | Comp B | 1.33 | 0.245 | Lob / bounce | 0 m | Fuze delay | IATG 01.80 |
| 2 | `m112_c4` | M112 C-4 Block | Small | 0.567 | C-4 | 1.37 | 0.777 | Placed (multi) | 0 m | Detonate All | IATG 01.80 |
| 3 | `satchel_10kg` | 10 kg C-4 Satchel | Small | 10.0 | C-4 | 1.37 | 13.70 | Placed (multi) | 0 m | Demo breach | IATG 01.80 |
| 4 | `m821_mortar_81` | 81 mm M821A2 HE | Arty | 0.95 | Comp B | 1.33 | 1.26 | High-arc mortar | 0 m | Steep angle | IATG 01.80 |
| 5 | `m795_155mm` | 155 mm M795 HE | Arty | 10.8 | TNT | 1.00 | 10.80 | Ballistic shell | 0 m | — | IATG 01.80 |
| 6 | `m825_wp` | 155 mm M825A1 WP | Arty | 5.78 | WP | 0.25 | 1.45 | Airburst 16× wedges | 25 m | Ignites forest/timber/cars | Approx |
| 7 | `mk82_500lb` | Mk 82 500 lb | Bombs | 87.09 | Tritonal | 1.07 | 93.19 | Free-fall bomb | 0 m | — | IATG 01.80 |
| 8 | `mk84_2000lb` | Mk 84 2000 lb | Bombs | 428.6 | Tritonal | 1.07 | 458.6 | Free-fall bomb | 0 m | — | IATG 01.80 |
| 9 | `gbu39_sdb` | GBU-39 SDB | Bombs | 16.0 | AFX-757 | 1.35 | 21.6 | Winged glide | 0 m | `1.2 m` RC pen | Approx |
| 10 | `gbu57_mop` | GBU-57 MOP | Bombs | 2400.0 | AFX-757 | 1.35 | 3240.0 | Earth penetrator | -12 m | `8.0 m` RC / `60 m` soil | Approx |
| 11 | `gau8_strafe` | GAU-8/A 30 mm Run | Bombs | 0.058×30 | API+HEI | 1.00 | 0.058 ea | 30-rd A-10 sweep | 0 m | `75 mm` RHA KE, 343 m/s BRRRT | Approx |
| 12 | `gbu43_moab` | GBU-43/B MOAB | Bombs | 8500.0 | H-6 | 1.35 | 11475.0 | Chute airburst | 15 m | Mach stem | IATG 01.80 |
| 13 | `foab` | FOAB (ATBIP) | Bombs | 7100.0 | Fuel-Air | ~6.2 | 44000.0 | Aerosol + 2nd ign | 18 m | `1.8×` td/suction, `0.25` occ | Approx |
| 14 | `m270_mlrs` | MLRS M26 (6×) | Missiles | 23.0×6 | Comp B eq | 1.33 | 30.6×6 | 6-rocket salvo | 0 m | Saturation | Approx |
| 15 | `atacms_m57` | ATACMS M57 | Missiles | 227.0 | PBXN-109 | 1.17 | 265.6 | Mach 3 dive | 0 m | Deep crater | Approx |
| 16 | `m829a4_apfsds` | M829A4 APFSDS | Armor | — | DU KE | — | 0 | M1A2 turret direct | 0 m | `780 mm` RHA KE | Approx |
| 17 | `m830a1_heat` | M830A1 HEAT-MP | Armor | 2.1 | Comp B/LX-14 | 1.33 | 2.79 | M1A2 turret direct | 0 m | `550 mm` RHA CE | IATG/Approx |
| 18 | `hesh_120` | 120 mm HESH | Armor | 4.2 | C-4 eq | 1.37 | 5.75 | M1A2 turret direct | 0 m | `180 mm` RHA / RC scab | IATG/Approx |
| 19 | `he_frag_120` | 120 mm HE-Frag | Armor | 3.5 | Comp B | 1.33 | 4.66 | M1A2 turret direct | 0 m | `45 mm` RHA + frag | IATG 01.80 |
| 20 | `m388_davy_crockett` | M388 Davy Crockett | Nukes | — | Fission | — | 20 t (0.02 kt) | Nuke airburst | 12 m | Full gradient across 1 km | G&D 1977 fit |
| 21 | `b61_mod12` | B61 Mod 12 (0.3 kt) | Nukes | — | Fission | — | 300 t (0.3 kt) | Nuke drop/airburst | 0 m | Glassed crater at HOB=0; dialable `0..350 m` | G&D 1977 fit |
| 22 | `w80_tactical` | W80 Tactical (5 kt) | Nukes | — | Fission | — | 5000 t (5 kt) | Nuke airburst | 160 m | Double flash, Wilson, mushroom; edge preset `(400, 0, -400)` | G&D 1977 fit |

> [!WARNING]
> **W80 5 kt Honest Map-Scale Note**: At 5 kt and `HOB = 160 m`, the entire `1 km × 1 km` proving ground sits inside severe blast/thermal loading (`Pso >= 28.7 kPa`, `Q >= 11.5 cal/cm²` even at `R = 1000 m`). Centered detonation levels virtually everything. W80 therefore ships with a **default edge-detonation point `(400, 0, -400)`** and an adjustable burst height (`0..350 m`) so users can visually inspect the damage gradient from NE forest across Urban/Armor/Bunker zones.

---

## 4. Armor Penetration Matrix & Outcome Rules

Effective line-of-sight armor `LOS = baseMm / Math.max(0.25, Math.cos(angleRad))`.

| Vehicle / Target Class | Front KE / CE (mm) | Side KE / CE (mm) | Rear KE / CE (mm) | Top KE / CE (mm) | OP Kill (kPa) | Special Kill Behavior |
|---|---:|---:|---:|---:|---:|---|
| `mbt_m1a2` (Heavy Composite) | `720 / 1200` | `200 / 320` | `70 / 90` | `55 / 70` | `220` | Composite resists HEAT & 30 mm front; vulnerable to M829A4 flank/rear & heavy bombs |
| `mbt_t72` (ERA + Carousel) | `520 / 780` | `120 / 220` | `60 / 80` | `40 / 55` | `180` | Hull pen → **carousel ammo cook-off + TURRET TOSS** |
| `ifv_bmp` (Light Armor) | `38 / 55` | `20 / 28` | `16 / 20` | `12 / 16` | `75` | Shredded by GAU-8 30 mm, HEAT, HE-Frag, near-miss OP |
| `truck_mil` (Soft-Skin) | `6 / 6` | `4 / 4` | `4 / 4` | `3 / 3` | `28` | Engine/cargo burn, flips, frame deform |
| `sam_tel` (Mobile SAM/TEL) | `12 / 15` | `8 / 10` | `6 / 8` | `5 / 6` | `35` | Canister secondary missile cook-off |
| `civ_vehicle` (Cars/Trucks) | `4 / 4` | `3 / 3` | `3 / 3` | `2 / 2` | `22` | Flip/tumble, crushed/charred swap, glass burst, tank cook-off |
| `plate_100` (60° sloped) | `200 / 200` | `200 / 200` | `200 / 200` | `100 / 100` | `450` | Calibration target |
| `plate_250` (60° sloped) | `500 / 500` | `500 / 500` | `500 / 500` | `250 / 250` | `450` | Calibration target |
| `plate_400` (60° composite) | `800 / 800` | `800 / 800` | `800 / 800` | `400 / 400` | `450` | Calibration target |
| `pillbox_rc` (600 mm RC) | `420 / 500` | `420 / 500` | `320 / 380` | `420 / 500` | `140` | Interior ammo cook-off when breached |

**Outcome Rules** (`ratio = penMm / losThicknessMm`):
- `ratio < 0.85` → **`no_pen`** (ricochet spark/sound, minor scorch).
- `0.85 <= ratio < 1.00` → **`partial_pen`** (25–40% HP damage, interior spall if `hesh`, mobility shock).
- `ratio >= 1.00` → **`pen`** (full exit-face spall cone, 75–100% HP damage).
- `hp <= 0` → **`catastrophic_kill`** (charred swap, fire plume, secondary cook-off on fuel/ammo classes).
- `vehicleClass === 'mbt_t72'` and hull penetrated (or OP `>= 180 kPa`) → **`turret_toss`** (detaches turret mesh with upward impulse `16–28 m/s`, spin, fire tail).

---

## 5. Physics Sources, Analytical Fits & Nuclear Sanity Numbers

> [!NOTE]
> All nuclear models below are **Glasstone & Dolan (1977) analytical curve fits** — NOT hydrocode simulations. Conventional curves use **Swisdak (1994) / Kingery-Bulmash (1984)** piecewise polynomials. Approximations are flagged explicitly in UI telemetry.

| Phenomenon | Classification | Reference / Formula | Notes |
|---|---|---|---|
| Conventional `Pso, Pr, Is, ta, td` | Sourced empirical fit | Swisdak (1994) Table 1, hemispherical surface burst | `Z = R / W^(1/3) >= 0.2`; acoustic tail for `Z >= 40` |
| Shock velocity `U` | Analytical ideal gas | `343 * sqrt(1 + (6/7) * Pso / 101.325)` | Smooth & monotonic |
| TNT equivalences | Sourced standard | IATG 01.80 Table 10 | Comp B `1.33`, C-4 `1.37`, Tritonal `1.07`, H-6 `1.35` |
| Material failure P-I | Sourced standard | FEMA 426 (glass `1.28 kPa`), G&D T5.145 (timber `10.3 kPa`), UFC 3-340-02 (RC `26.6 kPa` / `1668 kPa·ms`), Brick `11.0 kPa`, CMU `16.2 kPa` | Hyperbolic P-I curve |
| Friedlander waveform `P(t)` | Analytical fit | `P(t) = Pso * (1 - t/td) * exp(-b * t/td)` for `t >= 0` | `b` solved to match impulse `Is` via `(b - 1 + e^-b)/b^2 = Is / (Pso*td)` |
| Nuclear `Pso(r1)` (1 kt scaled) | **Analytical fit (not hydrocode)** | G&D (1977) Ch. 3: `101.325 * (2.6e6/r1^3 + 6.8e3/r1^1.82 + 84/r1^1.08)` | `r1 = max(10, slant / W_kt^(1/3))`; surface `1.8^(1/3)` shift; airburst Mach factor `1.15..1.90` |
| Nuclear thermal fluence `Q` | **Analytical fit (not hydrocode)** | `Q = (f_th * W_kt * 1e8 / (4 * pi * R_slant^2)) * exp(-R_slant / 6000)` (`cal/cm²`) | `f_th = 0.35` airburst / `0.25` surface; 20 km visibility clear air |
| Fireball & double flash | **Analytical fit (not hydrocode)** | `R_fb = (44.2 air / 54.9 surf) * W_kt^0.4` m; `t_1max = 0.0025*W^0.44` s; `t_2max = 0.0417*W^0.44` s | Drives visual double-flash pulse |
| Nuclear crater | **Analytical fit (not hydrocode)** | `R_c = 19.0 * W_kt^0.30 * hobFactor`, `D_c = 4.6 * W_kt^0.30 * hobFactor` | `hobFactor = max(0, 1 - hob / (1.2 * R_fb))`; glassed flag when `D_c >= 0.8 m` |
| Fire propagation | Real-time approximation | 2D cellular grid (`12.5 m` cells, `80×80`) spreading to adjacent fuel/forest/timber | Driven by WP, fuel cook-off, thermal fluence `>= 8 cal/cm²` |
| Earth/bunker penetration | Real-time approximation | `penRc = penDepthRcM`, `penSoil = penDepthSoilM`; burster slab defeated if effective pen `>= bursterSlabM` | GBU-57 MOP defeats `3.0 m` RC slab + overburden |

### Verified Nuclear Sanity Table

| Weapon | `R_fb` (m) | `t_1 / t_min / t_2` (ms) | Crater `R / D` (m) | `R = 50 m` | `R = 150 m` | `R = 300 m` | `R = 500 m` | `R = 800 m` | `R = 1000 m` |
|---|---:|---|---:|---|---|---|---|---|---|
| **M388 0.02 kt** (`HOB 12 m`) | 9.2 | `0.45 / 1.07 / 7.5` | `0.0 / 0.0` | `205.6 kPa`, `20.9 cal` (`0.10 s`) | `32.5 kPa`, `2.4 cal` (`0.40 s`) | `12.1 kPa`, `0.6 cal` (`0.85 s`) | `6.2 kPa`, `0.2 cal` (`1.43 s`) | `3.5 kPa`, `0.1 cal` (`2.31 s`) | `2.7 kPa`, `0.0 cal` (`2.89 s`) |
| **B61-12 0.3 kt** (`HOB 0 m`) | 33.9 | `1.47 / 3.53 / 24.6` | `13.2 / 3.2` *(glassed)* | `1621.3 kPa`, `236.8 cal` (`0.05 s`) | `124.5 kPa`, `25.9 cal` (`0.34 s`) | `34.4 kPa`, `6.3 cal` (`0.80 s`) | `15.2 kPa`, `2.2 cal` (`1.40 s`) | `7.7 kPa`, `0.8 cal` (`2.28 s`) | `5.7 kPa`, `0.5 cal` (`2.87 s`) |
| **B61-12 0.3 kt** (`HOB 35 m`) | 27.3 | `1.47 / 3.53 / 24.6` | `0.0 / 0.0` | `960.0 kPa`, `222.0 cal` (`0.07 s`) | `140.4 kPa`, `34.3 cal` (`0.34 s`) | `44.4 kPa`, `8.7 cal` (`0.79 s`) | `20.8 kPa`, `3.1 cal` (`1.39 s`) | `10.9 kPa`, `1.1 cal` (`2.27 s`) | `8.1 kPa`, `0.7 cal` (`2.85 s`) |
| **W80 5.0 kt** (`HOB 160 m`) | 84.1 | `5.08 / 12.18 / 84.7` | `0.0 / 0.0` | `676.4 kPa`, `481.9 cal` (`0.23 s`) | `412.8 kPa`, `279.1 cal` (`0.36 s`) | `175.6 kPa`, `113.8 cal` (`0.71 s`) | `80.9 kPa`, `46.3 cal` (`1.28 s`) | `39.7 kPa`, `18.3 cal` (`2.16 s`) | `28.7 kPa`, `11.5 cal` (`2.75 s`) |

---

## 6. Mobile-First HUD, Audio, VFX & Published Size Budget

### 6.1 Mobile-First HUD (`max-width: 768px`, Galaxy S23+ `390×844`)
- **Zero permanent side panels** over the 3D scene (`>= 85%` open viewport).
- **Top bar** (`#bz-topbar`, `<= 44 px`): title badge + compact telemetry readout (`Pso`, `Destroyed %`, `FPS`).
- **Bottom thumb-dock** (`#bz-dock`, `<= 76 px` + `env(safe-area-inset-bottom)`): Weapon Pill (opens `#bz-weapon-sheet` bottom drawer with tabs `Small | Arty | Bombs | Missiles | Armor | Nukes`, `>= 44 px` tap targets, yield badges, closes on select / handle tap / backdrop tap) + quick buttons: `Slow-Mo` cycle (`1x / 0.2x / 0.05x`), `Cam`, `Zone`, `Probe/X-Ray`, `Reset`.
- **Desktop (`min-width: 769px`)**: clean collapsible side panels + bottom slow-mo bar + keyboard shortcuts (`Space`, `.`, `Enter`, `1–5`, `H`, `P`, `M`, `R`).
- **Probe card** (`#bz-probe-card`): analytical numbers + **Friedlander `P(t)` 2D canvas mini-graph** (`#bz-friedlander-canvas`).

### 6.2 Audio & VFX Highlights
- **343 m/s Web Audio**: conventional crack/boom, nuclear double-crack + deep seismic sub-bass + atmospheric rumble, armor ricochet vs penetration, fire crackle, delayed A-10 GAU-8 `"BRRRT"`, glass shatter, collapse rumble.
- **Nuclear VFX**: instant double-flash pulse, expanding thermal flash wave ahead of shock, Wilson condensation cloud dome, rising toroidal mushroom cap + dirt stem (built strictly from the 44 allowed Three.js symbols), vitrified crater glow, directional scorch decals + radial debris streaks.
- **5 Cameras**: `orbit`, `follow`, `ground` (FPS), `aerial`, `gunner` (M1A2 120 mm optics + reticle); slow-mo `0.02×–1.0×` + Pause/Step.

### 6.3 Published File Size Budget (`< 750 KB` Hard Gate)

| Component | Budget |
|---|---:|
| Tree-shaken minified Three.js r160 (`44` symbols) | `~485 KB` |
| Minified game JS (all 11 modules) | `<= 230 KB` |
| Inline CSS (`src/template.html`) | `<= 15 KB` |
| HTML/bootstrap wrapper | `<= 15 KB` |
| **Total published single-file output** | **`< 750 KB`** |

**Per-module unminified source caps (total `470 KB`)**: `buildings.js <= 90 KB`, `vfx.js <= 60 KB`, `destruction.js <= 60 KB`, `munitions.js <= 50 KB`, `world.js <= 45 KB`, `ui.js <= 38 KB`, `cameras.js <= 30 KB`, `textures.js <= 25 KB`, `audio.js <= 22 KB`, `blast_math.js <= 22 KB`, `main.js <= 28 KB`.
