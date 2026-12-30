import { blueprints, spec } from '../../content/stores';
import { overlap } from '../../content/world';
import { count, moveItems, warehouseUsed } from '../inventory';
import { fragments } from '../chests';
import { min } from '../production';
import type { GameState, Receipt } from '../state';

export interface Shelf {
  id: string;
  x: number;
  y: number;
  vertical: boolean;
  sku: string;
  priority: number;
  floor: bigint;
  enabled: boolean;
}
export interface Market {
  shelves: Shelf[];
  cashier: bigint;
  restocker: bigint;
  transferQ: bigint;
  demandQ: bigint;
  since: number;
  demand: bigint;
  sold: bigint;
  substitutions: bigint;
  score: number;
  openingRush?: Receipt | undefined;
  tutorialUsed: boolean;
}
export const category = (sku: string) =>
  ['milk', 'cheese'].includes(sku)
    ? 'Chilled'
    : ['egg', 'honey'].includes(sku)
      ? 'Animal'
      : ['apple_juice', 'bread'].includes(sku)
        ? 'Pantry'
        : 'Produce';
export function blueprint(tier: number, prior: Shelf[] = []): Shelf[] {
  return blueprints[tier - 1]!.shelfFixtures.map(({ localRect: r }, i) => ({
    id: 'shelf:' + i,
    sku: '',
    priority: 50,
    floor: 0n,
    enabled: true,
    ...prior[i],
    x: r[0]!,
    y: r[1]!,
    vertical: false,
  }));
}
export function limit(tier: number, i: number) {
  const t = spec(tier),
    total = BigInt(t.shelfCapacity),
    n = BigInt(t.shelfFixtures);
  return total / n + BigInt(BigInt(i) < total % n);
}
export function checkLayout(tier: number, rows: Shelf[]) {
  const t = blueprints[tier - 1]!;
  const width = t.outerSize[0]!,
    height = t.outerSize[1]!;
  const lanes = t.checkoutFixtures
    .flatMap((f) => [f.localRect, 'queueRect' in f ? f.queueRect : f.externalQueueRect])
    .map((a) => ({ x: a[0]!, y: a[1]!, w: a[2]!, h: a[3]! }));
  const rects = rows.map((r) => ({ x: r.x, y: r.y, w: r.vertical ? 1 : 2, h: r.vertical ? 2 : 1 }));
  const reject = () => {
    throw Error('PATH_BLOCKED');
  };
  if (rows.length !== t.shelfCount) reject();
  for (const [i, r] of rects.entries()) {
    if (
      rows[i]!.id !== 'shelf:' + i ||
      !Number.isInteger(r.x) ||
      !Number.isInteger(r.y) ||
      r.x < 2 ||
      r.y < 2 ||
      r.x + r.w > width - 2 ||
      r.y + r.h > height - 4 ||
      lanes.some((l) => overlap(l, r)) ||
      rects.some((b, j) => i !== j && overlap({ ...b, x: b.x - 2, y: b.y - 2, w: b.w + 4, h: b.h + 4 }, r))
    )
      reject();
  }
  // Flood a two-tile square through the public floor. Queue strips are traversable.
  const blocks = [...rects, ...lanes.filter((_, i) => i % 2 === 0)];
  const seen = new Set([Math.floor(width / 2) - 1 + width * (height - 2)]);
  for (const v of seen)
    for (const d of [-1, 1, width, -width]) {
      const n = v + d,
        x = n % width,
        y = Math.floor(n / width);
      if (
        x >= 2 &&
        x <= width - 4 &&
        y >= 2 &&
        y <= height - 2 &&
        !seen.has(n) &&
        !blocks.some((b) => overlap(b, { x, y, w: 2, h: 2 }))
      )
        seen.add(n);
    }
  for (const b of blocks) {
    if (
      ![...seen].some((n) =>
        overlap(
          { x: n % width, y: Math.floor(n / width), w: 2, h: 2 },
          { x: b.x - 1, y: b.y - 1, w: b.w + 2, h: b.h + 2 },
        ),
      )
    )
      reject();
  }
}
export function contents(s: GameState, id: string) {
  return s.inventory.stacks.filter((i) => i.place === 'store.shelf' && i.fixture === id);
}
export function shelfRoom(s: GameState, r: Shelf) {
  return limit(s.store.tier, Number(r.id.slice(6))) - contents(s, r.id).reduce((n, i) => n + i.qty, 0n);
}
export function compatible(r: Shelf, sku: string) {
  return (
    (!r.sku || r.sku === sku) && (category(sku) !== 'Chilled' || r.id === 'shelf:0' || r.id === 'shelf:1')
  );
}
export function displays(s: GameState, sku: string, fixture?: string) {
  return s.store
    .market!.shelves.filter((r) => r.enabled && compatible(r, sku) && (!fixture || fixture === r.id))
    .sort(
      (a, b) =>
        Number(!!b.sku) - Number(!!a.sku) ||
        a.priority - b.priority ||
        (category(sku) === 'Chilled'
          ? 0
          : Number(['shelf:0', 'shelf:1'].includes(a.id)) - Number(['shelf:0', 'shelf:1'].includes(b.id))),
    );
}
export function fill(s: GameState, sku: string, qty: bigint, fixture?: string) {
  let left = qty;
  for (const r of displays(s, sku, fixture)) {
    let room = min(left, shelfRoom(s, r));
    for (const item of [...s.inventory.stacks]) {
      if (!room) break;
      if (item.place !== 'warehouse.free' || item.owner || item.sku !== sku || item.sample?.pinned) continue;
      const n = min(room, item.qty);
      moveItems(
        s.inventory,
        item,
        { place: 'store.shelf', owner: s.store.id, fixture: r.id },
        n,
        'StockShelf',
      );
      left -= n;
      room -= n;
    }
  }
  return qty - left;
}
export type LayoutIntent =
  | { type: 'ApplyStoreLayout'; payload: { positions: { x: number; y: number; vertical: boolean }[] } }
  | {
      type: 'AssignShelfProduct';
      payload: { fixture: string; sku: string; priority: number; floor: string; enabled: boolean };
    };
export function layoutCommand(s: GameState, c: LayoutIntent & { targetId: string }) {
  const m = s.store.market;
  if (!m || c.targetId !== s.store.id) throw Error('INVALID_TARGET');
  if (c.type === 'ApplyStoreLayout') {
    const p = c.payload.positions;
    if (!Array.isArray(p) || p.length !== m.shelves.length) throw Error('INVALID_LAYOUT');
    const draft = m.shelves.map((r, i) => {
      const { x, y, vertical } = p[i]!;
      if (typeof vertical !== 'boolean') throw Error('INVALID_LAYOUT');
      return { ...r, x, y, vertical };
    });
    checkLayout(s.store.tier, draft);
    m.shelves = draft;
  } else {
    const { fixture, sku, priority, floor, enabled } = c.payload;
    const r = m.shelves.find((x) => x.id === fixture);
    if (
      !r ||
      typeof sku !== 'string' ||
      typeof enabled !== 'boolean' ||
      !Number.isInteger(priority) ||
      priority < 0 ||
      priority > 100 ||
      !/^\d{1,30}$/.test(floor)
    )
      throw Error('INVALID_TARGET');
    if (
      sku &&
      fragments(s, sku) === undefined &&
      !s.family?.sold[sku] &&
      !count(s.inventory, undefined, sku) &&
      !s.operations?.units.some(
        (u) =>
          (
            ({
              chicken: 'egg',
              cow: 'milk',
              juicer: 'apple_juice',
              bee: 'honey',
              cheese_maker: 'cheese',
              bakery: 'bread',
            }) as Record<string, string>
          )[u.kind] === sku,
      )
    )
      throw Error('NOT_UNLOCKED');
    Object.assign(r, { sku, priority, floor: BigInt(floor), enabled });
    if (!compatible(r, sku)) throw Error('COLD_DISPLAY_REQUIRED');
    const returning = contents(s, r.id).filter((i) => !compatible(r, i.sku));
    if (warehouseUsed(s.inventory) + returning.reduce((n, i) => n + i.qty, 0n) > s.inventory.capacity)
      throw Error('CAPACITY_FULL');
    for (const i of returning)
      moveItems(s.inventory, i, { place: 'warehouse.free', owner: '' }, i.qty, 'ReturnStock');
  }
  s.world.maps.market!.layoutRevision = s.world.maps.farm_home!.layoutRevision = ++s.world.layoutRevision;
  return 1n;
}
