/* Blast Zone v4 — Desktop + Hardened Mobile Orbit/Pan/Zoom Controls & Presets */
import * as THREE from 'three';

const SPEED_OF_SOUND = 343;
const MAP_BOUND = 485;
const MIN_PHI = 0.08;
const MAX_PHI = 1.48;
const MIN_RADIUS = 14;
const MAX_RADIUS = 720;

export const CAMERA_PRESETS = {
  urban: {
    label: 'Urban',
    target: [-152, 22, -158],
    theta: 0.72,
    phi: 1.22,
    radius: 175
  },
  armor: {
    label: 'Armor Bay',
    target: [-140, 1.8, 157],
    theta: 0.58,
    phi: 1.29,
    radius: 28
  },
  bunker: {
    label: 'Bunker',
    target: [180, 6, 180],
    theta: -2.35,
    phi: 1.20,
    radius: 145
  },
  forest: {
    label: 'Forest',
    target: [180, 7, -180],
    theta: -0.78,
    phi: 1.22,
    radius: 140
  },
  overview: {
    label: 'Overview',
    target: [0, 12, 0],
    theta: 0.65,
    phi: 1.02,
    radius: 440
  }
};

function clampFinite(v, lo, hi, fallback) {
  if (!Number.isFinite(v)) return fallback;
  return v < lo ? lo : v > hi ? hi : v;
}

function normalizePresetKey(name) {
  if (!name || typeof name !== 'string') return 'overview';
  const k = name.toLowerCase().replace(/[\s_-]+/g, '');
  if (k === 'urban' || k === 'city' || k === 'urbandistrict') return 'urban';
  if (k === 'armor' || k === 'armorbay' || k === 'vehiclebay' || k === 'vehicles') return 'armor';
  if (k === 'bunker' || k === 'bunkercompound' || k === 'compound') return 'bunker';
  if (k === 'forest' || k === 'trees' || k === 'woods') return 'forest';
  return 'overview';
}

export class CameraController {
  constructor(camera, domElement, world, options = {}) {
    this.camera = camera;
    this.dom = domElement;
    this.world = world;
    this.onTap = typeof options.onTap === 'function' ? options.onTap : null;
    this.onPointerMoveWorld = typeof options.onPointerMoveWorld === 'function' ? options.onPointerMoveWorld : null;

    this.theta = 0.65;
    this.phi = 0.88;
    this.radius = 470;
    this.target = new THREE.Vector3(0, 8, 0);

    this._goalTheta = this.theta;
    this._goalPhi = this.phi;
    this._goalRadius = this.radius;
    this._goalTarget = this.target.clone();

    // Shake state
    this._shakeEnergy = 0;
    this._shakePhase = 0;
    this._delayedShakes = [];

    // Pointer tracking
    this._isDown = false;
    this._btn = 0;
    this._dragged = false;
    this._downX = 0;
    this._downY = 0;
    this._lastX = 0;
    this._lastY = 0;
    this._downTime = 0;

    // Touch tracking (always clientX/clientY ONLY)
    this._touches = new Map();
    this._pinchDist = 0;
    this._pinchMidX = 0;
    this._pinchMidY = 0;
    this._touchMovedMax = 0;
    this._touchStartTime = 0;
    this._touchWasMulti = false;
    this._touchStartX = 0;
    this._touchStartY = 0;

    // Keyboard pan
    this._keys = new Set();

    this._bindEvents();
    this.setCamera('urban', true);
    if (typeof window !== 'undefined' && (window.innerWidth <= 768 || window.innerHeight > window.innerWidth)) {
      this._goalTarget.set(-152, 20, -158);
      this._goalTheta = 0.72;
      this._goalPhi = 1.20;
      this._goalRadius = 165;
      this.target.copy(this._goalTarget);
      this.theta = this._goalTheta;
      this.phi = this._goalPhi;
      this.radius = this._goalRadius;
      this._applyTransform();
    }
  }

  _terrainY(x, z) {
    if (this.world && typeof this.world.getTerrainHeight === 'function') {
      const y = this.world.getTerrainHeight(x, z);
      if (Number.isFinite(y)) return y;
    }
    return 0;
  }

  _sanitizeState() {
    this._goalTheta = Number.isFinite(this._goalTheta) ? this._goalTheta : 0.65;
    this._goalPhi = clampFinite(this._goalPhi, MIN_PHI, MAX_PHI, 1.0);
    this._goalRadius = clampFinite(this._goalRadius, MIN_RADIUS, MAX_RADIUS, 160);
    this._goalTarget.x = clampFinite(this._goalTarget.x, -MAP_BOUND, MAP_BOUND, 0);
    this._goalTarget.z = clampFinite(this._goalTarget.z, -MAP_BOUND, MAP_BOUND, 0);
    this._goalTarget.y = clampFinite(this._goalTarget.y, -2, 160, 6);

    this.theta = Number.isFinite(this.theta) ? this.theta : this._goalTheta;
    this.phi = clampFinite(this.phi, MIN_PHI, MAX_PHI, this._goalPhi);
    this.radius = clampFinite(this.radius, MIN_RADIUS, MAX_RADIUS, this._goalRadius);
    this.target.x = clampFinite(this.target.x, -MAP_BOUND, MAP_BOUND, this._goalTarget.x);
    this.target.z = clampFinite(this.target.z, -MAP_BOUND, MAP_BOUND, this._goalTarget.z);
    this.target.y = clampFinite(this.target.y, -2, 160, this._goalTarget.y);
  }

  _applyTransform(shakeX = 0, shakeY = 0, shakeZ = 0) {
    this._sanitizeState();
    const sinPhi = Math.sin(this.phi);
    const cosPhi = Math.cos(this.phi);
    const sinTheta = Math.sin(this.theta);
    const cosTheta = Math.cos(this.theta);

    let cx = this.target.x + this.radius * sinPhi * sinTheta;
    let cy = this.target.y + this.radius * cosPhi;
    let cz = this.target.z + this.radius * sinPhi * cosTheta;

    const minY = this._terrainY(cx, cz) + 2.0;
    if (Number.isFinite(minY) && cy < minY) cy = minY;

    if (!Number.isFinite(cx) || !Number.isFinite(cy) || !Number.isFinite(cz)) return;

    this.camera.position.set(cx + shakeX, cy + shakeY, cz + shakeZ);
    this.camera.lookAt(
      this.target.x + shakeX * 0.35,
      this.target.y + shakeY * 0.35,
      this.target.z + shakeZ * 0.35
    );
  }

  setCamera(presetName, immediate = false) {
    const key = normalizePresetKey(presetName);
    const p = CAMERA_PRESETS[key] || CAMERA_PRESETS.overview;
    this._goalTarget.set(p.target[0], p.target[1], p.target[2]);
    this._goalTheta = p.theta;
    this._goalPhi = clampFinite(p.phi, MIN_PHI, MAX_PHI, 1.0);
    this._goalRadius = clampFinite(p.radius, MIN_RADIUS, MAX_RADIUS, 160);
    if (immediate) {
      this.target.copy(this._goalTarget);
      this.theta = this._goalTheta;
      this.phi = this._goalPhi;
      this.radius = this._goalRadius;
      this._applyTransform();
    }
    return key;
  }

  getCameraState() {
    this._sanitizeState();
    return {
      theta: this.theta,
      phi: this.phi,
      radius: this.radius,
      target: { x: this.target.x, y: this.target.y, z: this.target.z }
    };
  }

  addShake(intensity, distMeters = 0) {
    const mag = clampFinite(Number(intensity), 0, 4.5, 0);
    if (mag <= 0.001) return;
    const delay = clampFinite(Number(distMeters) / SPEED_OF_SOUND, 0, 8.0, 0);
    if (delay < 0.02) {
      this._shakeEnergy = Math.min(4.0, this._shakeEnergy + mag);
    } else {
      this._delayedShakes.push({ delay, intensity: mag });
    }
  }

  _orbitBy(dx, dy) {
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
    const nextTheta = this._goalTheta - dx * 0.0062;
    const nextPhi = this._goalPhi - dy * 0.0052;
    if (Number.isFinite(nextTheta)) this._goalTheta = nextTheta;
    if (Number.isFinite(nextPhi)) this._goalPhi = clampFinite(nextPhi, MIN_PHI, MAX_PHI, this._goalPhi);
  }

  _panBy(dx, dy) {
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
    const scale = this.radius * 0.00145;
    if (!Number.isFinite(scale)) return;
    const sinT = Math.sin(this.theta);
    const cosT = Math.cos(this.theta);
    const nx = this._goalTarget.x - (dx * cosT - dy * sinT) * scale;
    const nz = this._goalTarget.z + (dx * sinT + dy * cosT) * scale;
    if (Number.isFinite(nx) && Number.isFinite(nz)) {
      this._goalTarget.x = clampFinite(nx, -MAP_BOUND, MAP_BOUND, this._goalTarget.x);
      this._goalTarget.z = clampFinite(nz, -MAP_BOUND, MAP_BOUND, this._goalTarget.z);
      const gy = this._terrainY(this._goalTarget.x, this._goalTarget.z);
      this._goalTarget.y = clampFinite(gy + 5, -2, 120, this._goalTarget.y);
    }
  }

  _bindEvents() {
    const dom = this.dom;
    if (!dom) return;

    this._onMouseDown = (e) => {
      if (!Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) return;
      this._isDown = true;
      this._btn = e.button || 0;
      this._dragged = false;
      this._downX = this._lastX = e.clientX;
      this._downY = this._lastY = e.clientY;
      this._downTime = performance.now();
    };

    this._onMouseMove = (e) => {
      if (!Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) return;
      if (!this._isDown) {
        if (this.onPointerMoveWorld && e.target === dom) {
          this.onPointerMoveWorld(e.clientX, e.clientY);
        }
        return;
      }
      const dx = e.clientX - this._lastX;
      const dy = e.clientY - this._lastY;
      this._lastX = e.clientX;
      this._lastY = e.clientY;
      if (!this._dragged) {
        if (Math.hypot(e.clientX - this._downX, e.clientY - this._downY) < 7) return;
        this._dragged = true;
      }
      if (this._btn === 2 || this._btn === 1 || e.shiftKey) {
        this._panBy(dx, dy);
      } else {
        this._orbitBy(dx, dy);
      }
    };

    this._onMouseUp = (e) => {
      if (!this._isDown) return;
      this._isDown = false;
      const moved = Math.hypot((e.clientX || 0) - this._downX, (e.clientY || 0) - this._downY);
      const elapsed = performance.now() - this._downTime;
      if (!this._dragged && this._btn === 0 && moved < 8 && elapsed < 450 && e.target === dom) {
        this.onTap?.(e.clientX, e.clientY);
      }
    };

    this._onWheel = (e) => {
      e.preventDefault();
      const dy = clampFinite(Number(e.deltaY), -300, 300, 0);
      const next = this._goalRadius * Math.pow(1.00145, dy);
      if (Number.isFinite(next)) {
        this._goalRadius = clampFinite(next, MIN_RADIUS, MAX_RADIUS, this._goalRadius);
      }
    };

    this._onContextMenu = (e) => e.preventDefault();

    // Mobile touch handlers: strictly use touch.clientX / touch.clientY ONLY
    this._onTouchStart = (e) => {
      if (!e.touches) return;
      for (let i = 0; i < e.touches.length; i++) {
        const t = e.touches[i];
        if (!Number.isFinite(t.clientX) || !Number.isFinite(t.clientY)) continue;
        this._touches.set(t.identifier, { clientX: t.clientX, clientY: t.clientY });
      }
      if (this._touches.size === 1) {
        const first = e.touches[0];
        if (first && Number.isFinite(first.clientX) && Number.isFinite(first.clientY)) {
          this._touchStartX = this._lastX = first.clientX;
          this._touchStartY = this._lastY = first.clientY;
          this._touchMovedMax = 0;
          this._touchStartTime = performance.now();
          this._touchWasMulti = false;
        }
      } else if (this._touches.size >= 2) {
        this._touchWasMulti = true;
        const pts = Array.from(this._touches.values());
        const a = pts[0];
        const b = pts[1];
        const dist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
        this._pinchDist = Number.isFinite(dist) ? dist : 0;
        this._pinchMidX = (a.clientX + b.clientX) * 0.5;
        this._pinchMidY = (a.clientY + b.clientY) * 0.5;
      }
    };

    this._onTouchMove = (e) => {
      if (!e.touches) return;
      e.preventDefault();
      for (let i = 0; i < e.touches.length; i++) {
        const t = e.touches[i];
        if (!Number.isFinite(t.clientX) || !Number.isFinite(t.clientY)) continue;
        this._touches.set(t.identifier, { clientX: t.clientX, clientY: t.clientY });
      }
      if (this._touches.size === 1 && !this._touchWasMulti) {
        const pts = Array.from(this._touches.values());
        const cur = pts[0];
        const dx = cur.clientX - this._lastX;
        const dy = cur.clientY - this._lastY;
        this._lastX = cur.clientX;
        this._lastY = cur.clientY;
        const distFromStart = Math.hypot(cur.clientX - this._touchStartX, cur.clientY - this._touchStartY);
        if (Number.isFinite(distFromStart)) {
          this._touchMovedMax = Math.max(this._touchMovedMax, distFromStart);
        }
        if (this._touchMovedMax >= 4) {
          this._orbitBy(dx, dy);
        }
      } else if (this._touches.size >= 2) {
        const pts = Array.from(this._touches.values());
        const a = pts[0];
        const b = pts[1];
        const dist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
        const mx = (a.clientX + b.clientX) * 0.5;
        const my = (a.clientY + b.clientY) * 0.5;
        if (this._pinchDist > 6 && dist > 6 && Number.isFinite(dist)) {
          const factor = this._pinchDist / dist;
          if (Number.isFinite(factor) && factor > 0.1 && factor < 10) {
            this._goalRadius = clampFinite(this._goalRadius * factor, MIN_RADIUS, MAX_RADIUS, this._goalRadius);
          }
        }
        if (Number.isFinite(mx - this._pinchMidX) && Number.isFinite(my - this._pinchMidY)) {
          this._panBy(mx - this._pinchMidX, my - this._pinchMidY);
        }
        this._pinchDist = Number.isFinite(dist) ? dist : 0;
        this._pinchMidX = Number.isFinite(mx) ? mx : this._pinchMidX;
        this._pinchMidY = Number.isFinite(my) ? my : this._pinchMidY;
      }
    };

    this._onTouchEnd = (e) => {
      const changed = e.changedTouches || [];
      let endX = this._lastX;
      let endY = this._lastY;
      for (let i = 0; i < changed.length; i++) {
        const t = changed[i];
        if (Number.isFinite(t.clientX) && Number.isFinite(t.clientY)) {
          endX = t.clientX;
          endY = t.clientY;
        }
        this._touches.delete(t.identifier);
      }
      if (this._touches.size === 0) {
        const elapsed = performance.now() - this._touchStartTime;
        if (!this._touchWasMulti && this._touchMovedMax < 10 && elapsed < 300) {
          if (Number.isFinite(endX) && Number.isFinite(endY)) {
            this.onTap?.(endX, endY);
          }
        }
        this._pinchDist = 0;
        this._touchWasMulti = false;
      } else if (this._touches.size === 1) {
        const rem = Array.from(this._touches.values())[0];
        this._lastX = rem.clientX;
        this._lastY = rem.clientY;
        this._pinchDist = 0;
      }
    };

    this._onKeyDown = (e) => {
      const tag = e.target?.tagName?.toUpperCase() || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      this._keys.add(e.code);
    };
    this._onKeyUp = (e) => this._keys.delete(e.code);

    dom.addEventListener('mousedown', this._onMouseDown);
    dom.addEventListener('wheel', this._onWheel, { passive: false });
    dom.addEventListener('contextmenu', this._onContextMenu);
    dom.addEventListener('touchstart', this._onTouchStart, { passive: true });
    dom.addEventListener('touchmove', this._onTouchMove, { passive: false });
    dom.addEventListener('touchend', this._onTouchEnd, { passive: true });
    dom.addEventListener('touchcancel', this._onTouchEnd, { passive: true });
    window.addEventListener('mousemove', this._onMouseMove);
    window.addEventListener('mouseup', this._onMouseUp);
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
  }

  update(dt) {
    const step = clampFinite(Number(dt), 0.001, 0.1, 0.016);

    // WASD/arrow camera panning
    const fwd = (this._keys.has('KeyW') || this._keys.has('ArrowUp') ? 1 : 0) -
      (this._keys.has('KeyS') || this._keys.has('ArrowDown') ? 1 : 0);
    const str = (this._keys.has('KeyD') || this._keys.has('ArrowRight') ? 1 : 0) -
      (this._keys.has('KeyA') || this._keys.has('ArrowLeft') ? 1 : 0);
    if (fwd !== 0 || str !== 0) {
      const speed = (this._keys.has('ShiftLeft') || this._keys.has('ShiftRight') ? 160 : 85) * step;
      const sinT = Math.sin(this.theta);
      const cosT = Math.cos(this.theta);
      this._goalTarget.x = clampFinite(
        this._goalTarget.x + (-sinT * fwd + cosT * str) * speed,
        -MAP_BOUND,
        MAP_BOUND,
        this._goalTarget.x
      );
      this._goalTarget.z = clampFinite(
        this._goalTarget.z + (-cosT * fwd - sinT * str) * speed,
        -MAP_BOUND,
        MAP_BOUND,
        this._goalTarget.z
      );
      const gy = this._terrainY(this._goalTarget.x, this._goalTarget.z);
      this._goalTarget.y = clampFinite(gy + 6, -2, 120, this._goalTarget.y);
    }

    // Smooth exponential damping
    const k = 1 - Math.exp(-11 * step);
    this.theta += (this._goalTheta - this.theta) * k;
    this.phi += (this._goalPhi - this.phi) * k;
    this.radius += (this._goalRadius - this.radius) * k;
    this.target.lerp(this._goalTarget, k);

    // Delayed overpressure camera shake
    for (let i = this._delayedShakes.length - 1; i >= 0; i--) {
      this._delayedShakes[i].delay -= step;
      if (this._delayedShakes[i].delay <= 0) {
        this._shakeEnergy = Math.min(4.0, this._shakeEnergy + this._delayedShakes[i].intensity);
        this._delayedShakes.splice(i, 1);
      }
    }
    this._shakeEnergy *= Math.exp(-3.4 * step);
    if (this._shakeEnergy < 0.002) this._shakeEnergy = 0;
    this._shakePhase += step * 44;

    const sx = this._shakeEnergy > 0 ? Math.sin(this._shakePhase * 1.13) * this._shakeEnergy * 0.65 : 0;
    const sy = this._shakeEnergy > 0 ? Math.cos(this._shakePhase * 1.47) * this._shakeEnergy * 0.52 : 0;
    const sz = this._shakeEnergy > 0 ? Math.sin(this._shakePhase * 0.89 + 1.2) * this._shakeEnergy * 0.42 : 0;

    this._applyTransform(sx, sy, sz);
  }

  dispose() {
    if (this.dom) {
      this.dom.removeEventListener('mousedown', this._onMouseDown);
      this.dom.removeEventListener('wheel', this._onWheel);
      this.dom.removeEventListener('contextmenu', this._onContextMenu);
      this.dom.removeEventListener('touchstart', this._onTouchStart);
      this.dom.removeEventListener('touchmove', this._onTouchMove);
      this.dom.removeEventListener('touchend', this._onTouchEnd);
      this.dom.removeEventListener('touchcancel', this._onTouchEnd);
    }
    window.removeEventListener('mousemove', this._onMouseMove);
    window.removeEventListener('mouseup', this._onMouseUp);
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
  }
}
