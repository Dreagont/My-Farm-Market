// Original pixel surfaces, drawn at native resolution. The world and the
// inspection panel share the same silhouettes, palette and lighting.
export const eventSizes = {
  coach: [64, 34],
  pedestal: [80, 38],
  giant: [48, 56],
  golden: [48, 56],
  gantry: [80, 84],
  hook: [12, 52],
} as const;

export function eventArt(
  name: keyof typeof eventSizes,
  rect: (color: string, x: number, y: number, w: number, h: number) => void,
) {
  const ink = '#312539',
    shadow = '#664047',
    steel = '#648098',
    rim = '#b7d3cb',
    gold = '#ffb937',
    amber = '#d7701b',
    cream = '#fff5a2',
    sky = '#78dcde';

  function round(color: string, x: number, y: number, w: number, h: number, r = 2) {
    rect(color, x + r, y, w - 2 * r, h);
    rect(color, x, y + r, w, h - 2 * r);
    if (r > 1) rect(color, x + 1, y + 1, w - 2, h - 2);
  }
  function glass(x: number, y: number, w: number, h: number) {
    round(ink, x, y, w, h);
    rect('#315068', x + 1, y + 1, w - 2, h - 2);
    rect('#4898ab', x + 1, y + 1, w - 2, h - 4);
    for (let i = 0; i < Math.min(w - 3, h - 3); i++) rect(sky, x + w - 4 - i, y + 1 + i, 2, 1);
  }
  if (name === 'coach') {
    round(ink, 1, 3, 61, 26);
    round('#198080', 2, 4, 59, 23);
    rect('#3fc6ae', 2, 16, 59, 6);
    rect('#e9c173', 2, 18, 59, 3);
    rect(cream, 2, 18, 59, 1);
    round(ink, 4, 0, 55, 7);
    round('#ffe29e', 5, 1, 53, 5);
    rect('#fff6dd', 7, 1, 49, 2);
    for (let i = 0; i < 4; i++) glass(4 + i * 9, 7, 8, 10);
    glass(51, 7, 10, 10);
    rect(ink, 40, 7, 10, 21);
    rect('#295565', 41, 8, 8, 16);
    rect(sky, 41, 8, 3, 10);
    rect(sky, 46, 8, 3, 10);
    rect(steel, 41, 25, 8, 1);
    rect(ink, 0, 24, 8, 4);
    rect(ink, 55, 24, 9, 4);
    rect('#f05645', 1, 21, 4, 3);
    rect(cream, 58, 21, 4, 3);
    for (const x of [9, 50]) {
      round(ink, x, 23, 10, 11);
      round(steel, x + 2, 25, 6, 7, 1);
      rect(rim, x + 3, 25, 4, 2);
      rect(ink, x + 4, 28, 2, 2);
    }
  } else if (name === 'pedestal') {
    for (const x of [6, 62]) {
      rect(ink, x, 24, 12, 14);
      rect(shadow, x + 2, 26, 8, 10);
    }
    round(ink, 2, 10, 76, 24);
    rect(amber, 4, 16, 72, 15);
    rect('#7f4237', 4, 26, 72, 5);
    round(ink, 0, 0, 80, 23);
    round(gold, 2, 2, 76, 19);
    round('#784131', 5, 4, 70, 13);
    round('#452b33', 9, 6, 62, 9);
    rect(cream, 4, 18, 72, 2);
    for (const x of [8, 20, 56, 68]) {
      rect(ink, x, 22, 4, 10);
      rect(gold, x + 1, 24, 2, 2);
      rect(amber, x + 1, 28, 2, 2);
      rect('#b16136', x, 9, 4, 2);
    }
    round(ink, 31, 18, 18, 16);
    round(gold, 33, 20, 14, 12);
    rect(cream, 35, 21, 10, 2);
    rect(shadow, 37, 24, 6, 4);
    rect(shadow, 39, 23, 2, 7);
  } else if (name === 'giant' || name === 'golden') {
    const shiny = name === 'golden';
    // Serrated crown with dark undersides and a sunlit midrib.
    for (const lean of [-1, 1, 0]) {
      for (let i = 18; i >= 0; i--) {
        const x = 24 + lean * i + (lean === 0 ? Math.floor(i / 6) : 0);
        const y = 19 - Math.round(i * (lean ? 0.65 : 1));
        const r = i < 5 ? 2 : i > 15 ? 3 : 5 - (i % 4 === 0 ? 2 : 0);
        rect('#1b4635', x - r, y, 2 * r, 3);
        rect('#4eab34', x - r + 1, y, 2 * r - 2, 2);
        rect('#bce541', x - r + 1, y, r, 1);
        if (i % 3) rect('#d7f24a', x - r + 1, y, 2, 1);
      }
    }
    const shades = shiny
      ? [shadow, amber, gold, '#ffdb42', '#fff493']
      : ['#782f2b', '#d34d1c', '#f6791c', '#ff9f25', '#ffd95a'];
    for (let i = 0; i < 38; i++) {
      const r = Math.floor(i < 7 ? 10 + Math.sqrt(i) * 4 : 22 - 20 * ((i - 7) / 30) ** 1.35);
      const x = 24 + Math.floor((i * i) / 350),
        y = 18 + i;
      rect(ink, x - r, y, r * 2, 1);
      if (i === 0 || i === 37) continue;
      for (let j = 0; j < 5; j++) {
        const a = Math.round(r * [1, 0.89, 0.81, 0.73, 0.62][j]!);
        const b = Math.round(r * [1, 0.72, 0.54, 0.23, -0.35][j]!);
        if (a + b > 2) rect(shades[j]!, x - a + 1, y, a + b - 2, 1);
      }
    }
    round(cream, 11, 24, 7, 3, 1);
    rect(cream, 9, 27, 3, 3);
    for (const [x, y, w] of [
      [24, 22, 12],
      [5, 32, 10],
      [29, 36, 14],
      [13, 42, 9],
      [25, 47, 8],
    ] as const) {
      rect(shades[1]!, x, y, w, 2);
      rect(shades[4]!, x + 2, y + 2, w - 3, 1);
    }
    if (shiny)
      for (const [x, y] of [
        [10, 18],
        [33, 28],
        [18, 39],
      ] as const) {
        rect('#fffdea', x - 4, y, 9, 1);
        rect('#fffdea', x, y - 4, 1, 9);
      }
  } else if (name === 'gantry') {
    for (const x of [5, 63]) {
      rect(ink, x, 8, 12, 71);
      rect(amber, x + 2, 8, 8, 69);
      rect(gold, x + 2, 8, 4, 69);
      for (let k = 0; k < 4; k++) rect(shadow, x + 1, 18 + k * 15, 10, 2);
      round(ink, x - 4, 71, 20, 12);
      rect(steel, x - 2, 73, 16, 5);
      rect(rim, x - 2, 73, 16, 1);
      rect(ink, x, 75, 3, 2);
      rect(ink, x + 9, 75, 3, 2);
    }
    round(ink, 0, 0, 80, 15);
    rect(gold, 2, 2, 76, 10);
    rect(cream, 2, 2, 76, 2);
    rect(amber, 2, 11, 76, 2);
    for (let x = 3; x < 70; x += 11) for (let i = 0; i < 7; i++) rect(ink, x + 6 - i, i + 4, 4, 1);
    round(ink, 54, 14, 25, 23);
    rect(gold, 56, 15, 21, 20);
    glass(57, 16, 19, 14);
    rect(amber, 56, 31, 21, 3);
    rect(cream, 57, 31, 6, 2);
    rect('#ff6247', 71, 31, 4, 2);
  } else {
    for (const x of [3, 8]) {
      rect(ink, x - 1, 0, 3, 40);
      rect(rim, x, 0, 1, 40);
    }
    round(ink, 0, 36, 12, 10);
    round(amber, 1, 37, 10, 7, 1);
    rect(gold, 2, 37, 8, 4);
    rect(ink, 4, 39, 4, 3);
    rect(ink, 5, 44, 3, 8);
    rect(ink, 2, 48, 3, 4);
    rect(steel, 3, 50, 4, 1);
  }
}
