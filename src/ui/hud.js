/* Blast Zone v4 — Responsive HUD (Desktop Side Panel + Mobile Thumb-Dock & Weapons Sheet + Probe Card) */
import { WEAPON_CATEGORIES, formatWeaponYield } from '../physics/weapons.js';
import { QUALITY_ORDER, QUALITY_PRESETS } from '../core/quality.js';
import { CAMERA_PRESETS } from '../core/input.js';

const CAM_KEYS = ['urban', 'armor', 'bunker', 'forest', 'overview'];
const SLOMO_VALS = [1.0, 0.2, 0.05];

function makeEl(tag, cls, text, id) {
  const n = document.createElement(tag);
  if (id) n.id = id;
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = String(text);
  return n;
}

function makeBtn(cls, text, onClick, id) {
  const b = makeEl('button', cls, text, id);
  b.type = 'button';
  if (onClick) b.addEventListener('click', onClick);
  return b;
}

function fmt(v, digits = 1, fallback = '--') {
  const n = Number(v);
  return Number.isFinite(n) ? n.toFixed(digits) : fallback;
}

function badgeClassFor(val) {
  const s = String(val || '').toUpperCase();
  if (/^(FAIL|SNAP|KILL|DESTROYED|TOSS|TURRET_TOSS|CATASTROPHIC_KILL|IGNITE)$/.test(s)) {
    return 'bz-badge bz-badge-fail';
  }
  if (/^(DAMAGED|SCORCH|STRIP|BEND|MOBILITY|CRUSH|FLIP|PARTIAL|PARTIAL_PEN)$/.test(s)) {
    return 'bz-badge bz-badge-damaged';
  }
  return 'bz-badge bz-badge-survive';
}

export class BlastZoneHUD {
  constructor(rootEl, callbacks = {}) {
    this.root = rootEl;
    this.cb = callbacks;
    this.weapons = [];
    this.selectedId = null;
    this.activeCat = 'bombs';
    this.sheetCat = 'all';
    this.activeCam = 'urban';
    this.camIndex = 0;
    this.quality = 'ultra';
    this.timeScale = 1.0;
    this.probeMode = false;
    this.muted = false;
    this.airburst = 0;
    this.fuze = 0;
    this.placedCount = 0;
    this.collapsed = false;
    this.sheetOpen = false;
    this.settingsOpen = false;
    this._toastTimer = null;

    this._camBtns = new Map();
    this._catBtns = new Map();
    this._sheetCatBtns = new Map();
    this._qualityBtns = new Map();
    this._slomoBtns = new Map();

    this._onKeyDown = (e) => {
      if (e.code === 'Escape') {
        if (this.sheetOpen) this.openWeaponSheet(false);
        if (this.settingsOpen) this.toggleSettings(false);
      }
    };
    window.addEventListener('keydown', this._onKeyDown);

    this._build();
  }

  _selectedWeapon() {
    return this.weapons.find((w) => w.id === this.selectedId) || this.weapons[0] || null;
  }

  _build() {
    this.root.className = 'bz-hud-root';
    this.root.replaceChildren();

    this._buildTopBar();
    this._buildLeftPanel();
    this._buildTelemetryCard();
    this._buildMobileDock();
    this._buildWeaponSheet();
    this._buildSettingsPopover();
    this._buildProbeCard();

    this._toast = makeEl('div', 'bz-toast bz-hidden', '', 'bz-toast');
    this.root.appendChild(this._toast);
  }

  _buildTopBar() {
    const bar = makeEl('div', 'bz-topbar', '', 'bz-topbar');

    const brand = makeEl('div', 'bz-brand');
    brand.appendChild(makeEl('span', 'bz-title', 'BLAST ZONE v4'));
    this._weaponPill = makeEl('span', 'bz-weapon-pill', 'Mk 84');
    brand.appendChild(this._weaponPill);
    bar.appendChild(brand);

    // Mobile compact telemetry
    const mob = makeEl('div', 'bz-topbar-mobile');
    this._mPso = makeEl('span', 'bz-mtel', '-- kPa');
    this._mDst = makeEl('span', 'bz-mtel', '0%');
    this._mFps = makeEl('span', 'bz-mtel', '-- fps');
    mob.append(this._mPso, this._mDst, this._mFps);
    bar.appendChild(mob);

    // Desktop bar controls
    const dk = makeEl('div', 'bz-topbar-desktop');
    const camGrp = makeEl('div', 'bz-btn-group');
    for (const key of CAM_KEYS) {
      const label = CAMERA_PRESETS[key]?.label || key;
      const b = makeBtn('bz-btn', label, () => {
        this.setActiveCamera(key);
        this.cb.onCameraPreset?.(key);
      });
      this._camBtns.set(key, b);
      camGrp.appendChild(b);
    }

    const utilGrp = makeEl('div', 'bz-btn-group');
    this._probeBtn = makeBtn('bz-btn', 'Inspect', () => {
      this.cb.onProbeToggle?.(!this.probeMode);
    });
    this._muteBtn = makeBtn('bz-btn', 'Audio On', () => {
      this.cb.onMuteToggle?.(!this.muted);
    });
    this._resetBtn = makeBtn('bz-btn bz-btn-danger', 'Reset', () => {
      this.cb.onReset?.();
    });
    this._collapseBtn = makeBtn('bz-btn', 'Hide UI', () => {
      this.collapsed = !this.collapsed;
      this._leftPanel.classList.toggle('is-collapsed', this.collapsed);
      this._collapseBtn.textContent = this.collapsed ? 'Arsenal' : 'Hide UI';
    });
    utilGrp.append(this._probeBtn, this._muteBtn, this._resetBtn, this._collapseBtn);

    dk.append(camGrp, utilGrp);
    bar.appendChild(dk);
    this.root.appendChild(bar);
  }

  _buildLeftPanel() {
    const p = makeEl('div', 'bz-panel bz-panel-left', '', 'bz-panel-left');
    const title = makeEl('div', 'bz-panel-title');
    title.append(makeEl('span', '', 'ARSENAL (22)'), makeEl('span', '', 'CLICK TO FIRE'));
    p.appendChild(title);

    const tabs = makeEl('div', 'bz-cat-tabs');
    for (const cat of WEAPON_CATEGORIES) {
      const b = makeBtn('bz-cat-btn', cat.label, () => {
        this.activeCat = cat.id;
        this._renderWeaponLists();
      });
      this._catBtns.set(cat.id, b);
      tabs.appendChild(b);
    }
    p.appendChild(tabs);

    this._deskWeaponList = makeEl('div', 'bz-weapon-list');
    p.appendChild(this._deskWeaponList);

    const info = makeEl('div', 'bz-weapon-info');
    this._wInfoName = makeEl('div', 'bz-winfo-name', '');
    this._wInfoMeta = makeEl('div', 'bz-winfo-meta', '');
    this._wInfoDesc = makeEl('div', 'bz-winfo-desc', '');
    info.append(this._wInfoName, this._wInfoMeta, this._wInfoDesc);
    p.appendChild(info);

    // Burst height / HOB slider
    const hobRow = makeEl('div', 'bz-slider-row');
    const hobHead = makeEl('div', 'bz-slider-head');
    this._hobVal = makeEl('span', 'bz-slider-val', '0 m');
    hobHead.append(makeEl('span', '', 'Height of Burst'), this._hobVal);
    this._hobSlider = makeEl('input', 'bz-slider');
    this._hobSlider.type = 'range';
    this._hobSlider.min = '0';
    this._hobSlider.max = '80';
    this._hobSlider.step = '1';
    this._hobSlider.value = '0';
    this._hobSlider.addEventListener('input', () => {
      const v = Number(this._hobSlider.value);
      this.airburst = v;
      this._hobVal.textContent = Math.round(v) + ' m';
      this.cb.onAirburstChange?.(v);
    });
    hobRow.append(hobHead, this._hobSlider);
    p.appendChild(hobRow);

    // Fuze delay slider
    const fzRow = makeEl('div', 'bz-slider-row');
    const fzHead = makeEl('div', 'bz-slider-head');
    this._fzVal = makeEl('span', 'bz-slider-val', '0.0 s');
    fzHead.append(makeEl('span', '', 'Fuze Delay'), this._fzVal);
    this._fzSlider = makeEl('input', 'bz-slider');
    this._fzSlider.type = 'range';
    this._fzSlider.min = '0';
    this._fzSlider.max = '5';
    this._fzSlider.step = '0.1';
    this._fzSlider.value = '0';
    this._fzSlider.addEventListener('input', () => {
      const v = Number(this._fzSlider.value);
      this.fuze = v;
      this._fzVal.textContent = v.toFixed(1) + ' s';
      this.cb.onFuzeChange?.(v);
    });
    fzRow.append(fzHead, this._fzSlider);
    p.appendChild(fzRow);

    const actions = makeEl('div', 'bz-panel-actions');
    this._detPlacedBtn = makeBtn('bz-btn bz-btn-danger', 'Detonate (0)', () => {
      this.cb.onDetonateAll?.();
    });
    this._fireCenterBtn = makeBtn('bz-btn bz-btn-primary', 'Fire at View', () => {
      this.cb.onFireAtView?.();
    });
    actions.append(this._fireCenterBtn, this._detPlacedBtn);
    p.appendChild(actions);

    this._leftPanel = p;
    this.root.appendChild(p);
  }

  _buildTelemetryCard() {
    const card = makeEl('div', 'bz-telemetry-card', '', 'bz-telemetry-card');
    card.appendChild(makeEl('div', 'bz-panel-title', 'TELEMETRY & QUALITY'));

    const grid = makeEl('div', 'bz-tel-grid');
    const addStat = (label) => {
      const wrap = makeEl('div', 'bz-tel-item');
      wrap.appendChild(makeEl('span', 'bz-tel-lbl', label));
      const val = makeEl('span', 'bz-tel-val', '--');
      wrap.appendChild(val);
      grid.appendChild(wrap);
      return val;
    };
    this._tPso = addStat('Peak Pso');
    this._tImp = addStat('Impulse');
    this._tCrater = addStat('Crater');
    this._tDest = addStat('Destroyed');
    this._tTrees = addStat('Trees Hit');
    this._tFps = addStat('FPS');
    card.appendChild(grid);

    const settings = makeEl('div', 'bz-settings-row');
    settings.appendChild(makeEl('span', 'bz-tel-lbl', 'Graphics Preset'));
    const qRow = makeEl('div', 'bz-quality-pills');
    for (const qk of QUALITY_ORDER) {
      const qb = makeBtn('bz-qbtn', QUALITY_PRESETS[qk].label, () => {
        this.cb.onQualityChange?.(qk);
      });
      this._qualityBtns.set(qk, qb);
      qRow.appendChild(qb);
    }
    settings.appendChild(qRow);

    settings.appendChild(makeEl('span', 'bz-tel-lbl', 'Time Scale'));
    const sRow = makeEl('div', 'bz-slomo-pills');
    for (const sv of SLOMO_VALS) {
      const sb = makeBtn('bz-qbtn', sv + 'x', () => {
        this.cb.onTimeScaleChange?.(sv);
      });
      this._slomoBtns.set(sv, sb);
      sRow.appendChild(sb);
    }
    settings.appendChild(sRow);

    card.appendChild(settings);
    this.root.appendChild(card);
  }

  _buildMobileDock() {
    const dock = makeEl('div', 'bz-dock', '', 'bz-dock');

    const fireBtn = makeBtn('bz-dock-btn bz-dock-btn-fire', '', () => {
      this.cb.onFireAtView?.();
    }, 'bz-dock-fire');
    fireBtn.append(makeEl('span', 'bz-dock-lbl', 'Fire'), makeEl('span', 'bz-dock-sub', 'Target'));

    this._dockWeaponSub = makeEl('span', 'bz-dock-sub', 'Mk 84');
    const weapBtn = makeBtn('bz-dock-btn', '', () => {
      this.openWeaponSheet(!this.sheetOpen);
    }, 'bz-dock-weapon');
    weapBtn.append(makeEl('span', 'bz-dock-lbl', 'Weapon'), this._dockWeaponSub);

    this._dockInspectBtn = makeBtn('bz-dock-btn', '', () => {
      this.cb.onProbeToggle?.(!this.probeMode);
    }, 'bz-dock-inspect');
    this._dockInspectBtn.append(makeEl('span', 'bz-dock-lbl', 'Inspect'), makeEl('span', 'bz-dock-sub', 'Probe'));

    this._dockCamSub = makeEl('span', 'bz-dock-sub', 'Urban');
    const camBtn = makeBtn('bz-dock-btn', '', () => {
      this.camIndex = (this.camIndex + 1) % CAM_KEYS.length;
      const key = CAM_KEYS[this.camIndex];
      this.setActiveCamera(key);
      this.cb.onCameraPreset?.(key);
    }, 'bz-dock-cam');
    camBtn.append(makeEl('span', 'bz-dock-lbl', 'Camera'), this._dockCamSub);

    const setBtn = makeBtn('bz-dock-btn', '', () => {
      this.toggleSettings(!this.settingsOpen);
    }, 'bz-dock-settings');
    setBtn.append(makeEl('span', 'bz-dock-lbl', 'More'), makeEl('span', 'bz-dock-sub', 'Qual/Rst'));

    dock.append(fireBtn, weapBtn, this._dockInspectBtn, camBtn, setBtn);
    this.root.appendChild(dock);
  }

  _buildWeaponSheet() {
    this._sheetBackdrop = makeEl('div', 'bz-sheet-backdrop bz-hidden', '', 'bz-sheet-backdrop');
    this._sheetBackdrop.addEventListener('click', () => this.openWeaponSheet(false));

    const sheet = makeEl('div', 'bz-weapon-sheet', '', 'bz-weapon-sheet');
    const handle = makeEl('div', 'bz-sheet-handle', '', 'bz-sheet-handle');
    handle.addEventListener('click', () => this.openWeaponSheet(false));
    sheet.appendChild(handle);

    const header = makeEl('div', 'bz-sheet-header');
    header.append(
      makeEl('span', 'bz-panel-title', 'SELECT WEAPON (22)'),
      makeBtn('bz-btn', 'Close', () => this.openWeaponSheet(false))
    );
    sheet.appendChild(header);

    const tabs = makeEl('div', 'bz-sheet-tabs', '', 'bz-sheet-tabs');
    for (const cat of WEAPON_CATEGORIES) {
      const b = makeBtn('bz-cat-btn', cat.label, () => {
        this.sheetCat = this.sheetCat === cat.id ? 'all' : cat.id;
        this._renderWeaponLists();
      });
      this._sheetCatBtns.set(cat.id, b);
      tabs.appendChild(b);
    }
    sheet.appendChild(tabs);

    this._sheetList = makeEl('div', 'bz-sheet-list', '', 'bz-sheet-list');
    sheet.appendChild(this._sheetList);

    this._sheetAllRow = makeEl('div', 'bz-panel-actions');
    const showAllBtn = makeBtn('bz-btn', 'All 22 Weapons', () => {
      this.sheetCat = 'all';
      this._renderWeaponLists();
    });
    const rstBtn = makeBtn('bz-btn bz-btn-danger', 'Reset Range', () => {
      this.openWeaponSheet(false);
      this.cb.onReset?.();
    });
    this._sheetAllRow.append(showAllBtn, rstBtn);
    sheet.appendChild(this._sheetAllRow);

    this._weaponSheet = sheet;
    this.root.append(this._sheetBackdrop, sheet);
  }

  _buildSettingsPopover() {
    const pop = makeEl('div', 'bz-settings-popover bz-hidden', '', 'bz-settings-popover');
    const head = makeEl('div', 'bz-probe-head');
    head.append(makeEl('span', 'bz-probe-title', 'SETTINGS'), makeBtn('bz-btn', 'X', () => this.toggleSettings(false)));
    pop.appendChild(head);

    pop.appendChild(makeEl('div', 'bz-tel-lbl', 'Graphics Quality'));
    const qRow = makeEl('div', 'bz-quality-pills');
    qRow.style.margin = '4px 0 8px';
    for (const qk of QUALITY_ORDER) {
      const qb = makeBtn('bz-qbtn', QUALITY_PRESETS[qk].label, () => {
        this.cb.onQualityChange?.(qk);
      });
      qRow.appendChild(qb);
    }
    this._popQualityRow = qRow;
    pop.appendChild(qRow);

    pop.appendChild(makeEl('div', 'bz-tel-lbl', 'Camera Presets'));
    const cRow = makeEl('div', 'bz-quality-pills');
    cRow.style.gridTemplateColumns = 'repeat(3, 1fr)';
    cRow.style.margin = '4px 0 8px';
    for (const ck of CAM_KEYS) {
      cRow.appendChild(
        makeBtn('bz-qbtn', CAMERA_PRESETS[ck].label, () => {
          this.setActiveCamera(ck);
          this.cb.onCameraPreset?.(ck);
          this.toggleSettings(false);
        })
      );
    }
    pop.appendChild(cRow);

    const actions = makeEl('div', 'bz-panel-actions');
    this._popMuteBtn = makeBtn('bz-btn', 'Toggle Audio', () => this.cb.onMuteToggle?.(!this.muted));
    const rst = makeBtn('bz-btn bz-btn-danger', 'Reset World', () => {
      this.cb.onReset?.();
      this.toggleSettings(false);
    });
    actions.append(this._popMuteBtn, rst);
    pop.appendChild(actions);

    this._settingsPop = pop;
    this.root.appendChild(pop);
  }

  _buildProbeCard() {
    const card = makeEl('div', 'bz-probe-card bz-hidden', '', 'bz-probe-card');
    const head = makeEl('div', 'bz-probe-head');
    head.append(
      makeEl('span', 'bz-probe-title', 'INSPECT PROBE'),
      makeBtn('bz-btn', 'Close', () => {
        card.classList.add('bz-hidden');
        this.cb.onClearProbe?.();
      })
    );
    card.appendChild(head);

    const m = makeEl('div', 'bz-probe-metrics');
    const mkM = (lbl) => {
      const box = makeEl('div', 'bz-pm');
      box.appendChild(makeEl('div', 'bz-pm-l', lbl));
      const v = makeEl('div', 'bz-pm-v', '--');
      box.appendChild(v);
      m.appendChild(box);
      return v;
    };
    this._pPso = mkM('Peak Pso');
    this._pImp = mkM('Impulse');
    this._pArr = mkM('Arrival');
    this._pDur = mkM('Pos Dur');
    this._pThm = mkM('Thermal');
    this._pRng = mkM('Range');
    card.appendChild(m);

    this._wfCanvas = makeEl('canvas', '', '', 'bz-friedlander-canvas');
    this._wfCanvas.width = 286;
    this._wfCanvas.height = 78;
    card.appendChild(this._wfCanvas);

    this._probeBadges = makeEl('div', 'bz-badge-row');
    card.appendChild(this._probeBadges);

    this._probeCard = card;
    this.root.appendChild(card);
  }

  setWeapons(weapons, selectedId) {
    this.weapons = Array.isArray(weapons) ? weapons : [];
    if (selectedId) {
      this.selectedId = selectedId;
      const found = this._selectedWeapon();
      if (found) this.activeCat = found.category;
    }
    this._renderWeaponLists();
    this._syncSelectedInfo();
  }

  selectWeapon(id) {
    this.selectedId = id;
    const w = this._selectedWeapon();
    if (w) {
      this.airburst = w.defaultHob || 0;
      const maxH = w.maxHob || (w.isNuclear ? 350 : 80);
      this._hobSlider.max = String(maxH);
      this._hobSlider.value = String(Math.max(0, Math.min(maxH, this.airburst)));
      this._hobVal.textContent = Math.round(Math.max(0, this.airburst)) + ' m';
    }
    this._renderWeaponLists();
    this._syncSelectedInfo();
  }

  _syncSelectedInfo() {
    const w = this._selectedWeapon();
    if (!w) return;
    const short = w.shortName || w.name;
    this._weaponPill.textContent = short + ' · ' + formatWeaponYield(w);
    this._dockWeaponSub.textContent = short;
    this._wInfoName.textContent = w.name;
    this._wInfoMeta.textContent = formatWeaponYield(w) + ' · ' + (w.sourceNote || '');
    this._wInfoDesc.textContent = w.desc || '';
  }

  _renderWeaponLists() {
    for (const [k, btn] of this._catBtns.entries()) {
      btn.classList.toggle('is-active', k === this.activeCat);
    }
    for (const [k, btn] of this._sheetCatBtns.entries()) {
      btn.classList.toggle('is-active', k === this.sheetCat);
    }

    const deskFiltered =
      this.activeCat === 'all'
        ? this.weapons
        : this.weapons.filter((w) => w.category === this.activeCat);
    const sheetFiltered =
      this.sheetCat === 'all'
        ? this.weapons
        : this.weapons.filter((w) => w.category === this.sheetCat);

    const fill = (container, items, closeOnPick) => {
      container.replaceChildren();
      for (const w of items) {
        const b = makeBtn('bz-wbtn' + (w.id === this.selectedId ? ' is-active' : ''), '', () => {
          this.selectWeapon(w.id);
          this.cb.onSelectWeapon?.(w.id);
          if (closeOnPick) this.openWeaponSheet(false);
        });
        b.dataset.weaponId = w.id;
        b.append(
          makeEl('span', 'bz-wbtn-name', w.name),
          makeEl('span', 'bz-wbtn-yield', formatWeaponYield(w))
        );
        container.appendChild(b);
      }
    };

    fill(this._deskWeaponList, deskFiltered, false);
    fill(this._sheetList, sheetFiltered, true);
  }

  setActiveCamera(key) {
    this.activeCam = key;
    const idx = CAM_KEYS.indexOf(key);
    if (idx >= 0) this.camIndex = idx;
    for (const [k, b] of this._camBtns.entries()) {
      b.classList.toggle('is-active', k === key);
    }
    this._dockCamSub.textContent = CAMERA_PRESETS[key]?.label || key;
  }

  openWeaponSheet(open) {
    this.sheetOpen = !!open;
    if (this.sheetOpen) {
      // Show all weapons if opened via button so mobile/desktop testers see all 22 immediately
      this._renderWeaponLists();
      this._weaponSheet.classList.add('is-open');
      this._sheetBackdrop.classList.remove('bz-hidden');
    } else {
      this._weaponSheet.classList.remove('is-open');
      this._sheetBackdrop.classList.add('bz-hidden');
    }
  }

  toggleSettings(open) {
    this.settingsOpen = !!open;
    this._settingsPop.classList.toggle('bz-hidden', !this.settingsOpen);
  }

  setState(partial = {}) {
    if (partial.quality !== undefined) {
      this.quality = partial.quality;
      for (const [k, b] of this._qualityBtns.entries()) {
        b.classList.toggle('is-active', k === this.quality);
      }
      const popBtns = this._popQualityRow.querySelectorAll('.bz-qbtn');
      QUALITY_ORDER.forEach((qk, idx) => {
        popBtns[idx]?.classList.toggle('is-active', qk === this.quality);
      });
    }
    if (partial.timeScale !== undefined) {
      this.timeScale = partial.timeScale;
      for (const [v, b] of this._slomoBtns.entries()) {
        b.classList.toggle('is-active', Math.abs(v - this.timeScale) < 0.01);
      }
    }
    if (partial.probeMode !== undefined) {
      this.probeMode = !!partial.probeMode;
      this._probeBtn.classList.toggle('is-active', this.probeMode);
      this._dockInspectBtn.classList.toggle('is-active', this.probeMode);
    }
    if (partial.muted !== undefined) {
      this.muted = !!partial.muted;
      this._muteBtn.textContent = this.muted ? 'Muted' : 'Audio On';
      this._muteBtn.classList.toggle('is-active', this.muted);
      this._popMuteBtn.textContent = this.muted ? 'Unmute Audio' : 'Mute Audio';
    }
    if (partial.placedCount !== undefined) {
      this.placedCount = partial.placedCount;
      this._detPlacedBtn.textContent = `Detonate (${this.placedCount})`;
    }
  }

  updateTelemetry(t = {}) {
    const psoText = Number.isFinite(t.peakPsoKpa) ? `${t.peakPsoKpa.toFixed(1)} kPa` : '--';
    const impText = Number.isFinite(t.peakImpulseKpaMs) ? `${Math.round(t.peakImpulseKpaMs)} kPa·ms` : '--';
    const crText = t.craterDiameter > 0 ? `${t.craterDiameter.toFixed(1)} m` : '0 m';
    const dstText = `${Math.round(t.destroyedPct || 0)}%`;
    const fpsText = `${Math.round(t.fps || 0)}`;

    this._tPso.textContent = psoText;
    this._tImp.textContent = impText;
    this._tCrater.textContent = crText;
    this._tDest.textContent = dstText;
    this._tTrees.textContent = String(t.treesSnapped || 0);
    this._tFps.textContent = fpsText;

    this._mPso.textContent = psoText;
    this._mDst.textContent = dstText;
    this._mFps.textContent = `${fpsText} fps`;
    if (t.placedCount !== undefined) {
      this._detPlacedBtn.textContent = `Detonate (${t.placedCount})`;
    }
  }

  updateProbe(reading) {
    if (!reading) {
      this._probeCard.classList.add('bz-hidden');
      return;
    }
    this._probeCard.classList.remove('bz-hidden');
    this._pPso.textContent = `${fmt(reading.psoKpa, 1)} kPa`;
    this._pImp.textContent = `${fmt(reading.isKpaMs, 0)} kPa·ms`;
    this._pArr.textContent = `${fmt(reading.taSec, 3)} s`;
    this._pDur.textContent = `${fmt(reading.tdSec, 3)} s`;
    this._pThm.textContent = `${fmt(reading.thermalFluenceCalCm2, 1)} cal`;
    this._pRng.textContent = `${fmt(reading.range, 0)} m`;

    this._probeBadges.replaceChildren();
    const out = reading.outcomes || {};
    for (const key of ['glass', 'timber', 'brick', 'cmu', 'concrete', 'steel']) {
      if (out[key]) {
        this._probeBadges.appendChild(makeEl('span', badgeClassFor(out[key]), `${key}: ${out[key]}`));
      }
    }
    if (reading.treeOutcome) {
      this._probeBadges.appendChild(makeEl('span', badgeClassFor(reading.treeOutcome), `tree: ${reading.treeOutcome}`));
    }
    this._drawWaveform(reading.waveform);
  }

  _drawWaveform(wf) {
    const canvas = this._wfCanvas;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !wf || !wf.pressuresKpa?.length) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const pArr = wf.pressuresKpa;
    const maxP = Math.max(1, wf.maxKpa || 1);
    const minP = Math.min(-0.5, wf.minKpa || -0.5);
    const span = maxP - minP;
    const zeroY = h - 8 - ((0 - minP) / span) * (h - 18);

    // Zero axis
    ctx.strokeStyle = 'rgba(148,163,184,0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, zeroY);
    ctx.lineTo(w, zeroY);
    ctx.stroke();

    // Positive & negative curve
    ctx.beginPath();
    for (let i = 0; i < pArr.length; i++) {
      const x = (i / (pArr.length - 1)) * w;
      const y = h - 8 - ((pArr[i] - minP) / span) * (h - 18);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.lineTo(w, zeroY);
    ctx.lineTo(0, zeroY);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(245, 158, 11, 0.42)');
    grad.addColorStop(Math.max(0.01, Math.min(0.99, zeroY / h)), 'rgba(245, 158, 11, 0.08)');
    grad.addColorStop(1, 'rgba(56, 189, 248, 0.25)');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '10px system-ui, sans-serif';
    ctx.fillText(`Pso ${fmt(wf.psoKpa, 1)} kPa`, 6, 12);
    ctx.fillText(`td ${fmt(wf.tdSec, 2)}s`, w - 58, 12);
    if (wf.peakSuctionKpa < -0.1) {
      ctx.fillStyle = '#7dd3fc';
      ctx.fillText(`suction ${fmt(wf.peakSuctionKpa, 1)} kPa`, 6, h - 4);
    }
  }

  showToast(msg, durationMs = 2200) {
    if (!this._toast) return;
    this._toast.textContent = String(msg);
    this._toast.classList.remove('bz-hidden');
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this._toast.classList.add('bz-hidden');
    }, durationMs);
  }

  dispose() {
    window.removeEventListener('keydown', this._onKeyDown);
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this.root.replaceChildren();
  }
}
