(function () {
'use strict';
const BZ = (window.BZ = window.BZ || {});
const THREE = window.__BZ_THREE__;
void THREE;

const CATS = [['small','Small'],['arty','Arty'],['bombs','Bombs'],['missiles','Missiles'],['armor','Armor'],['nukes','Nukes']];
const ZONES = [['urban','Urban'],['armor','Armor'],['bunker','Bunker'],['forest','Forest']];
const CAMS = [['orbit','Orbit'],['follow','Follow'],['ground','FPS'],['aerial','Aerial'],['gunner','Gunner']];
const SLO = [1.0, 0.2, 0.05];
const CHIPS = [0.05, 0.2, 1.0];
const PMATS = [['glass','Glass'],['timber','Timber'],['brick','Brick'],['cmu','CMU'],['concrete','RC'],['steel','Steel']];
const PVEHS = [['mbt_m1a2','M1A2'],['mbt_t72','T-72'],['ifv_bmp','BMP'],['civ_vehicle','Car']];

const el = (tag, cls, txt, id) => {
  const n = document.createElement(tag);
  if (id) n.id = id;
  if (cls) n.className = cls;
  if (txt !== undefined && txt !== null) n.textContent = String(txt);
  return n;
};
const bt = (cls, txt, fn, id) => {
  const b = el('button', cls, txt, id);
  b.type = 'button';
  if (fn) b.addEventListener('click', fn);
  return b;
};
const fmt = (v, d, fb) => { const n = Number(v); return Number.isFinite(n) ? n.toFixed(d) : (fb === undefined ? '--' : fb); };
const fYld = (w) => {
  if (!w) return 'KE';
  const pre = w.isApprox ? '~' : '', kt = Number(w.yieldKt);
  if (w.isNuclear || (Number.isFinite(kt) && kt > 0)) return pre + (kt >= 1 ? (kt % 1 ? kt.toFixed(2) : kt.toFixed(0)) + 'kt' : Math.round(kt * 1000) + 't');
  const kg = Number(w.tntKg);
  if (!Number.isFinite(kg) || kg <= 0) return 'KE';
  return pre + (kg >= 1000 ? (kg / 1000).toFixed(2) + 't' : kg >= 100 ? Math.round(kg) + 'kg' : kg.toFixed(kg >= 10 ? 1 : 2) + 'kg');
};
const fRaw = (kg, approx, nuke, kt) => fYld({ tntKg: kg, isApprox: approx, isNuclear: nuke, yieldKt: kt });
const bCls = (v) => {
  const s = String(v || '').toUpperCase();
  if (/^(FAIL|SNAP|KILL|DESTROYED|TOSS|TURRET_TOSS|CATASTROPHIC_KILL|IGNITE)$/.test(s)) return 'bz-badge bz-badge-fail';
  if (/^(DAMAGED|SCORCH|STRIP|BEND|MOBILITY|CRUSH|FLIP|PARTIAL|PARTIAL_PEN)$/.test(s)) return 'bz-badge bz-badge-damaged';
  return 'bz-badge bz-badge-survive';
};
const shSt = (v) => {
  const s = String(v || 'INTACT').toUpperCase();
  return s === 'CATASTROPHIC_KILL' ? 'KILL' : s === 'TURRET_TOSS' ? 'TOSS' : s === 'PARTIAL_PEN' ? 'PART' : s === 'NO_PEN' ? 'OK' : s;
};
const synWf = (r) => {
  const pso = Math.max(0.01, Number(r.psoKpa) || 0.01), td = Math.max(0.005, Number(r.tdSec) || 0.05);
  const tNeg = Math.max(td, Number(r.tNegSec) || td * 2.4);
  const pNeg = Number.isFinite(Number(r.pNegKpa)) ? Number(r.pNegKpa) : -Math.min(35, pso * 0.25);
  const total = td + tNeg, n = 64, ts = new Float32Array(n), ps = new Float32Array(n);
  let mn = 0, mx = pso;
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1)) * total; ts[i] = t;
    const p = t <= td ? pso * (1 - t / td) * Math.exp(-1.4 * t / td) : pNeg * Math.sin(Math.min(1, (t - td) / Math.max(1e-3, tNeg)) * Math.PI) * Math.exp(-0.9 * (t - td) / Math.max(1e-3, tNeg));
    ps[i] = p; if (p < mn) mn = p; if (p > mx) mx = p;
  }
  return { taSec: Number(r.taSec) || 0, psoKpa: pso, tdSec: td, isKpaMs: Number(r.isKpaMs) || pso * td * 360, peakSuctionKpa: mn, tNegSec: tNeg, totalDurSec: total, timesSec: ts, pressuresKpa: ps, minKpa: mn, maxKpa: mx };
};

class BZUI {
  constructor(root, cb) {
    this._root = root; this._cb = cb || {};
    this._weapons = []; this._selId = null; this._cat = 'bombs';
    this._cam = 'orbit'; this._zIdx = 0; this._paused = false; this._ts = 1;
    this._hob = 0; this._fuze = 0; this._qual = 'high'; this._heat = false;
    this._probe = false; this._muted = false; this._placed = 0; this._col = false;
    this._sOpen = false; this._tTimer = null;
    this._wb = {}; this._swb = {}; this._cbts = {}; this._scbts = {}; this._cmbs = {}; this._chbs = {};
    this._tel = {}; this._pe = {}; this._pmb = {}; this._pvb = {};
    this._onKey = (e) => { if (e.code === 'Escape' && this._sOpen) this.openWeaponSheet(false); };
    window.addEventListener('keydown', this._onKey);
    this._build();
  }
  _c(n, a) { const f = this._cb[n]; if (typeof f === 'function') f(a); }
  _sel() { return this._weapons.find((w) => w.id === this._selId) || this._weapons[0] || null; }

  _build() {
    const r = this._root; if (!r) return;
    r.className = 'bz-hud-root'; r.replaceChildren();
    this._top(r); this._left(r); this._right(r); this._bottom(r);
    this._dock(r); this._sheet(r); this._pcard(r); this._ret(r);
    this._toast = el('div', 'bz-toast bz-hidden', '', 'bz-toast');
    r.appendChild(this._toast);
  }
  _top(r) {
    const bar = el('div', 'bz-topbar', '', 'bz-topbar');
    const br = el('div', 'bz-brand');
    br.appendChild(el('span', 'bz-title', 'BLAST ZONE v3'));
    this._pill = el('span', 'bz-weapon-pill', 'Ready');
    br.appendChild(this._pill); bar.appendChild(br);

    const mob = el('div', 'bz-topbar-mobile');
    this._mPso = el('span', 'bz-mtel', '-- kPa');
    this._mDst = el('span', 'bz-mtel', '0%');
    this._mFps = el('span', 'bz-mtel bz-mtel-fps', '-- fps');
    mob.append(this._mPso, this._mDst, this._mFps); bar.appendChild(mob);

    const dk = el('div', 'bz-topbar-desktop');
    const zg = el('div', 'bz-btn-group');
    ZONES.forEach((z, i) => {
      const b = bt('bz-btn', z[1], () => { this._zIdx = i; this._c('onZoneJump', z[0]); });
      b.dataset.zone = z[0]; b.title = 'Jump to ' + z[1]; zg.appendChild(b);
    });
    const cg = el('div', 'bz-btn-group');
    CAMS.forEach((c) => {
      const b = bt('bz-btn', c[1], () => { this.setState({ cameraMode: c[0] }); this._c('onCameraMode', c[0]); });
      b.dataset.cam = c[0]; this._cmbs[c[0]] = b; cg.appendChild(b);
    });
    const ug = el('div', 'bz-btn-group');
    this._probeB = bt('bz-btn', 'Probe', () => this._c('onProbeToggle', !this._probe));
    this._heatB = bt('bz-btn', 'X-Ray', () => this._c('onHeatmapToggle', !this._heat));
    this._qualB = bt('bz-btn', 'High', () => this._c('onQualityToggle', this._qual === 'high' ? 'perf' : 'high'));
    this._muteB = bt('bz-btn', 'Sound', () => this._c('onMuteToggle', !this._muted));
    this._rstB = bt('bz-btn bz-btn-danger', 'Reset', () => this._c('onReset'));
    ug.append(this._probeB, this._heatB, this._qualB, this._muteB, this._rstB);
    this._colB = bt('bz-btn bz-btn-collapse', 'Hide', () => this.setCollapsed(!this._col));
    dk.append(zg, cg, ug, this._colB); bar.appendChild(dk); r.appendChild(bar);
  }
  _mkSl(tgt) {
    const mk = (lbl, mn, mx, st, val, fmtV, onChg) => {
      const row = el('div', 'bz-slider-row'), hd = el('div', 'bz-slider-head');
      const vEl = el('span', 'bz-slider-val', fmtV(val));
      hd.append(el('span', 'bz-slider-lbl', lbl), vEl);
      const sl = el('input', 'bz-slider'); sl.type = 'range'; sl.min = mn; sl.max = mx; sl.step = st; sl.value = val;
      sl.addEventListener('input', () => onChg(Number(sl.value)));
      row.append(hd, sl); tgt.appendChild(row);
      return [sl, vEl];
    };
    const [hSl, hV] = mk('Burst HOB', '0', '80', '1', '0', (v) => v + ' m', (v) => { this._hob = v; this._syncSl(); this._c('onAirburstChange', v); });
    const [fSl, fV] = mk('Fuze Delay', '0', '5', '0.1', '0', (v) => Number(v).toFixed(1) + ' s', (v) => { this._fuze = v; this._syncSl(); this._c('onFuzeChange', v); });
    return { hSl, hV, fSl, fV };
  }
  _syncSl() {
    const w = this._sel(), mx = w ? (Number(w.maxHob) || (w.isNuclear ? 350 : 80)) : 80;
    [this._dsl, this._ssl].forEach((s) => {
      if (!s) return;
      s.hSl.max = String(mx);
      const v = Math.min(mx, this._hob);
      s.hSl.value = String(v); s.hV.textContent = Math.round(v) + ' m';
      s.fSl.value = String(this._fuze); s.fV.textContent = this._fuze.toFixed(1) + ' s';
    });
  }
  _left(r) {
    const p = el('div', 'bz-panel bz-panel-left', '', 'bz-panel-left');
    p.appendChild(el('div', 'bz-panel-title', 'ARSENAL (22)'));
    const cats = el('div', 'bz-cat-tabs');
    CATS.forEach((c) => {
      const b = bt('bz-cat-btn', c[1], () => { this._cat = c[0]; this._renderLists(); });
      b.dataset.cat = c[0]; this._cbts[c[0]] = b; cats.appendChild(b);
    });
    p.appendChild(cats);
    this._wList = el('div', 'bz-weapon-list'); p.appendChild(this._wList);
    const info = el('div', 'bz-weapon-info');
    this._wName = el('div', 'bz-winfo-name', 'No weapon');
    this._wMeta = el('div', 'bz-winfo-meta', '');
    this._wDesc = el('div', 'bz-winfo-desc', '');
    info.append(this._wName, this._wMeta, this._wDesc); p.appendChild(info);
    this._dsl = this._mkSl(p);
    const acts = el('div', 'bz-actions');
    this._detB = bt('bz-btn bz-btn-action bz-btn-warn', 'Detonate (0)', () => this._c('onDetonateAll'));
    this._fireB = bt('bz-btn bz-btn-action bz-btn-fire', 'Fire 120mm', () => this._c('onFireTank'));
    acts.append(this._detB, this._fireB); p.appendChild(acts); r.appendChild(p);
  }
  _right(r) {
    const p = el('div', 'bz-panel bz-panel-right', '', 'bz-panel-right');
    p.appendChild(el('div', 'bz-panel-title', 'TELEMETRY'));
    const g = el('div', 'bz-tel-grid');
    [['pso','Peak Pso','-- kPa'],['impulse','Impulse','-- kPa·ms'],['arrival','Arrival ta','-- s'],['crater','Crater Ø/D','-- m'],['destroyed','Destroyed','0%'],['debris','Debris','0'],['fps','FPS','--'],['simTime','Sim Time','0.0 s']].forEach((f) => {
      const c = el('div', 'bz-tel-cell'), v = el('div', 'bz-tel-val', f[2]);
      c.append(el('div', 'bz-tel-lbl', f[1]), v); this._tel[f[0]] = v; g.appendChild(c);
    });
    p.appendChild(g);
    const ex = el('div', 'bz-tel-extra');
    [['trees','Trees'],['cars','Cars'],['fires','Fires']].forEach((f) => {
      const c = el('div', 'bz-tel-mini'), v = el('span', 'bz-tel-miniv', '0');
      c.append(el('span', 'bz-tel-lbl', f[1] + ' '), v); this._tel[f[0]] = v; ex.appendChild(c);
    });
    p.appendChild(ex);
    const lg = el('div', 'bz-legend');
    [['bz-dot-glass','1.28 kPa Glass'],['bz-dot-brick','11.0 kPa Brick'],['bz-dot-rc','26.6 kPa RC']].forEach((i) => {
      const rw = el('div', 'bz-legend-item'); rw.append(el('span', 'bz-dot ' + i[0]), el('span', '', i[1])); lg.appendChild(rw);
    });
    p.appendChild(lg); r.appendChild(p);
  }
  _bottom(r) {
    const b = el('div', 'bz-bottombar', '', 'bz-bottombar');
    this._pauseB = bt('bz-btn bz-btn-time', 'Pause', () => this._c('onPauseToggle'));
    const stB = bt('bz-btn bz-btn-time', 'Step', () => this._c('onStep'));
    const sw = el('div', 'bz-speed-wrap');
    this._tLbl = el('span', 'bz-time-val', '1.00×');
    const sl = el('input', 'bz-slider bz-time-slider'); sl.type = 'range'; sl.min = '0.02'; sl.max = '1.00'; sl.step = '0.01'; sl.value = '1.00';
    sl.addEventListener('input', () => { this._ts = Number(sl.value); this._syncTime(); this._c('onTimeScaleChange', this._ts); });
    this._tSl = sl; sw.append(this._tLbl, sl);
    const cg = el('div', 'bz-btn-group');
    CHIPS.forEach((s) => {
      const cb = bt('bz-btn bz-chip', s + '×', () => { this._ts = s; this._syncTime(); this._c('onTimeScaleChange', s); });
      this._chbs[String(s)] = cb; cg.appendChild(cb);
    });
    b.append(this._pauseB, stB, sw, cg); r.appendChild(b);
  }
  _dock(r) {
    this._mCtx = bt('bz-mob-ctx bz-hidden', 'Fire 120mm', () => this._c(this._placed > 0 ? 'onDetonateAll' : 'onFireTank'));
    r.appendChild(this._mCtx);
    const dk = el('div', 'bz-dock', '', 'bz-dock');
    this._dW = bt('bz-dock-btn bz-dock-weapon', '', () => this.openWeaponSheet(!this._sOpen), 'bz-dock-weapon');
    this._dWN = el('span', 'bz-dw-name', 'Weapon'); this._dWY = el('span', 'bz-dw-yield', '--');
    this._dW.append(this._dWN, this._dWY);
    this._dSlo = bt('bz-dock-btn', '1×', () => {
      let nx = SLO[0];
      for (let i = 0; i < SLO.length; i++) if (Math.abs(this._ts - SLO[i]) < 0.03) { nx = SLO[(i + 1) % SLO.length]; break; }
      this._ts = nx; this._syncTime(); this._c('onTimeScaleChange', nx);
    }, 'bz-dock-slomo');
    this._dCam = bt('bz-dock-btn', 'Orbit', () => {
      let ix = CAMS.findIndex((c) => c[0] === this._cam); if (ix < 0) ix = 0;
      const nx = CAMS[(ix + 1) % CAMS.length][0];
      this.setState({ cameraMode: nx }); this._c('onCameraMode', nx);
    }, 'bz-dock-cam');
    this._dZon = bt('bz-dock-btn', 'Zone', () => {
      this._zIdx = (this._zIdx + 1) % ZONES.length;
      const z = ZONES[this._zIdx]; this._dZon.textContent = z[1]; this._c('onZoneJump', z[0]);
    }, 'bz-dock-zone');
    this._dIns = bt('bz-dock-btn', 'Inspect', () => {
      if (!this._probe && !this._heat) this._c('onProbeToggle', true);
      else if (this._probe) { this._c('onProbeToggle', false); this._c('onHeatmapToggle', true); }
      else this._c('onHeatmapToggle', false);
    }, 'bz-dock-inspect');
    this._dRst = bt('bz-dock-btn bz-dock-reset', 'Reset', () => this._c('onReset'), 'bz-dock-reset');
    dk.append(this._dW, this._dSlo, this._dCam, this._dZon, this._dIns, this._dRst);
    r.appendChild(dk);
  }
  _sheet(r) {
    this._sBk = el('div', 'bz-sheet-backdrop bz-hidden', '', 'bz-sheet-backdrop');
    this._sBk.addEventListener('click', () => this.openWeaponSheet(false));
    const sh = el('div', 'bz-weapon-sheet bz-hidden', '', 'bz-weapon-sheet');
    const hd = el('div', 'bz-sheet-handle', '', 'bz-sheet-handle');
    hd.appendChild(el('span', 'bz-sheet-grip'));
    hd.addEventListener('click', () => this.openWeaponSheet(false));
    const top = el('div', 'bz-sheet-head');
    top.append(el('span', 'bz-sheet-title', 'SELECT WEAPON'), bt('bz-sheet-close', '×', () => this.openWeaponSheet(false)));
    const tabs = el('div', 'bz-sheet-tabs', '', 'bz-sheet-tabs');
    CATS.forEach((c) => {
      const b = bt('bz-sheet-tab', c[1], () => { this._cat = c[0]; this._renderLists(); });
      b.dataset.cat = c[0]; this._scbts[c[0]] = b; tabs.appendChild(b);
    });
    this._sList = el('div', 'bz-sheet-list', '', 'bz-sheet-list');
    const sw = el('div', 'bz-sheet-sliders');
    this._ssl = this._mkSl(sw);
    sh.append(hd, top, tabs, this._sList, sw);
    this._wSheet = sh; r.append(this._sBk, sh);
  }
  _pcard(r) {
    const cd = el('div', 'bz-probe-card bz-hidden', '', 'bz-probe-card');
    const hd = el('div', 'bz-probe-head');
    this._pMod = el('span', 'bz-probe-model', 'Swisdak');
    hd.append(el('span', 'bz-probe-title', 'BLAST PROBE'), this._pMod, bt('bz-probe-close', '×', () => this.updateProbe(null)));
    const cv = el('canvas', 'bz-friedlander-canvas', '', 'bz-friedlander-canvas'); cv.width = 240; cv.height = 104;
    this._fCv = cv;
    const gr = el('div', 'bz-probe-grid');
    [['range','Range'],['Z','Z / Slant'],['los','LOS'],['pso','Pso'],['pr','Pr'],['is','Is'],['ta','ta'],['td','td'],['suction','Suction'],['thermal','Thermal']].forEach((f) => {
      const c = el('div', 'bz-probe-cell'), v = el('span', 'bz-probe-val', '--');
      c.append(el('span', 'bz-probe-lbl', f[1]), v); this._pe[f[0]] = v; gr.appendChild(c);
    });
    const mb = el('div', 'bz-probe-badges');
    PMATS.forEach((m) => { const b = el('span', 'bz-badge bz-badge-survive', m[1] + ': --'); this._pmb[m[0]] = b; mb.appendChild(b); });
    const ex = el('div', 'bz-probe-extra');
    this._pTree = el('span', 'bz-badge bz-badge-survive', 'Tree: --'); ex.appendChild(this._pTree);
    PVEHS.forEach((v) => { const b = el('span', 'bz-badge bz-badge-survive', v[1] + ': --'); this._pvb[v[0]] = b; ex.appendChild(b); });
    cd.append(hd, cv, gr, mb, ex); this._pCard = cd; r.appendChild(cd);
  }
  _ret(r) {
    const rt = el('div', 'bz-reticle bz-hidden', '', 'bz-reticle');
    ['bz-ret-h','bz-ret-v','bz-ret-dot','bz-ret-ring','bz-ret-tick bz-ret-t1','bz-ret-tick bz-ret-t2','bz-ret-tick bz-ret-t3'].forEach((c) => rt.appendChild(el('div', c)));
    rt.appendChild(el('div', 'bz-ret-label', '120MM CO-AX'));
    this._retEl = rt; r.appendChild(rt);
  }
  _renderLists() {
    CATS.forEach((c) => {
      if (this._cbts[c[0]]) this._cbts[c[0]].classList.toggle('is-active', c[0] === this._cat);
      if (this._scbts[c[0]]) this._scbts[c[0]].classList.toggle('is-active', c[0] === this._cat);
    });
    const fill = (ctn, map, close) => {
      if (!ctn) return;
      ctn.replaceChildren();
      this._weapons.forEach((w) => {
        if (w.category !== this._cat) return;
        const b = bt(close ? 'bz-sw-btn' : 'bz-w-btn', '', () => {
          this._selId = w.id; this._syncW(); this._c('onSelectWeapon', w.id);
          if (close) this.openWeaponSheet(false);
        });
        b.dataset.weapon = w.id;
        if (w.isNuclear) b.classList.add('is-nuke');
        b.classList.toggle('is-active', w.id === this._selId);
        b.append(el('span', 'bz-w-name', close ? w.name : (w.shortName || w.name)), el('span', 'bz-w-yield', fYld(w)));
        map[w.id] = b; ctn.appendChild(b);
      });
    };
    this._wb = {}; this._swb = {};
    fill(this._wList, this._wb, false); fill(this._sList, this._swb, true);
    this._syncW();
  }
  _syncW() {
    const s = this._sel();
    [this._wb, this._swb].forEach((m) => Object.keys(m).forEach((k) => m[k].classList.toggle('is-active', k === this._selId)));
    if (s) {
      const ys = fYld(s), sn = s.shortName || s.name;
      if (this._pill) this._pill.textContent = sn + ' · ' + ys;
      if (this._dWN) this._dWN.textContent = sn;
      if (this._dWY) this._dWY.textContent = ys;
      if (this._wName) this._wName.textContent = s.name;
      if (this._wMeta) this._wMeta.textContent = (s.isNuclear ? 'Yield ' : 'TNTe ') + ys + ' · ' + (s.isNuclear ? 'G&D 1977 fit (approx)' : (s.sourceNote || (s.isApprox ? 'Approx' : 'Sourced')));
      if (this._wDesc) this._wDesc.textContent = (s.desc || '') + (s.defaultEdgePoint ? ' (Edge preset.)' : '');
    }
    if (this._fireB) this._fireB.classList.toggle('is-highlight', this._cam === 'gunner' || !!(s && s.category === 'armor'));
    this._syncCtx(); this._syncSl();
  }
  _syncCtx() {
    if (!this._mCtx) return;
    const s = this._sel(), sd = this._placed > 0, sf = !sd && (this._cam === 'gunner' || !!(s && s.category === 'armor'));
    this._mCtx.classList.toggle('bz-hidden', !sd && !sf);
    if (sd) { this._mCtx.textContent = 'Detonate All (' + this._placed + ')'; this._mCtx.classList.add('is-warn'); }
    else if (sf) { this._mCtx.textContent = 'Fire 120mm'; this._mCtx.classList.remove('is-warn'); }
  }
  _syncTime() {
    if (this._tLbl) this._tLbl.textContent = this._ts.toFixed(2) + '×';
    if (this._tSl) this._tSl.value = this._ts.toFixed(2);
    if (this._dSlo) {
      this._dSlo.textContent = (this._ts < 0.1 ? this._ts.toFixed(2) : this._ts < 1 ? this._ts.toFixed(1) : '1') + '×';
      this._dSlo.classList.toggle('is-active', this._ts < 0.99);
    }
    CHIPS.forEach((s) => { if (this._chbs[String(s)]) this._chbs[String(s)].classList.toggle('is-active', Math.abs(this._ts - s) < 0.015); });
  }
  _drawWf(wf) {
    const cv = this._fCv; if (!cv || !cv.getContext) return;
    const ctx = cv.getContext('2d'); if (!ctx) return;
    const W = cv.width || 240, H = cv.height || 104, pl = 28, pr = 8, pt = 14, pb = 18, pw = Math.max(10, W - pl - pr), ph = Math.max(10, H - pt - pb);
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#09101a'; ctx.fillRect(0, 0, W, H);
    const ts = wf.timesSec, ps = wf.pressuresKpa, n = Math.min(ts ? ts.length : 0, ps ? ps.length : 0);
    if (n < 2) return;
    const tm = Math.max(1e-3, Number(wf.totalDurSec) || ts[n - 1] || 0.1);
    const pmx = Math.max(0.5, Number(wf.maxKpa) || Number(wf.psoKpa) || 1);
    const pmn = Math.min(-pmx * 0.18, Number(wf.minKpa) || Number(wf.peakSuctionKpa) || 0);
    const sp = Math.max(1, pmx - pmn), tx = (t) => pl + (t / tm) * pw, py = (p) => pt + ((pmx - p) / sp) * ph, y0 = py(0);
    ctx.strokeStyle = 'rgba(148,175,210,0.14)'; ctx.lineWidth = 1;
    for (let g = 1; g <= 3; g++) { const gx = pl + (pw * g) / 4; ctx.beginPath(); ctx.moveTo(gx, pt); ctx.lineTo(gx, pt + ph); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(148,175,210,0.52)'; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(pl, y0); ctx.lineTo(pl + pw, y0); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(245,158,11,0.28)'; ctx.beginPath(); ctx.moveTo(tx(ts[0]), y0);
    for (let i = 0; i < n; i++) ctx.lineTo(tx(ts[i]), py(Math.max(0, ps[i])));
    ctx.lineTo(tx(ts[n - 1]), y0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(56,189,248,0.26)'; ctx.beginPath(); ctx.moveTo(tx(ts[0]), y0);
    for (let i = 0; i < n; i++) ctx.lineTo(tx(ts[i]), py(Math.min(0, ps[i])));
    ctx.lineTo(tx(ts[n - 1]), y0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.6; ctx.beginPath();
    for (let i = 0; i < n; i++) { if (!i) ctx.moveTo(tx(ts[i]), py(ps[i])); else ctx.lineTo(tx(ts[i]), py(ps[i])); }
    ctx.stroke();
    const td = Number(wf.tdSec) || 0;
    if (td > 0 && td < tm) { ctx.strokeStyle = 'rgba(250,204,21,0.6)'; ctx.beginPath(); ctx.moveTo(tx(td), y0 - 4); ctx.lineTo(tx(td), y0 + 4); ctx.stroke(); }
    ctx.font = '9px monospace';
    ctx.fillStyle = '#fde68a'; ctx.fillText('Pso ' + fmt(wf.psoKpa, wf.psoKpa >= 100 ? 0 : 1) + 'kPa', pl + 2, pt - 3);
    ctx.fillStyle = '#7dd3fc'; ctx.fillText('P- ' + fmt(Math.min(0, Number(wf.peakSuctionKpa) || pmn), 1), pl + 2, H - 5);
    ctx.fillStyle = '#9bb0c9'; ctx.fillText('ta ' + fmt(wf.taSec, 2) + 's td ' + fmt(td, 2) + 's', pl + 66, H - 5);
    ctx.fillStyle = '#e2e8f0'; ctx.fillText('Is ' + fmt(wf.isKpaMs, 0), W - 54, pt - 3);
    ctx.fillStyle = '#64748b'; ctx.fillText('0', 16, y0 + 3);
  }
  _syncIns() {
    if (!this._dIns) return;
    this._dIns.textContent = this._probe ? 'Probe' : this._heat ? 'X-Ray' : 'Inspect';
    this._dIns.classList.toggle('is-active', this._probe || this._heat);
  }
  setWeapons(arr, selId) {
    this._weapons = Array.isArray(arr) ? arr.slice() : [];
    if (selId) this._selId = selId;
    else if (!this._selId && this._weapons.length) this._selId = this._weapons[0].id;
    const f = this._sel(); if (f && f.category) this._cat = f.category;
    this._renderLists();
  }
  openWeaponSheet(b) {
    this._sOpen = !!b;
    if (this._wSheet) this._wSheet.classList.toggle('bz-hidden', !this._sOpen);
    if (this._sBk) this._sBk.classList.toggle('bz-hidden', !this._sOpen);
    if (this._dW) this._dW.classList.toggle('is-active', this._sOpen);
  }
  updateTelemetry(d) {
    if (!d) return;
    if (d.weaponName && this._pill) this._pill.textContent = d.weaponName + (d.tntKg || d.yieldKt ? ' · ' + fRaw(d.tntKg, d.isApprox, d.isNuclear, d.yieldKt) : '');
    const pso = Number.isFinite(d.peakPsoKpa) ? fmt(d.peakPsoKpa, d.peakPsoKpa >= 100 ? 0 : 1) + ' kPa' : '-- kPa';
    const dst = Number.isFinite(d.destroyedPct) ? fmt(d.destroyedPct, 1) + '%' : '0%';
    const fps = Number.isFinite(d.fps) ? String(Math.round(d.fps)) : '--';
    if (this._tel.pso) this._tel.pso.textContent = pso; if (this._mPso) this._mPso.textContent = pso;
    if (this._tel.impulse) this._tel.impulse.textContent = Number.isFinite(d.peakImpulseKpaMs) ? fmt(d.peakImpulseKpaMs, 0) + ' kPa·ms' : '-- kPa·ms';
    if (this._tel.arrival) this._tel.arrival.textContent = Number.isFinite(d.arrivalSec) ? fmt(d.arrivalSec, 2) + ' s' : '-- s';
    if (this._tel.crater) this._tel.crater.textContent = Number.isFinite(d.craterDiameter) && d.craterDiameter > 0.05 ? fmt(d.craterDiameter, 1) + '/' + fmt(d.craterDepth, 1) + 'm' : '0.0 m';
    if (this._tel.destroyed) this._tel.destroyed.textContent = dst; if (this._mDst) this._mDst.textContent = dst;
    if (this._tel.debris) this._tel.debris.textContent = Number.isFinite(d.activeDebris) ? String(Math.round(d.activeDebris)) : '0';
    if (this._tel.fps) this._tel.fps.textContent = fps; if (this._mFps) this._mFps.textContent = fps + ' fps';
    if (this._tel.simTime) this._tel.simTime.textContent = Number.isFinite(d.simTime) ? fmt(d.simTime, 1) + ' s' : '0.0 s';
    if (this._tel.trees && Number.isFinite(d.treesSnapped)) this._tel.trees.textContent = String(d.treesSnapped);
    if (this._tel.cars && Number.isFinite(d.carsDestroyed)) this._tel.cars.textContent = String(d.carsDestroyed);
    if (this._tel.fires && Number.isFinite(d.burningCells)) this._tel.fires.textContent = String(d.burningCells);
    if (Number.isFinite(d.placedCount)) {
      this._placed = d.placedCount;
      if (this._detB) { this._detB.textContent = 'Detonate (' + this._placed + ')'; this._detB.classList.toggle('is-highlight', this._placed > 0); }
      this._syncCtx();
    }
  }
  updateProbe(rd) {
    if (!this._pCard) return;
    if (!rd) { this._pCard.classList.add('bz-hidden'); return; }
    this._pCard.classList.remove('bz-hidden');
    const rg = rd.range !== undefined ? rd.range : rd.distance;
    const los = rd.occlusionFactor !== undefined ? rd.occlusionFactor : (rd.transmittance !== undefined ? rd.transmittance : 1);
    const pso = rd.psoKpa !== undefined ? rd.psoKpa : rd.pso, pr = rd.prKpa !== undefined ? rd.prKpa : rd.pr;
    const imp = rd.isKpaMs !== undefined ? rd.isKpaMs : rd.impulse, ta = rd.taSec !== undefined ? rd.taSec : rd.ta, td = rd.tdSec !== undefined ? rd.tdSec : rd.td;
    const pn = rd.pNegKpa !== undefined ? rd.pNegKpa : (rd.waveform ? rd.waveform.peakSuctionKpa : undefined);
    const q = rd.thermalFluenceCalCm2;
    if (this._pMod) this._pMod.textContent = rd.model === 'glasstone_dolan_fit' ? 'G&D Fit ~' : 'Swisdak';
    this._pe.range.textContent = fmt(rg, 1) + ' m';
    this._pe.Z.textContent = rd.slantRange && rd.model === 'glasstone_dolan_fit' ? fmt(rd.slantRange, 0) + ' m' : fmt(rd.Z, 2);
    this._pe.los.textContent = Math.round(Number(los) * 100) + '%';
    this._pe.pso.textContent = fmt(pso, Number(pso) >= 100 ? 0 : 1) + ' kPa';
    this._pe.pr.textContent = fmt(pr, Number(pr) >= 100 ? 0 : 1) + ' kPa';
    this._pe.is.textContent = fmt(imp, 0) + ' kPa·ms';
    this._pe.ta.textContent = fmt(ta, 3) + ' s';
    this._pe.td.textContent = fmt(td, 3) + ' s';
    this._pe.suction.textContent = Number.isFinite(Number(pn)) ? fmt(pn, 1) + ' kPa' : '--';
    this._pe.thermal.textContent = Number(q) > 0 ? fmt(q, 1) + ' cal' : '0';
    this._drawWf(rd.waveform || synWf(rd));
    const outs = rd.outcomes || rd.materials || {};
    PMATS.forEach((m) => { const st = String(outs[m[0]] || 'SURVIVE').toUpperCase(), b = this._pmb[m[0]]; if (b) { b.textContent = m[1] + ': ' + st; b.className = bCls(st); } });
    if (this._pTree) { this._pTree.textContent = 'Tree: ' + shSt(rd.treeOutcome || 'INTACT'); this._pTree.className = bCls(rd.treeOutcome); }
    const vo = rd.vehicleOutcomes || {};
    PVEHS.forEach((v) => { const b = this._pvb[v[0]]; if (b) { b.textContent = v[1] + ': ' + shSt(vo[v[0]] || 'INTACT'); b.className = bCls(vo[v[0]]); } });
  }
  setState(p) {
    if (!p) return;
    if (p.selectedWeaponId !== undefined || p.weaponId !== undefined) {
      this._selId = p.selectedWeaponId || p.weaponId;
      const f = this._sel(); if (f && f.category) this._cat = f.category;
      this._renderLists();
    }
    if (p.cameraMode !== undefined) {
      this._cam = p.cameraMode;
      Object.keys(this._cmbs).forEach((id) => this._cmbs[id].classList.toggle('is-active', id === this._cam));
      if (this._dCam) { const f = CAMS.find((c) => c[0] === this._cam); this._dCam.textContent = f ? f[1] : this._cam; }
      if (this._retEl) this._retEl.classList.toggle('bz-hidden', this._cam !== 'gunner');
      this._syncW();
    }
    if (p.paused !== undefined) {
      this._paused = !!p.paused;
      if (this._pauseB) { this._pauseB.textContent = this._paused ? 'Play' : 'Pause'; this._pauseB.classList.toggle('is-active', this._paused); }
    }
    if (p.timeScale !== undefined && Number.isFinite(Number(p.timeScale))) { this._ts = Number(p.timeScale); this._syncTime(); }
    if (p.airburst !== undefined && Number.isFinite(Number(p.airburst))) { this._hob = Number(p.airburst); this._syncSl(); }
    if (p.fuze !== undefined && Number.isFinite(Number(p.fuze))) { this._fuze = Number(p.fuze); this._syncSl(); }
    if (p.quality !== undefined) {
      this._qual = p.quality === 'perf' ? 'perf' : 'high';
      if (this._qualB) { this._qualB.textContent = this._qual === 'high' ? 'High' : 'Perf'; this._qualB.classList.toggle('is-active', this._qual === 'perf'); }
    }
    if (p.heatmap !== undefined) { this._heat = !!p.heatmap; if (this._heatB) this._heatB.classList.toggle('is-active', this._heat); this._syncIns(); }
    if (p.probeMode !== undefined) { this._probe = !!p.probeMode; if (this._probeB) this._probeB.classList.toggle('is-active', this._probe); this._syncIns(); }
    if (p.muted !== undefined) {
      this._muted = !!p.muted;
      if (this._muteB) { this._muteB.textContent = this._muted ? 'Muted' : 'Sound'; this._muteB.classList.toggle('is-active', this._muted); }
    }
    if (p.placedCount !== undefined && Number.isFinite(Number(p.placedCount))) {
      this._placed = Number(p.placedCount);
      if (this._detB) { this._detB.textContent = 'Detonate (' + this._placed + ')'; this._detB.classList.toggle('is-highlight', this._placed > 0); }
      this._syncCtx();
    }
  }
  showToast(msg) {
    if (!this._toast) return;
    this._toast.textContent = String(msg || '');
    this._toast.classList.remove('bz-hidden');
    if (this._tTimer) clearTimeout(this._tTimer);
    this._tTimer = setTimeout(() => { this._tTimer = null; if (this._toast) this._toast.classList.add('bz-hidden'); }, 3000);
  }
  setCollapsed(b) {
    this._col = !!b;
    if (this._root) this._root.classList.toggle('bz-collapsed', this._col);
    if (this._colB) this._colB.textContent = this._col ? 'Controls' : 'Hide';
  }
  dispose() {
    if (this._tTimer) { clearTimeout(this._tTimer); this._tTimer = null; }
    window.removeEventListener('keydown', this._onKey);
    if (this._root && this._root.replaceChildren) this._root.replaceChildren();
    this._root = null; this._cb = {};
    this._wb = {}; this._swb = {}; this._cbts = {}; this._scbts = {}; this._cmbs = {}; this._chbs = {};
    this._tel = {}; this._pe = {}; this._pmb = {}; this._pvb = {};
  }
}

BZ.UI = BZUI;
})();
