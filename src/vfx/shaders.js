/* Blast Zone v4 — Custom GLSL VFX Shaders (WebGL1/WebGL2 GLSL 100-compatible for Three.js r170) */
import * as THREE from 'three';

const DEFAULT_SUN_DIR = new THREE.Vector3(-0.82, 0.22, -0.53).normalize();

/* -------------------------------------------------------------------------- */
/* Shared GLSL Noise & Color Ramps                                            */
/* -------------------------------------------------------------------------- */
const GLSL_NOISE = /* glsl */ `
float bzHash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}

float bzNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);

  float n000 = bzHash13(i + vec3(0.0, 0.0, 0.0));
  float n100 = bzHash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = bzHash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = bzHash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = bzHash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = bzHash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = bzHash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = bzHash13(i + vec3(1.0, 1.0, 1.0));

  float nx00 = mix(n000, n100, u.x);
  float nx10 = mix(n010, n110, u.x);
  float nx01 = mix(n001, n101, u.x);
  float nx11 = mix(n011, n111, u.x);

  float nxy0 = mix(nx00, nx10, u.y);
  float nxy1 = mix(nx01, nx11, u.y);
  return mix(nxy0, nxy1, u.z);
}

float bzFbm3(vec3 p) {
  float v = 0.0;
  float a = 0.52;
  for (int i = 0; i < 4; i++) {
    v += a * bzNoise3(p);
    p = p * 2.04 + vec3(13.7, 7.3, 19.1);
    a *= 0.49;
  }
  return v;
}

float bzFbm3Fast(vec3 p) {
  float v = 0.0;
  float a = 0.55;
  for (int i = 0; i < 3; i++) {
    v += a * bzNoise3(p);
    p = p * 2.07 + vec3(11.3, 5.9, 17.7);
    a *= 0.48;
  }
  return v;
}

float bzHash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float bzNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = bzHash12(i);
  float b = bzHash12(i + vec2(1.0, 0.0));
  float c = bzHash12(i + vec2(0.0, 1.0));
  float d = bzHash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float bzFbm2(vec2 p) {
  float v = 0.0;
  float a = 0.53;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * bzNoise2(p);
    p = r * p * 2.05 + vec2(4.7, 9.2);
    a *= 0.48;
  }
  return v;
}

vec3 bzSafeNormalize(vec3 v, vec3 fallback) {
  float lenSq = dot(v, v);
  if (lenSq < 1e-8) return fallback;
  return v * inversesqrt(lenSq);
}

// Physically inspired blackbody temperature ramp (clamped HDR peaks to prevent whiteout):
// 0.0 soot -> 0.25 deep crimson -> 0.55 vivid orange -> 0.82 gold -> 1.0+ brief hot core
vec3 bzBlackbody(float t) {
  t = clamp(t, 0.0, 1.15);
  vec3 soot = vec3(0.035, 0.03, 0.028);
  vec3 crimson = vec3(0.48, 0.05, 0.01);
  vec3 orange = vec3(1.55, 0.38, 0.04);
  vec3 yellow = vec3(2.2, 1.25, 0.28);
  vec3 whiteHot = vec3(2.6, 2.0, 1.1);

  vec3 col = mix(soot, crimson, smoothstep(0.02, 0.28, t));
  col = mix(col, orange, smoothstep(0.24, 0.56, t));
  col = mix(col, yellow, smoothstep(0.52, 0.82, t));
  col = mix(col, whiteHot, smoothstep(0.76, 1.12, t));
  return col;
}
`;

/* -------------------------------------------------------------------------- */
/* 1. Volumetric-looking Animated Fireball Shader                             */
/* -------------------------------------------------------------------------- */
const FIREBALL_VERT = /* glsl */ `
uniform float uTime;
uniform float uProgress;
uniform float uTemp;
uniform float uSeed;

varying vec3 vObjNormal;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
varying vec3 vObjPos;
varying float vDisp;

${GLSL_NOISE}

void main() {
  vec3 nrm = bzSafeNormalize(normal, vec3(0.0, 1.0, 0.0));
  vec3 p = position;

  float pLen = max(length(p), 1e-4);
  vec3 dir = p / pLen;

  // Rolling buoyant convection rising upward in object space
  float rise = uTime * 1.15 + uProgress * 2.4;
  vec3 seedOff = vec3(uSeed * 17.3, uSeed * 9.1, uSeed * 23.7);
  vec3 sampleP = dir * 2.15 + vec3(0.0, -rise * 0.55, 0.0) + seedOff;

  float n1 = bzFbm3Fast(sampleP);
  float n2 = bzFbm3Fast(sampleP * 2.1 + vec3(3.2, -rise * 0.85, 5.1));
  float billowing = (n1 * 0.72 + n2 * 0.38) - 0.45;

  // More dramatic lobes as fireball expands and cools
  float amp = mix(0.14, 0.34, clamp(uProgress * 1.15, 0.0, 1.0));
  float disp = billowing * amp;

  vec3 displaced = p + dir * (disp * pLen);
  vDisp = clamp(billowing + 0.45, 0.0, 1.0);
  vObjPos = dir;
  vObjNormal = nrm;

  vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = worldPos.xyz;
  vWorldNormal = bzSafeNormalize(mat3(modelMatrix) * nrm, vec3(0.0, 1.0, 0.0));

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

const FIREBALL_FRAG = /* glsl */ `
uniform float uTime;
uniform float uProgress;
uniform float uTemp;
uniform float uSeed;

varying vec3 vObjNormal;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
varying vec3 vObjPos;
varying float vDisp;

${GLSL_NOISE}

void main() {
  float prog = clamp(uProgress, 0.0, 1.0);
  float temp = clamp(uTemp, 0.0, 1.6);

  vec3 V = bzSafeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));
  vec3 N = bzSafeNormalize(vWorldNormal, vec3(0.0, 1.0, 0.0));
  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
  float fresnel = pow(max(1.0 - ndotv, 0.0), 2.15);

  // Dual-layer turbulent convection
  float rise = uTime * 1.45 + prog * 3.1;
  vec3 seedOff = vec3(uSeed * 19.7, uSeed * 11.3, uSeed * 7.9);
  vec3 q = vObjPos * 2.85 + vec3(0.0, -rise * 0.68, 0.0) + seedOff;
  float warp = bzFbm3Fast(q);
  float turb = bzFbm3(q * 1.65 + vec3(warp * 1.35, -rise * 0.45, warp * 0.85));
  float fine = bzNoise3(q * 5.2 + vec3(0.0, -rise * 1.4, 2.3));

  float cell = clamp(turb * 0.66 + fine * 0.24 + vDisp * 0.32 - 0.10, 0.0, 1.0);

  // High-contrast cellular dark-soot outer lobes occluding blazing orange inner crevices
  float sootCrust = smoothstep(0.36, 0.64, cell) * smoothstep(0.08, 0.30, prog);
  float creviceMask = 1.0 - smoothstep(0.22, 0.68, cell);
  float coreBoost = pow(ndotv, 0.9) * 0.22;

  float heatBase = temp * (1.02 - prog * 0.88);
  float temperature = heatBase * (0.28 + 0.82 * creviceMask + coreBoost) + (1.0 - prog) * 0.10;

  // Brief early flash without blowing out the whole fireball
  float earlyFlash = pow(max(1.0 - prog * 9.0, 0.0), 2.0) * 0.42;
  temperature += earlyFlash;

  vec3 col = bzBlackbody(temperature);

  // Subtle fiery orange Fresnel rim only while hot and un-occluded by soot crust
  float rimGlow = fresnel * smoothstep(0.05, 0.55, heatBase) * (1.0 - sootCrust * 0.82);
  col += mix(vec3(0.85, 0.22, 0.02), vec3(1.55, 0.65, 0.12), clamp(temperature * 0.6, 0.0, 1.0)) * rimGlow * 0.45;

  // High-contrast dark-soot outer lobes occluding blazing orange crevices (stronger after prog > 0.14)
  vec3 sootCol = vec3(0.055, 0.048, 0.044);
  float sootMix = clamp(
    sootCrust * (0.58 + 0.40 * smoothstep(0.14, 0.58, prog))
    + smoothstep(0.42, 0.92, prog) * smoothstep(0.28, 0.65, cell) * 0.55,
    0.0, 0.94
  );
  col = mix(col, sootCol, sootMix);

  // Eroding alpha near end of life
  float erodeThreshold = smoothstep(0.52, 1.0, prog) * 0.92;
  float alpha = smoothstep(erodeThreshold - 0.14, erodeThreshold + 0.16, 1.0 - cell * 0.78);
  alpha *= (1.0 - smoothstep(0.84, 1.0, prog));
  // Soften silhouette slightly with view grazing
  alpha *= mix(0.65, 1.0, smoothstep(0.0, 0.38, ndotv));

  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
}
`;

export function createFireballMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: FIREBALL_VERT,
    fragmentShader: FIREBALL_FRAG,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uTemp: { value: 1.0 },
      uSeed: { value: Math.random() * 100 }
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

/* -------------------------------------------------------------------------- */
/* 2. Expanding Shockwave Dome Shader                                         */
/* -------------------------------------------------------------------------- */
const SHOCKWAVE_DOME_VERT = /* glsl */ `
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalDir;

${GLSL_NOISE}

void main() {
  vec3 nrm = bzSafeNormalize(normal, vec3(0.0, 1.0, 0.0));
  vLocalDir = bzSafeNormalize(position, vec3(0.0, 1.0, 0.0));
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = bzSafeNormalize(mat3(modelMatrix) * nrm, vec3(0.0, 1.0, 0.0));
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const SHOCKWAVE_DOME_FRAG = /* glsl */ `
uniform float uProgress;
uniform float uOpacity;
uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalDir;

${GLSL_NOISE}

void main() {
  float prog = clamp(uProgress, 0.0, 1.0);
  float op = clamp(uOpacity, 0.0, 0.22);

  vec3 V = bzSafeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));
  vec3 N = bzSafeNormalize(vWorldNormal, vec3(0.0, 1.0, 0.0));
  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);

  // Thin refractive-looking Fresnel rim only (no milky interior fill or baseBand)
  float rim = pow(max(1.0 - ndotv, 0.0), 4.5);

  // Subtle radial air compression shimmer along the shell edge
  float elev = clamp(vLocalDir.y, 0.0, 1.0);
  float rippleFreq = mix(26.0, 14.0, prog);
  float ripple = sin(elev * rippleFreq - uTime * 20.0 + prog * 16.0) * 0.5 + 0.5;
  float turb = bzNoise3(vLocalDir * 8.5 + vec3(uTime * 1.4, -uTime * 2.0, prog * 4.5));
  float shimmer = mix(0.72, 1.12, ripple * 0.55 + turb * 0.45);

  // Strictly sub-HDR cool cyan / pale warm refractive edge shimmer (never triggers bloom)
  vec3 coolEdge = vec3(0.58, 0.72, 0.80);
  vec3 warmEdge = vec3(0.80, 0.72, 0.60);
  vec3 col = mix(coolEdge, warmEdge, pow(max(1.0 - prog, 0.0), 2.4) * 0.45);
  col += vec3(0.04, 0.05, 0.06) * sin(ndotv * 18.0);
  col = clamp(col, vec3(0.0), vec3(0.85));

  float fade = (1.0 - smoothstep(0.45, 1.0, prog)) * smoothstep(0.0, 0.04, prog);
  float alpha = clamp(rim * shimmer * fade * op, 0.0, 0.24);

  // Soft ground clipping
  alpha *= smoothstep(0.0, 0.06, vLocalDir.y + 0.02);

  if (alpha < 0.004) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export function createShockwaveDomeMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: SHOCKWAVE_DOME_VERT,
    fragmentShader: SHOCKWAVE_DOME_FRAG,
    uniforms: {
      uProgress: { value: 0 },
      uOpacity: { value: 0.22 },
      uTime: { value: 0 }
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    side: THREE.DoubleSide
  });
}

/* -------------------------------------------------------------------------- */
/* 3. Ground Mach-Stem Shockwave Ring Shader                                  */
/* -------------------------------------------------------------------------- */
const SHOCKWAVE_RING_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vLocalPos;

void main() {
  vUv = uv;
  vLocalPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SHOCKWAVE_RING_FRAG = /* glsl */ `
uniform float uProgress;
uniform float uOpacity;
uniform float uTime;

varying vec2 vUv;
varying vec3 vLocalPos;

${GLSL_NOISE}

void main() {
  float prog = clamp(uProgress, 0.0, 1.0);
  float op = clamp(uOpacity, 0.0, 0.42);

  // Works on RingGeometry, CircleGeometry, and PlaneGeometry centered at origin
  vec2 c = vUv * 2.0 - 1.0;
  float r = length(c);
  if (r > 1.02) discard;

  float angle = atan(c.y, c.x);
  vec2 polarP = vec2(cos(angle), sin(angle)) * 3.5;

  // Turbulent trailing dust haze
  float swirl = bzFbm2(polarP * 1.8 + vec2(r * 6.0 - uTime * 2.2, uTime * 0.4));
  float fine = bzNoise2(polarP * 5.5 + vec2(-uTime * 3.4, r * 12.0));

  // Dusty brown/tan Mach-stem leading front
  float lead = smoothstep(0.84, 0.95, r) * (1.0 - smoothstep(0.95, 1.0, r));
  float secondWave = smoothstep(0.70, 0.80, r) * (1.0 - smoothstep(0.80, 0.86, r)) * 0.30;

  // Dusty wake behind the Mach stem
  float wake = smoothstep(0.32, 0.88, r) * (1.0 - smoothstep(0.92, 0.99, r));
  wake *= clamp(swirl * 0.85 + fine * 0.35 - 0.16, 0.0, 1.0);

  float density = clamp(lead * 0.92 + secondWave + wake * 0.72, 0.0, 1.0);
  float fade = smoothstep(0.0, 0.04, prog) * (1.0 - smoothstep(0.45, 1.0, prog));

  // Strictly sub-HDR dusty brown/tan palette (RGB <= 0.82)
  vec3 shockDust = vec3(0.76, 0.68, 0.56);
  vec3 dustCol = mix(vec3(0.36, 0.30, 0.24), vec3(0.64, 0.56, 0.46), fine);
  // Subtle warm sand bounce on very early ring
  dustCol += vec3(0.18, 0.09, 0.03) * pow(max(1.0 - prog, 0.0), 3.0) * lead;

  vec3 col = clamp(mix(dustCol, shockDust, clamp(lead * 0.65 + secondWave * 0.25, 0.0, 1.0)), vec3(0.0), vec3(0.82));
  float alpha = clamp(density * fade * op, 0.0, 0.42);

  if (alpha < 0.004) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export function createShockwaveRingMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: SHOCKWAVE_RING_VERT,
    fragmentShader: SHOCKWAVE_RING_FRAG,
    uniforms: {
      uProgress: { value: 0 },
      uOpacity: { value: 0.38 },
      uTime: { value: 0 }
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

/* -------------------------------------------------------------------------- */
/* 4. Wilson Condensation Vapor Dome Shader                                   */
/* -------------------------------------------------------------------------- */
const WILSON_DOME_VERT = /* glsl */ `
uniform float uProgress;
uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalDir;
varying float vNoise;

${GLSL_NOISE}

void main() {
  vec3 nrm = bzSafeNormalize(normal, vec3(0.0, 1.0, 0.0));
  vec3 dir = bzSafeNormalize(position, vec3(0.0, 1.0, 0.0));

  float n = bzFbm3Fast(dir * 3.2 + vec3(uTime * 0.25, -uProgress * 1.4, uTime * 0.18));
  float disp = (n - 0.45) * mix(0.04, 0.14, clamp(uProgress, 0.0, 1.0));
  vec3 p = position + nrm * disp * max(length(position), 1.0);

  vNoise = n;
  vLocalDir = dir;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = bzSafeNormalize(mat3(modelMatrix) * nrm, vec3(0.0, 1.0, 0.0));
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const WILSON_DOME_FRAG = /* glsl */ `
uniform float uProgress;
uniform float uOpacity;
uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalDir;
varying float vNoise;

${GLSL_NOISE}

void main() {
  float prog = clamp(uProgress, 0.0, 1.0);
  float op = clamp(uOpacity, 0.0, 0.38);

  vec3 V = bzSafeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));
  vec3 N = bzSafeNormalize(vWorldNormal, vec3(0.0, 1.0, 0.0));
  vec3 sun = bzSafeNormalize(vec3(-0.82, 0.22, -0.53), vec3(0.0, 1.0, 0.0));

  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
  float thickness = mix(0.32, 0.92, pow(max(1.0 - ndotv, 0.0), 1.35));

  // Wispy cloud-like vapor billows
  vec3 q = vLocalDir * 4.4 + vec3(0.0, -prog * 1.2 + uTime * 0.12, uTime * 0.09);
  float f = bzFbm3Fast(q);
  float wisp = clamp(f * 0.72 + vNoise * 0.38, 0.0, 1.0);
  float wispEdge = smoothstep(0.28, 0.76, wisp);

  // Clean bloom in -> hold -> evaporate out
  float bloomIn = smoothstep(0.0, 0.18, prog);
  float evapThreshold = smoothstep(0.38, 1.0, prog) * 0.95;
  float evap = smoothstep(evapThreshold - 0.18, evapThreshold + 0.14, wisp);
  float fadeOut = 1.0 - smoothstep(0.58, 1.0, prog);

  // Strictly sub-HDR late-afternoon sun top-light with cool shadow underside (RGB <= 0.82)
  float sunLit = clamp(dot(N, sun) * 0.55 + 0.45, 0.0, 1.0);
  vec3 shadowCol = vec3(0.46, 0.50, 0.56);
  vec3 litCol = vec3(0.80, 0.78, 0.75);
  vec3 col = clamp(mix(shadowCol, litCol, sunLit * 0.75 + wisp * 0.25), vec3(0.0), vec3(0.82));

  // Gentle ground fade so the dome doesn't look hard-clipped
  float baseFade = smoothstep(0.0, 0.16, vLocalDir.y + 0.02);
  // Extra density band around the crown equator where condensation peaks
  float band = smoothstep(0.08, 0.45, vLocalDir.y) * (1.0 - smoothstep(0.55, 0.96, vLocalDir.y));

  float alpha = bloomIn * evap * fadeOut * thickness * wispEdge * (0.42 + band * 0.52) * baseFade * op;
  alpha = clamp(alpha, 0.0, 0.38);

  if (alpha < 0.004) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export function createWilsonDomeMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: WILSON_DOME_VERT,
    fragmentShader: WILSON_DOME_FRAG,
    uniforms: {
      uProgress: { value: 0 },
      uOpacity: { value: 0.34 },
      uTime: { value: 0 }
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

/* -------------------------------------------------------------------------- */
/* 5. Toroidal Mushroom Cap Shader (Poloidal Convection Roll!)                */
/* -------------------------------------------------------------------------- */
const MUSHROOM_CAP_VERT = /* glsl */ `
uniform float uTime;
uniform float uAge;
uniform float uCooling;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vPoloidal;
varying float vBillow;

${GLSL_NOISE}

void main() {
  vUv = uv;
  float age = max(uAge, 0.0);

  // Seamless periodic toroidal coordinates (no UV seam!)
  float tau = 6.28318530718;
  float uAng = uv.x * tau;
  float vAng = uv.y * tau;

  // Poloidal roll: scrolls continuously around the torus cross-section!
  // On Three.js TorusGeometry, rolling vAng backward pushes smoke up the inner throat,
  // over the top crown, and down the outer rim.
  float rollSpeed = mix(0.68, 0.16, clamp(uCooling, 0.0, 1.0));
  float vRolled = vAng - (uTime * rollSpeed + age * 0.22);

  // 4D-like seamless projection into 3D noise space
  vec3 toroidalP = vec3(
    cos(uAng) * (1.8 + 0.65 * cos(vRolled)),
    sin(vRolled) * 1.45,
    sin(uAng) * (1.8 + 0.65 * cos(vRolled))
  );

  float n1 = bzFbm3Fast(toroidalP * 1.25 + vec3(0.0, -uTime * 0.08, 0.0));
  float n2 = bzFbm3Fast(toroidalP * 2.75 + vec3(5.3, uTime * 0.12, 2.7));
  float billow = clamp(n1 * 0.68 + n2 * 0.42, 0.0, 1.0);

  vec3 nrm = bzSafeNormalize(normal, vec3(0.0, 1.0, 0.0));
  float dispAmp = mix(0.14, 0.36, smoothstep(0.0, 10.0, age)) * (billow - 0.34);
  // Subtle billowing cauliflower lobes proportional to object size
  float localScale = max(length(position) * 0.42, 0.5);
  vec3 displaced = position + nrm * (dispAmp * localScale);

  vBillow = billow;
  vPoloidal = sin(vAng) * 0.5 + 0.5; // 0 bottom/underside, 1 top crown

  vec4 wp = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = bzSafeNormalize(mat3(modelMatrix) * nrm, vec3(0.0, 1.0, 0.0));
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const MUSHROOM_CAP_FRAG = /* glsl */ `
uniform float uTime;
uniform float uAge;
uniform float uCooling;
uniform float uLifeFade;
uniform vec3 uSunDir;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vPoloidal;
varying float vBillow;

${GLSL_NOISE}

void main() {
  float age = max(uAge, 0.0);
  float cool = clamp(uCooling, 0.0, 1.0);
  vec3 sun = bzSafeNormalize(uSunDir, vec3(-0.82, 0.22, -0.53));
  vec3 N = bzSafeNormalize(vWorldNormal, vec3(0.0, 1.0, 0.0));
  vec3 V = bzSafeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));

  float tau = 6.28318530718;
  float uAng = vUv.x * tau;
  float vAng = vUv.y * tau;
  float rollSpeed = mix(0.68, 0.16, cool);
  float vRolled = vAng - (uTime * rollSpeed + age * 0.22);

  vec3 tp = vec3(
    cos(uAng) * (2.2 + 0.8 * cos(vRolled)),
    sin(vRolled) * 1.75,
    sin(uAng) * (2.2 + 0.8 * cos(vRolled))
  );

  float f1 = bzFbm3(tp * 1.55 + vec3(2.1, -uTime * 0.14, 1.3));
  float f2 = bzFbm3Fast(tp * 3.8 + vec3(f1 * 1.2, uTime * 0.18, 4.7));
  float detail = clamp(f1 * 0.62 + f2 * 0.38, 0.0, 1.0);

  // Strong directional late-afternoon sun shading on cauliflower billows
  float shade = clamp(dot(N, sun) * 0.66 + 0.34, 0.0, 1.0);
  float lobeShade = clamp(shade * (0.58 + 0.68 * vBillow) + (detail - 0.5) * 0.38, 0.0, 1.0);

  // Dark brownish-grey / charcoal-ash smoke palette (sub-HDR)
  vec3 smokeDark = vec3(0.09, 0.08, 0.075);
  vec3 smokeMid = vec3(0.30, 0.25, 0.21);
  vec3 smokeBright = vec3(0.62, 0.55, 0.48);
  vec3 smokeCol = mix(smokeDark, smokeMid, smoothstep(0.14, 0.56, lobeShade));
  smokeCol = mix(smokeCol, smokeBright, smoothstep(0.54, 0.94, lobeShade));

  // Subtle warm sun rim forward scattering (sub-HDR)
  float rim = pow(max(1.0 - abs(dot(N, V)), 0.0), 2.4);
  float sunBack = pow(max(dot(-V, sun), 0.0), 3.0);
  smokeCol += vec3(0.24, 0.19, 0.14) * rim * (0.20 + 0.55 * sunBack);

  // Outer cauliflower shell cools over 6-10s while deep crevices & underside throat glow fiery orange
  float underside = 1.0 - smoothstep(-0.42, 0.36, N.y);
  float deepCrevice = 1.0 - smoothstep(0.14, 0.52, detail);
  float innerHot = deepCrevice * (0.35 + 0.65 * underside);
  float earlyCore = pow(max(1.0 - smoothstep(0.0, 4.5, age), 0.0), 1.3);
  float emberFade = 1.0 - smoothstep(6.5, 14.0, age);
  float hotWindow = 1.0 - smoothstep(0.0, 10.0, age);

  vec3 emberCol = mix(vec3(0.38, 0.07, 0.015), vec3(1.6, 0.42, 0.05), clamp(hotWindow * 1.15, 0.0, 1.0));
  vec3 fireCol = mix(emberCol, bzBlackbody(clamp(0.45 + (earlyCore * 0.5 + innerHot * 0.45), 0.0, 1.02)), clamp(earlyCore * 0.65, 0.0, 0.85));

  float fireMask = clamp(
    innerHot * emberFade * (0.55 + 0.45 * hotWindow)
    + earlyCore * (0.48 + 0.52 * deepCrevice) * (1.0 - cool * 0.55),
    0.0, 0.94
  );

  vec3 col = mix(smokeCol, fireCol, fireMask);

  // Warm orange bounce light from glowing underside early, fading to embers by 14s
  col += vec3(0.72, 0.22, 0.03) * underside * deepCrevice * emberFade * 0.42;

  // Separate end-of-life fade (outer shell cooling is driven independently by uCooling)
  float fadeOut = clamp(uLifeFade, 0.0, 1.0);
  float alpha = clamp(mix(0.78, 1.0, smoothstep(0.05, 0.42, abs(dot(N, V)))) * fadeOut, 0.0, 1.0);

  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export function createMushroomCapMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: MUSHROOM_CAP_VERT,
    fragmentShader: MUSHROOM_CAP_FRAG,
    uniforms: {
      uTime: { value: 0 },
      uAge: { value: 0 },
      uCooling: { value: 0 },
      uLifeFade: { value: 1.0 },
      uSunDir: { value: DEFAULT_SUN_DIR.clone() }
    },
    transparent: true,
    depthWrite: true,
    side: THREE.FrontSide
  });
}

/* -------------------------------------------------------------------------- */
/* 6. Tapered Rising Mushroom Stem Shader                                     */
/* -------------------------------------------------------------------------- */
const MUSHROOM_STEM_VERT = /* glsl */ `
uniform float uTime;
uniform float uAge;
uniform float uCooling;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vDisp;

${GLSL_NOISE}

void main() {
  vUv = uv;
  float h = clamp(uv.y, 0.0, 1.0);
  float tau = 6.28318530718;
  float ang = uv.x * tau;

  // Upward-scrolling seamless cylindrical coordinates
  float rise = uTime * mix(1.15, 0.32, clamp(uCooling, 0.0, 1.0));
  vec3 sp = vec3(cos(ang) * 1.9, h * 3.8 - rise * 0.85, sin(ang) * 1.9);
  float n = bzFbm3Fast(sp);

  vec3 nrm = bzSafeNormalize(normal, vec3(1.0, 0.0, 0.0));
  // Subtle flare at base skirt and slight billowing outward along the shaft
  float skirt = pow(max(1.0 - h, 0.0), 3.0) * 0.55;
  float crownFlare = pow(max(h, 0.0), 4.0) * 0.32;
  float radialDisp = (n - 0.38) * 0.32 + skirt * 0.45 + crownFlare * 0.25;

  vec3 p = position;
  p.xz += normalize(vec2(p.x, p.z) + vec2(1e-5, 0.0)) * radialDisp * max(length(p.xz), 0.8);

  vDisp = n;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = bzSafeNormalize(mat3(modelMatrix) * nrm, vec3(1.0, 0.0, 0.0));
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const MUSHROOM_STEM_FRAG = /* glsl */ `
uniform float uTime;
uniform float uAge;
uniform float uCooling;
uniform float uLifeFade;
uniform vec3 uSunDir;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vDisp;

${GLSL_NOISE}

void main() {
  float age = max(uAge, 0.0);
  float cool = clamp(uCooling, 0.0, 1.0);
  float h = clamp(vUv.y, 0.0, 1.0);
  vec3 sun = bzSafeNormalize(uSunDir, vec3(-0.82, 0.22, -0.53));
  vec3 N = bzSafeNormalize(vWorldNormal, vec3(1.0, 0.0, 0.0));
  vec3 V = bzSafeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));

  float tau = 6.28318530718;
  float ang = vUv.x * tau;
  float rise = uTime * mix(1.35, 0.38, cool);

  vec3 sp = vec3(cos(ang) * 2.4, h * 5.2 - rise * 1.15, sin(ang) * 2.4);
  float f1 = bzFbm3(sp);
  float f2 = bzFbm3Fast(sp * 2.6 + vec3(3.1, -rise * 0.7, 5.9));
  float streaks = clamp(f1 * 0.65 + f2 * 0.35, 0.0, 1.0);

  // Directional late-afternoon sun lighting on dusty brown-grey rising column
  float sunLit = clamp(dot(N, sun) * 0.65 + 0.36, 0.0, 1.0);
  vec3 dustDark = vec3(0.13, 0.105, 0.09);
  vec3 dustLit = vec3(0.46, 0.39, 0.33);
  vec3 col = mix(dustDark, dustLit, clamp(sunLit * (0.62 + 0.52 * vDisp) + (streaks - 0.5) * 0.32, 0.0, 1.0));

  // Base skirt incandescent dust glow + upper throat heating under the cap (fades by ~14s)
  float emberFade = 1.0 - smoothstep(5.5, 13.5, age);
  float baseGlow = pow(max(1.0 - h, 0.0), 2.4);
  float topGlow = pow(max(h, 0.0), 2.8);
  float thermalMask = (baseGlow * 0.75 + topGlow * 1.05 + (1.0 - smoothstep(0.18, 0.52, streaks)) * 0.42);
  float glowAmt = emberFade * (1.0 - cool * 0.35) * thermalMask;
  vec3 hotCol = bzBlackbody(clamp(glowAmt * 0.82, 0.0, 1.0));
  col = mix(col, hotCol, clamp(glowAmt * 0.62, 0.0, 0.82));

  // Soft edge transparency so column looks volumetric, not a hard cylinder
  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
  float edgeSoft = smoothstep(0.02, 0.42, ndotv);
  float topBottomFade = smoothstep(0.0, 0.06, h) * (1.0 - smoothstep(0.88, 1.0, h));
  float fadeOut = clamp(uLifeFade, 0.0, 1.0);
  float alpha = clamp(edgeSoft * (0.66 + 0.34 * streaks) * mix(0.68, 1.0, topBottomFade) * fadeOut, 0.0, 0.94);

  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export function createMushroomStemMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: MUSHROOM_STEM_VERT,
    fragmentShader: MUSHROOM_STEM_FRAG,
    uniforms: {
      uTime: { value: 0 },
      uAge: { value: 0 },
      uCooling: { value: 0 },
      uLifeFade: { value: 1.0 },
      uSunDir: { value: DEFAULT_SUN_DIR.clone() }
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

/* -------------------------------------------------------------------------- */
/* 7. GPU Ballistic Incandescent Sparks (THREE.Points)                        */
/* -------------------------------------------------------------------------- */
const SPARKS_VERT = /* glsl */ `
attribute vec3 aVelocity;
attribute float aBirth;
attribute float aLife;
attribute float aSize;
attribute vec3 aColor;

uniform float uTime;
uniform float uPixelRatio;

varying float vFrac;
varying float vAlive;
varying vec3 vColor;

void main() {
  float age = uTime - aBirth;
  float life = max(aLife, 0.001);
  if (age < 0.0 || age >= life) {
    vAlive = 0.0;
    vFrac = 1.0;
    vColor = vec3(0.0);
    gl_PointSize = 0.0;
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  vAlive = 1.0;
  float frac = clamp(age / life, 0.0, 1.0);
  vFrac = frac;
  vColor = aColor;

  // Closed-form ballistic integration with gravity (-14 m/s^2) and linear air drag
  const float GRAVITY = -14.0;
  const float DRAG = 0.58;
  float e = exp(-DRAG * age);
  float dragInt = (1.0 - e) / DRAG;
  float gravTerm = GRAVITY / DRAG;

  vec3 pos = position;
  pos.x += aVelocity.x * dragInt;
  pos.z += aVelocity.z * dragInt;
  pos.y += (aVelocity.y - gravTerm) * dragInt + gravTerm * age;

  // Clamp at approximate ground plane offset so sparks don't clip underground weirdly
  float groundY = 0.08;
  if (pos.y < groundY) {
    pos.y = groundY;
    vAlive *= 0.65;
  }

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  float dist = max(-mvPosition.z, 1.0);
  float sizeScale = mix(1.25, 0.35, frac);
  gl_PointSize = clamp(uPixelRatio * aSize * sizeScale * (210.0 / dist), 1.5, 42.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

const SPARKS_FRAG = /* glsl */ `
varying float vFrac;
varying float vAlive;
varying vec3 vColor;

void main() {
  if (vAlive <= 0.001) discard;

  vec2 d = gl_PointCoord - 0.5;
  float dist = length(d) * 2.0;
  if (dist > 1.0) discard;

  float core = exp(-dist * dist * 5.2);
  float halo = pow(max(1.0 - dist, 0.0), 2.2) * 0.55;
  float shape = core + halo;

  // Hot white -> custom/amber -> deep crimson ember cooling
  vec3 hotWhite = vec3(4.8, 4.3, 3.0);
  vec3 amber = mix(vec3(2.4, 0.92, 0.16), vColor * 2.2, 0.55);
  vec3 ember = vec3(0.75, 0.12, 0.02);

  vec3 col = mix(hotWhite, amber, smoothstep(0.0, 0.38, vFrac));
  col = mix(col, ember, smoothstep(0.38, 0.95, vFrac));

  float fade = (1.0 - smoothstep(0.55, 1.0, vFrac)) * smoothstep(0.0, 0.04, vFrac);
  float alpha = clamp(shape * fade * vAlive, 0.0, 1.0);

  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col * shape, alpha);
}
`;

export function createSparksMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: SPARKS_VERT,
    fragmentShader: SPARKS_FRAG,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: 1 }
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
}

/* -------------------------------------------------------------------------- */
/* 8. Soft Procedural Smoke Puff Material (Quad / Billboard)                  */
/* -------------------------------------------------------------------------- */
const SOFT_SMOKE_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const SOFT_SMOKE_FRAG = /* glsl */ `
uniform float uTime;
uniform float uProgress;
uniform float uOpacity;
uniform float uHeat;
uniform float uSeed;
uniform vec3 uColor;
uniform vec3 uSunDir;

varying vec2 vUv;
varying vec3 vWorldPos;

${GLSL_NOISE}

void main() {
  float prog = clamp(uProgress, 0.0, 1.0);
  vec2 centered = vUv * 2.0 - 1.0;
  float r = length(centered);
  if (r > 1.0) discard;

  // Procedural noise edge breakup
  vec2 nCoord = centered * 1.9 + vec2(uSeed * 13.7, uSeed * 7.3 - uTime * 0.14);
  float n = bzFbm2(nCoord);
  float edge = 1.0 - smoothstep(0.28, 0.96, r + (n - 0.52) * 0.58);
  if (edge < 0.01) discard;

  // Fake volumetric top-sun lighting + warm blast underlighting
  vec3 sun = bzSafeNormalize(uSunDir, vec3(-0.82, 0.22, -0.53));
  float topLight = clamp(centered.y * 0.55 + centered.x * sun.x * 0.35 + 0.52, 0.0, 1.0);
  float underLight = pow(max(1.0 - (centered.y * 0.5 + 0.5), 0.0), 1.8) * clamp(uHeat, 0.0, 1.5);

  vec3 darkSmoke = uColor * 0.42;
  vec3 litSmoke = uColor * 1.14 + vec3(0.05, 0.045, 0.038);
  vec3 col = mix(darkSmoke, litSmoke, clamp(topLight * 0.72 + n * 0.38, 0.0, 1.0));
  col += bzBlackbody(clamp(uHeat * (0.65 + 0.45 * (1.0 - r)), 0.0, 1.12)) * (underLight * 0.72 + (1.0 - r) * uHeat * 0.32);

  // Smooth fade in & fade out across puff lifetime
  float fadeIn = smoothstep(0.0, 0.14, prog);
  float fadeOut = 1.0 - smoothstep(0.42, 1.0, prog);
  float alpha = clamp(edge * fadeIn * fadeOut * uOpacity, 0.0, 0.95);

  if (alpha < 0.008) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export function createSoftSmokeMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: SOFT_SMOKE_VERT,
    fragmentShader: SOFT_SMOKE_FRAG,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uOpacity: { value: 0.72 },
      uHeat: { value: 0.0 },
      uSeed: { value: Math.random() * 100 },
      uColor: { value: new THREE.Color(0.55, 0.52, 0.48) },
      uSunDir: { value: DEFAULT_SUN_DIR.clone() }
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

/* -------------------------------------------------------------------------- */
/* Companion VFX Shaders (used by VFXManager for 1-draw-call smoke & nukes)   */
/* -------------------------------------------------------------------------- */

const SMOKE_BATCH_VERT = /* glsl */ `
attribute vec3 aOffset;
attribute float aScale;
attribute float aRot;
attribute float aProgress;
attribute float aOpacity;
attribute float aHeat;
attribute float aSeed;
attribute vec3 aColor;

varying vec2 vUv;
varying float vProgress;
varying float vOpacity;
varying float vHeat;
varying float vSeed;
varying vec3 vColor;

void main() {
  vUv = uv;
  vProgress = aProgress;
  vOpacity = aOpacity;
  vHeat = aHeat;
  vSeed = aSeed;
  vColor = aColor;

  if (aOpacity <= 0.002 || aScale <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  float c = cos(aRot);
  float s = sin(aRot);
  vec2 local = vec2(
    position.x * c - position.y * s,
    position.x * s + position.y * c
  ) * aScale;

  // Camera-facing billboard right/up vectors from viewMatrix
  vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 worldPos = aOffset + camRight * local.x + camUp * local.y;

  gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
}
`;

const SMOKE_BATCH_FRAG = /* glsl */ `
uniform float uTime;
uniform vec3 uSunDir;

varying vec2 vUv;
varying float vProgress;
varying float vOpacity;
varying float vHeat;
varying float vSeed;
varying vec3 vColor;

${GLSL_NOISE}

void main() {
  float prog = clamp(vProgress, 0.0, 1.0);
  if (vOpacity <= 0.002) discard;

  vec2 centered = vUv * 2.0 - 1.0;
  float r = length(centered);
  if (r > 1.0) discard;

  vec2 nCoord = centered * 2.05 + vec2(vSeed * 13.1, vSeed * 5.7 - uTime * 0.11);
  float n = bzFbm2(nCoord);
  float edge = 1.0 - smoothstep(0.24, 0.96, r + (n - 0.5) * 0.62);
  if (edge < 0.01) discard;

  vec3 sun = bzSafeNormalize(uSunDir, vec3(-0.82, 0.22, -0.53));
  float topLight = clamp(centered.y * 0.58 + centered.x * sun.x * 0.3 + 0.54, 0.0, 1.0);
  float underLight = pow(max(1.0 - (centered.y * 0.5 + 0.5), 0.0), 1.6);

  vec3 dark = vColor * 0.38;
  vec3 lit = vColor * 1.16 + vec3(0.045, 0.04, 0.032);
  vec3 col = mix(dark, lit, clamp(topLight * 0.72 + n * 0.36, 0.0, 1.0));

  if (vHeat > 0.01) {
    vec3 heatCol = bzBlackbody(clamp(vHeat * (0.72 + 0.48 * (1.0 - r)), 0.0, 1.12));
    col = mix(col, heatCol, clamp(vHeat * (0.45 + 0.55 * (1.0 - r) * (0.55 + 0.45 * underLight)), 0.0, 0.90));
  }

  float fadeIn = smoothstep(0.0, 0.12, prog);
  float fadeOut = 1.0 - smoothstep(0.45, 1.0, prog);
  float alpha = clamp(edge * fadeIn * fadeOut * vOpacity, 0.0, 0.94);

  if (alpha < 0.008) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export function createSmokeBatchMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: SMOKE_BATCH_VERT,
    fragmentShader: SMOKE_BATCH_FRAG,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: DEFAULT_SUN_DIR.clone() }
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

/* Fast expanding nuclear thermal flash pulse ring */
const THERMAL_PULSE_FRAG = /* glsl */ `
uniform float uProgress;
uniform float uOpacity;
varying vec2 vUv;

void main() {
  float prog = clamp(uProgress, 0.0, 1.0);
  float r = length(vUv * 2.0 - 1.0);
  if (r > 1.0) discard;

  float edge = smoothstep(0.76, 0.94, r) * (1.0 - smoothstep(0.94, 1.0, r));
  float glow = smoothstep(0.48, 0.95, r) * (1.0 - smoothstep(0.95, 1.0, r)) * 0.35;
  float fade = (1.0 - smoothstep(0.25, 1.0, prog)) * smoothstep(0.0, 0.03, prog);
  float alpha = clamp((edge + glow) * fade * uOpacity, 0.0, 1.0);
  if (alpha < 0.005) discard;

  vec3 col = mix(vec3(1.15, 0.68, 0.22), vec3(1.48, 1.28, 0.88), edge);
  gl_FragColor = vec4(col, alpha);
}
`;

export function createThermalPulseMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: SHOCKWAVE_RING_VERT,
    fragmentShader: THERMAL_PULSE_FRAG,
    uniforms: {
      uProgress: { value: 0 },
      uOpacity: { value: 0.9 }
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide
  });
}

/* Cooling vitrified/molten crater core disk */
const CRATER_GLOW_FRAG = /* glsl */ `
uniform float uTime;
uniform float uHeat;
varying vec2 vUv;

${GLSL_NOISE}

void main() {
  vec2 c = vUv * 2.0 - 1.0;
  float r = length(c);
  if (r > 1.0) discard;

  float heat = clamp(uHeat, 0.0, 1.5);
  float n = bzFbm2(c * 4.5 + vec2(uTime * 0.04, -uTime * 0.03));
  float cracks = smoothstep(0.32, 0.68, n);
  float radial = pow(max(1.0 - r, 0.0), 1.45);

  float localT = heat * radial * (0.45 + 0.85 * cracks);
  vec3 molten = bzBlackbody(localT * 1.15);
  vec3 vitrified = vec3(0.09, 0.095, 0.105) * (0.5 + 0.5 * n);
  vec3 col = mix(vitrified, molten, clamp(localT * 1.25, 0.0, 1.0));

  float alpha = clamp(radial * smoothstep(0.0, 0.25, heat + 0.12) * 0.88, 0.0, 0.92);
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export function createCraterGlowMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: SHOCKWAVE_RING_VERT,
    fragmentShader: CRATER_GLOW_FRAG,
    uniforms: {
      uTime: { value: 0 },
      uHeat: { value: 1.0 }
    },
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3
  });
}

/* FOAB Aerosol Mist Dome */
const AEROSOL_FRAG = /* glsl */ `
uniform float uProgress;
uniform float uOpacity;
uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalDir;

${GLSL_NOISE}

void main() {
  float prog = clamp(uProgress, 0.0, 1.0);
  vec3 V = bzSafeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));
  vec3 N = bzSafeNormalize(vWorldNormal, vec3(0.0, 1.0, 0.0));
  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);

  float n = bzFbm3Fast(vLocalDir * 3.8 + vec3(uTime * 0.4, -prog * 1.6, uTime * 0.25));
  vec3 mistCol = mix(vec3(0.76, 0.68, 0.56), vec3(1.15, 0.64, 0.24), smoothstep(0.6, 0.95, prog));
  float rim = pow(max(1.0 - ndotv, 0.0), 1.35);

  float fadeIn = smoothstep(0.0, 0.18, prog);
  float fadeOut = 1.0 - smoothstep(0.75, 1.0, prog);
  float alpha = clamp((0.28 + 0.55 * n + 0.35 * rim) * fadeIn * fadeOut * uOpacity, 0.0, 0.78);
  alpha *= smoothstep(0.0, 0.12, vLocalDir.y + 0.02);

  if (alpha < 0.006) discard;
  gl_FragColor = vec4(mistCol, alpha);
}
`;

export function createAerosolCloudMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: SHOCKWAVE_DOME_VERT,
    fragmentShader: AEROSOL_FRAG,
    uniforms: {
      uProgress: { value: 0 },
      uOpacity: { value: 0.72 },
      uTime: { value: 0 }
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

/* Fallback Procedural Scorch / Glassed Decal */
const SCORCH_DECAL_FRAG = /* glsl */ `
uniform float uGlassed;
varying vec2 vUv;

${GLSL_NOISE}

void main() {
  vec2 c = vUv * 2.0 - 1.0;
  float r = length(c);
  if (r > 1.0) discard;

  float n = bzFbm2(c * 5.2 + vec2(3.4, 7.1));
  float edge = 1.0 - smoothstep(0.45, 0.98, r + (n - 0.5) * 0.32);
  if (edge < 0.01) discard;

  vec3 charCol = vec3(0.045, 0.04, 0.036);
  vec3 ashCol = vec3(0.18, 0.16, 0.14);
  vec3 col = mix(charCol, ashCol, smoothstep(0.3, 0.9, r) * (0.5 + 0.5 * n));

  if (uGlassed > 0.5) {
    vec3 glassTint = vec3(0.16, 0.21, 0.19) + vec3(0.12, 0.18, 0.16) * (1.0 - r);
    col = mix(col, glassTint, (1.0 - smoothstep(0.1, 0.72, r)) * 0.85);
  }

  gl_FragColor = vec4(col, clamp(edge * 0.84, 0.0, 0.88));
}
`;

export function createScorchDecalMaterial(isGlassed = false) {
  return new THREE.ShaderMaterial({
    vertexShader: SHOCKWAVE_RING_VERT,
    fragmentShader: SCORCH_DECAL_FRAG,
    uniforms: {
      uGlassed: { value: isGlassed ? 1.0 : 0.0 }
    },
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });
}

/* Preview Contour Ring Shader (glass 1.28 kPa, brick 11 kPa, concrete 26.6 kPa) */
const CONTOUR_RING_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;
uniform float uTime;
varying vec2 vUv;

void main() {
  vec2 c = vUv * 2.0 - 1.0;
  float r = length(c);
  if (r > 1.02) discard;

  float ring = smoothstep(0.955, 0.978, r) * (1.0 - smoothstep(0.985, 1.0, r));
  float innerGlow = smoothstep(0.90, 0.975, r) * (1.0 - smoothstep(0.975, 1.0, r)) * 0.24;

  float ang = atan(c.y, c.x);
  float dash = smoothstep(-0.2, 0.2, sin(ang * 48.0 - uTime * 1.4));
  float alpha = (ring * (0.65 + 0.35 * dash) + innerGlow) * uOpacity;

  if (alpha < 0.01) discard;
  gl_FragColor = vec4(uColor * (1.1 + ring * 0.55), clamp(alpha, 0.0, 0.95));
}
`;

export function createContourRingMaterial(colorHex = 0xffffff, opacity = 0.78) {
  return new THREE.ShaderMaterial({
    vertexShader: SHOCKWAVE_RING_VERT,
    fragmentShader: CONTOUR_RING_FRAG,
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uOpacity: { value: opacity },
      uTime: { value: 0 }
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}
