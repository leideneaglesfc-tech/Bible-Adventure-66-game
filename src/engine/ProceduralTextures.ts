import * as THREE from 'three';

export type TerrainBiome =
  | 'creation_island'
  | 'eden_garden'
  | 'flood_waters'
  | 'babel_plain'
  | 'pastoral_hills'
  | 'desert_exodus'
  | 'temple_citadel'
  | 'galilee_coast'
  | 'heavenly_city';

function makeSeededRand(seedInit: number): () => number {
  let s = seedInit >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  anisotropy: number,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.max(1, anisotropy);
  tex.needsUpdate = true;
  return tex;
}

export interface TerrainTextureSet {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates paired procedural albedo + linear bump maps tailored to each chapter biome.
 * Zero external assets — 100% CanvasTexture with proper SRGBColorSpace & anisotropy.
 */
export function createBiomeTerrainTextures(
  biome: TerrainBiome,
  isHighDetail: boolean,
  maxAnisotropy: number
): TerrainTextureSet {
  const size = isHighDetail ? 512 : 256;
  const aniso = isHighDetail ? Math.min(8, maxAnisotropy) : 1;

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const aCtx = albedoCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const rand = makeSeededRand(biome.length * 997 + (isHighDetail ? 7 : 3));

  // Neutral base (vertex colors tint the final terrain surface cleanly)
  aCtx.fillStyle = '#e0dfd9';
  aCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  if (biome === 'desert_exodus') {
    // Wind-rippled sand dunes
    for (let y = 0; y < size; y += 2) {
      const wave = Math.sin((y / size) * Math.PI * 16) * 0.5 + 0.5;
      const lum = Math.round(212 + wave * 30);
      aCtx.fillStyle = `rgb(${lum}, ${lum - 8}, ${lum - 20})`;
      aCtx.fillRect(0, y, size, 2);
      const bVal = Math.round(92 + wave * 78);
      bCtx.fillStyle = `rgb(${bVal}, ${bVal}, ${bVal})`;
      bCtx.fillRect(0, y, size, 2);
    }
    const grains = isHighDetail ? 4200 : 1400;
    for (let i = 0; i < grains; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const v = 195 + Math.floor(rand() * 55);
      aCtx.fillStyle = `rgba(${v},${v - 10},${v - 22},0.22)`;
      aCtx.fillRect(x, y, 2, 2);
      const bv = 100 + Math.floor(rand() * 70);
      bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.25)`;
      bCtx.fillRect(x, y, 2, 2);
    }
  } else if (biome === 'babel_plain') {
    // Dry packed clay plains with subtle sun-baked cracks & pebbles
    aCtx.fillStyle = '#d9d0c1';
    aCtx.fillRect(0, 0, size, size);
    const patches = isHighDetail ? 2200 : 800;
    for (let i = 0; i < patches; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 1.5 + rand() * 8;
      const v = 185 + Math.floor(rand() * 52);
      aCtx.fillStyle = `rgba(${v},${v - 6},${v - 16},0.25)`;
      aCtx.beginPath();
      aCtx.arc(x, y, r, 0, Math.PI * 2);
      aCtx.fill();
      const bv = 95 + Math.floor(rand() * 85);
      bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.26)`;
      bCtx.beginPath();
      bCtx.arc(x, y, r * 0.85, 0, Math.PI * 2);
      bCtx.fill();
    }
    bCtx.strokeStyle = 'rgba(55,55,55,0.28)';
    aCtx.strokeStyle = 'rgba(130,115,96,0.22)';
    for (let c = 0; c < (isHighDetail ? 45 : 18); c++) {
      let x = rand() * size;
      let y = rand() * size;
      bCtx.beginPath();
      aCtx.beginPath();
      bCtx.moveTo(x, y);
      aCtx.moveTo(x, y);
      for (let s = 0; s < 5; s++) {
        x += (rand() - 0.5) * 44;
        y += (rand() - 0.5) * 44;
        bCtx.lineTo(x, y);
        aCtx.lineTo(x, y);
      }
      bCtx.stroke();
      aCtx.stroke();
    }
  } else if (biome === 'temple_citadel' || biome === 'heavenly_city') {
    // Dressed travertine/marble courtyard mottling + subtle seams
    aCtx.fillStyle = '#e8e5dd';
    aCtx.fillRect(0, 0, size, size);
    const tile = isHighDetail ? 64 : 32;
    for (let x = 0; x < size; x += tile) {
      for (let y = 0; y < size; y += tile) {
        const shade = 216 + Math.floor(rand() * 28);
        aCtx.fillStyle = `rgba(${shade},${shade - 2},${shade - 8},0.45)`;
        aCtx.fillRect(x + 1, y + 1, tile - 2, tile - 2);
        const bs = 122 + Math.floor(rand() * 26);
        bCtx.fillStyle = `rgb(${bs},${bs},${bs})`;
        bCtx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
      }
    }
    const flecks = isHighDetail ? 2000 : 700;
    for (let i = 0; i < flecks; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const v = 200 + Math.floor(rand() * 52);
      aCtx.fillStyle = `rgba(${v},${v},${v - 5},0.18)`;
      aCtx.fillRect(x, y, 2 + rand() * 3, 2);
    }
  } else {
    // Rich organic grass, soil & moss mottling (Eden, Island, Flood, Pastoral, Galilee)
    const strokes = isHighDetail ? 3800 : 1400;
    for (let i = 0; i < strokes; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 1.5 + rand() * (isHighDetail ? 7 : 5);
      const v = 186 + Math.floor(rand() * 62);
      aCtx.fillStyle = `rgba(${v - 4},${v + 2},${v - 14},0.22)`;
      aCtx.beginPath();
      aCtx.arc(x, y, r, 0, Math.PI * 2);
      aCtx.fill();

      const bv = 90 + Math.floor(rand() * 90);
      bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.24)`;
      bCtx.beginPath();
      bCtx.arc(x, y, r * 0.8, 0, Math.PI * 2);
      bCtx.fill();
    }
    // Fine grass blade hatching for crisp PC close-ups
    if (isHighDetail) {
      for (let i = 0; i < 2400; i++) {
        const x = rand() * size;
        const y = rand() * size;
        const len = 4 + rand() * 6;
        const ang = -Math.PI * 0.5 + (rand() - 0.5) * 0.8;
        aCtx.strokeStyle = rand() > 0.4 ? 'rgba(235,242,218,0.22)' : 'rgba(155,168,136,0.22)';
        aCtx.lineWidth = 1;
        aCtx.beginPath();
        aCtx.moveTo(x, y);
        aCtx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
        aCtx.stroke();
        bCtx.strokeStyle = 'rgba(205,205,205,0.28)';
        bCtx.beginPath();
        bCtx.moveTo(x, y);
        bCtx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
        bCtx.stroke();
      }
    }
  }

  const repeat = isHighDetail ? 12 : 8;
  const albedo = finalizeTexture(albedoCanvas, true, aniso, repeat, repeat);
  const bump = finalizeTexture(bumpCanvas, false, aniso, repeat, repeat);

  return {
    albedo,
    bump,
    dispose: () => {
      albedo.dispose();
      bump.dispose();
    },
  };
}

export function createWaterTextures(isHighDetail: boolean, maxAnisotropy: number): {
  ripple: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = isHighDetail ? 512 : 256;
  const aniso = isHighDetail ? Math.min(8, maxAnisotropy) : 1;

  const colCanvas = document.createElement('canvas');
  colCanvas.width = size;
  colCanvas.height = size;
  const ctx = colCanvas.getContext('2d')!;
  ctx.fillStyle = '#7bb4dc';
  ctx.fillRect(0, 0, size, size);

  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  const count = isHighDetail ? 140 : 64;
  for (let i = 0; i < count; i++) {
    const x = (i * 53) % size;
    const y = (i * 79) % size;
    const r = 14 + (i % 6) * (isHighDetail ? 9 : 7);

    const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
    grad.addColorStop(0, 'rgba(225,246,255,0.34)');
    grad.addColorStop(0.6, 'rgba(130,192,232,0.12)');
    grad.addColorStop(1, 'rgba(80,145,198,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    const bg = bCtx.createRadialGradient(x, y, 2, x, y, r);
    bg.addColorStop(0, 'rgba(235,235,235,0.5)');
    bg.addColorStop(0.5, 'rgba(145,145,145,0.18)');
    bg.addColorStop(1, 'rgba(75,75,75,0)');
    bCtx.fillStyle = bg;
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();
  }

  return {
    ripple: finalizeTexture(colCanvas, true, aniso, 16, 16),
    bump: finalizeTexture(bCanvas, false, aniso, 16, 16),
  };
}

export function createFoamTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);
  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.34, size / 2, size / 2, size * 0.5);
  grad.addColorStop(0, 'rgba(255,255,255,0)');
  grad.addColorStop(0.32, 'rgba(218,242,255,0.44)');
  grad.addColorStop(0.52, 'rgba(255,255,255,0.68)');
  grad.addColorStop(0.76, 'rgba(182,226,255,0.22)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWoodPlankTexture(baseHex: string, isHighDetail: boolean): THREE.CanvasTexture {
  const size = isHighDetail ? 256 : 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);
  const planks = 6;
  const pH = size / planks;
  const rand = makeSeededRand(412);
  for (let i = 0; i < planks; i++) {
    const y = i * pH;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,245,225,0.06)' : 'rgba(25,15,5,0.09)';
    ctx.fillRect(0, y, size, pH - 2);
    ctx.fillStyle = 'rgba(25,14,6,0.38)';
    ctx.fillRect(0, y + pH - 2, size, 2);
    for (let g = 0; g < 18; g++) {
      ctx.strokeStyle = rand() > 0.5 ? 'rgba(40,22,8,0.14)' : 'rgba(255,235,205,0.08)';
      ctx.beginPath();
      const gy = y + rand() * (pH - 4);
      ctx.moveTo(0, gy);
      ctx.lineTo(size, gy + (rand() - 0.5) * 4);
      ctx.stroke();
    }
  }
  return finalizeTexture(canvas, true, isHighDetail ? 4 : 1, 2, 2);
}

export function createStoneMasonryTexture(baseHex: string, isHighDetail: boolean): THREE.CanvasTexture {
  const size = isHighDetail ? 256 : 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#5a5347';
  ctx.fillRect(0, 0, size, size);
  const rows = 8;
  const cols = 4;
  const rh = size / rows;
  const cw = size / cols;
  const baseCol = new THREE.Color(baseHex);
  const rand = makeSeededRand(901);
  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : cw * 0.5;
    for (let c = -1; c <= cols; c++) {
      const shade = 0.88 + rand() * 0.24;
      const col = baseCol.clone().multiplyScalar(shade);
      ctx.fillStyle = `#${col.getHexString()}`;
      ctx.fillRect(c * cw + offset + 2, r * rh + 2, cw - 4, rh - 4);
    }
  }
  return finalizeTexture(canvas, true, isHighDetail ? 4 : 1, 2, 2);
}

export function createWovenFabricTexture(baseHex: string, trimHex?: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  for (let y = 0; y < size; y += 4) ctx.fillRect(0, y, size, 1);
  ctx.fillStyle = 'rgba(0,0,0,0.07)';
  for (let x = 0; x < size; x += 4) ctx.fillRect(x, 0, 1, size);
  if (trimHex) {
    ctx.fillStyle = trimHex;
    ctx.fillRect(0, size - 16, size, 8);
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(0, size - 18, size, 2);
  }
  return finalizeTexture(canvas, true, 2, 1, 1);
}

export function createWoolBumpTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#7c7c7c';
  ctx.fillRect(0, 0, size, size);
  const rand = makeSeededRand(77);
  for (let i = 0; i < 240; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 3 + rand() * 5;
    const g = ctx.createRadialGradient(x, y, 0.5, x, y, r);
    g.addColorStop(0, 'rgba(245,245,245,0.75)');
    g.addColorStop(1, 'rgba(95,95,95,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  return finalizeTexture(canvas, false, 2, 2, 2);
}

export function createTurtleShellTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#334c31';
  ctx.fillRect(0, 0, size, size);
  const cols = 5;
  const rows = 4;
  const cw = size / cols;
  const rh = size / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = (c + 0.5 + (r % 2) * 0.25) * cw;
      const cy = (r + 0.5) * rh;
      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, cw * 0.48);
      g.addColorStop(0, '#8ba364');
      g.addColorStop(0.65, '#4c6d42');
      g.addColorStop(1, '#263822');
      ctx.fillStyle = g;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const px = cx + Math.cos(a) * cw * 0.46;
        const py = cy + Math.sin(a) * rh * 0.48;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#1e2c1b';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }
  return finalizeTexture(canvas, true, 2, 1, 1);
}

export function createDeerCoatTexture(spotted: boolean): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, '#8f5f38');
  grad.addColorStop(0.55, '#a8774d');
  grad.addColorStop(1, '#d8c5a8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  if (spotted) {
    const rand = makeSeededRand(305);
    for (let i = 0; i < 36; i++) {
      ctx.fillStyle = 'rgba(248,238,218,0.72)';
      ctx.beginPath();
      ctx.ellipse(rand() * size, rand() * (size * 0.68), 3 + rand() * 3, 2 + rand() * 2, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return finalizeTexture(canvas, true, 2, 1, 1);
}

export function createRainbowTexture(): THREE.CanvasTexture {
  const w = 16;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, 'rgba(255,80,80,0)');
  grad.addColorStop(0.12, 'rgba(255,95,85,0.72)');
  grad.addColorStop(0.28, 'rgba(255,175,65,0.72)');
  grad.addColorStop(0.44, 'rgba(255,235,85,0.72)');
  grad.addColorStop(0.60, 'rgba(95,215,120,0.70)');
  grad.addColorStop(0.75, 'rgba(85,175,255,0.70)');
  grad.addColorStop(0.88, 'rgba(165,115,245,0.62)');
  grad.addColorStop(1.0, 'rgba(165,115,245,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
