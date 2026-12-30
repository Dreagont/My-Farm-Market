import { eventArt, eventSizes } from '../../content/eventArt';
import { Rectangle, Texture } from 'pixi.js';
// Native repeating trim for variable-sized service pads, signs and survey stakes.
// Each generated surface is shared for one scene and released with it.
export class Materials {
  private cache = new Map<string, Texture>();
  private patches: Texture[] = [];
  // One seamless 16-by-16 tile repeat. Sample in world pixels so each patch
  // continues through the next tile, even across a chunk or a plot boundary.
  meadow(x: number, y: number) {
    if (!this.patches.length) {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 256;
      const c = canvas.getContext('2d')!;
      const period = Math.PI / 128;
      let seed = 431;
      const random = (n: number) => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return Math.floor((seed / 4294967296) * n);
      };
      const tones = ['#32815382', '#3a8f537c', '#509e504d', '#40874116', '#cbe34433', '#dff16b59'];
      for (let j = 0; j < 256; j++)
        for (let k = 0; k < 256; k += 2) {
          const u = k * period,
            v = j * period;
          const point =
            Math.sin(3 * u + Math.sin(5 * v)) +
            Math.sin(4 * v + 2 * u) +
            0.72 * Math.cos(6 * u - 8 * v) +
            0.42 * Math.sin(17 * u + 9 * v) +
            0.19 * Math.sin(32 * v - u * 11) +
            random(5) * 0.066;
          c.fillStyle =
            tones[
              point < -2.2 ? 0 : point < -1.5 ? 1 : point < -0.55 ? 2 : point < 0.6 ? 3 : point < 1.7 ? 4 : 5
            ]!;
          c.fillRect(k, j, 2, 1);
        }
      for (let n = 0; n < 87; n++) {
        const u = random(256),
          v = random(256);
        for (let j = 0; j < 2 + random(4); j++) {
          const ox = u + random(12),
            oy = v + random(8);
          c.fillStyle = j % 2 ? '#537f32aa' : '#78a538cc';
          c.fillRect(ox, oy, 3, 1);
          c.fillRect(ox - 1, oy - 1, 1, 1);
          c.fillStyle = j % 2 ? '#d2e564' : '#b2dc4d';
          c.fillRect(ox + 1, oy - 1, 2, 1);
          c.fillRect(ox + 2, oy - 2, 1, 1);
          if (j === 1 && n % 3 === 1) {
            c.fillStyle = '#fff799';
            c.fillRect(ox, oy - 2, 2, 2);
          }
        }
      }
      const bank = Texture.from(canvas, true);
      bank.source.scaleMode = 'nearest';
      this.cache.set('meadow', bank);
      for (let i = 0; i < 256; i++)
        this.patches.push(
          new Texture({ source: bank.source, frame: new Rectangle((i % 16) * 16, (i >> 4) * 16, 16, 16) }),
        );
    }
    return this.patches[(y % 16) * 16 + (x % 16)]!;
  }
  // Compose a repeat once for the expanded districts. The full hinterland
  // then costs one sprite per culling chunk instead of two per grass tile.
  lawn(grass: (frame: number) => Texture) {
    const cached = this.cache.get('lawn');
    if (cached) return cached;
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const ctx = c.getContext('2d')!;
    for (let j = 0; j < 16; j++)
      for (let i = 0; i < 16; i++) {
        const base = grass((i * 7 + j * 11 + i * j) % 4);
        const { x, y, width, height } = base.frame;
        ctx.drawImage(base.source.resource as CanvasImageSource, x, y, width, height, i * 16, j * 16, 16, 16);
      }
    this.meadow(0, 0);
    ctx.drawImage(this.cache.get('meadow')!.source.resource as CanvasImageSource, 0, 0);
    const t = Texture.from(c, true);
    t.source.scaleMode = 'nearest';
    this.cache.set('lawn', t);
    return t;
  }
  get(
    name:
      | 'carrot'
      | 'register'
      | 'arrow'
      | 'reeds'
      | 'pebbles'
      | 'awning'
      | 'counter'
      | 'roof'
      | 'wheat'
      | 'hedge'
      | 'stake'
      | 'dot'
      | 'plank'
      | 'water'
      | 'window'
      | 'door',
    width = 16,
  ) {
    const key = name + width;
    const cached = this.cache.get(key);
    if (cached) return cached;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = name === 'awning' ? 28 : name === 'roof' ? 40 : 16;
    const c = canvas.getContext('2d')!;
    function paint(color: string, x: number, y: number, w: number, h: number) {
      c.fillStyle = '#' + color;
      c.fillRect(x, y, w, h);
    }
    const dark = '482b32',
      oak = '945133',
      sun = 'ffe68a';
    if (name === 'carrot') {
      paint('304927', 4, 0, 3, 5);
      paint('314522', 7, 1, 3, 3);
      paint('a3db42', 5, 0, 1, 3);
      paint('75ad2c', 7, 1, 2, 2);
      for (let i = 0; i < 7; i++) {
        const dx = 4 - Math.floor(i / 2);
        paint('75302b', dx - 1, 4 + i, Math.max(2, 7 - i), 1);
        if (i < 6) paint('ff7628', dx, 4 + i, Math.max(1, 5 - i), 1);
      }
      paint('ffdb69', 5, 4, 3, 1);
      paint('ffbd42', 3, 7, 2, 1);
    } else if (name === 'register') {
      paint(dark, 1, 5, 14, 10);
      paint('7996ac', 2, 6, 12, 7);
      paint(dark, 2, 0, 11, 8);
      paint('98ffbf', 4, 2, 7, 4);
      for (let i = 3; i < 13; i += 3) paint('fff4c9', i, 9, 2, 2);
      paint(dark, 5, 13, 6, 1);
    } else if (name === 'window') {
      paint(dark, 0, 0, 16, 16);
      paint('f6ae47', 2, 2, 12, 12);
      paint('ffea87', 3, 3, 10, 7);
      paint(oak, 7, 1, 2, 14);
      paint(oak, 1, 7, 14, 2);
      paint(sun, 0, 14, 16, 1);
    } else if (name === 'door') {
      paint(dark, 0, 0, width, 16);
      paint('633a33', 3, 2, width - 6, 14);
      for (let i = 4; i < width - 4; i += 5) paint('784634', i, 2, 3, 14);
      paint(sun, width - 8, 9, 3, 2);
    } else if (name === 'awning' || name === 'roof') {
      const h = canvas.height;
      for (let y = 0; y < h - 5; y++) {
        const edge = Math.max(0, 6 - Math.floor(y / 3));
        paint(dark, edge, y, width - 2 * edge, 1);
        for (let x = edge + 2; x < width - 2 - edge; x++) {
          const stripe = Math.floor(x / 8) % 2 === 0;
          const red = y % 6 < 2 ? 'ae453a' : (x + Math.floor(y / 6) * 4) % 9 < 2 ? 'de5436' : 'ed7444';
          paint(
            name === 'roof'
              ? red
              : stripe
                ? x % 8 === 0
                  ? '187457'
                  : '34965a'
                : x % 8 === 0
                  ? 'e7bf7b'
                  : 'fff4ba',
            x,
            y,
            1,
            1,
          );
        }
      }
      paint(sun, 8, 1, width - 16, 2);
      for (let x = 0; x < width; x += 8) {
        paint(dark, x, h - 6, 8, 4);
        paint(dark, x + 1, h - 2, 6, 2);
        paint(name === 'roof' ? '9b3d35' : x % 16 ? 'e3b876' : '1a684f', x + 1, h - 6, 6, 5);
      }
    } else if (name === 'plank' || name === 'counter') {
      paint(dark, 0, 0, width, 16);
      paint(oak, 1, 1, width - 2, 13);
      for (let j = 1; j < 14; j += 5) {
        paint('ce803e', 1, j, width - 2, 3);
        paint('eeac56', 1, j, width - 2, 1);
      }
      for (let i = 3; i < width; i += 14) {
        paint(dark, i, 2, 2, 12);
        paint(sun, i, 4, 1, 1);
      }
      if (name === 'counter')
        for (let i = 5; i < width - 5; i += 5) {
          paint('803644', i, 2, 5, 6);
          paint(i % 2 ? 'ec4d2f' : 'fda431', i, 2, 4, 4);
          paint('fff29a', i, 2, 2, 1);
          paint('72ae37', i + 1, 0, 2, 2);
        }
    } else if (name === 'arrow') {
      paint(dark, 4, 2, 17, 11);
      paint('ad562b', 5, 3, 16, 9);
      paint('eb9c39', 5, 3, 15, 6);
      paint('ffd466', 6, 3, 13, 2);
      for (let j = 0; j < 6; j++) {
        paint(dark, j, 7 - j, 1, 2 * j + 1);
        if (j > 0) paint('ea9f36', j, 8 - j, 1, j * 2 - 1);
      }
      paint('fff8cd', 6, 7, 10, 1);
      paint('fff8cd', 6, 6, 2, 3);
      paint(dark, 17, 6, 2, 2);
    } else if (name === 'pebbles') {
      for (const [x, y, r] of [
        [8, 7, 5],
        [4, 11, 3],
        [12, 13, 2],
      ] as const) {
        paint('176677', x - r, y - 1, r * 2, 4);
        paint('495065', x - r, y - 3, r * 2, 5);
        paint('98918a', x - r + 1, y - 4, 2 * r - 2, 5);
        paint('dfcda8', x - r + 1, y - 4, r, 3);
        paint('ffefcb', x - r + 2, y - 4, r, 1);
        paint('88ecde', x - r + 1, y + 3, r + 1, 1);
      }
    } else if (name === 'reeds') {
      paint('156359', 0, 12, 15, 3);
      for (let i = 0; i < 5; i++) {
        const x = 2 + 3 * i,
          y = i % 2 === 0 ? 4 + i : 1 + i;
        paint('185644', x - 1, y, 2, 14 - y);
        paint('83bf38', x, y, 1, 12 - y);
        paint('cfde58', x - 1, y + 2, 1, 3);
        if (i % 2) {
          paint('813e29', x - 1, y - 1, 2, 4);
          paint('fdb452', x - 1, y - 1, 1, 2);
        }
      }
      paint('84f3db', 6, 14, 8, 1);
    } else if (name === 'stake') {
      paint('698b39', 5, 13, 8, 2);
      paint(dark, 6, 5, 4, 10);
      paint('de9944', 7, 5, 2, 9);
      paint(dark, 4, 4, 8, 5);
      paint('ffd552', 5, 5, 6, 3);
      paint('fff9ac', 5, 5, 6, 1);
    } else if (name === 'dot') {
      paint('ad7549', 4, 8, 8, 3);
      paint('c49566', 3, 6, 10, 3);
      paint('edd09a', 4, 5, 8, 4);
      paint('fff0bd', 5, 5, 5, 1);
      paint('dab67e', 9, 8, 3, 1);
    } else if (name === 'wheat') {
      for (const x of [2, 8, 13]) {
        const y = (x * 7) % 4;
        paint('94612e', x, y + 2, 2, 14 - y);
        paint('ffd059', x, y, 1, 15 - y);
        for (let k = 0; k < 4; k++) {
          const dx = x + (k % 2 ? 1 : -2);
          paint('ba7425', dx, y + k * 2 + 2, 2, 3);
          paint('ffbf34', dx, y + k * 2 + 1, 2, 2);
          paint('fff095', dx, y + k * 2, 1, 2);
        }
      }
    } else if (name === 'water') {
      paint('218ca7', 0, 0, width, 16);
      paint('54d7df', 4, 3, 5, 1);
      paint('9cf9dc', 10, 11, 4, 1);
    } else {
      paint('234535', 1, 4, 14, 11);
      paint('38743b', 0, 5, 16, 7);
      for (let x = 0; x < 13; x += 4) {
        const y = (x * 2) % 3;
        paint('528e34', x, y + 2, 4, 7);
        paint('96cc37', x, y + 1, 4, 4);
        paint('e6e953', x + 1, y, 2, 2);
      }
    }
    const t = Texture.from(canvas, true);
    t.source.scaleMode = 'nearest';
    this.cache.set(key, t);
    return t;
  }
  event(name: Parameters<typeof eventArt>[0]) {
    const prior = this.cache.get(name);
    if (prior) return prior;
    const surface = document.createElement('canvas');
    [surface.width, surface.height] = eventSizes[name];
    const c = surface.getContext('2d')!;
    eventArt(name, (color, x, y, w, h) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    });
    const texture = Texture.from(surface, true);
    texture.source.scaleMode = 'nearest';
    this.cache.set(name, texture);
    return texture;
  }
  get bytes() {
    return [...this.cache.values()].reduce((sum, t) => sum + t.width * t.height * 4, 0);
  }
  destroy() {
    this.patches.forEach((tile) => tile.destroy(false));
    this.patches.length = 0;
    for (const t of this.cache.values()) t.destroy(true);
    this.cache.clear();
  }
}
