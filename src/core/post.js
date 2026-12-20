/* Blast Zone v4 — EffectComposer Post-Processing (RenderPass + UnrealBloomPass + OutputPass) */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

export class PostPipeline {
  constructor(renderer, scene, camera, qualityConfig) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    const size = new THREE.Vector2();
    renderer.getSize(size);
    this.composer = new EffectComposer(renderer);
    this.composer.setPixelRatio(renderer.getPixelRatio());
    this.composer.setSize(Math.max(1, size.x), Math.max(1, size.y));

    this.renderPass = new RenderPass(scene, camera);
    this.composer.addPass(this.renderPass);

    const baseStrength = qualityConfig.bloomStrength ?? 0.22;
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(Math.max(1, size.x >> 1), Math.max(1, size.y >> 1)),
      baseStrength,
      0.40,
      1.12
    );
    this.bloomPass.enabled = !!qualityConfig.bloomEnabled;
    this.composer.addPass(this.bloomPass);

    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);

    this._baseBloom = baseStrength;
    this._spikeExtra = 0;
    this._spikeDecay = 4.0;
  }

  triggerBloomSpike(strength = 0.35, duration = 0.5) {
    if (!this.bloomPass.enabled) return;
    this._spikeExtra = Math.min(0.45, Math.max(this._spikeExtra, Math.min(0.45, strength)));
    this._spikeDecay = 4.0 / Math.max(0.15, duration);
  }

  applyQuality(cfg) {
    this._baseBloom = cfg.bloomStrength ?? 0.22;
    this.bloomPass.enabled = !!cfg.bloomEnabled;
    this.bloomPass.strength = Math.min(0.75, Math.max(0, this._baseBloom));
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    const size = new THREE.Vector2();
    this.renderer.getSize(size);
    this.composer.setSize(Math.max(1, size.x), Math.max(1, size.y));
    this.bloomPass.resolution.set(Math.max(1, size.x >> 1), Math.max(1, size.y >> 1));
  }

  resize(width, height, dpr) {
    const w = Math.max(1, width);
    const h = Math.max(1, height);
    if (dpr) this.composer.setPixelRatio(dpr);
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(Math.max(1, w >> 1), Math.max(1, h >> 1));
  }

  update(dt) {
    if (this._spikeExtra > 0.002) {
      this._spikeExtra = Math.min(0.45, this._spikeExtra * Math.exp(-this._spikeDecay * Math.max(0, dt || 0.016)));
      this.bloomPass.strength = Math.min(0.75, Math.max(0, this._baseBloom + this._spikeExtra));
    } else if (this._spikeExtra !== 0) {
      this._spikeExtra = 0;
      this.bloomPass.strength = Math.min(0.75, Math.max(0, this._baseBloom));
    }
  }

  render() {
    if (!this.bloomPass.enabled) {
      this.renderer.render(this.scene, this.camera);
      return;
    }
    this.composer.render();
  }

  dispose() {
    this.bloomPass.dispose?.();
    this.composer.dispose?.();
  }
}
