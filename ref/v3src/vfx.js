(function () {
  'use strict';

  const BZ = (window.BZ = window.BZ || {});
  const THREE = window.__BZ_THREE__;

  const CAPS = {
    high: { fire: 120, smoke: 330, shards: 160, embers: 120, debris: 120, decals: 32, lights: 2, shockwaves: 12, nukes: 4 },
    perf: { fire: 55, smoke: 145, shards: 70, embers: 50, debris: 50, decals: 16, lights: 1, shockwaves: 6, nukes: 2 }
  };

  const MAX_FIRE = 120, MAX_SMOKE = 330, MAX_SHARDS = 160, MAX_EMBERS = 120;
  const MAX_DEBRIS = 120, MAX_DECALS = 32, MAX_TRACERS = 64, MAX_SW = 12;
  const MAX_NUKES = 4, MAX_AEROSOL = 4, MAX_SPALL = 12, MAX_WP = 32, MAX_LIGHTS = 2;
  const RING_SEGS = 96, DECAL_SEGS = 6, PI2 = Math.PI * 2;

  const rnd = Math.random, cos = Math.cos, sin = Math.sin, pow = Math.pow, hypot = Math.hypot;
  const toLin = (c) => BZ.srgbToLinear ? BZ.srgbToLinear(c) : pow(c < 0 ? 0 : c > 1 ? 1 : c, 2.2);
  const setSrgb = (r, g, b, out) => out.setRGB(toLin(r), toLin(g), toLin(b));
  const setHexLin = (h, out) => out.setRGB(toLin(((h >> 16) & 255) / 255), toLin(((h >> 8) & 255) / 255), toLin((h & 255) / 255));
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

  function mkGeo(pos, nrm, uv, idx, col) {
    const g = new THREE.BufferGeometry();
    g._setAttr('position', new THREE.BufferAttribute(pos, 3));
    if (nrm) g._setAttr('normal', new THREE.BufferAttribute(nrm, 3));
    if (uv) g._setAttr('uv', new THREE.BufferAttribute(uv, 2));
    if (col) g._setAttr('color', new THREE.BufferAttribute(col, 3));
    if (idx) g.setIndex(new THREE.BufferAttribute(idx, 1));
    else g.computeVertexNormals();
    return g;
  }

  function gridIdx(rs, hs, flip) {
    const idx = new Uint16Array(rs * hs * 6), st = rs + 1;
    let ii = 0;
    for (let j = 0; j < hs; j++) {
      for (let i = 0; i < rs; i++) {
        const a = j * st + i, b = a + 1, c = a + st, d = c + 1;
        idx[ii] = a;
        idx[ii + 1] = flip ? b : c;
        idx[ii + 2] = flip ? c : b;
        idx[ii + 3] = b;
        idx[ii + 4] = flip ? d : c;
        idx[ii + 5] = flip ? c : d;
        ii += 6;
      }
    }
    return idx;
  }

  // Unit hemisphere y in [0,1], outward CCW
  function buildDomeGeo(rs, hs) {
    const vc = (hs + 1) * (rs + 1);
    const pos = new Float32Array(vc * 3), nrm = new Float32Array(vc * 3);
    const uv = new Float32Array(vc * 2), col = new Float32Array(vc * 3);
    let vi = 0, ui = 0;
    for (let j = 0; j <= hs; j++) {
      const v = j / hs, phi = v * Math.PI * 0.5, sp = sin(phi), cp = cos(phi);
      for (let i = 0; i <= rs; i++) {
        const u = i / rs, th = u * PI2, x = sp * cos(th), z = sp * sin(th), sh = toLin(0.85 + 0.15 * cp);
        pos[vi] = nrm[vi] = x; pos[vi + 1] = nrm[vi + 1] = cp; pos[vi + 2] = nrm[vi + 2] = z;
        col[vi] = col[vi + 1] = col[vi + 2] = sh;
        uv[ui] = u; uv[ui + 1] = v;
        vi += 3; ui += 2;
      }
    }
    return mkGeo(pos, nrm, uv, gridIdx(rs, hs, true), col);
  }

  // Open vertical cylinder skirt r=1, y in [0,1], outward CCW
  function buildSkirtGeo(rs) {
    const vc = (rs + 1) * 2;
    const pos = new Float32Array(vc * 3), nrm = new Float32Array(vc * 3), uv = new Float32Array(vc * 2);
    let vi = 0, ui = 0;
    for (let i = 0; i <= rs; i++) {
      const u = i / rs, th = u * PI2, x = cos(th), z = sin(th);
      for (let y = 0; y <= 1; y++) {
        pos[vi] = nrm[vi] = x; pos[vi + 1] = y; pos[vi + 2] = nrm[vi + 2] = z;
        uv[ui] = u; uv[ui + 1] = y; vi += 3; ui += 2;
      }
    }
    const idx = new Uint16Array(rs * 6);
    for (let i = 0; i < rs; i++) {
      const b0 = i * 2, t0 = b0 + 1, b1 = b0 + 2, t1 = b0 + 3, ii = i * 6;
      idx[ii] = b0; idx[ii + 1] = t0; idx[ii + 2] = b1;
      idx[ii + 3] = t0; idx[ii + 4] = t1; idx[ii + 5] = b1;
    }
    return mkGeo(pos, nrm, uv, idx);
  }

  // Flat horizontal ring ribbon y=0, upward CCW (+Y)
  function buildRingGeo(rs, r0, r1) {
    const vc = (rs + 1) * 2;
    const pos = new Float32Array(vc * 3), nrm = new Float32Array(vc * 3), uv = new Float32Array(vc * 2);
    let vi = 0, ui = 0;
    for (let i = 0; i <= rs; i++) {
      const u = i / rs, th = u * PI2, c = cos(th), s = sin(th);
      for (let k = 0; k < 2; k++) {
        const rr = k ? r1 : r0;
        pos[vi] = c * rr; pos[vi + 1] = 0; pos[vi + 2] = s * rr;
        nrm[vi + 1] = 1; uv[ui] = u; uv[ui + 1] = k; vi += 3; ui += 2;
      }
    }
    const idx = new Uint16Array(rs * 6);
    for (let i = 0; i < rs; i++) {
      const A = i * 2, B = A + 1, D = A + 2, C = A + 3, ii = i * 6;
      idx[ii] = A; idx[ii + 1] = C; idx[ii + 2] = B;
      idx[ii + 3] = A; idx[ii + 4] = D; idx[ii + 5] = C;
    }
    return mkGeo(pos, nrm, uv, idx);
  }

  // Parametric flattened toroidal mushroom cap, outward CCW
  function buildTorusCapGeo(us, vs, R, r, sy) {
    const vc = (us + 1) * (vs + 1);
    const pos = new Float32Array(vc * 3), nrm = new Float32Array(vc * 3), uv = new Float32Array(vc * 2);
    let vi = 0, ui = 0;
    for (let j = 0; j <= vs; j++) {
      const v = j / vs, phi = v * PI2, cp = cos(phi), sp = sin(phi), rad = R + r * cp;
      for (let i = 0; i <= us; i++) {
        const u = i / us, th = u * PI2, ct = cos(th), st = sin(th);
        pos[vi] = rad * ct; pos[vi + 1] = r * sp * sy; pos[vi + 2] = rad * st;
        const nx = cp * ct, ny = sp / sy, nz = cp * st, nl = hypot(nx, ny, nz) || 1;
        nrm[vi] = nx / nl; nrm[vi + 1] = ny / nl; nrm[vi + 2] = nz / nl;
        uv[ui] = u; uv[ui + 1] = v; vi += 3; ui += 2;
      }
    }
    return mkGeo(pos, nrm, uv, gridIdx(us, vs, false));
  }

  // Flared-base tapered mushroom stem y in [0,1], outward CCW
  function buildStemGeo(rs, hs) {
    const rf = (t) => 0.56 + 1.15 * pow(1 - t, 2.8) + 0.42 * pow(t, 2.4);
    const vc = (hs + 1) * (rs + 1);
    const pos = new Float32Array(vc * 3), nrm = new Float32Array(vc * 3), uv = new Float32Array(vc * 2);
    let vi = 0, ui = 0;
    for (let j = 0; j <= hs; j++) {
      const t = j / hs, r = rf(t), t0 = Math.max(0, t - 0.01), t1 = Math.min(1, t + 0.01);
      const dr = (rf(t1) - rf(t0)) / (t1 - t0), nl = hypot(1, -dr) || 1;
      for (let i = 0; i <= rs; i++) {
        const u = i / rs, th = u * PI2, ct = cos(th), st = sin(th);
        pos[vi] = r * ct; pos[vi + 1] = t; pos[vi + 2] = r * st;
        nrm[vi] = ct / nl; nrm[vi + 1] = -dr / nl; nrm[vi + 2] = st / nl;
        uv[ui] = u; uv[ui + 1] = t; vi += 3; ui += 2;
      }
    }
    return mkGeo(pos, nrm, uv, gridIdx(rs, hs, false));
  }

  function buildGlassShardGeo() {
    const v = [[-.22, .03, -.14], [.24, .03, -.05], [-.04, .03, .25], [-.22, -.03, -.14], [.24, -.03, -.05], [-.04, -.03, .25]];
    const tr = [0, 2, 1, 3, 4, 5, 0, 1, 4, 0, 4, 3, 1, 2, 5, 1, 5, 4, 2, 0, 3, 2, 3, 5];
    const pos = new Float32Array(tr.length * 3), col = new Float32Array(tr.length * 3);
    for (let i = 0; i < tr.length; i++) {
      const p = v[tr[i]], br = i < 3 ? 0.96 : i < 6 ? 0.72 : 0.85, k = i * 3;
      pos[k] = p[0]; pos[k + 1] = p[1]; pos[k + 2] = p[2];
      col[k] = toLin(0.78 * br); col[k + 1] = toLin(0.92 * br); col[k + 2] = toLin(br);
    }
    return mkGeo(pos, null, null, null, col);
  }

  function buildSpallConeGeo(rs) {
    const pos = new Float32Array(rs * 9), uv = new Float32Array(rs * 6), col = new Float32Array(rs * 9);
    const cA = [toLin(1), toLin(0.92), toLin(0.55)], cB = [toLin(1), toLin(0.32), toLin(0.06)];
    let vi = 0, ui = 0;
    for (let i = 0; i < rs; i++) {
      const u0 = i / rs, u1 = (i + 1) / rs, a0 = u0 * PI2, a1 = u1 * PI2;
      pos[vi + 3] = cos(a1); pos[vi + 4] = sin(a1); pos[vi + 5] = 1;
      pos[vi + 6] = cos(a0); pos[vi + 7] = sin(a0); pos[vi + 8] = 1;
      uv[ui] = (u0 + u1) * 0.5; uv[ui + 2] = u1; uv[ui + 3] = 1; uv[ui + 4] = u0; uv[ui + 5] = 1;
      for (let c = 0; c < 3; c++) { col[vi + c] = cA[c]; col[vi + 3 + c] = col[vi + 6 + c] = cB[c]; }
      vi += 9; ui += 6;
    }
    return mkGeo(pos, null, uv, null, col);
  }

  function makeDecalTex(glass) {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const ctx = c.getContext && c.getContext('2d'); if (!ctx) return null;
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    const stops = glass
      ? [[0, 'rgba(255,215,115,.95)'], [.28, 'rgba(135,195,115,.85)'], [.58, 'rgba(42,50,38,.72)'], [.84, 'rgba(22,20,18,.42)'], [1, 'rgba(0,0,0,0)']]
      : [[0, 'rgba(10,9,8,.92)'], [.36, 'rgba(22,19,16,.78)'], [.7, 'rgba(34,29,24,.38)'], [1, 'rgba(0,0,0,0)']];
    stops.forEach((s) => g.addColorStop(s[0], s[1]));
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    ctx.save(); ctx.translate(64, 64);
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * PI2 + ((i * 0.37) % 0.25), r0 = 10 + (i % 5) * 4, r1 = 46 + (i % 4) * 5;
      ctx.strokeStyle = glass ? 'rgba(95,120,78,.28)' : 'rgba(12,10,8,.42)';
      ctx.lineWidth = 1.5 + (i % 3);
      ctx.beginPath(); ctx.moveTo(cos(a) * r0, sin(a) * r0); ctx.lineTo(cos(a) * r1, sin(a) * r1); ctx.stroke();
    }
    ctx.restore();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true;
    return tex;
  }

  const VS = 'varying vec2 vUv;varying vec3 vN,vV;varying float vY;void main(){vUv=uv;vY=position.y;vec4 wp=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);vV=normalize(cameraPosition-wp.xyz);gl_Position=projectionMatrix*viewMatrix*wp;}';
  const mkSh = (uni, fs, side) => new THREE.ShaderMaterial({
    uniforms: uni, vertexShader: VS, fragmentShader: fs,
    transparent: true, depthWrite: false, side: side || THREE.FrontSide
  });
  const mkDomeMat = () => mkSh({ uOpacity: { value: 0 }, uColor: { value: new THREE.Color(.88, .94, 1) }, uEdgeColor: { value: new THREE.Color(1, .96, .85) } },
    'uniform float uOpacity;uniform vec3 uColor,uEdgeColor;varying vec3 vN,vV;varying float vY;void main(){float f=pow(clamp(1.-abs(dot(normalize(vN),normalize(vV))),0.,1.),2.2);float a=uOpacity*(.09+f*.82+smoothstep(.35,0.,vY)*.18);gl_FragColor=vec4(mix(uColor,uEdgeColor,f*.75),clamp(a,0.,.88));}');
  const mkSkirtMat = () => mkSh({ uOpacity: { value: 0 }, uBaseColor: { value: new THREE.Color(.68, .59, .48) }, uTripleColor: { value: new THREE.Color(1, .9, .68) } },
    'uniform float uOpacity;uniform vec3 uBaseColor,uTripleColor;varying vec2 vUv;varying vec3 vN,vV;void main(){float f=pow(clamp(1.-abs(dot(normalize(vN),normalize(vV))),0.,1.),1.6);float tb=smoothstep(.84,.97,vUv.y);vec3 c=mix(uBaseColor,uTripleColor,clamp(tb*.95+f*.25,0.,1.));gl_FragColor=vec4(c,clamp(uOpacity*(.2+f*.45+tb*.55+smoothstep(.35,0.,vUv.y)*.55),0.,.85));}', THREE.DoubleSide);
  const mkFbMat = () => mkSh({ uOpacity: { value: 0 }, uTemp: { value: 1 }, uTime: { value: 0 } },
    'uniform float uOpacity,uTemp,uTime;varying vec2 vUv;varying vec3 vN,vV;void main(){float d=clamp(abs(dot(normalize(vN),normalize(vV))),0.,1.);float sw=.5+.5*sin(vUv.x*25.13+uTime*4.+sin(vUv.y*12.56-uTime*3.));vec3 c=mix(vec3(.75,.16,.02),vec3(1,.68,.18),clamp(uTemp*1.25+d*.35,0.,1.));c=mix(c,vec3(1,.99,.92),clamp(pow(d,1.4)*uTemp*1.35+sw*.18*uTemp,0.,1.));gl_FragColor=vec4(c,clamp(uOpacity*(.65+.35*pow(d,.6)),0.,.98));}');
  const mkCapMat = () => mkSh({ uOpacity: { value: 0 }, uGlow: { value: 1 }, uTime: { value: 0 } },
    'uniform float uOpacity,uGlow,uTime;varying vec2 vUv;varying vec3 vN,vV;void main(){vec3 n=normalize(vN);float rl=.5+.5*sin(vUv.y*18.84-uTime*2.8+sin(vUv.x*12.56)*1.4);float bn=.5+.5*cos(vUv.x*31.41+rl*2.2);vec3 a=mix(vec3(.28,.25,.22),vec3(.82,.77,.71),(.52+.48*clamp(n.y*.8+n.x*.35,0.,1.))*(.72+.28*rl));vec3 c=mix(a,mix(vec3(.95,.38,.06),vec3(1,.88,.52),uGlow),clamp(smoothstep(.2,-.75,n.y)*(.55+.45*bn)*uGlow*.95,0.,.95));gl_FragColor=vec4(c,clamp(uOpacity*(.78+.22*abs(dot(n,normalize(vV)))),0.,.95));}');
  const mkStemMat = () => mkSh({ uOpacity: { value: 0 }, uGlow: { value: .6 }, uTime: { value: 0 } },
    'uniform float uOpacity,uGlow,uTime;varying vec2 vUv;void main(){float st=.5+.5*sin(vUv.x*25.13+sin(vUv.y*10.-uTime*3.5));vec3 c=mix(vec3(.32,.27,.21),vec3(.56,.51,.46),smoothstep(0.,.65,vUv.y)*(.65+.35*st));c=mix(c,vec3(1,.62,.18),clamp(smoothstep(.35,.95,vUv.y)*uGlow*(.4+.6*st)*.7,0.,.75));gl_FragColor=vec4(c,clamp(uOpacity*(.72+.24*st)*(1.-.25*smoothstep(0.,.1,vUv.y)),0.,.92));}', THREE.DoubleSide);
  const mkWilsonMat = () => mkSh({ uOpacity: { value: 0 } },
    'uniform float uOpacity;varying vec3 vN,vV;varying float vY;void main(){float f=pow(clamp(1.-abs(dot(normalize(vN),normalize(vV))),0.,1.),1.4);float a=uOpacity*(.24+f*.62)*smoothstep(.05,.45,vY)*smoothstep(.98,.55,vY);gl_FragColor=vec4(.96,.98,1.,clamp(a,0.,.78));}', THREE.DoubleSide);

  function VFX(scene, world, quality) {
    this.scene = scene;
    this.world = world;
    this.quality = quality === 'perf' ? 'perf' : 'high';
    this.caps = CAPS[this.quality];
    this.group = new THREE.Group();
    this.group.name = 'bz_vfx_group';
    this.scene.add(this.group);

    this._obj = new THREE.Object3D();
    this._col = new THREE.Color();
    this._vA = new THREE.Vector3();
    this._q = new THREE.Quaternion();
    this._zAxis = new THREE.Vector3(0, 0, 1);

    this._initLights();
    this._initShockwaves();
    this._initNukes();
    this._initDecals();
    this._initAerosols();
    this._initSpallCones();
    this._initPools();
    this._initContourRings();

    this.wpWedges = [];
    this.ringCacheKey = '';
  }

  VFX.prototype._groundY = function (x, z) {
    return (this.world && this.world.getTerrainHeight) ? this.world.getTerrainHeight(x, z) : 0;
  };

  VFX.prototype._initLights = function () {
    this.lights = Array.from({ length: MAX_LIGHTS }, () => {
      const light = new THREE.PointLight(0xffcf88, 0, 260, 1.6);
      light.position.set(0, -100, 0);
      this.group.add(light);
      return { light, active: false, age: 0, duration: 0.4, peak: 0 };
    });
  };

  VFX.prototype._initShockwaves = function () {
    this.domeGeo = buildDomeGeo(32, 16);
    this.skirtGeo = buildSkirtGeo(36);
    this.dustRingGeo = buildRingGeo(48, 0.78, 1.0);
    this.shockwaves = Array.from({ length: MAX_SW }, () => {
      const domeMat = mkDomeMat(), skirtMat = mkSkirtMat();
      const dustMat = new THREE.MeshBasicMaterial({ color: 0xc9b89c, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
      const domeMesh = new THREE.Mesh(this.domeGeo, domeMat);
      const skirtMesh = new THREE.Mesh(this.skirtGeo, skirtMat);
      const dustMesh = new THREE.Mesh(this.dustRingGeo, dustMat);
      domeMesh.visible = skirtMesh.visible = dustMesh.visible = false;
      domeMesh.renderOrder = 6; skirtMesh.renderOrder = 7; dustMesh.renderOrder = 5;
      this.group.add(domeMesh, skirtMesh, dustMesh);
      return { active: false, age: 0, duration: 1, x: 0, y: 0, z: 0, groundY: 0, hob: 0, maxRadius: 30, isAirburst: false, isThermobaric: false, domeMesh, domeMat, skirtMesh, skirtMat, dustMesh, dustMat };
    });
  };

  VFX.prototype._initNukes = function () {
    this.fbGeo = new THREE.SphereGeometry(1, 24, 18);
    this.torusCapGeo = buildTorusCapGeo(36, 18, 1.0, 0.62, 0.72);
    this.collarGeo = buildTorusCapGeo(28, 10, 1.0, 0.24, 0.55);
    this.stemGeo = buildStemGeo(28, 14);
    this.thermalRingGeo = buildRingGeo(64, 0.72, 1.0);
    this.craterGlowGeo = new THREE.RingGeometry(0.01, 1.0, 32);
    this.craterGlowGeo.rotateX(-Math.PI * 0.5);
    this.nukes = Array.from({ length: MAX_NUKES }, () => {
      const g = new THREE.Group(); g.visible = false; this.group.add(g);
      const mkM = (geo, mat, ord) => { const m = new THREE.Mesh(geo, mat); m.renderOrder = ord; g.add(m); return m; };
      const fbMat = mkFbMat(), capMat = mkCapMat(), collarMat = mkWilsonMat(), stemMat = mkStemMat(), wilsonMat = mkWilsonMat();
      const thRingMat = new THREE.MeshBasicMaterial({ color: 0xfff0c4, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      const glowMat = new THREE.MeshBasicMaterial({ color: 0xffaa38, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      return {
        active: false, age: 0, duration: 24, x: 0, y: 0, z: 0, groundY: 0, hob: 0, yieldKt: 0.3,
        fbR: 30, maxCapR: 60, maxStemH: 140, thMaxR: 600, t1: 0.04, tMin: 0.1, t2: 0.42, craterR: 0, glassed: false, group: g,
        fbMesh: mkM(this.fbGeo, fbMat, 10), fbMat, capMesh: mkM(this.torusCapGeo, capMat, 7), capMat,
        collarMesh: mkM(this.collarGeo, collarMat, 8), collarMat, stemMesh: mkM(this.stemGeo, stemMat, 6), stemMat,
        wilsonMesh: mkM(this.domeGeo, wilsonMat, 9), wilsonMat, thRingMesh: mkM(this.thermalRingGeo, thRingMat, 8), thRingMat,
        glowMesh: mkM(this.craterGlowGeo, glowMat, 4), glowMat
      };
    });
  };

  VFX.prototype._initDecals = function () {
    this.scorchTex = makeDecalTex(false);
    this.glassTex = makeDecalTex(true);
    this._decalCursor = 0;
    this.decals = Array.from({ length: MAX_DECALS }, () => {
      const geo = new THREE.PlaneGeometry(2, 2, DECAL_SEGS, DECAL_SEGS);
      geo.rotateX(-Math.PI * 0.5);
      const mat = new THREE.MeshBasicMaterial({ map: this.scorchTex, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false; mesh.renderOrder = 2; mesh.frustumCulled = false;
      this.group.add(mesh);
      return { active: false, age: 0, isGlassed: false, baseOpacity: 0.85, mesh, geo, mat };
    });
  };

  VFX.prototype._initAerosols = function () {
    this.aerosolGeo = new THREE.SphereGeometry(1, 20, 14);
    this.aerosols = Array.from({ length: MAX_AEROSOL }, () => {
      const mat = new THREE.MeshBasicMaterial({ color: 0xe6e0d4, transparent: true, opacity: 0, depthWrite: false });
      const mesh = new THREE.Mesh(this.aerosolGeo, mat);
      mesh.visible = false; mesh.renderOrder = 4; this.group.add(mesh);
      return { active: false, age: 0, duration: 0.7, maxRadius: 24, mesh, mat };
    });
  };

  VFX.prototype._initSpallCones = function () {
    this.spallGeo = buildSpallConeGeo(18);
    this.spalls = Array.from({ length: MAX_SPALL }, () => {
      const mat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(this.spallGeo, mat);
      mesh.visible = false; mesh.renderOrder = 8; this.group.add(mesh);
      return { active: false, age: 0, duration: 0.22, length: 4, radius: 1.5, mesh, mat };
    });
  };

  VFX.prototype._initPools = function () {
    const mk = (geo, mat, max, ord) => {
      const m = new THREE.InstancedMesh(geo, mat, max);
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.count = 0; m.frustumCulled = false; if (ord) m.renderOrder = ord;
      this.group.add(m); return m;
    };
    const mkA = (n, fn) => Array.from({ length: n }, fn);
    this.fireMesh = mk(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.92, depthWrite: false }), MAX_FIRE, 5);
    this.fireParticles = mkA(MAX_FIRE, () => ({ active: false }));
    this.smokeMesh = mk(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.78, depthWrite: false }), MAX_SMOKE, 3);
    this.smokeParticles = mkA(MAX_SMOKE, () => ({ active: false }));
    this.shardMesh = mk(buildGlassShardGeo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.15, metalness: 0.35, transparent: true, opacity: 0.8 }), MAX_SHARDS, 0);
    this.shards = mkA(MAX_SHARDS, () => ({ active: false }));
    this.emberMesh = mk(new THREE.OctahedronGeometry(0.14, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), MAX_EMBERS, 0);
    this.embers = mkA(MAX_EMBERS, () => ({ active: false }));
    this.debrisMesh = mk(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88, metalness: 0.08 }), MAX_DEBRIS, 0);
    this.debris = mkA(MAX_DEBRIS, () => ({ active: false }));
    this.tracerMesh = mk(new THREE.BoxGeometry(0.11, 0.11, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, depthWrite: false }), MAX_TRACERS, 9);
    this.tracers = mkA(MAX_TRACERS, () => ({ active: false }));
    this._cur = { fire: 0, smoke: 0, shard: 0, ember: 0, debris: 0, tracer: 0 };
  };

  VFX.prototype._initContourRings = function () {
    this.contourGroup = new THREE.Group();
    this.contourGroup.name = 'bz_contour_rings';
    this.contourGroup.visible = false;
    this.group.add(this.contourGroup);
    this.contourRings = [['glass', 0xf59e0b, 0.62, 0.65], ['brick', 0xf97316, 0.72, 0.72], ['concrete', 0xef4444, 0.8, 0.78]].map(([k, col, op, th]) => {
      const geo = buildRingGeo(RING_SEGS, 0.96, 1.0);
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide }));
      mesh.renderOrder = 4; mesh.frustumCulled = false; this.contourGroup.add(mesh);
      return { key: k, thickness: th, mesh, geo };
    });
    this.reticleGeo = buildRingGeo(36, 0.72, 1.0);
    this.reticleMesh = new THREE.Mesh(this.reticleGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88, depthWrite: false, side: THREE.DoubleSide }));
    this.reticleMesh.renderOrder = 5; this.reticleMesh.frustumCulled = false;
    this.contourGroup.add(this.reticleMesh);
  };

  VFX.prototype.setQuality = function (preset) {
    this.quality = preset === 'perf' ? 'perf' : 'high';
    this.caps = CAPS[this.quality];
    for (let i = this.caps.lights; i < MAX_LIGHTS; i++) { this.lights[i].active = false; this.lights[i].light.intensity = 0; }
    for (let i = this.caps.nukes; i < MAX_NUKES; i++) { this.nukes[i].active = false; this.nukes[i].group.visible = false; }
  };

  VFX.prototype._alloc = function (arr, key, cap) {
    const c = this._cur[key];
    for (let i = 0; i < cap; i++) {
      const idx = (c + i) % cap;
      if (!arr[idx].active) { this._cur[key] = (idx + 1) % cap; return arr[idx]; }
    }
    const idx = c % cap; this._cur[key] = (idx + 1) % cap; return arr[idx];
  };

  VFX.prototype._fire = function (x, y, z, vx, vy, vz, life, s0, s1, drag, buoy, c0, c1) {
    const p = this._alloc(this.fireParticles, 'fire', this.caps.fire);
    Object.assign(p, { active: true, age: 0, life, x, y, z, vx, vy, vz, s0, s1, drag, buoy, r0: c0[0], g0: c0[1], b0: c0[2], r1: c1[0], g1: c1[1], b1: c1[2] });
  };

  VFX.prototype._smoke = function (x, y, z, vx, vy, vz, life, s0, s1, drag, buoy, gravity, c0, c1, gy, ox, oz, isCap, swirl, sucDelay, sucForce) {
    const p = this._alloc(this.smokeParticles, 'smoke', this.caps.smoke);
    Object.assign(p, {
      active: true, age: 0, life, x, y, z, vx, vy, vz, s0, s1, drag, buoy, gravity,
      r0: c0[0], g0: c0[1], b0: c0[2], r1: c1[0], g1: c1[1], b1: c1[2],
      gy: gy || 0, ox: ox !== undefined ? ox : x, oz: oz !== undefined ? oz : z,
      isCap: !!isCap, swirl: swirl || 0, sucDelay: sucDelay || 0, sucForce: sucForce || 0,
      rx: rnd() * PI2, ry: rnd() * PI2, rz: rnd() * PI2
    });
  };

  VFX.prototype._ember = function (x, y, z, vx, vy, vz, life, scale, drag, isWater) {
    const e = this._alloc(this.embers, 'ember', this.caps.embers);
    Object.assign(e, { active: true, age: 0, life, x, y, z, vx, vy, vz, scale, drag, flicker: rnd() * 14, isWater: !!isWater });
  };

  VFX.prototype._flash = function (x, y, z, col, peak, dist, dur) {
    const cap = this.caps.lights; if (cap <= 0) return;
    let slot = this.lights[0];
    for (let i = 0; i < cap; i++) {
      if (!this.lights[i].active) { slot = this.lights[i]; break; }
      if (this.lights[i].age > slot.age) slot = this.lights[i];
    }
    Object.assign(slot, { active: true, age: 0, duration: dur, peak });
    slot.light.color.setHex(col); slot.light.distance = dist; slot.light.intensity = peak;
    slot.light.position.set(x, y + 1.2, z);
  };

  VFX.prototype._shock = function (x, y, z, gy, rad, dur, isAir, isTB, isWP) {
    const cap = this.caps.shockwaves; if (cap <= 0) return;
    let sw = this.shockwaves[0];
    for (let i = 0; i < cap; i++) if (!this.shockwaves[i].active) { sw = this.shockwaves[i]; break; }
    Object.assign(sw, { active: true, age: 0, duration: dur, x, y: Math.max(y, gy + 0.15), z, groundY: gy, maxRadius: rad, isAirburst: isAir, isThermobaric: isTB });
    sw.hob = Math.max(0, sw.y - gy);
    sw.domeMesh.position.set(x, isAir ? sw.y : gy + 0.05, z);
    sw.domeMesh.scale.set(0.5, 0.5, 0.5); sw.domeMesh.visible = true;
    sw.domeMat.uniforms.uColor.value.setRGB(isTB ? 1 : 0.88, isTB ? 0.86 : 0.94, isTB ? 0.72 : 1);
    sw.skirtMesh.visible = false;
    sw.dustMesh.position.set(x, gy + 0.22, z); sw.dustMesh.scale.set(0.5, 1, 0.5);
    sw.dustMesh.visible = true; sw.dustMat.color.setHex(isWP ? 0xebeff2 : 0xbca98e);
  };

  VFX.prototype.spawnDetonation = function (evt) {
    const x = evt.x || 0, z = evt.z || 0, gy = this._groundY(x, z);
    const hob = evt.hobMeters || 0, buried = evt.buriedDepth || 0;
    const y = evt.y !== undefined ? evt.y : gy + hob - buried;
    const tnt = Math.max(0.05, evt.tntKg || 1), w13 = Math.cbrt(tnt);
    const isAir = !!(evt.isAirburst || hob > 1), isTB = evt.weaponId === 'foab' || (evt.suctionMult || 1) > 1.3;
    const isWP = evt.weaponId === 'm825_wp', isSub = buried > 0.5, perf = this.quality === 'perf';
    const fs = clamp(0.85 * pow(tnt, 0.29), 0.7, 26), sDur = clamp(0.45 + 0.14 * w13 * (evt.durationMult || 1), 0.4, 3.2);

    this._flash(x, Math.max(y, gy + 1), z, isWP ? 0xf5f7ff : isTB ? 0xffa852 : 0xffd58a,
      clamp(14 + 28 * Math.log10(1 + tnt), 12, 160), clamp(28 + 16 * w13, 28, 320), clamp(0.28 + 0.08 * w13, 0.25, 1.4));
    this._shock(x, y, z, gy, clamp(6.5 * w13 * (isTB ? 1.15 : 1), 5.5, 195), sDur, isAir, isTB, isWP);

    const fN = clamp(Math.round((perf ? 7 : 14) + Math.log10(1 + tnt) * (perf ? 4 : 9)), 4, perf ? 30 : 60);
    for (let i = 0; i < fN; i++) {
      const a = rnd() * PI2, el = (rnd() - 0.18) * 1.73, spd = (0.3 + rnd() * 0.85) * fs * (isSub ? 0.65 : 1.15);
      const c0 = isWP ? [1, 1, .96] : isTB ? [1, .92, .62] : i < fN * 0.35 ? [1, .96, .72] : [1, .56, .08];
      const c1 = isWP ? [.92, .92, .88] : isTB ? [.92, .22, .02] : i < fN * 0.35 ? [1, .48, .06] : [.85, .14, .02];
      this._fire(x + (rnd() - 0.5) * fs * 0.35, Math.max(y, gy + 0.4) + rnd() * fs * 0.25, z + (rnd() - 0.5) * fs * 0.35,
        cos(a) * cos(el) * spd, Math.abs(sin(el)) * spd * (isSub ? 1.5 : 0.9) + fs * 0.45, sin(a) * cos(el) * spd,
        clamp(0.45 + 0.22 * w13 * (0.7 + rnd() * 0.65) * (isTB ? 1.45 : 1), 0.35, 4.2),
        fs * (0.48 + rnd() * 0.35), fs * (1.05 + rnd() * 0.65), 1.65, fs * (isTB ? 2.1 : 1.45), c0, c1);
    }

    const mush = tnt >= 20, sBase = clamp(Math.round((perf ? 10 : 22) + Math.log10(1 + tnt) * (perf ? 10 : 22)), 6, perf ? 56 : 120);
    const capN = Math.floor(sBase * (mush ? 0.42 : 0.25)), stemN = Math.floor(sBase * (mush ? 0.26 : 0.25)), surN = sBase - capN - stemN;
    const wpC0 = [.96, .97, .99], wpC1 = [.82, .85, .88], dC0 = [.42, .31, .22], dC1 = [.19, .18, .17];

    for (let i = 0; i < capN; i++) {
      const a = (i / Math.max(1, capN)) * PI2 + (rnd() - 0.5) * 0.3, spd = fs * (0.28 + rnd() * 0.48);
      this._smoke(x + cos(a) * fs * 0.25, Math.max(y, gy + 0.8) + rnd() * fs * 0.35, z + sin(a) * fs * 0.25,
        cos(a) * spd, fs * ((mush ? 1.9 : 1) + rnd() * 0.7), sin(a) * spd, clamp((mush ? 4.5 : 2.5) + 0.55 * w13 * (0.7 + rnd() * 0.5), 1.8, 12),
        fs * (0.28 + rnd() * 0.18), fs * (1.25 + rnd() * 0.65), 0.82, mush ? 3.2 : 1.5, 0, isWP ? wpC0 : dC0, isWP ? wpC1 : dC1,
        gy, x, z, mush, (rnd() > 0.5 ? 1 : -1) * 0.6, 0, 0);
    }
    for (let i = 0; i < stemN; i++) {
      const a = rnd() * PI2, spd = fs * (0.12 + rnd() * 0.28) * (isSub ? 1.4 : 1);
      this._smoke(x + cos(a) * fs * 0.18, gy + 0.5 + rnd() * 1.2, z + sin(a) * fs * 0.18,
        cos(a) * spd, fs * (isSub ? 2.6 + rnd() * 1.4 : 0.95 + rnd() * 1.1), sin(a) * spd, clamp(3 + 0.48 * w13 * (0.7 + rnd() * 0.5), 1.6, 10.5),
        fs * (0.25 + rnd() * 0.18), fs * (0.95 + rnd() * 0.45), 0.72, isSub ? 0.6 : 1.3, isSub ? 2.2 : 0,
        isWP ? [.94, .95, .97] : isSub ? [.46, .39, .29] : [.34, .28, .22], isWP ? [.78, .8, .84] : [.24, .22, .19], gy, x, z);
    }
    for (let i = 0; i < surN; i++) {
      const a = (i / Math.max(1, surN)) * PI2 + (rnd() - 0.5) * 0.25, spd = fs * (0.75 + rnd() * 0.85);
      this._smoke(x + cos(a) * fs * 0.28, gy + 0.6 + rnd() * 0.8, z + sin(a) * fs * 0.28,
        cos(a) * spd, 0.4 + rnd() * fs * 0.25, sin(a) * spd, clamp(2.2 + 0.36 * w13 * (0.7 + rnd() * 0.5), 1.4, 8),
        fs * (0.35 + rnd() * 0.2), fs * (1 + rnd() * 0.55), 1.05, 0.55, 0.25, [.66, .57, .45], [.42, .36, .29],
        gy, x, z, false, 0, isTB ? sDur * 0.38 : 0, isTB ? fs * 2.2 : 0);
    }
    const eN = clamp(Math.round((perf ? 6 : 16) + Math.log10(1 + tnt) * (perf ? 5 : 12)), 4, perf ? 28 : 55);
    for (let i = 0; i < eN; i++) {
      const a = rnd() * PI2, el = (0.12 + rnd() * 0.78) * 1.57, spd = clamp((7 + rnd() * 14) * pow(tnt, 0.16), 8, 62);
      this._ember(x + (rnd() - 0.5) * fs * 0.3, Math.max(y, gy + 0.5) + rnd(), z + (rnd() - 0.5) * fs * 0.3,
        cos(a) * cos(el) * spd, sin(el) * spd * (isSub ? 1.25 : 1), sin(a) * cos(el) * spd, 1 + rnd() * 2.2, clamp(0.7 + 0.18 * w13, 0.7, 2.2) * (0.6 + rnd() * 0.8), 0.55);
    }
  };

  VFX.prototype.spawnNuclearDetonation = function (evt) {
    const x = evt.x || 0, z = evt.z || 0, gy = this._groundY(x, z), hob = Math.max(0, evt.hobMeters || 0), y = gy + hob;
    const W = Math.max(0.005, evt.yieldKt || (evt.tntKg ? evt.tntKg / 1e6 : 0.3)), isAir = hob > 1;
    const fbR = evt.fireballRadiusM || ((isAir ? 44.2 : 54.9) * pow(W, 0.4));
    const craterR = evt.craterRadius !== undefined ? evt.craterRadius : (isAir ? Math.max(0, 1 - hob / (1.2 * fbR)) : 1) * 19 * pow(W, 0.3);
    const glassed = evt.glassed !== undefined ? !!evt.glassed : (hob < fbR * 0.45 && W >= 0.01);

    let nk = this.nukes[0];
    for (let i = 0; i < this.caps.nukes; i++) {
      if (!this.nukes[i].active) { nk = this.nukes[i]; break; }
      if (this.nukes[i].age > nk.age) nk = this.nukes[i];
    }
    const sT = clamp(pow(W / 0.3, 0.25), 0.65, 1.8);
    Object.assign(nk, {
      active: true, age: 0, duration: 26 * clamp(sT, 0.85, 1.35), x, y, z, groundY: gy, hob, yieldKt: W,
      fbR: clamp(fbR, 10, 110), maxCapR: clamp(fbR * 2.15, 24, 155), maxStemH: clamp(fbR * 3.8 + hob * 0.5, 65, 300),
      thMaxR: clamp(420 + 240 * Math.cbrt(W), 380, 950), t1: 0.06 * sT, tMin: 0.16 * sT, t2: 0.55 * sT, craterR, glassed
    });
    nk.group.visible = true;
    nk.fbMesh.position.set(x, y, z); nk.capMesh.position.set(x, y + 4, z);
    nk.collarMesh.position.set(x, gy + 8, z); nk.stemMesh.position.set(x, gy - 0.5, z);
    nk.wilsonMesh.position.set(x, gy + 0.1, z); nk.thRingMesh.position.set(x, gy + 0.6, z);
    nk.glowMesh.position.set(x, gy + 0.16, z); nk.glowMesh.visible = glassed && craterR > 0.5;
    if (nk.glowMesh.visible) nk.glowMesh.scale.set(craterR * 1.15, 1, craterR * 1.15);

    this._flash(x, y + 6, z, 0xfff5d6, clamp(120 + 80 * Math.cbrt(W), 120, 320), 900, 3.6 * sT);
    this._shock(x, y, z, gy, clamp(160 + 180 * Math.cbrt(W), 150, 520), clamp(2.8 + 1.2 * Math.cbrt(W), 2.8, 6.2), isAir, false, false);
    this.spawnScorchDecal(x, z, glassed || craterR > 1 ? Math.max(14, craterR * 1.45) : clamp(fbR * 1.6, 22, 160), 0, 0, glassed || craterR > 1);

    const perf = this.quality === 'perf', sN = perf ? 28 : 56;
    for (let i = 0; i < sN; i++) {
      const a = (i / sN) * PI2 + (rnd() - 0.5) * 0.2, spd = clamp(fbR * (0.9 + rnd() * 0.9), 20, 95);
      this._smoke(x + cos(a) * fbR * 0.35, gy + 1.2 + rnd() * 2.5, z + sin(a) * fbR * 0.35, cos(a) * spd, 2 + rnd() * 6, sin(a) * spd,
        clamp(6 + rnd() * 5, 5, 12), clamp(fbR * 0.25, 4, 18), clamp(fbR * 0.72, 12, 42), 0.75, 1.4, 0.35, [.74, .65, .53], [.38, .33, .28], gy, x, z, false, 0, 0.9, 12);
    }
    for (let i = 0; i < (perf ? 20 : 42); i++) {
      const a = rnd() * PI2, el = (0.1 + rnd() * 0.8) * 1.57, spd = 25 + rnd() * 55;
      this._ember(x, Math.max(y, gy + 2), z, cos(a) * cos(el) * spd, sin(el) * spd, sin(a) * cos(el) * spd, 2.2 + rnd() * 2.6, 1.8 + rnd() * 1.4, 0.45);
    }
  };

  VFX.prototype.spawnScorchDecal = function (x, z, radius, dirX, dirZ, isGlassed) {
    const cap = this.caps.decals; if (cap <= 0) return;
    const d = this.decals[this._decalCursor % cap]; this._decalCursor = (this._decalCursor + 1) % cap;
    d.active = true; d.age = 0; d.isGlassed = !!isGlassed; d.baseOpacity = isGlassed ? 0.92 : 0.8;
    d.mat.map = isGlassed ? this.glassTex : this.scorchTex;
    d.mat.color.setHex(isGlassed ? 0xffddaa : 0xffffff); d.mat.opacity = d.baseOpacity; d.mat.needsUpdate = true;
    const r = clamp(radius || 6, 1.5, 180), hasDir = hypot(dirX || 0, dirZ || 0) > 0.1;
    const ang = hasDir ? Math.atan2(dirZ, dirX) : 0, ca = cos(ang), sa = sin(ang), sx = hasDir ? r * 1.38 : r, sz = r;
    const pa = d.geo.getAttribute('position'), arr = pa.array, st = DECAL_SEGS + 1;
    for (let j = 0; j < st; j++) {
      const lz = (j / DECAL_SEGS - 0.5) * 2 * sz;
      for (let i = 0; i < st; i++) {
        const lx = (i / DECAL_SEGS - 0.5) * 2 * sx, wx = x + lx * ca - lz * sa, wz = z + lx * sa + lz * ca, k = (j * st + i) * 3;
        arr[k] = wx; arr[k + 1] = this._groundY(wx, wz) + 0.08; arr[k + 2] = wz;
      }
    }
    pa.needsUpdate = true; d.mesh.position.set(0, 0, 0); d.mesh.visible = true;
  };

  VFX.prototype.spawnFirePlume = function (x, y, z, intensity) {
    const k = clamp(intensity || 1, 0.25, 3), gy = this._groundY(x, z);
    this._fire(x + (rnd() - 0.5) * 1.2 * k, y + 0.3, z + (rnd() - 0.5) * 1.2 * k, (rnd() - 0.5) * 1.5, 2.2 + rnd() * 2.8 * k, (rnd() - 0.5) * 1.5, 0.55 + rnd() * 0.45, 0.55 * k, 1.35 * k, 1.1, 2.8, [1, .85, .38], [.9, .22, .02]);
    this._smoke(x + (rnd() - 0.5) * k, y + 1.2 * k, z + (rnd() - 0.5) * k, (rnd() - 0.5) * 1.6 + 0.6, 3.2 + rnd() * 2.6 * k, (rnd() - 0.5) * 1.6, 2.6 + rnd() * 1.8, 0.8 * k, 3.4 * k, 0.45, 1.6, 0, [.24, .22, .2], [.14, .14, .14], gy, x, z);
    if (rnd() < 0.45 * k) this._ember(x, y + 0.5, z, (rnd() - 0.5) * 4, 4 + rnd() * 6 * k, (rnd() - 0.5) * 4, 1 + rnd(), 0.9, 0.5);
  };

  VFX.prototype.spawnAsphaltChunks = function (x, y, z, count) {
    const n = clamp(count || 14, 2, this.caps.debris);
    for (let i = 0; i < n; i++) {
      const a = rnd() * PI2, spd = 5 + rnd() * 14;
      this.spawnDebrisVisual(x + (rnd() - 0.5) * 3, y + 0.35, z + (rnd() - 0.5) * 3, cos(a) * spd, 6 + rnd() * 14, sin(a) * spd, 0.35 + rnd() * 0.65, 0.14 + rnd() * 0.14, 0.35 + rnd() * 0.65, i % 3 ? 0x262628 : 0x4c4842);
    }
  };

  VFX.prototype.spawnTurretTossFire = function (x, y, z) {
    const gy = this._groundY(x, z);
    this._fire(x, y, z, (rnd() - 0.5) * 2.5, 1.5 + rnd() * 3, (rnd() - 0.5) * 2.5, 0.42 + rnd() * 0.28, 0.9, 1.9, 1.4, 2.2, [1, .92, .48], [.92, .2, .03]);
    this._smoke(x, y, z, (rnd() - 0.5) * 2, 1.8 + rnd() * 2, (rnd() - 0.5) * 2, 2.2 + rnd() * 1.2, 0.95, 3.2, 0.7, 1.5, 0, [.18, .16, .15], [.1, .1, .1], gy, x, z);
    for (let i = 0; i < 3; i++) this._ember(x, y, z, (rnd() - 0.5) * 10, 2 + rnd() * 8, (rnd() - 0.5) * 10, 0.7 + rnd() * 0.7, 1.2, 0.6);
  };

  VFX.prototype.spawnDebrisVisual = function (x, y, z, vx, vy, vz, sx, sy, sz, colorHex) {
    const d = this._alloc(this.debris, 'debris', this.caps.debris);
    Object.assign(d, { active: true, age: 0, life: 3.5 + rnd() * 2.5, x, y, z, vx, vy, vz, sx: sx || 0.45, sy: sy || 0.35, sz: sz || 0.45, rx: rnd() * PI2, ry: rnd() * PI2, rz: rnd() * PI2, wx: (rnd() - 0.5) * 9, wy: (rnd() - 0.5) * 9, wz: (rnd() - 0.5) * 9, colorHex: colorHex !== undefined ? colorHex : 0x8a8275 });
  };

  VFX.prototype.spawnGlassShards = function (x, y, z, dirX, dirY, dirZ, count) {
    const n = clamp(count || 14, 1, this.caps.shards), l = hypot(dirX, dirY, dirZ) || 1, dx = dirX / l, dy = dirY / l, dz = dirZ / l;
    for (let i = 0; i < n; i++) {
      const s = this._alloc(this.shards, 'shard', this.caps.shards), spd = 7 + rnd() * 16;
      Object.assign(s, { active: true, age: 0, life: 2 + rnd() * 2.2, x: x + (rnd() - 0.5) * 0.9, y: y + (rnd() - 0.5) * 0.9, z: z + (rnd() - 0.5) * 0.9, vx: (dx + (rnd() - 0.5) * 0.55) * spd, vy: (dy + 0.15 + (rnd() - 0.5) * 0.55) * spd, vz: (dz + (rnd() - 0.5) * 0.55) * spd, rx: rnd() * PI2, ry: rnd() * PI2, rz: rnd() * PI2, wx: (rnd() - 0.5) * 18, wy: (rnd() - 0.5) * 18, wz: (rnd() - 0.5) * 18, scale: 0.7 + rnd() * 1.1 });
    }
  };

  VFX.prototype.spawnSpallCone = function (x, y, z, dirX, dirY, dirZ, severity) {
    const sev = clamp(severity || 1, 0.25, 2.5), l = hypot(dirX, dirY, dirZ) || 1, nx = dirX / l, ny = dirY / l, nz = dirZ / l;
    let sp = this.spalls[0];
    for (let i = 0; i < this.spalls.length; i++) if (!this.spalls[i].active) { sp = this.spalls[i]; break; }
    Object.assign(sp, { active: true, age: 0, duration: 0.22 + 0.1 * sev, length: 3.2 + 3.4 * sev, radius: 1.1 + 1.1 * sev });
    sp.mesh.position.set(x, y, z); this._vA.set(nx, ny, nz); this._q.setFromUnitVectors(this._zAxis, this._vA);
    sp.mesh.quaternion.copy(this._q); sp.mesh.scale.set(sp.radius * 0.4, sp.radius * 0.4, sp.length * 0.4);
    sp.mesh.visible = true; sp.mat.opacity = 0.92;
    this._flash(x + nx, y + ny, z + nz, 0xffaa44, 14 * sev, 24, 0.22);
    const perf = this.quality === 'perf', gy = this._groundY(x, z);
    for (let i = 0; i < (perf ? 10 : 22); i++) {
      const spd = (14 + rnd() * 24) * (0.7 + 0.3 * sev);
      this._ember(x, y, z, (nx + (rnd() - 0.5) * 0.42) * spd, (ny + (rnd() - 0.5) * 0.42) * spd, (nz + (rnd() - 0.5) * 0.42) * spd, 0.55 + rnd() * 0.85, 0.9 + rnd() * 0.8, 0.85);
    }
    for (let i = 0; i < (perf ? 4 : 8); i++) {
      const spd = (3 + rnd() * 7) * sev;
      this._smoke(x + nx * 0.4, y + ny * 0.4, z + nz * 0.4, (nx + (rnd() - 0.5) * 0.5) * spd, (ny + 0.15 + (rnd() - 0.5) * 0.4) * spd, (nz + (rnd() - 0.5) * 0.5) * spd, 1.2 + rnd(), 0.45, 1.8 + sev * 0.6, 1.2, 1.1, 0.4, [.68, .64, .58], [.4, .38, .35], gy, x, z);
    }
  };

  VFX.prototype.spawnWaterBurst = function (x, y, z) {
    const perf = this.quality === 'perf', gy = this._groundY(x, z);
    for (let i = 0; i < (perf ? 18 : 38); i++) {
      const a = rnd() * PI2, spd = 4 + rnd() * 14;
      this._smoke(x + (rnd() - 0.5) * 2.5, y + rnd() * 1.5, z + (rnd() - 0.5) * 2.5, cos(a) * spd, 5 + rnd() * 14, sin(a) * spd, 1.8 + rnd() * 1.8, 1.1, 4.2 + rnd() * 2.2, 0.8, 0.2, 9, [.78, .9, .98], [.62, .78, .92], gy, x, z);
    }
    for (let i = 0; i < (perf ? 12 : 28); i++) {
      const a = rnd() * PI2, spd = 6 + rnd() * 14;
      this._ember(x, y, z, cos(a) * spd, 8 + rnd() * 12, sin(a) * spd, 1.4 + rnd(), 1.5, 0.35, true);
    }
  };

  VFX.prototype.spawnArcFlash = function (x, y, z) {
    this._flash(x, y + 1.5, z, 0x4fc3ff, 75, 110, 0.45);
    const perf = this.quality === 'perf';
    for (let i = 0; i < (perf ? 8 : 16); i++) {
      const a = rnd() * PI2, spd = 2 + rnd() * 8;
      this._fire(x + (rnd() - 0.5) * 2, y + rnd() * 2, z + (rnd() - 0.5) * 2, cos(a) * spd, 2 + rnd() * 6, sin(a) * spd, 0.25 + rnd() * 0.25, 0.9, 2.6, 2.2, 1, [.92, .98, 1], [.12, .58, 1]);
    }
    for (let i = 0; i < (perf ? 10 : 22); i++) {
      const a = rnd() * PI2, spd = 8 + rnd() * 18;
      this._ember(x, y + 1, z, cos(a) * spd, 4 + rnd() * 12, sin(a) * spd, 0.7 + rnd() * 0.8, 1.1, 0.7);
    }
  };

  VFX.prototype.spawnAerosolCloud = function (x, y, z, radius) {
    let slot = this.aerosols[0];
    for (let i = 0; i < MAX_AEROSOL; i++) if (!this.aerosols[i].active) { slot = this.aerosols[i]; break; }
    Object.assign(slot, { active: true, age: 0, duration: 0.65, maxRadius: radius || 28 });
    slot.mesh.position.set(x, y, z); slot.mesh.scale.set(1, 0.7, 1); slot.mesh.visible = true; slot.mat.opacity = 0.52;
    const gy = this._groundY(x, z), n = this.quality === 'perf' ? 12 : 24;
    for (let i = 0; i < n; i++) {
      const a = rnd() * PI2, el = (rnd() - 0.5) * 0.8, spd = (radius || 28) * (0.9 + rnd() * 0.5);
      this._smoke(x, y, z, cos(a) * cos(el) * spd, sin(el) * spd * 0.55, sin(a) * cos(el) * spd, 0.85 + rnd() * 0.4, 1.8, 6.5, 2, 0.2, 0.6, [.92, .89, .82], [.72, .68, .62], gy, x, z);
    }
  };

  VFX.prototype.spawnTracer = function (x0, y0, z0, x1, y1, z1, colorHex, life) {
    const t = this._alloc(this.tracers, 'tracer', MAX_TRACERS);
    const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, len = Math.max(0.4, hypot(dx, dy, dz));
    Object.assign(t, { active: true, age: 0, life: life || 0.14, mx: (x0 + x1) * 0.5, my: (y0 + y1) * 0.5, mz: (z0 + z1) * 0.5, len, dx: dx / len, dy: dy / len, dz: dz / len, colorHex: colorHex !== undefined ? colorHex : 0xffcf70 });
  };

  VFX.prototype.spawnWPWedge = function (x, y, z) {
    const wy = Math.max(y, this._groundY(x, z) + 0.15);
    if (this.wpWedges.length >= MAX_WP) this.wpWedges.shift();
    this.wpWedges.push({ x, y: wy, z, age: 0, life: 6.2 + rnd() * 1.8, emitTimer: 0 });
    this._fire(x, wy + 0.2, z, 0, 1.2, 0, 0.45, 0.55, 1.1, 1.5, 0.5, [1, 1, .96], [.92, .95, .98]);
  };

  VFX.prototype._writeRing = function (geo, segs, tx, tz, rIn, rOut, yOff) {
    const pa = geo.getAttribute('position'), a = pa.array;
    for (let i = 0; i <= segs; i++) {
      const th = (i / segs) * PI2, c = cos(th), s = sin(th), vi = i * 6;
      const ix = tx + c * rIn, iz = tz + s * rIn, ox = tx + c * rOut, oz = tz + s * rOut;
      a[vi] = ix; a[vi + 1] = this._groundY(clamp(ix, -500, 500), clamp(iz, -500, 500)) + yOff; a[vi + 2] = iz;
      a[vi + 3] = ox; a[vi + 4] = this._groundY(clamp(ox, -500, 500), clamp(oz, -500, 500)) + yOff; a[vi + 5] = oz;
    }
    pa.needsUpdate = true;
  };

  VFX.prototype.updateContourRings = function (tx, tz, radii, visible) {
    if (!visible || !radii) { this.contourGroup.visible = false; return; }
    this.contourGroup.visible = true;
    const rg = Math.max(0, radii.glass || 0), rb = Math.max(0, radii.brick || 0), rc = Math.max(0, radii.concrete || 0);
    const key = [tx, tz, rg, rb, rc].map((v) => v.toFixed(1)).join(',');
    if (key === this.ringCacheKey) return;
    this.ringCacheKey = key;
    const m = { glass: rg, brick: rb, concrete: rc };
    this.contourRings.forEach((rgObj) => {
      const rad = Math.min(1200, m[rgObj.key]);
      if (rad < 0.8) { rgObj.mesh.visible = false; return; }
      rgObj.mesh.visible = true;
      const ht = clamp(rgObj.thickness * 0.5 + rad * 0.008, 0.22, 1.8);
      this._writeRing(rgObj.geo, RING_SEGS, tx, tz, Math.max(0.2, rad - ht), rad + ht, 0.2);
    });
    this._writeRing(this.reticleGeo, 36, tx, tz, 0.9, 1.45, 0.24);
  };

  VFX.prototype.update = function (dt) {
    if (!dt || dt <= 0) return;
    const step = Math.min(dt, 0.1), obj = this._obj, col = this._col;

    this.lights.forEach((l) => {
      if (!l.active) return;
      if ((l.age += step) >= l.duration) { l.active = false; l.light.intensity = 0; }
      else l.light.intensity = l.peak * pow(1 - l.age / l.duration, 2.5);
    });

    this.shockwaves.forEach((sw) => {
      if (!sw.active) return;
      if ((sw.age += step) >= sw.duration) { sw.active = false; sw.domeMesh.visible = sw.skirtMesh.visible = sw.dustMesh.visible = false; return; }
      const t = sw.age / sw.duration, rad = sw.maxRadius * pow(t, 0.52), op = pow(1 - t, 1.35) * (sw.isThermobaric ? 0.72 : 0.62);
      sw.domeMesh.scale.set(rad, rad * (sw.isAirburst ? 1 : 0.92), rad); sw.domeMat.uniforms.uOpacity.value = op;
      if (sw.isAirburst && rad >= sw.hob) {
        const gr = Math.sqrt(Math.max(0.25, rad * rad - sw.hob * sw.hob));
        sw.skirtMesh.position.set(sw.x, sw.groundY + 0.05, sw.z);
        sw.skirtMesh.scale.set(gr, clamp((rad - sw.hob) * 0.42 + 0.6, 0.8, Math.max(2, sw.hob * 1.15)), gr);
        sw.skirtMat.uniforms.uOpacity.value = op * 0.95; sw.skirtMesh.visible = true;
      } else sw.skirtMesh.visible = false;
      if (sw.dustMesh.visible) { sw.dustMesh.scale.set(rad * 1.06, 1, rad * 1.06); sw.dustMat.opacity = pow(1 - t, 1.15) * 0.52; }
    });

    this.nukes.forEach((nk) => {
      if (!nk.active) return;
      if ((nk.age += step) >= nk.duration) { nk.active = false; nk.group.visible = false; return; }
      const a = nk.age, t = a / nk.duration;
      const flashI = a < nk.t1 ? 0.6 + 0.4 * (a / nk.t1)
        : a < nk.tMin ? lerp(1, 0.34, (a - nk.t1) / Math.max(0.01, nk.tMin - nk.t1))
          : a < nk.t2 ? lerp(0.34, 1.05, (a - nk.tMin) / Math.max(0.01, nk.t2 - nk.tMin))
            : Math.exp(-(a - nk.t2) * 0.55);
      nk.fbMesh.position.set(nk.x, nk.y + pow(clamp(a / 7.5, 0, 1), 0.72) * nk.maxStemH * 0.78, nk.z);
      nk.fbMesh.scale.setScalar(nk.fbR * pow(clamp(a / 1.4, 0.04, 1), 0.36) * (1 + 0.15 * sin(a * 0.6)));
      nk.fbMat.uniforms.uTime.value = a; nk.fbMat.uniforms.uTemp.value = clamp(flashI, 0, 1);
      nk.fbMat.uniforms.uOpacity.value = clamp(flashI * 1.15 * (1 - clamp((a - 2.6) / 6, 0, 1)), 0, 1);
      nk.fbMesh.visible = nk.fbMat.uniforms.uOpacity.value > 0.01;

      const thT = clamp(a / 1.35, 0, 1);
      if ((nk.thRingMesh.visible = thT < 1)) {
        const tr = Math.max(4, nk.thMaxR * pow(thT, 0.62));
        nk.thRingMesh.scale.set(tr, 1, tr); nk.thRingMat.opacity = sin(thT * Math.PI) * 0.75;
      }
      const wT = clamp((a - 0.12) / 2.6, 0, 1);
      if ((nk.wilsonMesh.visible = a > 0.12 && wT < 1)) {
        const wr = nk.fbR * (1.2 + 2.8 * pow(wT, 0.5));
        nk.wilsonMesh.scale.set(wr, wr * 0.85, wr); nk.wilsonMat.uniforms.uOpacity.value = sin(wT * Math.PI) * 0.72;
      }
      if (a > 0.35) {
        const rT = clamp((a - 0.35) / 10.5, 0, 1), fo = 1 - clamp((t - 0.68) / 0.32, 0, 1);
        const sH = Math.max(4, nk.maxStemH * pow(rT, 0.62) + nk.hob * 0.35);
        const cR = nk.maxCapR * (0.28 + 0.72 * pow(rT, 0.55)), glow = Math.exp(-a * 0.16), sW = clamp(cR * 0.24, 5, 28);
        nk.capMesh.position.set(nk.x, nk.groundY + sH, nk.z); nk.capMesh.scale.set(cR, cR * (0.85 + 0.25 * rT), cR);
        nk.capMat.uniforms.uTime.value = a; nk.capMat.uniforms.uGlow.value = glow; nk.capMat.uniforms.uOpacity.value = clamp(rT * 4, 0, 1) * fo * 0.92;
        nk.stemMesh.position.set(nk.x, nk.groundY - 0.6, nk.z); nk.stemMesh.scale.set(sW, sH + 0.6, sW);
        nk.stemMat.uniforms.uTime.value = a; nk.stemMat.uniforms.uGlow.value = glow * 0.7; nk.stemMat.uniforms.uOpacity.value = clamp(rT * 3.5, 0, 1) * fo * 0.88;
        nk.collarMesh.position.set(nk.x, nk.groundY + sH * 0.56, nk.z); nk.collarMesh.scale.set(sW * 2.1, sW * 1.1, sW * 2.1);
        nk.collarMat.uniforms.uOpacity.value = sin(clamp((a - 0.6) / 6.5, 0, 1) * Math.PI) * 0.62 * fo;
        nk.capMesh.visible = nk.stemMesh.visible = true; nk.collarMesh.visible = nk.collarMat.uniforms.uOpacity.value > 0.02;
      } else nk.capMesh.visible = nk.stemMesh.visible = nk.collarMesh.visible = false;
      if (nk.glowMesh.visible) nk.glowMat.opacity = clamp((1 - t * 0.85) * 0.72 * (0.85 + 0.15 * sin(a * 3.2)), 0, 0.8);
    });

    this.decals.forEach((d) => {
      if (!d.active || !d.isGlassed) return;
      const cool = clamp(1 - (d.age += step) / 16, 0, 1);
      d.mat.color.setRGB(lerp(0.45, 1, cool), lerp(0.52, 0.88, cool), lerp(0.42, 0.68, cool));
    });
    this.aerosols.forEach((a) => {
      if (!a.active) return;
      if ((a.age += step) >= a.duration) { a.active = false; a.mesh.visible = false; return; }
      const t = a.age / a.duration, r = a.maxRadius * pow(t, 0.45);
      a.mesh.scale.set(r, r * 0.68, r); a.mat.opacity = 0.48 * sin(t * Math.PI);
    });
    this.spalls.forEach((sp) => {
      if (!sp.active) return;
      if ((sp.age += step) >= sp.duration) { sp.active = false; sp.mesh.visible = false; return; }
      const t = sp.age / sp.duration, gr = 0.35 + 0.85 * pow(t, 0.4);
      sp.mesh.scale.set(sp.radius * gr, sp.radius * gr, sp.length * gr); sp.mat.opacity = 0.92 * (1 - t);
    });

    for (let i = this.wpWedges.length - 1; i >= 0; i--) {
      const w = this.wpWedges[i];
      if ((w.age += step) >= w.life) { this.wpWedges.splice(i, 1); continue; }
      if ((w.emitTimer += step) >= (this.quality === 'perf' ? 0.36 : 0.22)) {
        w.emitTimer = 0;
        this._smoke(w.x + (rnd() - 0.5) * 0.4, w.y + 0.35, w.z + (rnd() - 0.5) * 0.4, (rnd() - 0.5) * 1.2 + 0.7, 2.4 + rnd() * 1.8, (rnd() - 0.5) * 1.2, 2.8 + rnd() * 1.4, 0.65, 3.6 + rnd() * 1.8, 0.6, 1.2, 0, [.96, .97, .99], [.84, .87, .9], w.y, w.x, w.z);
        if (rnd() < 0.45) this._ember(w.x, w.y + 0.15, w.z, (rnd() - 0.5) * 3, 2.5 + rnd() * 3, (rnd() - 0.5) * 3, 0.5, 1, 0.8);
      }
    }

    const syncIM = (mesh, arr, cap, fn) => {
      let n = 0;
      for (let i = 0; i < cap; i++) {
        const p = arr[i]; if (!p.active) continue;
        if ((p.age += step) >= p.life) { p.active = false; continue; }
        fn(p, n, p.age / p.life); n++;
      }
      mesh.count = n; mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    };

    syncIM(this.fireMesh, this.fireParticles, this.caps.fire, (p, n, t) => {
      const dm = Math.exp(-p.drag * step); p.vx *= dm; p.vz *= dm; p.vy = p.vy * dm + p.buoy * step;
      p.x += p.vx * step; p.y += p.vy * step; p.z += p.vz * step;
      obj.position.set(p.x, p.y, p.z); obj.rotation.set(t * 1.4, t * 2.1, 0);
      obj.scale.setScalar(Math.max(0.05, lerp(p.s0, p.s1, pow(t, 0.42)) * pow(clamp(t * 7, 0.18, 1), 0.32) * (1 - pow(t, 2.2))));
      obj.updateMatrix(); this.fireMesh.setMatrixAt(n, obj.matrix);
      this.fireMesh.setColorAt(n, setSrgb(lerp(p.r0, p.r1, t), lerp(p.g0, p.g1, t), lerp(p.b0, p.b1, t), col));
    });

    syncIM(this.smokeMesh, this.smokeParticles, this.caps.smoke, (p, n, t) => {
      const dm = Math.exp(-p.drag * step); p.vx *= dm; p.vz *= dm; p.vy = p.vy * dm + (p.buoy - p.gravity) * step;
      if (p.sucForce > 0 && p.age > p.sucDelay && t < 0.72) {
        const dx = p.ox - p.x, dz = p.oz - p.z, d = hypot(dx, dz) || 1;
        p.vx += (dx / d) * p.sucForce * step; p.vz += (dz / d) * p.sucForce * step;
      }
      if (p.isCap && t > 0.22) {
        const dx = p.x - p.ox, dz = p.z - p.oz, d = hypot(dx, dz) || 1;
        p.vx += (-dz / d) * p.swirl * step * 1.6; p.vz += (dx / d) * p.swirl * step * 1.6;
      }
      p.x += p.vx * step; p.y += p.vy * step; p.z += p.vz * step;
      if (p.y < p.gy + 0.35) { p.y = p.gy + 0.35; if (p.vy < 0) p.vy = 0; }
      obj.position.set(p.x, p.y, p.z); obj.rotation.set(p.rx + t * 0.6, p.ry + t * 0.8, p.rz);
      obj.scale.setScalar(Math.max(0.05, lerp(p.s0, p.s1, pow(t, 0.58)) * clamp(0.32 + t * 4.5, 0.32, 1) * (0.25 + 0.75 * (t > 0.62 ? 1 - (t - 0.62) / 0.38 : 1))));
      obj.updateMatrix(); this.smokeMesh.setMatrixAt(n, obj.matrix);
      this.smokeMesh.setColorAt(n, setSrgb(lerp(p.r0, p.r1, t), lerp(p.g0, p.g1, t), lerp(p.b0, p.b1, t), col));
    });

    const stepBody = (p, halfY, b) => {
      p.vy -= 18 * step; p.x += p.vx * step; p.y += p.vy * step; p.z += p.vz * step;
      p.rx += p.wx * step; p.ry += p.wy * step; p.rz += p.wz * step;
      const gy = this._groundY(p.x, p.z) + halfY;
      if (p.y < gy) { p.y = gy; p.vy *= -b; p.vx *= 0.62; p.vz *= 0.62; p.wx *= 0.52; p.wy *= 0.52; p.wz *= 0.52; }
    };

    syncIM(this.shardMesh, this.shards, this.caps.shards, (s, n, t) => {
      stepBody(s, 0.05, 0.3);
      obj.position.set(s.x, s.y, s.z); obj.rotation.set(s.rx, s.ry, s.rz);
      obj.scale.setScalar(s.scale * (t > 0.75 ? 1 - (t - 0.75) / 0.25 : 1));
      obj.updateMatrix(); this.shardMesh.setMatrixAt(n, obj.matrix);
    });

    syncIM(this.emberMesh, this.embers, this.caps.embers, (e, n, t) => {
      const dm = Math.exp(-e.drag * step); e.vx *= dm; e.vz *= dm; e.vy = e.vy * dm - 12.5 * step;
      e.x += e.vx * step; e.y += e.vy * step; e.z += e.vz * step;
      const gy = this._groundY(e.x, e.z) + 0.08;
      if (e.y < gy) { e.y = gy; e.vy *= -0.25; e.vx *= 0.5; e.vz *= 0.5; }
      obj.position.set(e.x, e.y, e.z); obj.rotation.set(e.age * 4, e.age * 3, 0);
      obj.scale.setScalar(Math.max(0.05, e.scale * (1 - t * 0.65) * (e.isWater ? 1 : 0.75 + 0.25 * sin(e.age * 28 + e.flicker))));
      obj.updateMatrix(); this.emberMesh.setMatrixAt(n, obj.matrix);
      this.emberMesh.setColorAt(n, e.isWater ? setSrgb(0.75, 0.9, 1, col) : setSrgb(1, lerp(0.92, 0.25, t), lerp(0.55, 0.04, t), col));
    });

    syncIM(this.debrisMesh, this.debris, this.caps.debris, (d, n, t) => {
      stepBody(d, d.sy * 0.5, 0.28);
      const f = t > 0.8 ? 1 - (t - 0.8) / 0.2 : 1;
      obj.position.set(d.x, d.y, d.z); obj.rotation.set(d.rx, d.ry, d.rz); obj.scale.set(d.sx * f, d.sy * f, d.sz * f);
      obj.updateMatrix(); this.debrisMesh.setMatrixAt(n, obj.matrix);
      this.debrisMesh.setColorAt(n, setHexLin(d.colorHex, col));
    });

    syncIM(this.tracerMesh, this.tracers, MAX_TRACERS, (tr, n, t) => {
      const th = 1 - t * 0.6;
      obj.position.set(tr.mx, tr.my, tr.mz); this._vA.set(tr.dx, tr.dy, tr.dz);
      this._q.setFromUnitVectors(this._zAxis, this._vA); obj.quaternion.copy(this._q);
      obj.scale.set(th, th, tr.len); obj.updateMatrix();
      this.tracerMesh.setMatrixAt(n, obj.matrix);
      this.tracerMesh.setColorAt(n, setHexLin(tr.colorHex, col));
    });
  };

  VFX.prototype.getActiveCounts = function () {
    const cnt = (a) => a.reduce((s, x) => s + (x.active ? 1 : 0), 0);
    return {
      particles: this.fireMesh.count + this.smokeMesh.count,
      shards: this.shardMesh.count,
      embers: this.emberMesh.count,
      shockwaves: cnt(this.shockwaves),
      nukes: cnt(this.nukes),
      decals: cnt(this.decals)
    };
  };

  VFX.prototype.reset = function () {
    this.lights.forEach((l) => { l.active = false; l.light.intensity = 0; });
    this.shockwaves.forEach((s) => { s.active = false; s.domeMesh.visible = s.skirtMesh.visible = s.dustMesh.visible = false; });
    this.nukes.forEach((n) => { n.active = false; n.group.visible = false; });
    this.decals.forEach((d) => { d.active = false; d.mesh.visible = false; });
    this.aerosols.forEach((a) => { a.active = false; a.mesh.visible = false; });
    this.spalls.forEach((s) => { s.active = false; s.mesh.visible = false; });
    [this.fireParticles, this.smokeParticles, this.shards, this.embers, this.debris, this.tracers].forEach((a) => a.forEach((x) => { x.active = false; }));
    this.fireMesh.count = this.smokeMesh.count = this.shardMesh.count = this.emberMesh.count = this.debrisMesh.count = this.tracerMesh.count = 0;
    this.wpWedges.length = 0; this.contourGroup.visible = false; this.ringCacheKey = '';
  };

  VFX.prototype.dispose = function () {
    this.reset();
    if (this.group && this.scene) this.scene.remove(this.group);
    const d = (o) => { if (o && o.dispose) o.dispose(); };
    [this.domeGeo, this.skirtGeo, this.dustRingGeo, this.fbGeo, this.torusCapGeo, this.collarGeo,
     this.stemGeo, this.thermalRingGeo, this.craterGlowGeo, this.aerosolGeo, this.spallGeo,
     this.reticleGeo, this.scorchTex, this.glassTex, this.reticleMesh.material].forEach(d);
    this.shockwaves.forEach((s) => { d(s.domeMat); d(s.skirtMat); d(s.dustMat); });
    this.nukes.forEach((n) => { d(n.fbMat); d(n.capMat); d(n.collarMat); d(n.stemMat); d(n.wilsonMat); d(n.thRingMat); d(n.glowMat); });
    this.decals.forEach((x) => { d(x.geo); d(x.mat); });
    this.aerosols.forEach((a) => d(a.mat));
    this.spalls.forEach((s) => d(s.mat));
    this.contourRings.forEach((r) => { d(r.geo); d(r.mesh.material); });
    [this.fireMesh, this.smokeMesh, this.shardMesh, this.emberMesh, this.debrisMesh, this.tracerMesh].forEach((m) => { if (m) { d(m.geometry); d(m.material); } });
    this.group = null;
  };

  BZ.VFX = VFX;
})();
