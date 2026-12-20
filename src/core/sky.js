/* Blast Zone v4 — Custom Atmospheric Sky Dome (Rayleigh/Mie + Drifting FBM Clouds) + PMREM EnvMap */
import * as THREE from 'three';

export const SUN_DIRECTION = new THREE.Vector3(-0.82, 0.22, -0.53).normalize();

const SKY_VERT = /* glsl */ `
varying vec3 vWorldDir;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldDir = normalize(position);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const SKY_FRAG = /* glsl */ `
uniform vec3 uSunDir;
uniform float uTime;
uniform float uFlash;
varying vec3 vWorldDir;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.03 + vec2(13.1, 7.7);
    a *= 0.48;
  }
  return v;
}

void main() {
  vec3 dir = normalize(vWorldDir);
  vec3 sun = normalize(uSunDir);
  float elev = clamp(dir.y, 0.0, 1.0);

  // Clear late-afternoon Rayleigh sky gradient
  vec3 zenithCol = vec3(0.05, 0.18, 0.55);
  vec3 midSkyCol = vec3(0.18, 0.44, 0.82);
  vec3 horizonCol = vec3(0.56, 0.74, 0.90);
  vec3 sky = mix(horizonCol, midSkyCol, smoothstep(0.0, 0.28, elev));
  sky = mix(sky, zenithCol, smoothstep(0.24, 0.88, elev));

  // Subtle warm late-afternoon golden scatter near the sun azimuth
  float sunCos = max(dot(dir, sun), 0.0);
  float horizonBand = pow(1.0 - elev, 5.0);
  sky += vec3(0.32, 0.19, 0.07) * horizonBand * pow(sunCos, 3.0);

  // Warm golden Mie halo & crisp visible sun disk (controlled halo to prevent bloom white-out)
  float mieHalo = pow(sunCos, 10.0) * 0.22 + pow(sunCos, 64.0) * 0.38;
  float sunDisk = smoothstep(0.9986, 0.99945, dot(dir, sun));
  sky += vec3(1.0, 0.76, 0.42) * mieHalo;
  sky += vec3(2.4, 1.85, 1.15) * sunDisk;

  // Drifting cumulus/cirrus clouds extending down near the horizon
  if (dir.y > 0.025) {
    vec2 cloudUV = dir.xz / (dir.y + 0.16) * 0.95;
    vec2 drift = vec2(uTime * 0.012, uTime * 0.005);
    float n1 = fbm(cloudUV + drift);
    float n2 = fbm(cloudUV * 2.2 - drift * 0.6 + vec2(4.2, -2.7));
    float cirrus = fbm(cloudUV * vec2(0.7, 1.8) + drift * 0.4 + vec2(-3.1, 5.4));
    float cumulusShape = n1 * 0.68 + n2 * 0.38;
    float cumulus = smoothstep(0.47, 0.66, cumulusShape);
    float wisps = smoothstep(0.54, 0.78, cirrus) * 0.32;
    float horizonFade = smoothstep(0.025, 0.12, dir.y);
    float density = clamp((cumulus * 0.90 + wisps) * horizonFade, 0.0, 0.92);

    float litSample = fbm(cloudUV + drift + sun.xz * 0.14);
    float cloudLit = clamp(0.58 - (litSample - n1) * 3.0 + (n2 - 0.45) * 0.50, 0.15, 1.0);
    vec3 cloudDark = vec3(0.42, 0.55, 0.74);
    vec3 cloudBright = vec3(0.98, 0.94, 0.86) + vec3(0.18, 0.12, 0.05) * pow(sunCos, 6.0);
    vec3 cloudCol = mix(cloudDark, cloudBright, cloudLit);
    sky = mix(sky, cloudCol, density);
  }

  // Ground hemisphere reflection base
  if (dir.y < 0.0) {
    vec3 groundCol = mix(horizonCol * 0.78, vec3(0.24, 0.22, 0.18), smoothstep(0.0, -0.35, dir.y));
    sky = groundCol;
  }

  // Brief sky illumination flash during nuclear detonations
  sky += vec3(1.0, 0.92, 0.76) * uFlash;

  gl_FragColor = vec4(sky, 1.0);
}
`;

export class SkySystem {
  constructor(scene) {
    this.scene = scene;
    this.uniforms = {
      uSunDir: { value: SUN_DIRECTION.clone() },
      uTime: { value: 0 },
      uFlash: { value: 0 }
    };
    this.geometry = new THREE.SphereGeometry(1200, 40, 24);
    this.material = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: this.uniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false
    });
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.name = 'bz_sky_dome';
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -100;
    this.scene.add(this.mesh);
    this._envRT = null;
    this._flashDecay = 0;
  }

  triggerFlash(strength = 0.35) {
    this.uniforms.uFlash.value = Math.min(0.35, Math.max(this.uniforms.uFlash.value, Math.min(0.35, strength)));
  }

  createEnvMap(renderer) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    const envGeo = new THREE.SphereGeometry(50, 32, 16);
    const envMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: {
        uSunDir: { value: SUN_DIRECTION.clone() },
        uTime: { value: 4.0 },
        uFlash: { value: 0.0 }
      },
      side: THREE.BackSide,
      depthWrite: false
    });
    const envMesh = new THREE.Mesh(envGeo, envMat);
    envScene.add(envMesh);

    if (this._envRT) this._envRT.dispose();
    this._envRT = pmrem.fromScene(envScene, 0.02);
    this.scene.environment = this._envRT.texture;
    this.scene.environmentIntensity = 1.15;

    envGeo.dispose();
    envMat.dispose();
    pmrem.dispose();
    return this._envRT.texture;
  }

  update(dt, cameraPos) {
    this.uniforms.uTime.value += Math.max(0, dt || 0);
    if (this.uniforms.uFlash.value > 0.001) {
      this.uniforms.uFlash.value *= Math.exp(-5.0 * (dt || 0.016));
    } else {
      this.uniforms.uFlash.value = 0;
    }
    if (cameraPos) {
      this.mesh.position.copy(cameraPos);
    }
  }

  dispose() {
    this.scene.remove(this.mesh);
    this.geometry.dispose();
    this.material.dispose();
    if (this._envRT) {
      this._envRT.dispose();
      this._envRT = null;
    }
  }
}
