import { Texture } from 'pixi.js';
// Native repeating trim for variable-sized service pads, signs and survey stakes.
// Each generated surface is shared for one scene and released with it.
export class Materials {
  private cache = new Map<string, Texture>();
  get(
    name:
      | 'carrot'
      | 'register'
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
    } else if (name === 'stake') {
      paint(dark, 5, 3, 6, 13);
      paint('cd8946', 6, 3, 3, 12);
      paint(dark, 2, 1, 12, 9);
      paint('ffe374', 3, 2, 10, 6);
      paint('fffaac', 4, 2, 8, 2);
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
  get bytes() {
    return [...this.cache.values()].reduce((sum, t) => sum + t.width * t.height * 4, 0);
  }
  destroy() {
    for (const t of this.cache.values()) t.destroy(true);
    this.cache.clear();
  }
}
