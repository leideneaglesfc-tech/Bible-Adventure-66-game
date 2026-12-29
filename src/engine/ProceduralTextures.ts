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
  | 'heavenly_city'
  | 'volcanic_ash'
  | 'egypt_courtyard'
  | 'twilight_highland';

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

export interface PairedPBRTextures {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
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

  const rand = makeSeededRand(biome.length * 997 + (isHighDetail ? 19 : 7));

  // Neutral high-value base so terrain vertex colors control final tint accurately
  aCtx.fillStyle = '#e5e3dc';
  aCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  if (biome === 'desert_exodus') {
    // Wind-rippled sand dunes with crisp sunlit crest variation
    for (let y = 0; y < size; y += 2) {
      const wave =
        Math.sin((y / size) * Math.PI * 16) * 0.5 +
        Math.sin((y / size) * Math.PI * 6 + 0.8) * 0.2 +
        0.5;
      const lum = Math.round(205 + wave * 42);
      aCtx.fillStyle = `rgb(${lum}, ${lum - 7}, ${lum - 18})`;
      aCtx.fillRect(0, y, size, 2);
      const bVal = Math.round(80 + wave * 96);
      bCtx.fillStyle = `rgb(${bVal}, ${bVal}, ${bVal})`;
      bCtx.fillRect(0, y, size, 2);
    }
    const grains = isHighDetail ? 4800 : 1600;
    for (let i = 0; i < grains; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const v = 192 + Math.floor(rand() * 60);
      aCtx.fillStyle = `rgba(${v},${v - 9},${v - 20},0.25)`;
      aCtx.fillRect(x, y, 2, 2);
      const bv = 92 + Math.floor(rand() * 82);
      bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.28)`;
      bCtx.fillRect(x, y, 2, 2);
    }
  } else if (biome === 'babel_plain') {
    // Dry packed clay plains with sun-baked cracks & scattered pebbles
    aCtx.fillStyle = '#ded4c4';
    aCtx.fillRect(0, 0, size, size);
    const patches = isHighDetail ? 2600 : 900;
    for (let i = 0; i < patches; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 1.5 + rand() * 8;
      const v = 185 + Math.floor(rand() * 55);
      aCtx.fillStyle = `rgba(${v},${v - 6},${v - 16},0.28)`;
      aCtx.beginPath();
      aCtx.arc(x, y, r, 0, Math.PI * 2);
      aCtx.fill();
      const bv = 92 + Math.floor(rand() * 92);
      bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.28)`;
      bCtx.beginPath();
      bCtx.arc(x, y, r * 0.85, 0, Math.PI * 2);
      bCtx.fill();
    }
    bCtx.strokeStyle = 'rgba(42,42,42,0.34)';
    aCtx.strokeStyle = 'rgba(120,104,84,0.26)';
    for (let c = 0; c < (isHighDetail ? 54 : 22); c++) {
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
    // Dressed travertine / golden-veined marble courtyard tiles + bevelled seams
    aCtx.fillStyle = '#ece9e2';
    aCtx.fillRect(0, 0, size, size);
    const tile = isHighDetail ? 64 : 32;
    for (let x = 0; x < size; x += tile) {
      for (let y = 0; y < size; y += tile) {
        const shade = 214 + Math.floor(rand() * 34);
        aCtx.fillStyle = `rgba(${shade},${shade - 2},${shade - 7},0.52)`;
        aCtx.fillRect(x + 1, y + 1, tile - 2, tile - 2);
        const bs = 148 + Math.floor(rand() * 34);
        bCtx.fillStyle = `rgb(${bs},${bs},${bs})`;
        bCtx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
      }
    }
    const flecks = isHighDetail ? 2400 : 800;
    for (let i = 0; i < flecks; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const v = 200 + Math.floor(rand() * 52);
      aCtx.fillStyle = `rgba(${v},${v},${v - 6},0.22)`;
      aCtx.fillRect(x, y, 2 + rand() * 3, 2);
    }
  } else if (biome === 'egypt_courtyard') {
    // Dressed ochre limestone slabs inlaid with subtle lapis/turquoise Nile border bands
    aCtx.fillStyle = '#e5d4b2';
    aCtx.fillRect(0, 0, size, size);
    const tile = isHighDetail ? 64 : 32;
    for (let x = 0; x < size; x += tile) {
      for (let y = 0; y < size; y += tile) {
        const shade = 208 + Math.floor(rand() * 38);
        aCtx.fillStyle = `rgb(${shade}, ${shade - 14}, ${shade - 38})`;
        aCtx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
        const bs = 142 + Math.floor(rand() * 36);
        bCtx.fillStyle = `rgb(${bs}, ${bs}, ${bs})`;
        bCtx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
        // Subtle recessed mortar
        aCtx.strokeStyle = 'rgba(128, 96, 58, 0.42)';
        aCtx.lineWidth = 2;
        aCtx.strokeRect(x + 1, y + 1, tile - 2, tile - 2);
      }
    }
    // Decorative turquoise-gold runner stripe every 4 tiles
    aCtx.fillStyle = 'rgba(46, 134, 140, 0.32)';
    aCtx.fillRect(0, Math.floor(size * 0.48), size, isHighDetail ? 12 : 6);
    aCtx.fillStyle = 'rgba(212, 168, 83, 0.34)';
    aCtx.fillRect(0, Math.floor(size * 0.47), size, 3);
    aCtx.fillRect(0, Math.floor(size * 0.48) + (isHighDetail ? 12 : 6), size, 3);
    const dust = isHighDetail ? 3000 : 1000;
    for (let i = 0; i < dust; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const v = 212 + Math.floor(rand() * 36);
      aCtx.fillStyle = `rgba(${v},${v - 14},${v - 34},0.22)`;
      aCtx.fillRect(x, y, 2, 2);
    }
  } else if (biome === 'volcanic_ash') {
    // Cracked dark basalt crust with ash drifts and faint warm amber seams
    aCtx.fillStyle = '#473e3a';
    aCtx.fillRect(0, 0, size, size);
    const ash = isHighDetail ? 2600 : 900;
    for (let i = 0; i < ash; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 1.5 + rand() * 9;
      const v = 58 + Math.floor(rand() * 58);
      aCtx.fillStyle = `rgba(${v + 8},${v},${v - 4},0.3)`;
      aCtx.beginPath();
      aCtx.arc(x, y, r, 0, Math.PI * 2);
      aCtx.fill();
      const bv = 72 + Math.floor(rand() * 96);
      bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.3)`;
      bCtx.beginPath();
      bCtx.arc(x, y, r * 0.8, 0, Math.PI * 2);
      bCtx.fill();
    }
    for (let c = 0; c < (isHighDetail ? 42 : 18); c++) {
      let x = rand() * size;
      let y = rand() * size;
      aCtx.strokeStyle = c % 4 === 0 ? 'rgba(214, 108, 44, 0.55)' : 'rgba(28, 24, 22, 0.62)';
      aCtx.lineWidth = c % 4 === 0 ? 1.8 : 1.4;
      bCtx.strokeStyle = 'rgba(24,24,24,0.65)';
      aCtx.beginPath();
      bCtx.beginPath();
      aCtx.moveTo(x, y);
      bCtx.moveTo(x, y);
      for (let s = 0; s < 5; s++) {
        x += (rand() - 0.5) * 48;
        y += (rand() - 0.5) * 48;
        aCtx.lineTo(x, y);
        bCtx.lineTo(x, y);
      }
      aCtx.stroke();
      bCtx.stroke();
    }
  } else if (biome === 'twilight_highland') {
    // Rugged silver-slate mountain stone mingled with moss & heather tufts
    aCtx.fillStyle = '#9aa198';
    aCtx.fillRect(0, 0, size, size);
    const patches = isHighDetail ? 3600 : 1200;
    for (let i = 0; i < patches; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 2 + rand() * 8;
      const isMoss = rand() > 0.55;
      if (isMoss) {
        const g = 132 + Math.floor(rand() * 48);
        aCtx.fillStyle = `rgba(${g - 18},${g + 4},${g - 20},0.3)`;
      } else {
        const v = 138 + Math.floor(rand() * 56);
        aCtx.fillStyle = `rgba(${v},${v + 2},${v + 8},0.28)`;
      }
      aCtx.beginPath();
      aCtx.arc(x, y, r, 0, Math.PI * 2);
      aCtx.fill();
      const bv = 86 + Math.floor(rand() * 108);
      bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.3)`;
      bCtx.beginPath();
      bCtx.arc(x, y, r * 0.78, 0, Math.PI * 2);
      bCtx.fill();
    }
    if (isHighDetail) {
      for (let i = 0; i < 42; i++) {
        const y = rand() * size;
        aCtx.strokeStyle = 'rgba(105, 112, 118, 0.24)';
        aCtx.lineWidth = 2;
        aCtx.beginPath();
        aCtx.moveTo(0, y);
        aCtx.lineTo(size, y + (rand() - 0.5) * 18);
        aCtx.stroke();
      }
    }
  } else {
    // Rich organic grass tufts, loam patches & fine meadow blade hatching
    const strokes = isHighDetail ? 4400 : 1600;
    for (let i = 0; i < strokes; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 1.5 + rand() * (isHighDetail ? 7.5 : 5);
      const v = 188 + Math.floor(rand() * 62);
      aCtx.fillStyle = `rgba(${v - 4},${v + 3},${v - 14},0.24)`;
      aCtx.beginPath();
      aCtx.arc(x, y, r, 0, Math.PI * 2);
      aCtx.fill();

      const bv = 88 + Math.floor(rand() * 96);
      bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.26)`;
      bCtx.beginPath();
      bCtx.arc(x, y, r * 0.8, 0, Math.PI * 2);
      bCtx.fill();
    }
    if (isHighDetail) {
      for (let i = 0; i < 3000; i++) {
        const x = rand() * size;
        const y = rand() * size;
        const len = 4 + rand() * 7;
        const ang = -Math.PI * 0.5 + (rand() - 0.5) * 0.85;
        aCtx.strokeStyle = rand() > 0.42 ? 'rgba(240,247,222,0.28)' : 'rgba(148,164,128,0.26)';
        aCtx.lineWidth = 1;
        aCtx.beginPath();
        aCtx.moveTo(x, y);
        aCtx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
        aCtx.stroke();

        bCtx.strokeStyle = rand() > 0.5 ? 'rgba(220,220,220,0.32)' : 'rgba(92,92,92,0.24)';
        bCtx.beginPath();
        bCtx.moveTo(x, y);
        bCtx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
        bCtx.stroke();
      }
    }
  }

  const repeat = isHighDetail ? 14 : 9;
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
  ctx.fillStyle = '#8cc2e6';
  ctx.fillRect(0, 0, size, size);

  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Tileable sine-wave ripple caustics + radial shimmer
  const count = isHighDetail ? 160 : 72;
  for (let i = 0; i < count; i++) {
    const x = (i * 53) % size;
    const y = (i * 79) % size;
    const r = 14 + (i % 6) * (isHighDetail ? 10 : 7);

    // Draw wrapped across edges for seamless tiling
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        const px = x + ox;
        const py = y + oy;
        if (px + r < 0 || px - r > size || py + r < 0 || py - r > size) continue;

        const grad = ctx.createRadialGradient(px, py, 2, px, py, r);
        grad.addColorStop(0, 'rgba(235,250,255,0.36)');
        grad.addColorStop(0.55, 'rgba(138,198,236,0.14)');
        grad.addColorStop(1, 'rgba(82,148,200,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();

        const bg = bCtx.createRadialGradient(px, py, 2, px, py, r);
        bg.addColorStop(0, 'rgba(242,242,242,0.55)');
        bg.addColorStop(0.5, 'rgba(145,145,145,0.2)');
        bg.addColorStop(1, 'rgba(70,70,70,0)');
        bCtx.fillStyle = bg;
        bCtx.beginPath();
        bCtx.arc(px, py, r, 0, Math.PI * 2);
        bCtx.fill();
      }
    }
  }

  return {
    ripple: finalizeTexture(colCanvas, true, aniso, 24, 24),
    bump: finalizeTexture(bCanvas, false, aniso, 24, 24),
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
  return createWoodPlankPBR(baseHex, isHighDetail, isHighDetail ? 4 : 1).map;
}

export function createWoodPlankPBR(
  baseHex: string,
  isHighDetail: boolean,
  maxAnisotropy = 4
): PairedPBRTextures {
  const size = isHighDetail ? 256 : 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#a0a0a0';
  bCtx.fillRect(0, 0, size, size);

  const planks = 6;
  const pH = size / planks;
  const rand = makeSeededRand(412);
  for (let i = 0; i < planks; i++) {
    const y = i * pH;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,245,225,0.08)' : 'rgba(25,15,5,0.1)';
    ctx.fillRect(0, y, size, pH - 2);
    ctx.fillStyle = 'rgba(22,12,5,0.46)';
    ctx.fillRect(0, y + pH - 2, size, 2);
    bCtx.fillStyle = '#2a2a2a';
    bCtx.fillRect(0, y + pH - 2, size, 2);

    // Subtle knots & wood grain streaks
    for (let g = 0; g < 22; g++) {
      const dark = rand() > 0.48;
      ctx.strokeStyle = dark ? 'rgba(40,22,8,0.16)' : 'rgba(255,235,205,0.09)';
      bCtx.strokeStyle = dark ? 'rgba(70,70,70,0.28)' : 'rgba(215,215,215,0.22)';
      const gy = y + rand() * (pH - 4);
      const dy = (rand() - 0.5) * 4;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(size, gy + dy);
      ctx.stroke();
      bCtx.beginPath();
      bCtx.moveTo(0, gy);
      bCtx.lineTo(size, gy + dy);
      bCtx.stroke();
    }
  }
  const map = finalizeTexture(canvas, true, maxAnisotropy, 2, 2);
  const bumpMap = finalizeTexture(bCanvas, false, maxAnisotropy, 2, 2);
  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

export function createStoneMasonryTexture(baseHex: string, isHighDetail: boolean): THREE.CanvasTexture {
  return createStoneMasonryPBR(baseHex, isHighDetail, isHighDetail ? 4 : 1).map;
}

export function createStoneMasonryPBR(
  baseHex: string,
  isHighDetail: boolean,
  maxAnisotropy = 4,
  repeatX = 2,
  repeatY = 2
): PairedPBRTextures {
  const size = isHighDetail ? 256 : 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;

  ctx.fillStyle = '#4f483d';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#2e2e2e';
  bCtx.fillRect(0, 0, size, size);

  const rows = 8;
  const cols = 4;
  const rh = size / rows;
  const cw = size / cols;
  const baseCol = new THREE.Color(baseHex);
  const rand = makeSeededRand(901 + baseCol.getHex());

  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : cw * 0.5;
    for (let c = -1; c <= cols; c++) {
      const shade = 0.86 + rand() * 0.28;
      const col = baseCol.clone().multiplyScalar(shade);
      const bx = c * cw + offset + 2;
      const by = r * rh + 2;
      const bw = cw - 4;
      const bh = rh - 4;
      ctx.fillStyle = `#${col.getHexString()}`;
      ctx.fillRect(bx, by, bw, bh);
      // Highlight top bevel
      ctx.fillStyle = 'rgba(255,250,235,0.14)';
      ctx.fillRect(bx, by, bw, 2);

      const bv = Math.round(145 + rand() * 68);
      bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.fillRect(bx, by, bw, bh);
    }
  }

  // Fine sandstone pitting & dust weathering
  const specks = isHighDetail ? 1200 : 350;
  for (let i = 0; i < specks; i++) {
    const x = rand() * size;
    const y = rand() * size;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,250,238,0.14)' : 'rgba(38,30,22,0.16)';
    ctx.fillRect(x, y, 2, 2);
    bCtx.fillStyle = rand() > 0.5 ? 'rgba(230,230,230,0.22)' : 'rgba(65,65,65,0.25)';
    bCtx.fillRect(x, y, 2, 2);
  }

  const map = finalizeTexture(canvas, true, maxAnisotropy, repeatX, repeatY);
  const bumpMap = finalizeTexture(bCanvas, false, maxAnisotropy, repeatX, repeatY);
  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

export function createBarkPBR(isHighDetail: boolean, maxAnisotropy = 4): PairedPBRTextures {
  const size = isHighDetail ? 256 : 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;

  ctx.fillStyle = '#4e3521';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#7c7c7c';
  bCtx.fillRect(0, 0, size, size);

  const rand = makeSeededRand(552);
  const strips = isHighDetail ? 56 : 28;
  for (let i = 0; i < strips; i++) {
    const x = rand() * size;
    const w = 2 + rand() * 5;
    const light = rand() > 0.5;
    ctx.fillStyle = light ? 'rgba(116,84,54,0.52)' : 'rgba(36,22,12,0.6)';
    ctx.fillRect(x, 0, w, size);
    bCtx.fillStyle = light ? 'rgba(205,205,205,0.55)' : 'rgba(42,42,42,0.65)';
    bCtx.fillRect(x, 0, w, size);
  }
  for (let r = 0; r < (isHighDetail ? 24 : 12); r++) {
    const y = rand() * size;
    ctx.fillStyle = 'rgba(28,16,8,0.28)';
    ctx.fillRect(0, y, size, 2);
    bCtx.fillStyle = 'rgba(35,35,35,0.45)';
    bCtx.fillRect(0, y, size, 2);
  }

  const map = finalizeTexture(canvas, true, maxAnisotropy, 1, 2);
  const bumpMap = finalizeTexture(bCanvas, false, maxAnisotropy, 1, 2);
  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

export function createStripedTentTexture(
  primaryHex: string,
  stripeHex: string,
  accentHex: string,
  isHighDetail: boolean
): PairedPBRTextures {
  const size = isHighDetail ? 256 : 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;

  ctx.fillStyle = primaryHex;
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Woven Bedouin bands
  const bandPositions = [0.14, 0.42, 0.72, 0.88];
  bandPositions.forEach((p, idx) => {
    const y = Math.floor(p * size);
    const h = Math.floor(size * (idx % 2 === 0 ? 0.1 : 0.05));
    ctx.fillStyle = idx % 2 === 0 ? stripeHex : accentHex;
    ctx.fillRect(0, y, size, h);
    ctx.fillStyle = 'rgba(255,245,220,0.22)';
    ctx.fillRect(0, y, size, 2);
    ctx.fillRect(0, y + h - 2, size, 2);
  });

  // Crosshatch loom weave
  for (let y = 0; y < size; y += 4) {
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fillRect(0, y, size, 1);
    bCtx.fillStyle = 'rgba(205,205,205,0.28)';
    bCtx.fillRect(0, y, size, 1);
  }
  for (let x = 0; x < size; x += 4) {
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.fillRect(x, 0, 1, size);
    bCtx.fillStyle = 'rgba(65,65,65,0.28)';
    bCtx.fillRect(x, 0, 1, size);
  }

  const map = finalizeTexture(canvas, true, isHighDetail ? 4 : 1, 2, 1);
  const bumpMap = finalizeTexture(bCanvas, false, isHighDetail ? 4 : 1, 2, 1);
  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

export function createSandstonePyramidPBR(isHighDetail: boolean): PairedPBRTextures {
  const size = isHighDetail ? 256 : 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;

  ctx.fillStyle = '#cf9e60';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#707070';
  bCtx.fillRect(0, 0, size, size);

  const courses = 14;
  const ch = size / courses;
  const rand = makeSeededRand(707);
  for (let r = 0; r < courses; r++) {
    const y = r * ch;
    const tone = Math.round(192 + rand() * 34);
    ctx.fillStyle = `rgba(${tone},${tone - 42},${tone - 96},0.55)`;
    ctx.fillRect(0, y + 1, size, ch - 2);
    ctx.fillStyle = 'rgba(92,62,30,0.34)';
    ctx.fillRect(0, y + ch - 2, size, 2);

    const bt = Math.round(140 + rand() * 60);
    bCtx.fillStyle = `rgb(${bt},${bt},${bt})`;
    bCtx.fillRect(0, y + 1, size, ch - 2);
    bCtx.fillStyle = '#303030';
    bCtx.fillRect(0, y + ch - 2, size, 2);

    for (let c = 0; c < 6; c++) {
      const cx = (c / 6) * size + (r % 2) * (size / 12);
      ctx.fillStyle = 'rgba(85,55,25,0.22)';
      ctx.fillRect(cx, y, 2, ch);
      bCtx.fillStyle = '#404040';
      bCtx.fillRect(cx, y, 2, ch);
    }
  }

  const map = finalizeTexture(canvas, true, isHighDetail ? 4 : 1, 2, 2);
  const bumpMap = finalizeTexture(bCanvas, false, isHighDetail ? 4 : 1, 2, 2);
  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

export function createPlasterBrickPBR(
  baseHex: string,
  isHighDetail: boolean
): PairedPBRTextures {
  const size = isHighDetail ? 256 : 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  const rand = makeSeededRand(818);
  const blotches = isHighDetail ? 1400 : 480;
  for (let i = 0; i < blotches; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 2 + rand() * 8;
    ctx.fillStyle = rand() > 0.45 ? 'rgba(255,244,224,0.1)' : 'rgba(92,66,38,0.11)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    const bv = 98 + Math.floor(rand() * 76);
    bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.22)`;
    bCtx.beginPath();
    bCtx.arc(x, y, r * 0.7, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Painted frieze band along bottom
  ctx.fillStyle = 'rgba(176,120,44,0.42)';
  ctx.fillRect(0, size - 22, size, 8);
  ctx.fillStyle = 'rgba(42,92,138,0.36)';
  ctx.fillRect(0, size - 12, size, 5);

  const map = finalizeTexture(canvas, true, isHighDetail ? 4 : 1, 1, 1);
  const bumpMap = finalizeTexture(bCanvas, false, isHighDetail ? 4 : 1, 1, 1);
  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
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
