/* Blast Zone v4 — PBR Texture Library Loader & Material Registry */

import * as THREE from 'three';

export const TEXTURE_KEYS = [
  'brick',
  'concrete_facade',
  'glass',
  'asphalt',
  'concrete_slab',
  'armor_od',
  'armor_tan',
  'rust_burnt',
  'soil_grass',
  'crater_scorch',
  'tree_bark',
  'foliage',
  'corrugated',
  'rc_bunker'
];

const CHANNELS = ['albedo', 'normal', 'roughness'];
const CLAMP_KEYS = new Set(['crater_scorch']);

function loadOneTexture(loader, url, { isColor, wrapMode, anisotropy }) {
  return new Promise((resolve, reject) => {
    loader.load(
      url,
      (tex) => {
        tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        tex.wrapS = wrapMode;
        tex.wrapT = wrapMode;
        tex.anisotropy = anisotropy;
        tex.generateMipmaps = true;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        resolve(tex);
      },
      undefined,
      (err) => {
        reject(new Error(`Failed to load texture "${url}": ${err?.message || err}`));
      }
    );
  });
}

function buildMaterial(maps, key) {
  const m = maps[key];
  const base = {
    map: m.albedo,
    normalMap: m.normal,
    roughnessMap: m.roughness,
    metalness: 0.0,
    roughness: 1.0,
    normalScale: new THREE.Vector2(1.0, 1.0)
  };

  switch (key) {
    case 'brick':
      return new THREE.MeshStandardMaterial({
        ...base,
        normalScale: new THREE.Vector2(1.15, 1.15),
        roughness: 0.92,
        envMapIntensity: 0.75
      });

    case 'concrete_facade':
      return new THREE.MeshStandardMaterial({
        ...base,
        normalScale: new THREE.Vector2(1.1, 1.1),
        roughness: 0.95,
        metalness: 0.08,
        envMapIntensity: 0.95
      });

    case 'glass':
      return new THREE.MeshStandardMaterial({
        ...base,
        metalness: 0.25,
        roughness: 0.12,
        envMapIntensity: 1.65,
        transparent: true,
        opacity: 0.82,
        normalScale: new THREE.Vector2(0.45, 0.45)
      });

    case 'asphalt':
      return new THREE.MeshStandardMaterial({
        ...base,
        normalScale: new THREE.Vector2(1.0, 1.0),
        roughness: 0.96,
        envMapIntensity: 0.65
      });

    case 'concrete_slab':
      return new THREE.MeshStandardMaterial({
        ...base,
        normalScale: new THREE.Vector2(0.95, 0.95),
        roughness: 0.94,
        envMapIntensity: 0.75
      });

    case 'armor_od':
      return new THREE.MeshStandardMaterial({
        ...base,
        metalness: 0.42,
        roughness: 0.82,
        normalScale: new THREE.Vector2(1.05, 1.05),
        envMapIntensity: 1.05
      });

    case 'armor_tan':
      return new THREE.MeshStandardMaterial({
        ...base,
        metalness: 0.34,
        roughness: 0.85,
        normalScale: new THREE.Vector2(1.05, 1.05),
        envMapIntensity: 0.95
      });

    case 'rust_burnt':
      return new THREE.MeshStandardMaterial({
        ...base,
        metalness: 0.38,
        roughness: 0.96,
        normalScale: new THREE.Vector2(1.2, 1.2),
        envMapIntensity: 0.7
      });

    case 'soil_grass':
      return new THREE.MeshStandardMaterial({
        ...base,
        normalScale: new THREE.Vector2(0.9, 0.9),
        roughness: 0.98,
        envMapIntensity: 0.55
      });

    case 'crater_scorch':
      return new THREE.MeshStandardMaterial({
        ...base,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
        roughness: 0.95,
        metalness: 0.05,
        normalScale: new THREE.Vector2(0.85, 0.85),
        envMapIntensity: 0.5
      });

    case 'tree_bark':
      return new THREE.MeshStandardMaterial({
        ...base,
        normalScale: new THREE.Vector2(1.3, 1.3),
        roughness: 0.96,
        envMapIntensity: 0.55
      });

    case 'foliage':
      return new THREE.MeshStandardMaterial({
        ...base,
        alphaTest: 0.45,
        side: THREE.DoubleSide,
        transparent: false,
        roughness: 0.82,
        metalness: 0.0,
        normalScale: new THREE.Vector2(0.75, 0.75),
        envMapIntensity: 0.65
      });

    case 'corrugated':
      return new THREE.MeshStandardMaterial({
        ...base,
        metalness: 0.72,
        roughness: 0.68,
        normalScale: new THREE.Vector2(1.2, 1.2),
        envMapIntensity: 1.2
      });

    case 'rc_bunker':
      return new THREE.MeshStandardMaterial({
        ...base,
        normalScale: new THREE.Vector2(1.15, 1.15),
        roughness: 0.95,
        envMapIntensity: 0.7
      });

    default:
      return new THREE.MeshStandardMaterial(base);
  }
}

function buildConvenienceMaterials(maps) {
  return {
    rubber: new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x26282a),
      normalMap: maps.asphalt.normal,
      roughnessMap: maps.asphalt.roughness,
      normalScale: new THREE.Vector2(0.35, 0.35),
      metalness: 0.06,
      roughness: 0.88,
      envMapIntensity: 0.6
    }),
    steel_dark: new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x4a5056),
      normalMap: maps.armor_od.normal,
      roughnessMap: maps.armor_od.roughness,
      normalScale: new THREE.Vector2(0.55, 0.55),
      metalness: 0.85,
      roughness: 0.35,
      envMapIntensity: 1.3
    }),
    canvas_tarp: new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x646b4c),
      normalMap: maps.concrete_slab.normal,
      normalScale: new THREE.Vector2(0.28, 0.28),
      metalness: 0.0,
      roughness: 0.92,
      envMapIntensity: 0.55
    })
  };
}

function applyOverrides(mat, overrides) {
  for (const [k, v] of Object.entries(overrides)) {
    if (v === undefined) continue;
    if (k === 'color' || k === 'emissive') {
      if (v instanceof THREE.Color) {
        mat[k].copy(v);
      } else {
        mat[k].set(v);
      }
    } else if (k === 'normalScale') {
      if (v instanceof THREE.Vector2) {
        mat.normalScale.copy(v);
      } else if (Array.isArray(v)) {
        mat.normalScale.set(v[0], v[1]);
      } else {
        mat.normalScale.set(v, v);
      }
    } else {
      mat[k] = v;
    }
  }
  mat.needsUpdate = true;
  return mat;
}

export async function loadTextureLibrary(renderer, qualityConfig) {
  const maxAniso = renderer?.capabilities?.getMaxAnisotropy
    ? renderer.capabilities.getMaxAnisotropy()
    : 4;
  const requestedAniso = qualityConfig?.anisotropy || 4;
  const anisotropy = Math.max(1, Math.min(requestedAniso, maxAniso));

  const loader = new THREE.TextureLoader();
  const maps = {};
  const allTextures = [];

  await Promise.all(
    TEXTURE_KEYS.map(async (key) => {
      const wrapMode = CLAMP_KEYS.has(key)
        ? THREE.ClampToEdgeWrapping
        : THREE.RepeatWrapping;

      const [albedo, normal, roughness] = await Promise.all(
        CHANNELS.map((channel) =>
          loadOneTexture(loader, `./textures/${key}_${channel}.png`, {
            isColor: channel === 'albedo',
            wrapMode,
            anisotropy
          })
        )
      );

      maps[key] = { albedo, normal, roughness };
      allTextures.push(albedo, normal, roughness);
    })
  );

  const materials = {};
  for (const key of TEXTURE_KEYS) {
    materials[key] = buildMaterial(maps, key);
  }
  Object.assign(materials, buildConvenienceMaterials(maps));

  const clonedMaterials = new Set();

  function setAnisotropy(n) {
    const clamped = Math.max(1, Math.min(n || 1, maxAniso));
    for (const tex of allTextures) {
      tex.anisotropy = clamped;
      tex.needsUpdate = true;
    }
  }

  function getMaterial(key, overrides) {
    const base = materials[key];
    if (!base) {
      throw new Error(`Unknown material key: "${key}"`);
    }
    if (!overrides || Object.keys(overrides).length === 0) {
      return base;
    }
    const clone = base.clone();
    applyOverrides(clone, overrides);
    clonedMaterials.add(clone);
    return clone;
  }

  function dispose() {
    for (const mat of Object.values(materials)) {
      mat.dispose();
    }
    for (const mat of clonedMaterials) {
      mat.dispose();
    }
    clonedMaterials.clear();
    for (const tex of allTextures) {
      tex.dispose();
    }
    allTextures.length = 0;
  }

  return {
    maps,
    materials,
    setAnisotropy,
    getMaterial,
    dispose
  };
}
