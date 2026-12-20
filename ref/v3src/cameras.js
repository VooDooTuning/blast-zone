(function () {
'use strict';
const BZ = (window.BZ = window.BZ || {});
const THREE = window.__BZ_THREE__;
const SPEED = 343, DRAG_PX = 5, B_XZ = 490, D2R = Math.PI / 180;
const PMIN = -10 * D2R, PMAX = 35 * D2R;
const MODES = { orbit: 1, follow: 1, ground: 1, aerial: 1, gunner: 1 };
const ZONES = {
  urban: { name: 'Urban District', center: [-164, 6, -164], camOffset: [115, 72, 115], aerialOffset: [0, 260, 125] },
  armor: { name: 'Armor & Vehicle Bay', center: [-150, 3, 160], camOffset: [118, 48, -68], aerialOffset: [0, 240, 115] },
  bunker: { name: 'Bunker Compound', center: [180, 4, 180], camOffset: [-115, 62, -96], aerialOffset: [0, 250, 120] },
  forest: { name: 'Small Forest', center: [180, 5, -180], camOffset: [-110, 58, 105], aerialOffset: [0, 250, 120] }
};
const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
const dm = (a, b, l, dt) => a + (b - a) * (1 - Math.exp(-l * dt));
const isEd = (e) => { const t = e && e.tagName ? e.tagName.toUpperCase() : ''; return t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT'; };

class BZCameras {
  constructor(cam, dom, world, bld) {
    this._cam = cam; this._dom = dom; this._world = world; this._bld = bld;
    this._mode = 'orbit'; this._aspect = 16 / 9;
    this._t = { x: -135, y: 6, z: -135 }; this._tg = { x: -135, y: 6, z: -135 };
    this._yaw = 0.68; this._yg = 0.68; this._pit = 0.48; this._pg = 0.48; this._d = 185; this._dg = 185;
    this._ag = { x: 0, y: 4, z: 0, yaw: 0.55, pitch: 1.05, dist: 520 };
    this._gp = { x: 0, y: 1.7, z: -40 }; this._gy = 0.65; this._gpi = 0.08;
    this._ft = null; this._lfp = { x: 0, y: 6, z: 0 }; this._lfd = { x: 0, y: 0, z: -1 };
    this._gunY = 0; this._gunP = 0.02;
    this._shks = []; this._se = 0; this._sp = 0;
    this._held = false; this._hp = { x: 0, y: 0, z: 0 }; this._ht = { x: 0, y: 0, z: 0 };
    this._drag = false; this._pd = false; this._btn = 0; this._dtmr = null;
    this._dx = 0; this._dy = 0; this._lx = 0; this._ly = 0;
    this._tc = {}; this._pDist = 0; this._pmx = 0; this._pmy = 0;
    this._keys = {}; this._tmp = null;
    this._bind();
    this.reset();
  }
  _ty(x, z) {
    if (this._world && this._world.getTerrainHeight) {
      const y = this._world.getTerrainHeight(x, z);
      if (Number.isFinite(y)) return y;
    }
    return 0;
  }
  _zd(id) {
    const p = this._world && this._world.getZonePreset ? this._world.getZonePreset(id) : null;
    return p && Array.isArray(p.center) ? p : (ZONES[id] || ZONES.urban);
  }
  _fov() {
    if (!this._cam) return;
    const b = this._mode === 'gunner' ? 42 : this._mode === 'ground' ? 62 : 56;
    const f = this._mode === 'gunner' ? 42 : (this._aspect < 1 ? cl(b + cl((1 - this._aspect) * 34, 0, 20), b, 76) : b);
    if (Math.abs((this._cam.fov || 0) - f) > 0.05) {
      this._cam.fov = f;
      if (this._cam.updateProjectionMatrix) this._cam.updateProjectionMatrix();
    }
  }
  _syncSph(p, t) {
    const dx = p.x - t.x, dy = p.y - t.y, dz = p.z - t.z, h = Math.hypot(dx, dz);
    this._t.x = this._tg.x = t.x; this._t.y = this._tg.y = t.y; this._t.z = this._tg.z = t.z;
    this._d = this._dg = cl(Math.hypot(h, dy), 4, 900);
    this._yaw = this._yg = Math.atan2(dx, dz);
    this._pit = this._pg = cl(Math.atan2(dy, Math.max(1e-3, h)), 0.04, 1.52);
  }
  _syncGnd(p, t) {
    this._gp.x = cl(p.x, -B_XZ, B_XZ); this._gp.z = cl(p.z, -B_XZ, B_XZ);
    this._gp.y = Math.max(p.y, this._ty(this._gp.x, this._gp.z) + 1);
    const dx = t.x - p.x, dy = t.y - p.y, dz = t.z - p.z;
    this._gy = Math.atan2(-dx, -dz);
    this._gpi = cl(Math.atan2(dy, Math.max(1e-3, Math.hypot(dx, dz))), -1.1, 1.1);
  }
  _clrDrag() {
    if (this._dtmr) clearTimeout(this._dtmr);
    this._dtmr = setTimeout(() => { this._dtmr = null; if (!this._pd) this._drag = false; }, 0);
  }
  _bind() {
    const dom = this._dom;
    if (!dom || !dom.addEventListener) return;
    this._onDown = (e) => { this._pd = true; this._drag = false; this._btn = e.button || 0; this._dx = this._lx = e.clientX; this._dy = this._ly = e.clientY; };
    this._onMove = (e) => {
      if (!this._pd) return;
      const dx = e.clientX - this._lx, dy = e.clientY - this._ly;
      this._lx = e.clientX; this._ly = e.clientY;
      if (!this._drag) { if (Math.hypot(e.clientX - this._dx, e.clientY - this._dy) < DRAG_PX) return; this._drag = true; }
      this._panRot(dx, dy, this._btn === 2 || this._btn === 1 || e.shiftKey);
    };
    this._onUp = () => { this._pd = false; if (this._drag) this._clrDrag(); };
    this._onWheel = (e) => {
      if (this._mode === 'ground' || this._mode === 'gunner') return;
      if (e.preventDefault) e.preventDefault();
      this._held = false;
      this._dg = cl(this._dg * Math.pow(1.0016, cl(e.deltaY || 0, -240, 240)), this._mode === 'aerial' ? 40 : 8, this._mode === 'aerial' ? 720 : 520);
    };
    this._onCtx = (e) => { if (e.preventDefault) e.preventDefault(); };
    this._onTS = (e) => {
      if (!e.touches) return;
      for (let i = 0; i < e.touches.length; i++) { const t = e.touches[i]; this._tc[t.identifier] = { x: t.clientX, y: t.clientY }; }
      const ids = Object.keys(this._tc);
      if (ids.length === 1) { const t = e.touches[0]; this._pd = true; this._drag = false; this._dx = this._lx = t.clientX; this._dy = this._ly = t.clientY; }
      else if (ids.length >= 2) {
        this._drag = true;
        const a = this._tc[ids[0]], b = this._tc[ids[1]];
        this._pDist = Math.hypot(b.x - a.x, b.y - a.y); this._pmx = (a.x + b.x) * 0.5; this._pmy = (a.y + b.y) * 0.5;
      }
    };
    this._onTM = (e) => {
      if (!e.touches) return;
      if (e.preventDefault) e.preventDefault();
      for (let i = 0; i < e.touches.length; i++) { const t = e.touches[i]; this._tc[t.identifier] = { x: t.clientX, y: t.clientY }; }
      const ids = Object.keys(this._tc);
      if (ids.length === 1) {
        const t = this._tc[ids[0]], dx = t.x - this._lx, dy = t.y - this._ly;
        this._lx = t.x; this._ly = t.y;
        if (!this._drag) { if (Math.hypot(t.x - this._dx, t.y - this._dy) < DRAG_PX) return; this._drag = true; }
        this._panRot(dx, dy, false);
      } else if (ids.length >= 2) {
        const a = this._tc[ids[0]], b = this._tc[ids[1]];
        const dist = Math.hypot(b.x - a.x, b.y - a.y), mx = (a.x + b.x) * 0.5, my = (a.y + b.y) * 0.5;
        if (this._pDist > 4 && dist > 4 && (this._mode === 'orbit' || this._mode === 'aerial')) {
          this._held = false;
          this._dg = cl(this._dg * (this._pDist / dist), this._mode === 'aerial' ? 40 : 8, this._mode === 'aerial' ? 720 : 520);
        }
        this._panRot(mx - this._pmx, my - this._pmy, true);
        this._pDist = dist; this._pmx = mx; this._pmy = my;
      }
    };
    this._onTE = (e) => {
      if (e.changedTouches) for (let i = 0; i < e.changedTouches.length; i++) delete this._tc[e.changedTouches[i].identifier];
      const ids = Object.keys(this._tc);
      if (!ids.length) { this._pd = false; this._pDist = 0; if (this._drag) this._clrDrag(); }
      else if (ids.length === 1) { const r = this._tc[ids[0]]; this._lx = r.x; this._ly = r.y; this._pDist = 0; }
    };
    this._onKD = (e) => { if (!isEd(e.target)) this._keys[e.code || e.key] = 1; };
    this._onKU = (e) => { delete this._keys[e.code || e.key]; };

    dom.addEventListener('mousedown', this._onDown);
    dom.addEventListener('wheel', this._onWheel, { passive: false });
    dom.addEventListener('contextmenu', this._onCtx);
    dom.addEventListener('touchstart', this._onTS, { passive: true });
    dom.addEventListener('touchmove', this._onTM, { passive: false });
    dom.addEventListener('touchend', this._onTE, { passive: true });
    dom.addEventListener('touchcancel', this._onTE, { passive: true });
    window.addEventListener('mousemove', this._onMove);
    window.addEventListener('mouseup', this._onUp);
    window.addEventListener('keydown', this._onKD);
    window.addEventListener('keyup', this._onKU);
  }
  _panRot(dx, dy, pan) {
    this._held = false;
    if (this._mode === 'orbit' || this._mode === 'aerial') {
      if (pan) {
        const sc = this._d * 0.0014, s = Math.sin(this._yaw), c = Math.cos(this._yaw);
        this._tg.x = cl(this._tg.x - dx * sc * c + dy * sc * -s, -B_XZ, B_XZ);
        this._tg.z = cl(this._tg.z - dx * sc * -s + dy * sc * -c, -B_XZ, B_XZ);
        this._tg.y = cl(this._ty(this._tg.x, this._tg.z) + 3, 0, 120);
      } else {
        this._yg -= dx * 0.006;
        this._pg = cl(this._pg + dy * 0.0055, 0.06, 1.5);
      }
    } else if (this._mode === 'ground') {
      this._gy -= dx * 0.0045; this._gpi = cl(this._gpi - dy * 0.004, -1.05, 1.15);
    } else if (this._mode === 'gunner') {
      this._gunY -= dx * 0.0038; this._gunP = cl(this._gunP - dy * 0.0032, PMIN, PMAX);
      const t = this._bld && this._bld.turret;
      if (t && t.setAim) t.setAim(this._gunY, this._gunP);
    }
  }
  _syncTurret() {
    const t = this._bld && this._bld.turret;
    if (!t) return;
    if (Number.isFinite(t.yawRad)) this._gunY = t.yawRad;
    if (Number.isFinite(t.pitchRad)) this._gunP = cl(t.pitchRad, PMIN, PMAX);
  }
  isDragging() { return this._drag; }
  getMode() { return this._mode; }
  setMode(m) {
    if (!MODES[m]) return this._mode;
    const prev = this._mode;
    this._mode = m; this._held = false;
    if (m === 'aerial') {
      const a = this._ag;
      this._tg.x = a.x; this._tg.y = a.y; this._tg.z = a.z;
      this._yg = a.yaw; this._pg = a.pitch; this._dg = a.dist;
    } else if (m === 'ground' && prev !== 'ground') {
      const gx = cl(this._t.x + 80, -B_XZ, B_XZ), gz = cl(this._t.z + 80, -B_XZ, B_XZ);
      this._gp.x = gx; this._gp.y = this._ty(gx, gz) + 1.7; this._gp.z = gz;
      this._syncGnd(this._gp, this._t);
    } else if (m === 'gunner') {
      this._syncTurret();
    } else if (m === 'orbit' && prev === 'aerial') {
      this._dg = cl(this._dg, 20, 320); this._pg = cl(this._pg, 0.25, 0.85);
    } else if (m === 'follow' && this._ft) {
      this._lfp.x = this._ft.x; this._lfp.y = this._ft.y; this._lfp.z = this._ft.z;
    }
    this._fov();
    if (this._cam && !this._held) this.update(0.016);
    return this._mode;
  }
  jumpToZone(id) {
    const z = this._zd(id), cx = z.center[0], cy = z.center[1], cz = z.center[2];
    const off = this._mode === 'aerial' && Array.isArray(z.aerialOffset) ? z.aerialOffset : z.camOffset;
    this._held = false;
    if (this._mode === 'ground') {
      const gx = cl(cx + off[0] * 0.72, -B_XZ, B_XZ), gz = cl(cz + off[2] * 0.72, -B_XZ, B_XZ);
      this._gp.x = gx; this._gp.y = this._ty(gx, gz) + 1.7; this._gp.z = gz;
      this._syncGnd(this._gp, { x: cx, y: cy + 3, z: cz });
    } else if ((this._mode === 'gunner' && id !== 'armor') || this._mode === 'follow') {
      this._mode = 'orbit';
      this._syncSph({ x: cx + off[0], y: cy + off[1], z: cz + off[2] }, { x: cx, y: cy, z: cz });
    } else {
      this._tg.x = cx; this._tg.y = cy; this._tg.z = cz;
      const h = Math.hypot(off[0], off[2]);
      this._dg = cl(Math.hypot(h, off[1]), 16, 720);
      this._yg = Math.atan2(off[0], off[2]);
      this._pg = cl(Math.atan2(off[1], Math.max(1e-3, h)), 0.1, 1.48);
    }
    this._fov();
  }
  setPose(pos, tgt) {
    if (!Array.isArray(pos) || pos.length < 3 || !Array.isArray(tgt) || tgt.length < 3) return;
    const p = { x: Number(pos[0]) || 0, y: Number(pos[1]) || 0, z: Number(pos[2]) || 0 };
    const t = { x: Number(tgt[0]) || 0, y: Number(tgt[1]) || 0, z: Number(tgt[2]) || 0 };
    this._held = true;
    this._hp.x = p.x; this._hp.y = p.y; this._hp.z = p.z;
    this._ht.x = t.x; this._ht.y = t.y; this._ht.z = t.z;
    this._syncSph(p, t); this._syncGnd(p, t);
    if (this._cam) {
      this._cam.position.set(p.x, p.y, p.z);
      this._cam.lookAt(t.x, t.y, t.z);
      if (this._cam.updateMatrixWorld) this._cam.updateMatrixWorld(true);
    }
  }
  getPose() {
    const p = this._cam ? this._cam.position : this._hp;
    let tx = this._t.x, ty = this._t.y, tz = this._t.z;
    if (this._held) { tx = this._ht.x; ty = this._ht.y; tz = this._ht.z; }
    else if (this._mode === 'ground') {
      const cp = Math.cos(this._gpi);
      tx = this._gp.x - Math.sin(this._gy) * cp * 20;
      ty = this._gp.y + Math.sin(this._gpi) * 20;
      tz = this._gp.z - Math.cos(this._gy) * cp * 20;
    } else if (this._mode === 'follow') { tx = this._lfp.x; ty = this._lfp.y; tz = this._lfp.z; }
    return { pos: [p.x, p.y, p.z], target: [tx, ty, tz], mode: this._mode };
  }
  addShake(intensity, dist) {
    const m = cl(Number(intensity) || 0, 0, 4);
    if (m <= 1e-3) return;
    const dly = Math.min(8, Math.max(0, Number(dist) || 0) / SPEED);
    if (dly < 0.02) this._se = Math.min(3.5, this._se + m);
    else this._shks.push({ delay: dly, intensity: m });
  }
  setFollowTarget(t) {
    if (t && Number.isFinite(t.x) && Number.isFinite(t.y) && Number.isFinite(t.z)) {
      this._ft = t; this._lfp.x = t.x; this._lfp.y = t.y; this._lfp.z = t.z;
      const sp = Math.hypot(Number(t.vx) || 0, Number(t.vy) || 0, Number(t.vz) || 0);
      if (sp > 0.5) { this._lfd.x = (t.vx || 0) / sp; this._lfd.y = (t.vy || 0) / sp; this._lfd.z = (t.vz || 0) / sp; }
    } else this._ft = null;
  }
  resize(w, h) {
    if (!w || !h || !this._cam) return;
    this._aspect = w / h; this._cam.aspect = this._aspect; this._fov();
    if (this._cam.updateProjectionMatrix) this._cam.updateProjectionMatrix();
  }
  update(dt) {
    const step = cl(Number(dt) || 0.016, 0, 0.1), k = this._keys;
    const fwd = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0);
    const str = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0);
    const vrt = (k.KeyE ? 1 : 0) - (k.KeyQ ? 1 : 0);
    if (fwd || str || vrt) {
      this._held = false;
      const mult = k.ShiftLeft || k.ShiftRight ? 2.2 : 1;
      if (this._mode === 'orbit' || this._mode === 'aerial') {
        const sp = (this._mode === 'aerial' ? 130 : 65) * mult * step, s = Math.sin(this._yaw), c = Math.cos(this._yaw);
        this._tg.x = cl(this._tg.x + (-s * fwd + c * str) * sp, -B_XZ, B_XZ);
        this._tg.z = cl(this._tg.z + (-c * fwd - s * str) * sp, -B_XZ, B_XZ);
        if (vrt) this._tg.y = cl(this._tg.y + vrt * sp * 0.6, 0, 160);
      } else if (this._mode === 'ground') {
        const sp = 14 * mult * step, s = Math.sin(this._gy), c = Math.cos(this._gy);
        this._gp.x = cl(this._gp.x + (-s * fwd + c * str) * sp, -B_XZ, B_XZ);
        this._gp.z = cl(this._gp.z + (-c * fwd - s * str) * sp, -B_XZ, B_XZ);
      } else if (this._mode === 'gunner') {
        const r = 0.85 * mult * step;
        this._gunY -= str * r; this._gunP = cl(this._gunP + fwd * r * 0.65, PMIN, PMAX);
        const t = this._bld && this._bld.turret;
        if (t && t.setAim) t.setAim(this._gunY, this._gunP);
      }
    }
    for (let i = this._shks.length - 1; i >= 0; i--) {
      this._shks[i].delay -= step;
      if (this._shks[i].delay <= 0) { this._se = Math.min(3.5, this._se + this._shks[i].intensity); this._shks.splice(i, 1); }
    }
    this._se *= Math.exp(-3.4 * step);
    if (this._se < 0.002) this._se = 0;
    this._sp += step * 42;
    if (!this._cam) return;

    const sa = this._se * (this._mode === 'ground' ? 1.6 : this._mode === 'gunner' ? 0.9 : 1);
    const sx = sa > 0 ? Math.sin(this._sp * 1.13) * sa * 0.55 : 0;
    const sy = sa > 0 ? Math.cos(this._sp * 1.47) * sa * 0.42 : 0;
    const sz = sa > 0 ? Math.sin(this._sp * 0.89 + 1.2) * sa * 0.35 : 0;

    if (this._held) {
      this._cam.position.set(this._hp.x + sx, this._hp.y + sy, this._hp.z + sz);
      this._cam.lookAt(this._ht.x, this._ht.y, this._ht.z);
      return;
    }
    if (this._mode === 'orbit' || this._mode === 'aerial') {
      this._t.x = dm(this._t.x, this._tg.x, 10, step);
      this._t.y = dm(this._t.y, this._tg.y, 10, step);
      this._t.z = dm(this._t.z, this._tg.z, 10, step);
      this._yaw = dm(this._yaw, this._yg, 10, step);
      this._pit = dm(this._pit, this._pg, 10, step);
      this._d = dm(this._d, this._dg, 10, step);
      const cp = Math.cos(this._pit);
      const cx = cl(this._t.x + Math.sin(this._yaw) * cp * this._d, -B_XZ, B_XZ);
      const cz = cl(this._t.z + Math.cos(this._yaw) * cp * this._d, -B_XZ, B_XZ);
      const cy = Math.max(this._ty(cx, cz) + 1, this._t.y + Math.sin(this._pit) * this._d);
      this._cam.position.set(cx + sx, cy + sy, cz + sz);
      this._cam.lookAt(this._t.x, this._t.y, this._t.z);
    } else if (this._mode === 'ground') {
      this._gp.y = dm(this._gp.y, this._ty(this._gp.x, this._gp.z) + 1.7, 14, step);
      const cp = Math.cos(this._gpi);
      this._cam.position.set(this._gp.x + sx, this._gp.y + sy, this._gp.z + sz);
      this._cam.lookAt(this._gp.x - Math.sin(this._gy) * cp * 25, this._gp.y + Math.sin(this._gpi) * 25, this._gp.z - Math.cos(this._gy) * cp * 25);
    } else if (this._mode === 'follow') {
      let tx = this._lfp.x, ty = this._lfp.y, tz = this._lfp.z, dx, dy, dz;
      if (this._ft) {
        tx = this._lfp.x = this._ft.x; ty = this._lfp.y = this._ft.y; tz = this._lfp.z = this._ft.z;
        const sp = Math.hypot(Number(this._ft.vx) || 0, Number(this._ft.vy) || 0, Number(this._ft.vz) || 0);
        if (sp > 0.5) {
          this._lfd.x = dm(this._lfd.x, (this._ft.vx || 0) / sp, 8, step);
          this._lfd.y = dm(this._lfd.y, (this._ft.vy || 0) / sp, 8, step);
          this._lfd.z = dm(this._lfd.z, (this._ft.vz || 0) / sp, 8, step);
        }
        dx = tx - this._lfd.x * 20 + 6; dy = Math.max(this._ty(tx, tz) + 3, ty - this._lfd.y * 8 + 7); dz = tz - this._lfd.z * 20 + 6;
      } else {
        this._yaw += step * 0.25;
        dx = tx + Math.sin(this._yaw) * 42; dy = Math.max(this._ty(tx, tz) + 14, ty + 16); dz = tz + Math.cos(this._yaw) * 42;
      }
      dx = cl(dx, -B_XZ, B_XZ); dz = cl(dz, -B_XZ, B_XZ); dy = Math.max(this._ty(dx, dz) + 1.5, dy);
      this._cam.position.set(dm(this._cam.position.x, dx, 6.5, step) + sx, dm(this._cam.position.y, dy, 6.5, step) + sy, dm(this._cam.position.z, dz, 6.5, step) + sz);
      this._cam.lookAt(tx, Math.max(this._ty(tx, tz) + 1, ty), tz);
    } else if (this._mode === 'gunner') {
      this._syncTurret();
      if (!this._tmp && THREE && THREE.Vector3) this._tmp = new THREE.Vector3();
      const tur = this._bld && this._bld.turret;
      let ex = -54, ey = 2.85, ez = 160, vx = -1, vy = 0, vz = 0;
      if (tur && tur.pitchGroup && tur.pitchGroup.getWorldPosition && this._tmp) {
        tur.pitchGroup.getWorldPosition(this._tmp);
        ex = this._tmp.x; ey = this._tmp.y + 0.55; ez = this._tmp.z;
        if (tur.getMuzzleWorld) {
          const m = tur.getMuzzleWorld(), mp = m && m.pos ? m.pos : m;
          if (mp && Number.isFinite(mp.x)) {
            const mx = mp.x - ex, my = mp.y - this._tmp.y, mz = mp.z - ez, len = Math.hypot(mx, my, mz);
            if (len > 0.1) { vx = mx / len; vy = my / len; vz = mz / len; }
          }
        }
        ex += vx * 1.1; ez += vz * 1.1;
      } else {
        const cp = Math.cos(this._gunP);
        vx = -Math.cos(this._gunY) * cp; vy = Math.sin(this._gunP); vz = -Math.sin(this._gunY) * cp;
        ex = -54 + vx; ez = 160 + vz;
      }
      ey = Math.max(this._ty(ex, ez) + 1, ey);
      this._cam.position.set(ex + sx * 0.4, ey + sy * 0.4, ez + sz * 0.4);
      this._cam.lookAt(ex + vx * 90, ey + vy * 90, ez + vz * 90);
    }
  }
  reset() {
    this._mode = 'orbit'; this._held = false; this._shks.length = 0; this._se = 0; this._ft = null; this._keys = {};
    this._syncTurret();
    this._t.x = this._tg.x = -135; this._t.y = this._tg.y = 6; this._t.z = this._tg.z = -135;
    this._yaw = this._yg = 0.68; this._pit = this._pg = 0.48; this._d = this._dg = 185;
    this._gp.x = 0; this._gp.y = this._ty(0, -40) + 1.7; this._gp.z = -40; this._gy = 0.65; this._gpi = 0.08;
    this._fov();
    if (this._cam && !this._held) this.update(0.016);
  }
  dispose() {
    if (this._dtmr) { clearTimeout(this._dtmr); this._dtmr = null; }
    const d = this._dom;
    if (d && d.removeEventListener) {
      d.removeEventListener('mousedown', this._onDown);
      d.removeEventListener('wheel', this._onWheel);
      d.removeEventListener('contextmenu', this._onCtx);
      d.removeEventListener('touchstart', this._onTS);
      d.removeEventListener('touchmove', this._onTM);
      d.removeEventListener('touchend', this._onTE);
      d.removeEventListener('touchcancel', this._onTE);
    }
    window.removeEventListener('mousemove', this._onMove);
    window.removeEventListener('mouseup', this._onUp);
    window.removeEventListener('keydown', this._onKD);
    window.removeEventListener('keyup', this._onKU);
    this._ft = this._tmp = this._dom = this._cam = this._world = this._bld = null;
  }
}

BZ.Cameras = BZCameras;
})();
