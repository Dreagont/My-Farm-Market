import { type Container, Sprite, Texture } from 'pixi.js';
import type { District, Site } from '../../content/world';
import type { Bundle } from '../assets/BundleManager';
import type { Materials } from './Materials';
import type { Projection } from './PlotLayer';
import { CustomerQueue } from '../customers/queue';

// Native 16 px tile kit. The plan is painted once; goods, operators, customers
// and checkout feedback remain separate sprites fed by committed snapshots.
const ink = '#422738',
  brick = '#9c3341',
  red = '#e64942',
  sun = '#ffbd4a',
  cream = '#fff0c6',
  wood = '#88442e',
  pine = '#18604f';
function surface(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  function paint(color: string, x: number, y: number, width: number, height: number) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  }
  function box(color: string, x: number, y: number, width: number, height: number) {
    paint(ink, x, y, width, height);
    paint(color, x + 1, y + 1, width - 2, height - 2);
  }
  function finish() {
    const t = Texture.from(c, true);
    t.source.scaleMode = 'nearest';
    return t;
  }
  return { paint, box, finish };
}
function hall(w: number, h: number, lanes: Site[]) {
  const { paint: p, box, finish } = surface(w + 20, h + 64);
  const x = 6,
    y = 48,
    center = x + w / 2;
  p('#27313955', x + 8, y + 6, w, h + 4);
  box(wood, x, y, w, h);
  for (let i = 2; i < w - 2; i += 8)
    for (let j = 2; j < h - 2; j += 8) {
      p((i + j) % 16 ? '#ecbc85' : '#f7d59c', x + i, y + j, 8, 8);
      p('#ddaa7666', x + i, y + j + 7, 8, 1);
    }
  for (const f of lanes) {
    const a = x + (f.box.x - 8) * 16,
      b = y + (f.box.y - 16) * 16;
    p('#ad684e', a, b - 64, 32, 64);
    p('#567974', a + 2, b - 64, 28, 64);
    for (let j = 0; j < 4; j++) {
      const row = b - 58 + 16 * j;
      p('#a2c399', a + 10, row, 4, 2);
      p('#a2c399', a + 14, row + 2, 4, 2);
      p('#a2c399', a + 18, row, 4, 2);
      for (const i of [a - 1, a + 29]) {
        box(sun, i, row, 5, 6);
        p(cream, i + 1, row + 1, 2, 1);
      }
    }
  }
  for (const col of [x, x + w - 16]) {
    box('#c7754b', col, y - 8, 16, h + 10);
    p('#f5c58a', col + 3, y - 7, 9, h + 4);
    for (let k = 0; k < h - 23; k += 32) {
      box('#547e8a', col + 1, y + k, 14, 25);
      p('#9fe1db', col + 3, y + k + 3, 10, 16);
      p('#e5ffff', col + 4, y + k + 4, 2, 11);
      p(wood, col + 2, y + k + 13, 12, 2);
      p('#ffa957', col + 1, y + k + 23, 14, 2);
    }
  }
  for (let k = 0; k < w; k += 16) {
    const a = x + k;
    box('#8e4736', a, y - 8, 17, 28);
    p('#ffbf64', a + 2, y - 4, 13, 19);
    p('#ffed9d', a + 3, y - 2, 10, 14);
    if (Math.abs(k + 8 - w / 2) > 24) {
      box('#446577', a, y + h - 17, 17, 18);
      p('#90d7d9', a + 2, y + h - 14, 13, 9);
      p('#d3ffef', a + 3, y + h - 13, 2, 7);
      p(cream, a, y + h - 19, 16, 4);
      p(brick, a, y + h - 2, 16, 3);
    }
  }
  box(pine, center - 24, y + h - 14, 48, 16);
  p(sun, center - 22, y + h - 12, 44, 1);
  for (let i = 0; i < 3; i++) p('#a4bf85', center - 16 + i * 13, y + h - 8, 6, 2);
  // Staggered pantiles, striped valance and gilt letterboard.
  box(brick, x - 4, y - 32, w + 8, 38);
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < w; i += 8) {
      const a = x + i,
        b = y - 30 + j * 6;
      p(i % 24 ? red : '#d33837', a, b, 7, 5);
      p('#ff8051', a + 1, b, 5, 1);
    }
  for (let i = 0; i < w; i += 16) {
    const a = x + i;
    p('#55283860', a, y + 4, 16, 11);
    p(i % 32 ? red : cream, a, y - 5, 16, 12);
    p(i % 32 ? '#ff8262' : '#fff9dd', a, y - 5, 16, 3);
    p(i % 32 ? brick : '#d29963', a + 1, y + 7, 14, 4);
    p(ink, a + 3, y + 11, 10, 1);
  }
  box(sun, center - 51, 4, 102, 34);
  box(pine, center - 49, 6, 98, 30);
  const letters = [
    [17, 27, 21, 17, 17, 17, 17],
    [14, 17, 17, 31, 17, 17, 17],
    [30, 17, 17, 30, 20, 18, 17],
    [17, 18, 20, 24, 20, 18, 17],
    [31, 16, 16, 30, 16, 16, 31],
    [31, 4, 4, 4, 4, 4, 4],
  ];
  letters.forEach((glyph, i) =>
    glyph.forEach((bits, j) => {
      for (let k = 0; k < 5; k++)
        if (bits & (16 >> k)) p(cream, center - 35 + i * 12 + k * 2, 14 + j * 2, 2, 2);
    }),
  );
  for (const a of [center - 44, center + 40]) {
    p(sun, a, 19, 5, 4);
    p(cream, a + 1, 17, 3, 8);
  }
  return finish();
}
function rack(cold: boolean, vertical: boolean) {
  const w = vertical ? 16 : 32,
    h = vertical ? 43 : 31;
  const { paint: p, box, finish } = surface(w + 4, h + 4);
  p('#5c352e66', 3, 5, w, h - 1);
  box(cold ? '#5494ad' : wood, 0, 0, w, h);
  for (let j = 3; j < h - 5; j += 10) {
    p(cold ? '#9fdfeb' : '#60332c', 2, j, w - 4, 8);
    p(cold ? '#c0f4ed' : '#985332', 3, j + 3, w - 6, 4);
    p(cold ? cream : '#e49144', 1, j + 8, w - 2, 2);
    p('#fff7bd', w - 9, j + 8, 4, 2);
  }
  p(cold ? '#e4ffff' : '#ffbd5c', 1, 1, w - 2, 2);
  p(cold ? '#458bb2' : '#ad5934', 1, h - 6, w - 2, 4);
  p(cold ? '#d4feff' : '#feb457', 2, h - 6, w - 4, 1);
  return finish();
}
export function supermarket(
  map: District,
  ground: Container,
  bodies: Container,
  bundle: Bundle,
  materials: Materials,
  initial: Projection,
) {
  const store = map.sites.find((s) => s.id === 'store')!.box,
    x = store.x * 16,
    y = store.y * 16,
    w = store.w * 16,
    h = store.h * 16;
  const lanes = map.sites.filter((s) => s.id.includes('.checkout.'));
  const { texture, animation } = bundle;
  const created = [
    hall(w, h, lanes),
    rack(true, false),
    rack(false, false),
    rack(true, true),
    rack(false, true),
  ];
  function sprite(t: Texture, a: number, b: number, z: number, parent = bodies) {
    const sp = parent.addChild(new Sprite(t));
    sp.position.set(a, b);
    sp.zIndex = z * 10000 + 200;
    return sp;
  }
  sprite(created[0]!, x - 6, y - 48, 0, ground);
  for (let k = 0; k < 14; k++) {
    for (const col of [x - 44, x + w + 26]) {
      if (k % 3 === 1) sprite(texture('environment.bush', k % 4), col, y + k * 18, y + k * 18 + 13);
      sprite(
        texture(k % 2 ? 'environment.flowers_pink' : 'environment.flowers_white', k % 4),
        col + 9,
        y + k * 18 + 8,
        y + k * 18 + 20,
      );
    }
  }
  for (let k = -2; k <= w / 32 + 2; k++) {
    const a = x + k * 32,
      b = y - 57 - Math.abs((k * 17) % 29);
    for (let v = 0; v < 2; v++)
      sprite(texture('environment.tree_oak', Math.abs(k % 3) * 2 + v), a - 24, b - 64, b);
  }
  for (const col of [x - 70, x + w + 66])
    for (let j = 0; j < 6; j++) {
      const b = y + 14 + j * 53;
      for (let v = 0; v < 2; v++)
        sprite(texture('environment.tree_oak', (j % 3) * 2 + v), col - 24 + (j % 2) * 8, b - 64, b);
    }
  for (let k = 0; k < 4; k++)
    for (const col of [x + 12, x + w - 70]) {
      sprite(texture('environment.bush', k), col + 16 * k, y + h + 9, y + h + 24);
      sprite(texture('environment.flowers_pink', k), col + 16 * k, y + h + 16, y + h + 29);
    }
  sprite(materials.event('export'), x + w + 5, y + h + 48, y + h + 86);
  sprite(texture('product.apple.icon'), x + w + 21, y + h + 54, y + h + 87).scale.set(0.65);
  const racks = map.sites
    .filter((s) => s.id.includes('.shelf.'))
    .map(({ box: b }, i) => {
      const a = b.x * 16,
        foot = (b.y + b.h) * 16,
        vertical = b.h === 2;
      const shelf = sprite(
        created[1 + Number(i > 1) + 2 * Number(vertical)]!,
        a,
        foot - (vertical ? 43 : 31),
        foot,
      );
      const goods = Array.from({ length: vertical ? 3 : 6 }, (_, j) =>
        sprite(
          texture('product.apple.icon'),
          a + 2 + (vertical ? 0 : (j % 3) * 9),
          foot - 30 + (vertical ? j : Math.floor(j / 3)) * 10,
          foot + 1,
        ),
      );
      for (const g of goods) g.scale.set(0.48);
      return { shelf, goods };
    });
  const tills = lanes.map(({ box: b }) => {
    const a = b.x * 16,
      foot = (b.y + 2) * 16;
    for (let i = 0; i < 3; i++) sprite(materials.get('plank', 32), a, foot - 30 + i * 9, foot);
    sprite(materials.get('register'), a + 3, foot - 37, foot + 1);
    const clerk = sprite(animation('character.customer_hat', 'work_up', 0), a + 16, foot - 27, foot + 2);
    return { a, foot, clerk };
  });
  const people = Array.from({ length: 16 }, () => sprite(texture('character.customer_jacket'), 0, 0, 0));
  const bag = sprite(texture('product.carrot.icon'), 0, 0, 0),
    coin = sprite(texture('ui.coin'), 0, 0, 0);
  bag.scale.set(0.5);
  coin.scale.set(0.5);
  const queue = new CustomerQueue(initial.retail?.sale);
  let start: number | undefined;
  let stats = { basket: '', paid: '', visible: 0, coin: false, amount: '', phase: 'idle' };
  function draw(p: Projection, t: number, motion: boolean) {
    const m = p.commerce,
      d = p.retail;
    if (!m || !d) return;
    racks.forEach(({ shelf, goods }, i) => {
      const r = m.shelves[i]!;
      shelf.tint = r.enabled ? 0xffffff : 0x898490;
      goods.forEach((g, j) => {
        g.visible = BigInt(j) < r.capacity - r.room;
        if (g.visible) g.texture = texture('product.' + r.goods[j % r.goods.length]!.sku + '.icon');
      });
    });
    start ??= t;
    const frame = motion ? Math.floor(t * 8) : 0;
    tills.forEach(({ clerk }, i) => {
      clerk.visible = m.team.some((w) => w.role === 'cashier' && w.lane === i && w.active);
      clerk.texture = animation('character.customer_hat', 'work_up', frame);
    });
    const { buyer, age, coin: pop } = queue.sample(d, t, motion);
    const active = tills.filter((l) => l.clerk.visible);
    const open = active.length ? active : tills;
    const shoppers = d.limit ? Math.min(d.limit - 1, p.rush?.phase === 'Active' ? 14 : d.shelf ? 6 : 3) : 0;
    people.forEach((sp, i) => {
      sp.visible = i < shoppers || (!!buyer && i === 15);
      if (!sp.visible) return;
      const lane = open[i % open.length]!,
        paid = i === 15;
      const pos = motion ? (t * 0.26 + i * 0.31) % 1 : 0.7;
      const waiting = i < open.length * 2;
      const offset = paid ? Math.round(Math.max(age - 0.45, 0) * 26) : 0;
      const arrive =
        initial.openingAnimation && motion && !paid && i < 6
          ? Math.max(0, Math.min(1, (t - start! - 1.9 - i * 0.32) / 2.7))
          : 1;
      let left = paid ? open[0]!.a + 10 : waiting ? lane.a + 8 : x + w - 48 - (i % 2) * 22;
      let bottom = paid
        ? open[0]!.foot + 15 + offset
        : waiting
          ? lane.foot - 38 - Math.floor(i / open.length) * 21
          : Math.round(y + 43 + pos * (h - 98));
      if (arrive < 1) {
        const entry = x + w / 2 - 8;
        const approach = y + h + 19 + 17 * i;
        const aisle = waiting ? lane.a + 34 : left;
        const path = [
          [entry, approach],
          [entry, y + h - 22],
          [aisle, y + h - 22],
          [aisle, bottom],
          [left, bottom],
        ];
        const index = Math.floor(arrive * 4);
        const from = path[index]!,
          to = path[index + 1]!,
          f = arrive * 4 - index;
        left = Math.round(from[0]! + (to[0]! - from[0]!) * f);
        bottom = Math.round(from[1]! + (to[1]! - from[1]!) * f);
      }
      sp.position.set(left, bottom - 23);
      sp.zIndex = bottom * 10000 + 700;
      sp.texture = animation(
        i % 2 ? 'character.customer_jacket' : 'character.customer_hat',
        paid ? 'carry_down' : arrive < 1 ? 'walk_up' : waiting ? 'idle_down' : 'walk_down',
        frame + i,
      );
      if (paid) {
        bag.position.set(left + 7, bottom - 12);
        bag.zIndex = sp.zIndex + 1;
      }
    });
    bag.visible = !!buyer;
    coin.visible = pop;
    if (buyer) {
      bag.texture = texture('product.' + buyer.sku + '.icon');
      coin.position.set(open[0]!.a + 4, open[0]!.foot - 46 - Math.round(age * 20));
      coin.zIndex = 99999999;
    }
    stats = {
      basket: buyer?.sku ?? '',
      paid: buyer?.eventId ?? '',
      amount: String(buyer?.total ?? ''),
      visible: people.filter((v) => v.visible).length,
      coin: pop,
      phase: buyer ? 'checkout' : shoppers ? 'browse' : 'idle',
    };
  }
  return {
    draw,
    get stats() {
      return stats;
    },
    destroy: () => created.forEach((t) => t.destroy(true)),
    bytes: created.reduce((n, t) => n + t.width * t.height * 4, 0),
  };
}
