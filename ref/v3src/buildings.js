/* Blast Zone v3 - Urban, Armor Bay, Bunker Compound, Forest Props & 24 Civ Vehicles (BZ.Buildings) */
(function () {
  'use strict';
  const BZ = (window.BZ = window.BZ || {});
  const THREE = window.__BZ_THREE__;

  const C_INTACT = new THREE.Color(0x2ecc71);
  const C_DMG = new THREE.Color(0xf39c12);
  const C_CRIT = new THREE.Color(0xe74c3c);
  const C_CHAR = new THREE.Color(0x1f1c19);
  const C_XRAY = new THREE.Color(0x26c6da);

  function createArchSegmentGeometry(lengthX, rIn, rOut, t0, t1, steps) {
    const segs = Math.max(2, steps || 4), hx = lengthX * 0.5;
    const pos = [], norm = [], uv = [], idx = [];
    const quad = (p0, p1, p2, p3, n0, n1, n2, n3, u0, v0, u1, v1) => {
      const b = pos.length / 3;
      pos.push(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], p3[0], p3[1], p3[2]);
      norm.push(n0[0], n0[1], n0[2], n1[0], n1[1], n1[2], n2[0], n2[1], n2[2], n3[0], n3[1], n3[2]);
      uv.push(u0, v0, u1, v0, u1, v1, u0, v1);
      idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    };
    for (let i = 0; i < segs; i++) {
      const a0 = t0 + (t1 - t0) * (i / segs), a1 = t0 + (t1 - t0) * ((i + 1) / segs);
      const s0 = Math.sin(a0), c0 = Math.cos(a0), s1 = Math.sin(a1), c1 = Math.cos(a1);
      const u0 = i / segs, u1 = (i + 1) / segs;
      const oL0 = [-hx, rOut * s0, rOut * c0], oR0 = [hx, rOut * s0, rOut * c0], oR1 = [hx, rOut * s1, rOut * c1], oL1 = [-hx, rOut * s1, rOut * c1];
      const iL0 = [-hx, rIn * s0, rIn * c0], iR0 = [hx, rIn * s0, rIn * c0], iR1 = [hx, rIn * s1, rIn * c1], iL1 = [-hx, rIn * s1, rIn * c1];
      quad(oL0, oR0, oR1, oL1, [0, s0, c0], [0, s0, c0], [0, s1, c1], [0, s1, c1], u0, 0, u1, 1);
      quad(iL0, iL1, iR1, iR0, [0, -s0, -c0], [0, -s1, -c1], [0, -s1, -c1], [0, -s0, -c0], u0, 0, u1, 1);
      quad(oR0, iR0, iR1, oR1, [1, 0, 0], [1, 0, 0], [1, 0, 0], [1, 0, 0], u0, 0, u1, 1);
      quad(oL0, oL1, iL1, iL0, [-1, 0, 0], [-1, 0, 0], [-1, 0, 0], [-1, 0, 0], u0, 0, u1, 1);
    }
    const s0 = Math.sin(t0), c0 = Math.cos(t0), s1 = Math.sin(t1), c1 = Math.cos(t1);
    quad([-hx, rIn * s0, rIn * c0], [hx, rIn * s0, rIn * c0], [hx, rOut * s0, rOut * c0], [-hx, rOut * s0, rOut * c0], [0, -c0, s0], [0, -c0, s0], [0, -c0, s0], [0, -c0, s0], 0, 0, 1, 1);
    quad([-hx, rOut * s1, rOut * c1], [hx, rOut * s1, rOut * c1], [hx, rIn * s1, rIn * c1], [-hx, rIn * s1, rIn * c1], [0, c1, -s1], [0, c1, -s1], [0, c1, -s1], [0, c1, -s1], 0, 0, 1, 1);
    const g = new THREE.BufferGeometry();
    g._setAttr('position', new THREE.Float32BufferAttribute(pos, 3));
    g._setAttr('normal', new THREE.Float32BufferAttribute(norm, 3));
    g._setAttr('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeBoundingBox();
    g.computeBoundingSphere();
    return g;
  }

  // 24 civilian vehicles: [kind, x, z, yaw, hex] — strictly clear of buildings
  const CIV_DEFS = [
    ['sedan', -94, -36, 1.57, 0x355c7d], ['suv', -94, -78, 1.57, 0x5c6b4f],
    ['sedan', -118, -32, -1.57, 0xc0523c], ['truck', -118, -74, -1.57, 0xd4d0c5],
    ['sedan', -94, -138, 1.57, 0x2c4b66], ['suv', -118, -124, -1.57, 0x8b4536],
    ['sedan', -94, -192, 1.57, 0xd49a2a], ['truck', -118, -206, -1.57, 0x456078],
    ['sedan', -210, -40, 1.57, 0x7c8690], ['suv', -234, -46, -1.57, 0x3b6e4c],
    ['sedan', -210, -130, 1.57, 0xa83e31], ['truck', -234, -134, -1.57, 0xe2dfd6],
    ['sedan', -210, -252, 1.57, 0x4e5d6c], ['truck', -234, -264, -1.57, 0xc47e2c],
    ['sedan', -42, -94, 0, 0x3c6e8c], ['suv', -74, -94, 3.14, 0x4f4640],
    ['sedan', -138, -94, 0, 0xb8b4a8], ['truck', -190, -118, 3.14, 0x2e4a38],
    // Parking garage apron (south of urban_parking_garage Z[-68,-44])
    ['sedan', -172, -74, 0, 0x62707c], ['suv', -156, -74, 0, 0x993d2e],
    ['truck', -142, -74, 3.14, 0xd8c8a2],
    // Gas station forecourt (near [-164,-188])
    ['sedan', -164, -175, 0, 0x346488], ['truck', -181, -188, 1.57, 0xbf4d30],
    ['suv', -150, -202, 0, 0x6b7c54],
    ['sedan', -94, -15, 1.57, 0x7a4236], ['suv', -118, -54, -1.57, 0x3b5868],
    ['sedan', -94, -248, 1.57, 0xb8a87a], ['suv', -118, -276, -1.57, 0x4b5c4a],
    ['sedan', -210, -84, 1.57, 0x62707c], ['sedan', -234, -84, -1.57, 0x9c4632],
    ['suv', -34, -118, 0, 0x526470], ['sedan', -76, -118, 3.14, 0xd0ccc2],
    ['sedan', -144, -118, 0, 0x426658], ['suv', -276, -94, 0, 0x7b6a58],
    ['sedan', -254, -210, 3.14, 0x48586c], ['truck', -164, -166, 0, 0xc8a64c],
  ];

  const URBAN_ROADS = [
    [-7, 7, -410, 410], [-410, 410, -7, 7],
    [-112, -100, -340, -7], [-228, -216, -340, -7],
    [-340, -7, -112, -100], [-340, -7, -228, -216],
  ];
  const URBAN_FILLERS = [
    ['uf_se_off1', 'SE Corner Office (4F)', -27, -30, 20, 22, 4, 'office', 0xb8b4aa],
    ['uf_se_off2', 'Avenue Brick Office (3F)', -27, -58, 20, 22, 3, 'office', 0xb88672],
    ['uf_se_shop1', 'Plaza Row Shops (2F)', -56, -27, 24, 16, 2, 'rowhouse', 0xc89a84],
    ['uf_se_apt1', 'Southside Flats (4F)', -79, -31, 16, 24, 4, 'apt', 0xc2927d],
    ['uf_se_row1', 'Midblock Rowhouses (3F)', -79, -58, 16, 20, 3, 'rowhouse', 0xb68a78],
    ['uf_se_strip1', 'East Retail Strip (1F)', -34, -84, 28, 10, 1, 'strip', 0xc6c0b4],
    ['uf_se_strip2', 'Corner Market (2F)', -72, -84, 26, 10, 2, 'strip', 0xc49c88],
    ['uf_sc_off1', 'Civic Office (3F)', -134, -30, 18, 22, 3, 'office', 0xb4b6b8],
    ['uf_sc_row1', 'South Arcade Shops (2F)', -164, -27, 28, 14, 2, 'rowhouse', 0xc79d86],
    ['uf_sc_apt1', 'West Corner Apts (4F)', -194, -32, 18, 24, 4, 'apt', 0xba8b76],
    ['uf_sc_off2', 'Garage West Office (3F)', -194, -60, 18, 20, 3, 'office', 0xaeb2b5],
    ['uf_sc_strip1', 'Garage East Shops (2F)', -134, -58, 16, 18, 2, 'strip', 0xc9b49e],
    ['uf_sc_strip2', 'North Lot Retail (1F)', -144, -84, 32, 10, 1, 'strip', 0xbeb9ae],
    ['uf_sc_row2', 'Brick Corner Shops (2F)', -185, -84, 30, 10, 2, 'rowhouse', 0xc0907c],
    ['uf_sw_wh1', 'South Depot Warehouse', -252, -34, 18, 26, 1, 'warehouse', 0xa87e6e],
    ['uf_sw_church', 'St. Jude Brick Church', -278, -30, 20, 18, 1, 'church', 0xc29884],
    ['uf_sw_off1', 'Grid Dispatch Office (3F)', -252, -60, 16, 16, 3, 'office', 0xb6b2a8],
    ['uf_sw_wh2', 'West Freight Shed', -322, -36, 30, 22, 1, 'warehouse', 0x9c9a92],
    ['uf_sw_apt1', 'Westside Brick Apts (3F)', -322, -66, 28, 16, 3, 'apt', 0xbc8c78],
    ['uf_sw_strip1', 'Substation Strip (1F)', -268, -84, 38, 10, 1, 'strip', 0xc2bdb2],
    ['uf_me_off1', 'Midtown Tower (5F)', -27, -136, 18, 20, 5, 'office', 0xaab0b6],
    ['uf_me_apt1', 'East Avenue Apts (4F)', -27, -164, 18, 24, 4, 'apt', 0xc49580],
    ['uf_me_off2', 'North Midtown Office (3F)', -27, -194, 18, 22, 3, 'office', 0xbfb8ac],
    ['uf_me_row1', 'South Courtyard Rows (3F)', -56, -135, 28, 16, 3, 'rowhouse', 0xb88472],
    ['uf_me_row2', 'North Courtyard Rows (3F)', -56, -195, 28, 18, 3, 'rowhouse', 0xc89a86],
    ['uf_me_strip1', 'Main St Retail (2F)', -81, -138, 14, 24, 2, 'strip', 0xc4bca8],
    ['uf_me_apt2', 'Corner RC Apts (4F)', -81, -190, 14, 28, 4, 'apt', 0xb4b0a8],
    ['uf_mc_off1', 'Central Plaza Tower (6F)', -132, -138, 16, 22, 6, 'office', 0xa6aeb5],
    ['uf_mc_apt1', 'Central Brick Apts (4F)', -132, -168, 16, 24, 4, 'apt', 0xc28f7a],
    ['uf_mc_row1', 'NE Corner Shops (3F)', -132, -197, 16, 20, 3, 'rowhouse', 0xb58875],
    ['uf_mc_strip1', 'Midtown Strip (1F)', -164, -130, 32, 10, 1, 'strip', 0xc5bfb3],
    ['uf_mc_row2', 'Bridge South Shops (2F)', -195, -139, 14, 24, 2, 'rowhouse', 0xc49784],
    ['uf_mc_apt2', 'Bridge North Apts (3F)', -194, -192, 16, 26, 3, 'apt', 0xb2aca2],
    ['uf_mw_school', 'District Brick School (2F)', -272, -136, 34, 18, 2, 'school', 0xc48f78],
    ['uf_mw_apt1', 'North Warehouse Apts (3F)', -272, -194, 30, 20, 3, 'apt', 0xb88f7e],
    ['uf_mw_wh1', 'West Logistics Hall', -324, -164, 32, 28, 1, 'warehouse', 0x9e9a92],
    ['uf_mw_row1', 'West Rowhouses S (2F)', -324, -135, 30, 16, 2, 'rowhouse', 0xc29380],
    ['uf_mw_row2', 'West Rowhouses N (2F)', -324, -195, 30, 16, 2, 'rowhouse', 0xb88a78],
    ['uf_ne_row1', 'North Blvd Rows (3F)', -58, -246, 38, 14, 3, 'rowhouse', 0xc49682],
    ['uf_ne_apt1', 'East Park Apts (4F)', -25, -266, 16, 30, 4, 'apt', 0xb5b2aa],
    ['uf_ne_row2', 'Rear Townhouse Row (2F)', -58, -290, 36, 14, 2, 'rowhouse', 0xb98a77],
    ['uf_nc_strip1', 'Northside Strip (2F)', -142, -246, 30, 14, 2, 'strip', 0xc2bcb0],
    ['uf_nc_row1', 'Northside Rows (2F)', -184, -246, 30, 14, 2, 'rowhouse', 0xc69884],
    ['uf_nc_apt1', 'Midblock Walkup (3F)', -132, -278, 14, 26, 3, 'apt', 0xbb8e7b],
    ['uf_nc_row2', 'North Edge Rows (2F)', -172, -290, 36, 14, 2, 'rowhouse', 0xb68a7a],
    ['uf_nw_row1', 'NW Corner Rows (2F)', -266, -246, 34, 14, 2, 'rowhouse', 0xc29682],
    ['uf_nw_row2', 'NW Rear Rows (2F)', -268, -290, 32, 14, 2, 'rowhouse', 0xb88c79],
    ['uf_nw_wh1', 'NW Timber Mill Shed', -324, -254, 28, 24, 1, 'warehouse', 0x9e988e],
  ];

  class Buildings {
    constructor(scene, textures, world) {
      this.scene = scene;
      this.textures = textures || (BZ.Textures ? BZ.Textures.createAll() : {});
      this.world = world;

      this.elements = [];
      this.structures = {};
      this.targetVehicles = [];
      this.civVehicles = [];
      this.heatmapEnabled = false;
      this.blackout = false;
      this.elapsed = 0;

      this.turret = null;
      this.radarDish = null;
      this.arcMeshes = [];
      this.litWindowElements = [];
      this._vehicleRayMeshes = [];
      this._ownedGeoms = [];
      this._ownedMats = [];
      this._cylCache = {};
      this._unitBox = new THREE.BoxGeometry(1, 1, 1);
      this._ownedGeoms.push(this._unitBox);
      this._tmpObj = new THREE.Object3D();
      this._tmpCol = new THREE.Color();

      this.group = new THREE.Group();
      this.group.name = 'proving_ground_structures';
      this.scene.add(this.group);

      this._buildAllZones();
      this._buildCivVehicles();
      this._computeAllNeighbors();
    }

    _cyl(rT, rB, h, s) {
      const k = rT.toFixed(2) + '_' + rB.toFixed(2) + '_' + h.toFixed(2) + '_' + s;
      if (!this._cylCache[k]) {
        const g = new THREE.CylinderGeometry(rT, rB, h, s);
        this._cylCache[k] = g;
        this._ownedGeoms.push(g);
      }
      return this._cylCache[k];
    }

    _mat(name, opts) {
      if (BZ.Textures) return BZ.Textures.getMaterial(name, opts || {});
      const m = new THREE.MeshStandardMaterial({
        color: opts && opts.color !== undefined ? opts.color : 0xb0aca2,
        roughness: opts && opts.roughness !== undefined ? opts.roughness : 0.85,
        metalness: opts && opts.metalness !== undefined ? opts.metalness : 0.05,
        transparent: !!(opts && opts.transparent),
        opacity: opts && opts.opacity !== undefined ? opts.opacity : 1.0,
      });
      this._ownedMats.push(m);
      return m;
    }

    _reg(id, label, zone, kind, bounds, extra) {
      const s = Object.assign({
        id, label, zone, kind,
        center: { x: (bounds.minX + bounds.maxX) * 0.5, y: (bounds.minY + bounds.maxY) * 0.5, z: (bounds.minZ + bounds.maxZ) * 0.5 },
        bounds: Object.assign({}, bounds),
        elements: [], initialCount: 0, aliveCount: 0,
        collapsed: false, collapseBonus: false,
        undergroundDepthM: 0, bursterSlabM: 0, overburdenM: 0,
        vehicleClass: null, facingYawRad: 0, pancakeCollapse: false,
      }, extra || {});
      this.structures[id] = s;
      return s;
    }

    _el(s, spec) {
      const sx = spec.sx || 1, sy = spec.sy || 1, sz = spec.sz || 1;
      const matKey = spec.mat || 'concrete', texKey = spec.texKey || matKey, role = spec.role || 'wall';
      const mo = {};
      ['color', 'roughness', 'metalness', 'transparent', 'opacity', 'emissive', 'emissiveIntensity', 'repeatX', 'repeatY', 'side'].forEach((k) => {
        if (spec[k] !== undefined) mo[k] = spec[k];
      });
      const mat = this._mat(texKey, mo);
      let mesh;
      if (spec.geometry) {
        mesh = new THREE.Mesh(spec.geometry, mat);
        this._ownedGeoms.push(spec.geometry);
      } else if (spec.shape === 'cylinder') {
        mesh = new THREE.Mesh(this._cyl(spec.rTop !== undefined ? spec.rTop : sx * 0.5, spec.rBot !== undefined ? spec.rBot : sx * 0.5, sy, spec.cylSegs || 12), mat);
      } else if (spec.shape === 'cone') {
        const cg = new THREE.ConeGeometry(sx * 0.5, sy, spec.cylSegs || 4);
        this._ownedGeoms.push(cg);
        mesh = new THREE.Mesh(cg, mat);
      } else {
        mesh = new THREE.Mesh(this._unitBox, mat);
        mesh.scale.set(sx, sy, sz);
      }
      mesh.position.set(spec.x, spec.y, spec.z);
      if (spec.rx) mesh.rotation.x = spec.rx;
      if (spec.ry) mesh.rotation.y = spec.ry;
      if (spec.rz) mesh.rotation.z = spec.rz;
      mesh.castShadow = role !== 'glass' && !spec.underground;
      mesh.receiveShadow = true;

      const id = this.elements.length;
      mesh.userData = { elementId: id, structureId: s.id };
      if (spec.vehicleId) mesh.userData.vehicleId = spec.vehicleId;

      const elem = {
        id, structureId: s.id, zone: s.zone, mat: matKey, role, mesh,
        pos: { x: spec.x, y: spec.y, z: spec.z },
        size: { x: sx, y: sy, z: sz },
        grid: { gx: spec.gx || 0, gy: spec.gy || 0, gz: spec.gz || 0 },
        hp: 1.0, alive: true, anchored: !!spec.anchored,
        baseColor: mat.color.clone(),
        losThicknessMm: spec.losThicknessMm || 0,
        slopeDeg: spec.slopeDeg || 0,
        cookoffGroup: spec.cookoffGroup || null,
        cookoffOrder: spec.cookoffOrder || 0,
        neighbors: [],
        underground: !!spec.underground,
        bursterSlabM: spec.bursterSlabM || 0,
        overburdenM: spec.overburdenM || 0,
        flammable: !!(spec.flammable || matKey === 'timber' || matKey === 'fuel'),
        burning: false, burnTimer: 0,
        _hiddenProxy: !!spec.hiddenProxy,
        _initPos: { x: spec.x, y: spec.y, z: spec.z },
        _initRot: { x: mesh.rotation.x, y: mesh.rotation.y, z: mesh.rotation.z },
        _initScale: { x: mesh.scale.x, y: mesh.scale.y, z: mesh.scale.z },
        _baseEmissive: mat.emissive ? mat.emissive.clone() : new THREE.Color(0x000000),
        _baseEmissiveIntensity: mat.emissiveIntensity || 0,
        _baseOpacity: mat.opacity !== undefined ? mat.opacity : 1.0,
        _baseTransparent: !!mat.transparent,
      };
      if (spec.hiddenProxy) mesh.visible = false;
      this.group.add(mesh);
      this.elements.push(elem);
      s.elements.push(id);
      s.initialCount += 1;
      s.aliveCount += 1;
      if (spec.isLitWindow) this.litWindowElements.push(elem);
      return elem;
    }

    _buildAllZones() {
      // Zone 1: Urban District (NW)
      this._buildOfficeTower();
      this._buildParkingGarage();
      this._buildApartmentBlock();
      this._buildCommercialStrip();
      this._buildGasStation();
      this._buildSubstation();
      this._buildTrussBridge();
      this._buildWarehouse();
      this._buildTownhouses();
      this._buildCMUHouse('urban_cmu_1', 'CMU House 1', -152, -268, 16, 14);
      this._buildCMUHouse('urban_cmu_2', 'CMU House 2', -184, -268, 16, 14);
      this._buildTimberHouse('urban_timber_1', 'Timber House 1', -264, -268, 16, 14);
      this._buildTimberHouse('urban_timber_2', 'Timber House 2', -296, -268, 16, 14);
      this._buildBusStop('urban_bus_stop_1', -95.5, -56, 0);
      this._buildBusStop('urban_bus_stop_2', -95.5, -164, 0);
      this._buildBusStop('urban_bus_stop_3', -164, -95.5, Math.PI * 0.5);
      this._buildBusStop('urban_bus_stop_4', -56, -95.5, Math.PI * 0.5);
      this._buildUrbanFillers();

      // Zone 2: Armor & Vehicle Bay (SW)
      this._buildPlayableTurret();
      this._buildArmorPlate('armor_plate_100', '100 mm RHA (200 mm LOS)', -90, 148, 5.6, 3.0, 0.25, 200, 60);
      this._buildArmorPlate('armor_plate_250', '250 mm RHA (500 mm LOS)', -108, 160, 5.6, 3.4, 0.40, 500, 60);
      this._buildArmorPlate('armor_plate_400', '400 mm Composite (800 mm LOS)', -168, 164, 5.6, 3.8, 0.52, 800, 60);
      this._buildTargetVehicle('armor_mbt_m1a2', 'Target M1A2 MBT', -154, 132, 0, 'mbt_m1a2', 0xbda87c, 2.8);
      this._buildTargetVehicle('armor_mbt_t72_1', 'Target T-72 MBT #1', -140, 160, 0, 'mbt_t72', 0x525a46, 2.6);
      this._buildTargetVehicle('armor_mbt_t72_2', 'Target T-72 MBT #2', -210, 192, 0.6109, 'mbt_t72', 0x4b5340, 2.6);
      this._buildTargetVehicle('armor_ifv_bmp_1', 'Target BMP IFV #1', -124, 194, 0, 'ifv_bmp', 0x5e664d, 2.3);
      this._buildTargetVehicle('armor_ifv_bmp_2', 'Target BMP IFV #2', -186, 124, 0, 'ifv_bmp', 0x5c6248, 2.3);
      this._buildTargetVehicle('armor_truck_1', 'Supply Truck #1', -128, 234, 0, 'truck_mil', 0x62684b, 3.0);
      this._buildTargetVehicle('armor_truck_2', 'Supply Truck #2', -152, 234, 0, 'truck_mil', 0x62684b, 3.0);
      this._buildTargetVehicle('armor_truck_3', 'Supply Truck #3', -176, 234, 0, 'truck_mil', 0x62684b, 3.0);
      this._buildPillbox();
      this._buildDragonsTeeth();
      this._buildAmmoRevetment('armor_ammo_revetment', 'Armor Ammo Revetment', 'armor', -244, 254, 36, 28, 8);

      // Zone 3: Bunker Compound (SE)
      this._buildHescoWall('bunker_hesco_n', 56, 310, 54, 58, 'x');
      this._buildHescoWall('bunker_hesco_s', 56, 310, 308, 312, 'x');
      this._buildHescoWall('bunker_hesco_e', 308, 312, 59, 307, 'z');
      this._buildHescoWall('bunker_hesco_w1', 54, 58, 59, 136, 'z');
      this._buildHescoWall('bunker_hesco_w2', 54, 58, 156, 307, 'z');
      this._buildCommandTunnel();
      this._buildHAS();
      this._buildSamPad();
      this._buildRadar();
      this._buildGuardTower('bunker_guard_tower_1', 'West Gate Guard Tower', 66, 126);
      this._buildGuardTower('bunker_guard_tower_2', 'NE Corner Guard Tower', 294, 72);
      this._buildAmmoRevetment('bunker_ammo_1', 'Ammo Depot NW', 'bunker', 112, 104, 20, 20, 6);
      this._buildAmmoRevetment('bunker_ammo_2', 'Ammo Depot SE', 'bunker', 258, 248, 20, 20, 6);
      this._buildFuelFarm();

      // Zone 4: Small Forest (NE)
      this._buildWatchtower();
      this._buildForestCabin();
    }

    // ==================== ZONE 1: URBAN ====================

    _buildOfficeTower() {
      const s = this._reg('urban_office_tower', 'Office Tower (5F)', 'urban', 'building', { minX: -67, maxX: -45, minY: 0, maxY: 22, minZ: -67, maxZ: -45 });
      const cx = -56, cz = -56, fh = 4.4, offs = [-10.2, -3.4, 3.4, 10.2];
      for (let f = 0; f < 5; f++) {
        const yM = f * fh + fh * 0.5, anc = f === 0;
        for (let ix = 0; ix < 4; ix++) for (let iz = 0; iz < 4; iz++) {
          this._el(s, { x: cx + offs[ix], y: yM, z: cz + offs[iz], sx: 0.9, sy: fh, sz: 0.9, mat: 'concrete', role: 'column', anchored: anc, gx: ix, gy: f, gz: iz, color: 0xbcb7ad });
        }
        this._el(s, { x: cx, y: yM, z: cz, sx: 5.4, sy: fh, sz: 5.4, mat: 'concrete', role: 'wall', anchored: anc, gx: 1, gy: f, gz: 1, color: 0xa49f95 });
        for (let sx = 0; sx < 2; sx++) for (let sz = 0; sz < 2; sz++) {
          this._el(s, { x: cx + (sx ? 5.4 : -5.4), y: (f + 1) * fh - 0.22, z: cz + (sz ? 5.4 : -5.4), sx: 10.8, sy: 0.44, sz: 10.8, mat: 'concrete', role: f === 4 ? 'roof' : 'slab', gx: sx, gy: f + 1, gz: sz, color: f === 4 ? 0x8e8a82 : 0xb0aba1 });
        }
        [-6.8, 0, 6.8].forEach((b, bi) => {
          const lit = ((f * 7 + bi * 3) % 4) === 0;
          const ex = lit ? { emissive: 0xffd280, emissiveIntensity: 0.45, isLitWindow: true } : {};
          this._el(s, Object.assign({ x: cx + b, y: yM, z: cz + 10.6, sx: 6.0, sy: fh - 0.55, sz: 0.16, mat: 'glass', role: 'glass', anchored: anc, gx: bi, gy: f, gz: 3 }, ex));
          this._el(s, Object.assign({ x: cx + b, y: yM, z: cz - 10.6, sx: 6.0, sy: fh - 0.55, sz: 0.16, mat: 'glass', role: 'glass', anchored: anc, gx: bi, gy: f, gz: 0 }, ex));
          this._el(s, Object.assign({ x: cx + 10.6, y: yM, z: cz + b, sx: 0.16, sy: fh - 0.55, sz: 6.0, mat: 'glass', role: 'glass', anchored: anc, gx: 3, gy: f, gz: bi }, ex));
          this._el(s, Object.assign({ x: cx - 10.6, y: yM, z: cz + b, sx: 0.16, sy: fh - 0.55, sz: 6.0, mat: 'glass', role: 'glass', anchored: anc, gx: 0, gy: f, gz: bi }, ex));
        });
      }
    }

    _buildParkingGarage() {
      // X[-181,-147] Z[-68,-44] H=13.6 (4 open decks x 3.4 m, pancakeCollapse: true)
      const s = this._reg('urban_parking_garage', 'Parking Garage (4L)', 'urban', 'building', { minX: -181, maxX: -147, minY: 0, maxY: 13.6, minZ: -68, maxZ: -44 }, { pancakeCollapse: true });
      const cx = -164, cz = -56, fh = 3.4;
      const cxs = [-15.8, -5.2, 5.2, 15.8], czs = [-10.8, 0, 10.8];
      for (let f = 0; f < 4; f++) {
        const yM = f * fh + fh * 0.5, anc = f === 0;
        for (let ix = 0; ix < 4; ix++) for (let iz = 0; iz < 3; iz++) {
          this._el(s, { x: cx + cxs[ix], y: yM, z: cz + czs[iz], sx: 0.85, sy: fh, sz: 0.85, mat: 'concrete', role: 'column', anchored: anc, gx: ix, gy: f, gz: iz, color: 0xaca89f });
        }
        // Open-deck slabs (3 bays along X)
        for (let b = 0; b < 3; b++) {
          this._el(s, { x: cx + (b - 1) * 11.2, y: (f + 1) * fh - 0.22, z: cz, sx: 11.2, sy: 0.44, sz: 23.4, mat: 'concrete', role: f === 3 ? 'roof' : 'slab', gx: b, gy: f + 1, gz: 1, color: f === 3 ? 0x99958c : 0xa5a198 });
        }
        // Low perimeter guardrail spandrels
        this._el(s, { x: cx, y: f * fh + 0.6, z: cz + 11.6, sx: 33.4, sy: 1.1, sz: 0.35, mat: 'concrete', role: 'wall', anchored: anc, gx: 1, gy: f, gz: 2, color: 0xc2beb4 });
        this._el(s, { x: cx, y: f * fh + 0.6, z: cz - 11.6, sx: 33.4, sy: 1.1, sz: 0.35, mat: 'concrete', role: 'wall', anchored: anc, gx: 1, gy: f, gz: 0, color: 0xc2beb4 });
        // Interior vehicle ramp segment
        if (f < 3) {
          this._el(s, { x: cx, y: f * fh + fh * 0.5, z: cz - 3.5, sx: 10.5, sy: 0.35, sz: 4.5, mat: 'concrete', role: 'slab', rz: 0.28, gx: 1, gy: f, gz: 1, color: 0x8e8b84 });
        }
      }
    }

    _buildApartmentBlock() {
      // X[-71,-41] Z[-178,-150] H=14.4 (4F brick + RC)
      const s = this._reg('urban_apartment_block', 'Apartment Block (4F)', 'urban', 'building', { minX: -71, maxX: -41, minY: 0, maxY: 14.4, minZ: -178, maxZ: -150 });
      const cx = -56, cz = -164, fh = 3.6;
      for (let f = 0; f < 4; f++) {
        const yM = f * fh + fh * 0.5, anc = f === 0;
        [-14.2, -4.8, 4.8, 14.2].forEach((ox, ix) => {
          [-13.2, 13.2].forEach((oz, iz) => {
            this._el(s, { x: cx + ox, y: yM, z: cz + oz, sx: 0.85, sy: fh, sz: 0.85, mat: 'concrete', role: 'column', anchored: anc, gx: ix, gy: f, gz: iz * 2 });
          });
        });
        // Brick end & rear walls + windowed front piers
        this._el(s, { x: cx - 14.5, y: yM, z: cz, sx: 0.55, sy: fh, sz: 27.4, mat: 'brick', role: 'wall', anchored: anc, gx: 0, gy: f, gz: 1, repeatX: 4, repeatY: 1 });
        this._el(s, { x: cx + 14.5, y: yM, z: cz, sx: 0.55, sy: fh, sz: 27.4, mat: 'brick', role: 'wall', anchored: anc, gx: 3, gy: f, gz: 1, repeatX: 4, repeatY: 1 });
        this._el(s, { x: cx, y: yM, z: cz - 13.5, sx: 28.6, sy: fh, sz: 0.55, mat: 'brick', role: 'wall', anchored: anc, gx: 1, gy: f, gz: 0, repeatX: 4, repeatY: 1 });
        [-9.5, 0, 9.5].forEach((bx, bi) => {
          this._el(s, { x: cx + bx, y: yM, z: cz + 13.5, sx: 5.2, sy: fh, sz: 0.5, mat: 'brick', role: 'wall', anchored: anc, gx: bi, gy: f, gz: 2 });
          if (bi < 2) {
            const lit = (f + bi) % 2 === 0;
            this._el(s, { x: cx + bx + 4.75, y: yM, z: cz + 13.5, sx: 4.1, sy: fh - 1.0, sz: 0.16, mat: 'glass', role: 'glass', anchored: anc, gx: bi, gy: f, gz: 2, emissive: lit ? 0xffcc7a : 0x000000, emissiveIntensity: lit ? 0.35 : 0, isLitWindow: lit });
          }
        });
        this._el(s, { x: cx - 7.3, y: (f + 1) * fh - 0.18, z: cz, sx: 14.8, sy: 0.36, sz: 27.6, mat: 'concrete', role: f === 3 ? 'roof' : 'slab', gx: 0, gy: f + 1, gz: 1 });
        this._el(s, { x: cx + 7.3, y: (f + 1) * fh - 0.18, z: cz, sx: 14.8, sy: 0.36, sz: 27.6, mat: 'concrete', role: f === 3 ? 'roof' : 'slab', gx: 2, gy: f + 1, gz: 1 });
      }
    }

    _buildCommercialStrip() {
      // X[-184,-144] Z[-156,-140] H=8.4 (2F storefront row)
      const s = this._reg('urban_commercial_strip', 'Commercial Strip (2F)', 'urban', 'building', { minX: -184, maxX: -144, minY: 0, maxY: 8.4, minZ: -156, maxZ: -140 });
      const cx = -164, cz = -148, fh = 4.2;
      for (let f = 0; f < 2; f++) {
        const yM = f * fh + fh * 0.5, anc = f === 0;
        [-19, -9.5, 0, 9.5, 19].forEach((ox, ix) => {
          this._el(s, { x: cx + ox, y: yM, z: cz + 7.5, sx: 0.7, sy: fh, sz: 0.7, mat: 'concrete', role: 'column', anchored: anc, gx: ix, gy: f, gz: 2 });
          this._el(s, { x: cx + ox, y: yM, z: cz - 7.5, sx: 0.7, sy: fh, sz: 0.7, mat: 'concrete', role: 'column', anchored: anc, gx: ix, gy: f, gz: 0 });
        });
        this._el(s, { x: cx, y: yM, z: cz - 7.6, sx: 39.2, sy: fh, sz: 0.45, mat: 'cmu', role: 'wall', anchored: anc, gx: 2, gy: f, gz: 0, repeatX: 5 });
        this._el(s, { x: cx - 19.5, y: yM, z: cz, sx: 0.45, sy: fh, sz: 15.2, mat: 'cmu', role: 'wall', anchored: anc, gx: 0, gy: f, gz: 1 });
        this._el(s, { x: cx + 19.5, y: yM, z: cz, sx: 0.45, sy: fh, sz: 15.2, mat: 'cmu', role: 'wall', anchored: anc, gx: 4, gy: f, gz: 1 });
        for (let b = 0; b < 4; b++) {
          this._el(s, { x: cx - 14.25 + b * 9.5, y: yM, z: cz + 7.5, sx: 8.6, sy: fh - 0.5, sz: 0.16, mat: 'glass', role: 'glass', anchored: anc, gx: b, gy: f, gz: 2, emissive: f === 0 ? 0xffd088 : 0x000000, emissiveIntensity: f === 0 ? 0.35 : 0, isLitWindow: f === 0 });
        }
        this._el(s, { x: cx - 10, y: (f + 1) * fh - 0.2, z: cz, sx: 20, sy: 0.4, sz: 15.8, mat: 'concrete', role: f === 1 ? 'roof' : 'slab', gx: 1, gy: f + 1, gz: 1 });
        this._el(s, { x: cx + 10, y: (f + 1) * fh - 0.2, z: cz, sx: 20, sy: 0.4, sz: 15.8, mat: 'concrete', role: f === 1 ? 'roof' : 'slab', gx: 3, gy: f + 1, gz: 1 });
      }
      this._el(s, { x: cx, y: 4.1, z: cz + 8.1, sx: 38.0, sy: 0.45, sz: 1.0, mat: 'steel', role: 'prop', gx: 2, gy: 1, gz: 2, color: 0xb5442e });
    }

    _buildGasStation() {
      // X[-176,-152] Z[-196,-180] H=5.4 + buried cook-off tank
      const s = this._reg('urban_gas_station', 'Gas Station & Buried Tank', 'urban', 'fuel_farm', { minX: -176, maxX: -152, minY: -2.8, maxY: 5.4, minZ: -196, maxZ: -180 }, { undergroundDepthM: 2.8 });
      const cx = -164, cz = -188;
      [[-9, -5], [-1, -5], [-9, 5], [-1, 5]].forEach((p, i) => {
        this._el(s, { x: cx + p[0], y: 2.4, z: cz + p[1], sx: 0.52, sy: 4.8, sz: 0.52, mat: 'steel', role: 'column', anchored: true, gx: i % 2, gy: 0, gz: Math.floor(i / 2), color: 0xe6e4de });
      });
      this._el(s, { x: cx - 5, y: 5.05, z: cz, sx: 13.6, sy: 0.55, sz: 13.6, mat: 'steel', role: 'roof', gx: 1, gy: 1, gz: 1, color: 0xd94b2b });
      this._el(s, { x: cx + 7.5, y: 2.0, z: cz, sx: 7.4, sy: 4.0, sz: 10.6, mat: 'brick', role: 'wall', anchored: true, gx: 2, gy: 0, gz: 1 });
      this._el(s, { x: cx - 6.8, y: 1.0, z: cz, sx: 1.1, sy: 2.0, sz: 0.9, mat: 'fuel', texKey: 'hazardStripe', role: 'tank', anchored: true, flammable: true, cookoffGroup: 'urban_gas_station', cookoffOrder: 1, color: 0xe6532e });
      this._el(s, { x: cx - 3.2, y: 1.0, z: cz, sx: 1.1, sy: 2.0, sz: 0.9, mat: 'fuel', texKey: 'hazardStripe', role: 'tank', anchored: true, flammable: true, cookoffGroup: 'urban_gas_station', cookoffOrder: 2, color: 0xe6532e });
      // Buried fuel storage tank
      this._el(s, { x: cx - 5, y: -1.6, z: cz - 4.2, sx: 2.4, sy: 7.2, sz: 2.4, mat: 'fuel', texKey: 'fuelTank', role: 'tank', shape: 'cylinder', cylSegs: 12, rz: Math.PI * 0.5, anchored: true, underground: true, flammable: true, cookoffGroup: 'urban_gas_station', cookoffOrder: 3, color: 0xd94b2b });
    }

    _buildSubstation() {
      // X[-288,-264] Z[-70,-50] H=6.5
      const s = this._reg('urban_substation', 'HV Transformer Substation', 'urban', 'substation', { minX: -288, maxX: -264, minY: 0, maxY: 6.5, minZ: -70, maxZ: -50 });
      const cx = -276, cz = -60;
      this._el(s, { x: cx, y: 0.3, z: cz, sx: 23.4, sy: 0.6, sz: 19.4, mat: 'concrete', role: 'slab', anchored: true, gx: 1, gy: 0, gz: 1 });
      [[-7, -4.5], [0, -4.5], [7, -4.5], [-7, 4.5], [0, 4.5], [7, 4.5]].forEach((p, i) => {
        const tx = cx + p[0], tz = cz + p[1];
        this._el(s, { x: tx, y: 2.1, z: tz, sx: 3.4, sy: 3.2, sz: 3.0, mat: 'steel', role: 'tank', anchored: true, gx: i % 3, gy: 1, gz: Math.floor(i / 3), color: 0x4b5d69 });
        this._el(s, { x: tx, y: 4.5, z: tz, sx: 0.5, sy: 1.6, sz: 0.5, mat: 'steel', role: 'prop', shape: 'cylinder', cylSegs: 8, gx: i % 3, gy: 2, gz: Math.floor(i / 3), color: 0x8a5b40 });
        this.arcMeshes.push(this._el(s, { x: tx, y: 5.5, z: tz, sx: 0.42, sy: 0.42, sz: 0.42, mat: 'steel', role: 'prop', shape: 'cylinder', cylSegs: 8, gx: i % 3, gy: 2, gz: Math.floor(i / 3), color: 0x5ad2ff, emissive: 0x2299ff, emissiveIntensity: 1.8 }));
      });
      this._el(s, { x: cx, y: 6.1, z: cz - 4.5, sx: 18.0, sy: 0.4, sz: 0.4, mat: 'steel', role: 'truss', gx: 1, gy: 2, gz: 0 });
      this._el(s, { x: cx, y: 6.1, z: cz + 4.5, sx: 18.0, sy: 0.4, sz: 0.4, mat: 'steel', role: 'truss', gx: 1, gy: 2, gz: 2 });
    }

    _buildTrussBridge() {
      // X[-244,-200] Z[-170,-158] H=12.0; deck Y=6.8 over road_urb_ns_b X[-228,-216]; piers clear at -240 & -204
      const s = this._reg('urban_truss_bridge', '44m Steel Truss Bridge', 'urban', 'bridge', { minX: -244, maxX: -200, minY: 0, maxY: 12.0, minZ: -170, maxZ: -158 });
      const cz = -164, deckY = 6.8;
      [-240, -204].forEach((px, pi) => {
        this._el(s, { x: px, y: deckY * 0.5, z: cz, sx: 6.4, sy: deckY, sz: 10.6, mat: 'concrete', role: 'pier', anchored: true, gx: pi * 2, gy: 0, gz: 1 });
      });
      [-232, -222, -212].forEach((sx, si) => {
        const sw = si === 1 ? 14.0 : 12.0;
        this._el(s, { x: sx, y: deckY + 0.4, z: cz, sx: sw + 1.0, sy: 0.8, sz: 10.8, mat: 'steel', role: 'deck', gx: si, gy: 1, gz: 1, color: 0x4b5359 });
        this._el(s, { x: sx, y: 11.7, z: cz - 5.1, sx: sw + 0.8, sy: 0.6, sz: 0.6, mat: 'steel', role: 'truss', gx: si, gy: 2, gz: 0, color: 0x67727c });
        this._el(s, { x: sx, y: 11.7, z: cz + 5.1, sx: sw + 0.8, sy: 0.6, sz: 0.6, mat: 'steel', role: 'truss', gx: si, gy: 2, gz: 2, color: 0x67727c });
        this._el(s, { x: sx, y: 11.7, z: cz, sx: 0.5, sy: 0.5, sz: 10.2, mat: 'steel', role: 'truss', gx: si, gy: 2, gz: 1, color: 0x67727c });
        this._el(s, { x: sx - sw * 0.4, y: 9.4, z: cz - 5.1, sx: 0.5, sy: 4.8, sz: 0.5, mat: 'steel', role: 'truss', gx: si, gy: 2, gz: 0 });
        this._el(s, { x: sx - sw * 0.4, y: 9.4, z: cz + 5.1, sx: 0.5, sy: 4.8, sz: 0.5, mat: 'steel', role: 'truss', gx: si, gy: 2, gz: 2 });
      });
    }

    _buildWarehouse() {
      // X[-292,-260] Z[-175,-153] H=9.6
      const s = this._reg('urban_warehouse', 'Brick Warehouse', 'urban', 'building', { minX: -292, maxX: -260, minY: 0, maxY: 9.6, minZ: -175, maxZ: -153 });
      const cx = -276, cz = -164, h = 8.0;
      for (let i = 0; i < 3; i++) {
        const px = cx - 10.6 + i * 10.6;
        this._el(s, { x: px, y: h * 0.5, z: cz - 10.7, sx: 10.5, sy: h, sz: 0.55, mat: 'brick', role: 'wall', anchored: true, gx: i, gy: 0, gz: 0, repeatX: 2, repeatY: 2 });
        if (i !== 1) this._el(s, { x: px, y: h * 0.5, z: cz + 10.7, sx: 10.5, sy: h, sz: 0.55, mat: 'brick', role: 'wall', anchored: true, gx: i, gy: 0, gz: 2, repeatX: 2, repeatY: 2 });
        else {
          this._el(s, { x: px, y: 2.8, z: cz + 10.6, sx: 8.2, sy: 5.6, sz: 0.25, mat: 'steel', role: 'door', anchored: true, gx: i, gy: 0, gz: 2, color: 0x737980 });
          this._el(s, { x: px, y: 6.8, z: cz + 10.7, sx: 10.5, sy: 2.4, sz: 0.55, mat: 'brick', role: 'wall', gx: i, gy: 1, gz: 2 });
        }
      }
      this._el(s, { x: cx - 15.7, y: h * 0.5, z: cz, sx: 0.55, sy: h, sz: 21.4, mat: 'brick', role: 'wall', anchored: true, gx: 0, gy: 0, gz: 1, repeatX: 3, repeatY: 2 });
      this._el(s, { x: cx + 15.7, y: h * 0.5, z: cz, sx: 0.55, sy: h, sz: 21.4, mat: 'brick', role: 'wall', anchored: true, gx: 2, gy: 0, gz: 1, repeatX: 3, repeatY: 2 });
      [-13, -4.3, 4.3, 13].forEach((tx, t) => {
        this._el(s, { x: cx + tx, y: h + 0.5, z: cz, sx: 0.45, sy: 1.0, sz: 21.2, mat: 'steel', role: 'truss', gx: t, gy: 1, gz: 1, color: 0x4b5259 });
        this._el(s, { x: cx + tx, y: h * 0.5, z: cz - 10.2, sx: 0.45, sy: h, sz: 0.45, mat: 'steel', role: 'column', anchored: true, gx: t, gy: 0, gz: 0 });
        this._el(s, { x: cx + tx, y: h * 0.5, z: cz + 10.2, sx: 0.45, sy: h, sz: 0.45, mat: 'steel', role: 'column', anchored: true, gx: t, gy: 0, gz: 2 });
      });
      for (let i = 0; i < 3; i++) {
        this._el(s, { x: cx - 10.6 + i * 10.6, y: h + 1.25, z: cz, sx: 10.8, sy: 0.38, sz: 22.0, mat: 'steel', role: 'roof', gx: i, gy: 2, gz: 1, color: 0x626b73 });
      }
    }

    _buildTownhouses() {
      // Single structure X[-80,-36] Z[-275,-261] H=9.6 (4 brick townhouses)
      const s = this._reg('urban_townhouses', 'Brick Townhouse Row (4x)', 'urban', 'building', { minX: -80, maxX: -36, minY: 0, maxY: 9.6, minZ: -275, maxZ: -261 });
      const tints = [0xc9a89d, 0xb8a398, 0xd1b39d, 0xbfa190];
      for (let t = 0; t < 4; t++) {
        const cx = -74.5 + t * 11.0, cz = -268, fh = 3.2;
        for (let f = 0; f < 3; f++) {
          const yM = f * fh + fh * 0.5, anc = f === 0;
          this._el(s, { x: cx - 5.2, y: yM, z: cz, sx: 0.45, sy: fh, sz: 13.6, mat: 'brick', role: 'wall', anchored: anc, gx: t, gy: f, gz: 1, color: tints[t] });
          this._el(s, { x: cx + 5.2, y: yM, z: cz, sx: 0.45, sy: fh, sz: 13.6, mat: 'brick', role: 'wall', anchored: anc, gx: t + 1, gy: f, gz: 1, color: tints[t] });
          this._el(s, { x: cx, y: yM, z: cz - 6.6, sx: 10.4, sy: fh, sz: 0.45, mat: 'brick', role: 'wall', anchored: anc, gx: t, gy: f, gz: 0, color: tints[t] });
          this._el(s, { x: cx - 3.2, y: yM, z: cz + 6.6, sx: 3.6, sy: fh, sz: 0.45, mat: 'brick', role: 'wall', anchored: anc, gx: t, gy: f, gz: 2, color: tints[t] });
          this._el(s, { x: cx + 3.2, y: yM, z: cz + 6.6, sx: 3.6, sy: fh, sz: 0.45, mat: 'brick', role: 'wall', anchored: anc, gx: t, gy: f, gz: 2, color: tints[t] });
          this._el(s, { x: cx, y: yM, z: cz + 6.6, sx: 2.8, sy: fh - 0.8, sz: 0.14, mat: 'glass', role: 'glass', anchored: anc, gx: t, gy: f, gz: 2, emissive: f === 1 ? 0xffcc77 : 0x000000, emissiveIntensity: f === 1 ? 0.35 : 0, isLitWindow: f === 1 });
          this._el(s, { x: cx, y: (f + 1) * fh - 0.16, z: cz, sx: 10.8, sy: 0.32, sz: 13.8, mat: 'timber', role: f === 2 ? 'roof' : 'slab', flammable: true, gx: t, gy: f + 1, gz: 1, color: f === 2 ? 0x5c4738 : 0xb3906a });
        }
      }
    }

    _buildHouse(id, label, zone, cx, cz, w, d, fh, floors, matKey, flammable) {
      const s = this._reg(id, label, zone, 'building', { minX: cx - w * 0.5, maxX: cx + w * 0.5, minY: 0, maxY: fh * floors, minZ: cz - d * 0.5, maxZ: cz + d * 0.5 });
      for (let f = 0; f < floors; f++) {
        const yM = f * fh + fh * 0.5, anc = f === 0;
        this._el(s, { x: cx, y: yM, z: cz - d * 0.5 + 0.25, sx: w, sy: fh, sz: 0.42, mat: matKey, role: 'wall', anchored: anc, flammable, gx: 1, gy: f, gz: 0 });
        this._el(s, { x: cx - w * 0.5 + 0.25, y: yM, z: cz, sx: 0.42, sy: fh, sz: d - 0.4, mat: matKey, role: 'wall', anchored: anc, flammable, gx: 0, gy: f, gz: 1 });
        this._el(s, { x: cx + w * 0.5 - 0.25, y: yM, z: cz, sx: 0.42, sy: fh, sz: d - 0.4, mat: matKey, role: 'wall', anchored: anc, flammable, gx: 2, gy: f, gz: 1 });
        this._el(s, { x: cx - w * 0.3, y: yM, z: cz + d * 0.5 - 0.25, sx: w * 0.38, sy: fh, sz: 0.42, mat: matKey, role: 'wall', anchored: anc, flammable, gx: 0, gy: f, gz: 2 });
        this._el(s, { x: cx + w * 0.3, y: yM, z: cz + d * 0.5 - 0.25, sx: w * 0.38, sy: fh, sz: 0.42, mat: matKey, role: 'wall', anchored: anc, flammable, gx: 2, gy: f, gz: 2 });
        this._el(s, { x: cx, y: yM, z: cz + d * 0.5 - 0.25, sx: w * 0.24, sy: fh - 0.8, sz: 0.14, mat: 'glass', role: 'glass', anchored: anc, gx: 1, gy: f, gz: 2 });
        this._el(s, { x: cx, y: (f + 1) * fh - 0.16, z: cz, sx: w + 0.4, sy: 0.32, sz: d + 0.4, mat: 'timber', role: f === floors - 1 ? 'roof' : 'slab', flammable: true, gx: 1, gy: f + 1, gz: 1, color: f === floors - 1 ? 0x5c4230 : 0xc0966b });
      }
    }

    _buildCMUHouse(id, label, cx, cz, w, d) { this._buildHouse(id, label, 'urban', cx, cz, w, d, 3.2, 2, 'cmu', false); }
    _buildTimberHouse(id, label, cx, cz, w, d) { this._buildHouse(id, label, 'urban', cx, cz, w, d, 3.2, 2, 'timber', true); }

    _buildBusStop(id, cx, cz, rotY) {
      const s = this._reg(id, 'Bus Shelter', 'urban', 'building', { minX: cx - 2.5, maxX: cx + 2.5, minY: 0, maxY: 3.2, minZ: cz - 3, maxZ: cz + 3 });
      this._el(s, { x: cx, y: 1.5, z: cz, sx: 0.16, sy: 2.8, sz: 4.8, ry: rotY, mat: 'glass', role: 'glass', anchored: true, gx: 0, gy: 0, gz: 0 });
      this._el(s, { x: cx, y: 3.05, z: cz, sx: 2.8, sy: 0.22, sz: 5.4, ry: rotY, mat: 'steel', role: 'roof', gx: 0, gy: 1, gz: 0, color: 0x3b4856 });
      this._el(s, { x: cx, y: 1.5, z: cz - (rotY ? 0 : 2.3), sx: 0.2, sy: 3.0, sz: 0.2, mat: 'steel', role: 'column', anchored: true, gx: 0, gy: 0, gz: 1 });
      this._el(s, { x: cx, y: 1.5, z: cz + (rotY ? 0 : 2.3), sx: 0.2, sy: 3.0, sz: 0.2, mat: 'steel', role: 'column', anchored: true, gx: 0, gy: 0, gz: 2 });
    }

    _buildUrbanFillers() {
      const ov = (a, b) => a.minX < b.maxX && a.maxX > b.minX && a.minZ < b.maxZ && a.maxZ > b.minZ;
      for (let i = 0; i < URBAN_FILLERS.length; i++) {
        const f = URBAN_FILLERS[i];
        const b = { minX: f[2] - f[4] * 0.5, maxX: f[2] + f[4] * 0.5, minZ: f[3] - f[5] * 0.5, maxZ: f[3] + f[5] * 0.5 };
        for (let r = 0; r < URBAN_ROADS.length; r++) {
          const rd = URBAN_ROADS[r];
          if (ov(b, { minX: rd[0], maxX: rd[1], minZ: rd[2], maxZ: rd[3] })) throw new Error('Urban overlap road: ' + f[0]);
        }
        const sk = Object.keys(this.structures);
        for (let k = 0; k < sk.length; k++) {
          const st = this.structures[sk[k]];
          if (st.zone === 'urban' && ov(b, st.bounds)) throw new Error('Urban overlap bldg: ' + f[0] + '/' + st.id);
        }
        for (let c = 0; c < CIV_DEFS.length; c++) {
          const cv = CIV_DEFS[c];
          if (ov(b, { minX: cv[1] - 2.5, maxX: cv[1] + 2.5, minZ: cv[2] - 2.5, maxZ: cv[2] + 2.5 })) throw new Error('Urban overlap car: ' + f[0]);
        }
        this._buildUrbanFiller(f, i);
      }
    }

    _buildUrbanFiller(def, idx) {
      const id = def[0], label = def[1], cx = def[2], cz = def[3], w = def[4], d = def[5], floors = def[6], style = def[7], tint = def[8];
      const fh = style === 'warehouse' ? 6.4 : style === 'church' ? 5.8 : style === 'office' ? 3.8 : style === 'school' ? 3.7 : 3.3;
      const totH = floors * fh;
      const maxY = style === 'church' ? totH + 7.5 : totH + (style === 'office' && floors >= 3 ? 1.8 : 0.5);
      const s = this._reg(id, label, 'urban', 'building', { minX: cx - w * 0.5, maxX: cx + w * 0.5, minY: 0, maxY, minZ: cz - d * 0.5, maxZ: cz + d * 0.5 });
      const wallMat = style === 'office' ? (tint === 0xb88672 ? 'brick' : 'concrete') : (style === 'warehouse' || style === 'strip') ? 'cmu' : 'brick';
      const wt = 0.55;
      const tiers = floors <= 1 ? 1 : 2;
      const th = totH / tiers;
      for (let t = 0; t < tiers; t++) {
        const yM = t * th + th * 0.5, anc = t === 0;
        this._el(s, { x: cx, y: yM, z: cz + d * 0.5 - wt * 0.5, sx: w, sy: th, sz: wt, mat: wallMat, role: 'wall', anchored: anc, gx: 1, gy: t, gz: 2, color: tint });
        this._el(s, { x: cx, y: yM, z: cz - d * 0.5 + wt * 0.5, sx: w, sy: th, sz: wt, mat: wallMat, role: 'wall', anchored: anc, gx: 1, gy: t, gz: 0, color: tint });
        this._el(s, { x: cx + w * 0.5 - wt * 0.5, y: yM, z: cz, sx: wt, sy: th, sz: d - wt * 2, mat: wallMat, role: 'wall', anchored: anc, gx: 2, gy: t, gz: 1, color: tint });
        this._el(s, { x: cx - w * 0.5 + wt * 0.5, y: yM, z: cz, sx: wt, sy: th, sz: d - wt * 2, mat: wallMat, role: 'wall', anchored: anc, gx: 0, gy: t, gz: 1, color: tint });
      }
      if (style === 'strip') {
        this._el(s, { x: cx, y: Math.min(2.1, totH * 0.5), z: cz + d * 0.5 + 0.04, sx: Math.max(2, w - 1.8), sy: Math.min(2.6, totH - 1.0), sz: 0.14, mat: 'glass', role: 'glass', anchored: true, gx: 1, gy: 0, gz: 2, emissive: 0xffd088, emissiveIntensity: 0.35, isLitWindow: true });
        this._el(s, { x: cx, y: Math.min(3.5, totH - 0.35), z: cz + d * 0.5 + 0.55, sx: Math.max(2, w - 1.0), sy: 0.38, sz: 1.1, mat: 'steel', role: 'prop', gx: 1, gy: 0, gz: 2, color: idx % 2 ? 0x9b4634 : 0x3f586e });
        this._el(s, { x: cx, y: totH + 0.22, z: cz, sx: w + 0.4, sy: 0.44, sz: d + 0.4, mat: 'concrete', role: 'roof', gx: 1, gy: tiers, gz: 1, color: 0x5c6066 });
      } else if (style === 'warehouse') {
        this._el(s, { x: cx, y: 2.3, z: cz + d * 0.5 + 0.05, sx: Math.min(7.2, w * 0.38), sy: 4.4, sz: 0.18, mat: 'steel', role: 'door', anchored: true, gx: 1, gy: 0, gz: 2, color: 0x626970 });
        this._el(s, { x: cx, y: totH + 0.25, z: cz, sx: w + 0.6, sy: 0.5, sz: d + 0.6, mat: 'steel', role: 'roof', gx: 1, gy: 1, gz: 1, color: 0x5e6770 });
      } else if (style === 'church') {
        this._el(s, { x: cx, y: 3.1, z: cz + d * 0.5 + 0.05, sx: Math.max(2, w * 0.34), sy: 3.2, sz: 0.14, mat: 'glass', role: 'glass', anchored: true, gx: 1, gy: 0, gz: 2, emissive: 0xffc870, emissiveIntensity: 0.4, isLitWindow: true });
        this._el(s, { x: cx, y: totH + 0.25, z: cz, sx: w + 0.5, sy: 0.5, sz: d + 0.5, mat: 'concrete', role: 'roof', gx: 1, gy: 1, gz: 1, color: 0x454a50 });
        this._el(s, { x: cx, y: totH + 2.4, z: cz + d * 0.24, sx: 4.4, sy: 4.5, sz: 4.4, mat: 'brick', role: 'column', gx: 1, gy: 1, gz: 1, color: tint });
        this._el(s, { x: cx, y: totH + 6.9, z: cz + d * 0.24, sx: 4.8, sy: 4.6, sz: 4.8, shape: 'cone', cylSegs: 4, ry: Math.PI * 0.25, mat: 'steel', role: 'roof', gx: 1, gy: 2, gz: 1, color: 0x3b4248 });
      } else {
        const bands = floors <= 3 ? floors : (floors >= 6 ? 3 : 2);
        const bh = Math.min(1.65, fh * 0.48);
        for (let b = 0; b < bands; b++) {
          const by = ((b + 0.55) / bands) * totH;
          const lit = ((idx + b) % 3) === 0;
          const ex = lit ? { emissive: 0xffcc77, emissiveIntensity: 0.32, isLitWindow: true } : {};
          const gy = by >= totH * 0.5 ? 1 : 0;
          this._el(s, Object.assign({ x: cx, y: by, z: cz, sx: w + 0.14, sy: bh, sz: Math.max(2, d - 2.4), mat: 'glass', role: 'glass', anchored: gy === 0, gx: 1, gy, gz: 1 }, ex));
          this._el(s, Object.assign({ x: cx, y: by, z: cz, sx: Math.max(2, w - 2.4), sy: bh, sz: d + 0.14, mat: 'glass', role: 'glass', anchored: gy === 0, gx: 1, gy, gz: 1 }, ex));
        }
        this._el(s, { x: cx, y: totH + 0.22, z: cz, sx: w + 0.5, sy: 0.45, sz: d + 0.5, mat: 'concrete', role: 'roof', gx: 1, gy: tiers, gz: 1, color: 0x585c62 });
        if (style === 'office' && floors >= 3) {
          this._el(s, { x: cx, y: totH + 1.15, z: cz, sx: w * 0.38, sy: 1.8, sz: d * 0.35, mat: 'steel', role: 'prop', gx: 1, gy: tiers + 1, gz: 1, color: 0x6c7278 });
        }
      }
    }

    // ==================== 24 CIVILIAN VEHICLES (3 POOLED INSTANCED MESHES) ====================

    _buildCivVehicles() {
      const chassisGeo = new THREE.BoxGeometry(1, 0.45, 1); chassisGeo.translate(0, 0.58, 0);
      const cabinGeo = new THREE.BoxGeometry(0.58, 0.38, 0.88); cabinGeo.translate(-0.08, 0.98, 0);
      const wheelGeo = new THREE.BoxGeometry(0.84, 0.34, 1.04); wheelGeo.translate(0, 0.24, 0);
      this._ownedGeoms.push(chassisGeo, cabinGeo, wheelGeo);

      const chassisMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42, metalness: 0.38 });
      const cabinMat = new THREE.MeshStandardMaterial({ color: 0x9ec0d4, roughness: 0.2, metalness: 0.55 });
      const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1e2022, roughness: 0.92 });
      this._ownedMats.push(chassisMat, cabinMat, wheelMat);

      const n = CIV_DEFS.length;
      this.civChassisMesh = new THREE.InstancedMesh(chassisGeo, chassisMat, n);
      this.civCabinMesh = new THREE.InstancedMesh(cabinGeo, cabinMat, n);
      this.civWheelsMesh = new THREE.InstancedMesh(wheelGeo, wheelMat, n);
      [this.civChassisMesh, this.civCabinMesh, this.civWheelsMesh].forEach((m) => {
        m.castShadow = true; m.receiveShadow = true;
        m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        for (let i = 0; i < n; i++) m.setColorAt(i, this._tmpCol.setHex(0xffffff));
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
        this.group.add(m);
      });

      this._civBaseColors = [];
      for (let i = 0; i < n; i++) {
        const d = CIV_DEFS[i];
        const kind = d[0];
        const sx = kind === 'truck' ? 5.6 : kind === 'suv' ? 4.6 : 4.2;
        const sy = kind === 'truck' ? 2.1 : kind === 'suv' ? 1.8 : 1.45;
        const sz = kind === 'truck' ? 2.1 : 1.9;
        const y0 = this.world ? this.world.getTerrainHeight(d[1], d[2]) : 0;
        this._civBaseColors.push(d[4]);
        this.civVehicles.push({
          id: 'civ_' + i, kind, x: d[1], y: y0, z: d[2],
          vx: 0, vy: 0, vz: 0, rx: 0, ry: d[3], rz: 0, avx: 0, avy: 0, avz: 0,
          sx, sy, sz, yaw: d[3], hp: 1.0,
          crushed: false, charred: false, glassBroken: false, burning: false,
          cookedOff: false, settled: true, active: false,
          _ix: d[1], _iy: y0, _iz: d[2], _ir: d[3],
        });
      }
      this.updateCivVehicleInstances();
    }

    updateCivVehicleInstances() {
      const o = this._tmpObj, col = this._tmpCol;
      for (let i = 0; i < this.civVehicles.length; i++) {
        const v = this.civVehicles[i];
        const crushY = v.crushed ? 0.58 : 1.0;
        o.position.set(v.x, v.y, v.z);
        o.rotation.set(v.rx, v.ry, v.rz);
        o.scale.set(v.sx, v.sy * crushY, v.sz);
        o.updateMatrix();
        this.civChassisMesh.setMatrixAt(i, o.matrix);
        this.civWheelsMesh.setMatrixAt(i, o.matrix);

        if (v.glassBroken) {
          o.scale.set(v.sx * 0.96, v.sy * crushY * 0.72, v.sz * 0.94);
          o.updateMatrix();
        }
        this.civCabinMesh.setMatrixAt(i, o.matrix);

        if (v.burning) col.setHex(0xff5a18);
        else if (v.charred || v.cookedOff || v.hp <= 0) col.setHex(0x1b1917);
        else col.setHex(this._civBaseColors[i]);
        this.civChassisMesh.setColorAt(i, col);

        if (v.burning) col.setHex(0xff8a24);
        else if (v.charred || v.cookedOff || v.glassBroken) col.setHex(0x22201e);
        else col.setHex(0x9ec0d4);
        this.civCabinMesh.setColorAt(i, col);

        col.setHex(v.charred || v.cookedOff ? 0x111010 : 0x1e2022);
        this.civWheelsMesh.setColorAt(i, col);
      }
      [this.civChassisMesh, this.civCabinMesh, this.civWheelsMesh].forEach((m) => {
        m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
      });
    }

    getCivVehicles() { return this.civVehicles; }

    // ==================== ZONE 2: ARMOR & VEHICLE BAY ====================

    _buildPlayableTurret() {
      const s = this._reg('armor_tank_turret', 'M1A2 120 mm Turret', 'armor', 'tank_turret', { minX: -60, maxX: -48, minY: 0, maxY: 3.2, minZ: 155, maxZ: 165 });
      const cx = -54, cz = 160;
      const tMat = this._mat('steel', { color: 0xc8b489, roughness: 0.58, metalness: 0.38 });
      const dMat = this._mat('steel', { color: 0x32363a, roughness: 0.65, metalness: 0.65 });
      const base = new THREE.Group(); base.position.set(cx, 0, cz); this.group.add(base);

      const mk = (geo, mat, px, py, pz, rz, ry) => {
        const m = new THREE.Mesh(geo, mat); m.position.set(px, py, pz);
        if (rz) m.rotation.z = rz; if (ry) m.rotation.y = ry;
        m.castShadow = true; m.receiveShadow = true; return m;
      };
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.35, 6.6), this._mat('concrete', { color: 0x9c988f }));
      this._ownedGeoms.push(plinth.geometry); plinth.position.y = 0.175; plinth.receiveShadow = true; base.add(plinth);
      const hullG = new THREE.BoxGeometry(7.2, 1.05, 3.65), trG = new THREE.BoxGeometry(7.5, 0.95, 0.72), tbG = new THREE.BoxGeometry(4.4, 0.92, 3.1);
      const chkG = new THREE.BoxGeometry(1.5, 0.82, 1.15), barG = new THREE.CylinderGeometry(0.11, 0.14, 5.2, 12), evG = new THREE.CylinderGeometry(0.2, 0.2, 1.05, 12);
      this._ownedGeoms.push(hullG, trG, tbG, chkG, barG, evG);
      base.add(mk(hullG, tMat, 0, 1.05, 0), mk(trG, dMat, 0, 0.65, 1.72), mk(trG, dMat, 0, 0.65, -1.72));

      const yawGroup = new THREE.Group(); yawGroup.position.set(0, 1.62, 0); base.add(yawGroup);
      yawGroup.add(mk(tbG, tMat, 0.5, 0.46, 0), mk(chkG, tMat, -1.65, 0.42, 0.85, 0, -0.35), mk(chkG, tMat, -1.65, 0.42, -0.85, 0, 0.35));

      const pitchGroup = new THREE.Group(); pitchGroup.position.set(-1.65, 0.46, 0); yawGroup.add(pitchGroup);
      pitchGroup.add(mk(barG, tMat, -2.65, 0, 0, Math.PI * 0.5), mk(evG, dMat, -2.2, 0, 0, Math.PI * 0.5));
      const muzzlePoint = new THREE.Object3D(); muzzlePoint.position.set(-5.3, 0, 0); pitchGroup.add(muzzlePoint);

      this._el(s, { x: cx, y: 0.9, z: cz, sx: 6.4, sy: 1.8, sz: 3.4, mat: 'rha', role: 'armor', anchored: true, losThicknessMm: 950, hiddenProxy: true });
      this.turret = {
        baseMesh: base, yawGroup, pitchGroup, muzzlePoint, yawRad: 0, pitchRad: 0,
        setAim: function (y, p) {
          this.yawRad = y || 0;
          this.pitchRad = Math.max(-0.1745, Math.min(0.6109, p || 0));
          this.yawGroup.rotation.y = this.yawRad;
          this.pitchGroup.rotation.z = -this.pitchRad;
        },
        getMuzzleWorld: function () {
          this.baseMesh.updateMatrixWorld(true);
          const pos = new THREE.Vector3(); this.muzzlePoint.getWorldPosition(pos);
          const q = new THREE.Quaternion(); this.muzzlePoint.getWorldQuaternion(q);
          const dir = new THREE.Vector3(-1, 0, 0).applyQuaternion(q).normalize();
          pos.pos = pos.clone(); pos.dir = dir; pos.direction = dir;
          return pos;
        },
      };
    }

    _buildArmorPlate(id, label, cx, cz, wz, hy, tx, losMm, slopeDeg) {
      const s = this._reg(id, label, 'armor', 'armor_plate', { minX: cx - 2, maxX: cx + 2, minY: 0, maxY: hy, minZ: cz - wz * 0.5, maxZ: cz + wz * 0.5 }, { vehicleClass: losMm <= 200 ? 'plate_100' : losMm <= 500 ? 'plate_250' : 'plate_400' });
      this._el(s, { x: cx, y: 0.35, z: cz, sx: 2.8, sy: 0.7, sz: wz + 0.4, mat: 'concrete', role: 'pier', anchored: true });
      this._el(s, { x: cx, y: hy * 0.5 + 0.35, z: cz, sx: tx, sy: hy - 0.3, sz: wz, mat: 'rha', role: 'armor', anchored: true, rz: (Math.PI * 0.5) - (slopeDeg * Math.PI) / 180, losThicknessMm: losMm, slopeDeg, gy: 1 });
    }

    _buildTargetVehicle(id, label, cx, cz, yawRad, vClass, hexColor, height) {
      const isTank = vClass === 'mbt_m1a2' || vClass === 'mbt_t72';
      const isIfv = vClass === 'ifv_bmp';
      const isTruck = vClass === 'truck_mil';
      const isSam = vClass === 'sam_tel';
      const len = isSam ? 10.2 : isTruck ? 7.6 : isTank ? 7.6 : 6.6;
      const wid = isSam ? 3.2 : isTruck ? 2.6 : isTank ? 3.6 : 3.1;
      const s = this._reg(id, label, isSam ? 'bunker' : 'armor', isSam ? 'sam_pad' : 'target_hull', { minX: cx - len * 0.5, maxX: cx + len * 0.5, minY: 0, maxY: height, minZ: cz - wid * 0.5, maxZ: cz + wid * 0.5 }, { vehicleClass: vClass, facingYawRad: yawRad });

      const bodyMat = this._mat('steel', { color: hexColor, roughness: 0.56, metalness: 0.42 });
      const darkMat = this._mat('steel', { color: 0x2c3032, roughness: 0.78, metalness: 0.45 });
      const baseColor = bodyMat.color.clone();

      const hullGroup = new THREE.Group();
      hullGroup.position.set(cx, 0, cz);
      hullGroup.rotation.y = yawRad;
      this.group.add(hullGroup);

      const addPart = (grp, sx, sy, sz, px, py, pz, mat, rz) => {
        const m = new THREE.Mesh(this._unitBox, mat);
        m.scale.set(sx, sy, sz); m.position.set(px, py, pz);
        if (rz) m.rotation.z = rz;
        m.castShadow = true; m.receiveShadow = true;
        m.userData = { structureId: id, vehicleId: id };
        grp.add(m);
        this._vehicleRayMeshes.push(m);
        return m;
      };

      // Hull & tracks/wheels
      const hullH = isTank ? 1.25 : isIfv ? 1.15 : 1.0;
      addPart(hullGroup, len, hullH, wid - 0.5, 0, 0.45 + hullH * 0.5, 0, bodyMat);
      addPart(hullGroup, len + 0.2, 0.72, 0.55, 0, 0.42, (wid - 0.25) * 0.5, darkMat);
      addPart(hullGroup, len + 0.2, 0.72, 0.55, 0, 0.42, -(wid - 0.25) * 0.5, darkMat);

      let turretGroup = null;
      let initTurretY = 1.8;
      if (isTank || isIfv || isSam) {
        initTurretY = isTank ? 1.75 : isIfv ? 1.65 : 1.55;
        turretGroup = new THREE.Group();
        turretGroup.position.set(cx, initTurretY, cz);
        turretGroup.rotation.y = yawRad;
        this.group.add(turretGroup);

        if (isTank) {
          addPart(turretGroup, vClass === 'mbt_m1a2' ? 4.2 : 3.2, 0.85, vClass === 'mbt_m1a2' ? 2.8 : 2.5, -0.1, 0.42, 0, bodyMat);
          // Barrel pointing +X (facing East)
          const bM = new THREE.Mesh(this._cyl(0.09, 0.12, 4.6, 10), darkMat);
          bM.rotation.z = Math.PI * 0.5; bM.position.set(3.4, 0.42, 0); bM.castShadow = true;
          bM.userData = { structureId: id, vehicleId: id };
          turretGroup.add(bM); this._vehicleRayMeshes.push(bM);
        } else if (isIfv) {
          addPart(turretGroup, 2.0, 0.65, 1.8, 0.2, 0.32, 0, bodyMat);
          const bM = new THREE.Mesh(this._cyl(0.05, 0.06, 2.4, 8), darkMat);
          bM.rotation.z = Math.PI * 0.5; bM.position.set(2.0, 0.34, 0); bM.castShadow = true;
          bM.userData = { structureId: id, vehicleId: id };
          turretGroup.add(bM); this._vehicleRayMeshes.push(bM);
        } else if (isSam) {
          // 4 elevated missile launch canisters
          [-0.9, -0.3, 0.3, 0.9].forEach((oz) => {
            const cM = new THREE.Mesh(this._cyl(0.28, 0.28, 5.4, 10), this._mat('steel', { color: 0x6b705c }));
            cM.rotation.z = -0.92; cM.position.set(-0.6, 1.8, oz); cM.castShadow = true;
            cM.userData = { structureId: id, vehicleId: id };
            turretGroup.add(cM); this._vehicleRayMeshes.push(cM);
          });
        }
      } else if (isTruck) {
        addPart(hullGroup, 2.2, 1.35, 2.3, 2.4, 1.75, 0, bodyMat);
        addPart(hullGroup, 4.8, 1.55, 2.45, -1.2, 1.9, 0, this._mat('timber', { color: 0x5c6044 }));
      }

      // Discrete proxy elements for blast math / cook-off / stats
      const hullEl = this._el(s, {
        x: cx, y: 0.95, z: cz, sx: len, sy: 1.5, sz: wid,
        mat: isTruck ? 'timber' : 'rha', role: 'armor', anchored: true,
        flammable: isTruck || isSam, losThicknessMm: vClass === 'mbt_m1a2' ? 720 : vClass === 'mbt_t72' ? 520 : isIfv ? 38 : isSam ? 12 : 6,
        vehicleId: id, hiddenProxy: true,
      });
      const elemIds = [hullEl.id];
      if (turretGroup) {
        const tEl = this._el(s, {
          x: cx, y: initTurretY + 0.4, z: cz, sx: 3.4, sy: 0.9, sz: 2.6,
          mat: isSam ? 'ammo' : 'rha', role: isSam ? 'ammo' : 'armor',
          cookoffGroup: vClass === 'mbt_t72' || isSam ? id : null, cookoffOrder: 1,
          losThicknessMm: vClass === 'mbt_m1a2' ? 720 : vClass === 'mbt_t72' ? 520 : 38,
          vehicleId: id, hiddenProxy: true, gy: 1,
        });
        elemIds.push(tEl.id);
      }

      // Wire elementId onto raycast meshes so direct hits map cleanly
      for (let i = 0; i < hullGroup.children.length; i++) hullGroup.children[i].userData.elementId = hullEl.id;
      if (turretGroup) {
        const tid = elemIds[elemIds.length - 1];
        for (let i = 0; i < turretGroup.children.length; i++) turretGroup.children[i].userData.elementId = tid;
      }

      this.targetVehicles.push({
        id, structureId: id, vehicleClass: vClass, x: cx, y: 0, z: cz, yawRad,
        hp: 1.0, alive: true, destroyed: false, turretTossed: false, burning: false,
        hullGroup, turretGroup, baseColor, elemIds,
        _bodyMat: bodyMat, _initTurretPos: { x: cx, y: initTurretY, z: cz },
      });
    }

    _buildPillbox() {
      const s = this._reg('armor_pillbox', '600 mm RC Pillbox', 'armor', 'bunker', { minX: -156, maxX: -144, minY: 0, maxY: 4.4, minZ: 76, maxZ: 88 }, { vehicleClass: 'pillbox_rc' });
      const cx = -150, cz = 82, h = 3.6, t = 0.8;
      this._el(s, { x: cx, y: h * 0.5, z: cz - 5.5, sx: 11.8, sy: h, sz: t, mat: 'rc_heavy', role: 'wall', anchored: true, losThicknessMm: 600, gx: 1, gy: 0, gz: 0 });
      this._el(s, { x: cx, y: h * 0.5, z: cz + 5.5, sx: 11.8, sy: h, sz: t, mat: 'rc_heavy', role: 'wall', anchored: true, losThicknessMm: 600, gx: 1, gy: 0, gz: 2 });
      this._el(s, { x: cx - 5.5, y: h * 0.5, z: cz, sx: t, sy: h, sz: 10.6, mat: 'rc_heavy', role: 'wall', anchored: true, losThicknessMm: 600, gx: 0, gy: 0, gz: 1 });
      this._el(s, { x: cx + 5.5, y: 0.95, z: cz, sx: t, sy: 1.9, sz: 10.6, mat: 'rc_heavy', role: 'wall', anchored: true, losThicknessMm: 600, gx: 2, gy: 0, gz: 1 });
      this._el(s, { x: cx + 5.5, y: 3.0, z: cz, sx: t, sy: 1.2, sz: 10.6, mat: 'rc_heavy', role: 'wall', losThicknessMm: 600, gx: 2, gy: 1, gz: 1 });
      this._el(s, { x: cx, y: 4.0, z: cz, sx: 12.2, sy: 0.85, sz: 12.2, mat: 'rc_heavy', role: 'roof', losThicknessMm: 600, gx: 1, gy: 2, gz: 1 });
      this._el(s, { x: cx - 1.5, y: 0.65, z: cz, sx: 1.6, sy: 1.2, sz: 2.0, mat: 'ammo', role: 'ammo', anchored: true, cookoffGroup: 'armor_pillbox', cookoffOrder: 1 });
    }

    _buildDragonsTeeth() {
      // 24 concrete tetrahedra along X[-246,-234], Z[110,210]
      const s = this._reg('armor_dragons_teeth', "Dragon's Teeth (24x)", 'armor', 'wall', { minX: -246, maxX: -234, minY: 0, maxY: 1.4, minZ: 110, maxZ: 210 });
      for (let i = 0; i < 12; i++) {
        const z = 114 + i * 8.4;
        this._el(s, { x: -242.5, y: 0.7, z, sx: 2.1, sy: 1.4, sz: 2.1, mat: 'concrete', role: 'wall', shape: 'cone', cylSegs: 4, anchored: true, ry: 0.785, gx: 0, gy: 0, gz: i });
        this._el(s, { x: -237.5, y: 0.7, z: z + 2.0, sx: 2.1, sy: 1.4, sz: 2.1, mat: 'concrete', role: 'wall', shape: 'cone', cylSegs: 4, anchored: true, ry: 0.785, gx: 1, gy: 0, gz: i });
      }
    }

    _buildAmmoRevetment(id, label, zone, cx, cz, w, d, crateCount) {
      const s = this._reg(id, label, zone, 'ammo_depot', { minX: cx - w * 0.5, maxX: cx + w * 0.5, minY: 0, maxY: 3.8, minZ: cz - d * 0.5, maxZ: cz + d * 0.5 });
      const h = zone === 'armor' ? 4.2 : 3.6;
      this._el(s, { x: cx, y: h * 0.5, z: cz - d * 0.5 + 0.5, sx: w, sy: h, sz: 0.9, mat: 'concrete', role: 'wall', anchored: true, gx: 1, gy: 0, gz: 0 });
      this._el(s, { x: cx, y: h * 0.5, z: cz + d * 0.5 - 0.5, sx: w, sy: h, sz: 0.9, mat: 'concrete', role: 'wall', anchored: true, gx: 1, gy: 0, gz: 2 });
      this._el(s, { x: cx + w * 0.5 - 0.5, y: h * 0.5, z: cz, sx: 0.9, sy: h, sz: d - 1.2, mat: 'concrete', role: 'wall', anchored: true, gx: 2, gy: 0, gz: 1 });
      const cols = 2, rows = Math.ceil(crateCount / 2);
      for (let i = 0; i < crateCount; i++) {
        const rx = ((i % cols) - 0.5) * (w * 0.28) - w * 0.08;
        const rz = (Math.floor(i / cols) - (rows - 1) * 0.5) * (d / (rows + 1));
        this._el(s, { x: cx + rx, y: 0.7, z: cz + rz, sx: 2.2, sy: 1.4, sz: 1.6, mat: 'ammo', role: 'ammo', anchored: true, cookoffGroup: id, cookoffOrder: i + 1 });
      }
    }

    // ==================== ZONE 3: BUNKER COMPOUND ====================

    _buildHescoWall(id, x0, x1, z0, z1, axis) {
      const s = this._reg(id, 'HESCO Bastion Wall', 'bunker', 'wall', { minX: x0, maxX: x1, minY: 0, maxY: 3.6, minZ: z0, maxZ: z1 });
      const isX = axis === 'x', len = isX ? (x1 - x0) : (z1 - z0);
      const count = Math.max(2, Math.round(len / 28)), seg = len / count;
      for (let i = 0; i < count; i++) {
        const p = (isX ? x0 : z0) + (i + 0.5) * seg;
        this._el(s, {
          x: isX ? p : (x0 + x1) * 0.5, y: 1.8, z: isX ? (z0 + z1) * 0.5 : p,
          sx: isX ? seg - 0.2 : (x1 - x0), sy: 3.6, sz: isX ? (z1 - z0) : seg - 0.2,
          mat: 'concrete', texKey: 'hesco', role: 'wall', anchored: true,
          repeatX: Math.max(1, seg / 4), repeatY: 1, gx: isX ? i : 0, gy: 0, gz: isX ? 0 : i,
        });
      }
    }

    _buildCommandTunnel() {
      // X[146,214] Z[144,176], underground -10..-2 m, 3.0 m RC burster slab, overburden 4.5 m, 3 vent shafts (+8 m)
      const s = this._reg('bunker_command_tunnel', 'Underground Command Tunnel', 'bunker', 'bunker', { minX: 146, maxX: 214, minY: -10, maxY: 8.0, minZ: 144, maxZ: 176 }, { undergroundDepthM: 10, bursterSlabM: 3.0, overburdenM: 4.5 });
      const cx = 180, cz = 160;
      const ug = { underground: true, bursterSlabM: 3.0, overburdenM: 4.5 };
      // 3.0 m RC burster slab (Y = -2.0 .. +1.0)
      this._el(s, Object.assign({ x: cx - 15, y: -0.5, z: cz, sx: 30, sy: 3.0, sz: 28, mat: 'rc_heavy', role: 'roof', anchored: true, losThicknessMm: 3000, gx: 0, gy: 1, gz: 1 }, ug));
      this._el(s, Object.assign({ x: cx + 15, y: -0.5, z: cz, sx: 30, sy: 3.0, sz: 28, mat: 'rc_heavy', role: 'roof', anchored: true, losThicknessMm: 3000, gx: 2, gy: 1, gz: 1 }, ug));
      // Subterranean chamber walls & floor (Y = -10 .. -2)
      this._el(s, Object.assign({ x: cx, y: -9.5, z: cz, sx: 58, sy: 1.0, sz: 26, mat: 'rc_heavy', role: 'slab', anchored: true, gx: 1, gy: -2, gz: 1 }, ug));
      this._el(s, Object.assign({ x: cx, y: -5.5, z: cz - 12.5, sx: 58, sy: 7.0, sz: 1.2, mat: 'rc_heavy', role: 'wall', anchored: true, gx: 1, gy: -1, gz: 0 }, ug));
      this._el(s, Object.assign({ x: cx, y: -5.5, z: cz + 12.5, sx: 58, sy: 7.0, sz: 1.2, mat: 'rc_heavy', role: 'wall', anchored: true, gx: 1, gy: -1, gz: 2 }, ug));
      this._el(s, Object.assign({ x: cx + 28.5, y: -5.5, z: cz, sx: 1.2, sy: 7.0, sz: 24, mat: 'rc_heavy', role: 'wall', anchored: true, gx: 2, gy: -1, gz: 1 }, ug));
      // West blast portal at ground level (X=148, Z=160)
      this._el(s, { x: 149, y: 2.2, z: cz, sx: 4.5, sy: 4.4, sz: 8.8, mat: 'rc_heavy', role: 'wall', anchored: true, losThicknessMm: 600, gx: 0, gy: 0, gz: 1 });
      this._el(s, { x: 146.6, y: 2.0, z: cz, sx: 0.55, sy: 4.0, sz: 4.6, mat: 'steel', role: 'door', anchored: true, losThicknessMm: 180, color: 0x3b444b, gx: 0, gy: 0, gz: 1 });
      // 3 reinforced surface vent shafts rising to Y = +8.0 m
      [162, 180, 198].forEach((vx, vi) => {
        this._el(s, { x: vx, y: 4.5, z: cz, sx: 2.6, sy: 7.0, sz: 2.6, mat: 'rc_heavy', role: 'column', anchored: true, gx: vi, gy: 2, gz: 1 });
        this._el(s, { x: vx, y: 8.1, z: cz, sx: 3.1, sy: 0.45, sz: 3.1, mat: 'steel', role: 'roof', gx: vi, gy: 3, gz: 1, color: 0x454d54 });
      });
    }

    _buildHAS() {
      // X[163,197] Z[228,252] H=10.0
      const s = this._reg('bunker_has', 'Hardened Aircraft Shelter', 'bunker', 'bunker', { minX: 163, maxX: 197, minY: 0, maxY: 10.0, minZ: 228, maxZ: 252 });
      const cx = 180, cz = 240, rIn = 8.4, rOut = 9.9, bayLen = 8.2;
      const ang = [0, Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.75, Math.PI];
      for (let b = 0; b < 4; b++) {
        const bx = cx - 1.5 * bayLen + b * bayLen;
        for (let a = 0; a < 4; a++) {
          const anc = a === 0 || a === 3;
          this._el(s, { x: bx, y: 0, z: cz, sx: bayLen, sy: rOut - rIn, sz: 5.5, geometry: createArchSegmentGeometry(bayLen - 0.14, rIn, rOut, ang[a], ang[a + 1], 5), mat: 'rc_heavy', role: anc ? 'wall' : 'roof', anchored: anc, losThicknessMm: 750, gx: b, gy: anc ? 0 : 1, gz: a, color: a === 1 || a === 2 ? 0x8b8a82 : 0x99958c });
        }
      }
      this._el(s, { x: cx + 16.4, y: 4.5, z: cz, sx: 1.0, sy: 9.0, sz: 17.5, mat: 'rc_heavy', role: 'wall', anchored: true, losThicknessMm: 600, gx: 4, gy: 0, gz: 1 });
      this._el(s, { x: cx - 16.4, y: 3.6, z: cz - 3.9, sx: 0.5, sy: 7.2, sz: 7.6, mat: 'steel', role: 'door', anchored: true, losThicknessMm: 180, color: 0x454d54 });
      this._el(s, { x: cx - 16.4, y: 3.6, z: cz + 3.9, sx: 0.5, sy: 7.2, sz: 7.6, mat: 'steel', role: 'door', anchored: true, losThicknessMm: 180, color: 0x454d54 });
    }

    _buildSamPad() {
      // Concrete pad + mobile 8x8 SAM/TEL at (118,236)
      const padS = this._reg('bunker_sam_pad_base', 'SAM Concrete Pad', 'bunker', 'wall', { minX: 106, maxX: 130, minY: 0, maxY: 0.5, minZ: 224, maxZ: 248 });
      this._el(padS, { x: 118, y: 0.2, z: 236, sx: 23.6, sy: 0.4, sz: 23.6, mat: 'concrete', role: 'slab', anchored: true });
      this._buildTargetVehicle('bunker_sam_pad', 'Mobile 8x8 SAM/TEL', 118, 236, 0, 'sam_tel', 0x5c6852, 6.5);
    }

    _buildRadar() {
      // X[252,272] Z[102,122] H=16.0
      const s = this._reg('bunker_radar', 'Radar Array & Control Shed', 'bunker', 'radar', { minX: 252, maxX: 272, minY: 0, maxY: 16.0, minZ: 102, maxZ: 122 });
      const cx = 262, cz = 112;
      this._el(s, { x: cx, y: 2.2, z: cz, sx: 11.4, sy: 4.4, sz: 11.4, mat: 'cmu', role: 'wall', anchored: true });
      this._el(s, { x: cx, y: 7.4, z: cz, sx: 4.2, sy: 6.2, sz: 4.2, mat: 'concrete', role: 'column', gy: 1 });
      const dg = new THREE.Group(); dg.position.set(cx, 12.2, cz);
      const hG = new THREE.CylinderGeometry(1.1, 1.3, 1.6, 10), pG = new THREE.BoxGeometry(8.6, 2.9, 0.4);
      this._ownedGeoms.push(hG, pG);
      dg.add(new THREE.Mesh(hG, this._mat('steel', { color: 0x4d545c })));
      const dish = new THREE.Mesh(pG, this._mat('steel', { color: 0xd9d8d0, roughness: 0.45 }));
      dish.position.set(0, 1.8, 0.6); dish.rotation.x = -0.22; dish.castShadow = true; dg.add(dish);
      this.group.add(dg);
      const dishEl = this._el(s, { x: cx, y: 12.5, z: cz, sx: 2.6, sy: 2.4, sz: 2.6, mat: 'steel', role: 'dish', hiddenProxy: true, gy: 2 });
      this.radarDish = { mesh: dg, element: dishEl };
    }

    _buildGuardTower(id, label, cx, cz) {
      const s = this._reg(id, label, 'bunker', 'building', { minX: cx - 4, maxX: cx + 4, minY: 0, maxY: 11.0, minZ: cz - 4, maxZ: cz + 4 });
      [[-2.8, -2.8], [2.8, -2.8], [-2.8, 2.8], [2.8, 2.8]].forEach((p, i) => {
        this._el(s, { x: cx + p[0], y: 3.4, z: cz + p[1], sx: 0.5, sy: 6.8, sz: 0.5, mat: 'steel', role: 'column', anchored: true, gx: i % 2, gy: 0, gz: Math.floor(i / 2) });
      });
      this._el(s, { x: cx, y: 6.95, z: cz, sx: 6.8, sy: 0.4, sz: 6.8, mat: 'concrete', role: 'slab', gx: 1, gy: 1, gz: 1 });
      this._el(s, { x: cx, y: 8.6, z: cz, sx: 5.4, sy: 2.8, sz: 5.4, mat: 'cmu', role: 'wall', gx: 1, gy: 2, gz: 1 });
      this._el(s, { x: cx, y: 10.6, z: cz, sx: 7.4, sy: 0.4, sz: 7.4, mat: 'steel', role: 'roof', gx: 1, gy: 3, gz: 1, color: 0x525a62 });
    }

    _buildFuelFarm() {
      // X[232,286] Z[154,206] H=8.5 — 4 fuel bladders + 2 vertical tanks + elevated cook-off pipeline
      const s = this._reg('bunker_fuel_farm', 'Fuel Bladder Farm & Pipeline', 'bunker', 'fuel_farm', { minX: 232, maxX: 286, minY: 0, maxY: 8.5, minZ: 154, maxZ: 206 });
      const cx = 259, cz = 180;
      this._el(s, { x: cx, y: 0.7, z: cz - 25.5, sx: 53, sy: 1.4, sz: 0.9, mat: 'concrete', role: 'wall', anchored: true });
      this._el(s, { x: cx, y: 0.7, z: cz + 25.5, sx: 53, sy: 1.4, sz: 0.9, mat: 'concrete', role: 'wall', anchored: true });
      this._el(s, { x: cx - 26.5, y: 0.7, z: cz, sx: 0.9, sy: 1.4, sz: 50, mat: 'concrete', role: 'wall', anchored: true });
      this._el(s, { x: cx + 26.5, y: 0.7, z: cz, sx: 0.9, sy: 1.4, sz: 50, mat: 'concrete', role: 'wall', anchored: true });
      // 4 fuel bladders
      [[-13, -12, 1], [-13, 12, 2], [4, -12, 3], [4, 12, 4]].forEach((b) => {
        this._el(s, { x: cx + b[0], y: 1.35, z: cz + b[1], sx: 11.5, sy: 2.4, sz: 8.8, mat: 'fuel', texKey: 'fuelTank', role: 'tank', anchored: true, flammable: true, cookoffGroup: 'bunker_fuel_farm', cookoffOrder: b[2], color: 0x7d745a });
      });
      // 2 vertical tanks
      [[-12, 5], [12, 6]].forEach((t) => {
        this._el(s, { x: cx + 18, y: 4.2, z: cz + t[0], sx: 9.2, sy: 8.4, sz: 9.2, mat: 'fuel', texKey: 'fuelTank', role: 'tank', shape: 'cylinder', cylSegs: 14, anchored: true, flammable: true, cookoffGroup: 'bunker_fuel_farm', cookoffOrder: t[1] });
      });
      // Elevated cook-off manifold pipeline
      this._el(s, { x: cx + 2, y: 2.6, z: cz, sx: 36, sy: 0.5, sz: 0.5, mat: 'steel', role: 'pipe', flammable: true, cookoffGroup: 'bunker_fuel_farm', cookoffOrder: 3, color: 0xd96e1e });
      this._el(s, { x: cx + 18, y: 2.6, z: cz, sx: 0.5, sy: 0.5, sz: 24, mat: 'steel', role: 'pipe', flammable: true, cookoffGroup: 'bunker_fuel_farm', cookoffOrder: 5, color: 0xd96e1e });
    }

    // ==================== ZONE 4: FOREST STRUCTURES ====================

    _buildWatchtower() {
      // X[152,160] Z[-160,-152] H=14.0 (timber fire-watch tower)
      const s = this._reg('forest_watchtower', 'Timber Fire Watchtower', 'forest', 'building', { minX: 152, maxX: 160, minY: 0, maxY: 14.0, minZ: -160, maxZ: -152 });
      const cx = 156, cz = -156;
      [[-3.1, -3.1], [3.1, -3.1], [-3.1, 3.1], [3.1, 3.1]].forEach((p, i) => {
        this._el(s, { x: cx + p[0], y: 5.0, z: cz + p[1], sx: 0.52, sy: 10.0, sz: 0.52, mat: 'timber', role: 'column', anchored: true, flammable: true, gx: i % 2, gy: 0, gz: Math.floor(i / 2) });
      });
      this._el(s, { x: cx, y: 10.2, z: cz, sx: 7.4, sy: 0.4, sz: 7.4, mat: 'timber', role: 'slab', flammable: true, gx: 1, gy: 1, gz: 1 });
      this._el(s, { x: cx, y: 11.9, z: cz, sx: 5.6, sy: 2.9, sz: 5.6, mat: 'timber', role: 'wall', flammable: true, gx: 1, gy: 2, gz: 1 });
      this._el(s, { x: cx, y: 13.7, z: cz, sx: 7.6, sy: 0.45, sz: 7.6, mat: 'timber', role: 'roof', flammable: true, gx: 1, gy: 3, gz: 1, color: 0x5c4230 });
    }

    _buildForestCabin() {
      this._buildHouse('forest_cabin', 'Timber Ranger Cabin', 'forest', 204, -156, 12, 10, 5.2, 1, 'timber', true);
    }

    // ==================== CONNECTIVITY / NEIGHBORS ====================

    _computeAllNeighbors() {
      const sIds = Object.keys(this.structures);
      for (let sIdx = 0; sIdx < sIds.length; sIdx++) {
        const s = this.structures[sIds[sIdx]], ids = s.elements;
        const tol = (s.kind === 'bridge' || s.kind === 'bunker' || s.kind === 'fuel_farm') ? 1.8 : 0.85;
        for (let i = 0; i < ids.length; i++) {
          const a = this.elements[ids[i]];
          for (let j = i + 1; j < ids.length; j++) {
            const b = this.elements[ids[j]];
            if (Math.abs(a.pos.x - b.pos.x) <= (a.size.x + b.size.x) * 0.5 + tol &&
                Math.abs(a.pos.y - b.pos.y) <= (a.size.y + b.size.y) * 0.5 + tol &&
                Math.abs(a.pos.z - b.pos.z) <= (a.size.z + b.size.z) * 0.5 + tol) {
              a.neighbors.push(b.id); b.neighbors.push(a.id);
            }
          }
        }
        // BFS verify every element reaches an anchored element
        const visited = new Set(), q = [];
        for (let i = 0; i < ids.length; i++) {
          const el = this.elements[ids[i]];
          if (el.anchored) { visited.add(el.id); q.push(el.id); }
        }
        for (let qi = 0; qi < q.length; qi++) {
          const cur = this.elements[q[qi]];
          for (let k = 0; k < cur.neighbors.length; k++) {
            const nb = cur.neighbors[k];
            if (!visited.has(nb)) { visited.add(nb); q.push(nb); }
          }
        }
        for (let i = 0; i < ids.length; i++) {
          const el = this.elements[ids[i]];
          if (visited.has(el.id) || visited.size === 0) continue;
          let bestId = -1, bestD2 = Infinity;
          visited.forEach((vid) => {
            const v = this.elements[vid];
            const d2 = (el.pos.x - v.pos.x) ** 2 + (el.pos.y - v.pos.y) ** 2 + (el.pos.z - v.pos.z) ** 2;
            if (d2 < bestD2) { bestD2 = d2; bestId = vid; }
          });
          if (bestId >= 0) {
            const tgt = this.elements[bestId];
            el.neighbors.push(tgt.id); tgt.neighbors.push(el.id); visited.add(el.id);
          }
        }
      }
    }

    // ==================== PUBLIC API ====================

    getTargetVehicles() { return this.targetVehicles; }

    resetVehicles() {
      for (let i = 0; i < this.targetVehicles.length; i++) {
        const tv = this.targetVehicles[i];
        tv.hp = 1.0; tv.alive = true; tv.destroyed = false; tv.turretTossed = false; tv.burning = false;
        if (tv._bodyMat) tv._bodyMat.color.copy(tv.baseColor);
        if (tv.hullGroup) { tv.hullGroup.visible = true; tv.hullGroup.position.set(tv.x, 0, tv.z); tv.hullGroup.rotation.set(0, tv.yawRad, 0); }
        if (tv.turretGroup) {
          tv.turretGroup.visible = true;
          tv.turretGroup.position.set(tv._initTurretPos.x, tv._initTurretPos.y, tv._initTurretPos.z);
          tv.turretGroup.rotation.set(0, tv.yawRad, 0);
        }
      }
      for (let i = 0; i < this.civVehicles.length; i++) {
        const v = this.civVehicles[i];
        v.x = v._ix; v.y = v._iy; v.z = v._iz;
        v.vx = 0; v.vy = 0; v.vz = 0;
        v.rx = 0; v.ry = v._ir; v.rz = 0;
        v.avx = 0; v.avy = 0; v.avz = 0;
        v.hp = 1.0; v.crushed = false; v.charred = false; v.glassBroken = false;
        v.burning = false; v.cookedOff = false; v.settled = true; v.active = false;
      }
      this.updateCivVehicleInstances();
    }

    setHeatmap(enabled) {
      this.heatmapEnabled = !!enabled;
      for (let i = 0; i < this.elements.length; i++) this.updateElementVisual(this.elements[i], this.heatmapEnabled);
    }

    updateElementVisual(elem, heatmapEnabled) {
      if (!elem || !elem.mesh) return;
      if (!elem.alive) { elem.mesh.visible = false; return; }
      const hm = heatmapEnabled !== undefined ? heatmapEnabled : this.heatmapEnabled;
      const mat = elem.mesh.material, hp = Math.max(0, Math.min(1, elem.hp));
      if (hm) {
        if (elem.underground) {
          elem.mesh.visible = true;
          mat.color.copy(hp > 0.5 ? C_XRAY : C_CRIT);
          mat.transparent = true; mat.opacity = 0.65;
        } else if (!elem._hiddenProxy) {
          mat.color.copy(hp > 0.66 ? C_INTACT : hp > 0.33 ? C_DMG : C_CRIT);
          const clad = elem.role === 'wall' || elem.role === 'roof' || elem.role === 'glass';
          if (clad && elem.mat !== 'rha') { mat.transparent = true; mat.opacity = elem.role === 'glass' ? 0.25 : 0.42; }
          else { mat.transparent = elem._baseTransparent; mat.opacity = elem._baseOpacity; }
        }
      } else {
        if (elem._hiddenProxy) { elem.mesh.visible = false; return; }
        elem.mesh.visible = true;
        mat.color.copy(elem.burning ? new THREE.Color(0xff5a18) : elem.baseColor).lerp(C_CHAR, (1 - hp) * 0.65);
        mat.transparent = elem._baseTransparent;
        mat.opacity = elem._baseOpacity;
      }
      mat.needsUpdate = true;
    }

    update(dt, blackout) {
      this.elapsed += dt || 0;
      if (blackout !== undefined && blackout !== this.blackout) {
        this.blackout = !!blackout;
        for (let i = 0; i < this.litWindowElements.length; i++) {
          const el = this.litWindowElements[i];
          if (el.mesh && el.mesh.material && el.mesh.material.emissive) el.mesh.material.emissiveIntensity = this.blackout ? 0.0 : el._baseEmissiveIntensity;
        }
        for (let i = 0; i < this.arcMeshes.length; i++) {
          const a = this.arcMeshes[i];
          if (a.mesh && a.mesh.material) a.mesh.material.emissiveIntensity = this.blackout ? 0.0 : 1.8;
        }
      }
      if (this.radarDish && this.radarDish.mesh) {
        const alive = !this.radarDish.element || this.radarDish.element.alive;
        this.radarDish.mesh.visible = alive;
        if (alive) this.radarDish.mesh.rotation.y += (dt || 0) * 0.72;
      }
      if (!this.blackout) {
        const hum = 1.4 + 0.45 * Math.sin(this.elapsed * 12.0);
        for (let i = 0; i < this.arcMeshes.length; i++) {
          if (this.arcMeshes[i].alive && this.arcMeshes[i].mesh.material) this.arcMeshes[i].mesh.material.emissiveIntensity = hum;
        }
      }
    }

    reset() {
      this.blackout = false;
      for (let i = 0; i < this.elements.length; i++) {
        const el = this.elements[i];
        el.hp = 1.0; el.alive = true; el.burning = false; el.burnTimer = 0;
        el.pos.x = el._initPos.x; el.pos.y = el._initPos.y; el.pos.z = el._initPos.z;
        el.mesh.position.set(el._initPos.x, el._initPos.y, el._initPos.z);
        el.mesh.rotation.set(el._initRot.x, el._initRot.y, el._initRot.z);
        el.mesh.scale.set(el._initScale.x, el._initScale.y, el._initScale.z);
        el.mesh.visible = !el._hiddenProxy;
        if (el.mesh.material && el.mesh.material.emissive) {
          el.mesh.material.emissive.copy(el._baseEmissive);
          el.mesh.material.emissiveIntensity = el._baseEmissiveIntensity;
        }
        this.updateElementVisual(el, this.heatmapEnabled);
      }
      Object.keys(this.structures).forEach((k) => {
        const s = this.structures[k];
        s.aliveCount = s.initialCount; s.collapsed = false; s.collapseBonus = false;
      });
      if (this.turret) this.turret.setAim(0, 0);
      if (this.radarDish && this.radarDish.mesh) { this.radarDish.mesh.visible = true; this.radarDish.mesh.rotation.y = 0; }
      this.resetVehicles();
    }

    dispose() {
      if (this.group && this.scene) this.scene.remove(this.group);
      for (let i = 0; i < this._ownedGeoms.length; i++) this._ownedGeoms[i].dispose();
      for (let i = 0; i < this._ownedMats.length; i++) this._ownedMats[i].dispose();
      this._ownedGeoms = []; this._ownedMats = []; this._cylCache = {};
      this.elements = []; this.structures = {}; this.targetVehicles = []; this.civVehicles = [];
      this._vehicleRayMeshes = []; this.litWindowElements = []; this.arcMeshes = [];
    }

    getRaycastMeshes() {
      const out = [];
      for (let i = 0; i < this.elements.length; i++) {
        const el = this.elements[i];
        if (el.alive && el.mesh && el.mesh.visible) out.push(el.mesh);
      }
      for (let i = 0; i < this._vehicleRayMeshes.length; i++) {
        const m = this._vehicleRayMeshes[i];
        if (m.visible && (!m.parent || m.parent.visible)) out.push(m);
      }
      return out;
    }

    getStructureStates() {
      const out = {};
      const ks = Object.keys(this.structures);
      for (let i = 0; i < ks.length; i++) {
        const id = ks[i], s = this.structures[id];
        let alive = 0;
        for (let j = 0; j < s.elements.length; j++) if (this.elements[s.elements[j]].alive) alive += 1;
        s.aliveCount = alive;
        const total = s.initialCount || s.elements.length || 1;
        out[id] = { alive, total, pctDestroyed: Math.round(((total - alive) / total) * 1000) / 10, collapsed: !!s.collapsed, zone: s.zone, kind: s.kind, bounds: s.bounds };
      }
      return out;
    }
  }

  BZ.Buildings = Buildings;
})();
