import { expect, it } from 'vitest';
import { lucky, sizes } from '../../src/content/foundation';
import { firstBay, pressId } from '../../src/content/slices/familySlice';
import { weights } from '../../src/content/specimens';
import { exportSave, importSave } from '../../src/platform/saveTransfer';
import { fragments } from '../../src/sim/chests';
import { specimenQuote } from '../../src/sim/specimens/collection';
import { prepare, type Command } from '../../src/sim/commands';
import { harvest } from '../../src/sim/harvest';
import { count, moveItems, warehouseUsed } from '../../src/sim/inventory';
import { fieldId, newGame, storeId } from '../../src/sim/newGame';
import { gramRange, interval, mutationAt, multiplierFor } from '../../src/sim/specimens/quality';
import { advanceTo } from '../../src/sim/scheduler';
import type { GameState } from '../../src/sim/state';
import { truckView } from '../../src/sim/shops/truck';
import { commit } from '../fixtures/p04';
import { readyFarm } from '../fixtures/p06';

const reload = (s: GameState) => importSave(exportSave(s, s.header.simulatedThroughUtc));
const plant = { type: 'Plant', targetId: fieldId, payload: { cropId: 'carrot' } } as const;
const pick = { type: 'Harvest', targetId: fieldId, payload: { cycleId: 'cycle:1' } } as const;
function ripe(roll = 0) {
  const s = commit(newGame('p06', 'Clover', 0, [1, 2, 3, 4]), plant);
  advanceTo(s, 20000, 'online');
  s.fields[0]!.rng.words = [roll, 0, 0, 0];
  return s;
}

it('CF-P06.01 LUCK-01 exhausts half-open bps, including both sides of every boundary', () => {
  const rows = [6990, 1500, 800, 400, 200, 100, 10];
  expect(lucky.map((r) => r[0])).toEqual(['normal', 'extra', 'double', 'seed', 'golden', 'giant', 'secret']);
  let start = 0;
  for (const [i, n] of rows.entries()) {
    for (let k = start; k < start + n; k++) expect(interval(lucky, k)).toBe(lucky[i]);
    start += n;
  }
  expect(start).toBe(10000);
  for (const n of [-1, 10000, 1.1, NaN]) expect(() => interval(lucky, n)).toThrow();
  for (const sku of Object.keys(weights)) {
    const ranges = sizes.map((size) => gramRange(sku, size));
    for (let i = 1; i < 6; i++) expect(ranges[i]![0]).toBe(ranges[i - 1]![1] + 1);
  }
  expect([99, 100, 199, 200, 399].map((n) => mutationAt('aurora', n))).toEqual([
    'golden',
    'frozen',
    'frozen',
    'none',
    'none',
  ]);
});

it('CF-P06.02 FARM-01/03 one cycle entry for manual and harvester callers across reload', () => {
  const s = reload(readyFarm());
  const a = commit(s, pick);
  const b = structuredClone(s);
  const f = b.fields[0]!;
  harvest(b, f, 'cycle:1');
  expect(() => harvest(b, f, 'cycle:1')).toThrow();
  expect(b.collection).toEqual(a.collection);
  expect(b.inventory).toEqual(a.inventory);
  expect(b.stats).toEqual(a.stats);
  expect(a.collection!.latest[0]).toMatchObject({ tutorial: true, outcome: 'golden', qty: 4n });
  expect(a.grants.golden).toBe(false);
  expect(count(a.inventory, 'collection.protected')).toBe(1n);
  expect(count(a.inventory, 'warehouse.free')).toBe(403n);
  const restored = reload(a);
  expect(() => commit(restored, pick)).toThrow();
  expect(restored).toEqual(a);
  expect(restored.fields[0]!.rng.draws).toBe(s.fields[0]!.rng.draws + 5n);
});

it('CF-P06.03–04 MAP-06 Giant preserves the ripe profile, one unit replaces the entire yield of one', () => {
  const s = ripe(9890);
  const crop = s.fields[0]!.crop;
  if (crop.kind !== 'ripe') throw Error();
  crop.lootTableSnapshotId = 'rain';
  crop.yieldSnapshot = 1n;
  // Fixed raw stream, not a change to production odds.
  s.fields[0]!.rng.words = [9890, 0, 452, 0];
  const a = commit(s, pick, 720001);
  expect(a.collection!.latest[0]).toMatchObject({
    size: 'giant',
    mutation: 'crystal',
    grams: 1344,
    qty: 1n,
    source: { profile: 'rain' },
  });
  expect(count(a.inventory)).toBe(1n);
  const only = a.inventory.stacks[0]!;
  expect(only.place).toBe('collection.protected');
  for (const place of ['store.shelf', 'warehouse.reserved', 'order.escrow', 'warehouse.free'] as const) {
    expect(() => moveItems(a.inventory, only, { place, owner: 'consumer' }, 1n, 'automatic')).toThrow(
      'PROTECTED',
    );
  }
  expect(() =>
    commit(a, { type: 'StockShelf', targetId: storeId, payload: { sku: 'carrot', qty: '1' } }),
  ).toThrow('NOT_ENOUGH_ITEMS');
  const later = structuredClone(a);
  advanceTo(later, 172800000, 'offline');
  expect(later.inventory).toEqual(a.inventory);
  expect(later.wallet).toEqual(a.wallet);
  expect(count(a.inventory, 'warehouse.free')).toBe(0n);
  expect(reload(a)).toEqual(a);
});

it('CF-P06.05 Extra and Double stay on their own lot. Seed copies survive retry and Secret remains gated', () => {
  const one = ripe(6990);
  const base = one.fields[0]!.crop;
  if (base.kind !== 'ripe') throw Error();
  base.yieldSnapshot = 1n;
  expect(count(commit(one, pick).inventory)).toBe(2n);
  const source = ripe(6990);
  source.fields[0]!.rng.words[2] = 834;
  const extra = commit(source, pick);
  expect(extra.inventory.stacks.find((i) => i.sample)?.sample).toMatchObject({ size: 'large', grams: 182 });
  expect(extra.inventory.stacks.find((i) => !i.sample)?.qty).toBe(4n);
  expect(count(extra.inventory)).toBe(5n);
  const s = commit(ripe(8490), pick);
  const item = s.inventory.stacks.find((i) => i.sample)!;
  expect(multiplierFor(item.sample, 'export')).toBe(1);
  expect(multiplierFor(item.sample)).toBe(2 * multiplierFor({ ...item.sample!, double: false }));
  const bulk = s.inventory.stacks.find((i) => !i.sample)!;
  for (let n = 0; n < 100; n++) {
    moveItems(s.inventory, bulk, { place: 'store.shelf', owner: storeId }, 1n, 'StockShelf');
    moveItems(
      s.inventory,
      s.inventory.stacks.find((i) => i.place === 'store.shelf')!,
      { place: 'warehouse.free', owner: '' },
      1n,
      'Return',
    );
  }
  for (let n = 0; n < 100; n++) {
    const sample = s.inventory.stacks.find((i) => i.sample)!;
    moveItems(s.inventory, sample, { place: 'store.shelf', owner: storeId }, 1n, 'StockShelf');
    if (n < 99)
      moveItems(
        s.inventory,
        s.inventory.stacks.find((i) => i.sample)!,
        { place: 'warehouse.free', owner: '' },
        1n,
        'Return',
      );
  }
  const paid = reload(s);
  advanceTo(paid, 30000, 'online');
  expect(reload(paid).wallet.coins).toBe(s.wallet.coins + 80n);
  expect(paid.inventory.stacks.every((i) => !i.sample)).toBe(true);
  expect(paid.collection).toEqual(s.collection);
  expect(reload(s).inventory.stacks.filter((i) => i.sample)).toHaveLength(1);
  for (const [roll, id] of [
    [9290, 'carrot'],
    [9990, 'galaxy_fruit'],
  ] as const) {
    const b = reload(commit(ripe(roll), pick));
    expect(fragments(b, id)).toBe(id === 'carrot' ? 1n : 0n);
    expect(b.collection!.latest[0]).toMatchObject({ seed: id, id: 'cycle:1' });
    expect(() => commit(b, pick)).toThrow();
    if (roll === 9990) expect(() => commit(b, { ...plant, payload: { cropId: id } })).toThrow('INVALID_CROP');
    expect(b.wallet.lifetimeSpending).toBe(0n);
  }
});

it('CF-P06.06–08 F22 OFF-10 explicit pin, aggregate partial sale, display and history conserve exact totals', () => {
  let s = commit(readyFarm(), pick);
  const targetId = 'cycle:1';
  s = commit(s, { type: 'LockSpecimen', targetId, payload: { action: 'pin', confirmed: true } });
  for (let k = 2; k <= 72; k++) {
    s = commit(s, plant);
    s.fields[0]!.rng.words = [9700, 0, 0, 0];
    s = commit(s, { ...pick, payload: { cycleId: 'cycle:' + k } }, s.header.simulatedThroughUtc + 20000);
  }
  s = reload(s);
  const pile = s.inventory.stacks.find((i) => i.sample?.pile)!;
  expect(pile.qty).toBe(70n);
  expect(s.inventory.stacks.filter((i) => i.sample)).toHaveLength(3);
  const before = count(s.inventory);
  const history = structuredClone(s.collection!.entries);
  const { quote, price } = specimenQuote(s, pile);
  const sale = {
    type: 'SellSpecimen',
    targetId: pile.sample!.id,
    payload: { quote, qty: '40', confirmed: true, release: true },
  } as const;
  expect(() => commit(s, { ...sale, payload: { ...sale.payload, release: false } })).toThrow();
  const sold = reload(commit(s, sale));
  expect(sold.wallet.coins).toBe(s.wallet.coins + 40n * price);
  expect(count(sold.inventory)).toBe(before - 40n);
  expect(() => commit(sold, sale)).toThrow();
  const display = {
    type: 'ShowcaseSpecimen',
    targetId,
    payload: { action: 'display', confirmed: true },
  } as const;
  const a = reload(commit(sold, display));
  expect(count(a.inventory, 'collection.showcase')).toBe(1n);
  expect(() => commit(a, { ...sale, targetId })).toThrow('PROTECTED');
  const b = commit(a, { ...display, payload: { action: 'remove', confirmed: true } });
  expect(count(b.inventory, 'warehouse.locked')).toBe(1n);
  expect(b.collection!.entries).toEqual(history);
  expect(count(b.inventory)).toBe(before - 40n);
  const next = b.inventory.stacks.find(
    (i) => i.place === 'collection.protected' && i.sample && !i.sample.pile,
  )!;
  const swapped = reload(commit(b, { ...display, targetId: next.sample!.id }));
  expect(count(swapped.inventory, 'collection.showcase')).toBe(1n);
  expect(swapped.inventory.stacks.filter((i) => i.sample?.id === targetId)).toHaveLength(1);
  expect(count(swapped.inventory)).toBe(before - 40n);
  expect(swapped.collection!.entries).toEqual(history);
  const free = count(b.inventory, 'warehouse.free');
  expect(() =>
    commit(b, { type: 'StockShelf', targetId: storeId, payload: { sku: 'carrot', qty: String(free + 1n) } }),
  ).toThrow('NOT_ENOUGH_ITEMS');
  const original = b.inventory.stacks.find((i) => i.sample?.id === targetId)!;
  expect(() =>
    moveItems(b.inventory, original, { place: 'warehouse.free', owner: '' }, 1n, 'bypass'),
  ).toThrow('PROTECTED');
  const full = structuredClone(sold);
  full.inventory.capacity = warehouseUsed(full.inventory);
  expect(() =>
    commit(full, { type: 'LockSpecimen', targetId, payload: { action: 'unlock', confirmed: true } }),
  ).toThrow('CAPACITY_FULL');
});

it('CF-P06.09 CMD-02 persisted Truck counters, offers, price, cash and UTC boundaries', () => {
  const s = readyFarm();
  const t = truckView(s);
  expect(t.offers.map((o) => o.price).slice(0, 2)).toEqual([9, 450]);
  expect(t.offers).toHaveLength(3);
  expect(truckView(reload(s))).toEqual(t);
  let a = s;
  for (const o of t.offers) {
    const buy = {
      type: 'BuyTruckOffer',
      targetId: o.id,
      payload: { visit: t.id, price: String(o.price) },
    } as const;
    expect(() => commit(s, buy, 90000)).toThrow('EXPIRED_OFFER');
    expect(() => commit(s, buy, 300000)).toThrow('EXPIRED_OFFER');
    a = reload(commit(a, buy, 89999));
    expect(() => commit(a, buy)).toThrow('NOT_ENOUGH_ITEMS');
    expect(a.family!.supplies[o.id]).toBe(BigInt(o.units));
    expect(
      prepare(a, { ...buy, commandId: 'stale', expectedRevision: String(s.header.revision) }, 89999, true),
    ).toMatchObject({ ok: false, code: 'STALE_STATE' });
  }
  expect(a.world).toEqual(s.world);
  expect(truckView(a).offers.every((o) => o.bought === 1)).toBe(true);
  const b = structuredClone(a);
  advanceTo(a, 300000, 'online');
  advanceTo(b, 300000, 'offline');
  expect(truckView(reload(a))).toEqual(truckView(reload(b)));
  expect(truckView(b).offers.every((o) => o.bought === 0)).toBe(true);
  expect(a.wallet).toEqual(b.wallet);
});

it('CF-P06.10 CHEST-03 both orders share one receipt, juice reservation and permanent copy', () => {
  const counter = { type: 'ClaimApple', targetId: 'apple', payload: {} } as const;
  const truck = { type: 'TruckGift', targetId: 'apple', payload: { visit: 'truck:0' } } as const;
  for (const [first, second] of [
    [counter, truck],
    [truck, counter],
  ] as const) {
    const s = readyFarm();
    const c: Command = { ...first, commandId: 'claim', expectedRevision: String(s.header.revision) };
    const a = prepare(s, c, 60000, true);
    if (!a.ok) throw Error(a.code);
    const b = reload(a.state);
    expect(prepare(b, c, 60001, true)).toMatchObject({ replayed: true });
    expect(() => commit(b, second)).toThrow('ALREADY_CLAIMED');
    expect(b.family!.appleGrant!.id).toBe('grant.tut.apple_gift');
    expect(count(b.inventory, 'warehouse.reserved', 'apple')).toBe(3n);
    expect(() =>
      commit(b, { type: 'StockShelf', targetId: storeId, payload: { sku: 'apple', qty: '3' } }),
    ).toThrow();
    const juicer = structuredClone(b);
    juicer.press = { id: pressId, supplied: 0n, batches: 0n };
    juicer.world.maps.farm_home!.serviceBayAssignments[firstBay] = pressId;
    const start = { type: 'StartJuicer', targetId: pressId, payload: { recipe: 'apple_juice' } } as const;
    const running = reload(commit(juicer, start));
    expect(count(running.inventory, undefined, 'apple')).toBe(0n);
    expect(running.press!.batch?.apples).toBe(3n);
    expect(() => commit(running, start)).toThrow();
    const free = reload(
      commit(b, { type: 'ReleaseApples', targetId: 'apple', payload: { confirmed: true } }),
    );
    expect(count(free.inventory, 'warehouse.free', 'apple')).toBe(3n);
    expect(free.stats).toEqual(s.stats);
    expect(free.family!.chest.rng).toEqual(s.family!.chest.rng);
  }
  expect(commit(readyFarm(), counter, 91000).family!.appleGift).toBe(true);
});
