import type { Container } from 'pixi.js';
import { Sprite, Texture } from 'pixi.js';
import type { Lookup } from '../assets/BundleManager';

export const light = {
  Day: [0xffffff, 0xffffff, 1],
  Dusk: [0xf8bd97, 0xffdbbb, -1],
  Night: [0x828ebd, 0x93a6cc, -1],
  Dawn: [0xc6c2dc, 0xffecdb, 1],
  Rain: [0x9bb3cc, 0xb3cee1, 1],
} as const;
export type Sky = keyof typeof light;

// Rebuild only on a light/preset change. The quarter-size maps never sample world RGB.
export function illuminate(
  parent: Container,
  texture: Lookup,
  sky: Sky,
  medium: boolean,
  post: boolean,
  region?: { width: number; height: number; lamps: [number, number][]; high: boolean; ultra: boolean },
) {
  const scale = region?.high ? 2 : 4;
  const night = sky === 'Night' || sky === 'Dusk';
  const width = region?.width ?? 80,
    height = region?.height ?? 48;
  const lamps =
    region?.lamps ??
    ([
      [42, 122],
      [190, 122],
    ] as const);
  const sources: Texture[] = [];
  function composite(canvas: HTMLCanvasElement, mode: 'add' | 'multiply', label: string, step = scale) {
    const t = Texture.from(canvas, true);
    sources.push(t);
    const map = parent.addChild(new Sprite(t));
    map.scale.set(step);
    map.label = label;
    map.blendMode = mode;
  }
  if (medium) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#' + light[sky][0].toString(16);
    ctx.fillRect(0, 0, width, height);
    if (region && sky === 'Day') {
      // Filtered incident light, sampled in world space. Never use the world color buffer.
      for (let j = 0; j < height; j++)
        for (let k = 0; k < width; k++) {
          const x = k * scale,
            y = j * scale;
          const wave =
            Math.sin(x * 0.022 - y * 0.016) +
            0.7 * Math.sin(x * 0.047 + y * 0.031) +
            0.34 * Math.sin((x - y) * 0.1);
          const patch = Math.max(0, Math.min(1, (wave + 0.6) * 0.76));
          const rim = Math.max(0, 1 - Math.min(x, y, width * scale - x, height * scale - y) / 160);
          ctx.fillStyle = 'rgba(36,97,128,' + (0.04 + 0.135 * patch + 0.22 * rim) + ')';
          ctx.fillRect(k, j, 1, 1);
        }
    }
    for (const [x, y] of lamps) {
      const radius = (night ? 64 : 40) / scale;
      const gradient = ctx.createRadialGradient(x / scale, y / scale, 0, x / scale, y / scale, radius);
      gradient.addColorStop(0, '#ffdda5');
      gradient.addColorStop(1, '#ffdda500');
      ctx.fillStyle = gradient;
      ctx.fillRect(x / scale - radius, y / scale - radius, radius * 2, radius * 2);
    }
    composite(canvas, 'multiply', 'light');
    if (sky === 'Day') {
      const shafts = document.createElement('canvas');
      shafts.width = width;
      shafts.height = height;
      const sun = shafts.getContext('2d')!;
      const rays = region ? [16, 49, 284, 310].slice(0, region.ultra ? 4 : region.high ? 3 : 2) : [4, 36];
      for (const start of rays)
        for (let row = 0; row < 220 / scale; row++) {
          sun.fillStyle = 'rgba(255,223,108,' + 0.08 * (1 - (row * scale) / 220) + ')';
          sun.fillRect(Math.floor(start / scale + row * 0.76), row, Math.floor((18 + row * 0.1) / scale), 1);
        }
      composite(shafts, 'add', 'sun');
    }
  }
  for (const [x, y] of lamps.slice(0, region?.ultra ? 20 : region?.high ? 12 : medium ? 6 : 2)) {
    const glow = parent.addChild(new Sprite(texture('fx.light_radial')));
    glow.label = 'glow';
    glow.position.set(x - 32, y - 32);
    glow.blendMode = 'add';
    glow.alpha = night ? 0.8 : 0.24;
  }
  if (post && medium) {
    const mask = document.createElement('canvas');
    const step = region?.ultra ? 2 : 4;
    mask.width = (width * scale) / step;
    mask.height = (height * scale) / step;
    const ctx = mask.getContext('2d')!;
    // Separable [1 4 6 4 1] kernel evaluated on the two sparse emitter impulses.
    const weights = region?.high ? [0.3, 1, 2.5, 4, 5, 6, 5, 4, 2.5, 1, 0.3] : [1, 4, 6, 4, 1];
    const center = weights.length >> 1;
    for (const [x, y] of lamps)
      weights.forEach((u, a) =>
        weights.forEach((v, b) => {
          ctx.fillStyle = 'rgba(255,184,65,' + u * v * (night ? 0.016 : 0.008) + ')';
          ctx.fillRect(Math.round(x / step) - center + a, Math.round(y / step) - center + b, 1, 1);
        }),
      );
    composite(mask, 'add', 'bloom', step);
  }
  return () => sources.forEach((t) => t.destroy(true));
}
