// Honeybrook. All stamps authored in world pixels. Import the shared primitives,
// then replace the study sheets by stable logical ID before packing.
import { draw, sheets } from './river.mjs';
import { ramps } from '../../src/content/palettes.ts';
const {
  warm_timber: w,
  soil: d,
  navy: n,
  ivory: i,
  metal: m,
  carrot: c,
  apple: a,
  wheat: y,
  character: h,
} = ramps;
const brush = new Set(),
  states = new Map();
const add = (id, W, H, count, paint, group = 'shared.core') => {
  draw(id, group, W, H, count, paint);
  brush.add(id);
};
const random = (seed) => (max) => {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return Math.floor((seed / 4294967296) * max);
};
const leaf = ['#102e3e', '#114442', '#146051', '#187954', '#3b9a48', '#75bb39', '#acdc42', '#dcf572'];
const grass = ['#41883a', '#6fb348', '#93c948', '#a6d74c', '#bfe968', '#dfef82'];
const white = ['#265242', '#44853c', '#ffba22', '#fffacb', '#ffffff'];
const pink = ['#245446', '#508b38', '#ffc947', '#ff81a7', '#ffd4dd'];
const stone = ['#484967', '#646482', '#89869a', '#b6abba', '#e0d5c8', '#fff1d6'];
const water = ['#064366', '#006891', '#028cb1', '#00afd2', '#18cee2', '#61ecf0', '#dcfff8'];
const wood = ['#402738', '#613641', '#8b4a36', '#ab6038', '#d89048', '#f4b969', '#ffdf98'];
function bloom({ stamp }, x, z, ramp) {
  stamp(
    x,
    z,
    ['...44...', '..4443..', '.444433.', '.432233.', '..3333.1', '11.30110', '.110010.', '..000...'],
    ramp,
  );
}
function tuft({ stamp }, x, z, colors) {
  stamp(x, z, ['...3..3..', '2..3.32.3', '.3.232.2.', '.12.2221.', '..11110..', '...00....'], colors);
}
add('terrain.grass_base', 16, 16, 12, (b, t) => {
  const r = random(4567 + t * 713),
    base = t < 4 ? 2 : t < 9 ? 3 : 1;
  b.box(0, 0, 16, 16, grass[base]);
  for (let j = 0; j < 4; j++) b.box(r(15), r(16), 1 + r(3), 1, grass[base + (j % 3 ? 1 : -1)]);
  if (t % 3 === 2)
    b.stamp(
      r(8),
      r(10),
      ['..2...2', '2.12.2.', '.1111..', '..00...'],
      [grass[base - 1], grass[base + 1], grass[base + 2]],
    );
});
for (const wet of [false, true])
  add(
    wet ? 'terrain.soil_wet' : 'terrain.soil_dry',
    16,
    16,
    5,
    ({ box, dot }, t) => {
      const r = random(t * 600),
        ramp = wet
          ? ['#382639', '#4f3239', '#66403f', '#86534f']
          : ['#542f32', '#693c32', '#834934', '#a9693f'];
      box(0, 0, 16, 16, ramp[1]);
      for (let j = 0; j < 3; j++) {
        const z = [0, 5, 10][j];
        box(0, z, 16, 2, ramp[0]);
        for (let x = 0; x < 16; x += 3) {
          box(x, z + r(2), 2, 2, ramp[1]);
          box(x, z + 2 + r(2), 2 + r(2), 1 + r(2), ramp[2]);
          if (r(3) === 0) dot(x, z + 2, ramp[3]);
        }
      }
    },
    'map.home',
  );
const path = ['#aa703e', '#cd9050', '#e8b469', '#f4ca80', '#ffdb93', '#ffe5ad'];
add('terrain.dirt_path', 16, 16, 6, ({ box, stamp }, t) => {
  const r = random(384 * t);
  box(0, 0, 16, 16, path[3]);
  for (let j = 0; j < 4; j++) box(r(16), r(16), r(3) + 1, 1, path[j % 2 ? 4 : 2]);
  if (t === 0) stamp(3, 7, ['.555.', '54442', '.2221'], path);
});
add('terrain.dirt_edge', 16, 16, 16, ({ box, dot }, mask) => {
  const r = random(987 + mask);
  if (!mask) {
    dot(4, 7, path[2]);
    box(5, 7, 2, 1, path[4]);
  }
  for (let k = 0; k < 16; k++)
    for (let side = 0; side < 4; side++) {
      if (!(mask & (1 << side))) continue;
      const extent = 1 + (((k >> 2) + side) % 2) + r(2);
      for (let v = 0; v < extent + 2; v++)
        dot(
          side % 2 ? (side === 1 ? 15 - v : v) : k,
          side % 2 ? k : side === 2 ? 15 - v : v,
          v < extent - 1 ? grass[2] : v === extent - 1 ? grass[1] : v === extent ? path[1] : path[2],
        );
      if (side === 0 && r(4) === 0) box(k, 1, 1, 2, grass[4]);
    }
});
add('terrain.stone_path', 16, 16, 4, ({ box, dot }, t) => {
  const r = random(897 * t);
  box(0, 0, 16, 16, '#b89e92');
  for (let j = 0; j < 2; j++)
    for (let k = -j * 5; k < 16; k += 8) {
      const z = j * 8;
      box(k, z, 7, 7, r(2) ? '#e4c9a5' : '#edd4ad');
      box(k + 1, z, 5, 1, '#ffe7bb');
      box(k, z + 1, 1, 5, '#f7e0b9');
      box(k + 1, z + 6, 6, 1, '#d6b69d');
      dot(k + 4, z + 4, '#dbbd9e');
    }
});
function bough(b, x, z, r, level, rand) {
  const { box, oval } = b;
  oval(x, z, r, r - 2, leaf[0]);
  oval(x, z - 2, r - 1, r - 3, leaf[1]);
  for (let j = 0; j < 2 * r; j += 3)
    for (let k = 0; k < 2 * r; k += 3) {
      const u = k - r + rand(3),
        v = j - r + rand(3);
      if (u * u + v * v > (r - 1) ** 2) continue;
      const shade = Math.max(0, Math.min(5, level - Math.floor(((u + 2 * v) * 2) / r) + rand(2) - 1));
      const X = x + u - 1,
        Z = z + v - 2;
      box(X, Z, 4, 4, leaf[shade]);
      box(X + 1, Z - 1, 3, 3, leaf[shade + 1]);
      if (!rand(3)) box(X, Z, 2, 2, leaf[shade + 2]);
    }
}
add('environment.tree_oak', 48, 64, 6, (b, t) => {
  const { box, stamp } = b,
    r = random(56473 + t * 9987);
  if (!(t % 2)) {
    box(18, 30, 12, 31, wood[0]);
    box(20, 34, 6, 26, wood[1]);
    box(21, 41, 3, 17, wood[2]);
    for (let j = 0; j < 10; j++) {
      box(13 + j, 39 + j, 4, 4, wood[0]);
      box(14 + j, 39 + j, 2, 3, wood[2]);
      box(31 - j, 41 + j, 3, 4, wood[0]);
    }
    box(21, 50, 2, 7, wood[3]);
    stamp(
      12,
      54,
      [
        '......012332100000......',
        '......012321001000......',
        '.....0012321001000......',
        '.....01233210121000.....',
        '....01232210012111000...',
        '...0122210100121011100..',
        '..012210011001210001100.',
        '.01100001100001100..000.',
        '000....000....00100.....',
        '................00......',
      ],
      wood,
    );
    return;
  }
  const offset = t === 3 ? 4 : 0;
  for (const [x, z, radius, lit] of [
    [23, 36, 13, 1],
    [12, 32, 11, 2],
    [36, 33, 11, 1],
    [28, 27, 13, 2],
    [37, 21, 10, 2],
    [12, 20, 11, 3],
    [19, 27, 10, 3],
    [26, 15, 13, 4],
    [16, 12, 8, 4],
  ]) {
    bough(b, x + r(3) - 1, z + offset + r(3) - 1, radius, lit, r);
  }
});
add('environment.bush', 24, 16, 4, (b, t) => {
  const r = random(233 * t);
  b.oval(12, 13, 11, 2, leaf[1]);
  bough(b, 7, 9, 6, 3, r);
  bough(b, 17, 10, 6, 2, r);
  bough(b, 12, 7, 7, 3, r);
  if (t === 1) bloom(b, 7, 3, pink);
});
for (const [name, ramp] of [
  ['white', white],
  ['pink', pink],
])
  add('environment.flowers_' + name, 16, 16, 4, (b, t) => {
    tuft(b, 3, 9, leaf.slice(2));
    if (t === 3) return;
    bloom(b, 1, 6, ramp);
    if (t !== 1) bloom(b, 7, 1, ramp);
    if (!t) bloom(b, 8, 8, white);
  });
add('environment.fence_straight', 16, 24, 2, ({ box }, t) => {
  for (const j of [10, 17]) {
    box(0, j, 16, 5, wood[0]);
    box(0, j, 16, 3, wood[3]);
    box(0, j, 16, 1, wood[5]);
  }
  if (!t) {
    box(4, 5, 7, 19, wood[0]);
    box(5, 6, 5, 17, wood[2]);
    box(5, 8, 2, 14, wood[4]);
    box(5, 6, 5, 3, wood[6]);
    box(7, 11, 2, 2, m[0]);
  }
});
for (const side of ['w', 'e'])
  add(
    'terrain.riverbank_' + side,
    16,
    16,
    16,
    ({ dot }, t) => {
      const frame = t % 4,
        segment = t >> 2;
      for (let z = 0; z < 16; z++) {
        const offset = segment * 16 + z;
        const phase = side === 'w' ? 0 : 2.3;
        const edge = 6 + Math.round(3 * Math.sin(offset*Math.PI/32+phase) + 1.6 * Math.sin(offset*Math.PI/8+phase));
        for (let x = 0; x <= edge + 4; x++) {
          const v = x - edge,
            ridge = (offset + Math.floor(x / 3)) % 7;
          const col =
            v < -3
              ? grass[2]
              : v === -3
                ? grass[4]
                : v === -2
                  ? leaf[4]
                  : v === -1
                    ? stone[5]
                    : v === 0
                      ? stone[4]
                      : v < 3
                        ? stone[ridge === 0 ? 0 : v === 1 ? 3 : 1]
                        : v === 3
                          ? water[1]
                          : water[4];
          dot(side === 'w' ? x : 15 - x, z, col);
        }
        if ((offset + frame * 2) % 11 < 4) dot(side === 'w' ? edge + 5 : 10 - edge, z, water[5]);
      }
    },
    'fx.river',
  );
for (const name of ['deep', 'shallow'])
  add(
    'terrain.water_' + name,
    16,
    16,
    4,
    ({ box }, t) => {
      const color = name === 'deep' ? 3 : 2;
      box(0, 0, 16, 16, water[color]);
      for (const [x, z, len] of [
        [2, 2, 7],
        [10, 10, 4],
        [7, 13, 4],
        [1, 7, 3],
      ]) {
        box(x, (z + t * 2) % 16, len, 2, name === 'deep' ? '#1dbed5' : '#0a9ab9');
        box(x + 1, (z + 2 + t * 2) % 16, len - 2, 1, name === 'deep' ? '#01a2c6' : '#0086a8');
      }
    },
    'fx.river',
  );
add(
  'crop.carrot.growth',
  16,
  24,
  5,
  (b, t) => {
    const { oval, stamp } = b;
    oval(8, 21, 7, 2, d[0], 185);
    if (!t) {
      stamp(3, 17, ['..22222..', '.2333322.', '231113322', '.1111111.'], w);
      return;
    }
    if (t === 1) {
      stamp(
        3,
        13,
        ['.......33.', '33....3433', '343..3432.', '.332.320..', '..1221....', '...02.....', '....0.....'],
        leaf.slice(2),
      );
      return;
    }
    const top = t === 2 ? 10 : t === 3 ? 6 : 1;
    stamp(
      0,
      top,
      [
        '......055.......',
        '..55.05650..55..',
        '.565005540.5650.',
        '.05540534005440.',
        '..034004005430..',
        '...023040430....',
        '..440224420444..',
        '...0323332230...',
        '.....011210.....',
        '.......11.......',
      ],
      leaf,
    );
    if (t === 2) return;
    stamp(
      2,
      top + 8,
      t === 3
        ? ['..000000..', '.03432210.', '032222110.', '022211100.', '.0111100..', '..00000...']
        : [
            '...000000...',
            '..034433210.',
            '.03433222210',
            '.03322221110',
            '.02222222210',
            '..022211110.',
            '..012222210.',
            '...0222210..',
            '...021110...',
            '....02110...',
            '....0110....',
            '.....010....',
            '.....00.....',
          ],
      ['#913124', '#ec5518', '#ff8d17', '#ffc230', '#fff09a'],
    );
  },
  'content.crops',
);
export { sheets, brush, states };

// A consistent warm wood bevel. Top and left are lit.
function beam({ box }, x, z, width, height, v = 3, r = wood) {
  box(x, z, width, height, r[0]);
  box(x + 1, z + 1, width - 2, height - 2, r[v - 1]);
  box(x + 1, z + 1, width - 3, height - 3, r[v]);
  box(x + 1, z + 1, width - 2, 1, r[v + 2]);
  box(x + 1, z + 2, 1, height - 3, r[v + 1]);
}
function lamp(b, x, z) {
  b.stamp(
    x,
    z,
    ['..000..', '.01110.', '0000000', '0122210', '0233320', '0233320', '0122210', '.00000.'],
    [wood[0], y[1], y[3], i[0]],
  );
}
function windowPane(b, x, z) {
  beam(b, x, z, 15, 17);
  b.box(x + 2, z + 3, 11, 11, wood[0]);
  for (const k of [3, 8])
    for (const j of [4, 9]) {
      b.box(x + k, z + j, 4, 4, '#ffac44');
      b.box(x + k + 1, z + j + 1, 3, 3, '#ffe075');
      b.box(x + k + 2, z + j + 1, 2, 2, '#fff3b8');
    }
  beam(b, x - 1, z + 15, 17, 4);
}
function carrot(b, x, z) {
  b.stamp(
    x,
    z,
    [
      '............66..',
      '..........566.66',
      '.........056565.',
      '.......0005555..',
      '......033204456.',
      '.....03432204556',
      '....034332210..5',
      '...0331222210...',
      '..0322212110....',
      '..032222110.....',
      '.032111100......',
      '.0221100........',
      '011100..........',
      '000.............',
    ],
    [...c, '#fff597', leaf[4], leaf[6]],
  );
}
function sign(b, x, z) {
  beam(b, x, z, 26, 19, 4);
  b.box(x + 2, z + 2, 22, 14, '#fff1c2');
  carrot(b, x + 5, z + 2);
}
function stripe(b, x, z, width, height, ramp) {
  for (let j = 0; j < height; j++) {
    const bevel = Math.max(0, 3 - Math.floor(j / 4));
    for (let k = bevel; k < width - bevel; k++) {
      const u = k % 8,
        r = Math.floor(k / 8) % 2 ? ['#aa694d', '#dca375', '#f7d59a', '#fff0c6', '#fffae0'] : ramp;
      const edge = j >= height - 3 && (u === 0 || u === 7);
      b.dot(
        x + k,
        z + j,
        k === bevel || k === width - bevel - 1 || !j || edge || j === height - 1
          ? wood[0]
          : r[j < 3 ? 4 : j === height - 6 ? 4 : j > height - 6 ? 1 : j > height - 9 ? 2 : u === 0 ? 2 : 3],
      );
    }
  }
}
const mint = ['#163e41', '#176349', '#238655', '#37aa64', '#70d67b'];
add(
  'building.store_t1.front',
  64,
  64,
  1,
  (b) => {
    for (const x of [2, 57]) beam(b, x, 25, 6, 38);
    for (let k = 0; k < 8; k++) beam(b, 5 + k * 7, 34, 8, 22, 2);
    stripe(b, 0, 16, 64, 24, mint);
    // A carved plaque with brass studs, leaf sprigs and a string of flag bunting.
    for (const x of [3,12,42,51]) {
      beam(b,x,14,9,4,2);
      for(let j=0;j<5;j++) b.box(x+j,17+j,9-2*j,1,(x===12 || x===42)?'#f4ad35':'#e45832');
    }
    beam(b,16,7,32,17,3);
    sign(b, 19, 4);
    for(const x of [17,44]){
      b.box(x,11,3,3,wood[1]);
      b.box(x,11,2,2,wood[6]);
      b.stamp(x-3,18,['..34..','..2334','43221.','.321..'],leaf);
    }
    for (const x of [4, 52]) lamp(b, x, 39);
    beam(b, 0, 50, 64, 14);
    beam(b, 1, 49, 62, 5, 4);
    for (const x of [3, 15, 27]) beam(b, x, 54, 12, 9, 2);
    b.box(42, 55, 16, 6, wood[1]);
    b.box(46, 56, 8, 2, wood[4]);
  },
  'map.home',
);
add(
  'fixture.warehouse_module',
  64,
  64,
  3,
  (b, t) => {
    // Vacant footprints use nonproductive courtyard furnishings.
    const { box,oval } = b;
    if(t===0){
      // Fieldstone trough with an irregular evergreen hedge.
      for(let j=0;j<3;j++)for(let k=0;k<5;k++){
        const x=8+k*10,z=45+j*6;
        box(x,z,10,7,stone[0]); box(x+1,z,9,5,stone[2]);box(x+1,z,8,2,stone[4]);
      }
      for(const [x,z,r] of [[17,41,10],[47,43,10],[36,37,11],[25,34,12],[32,45,10]]) bough(b,x,z,r,3,random(x*128+z));
      for(const [x,z] of [[11,40],[24,27],[37,41],[43,34]])bloom(b,x,z,white);
      tuft(b,10,57,leaf.slice(1));tuft(b,47,55,leaf.slice(1));
      return;
    }
    if(t===1){
      // Stacked firewood and a braced empty crate on a low work platform.
      beam(b,8,53,48,10,2);
      for(let j=0;j<3;j++)for(let k=0;k<3-j;k++){
        const x=14+k*9+j*5,z=51-j*7;
        beam(b,x,z-5,20,10,2);
        oval(x,z,5,5,wood[0]); oval(x,z,4,4,wood[4]); oval(x,z,3,3,wood[6]); oval(x,z,2,2,wood[3]);box(x,z-1,2,2,wood[5]);
      }
      beam(b,36,35,19,23,3);
      for(const x of [39,43,47,51]) box(x,37,1,19,wood[1]);
      for(let j=0;j<14;j++) {box(38+j,52-j,3,5,wood[1]); box(38+j,52-j,3,3,wood[5]);}
      beam(b,35,33,21,6,4);beam(b,35,54,21,5,3);
      bough(b,12,57,6,3,random(786));
      return;
    }
    for (const x of [9, 49]) beam(b, x, 36, 6, 28);
    beam(b, 9, 40, 46, 14, 2);
    for (let j = 0; j < 3; j++) beam(b, 8, 48 + j * 4, 48, 5, 3);
    for (let j = 0; j < 2; j++) beam(b, 10 + j * 22, 44, 21, 9, 3);
    for (let j = 0; j < 4; j++) bough(b, 15 + j * 11, 41, 6, 3, random(j + 45 + t * 98));
    for (let k = 0; k < 3; k++) bloom(b, 12 + k * 15, 34 + (k % 2) * 3, t === 1 ? white : pink);
    if (t === 2) {
      beam(b, 21, 26, 21, 20, 3);
      lamp(b, 28, 31);
      box(23, 40, 17, 2, wood[1]);
    }
  },
  'map.home',
);
add(
  'machine.juicer.body',
  64,
  64,
  8,
  (b, t) => {
    const { box, oval } = b;
    beam(b, 8, 29, 48, 34, 2);
    for (let k = 0; k < 6; k++) beam(b, 9 + k * 8, 31, 8, 29, 3);
    beam(b, 7, 54, 50, 10, 3);
    for (const [x, z, width, height] of [
      [18, 17, 7, 24],
      [38, 17, 7, 24],
      [18, 13, 27, 8],
    ]) {
      box(x, z, width, height, m[0]);
      box(x + 1, z + 1, width - 2, height - 2, m[1]);
      box(x + 1, z + 1, width - 3, height - 3, m[2]);
      box(x + 2, z + 2, width - 4, 1, i[0]);
    }
    for (const x of [11, 33]) {
      beam(b, x, 26, 20, 32, 2);
      box(x + 1, 27, 18, 30, m[1]);
      box(x + 2, 29, 15, 25, m[2]);
      box(x + 2, 31, 16, 20, c[0]);
      box(x + 3, 32, 14, 18, c[1]);
      box(x + 4, 32, 10, 18, c[2]);
      box(x + 5, 33, 2, 16, c[3]);
      box(x + 3, 28, 10, 2, i[0]);
      if (t > 0 && t < 5)
        for (let j = 0; j < 3; j++) box(x + 4 + j * 4, 33 + ((t * 3 + j * 5) % 15), 2, 2, i[0]);
      oval(x + 10, 41, 6, 6, i[0]);
      oval(x + 10, 42, 3, 3, a[1]);
      box(x + 9, 40, 2, 2, a[3]);
      box(x + 10, 37, 3, 2, leaf[4]);
      box(x + 5, 54, 10, 3, m[0]);
      box(x + 8, 55, 5, 5, m[1]);
    }
    beam(b,21,2,22,15,3);
    box(23,4,18,10,wood[0]);
    const tint=[m[2],leaf[6],leaf[6],leaf[6],leaf[6],y[2],a[2],water[5]][t];
    if (t>0 && t<5) {
      for(let j=0;j<4;j++) box(25+j*4,6,3,6,j<t?tint:leaf[1]);
    }else{
      const symbol=t===7?['......1','.....11','1...11.','11.11..','.111...','..1....']:t===6?['11...11','.11.11.','..111..','..111..','.11.11.','11...11']:t===5?['..111..','..111..','..111..','.......','..111..','..111..']:['.11111.','11...11','11...11','11...11','11...11','.11111.'];
      b.stamp(28,6,symbol,[wood[0],tint]);
    }
    if (t === 7) {
      box(26, 49, 10, 14, i[0]);
      box(28, 46, 6, 5, wood[2]);
      box(27, 52, 8, 9, c[2]);
      box(28, 53, 2, 6, c[3]);
    }
  },
  'map.home',
);
states.set(
  'machine.juicer.body',
  ['idle', 'running', 'starved', 'blocked', 'ready'].map((name, k) => ({
    name,
    frames: k === 1 ? [1, 2, 3, 4] : [k ? k + 3 : 0],
    loop: k === 1,
    fps: k === 1 ? 8 : 1,
  })),
);
// The five service fronts have real, varying native sizes. A roof is separate for occlusion.
const roofs = [
  ['#472338', '#812f43', '#b13745', '#d94f45', '#f07450', '#ffae69', '#ffe799'],
  ['#30253d', '#413350', '#554867', '#655e80', '#8a80a2', '#a7a0bd', '#ffe3bd'],
];
const fronts = [
  ['mega', 96, 128],
  ['crane', 96, 128],
  ['warehouse', 96, 160],
  ['seed', 128, 96],
  ['equipment', 128, 96],
  ['animal', 128, 96],
];
for (const [name, width, H] of fronts) {
  add(
    'building.family_' + name,
    width,
    H,
    2,
    (b, t) => {
      const { box, oval } = b,
        center = width / 2;
      const roofBottom = H - 46,
        roofTop = roofBottom - 32;
      const r = roofs[+(name === 'mega' || name === 'equipment')];
      if (!t) {
        beam(b, 2, roofTop + 15, width - 4, H - roofTop - 15);
        for (let j = roofTop + 20; j < H - 4; j += 5) {
          box(4, j, width - 8, 5, wood[2]);
          box(4, j, width - 8, 4, wood[3]);
          box(4, j, width - 8, 1, wood[4]);
          box(8 + ((j * 17) % (width - 20)), j + 1, 6, 1, wood[2]);
        }
        for (let x = 4; x < width - 4; x += 10) beam(b, x, H - 9, 10, 8, 2, stone);
        for (const x of [3, width - 9, center - 17, center + 11]) beam(b, x, roofBottom - 3, 6, 48);
        beam(b, center - 12, H - 33, 24, 33, 2);
        for (let j = 0; j < 4; j++) beam(b, center - 10 + j * 5, H - 30, 6, 29);
        for (const z of [H - 26, H - 8]) beam(b, center - 11, z, 22, 5, 2);
        box(center + 4, H - 16, 3, 3, y[3]);
        for (const x of [12, width - 27]) {
          windowPane(b, x, H - 34);
          for (const j of [-4, 2, 10]) bough(b, x + 4 + j, H - 9, 7, 3, random(x + j));
          bloom(b, x, H - 15, pink);
          bloom(b, x + 10, H - 13, white);
        }
        lamp(b, center - 25, H - 40);
        lamp(b, center + 18, H - 40);
        if (name === 'warehouse' || name === 'crane')
          for (const x of [7, 22, width - 24]) {
            beam(b, x, H - 17, 17, 16);
            for (let k = 0; k < 10; k++) {
              box(x + 3 + k, H - 14 + k, 2, 2, wood[1]);
              box(x + 3 + k, H - 15 + k, 2, 2, wood[5]);
            }
            for (const z of [H - 15, H - 5]) box(x + 2, z, 13, 2, wood[4]);
          }
        if (name === 'mega') {
          oval(center, H - 10, 23, 8, wood[0]);
          oval(center, H - 11, 21, 6, wood[4]);
          oval(center, H - 12, 19, 5, d[1]);
          for (const x of [-10, 0, 10]) oval(center + x, H - 25, 10, 13, c[0]);
          for (const x of [11, -11, 5, -5, 0]) {
            oval(center + x, H - 25, 8, 12, c[1]);
            oval(center + x - 2, H - 27, 5, 10, c[2]);
          }
          box(center - 2, H - 43, 5, 8, wood[0]);
          tuft(b, center, H - 44, leaf.slice(2));
        }
        return;
      }
      // gable, interlocked shingles, ridge caps and fascia
      const rise = roofTop - 5;
      if (name === 'crane') {
        for (let j = 0; j < 6; j++) {
          beam(b, 64, 8 + j * 12, 12, 13, 3);
          box(66, 11 + j * 12, 8, 6, y[1]);
        }
        beam(b, 8, 7, 79, 10, 3);
        box(10, 9, 75, 3, y[2]);
        box(19, 17, 2, 15, m[0]);
        beam(b, 13, 30, 14, 14);
      }
      if (name === 'warehouse' || name === 'mega') {
        beam(b, 17, rise - 19, 14, 31, 2, stone);
        beam(b, 15, rise - 20, 18, 7, 3, stone);
      }
      for (let z = 0; z <= 32; z++) {
        const edge = Math.max(0, Math.floor((29 - z) / 3));
        for (let x = edge; x < width - edge; x++) {
          const tile = (x + Math.floor(z / 6) * 5) % 11,
            row = z % 6;
          b.dot(
            x,
            roofTop + z,
            x === edge || x === width - edge - 1 || z === 0
              ? r[0]
              : row === 5
                ? r[1]
                : tile === 0
                  ? r[2]
                  : row === 0
                    ? r[4]
                    : tile === 1
                      ? r[4]
                      : r[3],
          );
        }
      }
      beam(b, 3, roofTop - 2, width - 6, 6, 3, r);
      beam(b, 0, roofBottom - 1, width, 6, 2);
      for (let u = -31; u <= 31; u++) {
        const z = roofTop - 9 + Math.floor(Math.abs(u) * 0.6);
        box(center + u, z, 1, roofBottom + 4 - z, wood[2 + (Math.abs(u) % 5 !== 0 ? 1 : 0)]);
        box(center + u, z, 1, 9, wood[0]);
        box(center + u, z + 1, 1, 6, r[3]);
        box(center + u, z + 1, 1, 2, r[5]);
        box(center + u, z + 7, 1, 1, wood[5]);
      }
      beam(b, center - 30, roofBottom, 61, 5);
      if (name === 'seed') sign(b, center - 13, roofBottom - 18);
      else {
        windowPane(b, center - 7, roofBottom - 18);
        beam(b, center - 16, roofBottom - 1, 33, 4);
      }
      if (width === 128)
        stripe(
          b,
          8,
          roofBottom + 2,
          width - 16,
          15,
          name === 'seed' ? mint : name === 'animal' ? roofs[0] : roofs[1],
        );
    },
    'map.home',
  );
  states.set(
    'building.family_' + name,
    ['facade', 'roof'].map((name, j) => ({ name, frames: [j], fps: 1, loop: false })),
  );
}

// Direction-specific profiles and work silhouettes. The boot anchor stays at (8,23).
for (const [id, customer] of [
  ['character.avatar', false],
  ['character.customer_hat', true],
  ['character.customer_jacket', true],
]) {
  const poses = [],
    jacket = id.endsWith('jacket');
  let count = 0;
  for (const dir of ['down', 'left', 'right', 'up'])
    for (const [pose, num] of Object.entries(
      customer
        ? { idle: 2, walk: 4, work: 3, browse: 3, checkout: 3, carry: 4 }
        : { idle: 2, walk: 4, plant: 4, harvest: 6, water: 6, carry: 4 },
    )) {
      poses.push({
        name: pose + '_' + dir,
        frames: Array.from({ length: num }, () => count++),
        fps: pose === 'idle' ? 2.5 : pose === 'walk' ? 1000 / 120 : 10,
        loop: ['idle', 'walk', 'carry'].includes(pose),
      });
    }
  states.set(id, poses);
  add(id, 16, 24, count, (b, t) => {
    const anim = poses.find((p) => p.frames.includes(t)),
      frame = anim.frames.indexOf(t),
      [pose, dir] = anim.name.split('_');
    const side = dir === 'left' ? -1 : dir === 'right' ? 1 : 0,
      back = dir === 'up';
    const stride = pose === 'walk' || pose === 'carry' ? [0, -1, 0, 1][frame] : 0;
    const bend = ['walk', 'idle', 'carry'].includes(pose)
      ? 0
      : Math.round(2 * Math.sin((Math.PI * frame) / (anim.frames.length - 1)));
    const bob = Math.abs(stride) + bend,
      { box, stamp } = b;
    const shirt = customer
      ? jacket
        ? ['#342744', '#363678', '#526ebf', '#9addff']
        : ['#45223c', '#a73363', '#e45681', '#ffadc2']
      : ['#252337', '#125363', '#138983', '#72dbb8'];
    for (const k of [-1, 1]) {
      const x = 6 + (side ? 2 + stride : 3) * k,
        z = stride === k ? 19 : 21;
      box(x, 18, 4, z - 15, n[0]);
      box(x + 1, 18, 2, z - 17, shirt[1]);
      box(x + 1, z, 2, 1, w[2]);
    }
    stamp(
      2,
      13 + bob,
      [
        '..00000000..',
        '.0332222330.',
        '032122221230',
        '032122221230',
        '021122221120',
        '.0113333110.',
        '..00000000..',
      ],
      shirt,
    );
    box(5, 14 + bob, 6, 3, i[0]);
    box(6, 16 + bob, 4, 2, back ? shirt[2] : shirt[3]);
    for (const k of [-1, 1]) {
      const z = 17 + k * stride - bend;
      box(6 + k * 5, z, 3, 3, h[0]);
      box(7 + k * 5, z, 2, 2, h[4]);
    }
    stamp(
      2,
      5 + bob,
      [
        '.0000000000.',
        '011111111110',
        '012244442210',
        '014444444410',
        '014444444410',
        '014444444410',
        '013444444310',
        '.0133333310.',
        '..00000000..',
      ],
      h,
    );
    if (back)
      stamp(
        2,
        8 + bob,
        [
          '011111111110',
          '012212122110',
          '012111211210',
          '011111111110',
          '001110011100',
          '.0011001100.',
          '...00..00...',
        ],
        h,
      );
    else {
      for (const x of side ? [7 + 4 * side] : [5, 10])
        box(x, 10 + bob, 2, pose === 'idle' && frame ? 1 : 2, n[0]);
      if (side) box(side < 0 ? 9 : 3, 8 + bob, 4, 5, h[1]);
      box(7 + side * 3, 13 + bob, 2, 1, h[1]);
    }
    if (jacket)
      stamp(
        2,
        1 + bob,
        [
          '...000000...',
          '.0012222100.',
          '011232321110',
          '012211121210',
          '011112111110',
          '012112111110',
          '010110011010',
          '00.00..00.00',
        ],
        wood,
      );
    else
      stamp(
        0,
        bob,
        [
          '.....000000.....',
          '....03333220....',
          '...0333222210...',
          '...0322222210...',
          '...0444444410...',
          '.00333332222200.',
          '0333332222222220',
          '0112222222221110',
          '.00000000000000.',
        ],
        customer ? [h[0], a[1], a[2], a[3], i[0]] : [w[0], y[1], y[2], y[3], a[1]],
      );
    if (pose === 'carry') {
      const x = side > 0 ? 5 : side < 0 ? 0 : 2,
        z = back ? 0 : 13 + bob;
      beam(b, x, z, 11, 7);
      box(x + 1, z + 4, 9, 1, w[4]);
      box(x + 2, z - 1, 7, 2, c[2]);
      box(x + 5, z - 2, 3, 2, leaf[5]);
    } else if (pose === 'water') {
      stamp(
        side < 0 ? 0 : 6,
        14 - bend,
        ['...0000..', '...0..0..', '0..033330', '20.032220', '.22022220', '..0111110'],
        m,
      );
      box(side < 0 ? 0 : 14, 18 + (frame % 4), 2, 2, water[5]);
    } else if (pose === 'plant')
      stamp(
        side > 0 ? 10 : 0,
        14 + bend * 2,
        ['.3.3..', '23232.', '.212..', '..1...', '.000..'],
        leaf.slice(2),
      );
    else if (pose === 'harvest')
      stamp(
        side < 0 ? 0 : 10,
        12 + bend * 2,
        ['.4..4.', '..44..', '.3221.', '.2211.', '..21..', '..1...'],
        [...c, leaf[6]],
      );
    else if (customer && bend) box(side < 0 ? 1 : 12, 12, 3, 4, h[4]);
  });
}
