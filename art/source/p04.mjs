// Family Farm garden expansion. Native cluster layers, original for My Farm Market.
// Store fronts are separate from the player, sales and stock layers.
import { draw } from './river.mjs';
import { sheets } from './family.mjs';
import { ramps } from '../../src/content/palettes.ts';

export const additions = new Set();
function add(id, width, height, count, paint, group = 'content.crops') {
  additions.add(id);
  draw(id, group, width, height, count, paint);
}

const { apple, carrot, wheat, warm_timber: timber, crop_leaves: leaf, ivory, forest, emerald, water } = ramps;
const bark = ['#382737', '#613743', '#8f4935', '#bb6937', '#e9984a', '#ffce78', '#fff5be'];
const greens = [...forest, ...emerald.slice(1)];
const potato = [timber[0], timber[2], timber[3], timber[4], wheat[3]];
const red = [timber[0], ...apple, ivory[0]];
const maize = [timber[0], ...wheat, ivory[0]];
function fruit(b, id, x, y) {
  if (id === 'potato') {
    b.stamp(
      x,
      y,
      ['..00000..', '.0433320.', '043323320', '033333210', '023231110', '.0111100.', '..0000...'],
      potato,
    );
  } else if (id === 'corn') {
    b.stamp(
      x,
      y,
      [
        '...00...',
        '..0440..',
        '.054340.',
        '.043420.',
        '.034320.',
        '.042420.',
        '.033320.',
        '..0220..',
        '...00...',
      ],
      maize,
    );
    b.stamp(
      x - 1,
      y + 3,
      ['........30', '03.....320', '023...3210', '0123.3210.', '.0123210..', '..01110...', '...010....'],
      leaf,
    );
  } else if (id === 'tomato' || id === 'apple') {
    b.stamp(
      x,
      y,
      [
        '..00.00..',
        '.0433330.',
        '045443320',
        '044433320',
        '033333220',
        '023322110',
        '.0211110.',
        '..00000..',
      ],
      red,
    );
    if (id === 'apple') {
      b.box(x + 4, y - 2, 1, 3, bark[0]);
      b.stamp(x + 5, y - 2, ['.32', '21.'], leaf);
    } else b.stamp(x + 1, y - 1, ['...1...', '1323212', '.21012.'], leaf);
  } else if (id === 'carrot') {
    b.stamp(
      x,
      y,
      [
        '.....00..',
        '....0340.',
        '...034320',
        '..0343320',
        '.0341220.',
        '.032220..',
        '032120...',
        '02200....',
        '000......',
      ],
      [timber[0], ...carrot],
    );
    b.stamp(x + 5, y - 3, ['.20.30', '021320', '012210', '..0112', '...000'], leaf);
  } else {
    b.stamp(
      x,
      y - 3,
      [
        '..00000..',
        '..03320..',
        '..05450..',
        '.0554440.',
        '055444440',
        '054433320',
        '054333320',
        '054332220',
        '043322210',
        '042222210',
        '.0000000.',
      ],
      maize,
    );
    b.box(x + 2, y + 2, 5, 3, ivory[0]);
    b.box(x + 4, y + 3, 2, 2, apple[2]);
  }
}
for (const id of ['carrot', 'potato', 'tomato', 'corn', 'apple', 'apple_juice']) {
  add('product.' + id + '.icon', 24, 24, 1, (b) => {
    // Expand the hand-authored stamp on the icon grid, retaining its contour.
    const big = {
      box: (x, y, w, h, c) => b.box(x * 2, y * 2, w * 2, h * 2, c),
      stamp: (x, y, rows, p) =>
        rows.forEach((r, j) =>
          [...r].forEach((v, i) => {
            if (v !== '.') big.box(x + i, y + j, 1, 1, p[+v]);
          }),
        ),
    };
    fruit(big, id, 1, id === 'corn' ? 1 : 3);
  });
}
function stem(b, x, y, h) {
  b.box(x - 1, y - h, 3, h, leaf[0]);
  b.box(x, y - h, 1, h, leaf[2]);
  for (let j = 0; j < h - 1; j += 5)
    b.stamp(
      x - 6,
      y - h + j - 1,
      ['0332.....3320', '02232...33210', '.01232032110.', '..01112110...', '.....010.....'],
      leaf,
    );
}
for (const id of ['potato', 'tomato', 'corn'])
  add('crop.' + id + '.growth', 16, 24, 5, (b, k) => {
    b.oval(8, 21, 7, 2, bark[0], 164);
    if (!k) {
      b.stamp(5, 18, ['.443.', '43322', '1111.'], potato);
      return;
    }
    const h = [0, 3, 8, 12, 15][k] - (id === 'potato' && k > 2 ? 5 : 0);
    stem(b, 8, 21, h);
    if (k < 3) return;
    if (id === 'corn') {
      b.stamp(6, 19 - h, ['.44.4', '..34.', '.323.', '..2..'], maize);
      if (k === 4) fruit(b, id, 2, 7);
      else b.stamp(3, 10, ['.30', '232', '120', '01.'], leaf);
    } else if (id === 'tomato') {
      b.box(8, 4, 2, 16, bark[2]);
      b.box(8, 4, 1, 12, bark[4]);
      if (k === 4) {
        fruit(b, id, 6, 6);
        fruit(b, id, 1, 13);
      } else b.stamp(3, 10, ['..5..', '55455', '.434.', '.5.5.'], maize);
    } else {
      for (const x of [2, 9])
        b.stamp(x, 8, ['..4..', '44344', '.343.', '.4.4.'], [...ramps.violet, ivory[0]]);
      if (k === 4) {
        fruit(b, id, 6, 14);
        fruit(b, id, 1, 16);
      }
    }
  });
add('crop.apple.growth', 32, 48, 8, (b, k) => {
  b.oval(16, 44, k < 2 ? 5 : 13, 3, forest[0], 145);
  if (k < 2) {
    stem(b, 16, 45, k === 0 ? 2 : 8);
    return;
  }
  const end = k === 2 ? 32 : 20;
  for (let j = 0; j < 6; j++) b.box(13 + j, end, 1, 45 - end, bark[[0, 3, 4, 2, 1, 0][j]]);
  b.stamp(10, 42, ['..23341110..', '.2343211110.', '034211011110', '0000...00000'], bark);
  for (const [x, y, r] of [
    [16, 21, 13],
    [8, 24, 8],
    [23, 25, 8],
    [15, 13, 10],
    [7, 17, 6],
    [23, 15, 7],
    [16, 8, 6],
  ]) {
    const u = k === 2 ? Math.floor(x / 2) + 8 : x,
      v = k === 2 ? Math.floor(y / 2) + 19 : y;
    const z = k === 2 ? Math.floor(r / 2) : r;
    b.oval(u, v, z, z, greens[0]);
    b.oval(u, v - 1, z - 1, z - 1, greens[2]);
    b.oval(u - 1, v - 2, z - 2, z - 2, greens[4]);
    b.stamp(u - 4, v - z, ['..6655..', '56655455', '45.54.54', '..4..4..'], greens);
  }
  if (k === 4 || k === 6)
    for (const [x, y] of [
      [5, 14],
      [17, 8],
      [19, 23],
      [8, 25],
    ])
      fruit(b, 'apple', x, y);
  if (k === 3 || k === 5)
    for (const [x, y] of [
      [4, 17],
      [14, 11],
      [9, 20],
      [21, 24],
      [24, 12],
    ])
      b.stamp(x, y, ['.5.', '535', '.5.'], maize);
});
for (const tier of [2, 3]) {
  const width = tier === 2 ? 128 : 224,
    height = tier === 2 ? 64 : 80;
  add(
    'building.store_t' + tier + '.front',
    width,
    height,
    1,
    (b) => {
      const eave = height - 26;
      for (let x = 3; x < width - 3; x += 6) {
        b.box(x, eave, 6, 26, bark[0]);
        b.box(x, eave, 5, 24, bark[2]);
        b.box(x, eave + 7, 4, 14, bark[3]);
        b.dot(x + 2, eave + 16, bark[5]);
      }
      for (let x = 14; x < width - 16; x += 32) {
        b.box(x, eave, 20, 21, bark[0]);
        for (let j = 0; j < 2; j++)
          for (let i = 0; i < 2; i++) {
            b.box(x + 2 + i * 9, eave + 4 + j * 8, 7, 7, bark[4]);
            b.box(x + 2 + i * 9, eave + 5 + j * 8, 7, 5, bark[5]);
            b.box(x + 2 + i * 9, eave + 5 + j * 8, 4, 2, bark[6]);
          }
      }
      const roof = tier === 3 ? ramps.barn_roof : greens.slice(2);
      for (let y = 4; y < eave; y++) {
        const trim = Math.floor((eave - y) / 3);
        b.box(trim, y, width - trim * 2, 1, bark[0]);
        for (let x = trim + 2; x < width - trim - 2; x++) {
          const j = (x + Math.floor(y / 7) * 5) % 10;
          const light = y % 7 === 0 || j === 0 ? 1 : y % 7 === 1 ? 3 : 2;
          b.dot(x, y, roof[light]);
        }
      }
      for (let x = 0; x < width; x += 8) {
        const shade = x % 16 ? greens[4] : bark[6];
        b.box(x, eave - 13, 8, 17, bark[0]);
        b.box(x + 1, eave - 12, 7, 15, shade);
        b.box(x, eave - 12, 1, 14, x % 16 ? greens[2] : bark[4]);
        b.box(x + 1, eave - 2, 6, 6, x % 16 ? greens[3] : bark[5]);
        b.box(x + 1, eave - 11, 7, 1, x % 16 ? greens[6] : ivory[0]);
      }
      for (const x of [3, width - 11]) {
        b.box(x, eave + 3, 8, 23, bark[0]);
        b.box(x + 1, eave + 4, 5, 20, bark[3]);
        b.box(x + 1, eave + 7, 2, 14, bark[5]);
        b.box(x - 1, eave + 5, 10, 10, bark[0]);
        b.box(x + 1, eave + 6, 6, 7, wheat[2]);
        b.box(x + 2, eave + 7, 3, 5, ivory[0]);
      }
      const mid = width / 2;
      b.box(mid - 17, eave - 29, 34, 24, bark[0]);
      b.box(mid - 15, eave - 27, 30, 19, bark[5]);
      b.box(mid - 13, eave - 25, 26, 15, forest[1]);
      b.oval(mid, eave - 18, 12, 11, bark[6]);
      fruit(b, tier === 2 ? 'carrot' : 'apple', mid - 4, eave - 21);
      if (tier === 3)
        for (const x of [32, 184]) {
          b.box(x, 2, 2, 13, bark[0]);
          b.box(x + 2, 2, 10, 6, water[2]);
          b.box(x + 2, 2, 10, 1, water[4]);
          b.box(x + 6, 4, 2, 3, ivory[0]);
        }
    },
    'map.home',
  );
}
export { sheets };
