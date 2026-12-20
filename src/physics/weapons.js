/* Blast Zone v4 — All 22 Verified Weapons (ported intact from v3) */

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
    maxHob: x.maxHob !== undefined ? x.maxHob : isNuk ? 350 : 80,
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

export const WEAPONS = [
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

export const WEAPON_MAP = Object.create(null);
for (let i = 0; i < WEAPONS.length; i++) {
  WEAPON_MAP[WEAPONS[i].id] = WEAPONS[i];
}

export const WEAPON_ALIASES = {
  m934_mortar: 'm821_mortar_81',
  m107_155mm: 'm795_155mm'
};

export const WEAPON_CATEGORIES = [
  { id: 'small', label: 'Small' },
  { id: 'arty', label: 'Arty' },
  { id: 'bombs', label: 'Bombs' },
  { id: 'missiles', label: 'Missiles' },
  { id: 'armor', label: 'Armor' },
  { id: 'nukes', label: 'Nukes' }
];

export function getWeaponById(id) {
  if (!id) return null;
  return WEAPON_MAP[id] || WEAPON_MAP[WEAPON_ALIASES[id]] || null;
}

export function formatWeaponYield(w) {
  if (!w) return 'KE';
  const pre = w.isApprox ? '~' : '';
  const kt = Number(w.yieldKt);
  if (w.isNuclear || (Number.isFinite(kt) && kt > 0)) {
    return pre + (kt >= 1 ? (kt % 1 ? kt.toFixed(2) : kt.toFixed(0)) + ' kt' : Math.round(kt * 1000) + ' t');
  }
  const kg = Number(w.tntKg);
  if (!Number.isFinite(kg) || kg <= 0) return 'KE';
  if (kg >= 1000) return pre + (kg / 1000).toFixed(kg >= 10000 ? 1 : 2) + ' t';
  if (kg >= 100) return pre + Math.round(kg) + ' kg';
  return pre + kg.toFixed(kg >= 10 ? 1 : 2) + ' kg';
}
