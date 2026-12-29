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
  region?: { width: number; height: number; lamps: [number, number][] },
) {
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
  function composite(canvas: HTMLCanvasElement, mode: 'add' | 'multiply') {
    const t = Texture.from(canvas, true);
    sources.push(t);
    const map = parent.addChild(new Sprite(t));
    map.scale.set(4);
    map.blendMode = mode;
  }
  if (medium) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#' + light[sky][0].toString(16);
    ctx.fillRect(0, 0, width, height);
    for (const [x, y] of lamps) {
      const gradient = ctx.createRadialGradient(x / 4, y / 4, 0, x / 4, y / 4, 10);
      gradient.addColorStop(0, '#ffdda5');
      gradient.addColorStop(1, '#ffdda500');
      ctx.fillStyle = gradient;
      ctx.fillRect(x / 4 - 10, y / 4 - 10, 20, 20);
    }
    composite(canvas, 'multiply');
    if (sky === 'Day') {
      const shafts = document.createElement('canvas');
      shafts.width = width;
      shafts.height = height;
      const sun = shafts.getContext('2d')!;
      sun.fillStyle = 'rgba(255,223,108,0.065)';
      for (const start of region ? [1, 9, 70, 76, 169, 174, 202] : [1, 9])
        for (let row = 0; row < 29; row++)
          sun.fillRect(start + Math.floor(row * 0.8), row, row < 12 ? 3 : 4, 1);
      composite(shafts, 'add');
    }
  }
  for (const [x, y] of lamps) {
    const glow = parent.addChild(new Sprite(texture('fx.light_radial')));
    glow.position.set(x - 32, y - 32);
    glow.blendMode = 'add';
    glow.alpha = night ? 0.8 : 0.24;
  }
  if (post && medium) {
    const mask = document.createElement('canvas');
    mask.width = width;
    mask.height = height;
    const ctx = mask.getContext('2d')!;
    // Separable [1 4 6 4 1] kernel evaluated on the two sparse emitter impulses.
    const weights = [1, 4, 6, 4, 1];
    for (const [x, y] of lamps)
      weights.forEach((u, a) =>
        weights.forEach((v, b) => {
          ctx.fillStyle = 'rgba(255,184,65,' + u * v * (night ? 0.016 : 0.008) + ')';
          ctx.fillRect(Math.round(x / 4) - 2 + a, Math.round(y / 4) - 2 + b, 1, 1);
        }),
      );
    composite(mask, 'add');
  }
  return () => sources.forEach((t) => t.destroy(true));
}
