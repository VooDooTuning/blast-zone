(function () {
  'use strict';

  const BZ = (window.BZ = window.BZ || {});
  const THREE = window.__BZ_THREE__;

  const G = 9.81;

  function mkW(id, name, shortName, cat, massKg, exType, tntKg, del, o) {
    const x = o || {};
    const isNuk = !!x.isNuclear;
    return {
      id,
      name,
      shortName,
      category: cat,
      explosiveMassKg: massKg,
      explosiveType: exType,
      tntKg,
      yieldKt: x.yieldKt || 0,
      isNuclear: isNuk,
      delivery: del,
      defaultHob: x.hob || 0,
      allowAirburst: !!x.air,
      allowFuze: !!x.fuze,
      maxHob: x.maxHob !== undefined ? x.maxHob : (isNuk ? 350 : 80),
      defaultEdgePoint: x.edge || null,
      durationMult: x.dur || 1.0,
      suctionMult: x.suc || 1.0,
      occlusionWeight: x.occ !== undefined ? x.occ : 1.0,
      craterMult: x.cr !== undefined ? x.cr : 1.0,
      penMm: x.pen || 0,
      penMode: x.penMode || null,
      penDepthRcM: x.penRc || 0,
      penDepthSoilM: x.penSoil || 0,
      color: x.col !== undefined ? x.col : 0x4b5842,
      isApprox: !!x.approx,
      sourceNote: x.src || 'IATG 01.80',
      desc: x.desc || ''
    };
  }

  const WEAPONS = [
    mkW('m67_grenade', 'M67 Frag Grenade', 'M67', 'small', 0.184, 'comp_b', 0.245, 'grenade', {
      fuze: 1, cr: 0.6, col: 0x4e6644, src: 'IATG 01.80 (Comp B 1.33)',
      desc: 'Fragmentation hand grenade lobbed on a short arc with bounce and fuze delay.'
    }),
    mkW('m112_c4', 'M112 C-4 Block', 'C-4', 'small', 0.567, 'c4', 0.777, 'placed', {
      cr: 0.85, col: 0x8b8667, src: 'IATG 01.80 (C-4 1.37)',
      desc: 'Placeable demolition charge. Plant multiple blocks and trigger Detonate All.'
    }),
    mkW('satchel_10kg', '10 kg C-4 Satchel', 'Satchel', 'small', 10.0, 'c4', 13.7, 'placed', {
      cr: 1.15, col: 0x6f684e, src: 'IATG 01.80 (C-4 1.37)',
      desc: 'Heavy breacher satchel charge for severing columns, piers, and walls.'
    }),
    mkW('m821_mortar_81', '81 mm M821A2 HE', '81mm', 'arty', 0.95, 'comp_b', 1.26, 'mortar', {
      air: 1, fuze: 1, cr: 1.0, col: 0x5c6852, src: 'IATG 01.80 (Comp B 1.33)',
      desc: 'High-arc 81 mm mortar bomb plunging steeply onto roofs and trenches.'
    }),
    mkW('m795_155mm', '155 mm M795 HE', '155mm', 'arty', 10.8, 'tnt', 10.8, 'shell', {
      air: 1, fuze: 1, cr: 1.05, col: 0x6d7453, src: 'IATG 01.80 (TNT 1.00)',
      desc: 'Standard 155 mm high-explosive artillery projectile.'
    }),
    mkW('m825_wp', '155 mm M825A1 WP', 'WP 155', 'arty', 5.78, 'wp', 1.45, 'airburst', {
      hob: 25, air: 1, cr: 0.25, col: 0xdbe2e6, approx: 1, src: 'Approx (WP 0.25 eq)',
      desc: 'White phosphorus airburst ejecting 16 burning wedges that ignite forest, timber, and cars.'
    }),
    mkW('mk82_500lb', 'Mk 82 500 lb', 'Mk 82', 'bombs', 87.09, 'tritonal', 93.19, 'bomb', {
      air: 1, fuze: 1, cr: 1.05, col: 0x4b5842, src: 'IATG 01.80 (Tritonal 1.07)',
      desc: 'Low-drag general-purpose 500 lb aerial bomb.'
    }),
    mkW('mk84_2000lb', 'Mk 84 2000 lb', 'Mk 84', 'bombs', 428.6, 'tritonal', 458.6, 'bomb', {
      air: 1, fuze: 1, dur: 1.08, suc: 1.05, cr: 1.2, col: 0x3e4b38, src: 'IATG 01.80 (Tritonal 1.07)',
      desc: 'Heavy 2000 lb bomb producing wide craters and structural collapse.'
    }),
    mkW('gbu39_sdb', 'GBU-39 SDB', 'SDB', 'bombs', 16.0, 'afx757', 21.6, 'glide', {
      air: 1, fuze: 1, cr: 1.1, pen: 350, penMode: 'bunker', penRc: 1.2, penSoil: 4.0,
      col: 0x70787d, approx: 1, src: 'Approx (AFX-757 1.35 eq, 1.2 m RC pen)',
      desc: 'Diamond-wing glide bomb with precision concrete penetration.'
    }),
    mkW('gbu57_mop', 'GBU-57 MOP', 'MOP', 'bombs', 2400.0, 'afx757', 3240.0, 'penetrator', {
      hob: -12, fuze: 1, dur: 1.12, cr: 2.2, pen: 1800, penMode: 'bunker', penRc: 8.0, penSoil: 60.0,
      col: 0x2f353b, approx: 1, src: 'Approx (8 m RC / 60 m soil pen)',
      desc: 'Massive Ordnance Penetrator burrowing 12 m to defeat buried command tunnels.'
    }),
    mkW('gau8_strafe', 'GAU-8/A 30 mm Run', 'GAU-8', 'bombs', 0.058, 'api_hei', 0.058, 'strafe', {
      cr: 0.35, pen: 75, penMode: 'ke', col: 0xd9a13b, approx: 1, src: 'Approx (30-rd API/HEI, 75 mm RHA)',
      desc: '30-round A-10 sweep with alternating 75 mm KE armor-piercing and HEI shells.'
    }),
    mkW('gbu43_moab', 'GBU-43/B MOAB', 'MOAB', 'bombs', 8500.0, 'h6', 11475.0, 'airburst', {
      hob: 15, air: 1, dur: 1.25, suc: 1.15, occ: 0.9, cr: 1.0,
      col: 0x9aa39b, src: 'IATG 01.80 (H-6 1.35)',
      desc: 'Parachute-deployed massive airburst bomb forming a crisp Mach stem.'
    }),
    mkW('foab', 'FOAB (ATBIP)', 'FOAB', 'bombs', 7100.0, 'foab', 44000.0, 'airburst', {
      hob: 18, air: 1, dur: 1.8, suc: 1.8, occ: 0.25, cr: 0.85,
      col: 0xa66238, approx: 1, src: 'Approx (~44 t TNTe, 1.8x td/suction, 0.25 occ)',
      desc: 'Fuel-air aerosol cloud with secondary ignition, extended suction, and diffraction.'
    }),
    mkW('m270_mlrs', 'MLRS M26 (6x)', 'MLRS', 'missiles', 23.0, 'comp_b', 30.6, 'salvo', {
      air: 1, col: 0x4f5a47, approx: 1, src: 'Approx (23 kg Comp B eq x 6)',
      desc: 'Ripple-fired 6-rocket saturation salvo across a wide dispersion footprint.'
    }),
    mkW('atacms_m57', 'ATACMS M57', 'ATACMS', 'missiles', 227.0, 'pbxn109', 265.6, 'dive', {
      air: 1, fuze: 1, dur: 1.05, cr: 1.25, col: 0x5c6258, approx: 1, src: 'Approx (PBXN-109 1.17 eq)',
      desc: 'Mach 3 steep-dive tactical ballistic missile with deep cratering warhead.'
    }),
    mkW('m829a4_apfsds', 'M829A4 APFSDS', 'APFSDS', 'armor', 0, 'du_ke', 0, 'tank_ap', {
      cr: 0.2, pen: 780, penMode: 'ke', col: 0xc2b280, approx: 1, src: 'Approx (780 mm RHA KE)',
      desc: '120 mm fin-stabilized kinetic dart with high penetration and exit spall.'
    }),
    mkW('m830a1_heat', 'M830A1 HEAT-MP', 'HEAT', 'armor', 2.1, 'comp_b', 2.79, 'tank_heat', {
      cr: 0.75, pen: 550, penMode: 'ce', col: 0x3b3e3a, approx: 1, src: 'IATG/Approx (550 mm RHA CE)',
      desc: '120 mm shaped-charge round combining armor jet penetration and blast.'
    }),
    mkW('hesh_120', '120 mm HESH', 'HESH', 'armor', 4.2, 'c4', 5.75, 'tank_hesh', {
      cr: 0.9, pen: 180, penMode: 'hesh', col: 0xb89b32, approx: 1, src: 'IATG/Approx (180 mm RHA / RC scab)',
      desc: 'High-explosive squash head inducing rear-face armor and concrete scabbing.'
    }),
    mkW('he_frag_120', '120 mm HE-Frag', 'HE-Frag', 'armor', 3.5, 'comp_b', 4.66, 'tank_he', {
      air: 1, cr: 0.95, pen: 45, penMode: 'he', col: 0x5d6e4e, src: 'IATG 01.80 (Comp B 1.33)',
      desc: 'Direct-fire 120 mm high-explosive fragmentation shell from the M1A2 turret.'
    }),
    mkW('m388_davy_crockett', 'M388 Davy Crockett', 'M388', 'nukes', 0, 'fission', 20000, 'nuke_airburst', {
      yieldKt: 0.02, isNuclear: 1, hob: 12, air: 1, maxHob: 350, occ: 0.7, cr: 1.0,
      col: 0x7a8570, approx: 1, src: 'G&D 1977 analytical fit (0.02 kt)',
      desc: '20 t tactical fission warhead showing a full blast/thermal gradient across 1 km.'
    }),
    mkW('b61_mod12', 'B61 Mod 12 (0.3 kt)', 'B61-12', 'nukes', 0, 'fission', 300000, 'nuke_airburst', {
      yieldKt: 0.3, isNuclear: 1, hob: 0, air: 1, maxHob: 350, occ: 0.6, cr: 1.0,
      col: 0xc8ccd0, approx: 1, src: 'G&D 1977 analytical fit (0.3 kt)',
      desc: 'Dialable-HOB 0.3 kt fission bomb; glassed crater at HOB 0 m.'
    }),
    mkW('w80_tactical', 'W80 Tactical (5 kt)', 'W80 5kt', 'nukes', 0, 'fission', 5000000, 'nuke_airburst', {
      yieldKt: 5.0, isNuclear: 1, hob: 160, air: 1, maxHob: 350, edge: [400, 0, -400], occ: 0.5, cr: 1.0,
      col: 0xb0b8bf, approx: 1, src: 'G&D 1977 analytical fit (5 kt)',
      desc: '5 kt tactical nuclear warhead; edge preset (400,0,-400) reveals full zone gradient.'
    })
  ];

  const WEAPON_MAP = {};
  for (let i = 0; i < WEAPONS.length; i++) WEAPON_MAP[WEAPONS[i].id] = WEAPONS[i];

  const ALIASES = {
    m934_mortar: 'm821_mortar_81',
    m107_155mm: 'm795_155mm'
  };

  function getWeaponById(id) {
    if (!id) return null;
    return WEAPON_MAP[id] || WEAPON_MAP[ALIASES[id]] || null;
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function buildParachuteGeo(segs, rings) {
    const rs = segs || 16;
    const hs = rings || 6;
    const vCount = (rs + 1) * (hs + 1);
    const pos = new Float32Array(vCount * 3);
    const norm = new Float32Array(vCount * 3);
    let vi = 0;
    for (let j = 0; j <= hs; j++) {
      const phi = (j / hs) * Math.PI * 0.45;
      const sinP = Math.sin(phi);
      const cosP = Math.cos(phi);
      for (let i = 0; i <= rs; i++) {
        const theta = (i / rs) * Math.PI * 2;
        const x = sinP * Math.cos(theta);
        const y = cosP;
        const z = sinP * Math.sin(theta);
        pos[vi] = x; pos[vi + 1] = y; pos[vi + 2] = z;
        norm[vi] = x; norm[vi + 1] = y; norm[vi + 2] = z;
        vi += 3;
      }
    }
    const idx = new Uint16Array(rs * hs * 6);
    let ii = 0;
    const stride = rs + 1;
    for (let j = 0; j < hs; j++) {
      for (let i = 0; i < rs; i++) {
        const a = j * stride + i;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        // Outward CCW in right-handed Y-up: (b-a) x (c-a) points outward
        idx[ii] = a; idx[ii + 1] = b; idx[ii + 2] = c;
        idx[ii + 3] = b; idx[ii + 4] = d; idx[ii + 5] = c;
        ii += 6;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo._setAttr('position', new THREE.BufferAttribute(pos, 3));
    geo._setAttr('normal', new THREE.BufferAttribute(norm, 3));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    return geo;
  }

  function Munitions(scene, world, buildings, destruction, vfx, audio) {
    this.scene = scene;
    this.world = world;
    this.buildings = buildings;
    this.destruction = destruction;
    this.vfx = vfx;
    this.audio = audio;

    this.WEAPONS = WEAPONS;
    this.selectedWeapon = getWeaponById('mk82_500lb');
    this.airburstMeters = 0;
    this.fuzeSeconds = 0;

    this.group = new THREE.Group();
    this.group.name = 'bz_munitions_group';
    this.scene.add(this.group);

    this.projectiles = [];
    this.placedCharges = [];
    this.pendingSalvos = [];
    this.pendingStrafes = [];
    this.pendingDetonations = [];
    this.pendingAerosols = [];
    this.wpProjectiles = [];
    this._nextProjId = 1;

    this._raycaster = new THREE.Raycaster();
    this._tmpA = new THREE.Vector3();
    this._tmpB = new THREE.Vector3();
    this._zAxis = new THREE.Vector3(0, 0, 1);
    this._tmpQ = new THREE.Quaternion();

    this._initAssets();
  }

  Munitions.WEAPONS = WEAPONS;
  Munitions.getById = getWeaponById;

  Munitions.prototype._initAssets = function () {
    const g = {
      cyl: new THREE.CylinderGeometry(0.18, 0.22, 1.8, 10),
      cone: new THREE.ConeGeometry(0.18, 0.55, 10),
      fin: new THREE.BoxGeometry(0.04, 0.36, 0.45),
      wing: new THREE.BoxGeometry(1.75, 0.04, 0.38),
      c4: new THREE.BoxGeometry(0.45, 0.2, 0.32),
      satchel: new THREE.BoxGeometry(0.75, 0.38, 0.55),
      led: new THREE.BoxGeometry(0.08, 0.08, 0.08),
      sphere: new THREE.SphereGeometry(0.22, 12, 10),
      dart: new THREE.CylinderGeometry(0.035, 0.035, 0.9, 6),
      exhaust: new THREE.ConeGeometry(0.24, 1.2, 8),
      chute: buildParachuteGeo(16, 6),
      cord: new THREE.CylinderGeometry(0.02, 0.02, 1.0, 4)
    };
    g.cyl.rotateX(Math.PI * 0.5);
    g.cone.rotateX(Math.PI * 0.5);
    g.dart.rotateX(Math.PI * 0.5);
    g.exhaust.rotateX(-Math.PI * 0.5);
    this._geo = g;

    this._mat = {
      steel: new THREE.MeshStandardMaterial({ color: 0x3b4248, roughness: 0.46, metalness: 0.68 }),
      olive: new THREE.MeshStandardMaterial({ color: 0x4b5842, roughness: 0.62, metalness: 0.28 }),
      tan: new THREE.MeshStandardMaterial({ color: 0x8b8667, roughness: 0.80, metalness: 0.08 }),
      wp: new THREE.MeshStandardMaterial({ color: 0xdbe2e6, roughness: 0.52, metalness: 0.18 }),
      chrome: new THREE.MeshStandardMaterial({ color: 0xc8ced4, roughness: 0.22, metalness: 0.86 }),
      gold: new THREE.MeshStandardMaterial({ color: 0xc2b280, roughness: 0.35, metalness: 0.72 }),
      copper: new THREE.MeshStandardMaterial({ color: 0xa66238, roughness: 0.45, metalness: 0.52 }),
      nukeBand: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.45 }),
      chute: new THREE.MeshStandardMaterial({ color: 0xf1efe9, roughness: 0.88, side: THREE.DoubleSide }),
      exhaust: new THREE.MeshBasicMaterial({ color: 0xffb84d }),
      ledOn: new THREE.MeshBasicMaterial({ color: 0xff2a2a }),
      ledOff: new THREE.MeshBasicMaterial({ color: 0x3a0808 }),
      cord: new THREE.MeshBasicMaterial({ color: 0xc9c4b8 })
    };
  };

  Munitions.prototype._addFins = function (g, scale, zOff) {
    for (let f = 0; f < 4; f++) {
      const fin = new THREE.Mesh(this._geo.fin, this._mat.steel);
      fin.scale.set(scale, scale, scale);
      const a = f * Math.PI * 0.5;
      fin.rotation.z = a;
      fin.position.set(Math.sin(a) * 0.22 * scale, Math.cos(a) * 0.22 * scale, zOff * scale);
      g.add(fin);
    }
  };

  Munitions.prototype._buildMesh = function (w) {
    const g = new THREE.Group();
    const d = w.delivery;

    if (d === 'placed') {
      const isSat = w.id === 'satchel_10kg';
      g.add(new THREE.Mesh(isSat ? this._geo.satchel : this._geo.c4, this._mat.tan));
      const led = new THREE.Mesh(this._geo.led, this._mat.ledOn);
      led.position.set(0, isSat ? 0.21 : 0.12, 0);
      led.name = 'blink_led';
      g.add(led);
      return g;
    }

    if (d === 'grenade') {
      const b = new THREE.Mesh(this._geo.sphere, this._mat.olive);
      b.scale.setScalar(0.64);
      g.add(b);
      const lv = new THREE.Mesh(this._geo.fin, this._mat.steel);
      lv.scale.set(0.5, 0.25, 0.22);
      lv.position.set(0, 0.12, 0);
      g.add(lv);
      return g;
    }

    if (d === 'tank_ap') {
      g.add(new THREE.Mesh(this._geo.dart, this._mat.gold));
      for (let f = 0; f < 2; f++) {
        const fin = new THREE.Mesh(this._geo.fin, this._mat.steel);
        fin.scale.set(0.5, 0.4, 0.45);
        fin.position.set(0, 0, -0.35);
        fin.rotation.z = f * Math.PI * 0.5;
        g.add(fin);
      }
      return g;
    }

    if (d === 'tank_heat' || d === 'tank_hesh' || d === 'tank_he') {
      const mat = d === 'tank_hesh' ? this._mat.gold : this._mat.steel;
      const b = new THREE.Mesh(this._geo.cyl, mat);
      b.scale.set(0.42, 0.42, 0.48);
      const n = new THREE.Mesh(this._geo.cone, mat);
      n.scale.set(0.42, 0.42, 0.5);
      n.position.set(0, 0, 0.55);
      g.add(b, n);
      return g;
    }

    if (w.id === 'm388_davy_crockett') {
      const head = new THREE.Mesh(this._geo.sphere, this._mat.olive);
      head.scale.set(2.2, 2.2, 2.8);
      head.position.set(0, 0, 0.55);
      const band = new THREE.Mesh(this._geo.cyl, this._mat.nukeBand);
      band.scale.set(1.4, 1.4, 0.25);
      band.position.set(0, 0, 0.15);
      const spigot = new THREE.Mesh(this._geo.cyl, this._mat.steel);
      spigot.scale.set(0.55, 0.55, 0.75);
      spigot.position.set(0, 0, -0.65);
      const ex = new THREE.Mesh(this._geo.exhaust, this._mat.exhaust);
      ex.scale.set(0.85, 0.85, 1.25);
      ex.position.set(0, 0, -1.65);
      g.add(head, band, spigot, ex);
      this._addFins(g, 1.15, -0.95);
      return g;
    }

    if (w.id === 'b61_mod12' || w.id === 'w80_tactical') {
      const isW80 = w.id === 'w80_tactical';
      const sc = isW80 ? 2.4 : 2.1;
      const body = new THREE.Mesh(this._geo.cyl, this._mat.chrome);
      body.scale.set(sc * 0.92, sc * 0.92, sc * 1.15);
      const nose = new THREE.Mesh(this._geo.cone, isW80 ? this._mat.steel : this._mat.nukeBand);
      nose.scale.set(sc * 0.92, sc * 0.92, sc * 1.25);
      nose.position.set(0, 0, 1.32 * sc);
      const band = new THREE.Mesh(this._geo.cyl, this._mat.nukeBand);
      band.scale.set(sc * 1.0, sc * 1.0, sc * 0.18);
      band.position.set(0, 0, 0.32 * sc);
      g.add(body, nose, band);
      this._addFins(g, sc * 1.05, -0.95);
      if (isW80) {
        const wing = new THREE.Mesh(this._geo.wing, this._mat.chrome);
        wing.scale.set(sc * 1.0, sc, sc);
        wing.position.set(0, 0.08 * sc, 0.0);
        const ex = new THREE.Mesh(this._geo.exhaust, this._mat.exhaust);
        ex.scale.set(sc * 0.8, sc * 0.8, sc * 1.55);
        ex.position.set(0, 0, -1.85 * sc);
        g.add(wing, ex);
      }
      return g;
    }

    const scaleMap = {
      m821_mortar_81: 0.58, m795_155mm: 0.72, m825_wp: 0.72, m270_mlrs: 1.15,
      atacms_m57: 2.0, mk82_500lb: 1.25, mk84_2000lb: 1.85, gbu39_sdb: 1.15,
      gbu57_mop: 2.85, gbu43_moab: 3.2, foab: 3.1
    };
    const sc = scaleMap[w.id] || 1.0;
    const mat = w.id === 'm825_wp' || w.id === 'gbu43_moab' ? this._mat.wp
      : (w.id === 'foab' ? this._mat.copper
        : (w.delivery === 'salvo' || w.delivery === 'dive' || w.delivery === 'glide' || w.delivery === 'penetrator' ? this._mat.steel : this._mat.olive));

    const body = new THREE.Mesh(this._geo.cyl, mat);
    body.scale.set(sc, sc, sc);
    const nose = new THREE.Mesh(this._geo.cone, mat);
    nose.scale.set(sc, sc, sc);
    nose.position.set(0, 0, 1.15 * sc);
    g.add(body, nose);
    this._addFins(g, sc, -0.78);

    if (w.delivery === 'glide') {
      const wing = new THREE.Mesh(this._geo.wing, this._mat.steel);
      wing.scale.set(sc, sc, sc);
      wing.position.set(0, 0.14 * sc, 0.12 * sc);
      g.add(wing);
    }

    if (w.delivery === 'salvo' || w.delivery === 'dive') {
      const ex = new THREE.Mesh(this._geo.exhaust, this._mat.exhaust);
      ex.scale.set(sc * 0.9, sc * 0.9, sc * 1.4);
      ex.position.set(0, 0, -1.65 * sc);
      g.add(ex);
    }

    if (w.id === 'gbu43_moab' || w.id === 'foab') {
      const cg = new THREE.Group();
      cg.name = 'chute_group';
      const canopy = new THREE.Mesh(this._geo.chute, this._mat.chute);
      canopy.scale.set(2.8, 1.8, 2.8);
      canopy.position.set(0, 5.2, 0);
      cg.add(canopy);
      for (let c = 0; c < 4; c++) {
        const cord = new THREE.Mesh(this._geo.cord, this._mat.cord);
        cord.scale.set(1, 5.0, 1);
        const a = c * Math.PI * 0.5;
        cord.position.set(Math.cos(a) * 0.95, 2.9, Math.sin(a) * 0.95);
        cord.rotation.z = Math.cos(a) * 0.34;
        cord.rotation.x = -Math.sin(a) * 0.34;
        cg.add(cord);
      }
      g.add(cg);
    }
    return g;
  };

  Munitions.prototype._groundY = function (x, z) {
    return (this.world && typeof this.world.getTerrainHeight === 'function')
      ? this.world.getTerrainHeight(x, z) : 0;
  };

  Munitions.prototype.getById = function (id) { return getWeaponById(id); };
  Munitions.prototype.getSelectedWeapon = function () { return this.selectedWeapon; };

  Munitions.prototype.selectWeapon = function (id) {
    const w = getWeaponById(id);
    if (!w) return false;
    this.selectedWeapon = w;
    this.airburstMeters = Math.max(0, w.defaultHob || 0);
    return true;
  };

  Munitions.prototype.setAirburst = function (meters) {
    const val = Number(meters);
    if (!Number.isFinite(val)) return this.airburstMeters;
    this.airburstMeters = clamp(val, 0, 350);
    return this.airburstMeters;
  };

  Munitions.prototype.setFuze = function (seconds) {
    const val = Number(seconds);
    if (!Number.isFinite(val)) return this.fuzeSeconds;
    this.fuzeSeconds = clamp(val, 0, 5);
    return this.fuzeSeconds;
  };

  Munitions.prototype.getPlacedCount = function () {
    return this.placedCharges.length;
  };

  Munitions.prototype._resolveHob = function (w, opts) {
    if (!w.allowAirburst) return 0;
    const maxH = w.maxHob !== undefined ? w.maxHob : (w.isNuclear ? 350 : 80);
    if (opts && opts.hobMeters !== undefined) return clamp(Number(opts.hobMeters) || 0, 0, maxH);
    if (this.selectedWeapon && w.id === this.selectedWeapon.id) return clamp(this.airburstMeters, 0, maxH);
    return clamp(Math.max(0, w.defaultHob || 0), 0, maxH);
  };

  Munitions.prototype._orientMesh = function (mesh, vx, vy, vz, upright) {
    if (upright) {
      mesh.rotation.set(0, 0, 0);
      return;
    }
    const len = Math.hypot(vx, vy, vz);
    if (len < 0.01) return;
    this._tmpA.set(vx / len, vy / len, vz / len);
    this._tmpQ.setFromUnitVectors(this._zAxis, this._tmpA);
    mesh.quaternion.copy(this._tmpQ);
  };

  Munitions.prototype._triggerDetonation = function (w, x, y, z, extra) {
    const o = extra || {};
    const hob = o.hobMeters !== undefined ? o.hobMeters : 0;
    const buried = o.buriedDepth !== undefined ? o.buriedDepth : 0;
    const isAirburst = !!(o.isAirburst || hob > 1.0);
    const isNuk = !!w.isNuclear;

    const detEvent = {
      weaponId: w.id,
      x, y, z,
      tntKg: o.tntKg !== undefined ? o.tntKg : w.tntKg,
      yieldKt: o.yieldKt !== undefined ? o.yieldKt : (w.yieldKt || 0),
      isNuclear: isNuk,
      hobMeters: hob,
      buriedDepth: buried,
      isAirburst,
      durationMult: w.durationMult || 1.0,
      suctionMult: w.suctionMult || 1.0,
      occlusionWeight: w.occlusionWeight !== undefined ? w.occlusionWeight : 1.0,
      craterMult: w.craterMult !== undefined ? w.craterMult : 1.0,
      penMm: o.penMm !== undefined ? o.penMm : (w.penMm || 0),
      penMode: o.penMode !== undefined ? o.penMode : (w.penMode || null),
      penDepthRcM: w.penDepthRcM || 0,
      penDepthSoilM: w.penDepthSoilM || 0,
      isShapedCharge: !!(o.isShapedCharge || w.delivery === 'tank_heat'),
      isHesh: !!(o.isHesh || w.delivery === 'tank_hesh'),
      isIncendiary: !!(o.isIncendiary || w.id === 'm825_wp' || isNuk),
      directHitVehicleId: o.directHitVehicleId || null
    };

    if (w.id === 'm825_wp' && !o.skipWedges) {
      this._spawnWPWedges(x, Math.max(y, this._groundY(x, z) + 2.0), z, 16);
    }

    if (this.destruction && typeof this.destruction.applyDetonation === 'function') {
      return this.destruction.applyDetonation(detEvent);
    }

    if (this.vfx) {
      if (isNuk && typeof this.vfx.spawnNuclearDetonation === 'function') {
        this.vfx.spawnNuclearDetonation(detEvent);
      } else if (typeof this.vfx.spawnDetonation === 'function') {
        this.vfx.spawnDetonation(detEvent);
      }
    }
    return null;
  };

  Munitions.prototype._spawnWPWedges = function (x, y, z, count) {
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
      const spd = 7 + Math.random() * 14;
      this.wpProjectiles.push({
        x, y, z,
        vx: Math.cos(ang) * spd,
        vy: 1.5 + Math.random() * 5.0,
        vz: Math.sin(ang) * spd,
        age: 0
      });
    }
  };

  Munitions.prototype._readTurretMuzzle = function (tx, ty, tz, useCurrent, projSpeed) {
    const def = { x: -54, y: 2.35, z: 160 };
    if (!this.buildings || !this.buildings.turret) {
      const dx = tx - def.x, dy = ty - def.y, dz = tz - def.z;
      const len = Math.hypot(dx, dy, dz) || 1;
      return { pos: def, dir: { x: dx / len, y: dy / len, z: dz / len } };
    }
    const turret = this.buildings.turret;
    const bp = turret.baseMesh ? turret.baseMesh.position : def;

    if (!useCurrent && typeof turret.setAim === 'function') {
      const dx = tx - bp.x, dz = tz - bp.z;
      const hDist = Math.hypot(dx, dz) || 1;
      const dy = (ty + 0.08) - (bp.y + 2.35);
      const yawRad = Math.atan2(dz, -dx);
      const t = hDist / (projSpeed || 135);
      const pitchRad = clamp(Math.atan2(dy + 0.5 * G * t * t, hDist), -10 * Math.PI / 180, 35 * Math.PI / 180);
      turret.setAim(yawRad, pitchRad);
    }

    if (typeof turret.getMuzzleWorld === 'function') {
      const res = turret.getMuzzleWorld();
      if (res && res.pos && res.dir) {
        return {
          pos: { x: res.pos.x, y: res.pos.y, z: res.pos.z },
          dir: { x: res.dir.x, y: res.dir.y, z: res.dir.z }
        };
      }
      if (res && typeof res.x === 'number') {
        const dx = tx - res.x, dy = ty - res.y, dz = tz - res.z;
        const len = Math.hypot(dx, dy, dz) || 1;
        return { pos: { x: res.x, y: res.y, z: res.z }, dir: { x: dx / len, y: dy / len, z: dz / len } };
      }
    }

    const dx = tx - bp.x, dy = ty - (bp.y + 2.35), dz = tz - bp.z;
    const len = Math.hypot(dx, dy, dz) || 1;
    return { pos: { x: bp.x, y: bp.y + 2.35, z: bp.z }, dir: { x: dx / len, y: dy / len, z: dz / len } };
  };

  Munitions.prototype.fireAt = function (tx, ty, tz, opts) {
    const o = opts || {};
    const w = (o.weaponId ? getWeaponById(o.weaponId) : null) || this.selectedWeapon || getWeaponById('mk82_500lb');
    if (tx === undefined && w.defaultEdgePoint) {
      tx = w.defaultEdgePoint[0];
      ty = w.defaultEdgePoint[1];
      tz = w.defaultEdgePoint[2];
    }
    const gy = this._groundY(tx, tz);
    const targetY = ty !== undefined ? ty : gy;
    const hob = this._resolveHob(w, o);
    const fuze = w.allowFuze ? (o.fuzeSeconds !== undefined ? clamp(o.fuzeSeconds, 0, 5) : this.fuzeSeconds) : 0;
    const projId = this._nextProjId++;

    if (w.delivery === 'placed' || (w.delivery === 'grenade' && o.placed)) {
      const mesh = this._buildMesh(w);
      const py = Math.max(targetY, gy) + 0.14;
      mesh.position.set(tx, py, tz);
      this.group.add(mesh);
      this.placedCharges.push({ id: projId, weapon: w, x: tx, y: py, z: tz, mesh, blinkPhase: Math.random() * 6.28 });
      return { spawned: 1, type: 'placed', target: [tx, py, tz], projId };
    }

    if (w.delivery === 'grenade') {
      const sx = tx + 12, sz = tz + 12, sy = this._groundY(sx, sz) + 2.2, T = 1.05;
      const mesh = this._buildMesh(w);
      mesh.position.set(sx, sy, sz);
      this.group.add(mesh);
      this.projectiles.push({
        id: projId, weapon: w, kind: 'grenade',
        x: sx, y: sy, z: sz,
        vx: (tx - sx) / T, vy: (targetY - sy + 0.5 * G * T * T) / T, vz: (tz - sz) / T,
        hob: 0, fuze: Math.max(0.4, fuze), bounced: false, fuzeActive: false, fuzeTimer: 0,
        age: 0, maxAge: 8.0, mesh, trailTimer: 0
      });
      return { spawned: 1, type: 'grenade', target: [tx, targetY, tz], projId };
    }

    if (w.delivery === 'salvo') {
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.random() * 0.4;
        const rad = 2.0 + Math.random() * 14.0;
        this.pendingSalvos.push({
          id: i === 0 ? projId : this._nextProjId++,
          weapon: w, delay: i * 0.18,
          tx: tx + Math.cos(ang) * rad, ty: targetY, tz: tz + Math.sin(ang) * rad, hob
        });
      }
      return { spawned: 6, type: 'salvo', target: [tx, targetY, tz], projId };
    }

    if (w.delivery === 'strafe') {
      const ang = -0.35, dx = Math.cos(ang), dz = Math.sin(ang), half = 17.5;
      this.pendingStrafes.push({
        id: projId, weapon: w, total: 30, fired: 0, interval: 0.5 / 30, timer: 0,
        sx: tx - dx * half, sy: targetY, sz: tz - dz * half, dx, dz, len: half * 2
      });
      if (this.audio && typeof this.audio.playGau8Burst === 'function') {
        this.audio.playGau8Burst(this._distToCam(tx, targetY, tz));
      }
      return { spawned: 30, type: 'strafe', target: [tx, targetY, tz], projId };
    }

    if (w.delivery === 'tank_ap' || w.delivery === 'tank_heat' || w.delivery === 'tank_hesh' || w.delivery === 'tank_he') {
      const spd = w.delivery === 'tank_ap' ? 165 : (w.delivery === 'tank_heat' ? 135 : 120);
      const m = this._readTurretMuzzle(tx, targetY, tz, !!o.useCurrentTurretAim, spd);
      const mesh = this._buildMesh(w);
      mesh.position.set(m.pos.x, m.pos.y, m.pos.z);
      this.group.add(mesh);
      if (this.vfx && typeof this.vfx.spawnTracer === 'function') {
        this.vfx.spawnTracer(m.pos.x, m.pos.y, m.pos.z, m.pos.x + m.dir.x * 6, m.pos.y + m.dir.y * 6, m.pos.z + m.dir.z * 6, 0xffe29a, 0.14);
      }
      if (this.audio && typeof this.audio.playTankCannon === 'function') {
        this.audio.playTankCannon(this._distToCam(m.pos.x, m.pos.y, m.pos.z));
      }
      this.projectiles.push({
        id: projId, weapon: w, kind: w.delivery,
        x: m.pos.x, y: m.pos.y, z: m.pos.z,
        vx: m.dir.x * spd, vy: m.dir.y * spd, vz: m.dir.z * spd,
        hob: 0, fuze: 0, remPenMm: w.penMm || 0, hitIds: {},
        age: 0, maxAge: 4.5, mesh, trailTimer: 0
      });
      return { spawned: 1, type: w.delivery, target: [tx, targetY, tz], projId };
    }

    this._spawnAerial(w, projId, tx, targetY, tz, hob, fuze);
    return { spawned: 1, type: w.delivery, target: [tx, targetY, tz], projId };
  };

  Munitions.prototype._spawnAerial = function (w, projId, tx, ty, tz, hob, fuze) {
    const gy = this._groundY(tx, tz);
    const burstY = Math.max(ty, gy) + hob;
    let sx = tx, sy = burstY + 120, sz = tz, T = 1.6;
    let isChute = false, isGlide = false, isPen = false, isRocket = false;

    if (w.delivery === 'mortar') { sx = tx - 38; sz = tz - 26; sy = burstY + 115; T = 1.75; }
    else if (w.delivery === 'shell' || w.id === 'm825_wp') { sx = tx - 125; sz = tz - 45; sy = burstY + 95; T = 1.55; }
    else if (w.delivery === 'salvo') {
      sx = tx - 165; sz = tz - 110; sy = burstY + 105; T = 1.5; isRocket = true;
      if (this.audio && typeof this.audio.playRocketWhoosh === 'function') this.audio.playRocketWhoosh(this._distToCam(sx, sy, sz));
    } else if (w.delivery === 'dive') {
      sx = tx - 42; sz = tz - 28; sy = burstY + 185; T = 1.35; isRocket = true;
      if (this.audio && typeof this.audio.playRocketWhoosh === 'function') this.audio.playRocketWhoosh(this._distToCam(sx, sy, sz));
    } else if (w.delivery === 'bomb') {
      sx = tx - 70; sz = tz - 24; sy = w.id === 'mk84_2000lb' ? burstY + 170 : burstY + 145; T = 1.65;
    } else if (w.delivery === 'glide') { sx = tx - 175; sz = tz - 52; sy = burstY + 74; T = 1.95; isGlide = true; }
    else if (w.delivery === 'penetrator') { sx = tx - 16; sz = tz - 10; sy = burstY + 210; T = 1.45; isPen = true; }
    else if (w.id === 'gbu43_moab' || w.id === 'foab') { sx = tx - 26; sz = tz - 10; sy = burstY + 115; T = 2.85; isChute = true; }
    else if (w.delivery === 'nuke_airburst') {
      if (w.id === 'm388_davy_crockett') {
        sx = tx - 140; sz = tz - 90; sy = burstY + 78; T = 1.55; isRocket = true;
      } else if (w.id === 'b61_mod12') {
        sx = tx - 120; sz = tz - 45; sy = Math.max(burstY + 210, 260); T = 1.95;
      } else {
        sx = tx - 180; sz = tz - 140; sy = Math.max(burstY + 170, 320); T = 1.6; isRocket = true;
      }
      if (isRocket && this.audio && typeof this.audio.playRocketWhoosh === 'function') {
        this.audio.playRocketWhoosh(this._distToCam(sx, sy, sz));
      }
    }

    const vx = (tx - sx) / T;
    const vz = (tz - sz) / T;
    const vy = (isChute || isGlide) ? (burstY - sy) / T : (burstY - sy + 0.5 * G * T * T) / T;

    const mesh = this._buildMesh(w);
    mesh.position.set(sx, sy, sz);
    this._orientMesh(mesh, vx, vy, vz, isChute);
    this.group.add(mesh);

    this.projectiles.push({
      id: projId, weapon: w,
      kind: isPen ? 'penetrator' : (isChute ? 'chute' : (isGlide ? 'glide' : (w.isNuclear ? 'nuke' : 'ballistic'))),
      x: sx, y: sy, z: sz, vx, vy, vz,
      targetX: tx, targetY: burstY, targetZ: tz, groundY: gy,
      hob, fuze, useGravity: !(isChute || isGlide),
      isRocket, isChute, burrowing: false, burrowTimer: 0,
      burrowDepth: isPen ? 12.0 : 0, burrowDur: Math.max(0.45, fuze),
      fuzeActive: false, fuzeTimer: 0, age: 0, maxAge: 10.0, mesh, trailTimer: 0
    });
  };

  Munitions.prototype.detonateImmediate = function (tx, ty, tz, weaponId, opts) {
    const o = opts || {};
    const w = (weaponId ? getWeaponById(weaponId) : null) || this.selectedWeapon || getWeaponById('mk82_500lb');
    if (tx === undefined && w.defaultEdgePoint) {
      tx = w.defaultEdgePoint[0];
      ty = w.defaultEdgePoint[1];
      tz = w.defaultEdgePoint[2];
    }
    const gy = this._groundY(tx, tz);
    const hob = this._resolveHob(w, o);
    const buried = w.delivery === 'penetrator' ? 12.0 : (o.buriedDepth || 0);
    const y = ty !== undefined ? ty : (gy + hob - buried);

    if (w.delivery === 'tank_ap' && this.destruction && typeof this.destruction.applyDirectImpact === 'function') {
      return this.destruction.applyDirectImpact({
        weaponId: w.id, x: tx, y, z: tz,
        dirX: o.dirX !== undefined ? o.dirX : -1,
        dirY: o.dirY !== undefined ? o.dirY : 0,
        dirZ: o.dirZ !== undefined ? o.dirZ : 0,
        penMm: w.penMm, penMode: w.penMode || 'ke',
        isShapedCharge: false, isHesh: false
      });
    }

    return this._triggerDetonation(w, tx, y, tz, {
      hobMeters: hob, buriedDepth: buried, isAirburst: hob > 1.0
    });
  };

  Munitions.prototype.detonateAllPlaced = function () {
    const n = this.placedCharges.length;
    for (let i = 0; i < n; i++) {
      const ch = this.placedCharges[i];
      this.pendingDetonations.push({ delay: i * 0.08, weapon: ch.weapon, x: ch.x, y: ch.y, z: ch.z, mesh: ch.mesh });
    }
    this.placedCharges.length = 0;
    return n;
  };

  Munitions.prototype.getFollowTarget = function () {
    if (!this.projectiles.length) return null;
    const p = this.projectiles[this.projectiles.length - 1];
    return { x: p.x, y: p.y, z: p.z, vx: p.vx, vy: p.vy, vz: p.vz };
  };

  Munitions.prototype._distToCam = function (x, y, z) {
    const p = (this.vfx && this.vfx.camera && this.vfx.camera.position)
      || (this.audio && this.audio.lastCamPos);
    return p ? Math.hypot(x - p.x, y - p.y, z - p.z) : Math.hypot(x, y, z);
  };

  Munitions.prototype._spawnTrail = function (p) {
    if (!this.vfx || typeof this.vfx.spawnTracer !== 'function') return;
    if (p.isRocket) {
      this.vfx.spawnTracer(p.x, p.y, p.z, p.x - p.vx * 0.08, p.y - p.vy * 0.08, p.z - p.vz * 0.08, 0xffb84d, 0.16);
    } else if (p.kind.indexOf('tank_') === 0) {
      this.vfx.spawnTracer(p.x, p.y, p.z, p.x - p.vx * 0.07, p.y - p.vy * 0.07, p.z - p.vz * 0.07, p.kind === 'tank_ap' ? 0xfff0b0 : 0xffaa44, 0.12);
    } else {
      this.vfx.spawnTracer(p.x, p.y, p.z, p.x - p.vx * 0.04, p.y - p.vy * 0.04, p.z - p.vz * 0.04, p.kind === 'nuke' ? 0xffe6b0 : 0xd8d5cc, 0.18);
    }
  };

  Munitions.prototype._fireStrafeRound = function (s, meshes) {
    const t = s.fired / Math.max(1, s.total - 1);
    const tx = s.sx + s.dx * s.len * t + (Math.random() - 0.5) * 1.4;
    const tz = s.sz + s.dz * s.len * t + (Math.random() - 0.5) * 1.4;
    const ty = this._groundY(tx, tz);
    const sx = tx - s.dx * 85 - 24, sy = ty + 62, sz = tz - s.dz * 85;
    const isAPI = (s.fired % 2) === 0;

    let hx = tx, hy = ty + 0.15, hz = tz, elemId, vehId, structId;
    const rdx = tx - sx, rdy = ty - sy, rdz = tz - sz;
    const rlen = Math.hypot(rdx, rdy, rdz) || 1;
    const nx = rdx / rlen, ny = rdy / rlen, nz = rdz / rlen;

    if (meshes && meshes.length) {
      this._tmpA.set(sx, sy, sz);
      this._tmpB.set(nx, ny, nz);
      this._raycaster.set(this._tmpA, this._tmpB);
      this._raycaster.near = 0;
      this._raycaster.far = rlen + 4;
      const hits = this._raycaster.intersectObjects(meshes, false);
      if (hits.length) {
        const h = hits[0];
        hx = h.point.x; hy = h.point.y; hz = h.point.z;
        const ud = h.object.userData || {};
        elemId = ud.elementId; vehId = ud.vehicleId; structId = ud.structureId;
      }
    }

    if (this.vfx && typeof this.vfx.spawnTracer === 'function') {
      this.vfx.spawnTracer(sx, sy, sz, hx, hy, hz, isAPI ? 0xffd270 : 0xff6e2e, 0.16);
    }

    if (isAPI && this.destruction && typeof this.destruction.applyDirectImpact === 'function') {
      this.destruction.applyDirectImpact({
        weaponId: s.weapon.id, elementId: elemId, vehicleId: vehId, structureId: structId,
        x: hx, y: hy, z: hz, dirX: nx, dirY: ny, dirZ: nz,
        penMm: 75, penMode: 'ke', isShapedCharge: false, isHesh: false
      });
    } else if (this.vfx && typeof this.vfx.spawnSpallCone === 'function') {
      this.vfx.spawnSpallCone(hx, hy, hz, -nx, Math.abs(ny), -nz, 0.4);
    }

    if (!isAPI) {
      this._triggerDetonation(s.weapon, hx, hy, hz, { tntKg: 0.058, hobMeters: 0 });
    }
    s.fired++;
  };

  Munitions.prototype.update = function (dt) {
    if (!dt || dt <= 0) return;
    const step = Math.min(dt, 0.08);
    const meshes = (this.buildings && typeof this.buildings.getRaycastMeshes === 'function')
      ? this.buildings.getRaycastMeshes() : null;

    for (let i = 0; i < this.placedCharges.length; i++) {
      const ch = this.placedCharges[i];
      ch.blinkPhase += step * 8.0;
      const led = ch.mesh.getObjectByName('blink_led');
      if (led) led.material = Math.sin(ch.blinkPhase) > 0 ? this._mat.ledOn : this._mat.ledOff;
    }

    for (let i = this.pendingDetonations.length - 1; i >= 0; i--) {
      const pd = this.pendingDetonations[i];
      if ((pd.delay -= step) <= 0) {
        if (pd.mesh) this.group.remove(pd.mesh);
        this._triggerDetonation(pd.weapon, pd.x, pd.y, pd.z, { hobMeters: 0 });
        this.pendingDetonations.splice(i, 1);
      }
    }

    for (let i = this.pendingAerosols.length - 1; i >= 0; i--) {
      const pa = this.pendingAerosols[i];
      if ((pa.delay -= step) <= 0) {
        this._triggerDetonation(pa.weapon, pa.x, pa.y, pa.z, { hobMeters: pa.hob, isAirburst: pa.hob > 1.0 });
        this.pendingAerosols.splice(i, 1);
      }
    }

    for (let i = this.pendingSalvos.length - 1; i >= 0; i--) {
      const sv = this.pendingSalvos[i];
      if ((sv.delay -= step) <= 0) {
        this._spawnAerial(sv.weapon, sv.id, sv.tx, sv.ty, sv.tz, sv.hob, 0);
        this.pendingSalvos.splice(i, 1);
      }
    }

    for (let i = this.pendingStrafes.length - 1; i >= 0; i--) {
      const sr = this.pendingStrafes[i];
      sr.timer += step;
      while (sr.timer >= sr.interval && sr.fired < sr.total) {
        sr.timer -= sr.interval;
        this._fireStrafeRound(sr, meshes);
      }
      if (sr.fired >= sr.total) this.pendingStrafes.splice(i, 1);
    }

    for (let i = this.wpProjectiles.length - 1; i >= 0; i--) {
      const wp = this.wpProjectiles[i];
      wp.age += step;
      wp.vy -= G * step;
      wp.x += wp.vx * step; wp.y += wp.vy * step; wp.z += wp.vz * step;
      const gy = this._groundY(wp.x, wp.z);
      if (wp.y <= gy + 0.12 || wp.age > 5.0) {
        if (this.vfx && typeof this.vfx.spawnWPWedge === 'function') this.vfx.spawnWPWedge(wp.x, gy + 0.15, wp.z);
        if (this.destruction && typeof this.destruction.igniteFireAt === 'function') this.destruction.igniteFireAt(wp.x, wp.z, 1.0, 5.5);
        this.wpProjectiles.splice(i, 1);
      }
    }

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.age += step;

      if (p.burrowing) {
        p.burrowTimer += step;
        p.y -= (p.burrowDepth / p.burrowDur) * step;
        p.mesh.position.set(p.x, p.y, p.z);
        if (p.burrowTimer >= p.burrowDur) {
          this.group.remove(p.mesh);
          this._triggerDetonation(p.weapon, p.x, p.groundY - p.burrowDepth, p.z, {
            hobMeters: 0, buriedDepth: p.burrowDepth
          });
          this.projectiles.splice(i, 1);
        }
        continue;
      }

      if (p.fuzeActive) {
        if ((p.fuzeTimer += step) >= p.fuze) {
          this.group.remove(p.mesh);
          this._triggerDetonation(p.weapon, p.x, p.y, p.z, { hobMeters: 0 });
          this.projectiles.splice(i, 1);
        }
        continue;
      }

      const px = p.x, py = p.y, pz = p.z;
      const isTank = p.kind.indexOf('tank_') === 0;
      if (p.kind === 'grenade' || isTank || p.useGravity) p.vy -= G * step;
      p.x += p.vx * step; p.y += p.vy * step; p.z += p.vz * step;
      p.mesh.position.set(p.x, p.y, p.z);
      this._orientMesh(p.mesh, p.vx, p.vy, p.vz, p.isChute);

      if ((p.trailTimer += step) >= 0.03) {
        p.trailTimer = 0;
        this._spawnTrail(p);
      }

      if (p.kind === 'grenade') {
        const gy = this._groundY(p.x, p.z);
        if (p.y <= gy + 0.14) {
          p.y = gy + 0.14;
          p.mesh.position.set(p.x, p.y, p.z);
          if (!p.bounced) {
            p.bounced = true;
            p.vy = Math.abs(p.vy) * 0.35; p.vx *= 0.45; p.vz *= 0.45;
            p.fuzeActive = true; p.fuzeTimer = 0;
          } else {
            p.fuzeActive = true; p.fuzeTimer = p.fuze;
          }
        }
        continue;
      }

      if (isTank) {
        const sx = p.x - px, sy = p.y - py, sz = p.z - pz;
        const slen = Math.hypot(sx, sy, sz);
        let done = false;

        if (meshes && meshes.length && slen > 0.001) {
          const dx = sx / slen, dy = sy / slen, dz = sz / slen;
          this._tmpA.set(px, py, pz);
          this._tmpB.set(dx, dy, dz);
          this._raycaster.set(this._tmpA, this._tmpB);
          this._raycaster.near = 0;
          this._raycaster.far = slen;
          const hits = this._raycaster.intersectObjects(meshes, false);
          if (hits.length) {
            const h = hits[0];
            const ud = h.object.userData || {};
            const elemId = ud.elementId;
            const elem = (elemId !== undefined && this.buildings && this.buildings.elements) ? this.buildings.elements[elemId] : null;
            const key = elemId !== undefined ? String(elemId) : h.object.uuid;

            if (p.kind === 'tank_ap') {
              if (!p.hitIds[key]) {
                p.hitIds[key] = true;
                if (this.destruction && typeof this.destruction.applyDirectImpact === 'function') {
                  this.destruction.applyDirectImpact({
                    weaponId: p.weapon.id, elementId: elemId, vehicleId: ud.vehicleId, structureId: ud.structureId, mesh: h.object,
                    x: h.point.x, y: h.point.y, z: h.point.z, dirX: dx, dirY: dy, dirZ: dz,
                    penMm: p.remPenMm, penMode: 'ke', isShapedCharge: false, isHesh: false
                  });
                }
                const los = (elem && elem.losThicknessMm) ? elem.losThicknessMm : 0;
                if (los > 0 && p.remPenMm > los) p.remPenMm -= los;
                else if (los > 0 || ud.vehicleId !== undefined) done = true;
              }
            } else {
              if (this.destruction && typeof this.destruction.applyDirectImpact === 'function') {
                this.destruction.applyDirectImpact({
                  weaponId: p.weapon.id, elementId: elemId, vehicleId: ud.vehicleId, structureId: ud.structureId, mesh: h.object,
                  x: h.point.x, y: h.point.y, z: h.point.z, dirX: dx, dirY: dy, dirZ: dz,
                  penMm: p.weapon.penMm, penMode: p.weapon.penMode || 'ce',
                  isShapedCharge: p.kind === 'tank_heat', isHesh: p.kind === 'tank_hesh'
                });
              }
              this._triggerDetonation(p.weapon, h.point.x, h.point.y, h.point.z, {
                hobMeters: 0, isShapedCharge: p.kind === 'tank_heat', isHesh: p.kind === 'tank_hesh',
                directHitVehicleId: ud.vehicleId || null
              });
              done = true;
            }
          }
        }

        if (done) {
          this.group.remove(p.mesh);
          this.projectiles.splice(i, 1);
          continue;
        }

        const gy = this._groundY(p.x, p.z);
        if (p.y <= gy || p.age > p.maxAge || Math.abs(p.x) > 520 || Math.abs(p.z) > 520) {
          this.group.remove(p.mesh);
          if (p.kind === 'tank_ap') {
            if (this.vfx && typeof this.vfx.spawnSpallCone === 'function') {
              this.vfx.spawnSpallCone(p.x, Math.max(p.y, gy + 0.15), p.z, 0, 1, 0, 0.5);
            }
          } else {
            this._triggerDetonation(p.weapon, p.x, Math.max(p.y, gy), p.z, { hobMeters: 0 });
          }
          this.projectiles.splice(i, 1);
        }
        continue;
      }

      const gy = this._groundY(p.x, p.z);
      const triggerY = gy + p.hob;
      if (p.y <= triggerY || p.age > p.maxAge) {
        p.y = triggerY;
        p.groundY = gy;
        p.mesh.position.set(p.x, p.y, p.z);

        if (p.weapon.id === 'foab') {
          this.group.remove(p.mesh);
          if (this.vfx && typeof this.vfx.spawnAerosolCloud === 'function') this.vfx.spawnAerosolCloud(p.x, p.y, p.z, 34);
          if (this.audio && typeof this.audio.playCookoffPop === 'function') this.audio.playCookoffPop(this._distToCam(p.x, p.y, p.z));
          this.pendingAerosols.push({ delay: 0.42, weapon: p.weapon, x: p.x, y: p.y, z: p.z, hob: p.hob });
          this.projectiles.splice(i, 1);
          continue;
        }

        if (p.kind === 'penetrator') {
          p.burrowing = true; p.burrowTimer = 0;
          if (this.vfx && typeof this.vfx.spawnSpallCone === 'function') this.vfx.spawnSpallCone(p.x, gy + 0.3, p.z, 0, 1, 0, 1.5);
          if (this.destruction && typeof this.destruction.applyDirectImpact === 'function') {
            this.destruction.applyDirectImpact({
              weaponId: p.weapon.id, x: p.x, y: gy + 0.2, z: p.z,
              dirX: 0, dirY: -1, dirZ: 0, penMm: p.weapon.penMm, penMode: 'bunker',
              isShapedCharge: false, isHesh: false
            });
          }
          continue;
        }

        if (p.kind === 'glide' && this.destruction && typeof this.destruction.applyDirectImpact === 'function') {
          this.destruction.applyDirectImpact({
            weaponId: p.weapon.id, x: p.x, y: Math.max(p.y, gy + 0.2), z: p.z,
            dirX: 0.9, dirY: -0.4, dirZ: 0.2, penMm: p.weapon.penMm, penMode: 'bunker',
            isShapedCharge: false, isHesh: false
          });
        }

        if (p.fuze > 0.05 && p.hob <= 0.5 && !p.weapon.isNuclear) {
          p.fuzeActive = true; p.fuzeTimer = 0;
          continue;
        }

        this.group.remove(p.mesh);
        this._triggerDetonation(p.weapon, p.x, p.y, p.z, { hobMeters: p.hob, isAirburst: p.hob > 1.0 });
        this.projectiles.splice(i, 1);
      }
    }
  };

  Munitions.prototype.reset = function () {
    for (let i = 0; i < this.projectiles.length; i++) this.group.remove(this.projectiles[i].mesh);
    for (let i = 0; i < this.placedCharges.length; i++) this.group.remove(this.placedCharges[i].mesh);
    for (let i = 0; i < this.pendingDetonations.length; i++) {
      if (this.pendingDetonations[i].mesh) this.group.remove(this.pendingDetonations[i].mesh);
    }
    this.projectiles.length = 0;
    this.placedCharges.length = 0;
    this.pendingSalvos.length = 0;
    this.pendingStrafes.length = 0;
    this.pendingDetonations.length = 0;
    this.pendingAerosols.length = 0;
    this.wpProjectiles.length = 0;
  };

  Munitions.prototype.dispose = function () {
    this.reset();
    if (this.group && this.scene) this.scene.remove(this.group);
    if (this._geo) {
      const ks = Object.keys(this._geo);
      for (let i = 0; i < ks.length; i++) if (this._geo[ks[i]]) this._geo[ks[i]].dispose();
      this._geo = null;
    }
    if (this._mat) {
      const ks = Object.keys(this._mat);
      for (let i = 0; i < ks.length; i++) if (this._mat[ks[i]]) this._mat[ks[i]].dispose();
      this._mat = null;
    }
    this.group = null;
  };

  BZ.Munitions = Munitions;
})();
