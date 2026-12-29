import { expect, it } from 'vitest';
import { F00_NEW, harvest, plant, stock } from '../fixtures/foundation';
import { prepare, type Command } from '../../src/sim/commands';
import { advanceTo } from '../../src/sim/scheduler';
import { farm } from '../../src/sim/queries';
import { count, receive } from '../../src/sim/inventory';
import { importSave, exportSave } from '../../src/platform/saveTransfer';
import type { GameState } from '../../src/sim/state';

const reload = (s: GameState) => importSave(exportSave(s, s.header.simulatedThroughUtc));
function apply(s: GameState, c: Command, ms = s.header.simulatedThroughUtc) {
  const r = prepare(s, { ...c, expectedRevision: String(s.header.revision) }, ms, true);
  if (!r.ok) throw Error(r.code);
  return r.state;
}
const cancel: Command = {
  ...plant,
  type: 'CancelCrop',
  commandId: 'cancel',
  expectedRevision: '1',
  payload: { cycleId: 'cycle:1', confirmed: true },
};
it('CF-P03.02 cancellation requires consent, loses work only, leaves the stream and rights', () => {
  const s = apply(F00_NEW(), plant);
  advanceTo(s, 5500, 'online');
  const before = reload(s);
  expect(prepare(s, { ...cancel, payload: { cycleId: 'cycle:1', confirmed: false } }, 5600, true).ok).toBe(
    false,
  );
  expect(s).toEqual(before);
  const after = reload(apply(s, cancel));
  expect(after.fields[0]!.crop.kind).toBe('empty');
  expect(after.fields[0]!.rng).toEqual(s.fields[0]!.rng);
  for (const key of ['inventory', 'wallet', 'stats', 'seedBook'] as const) expect(after[key]).toEqual(s[key]);
  const next = apply(after, { ...plant, commandId: 'new' });
  expect(farm(next).cycleId).toBe('cycle:2');
  expect(prepare(next, { ...cancel, commandId: 'late', expectedRevision: '3' }, 5600, true)).toMatchObject({
    code: 'STALE_STATE',
  });
});
it('F56 CHEST-01 CF-P03.03 immutable seed level, no charge or second sow on replay', () => {
  const start = F00_NEW();
  start.seedBook.carrotDuplicates = 2n;
  expect(prepare(start, { ...plant, type: 'Plant', payload: { cropId: 'apple' } }, 0, true)).toMatchObject({
    code: 'INVALID_CROP',
  });
  const s = apply(start, plant);
  s.seedBook.carrotDuplicates = 24n;
  const again = reload(s);
  expect(again.fields[0]!.crop).toMatchObject({
    snapshot: { seedLevel: 2, fieldLevel: 1n },
    requiredQ: 144000000n,
  });
  expect(prepare(again, plant, 500, true)).toMatchObject({ replayed: true, state: again });
  expect(prepare(again, { ...plant, commandId: 'spam', expectedRevision: '1' }, 0, true)).toMatchObject({
    code: 'INVALID_CROP',
  });
  const ripe = apply(again, harvest, 14400);
  const next = reload(apply(ripe, { ...plant, commandId: 'free' }));
  expect(next.fields[0]!.crop).toMatchObject({ requiredQ: 120000000n });
  expect(next.stats.masteryXp).toBe(ripe.stats.masteryXp);
  expect(next.wallet).toEqual(start.wallet);
});
it('CF-P03.04 SIM-01 exact growth boundary across frame partitions', () => {
  for (const fps of [30, 60, 120]) {
    const s = apply(F00_NEW(), plant);
    const stages = new Set<number>();
    for (let i = 0; i < 15 * fps; i++) {
      advanceTo(s, Math.floor((i * 1000) / fps), 'online');
      stages.add(farm(s).stageIndex);
    }
    expect([...stages]).toEqual([0, 1, 2, 3]);
    advanceTo(s, 14999, 'online');
    expect(farm(s)).toMatchObject({ kind: 'growing', seconds: 1n });
    expect(prepare(s, harvest, 14999, true)).toMatchObject({ code: 'NOT_READY' });
    expect(advanceTo(s, 15000, 'online')).toHaveLength(1);
    expect(farm(s)).toMatchObject({ kind: 'ripe', stageIndex: 4 });
    expect(advanceTo(s, 15000, 'online')).toEqual([]);
  }
});
function add(s: GameState, qty: bigint) {
  receive(s.inventory, { place: 'warehouse.free', sku: 'carrot', owner: '', sample: null, qty });
  s.stats.harvested += qty;
}
it('CF-P03.05 FARM-01 one harvest and one stream even on full storage and concurrent harvest', () => {
  const s = apply(F00_NEW(), plant);
  add(s, 400n);
  const full = reload(apply(s, harvest, 15000));
  const qty = full.stats.harvested - 400n;
  expect(count(full.inventory, 'field.pendingOutput') + farm(full).protected).toBe(qty);
  expect(farm(full).kind).toBe('output_blocked');
  expect(
    prepare(full, { ...harvest, commandId: 'machine', expectedRevision: '2' }, 15000, true),
  ).toMatchObject({ code: 'NOT_READY' });
  expect(prepare(full, { ...plant, commandId: 'blocked', expectedRevision: '2' }, 15000, true).ok).toBe(
    false,
  );
  expect(prepare(full, { ...cancel, expectedRevision: '2' }, 15000, true).ok).toBe(false);
  const move: Command = {
    ...harvest,
    type: 'CollectPending',
    commandId: 'move',
    expectedRevision: '2',
    payload: { cycleId: 'cycle:1' },
  };
  expect(prepare(full, move, 15000, true)).toMatchObject({ code: 'CAPACITY_FULL' });
  const spare = apply(full, { ...stock, type: 'StockShelf', payload: { sku: 'carrot', qty: '10' } });
  const done = reload(apply(spare, move));
  expect(farm(done).kind).toBe('empty');
  expect(done.stats).toEqual(full.stats);
  expect(done.fields[0]!.rng).toEqual(full.fields[0]!.rng);
  expect(count(done.inventory)).toBe(done.stats.harvested);
  expect(apply(done, move)).toEqual(done);
});
it('CF-P03.06 INV-01 available plus one, invalid quantities, full shelf, reservations and locked stock', () => {
  const s = F00_NEW();
  add(s, 14n);
  for (const place of ['warehouse.locked', 'warehouse.reserved', 'order.escrow'] as const) {
    receive(s.inventory, {
      place,
      sku: 'carrot',
      owner: place === 'warehouse.locked' ? 'player' : 'order:1',
      sample: null,
      qty: 1n,
    });
    s.stats.harvested++;
  }
  s.orders = [{ id: 'order:1', sku: 'carrot', quota: 1n }];
  const transfer = (qty: string): Command => ({
    ...stock,
    type: 'StockShelf',
    expectedRevision: '0',
    payload: { sku: 'carrot', qty },
  });
  for (const qty of ['15', '11', '0', '1e1', '01', '-1'])
    expect(prepare(s, transfer(qty), 0, true).ok).toBe(false);
  expect(farm(s)).toMatchObject({ used: 16n, available: 14n, shelf: 0n });
  const after = reload(apply(s, transfer('10')));
  expect(farm(after)).toMatchObject({
    used: 6n,
    available: 4n,
    shelf: 10n,
    reserved: 1n,
    locked: 1n,
    escrow: 1n,
  });
  expect(after.wallet).toEqual(s.wallet);
});

it('CF-P03.07 LOG-04 and SHOP-02 discarded demand, exact checkout receipts and preserved fraction', () => {
  const s = F00_NEW();
  add(s, 4n);
  advanceTo(s, 300000, 'online');
  expect(s.wallet.coins).toBe(0n);
  const a = apply(s, { ...stock, type: 'StockShelf', payload: { sku: 'carrot', qty: '4' } });
  advanceTo(a, 304999, 'online');
  expect(a.stats.sold).toBe(0n);
  const b = reload(a);
  advanceTo(b, 305000, 'online');
  expect(farm(b)).toMatchObject({ shelf: 3n, sold: 1n, coins: '40' });
  const c = reload(b);
  advanceTo(c, 320000, 'online');
  expect(c.store.sales?.map((x) => x.occurredAtUtc)).toEqual([305000, 310000, 315000, 320000]);
  expect(c.wallet.coins).toBe(160n);
  advanceTo(a, 320000, 'online');
  expect(reload(a)).toEqual(c);
  const bad = structuredClone(c);
  bad.store.sales![0]!.total = 80n;
  expect(() => reload(bad)).toThrow();
  const d = apply(s, stock);
  advanceTo(d, 305000, 'online');
  expect(farm(reload(d))).toMatchObject({ shelf: 2n, sold: 1n, coins: '40' });
});

import { CustomerQueue } from '../../src/view/customers/queue';
it('SHOP-03 CF-P03.08 CF-P03.11 identical complete states with skipped visuals, actor limits and FX', () => {
  const s = F00_NEW();
  const picked = apply(apply(s, plant), harvest, 15000);
  const stocked = apply(picked, { ...stock, type: 'StockShelf', payload: { sku: 'carrot', qty: '4' } });
  const expected = structuredClone(stocked);
  advanceTo(expected, 36000, 'online');
  expect(expected.wallet.coins).toBe(160n);
  for (const fps of [30, 60, 120])
    for (const limit of [0, 8, 16] as const)
      for (const effects of [false, true]) {
        const a = structuredClone(stocked),
          q = new CustomerQueue();
        const seen = new Set<string>();
        for (let i = 0; i <= 21 * fps; i++) {
          const elapsed = Math.floor((i * 1000) / fps);
          advanceTo(a, 15000 + elapsed, 'online');
          const sale = a.store.sales?.at(-1);
          const projected = q.sample(
            {
              shelf: Number(count(a.inventory, 'store.shelf')),
              serviceMs: Number(50000000n - a.store.serviceQ) / 10000,
              sale,
              limit,
              effects,
            },
            elapsed / 1000,
            true,
          );
          if (projected.buyer) {
            if (projected.buyer !== sale) throw Error('Basket unmatched');
            seen.add(projected.buyer.eventId);
          }
          if (!effects && projected.coin) throw Error('Unexpected effect');
        }
        expect(seen.size).toBe(limit ? 4 : 0);
        expect(reload(a)).toEqual(expected);
      }
});
it('CF-P03.09–10 no objective by waiting, no rescue by hiding stock, real payment unlocks plot goal', () => {
  const s = apply(apply(F00_NEW(), plant), harvest, 15000);
  advanceTo(s, 315000, 'online');
  expect(farm(s).tutorial.completed['tut.first_sale']).toBe(false);
  const full = apply(s, stock);
  const again = apply(full, { ...plant, commandId: 'plant-again' });
  const after = reload(apply(again, { ...cancel, payload: { cycleId: 'cycle:2', confirmed: true } }));
  expect(after.wallet.coins).toBe(0n);
  expect(after.seedBook).toEqual(s.seedBook);
  expect(farm(after).canPlant).toBe(true);
  expect(farm(after).tutorial.completed['tut.first_sale']).toBe(false);
  advanceTo(after, 320000, 'online');
  const p = farm(reload(after));
  expect(p.tutorial.goal).toBe('Plot 2 · 150 coins');
  expect(p.tutorial.completed['tut.first_sale']).toBe(true);
  expect(p.canBuy).toBe(false);
});

import { district } from '../../src/content/world';
import { balance } from '../../src/content/catalog';
import { serviceRate, settle } from '../../src/sim/retail';

it('MAP-03 Stage 2 base-service slice, 4 units at the actual T4 catalog rate across both districts', () => {
  const tier = balance.storeTiers.find((t) => t.stage === 'growing' && t.tier === 4)!;
  const run = (switching: boolean) => {
    // Isolated retail domain. No migration, staff commands or fake expanded profile is imported.
    const s = F00_NEW();
    s.store.tier = tier.tier;
    s.store.footprint = [...tier.footprint];
    s.inventory.shelfCapacity = BigInt(tier.shelfCapacity);
    s.stats.harvested = 4n;
    receive(s.inventory, { place: 'store.shelf', owner: s.store.id, qty: 4n, sku: 'carrot', sample: null });
    let previous = 0;
    const stamps = switching ? [999, 1001, 1999, 2001, 2999, 3001, 3999, 4001] : [4001];
    for (const [i, end] of stamps.entries()) {
      const view = district('growing', i % 2 ? 'farm_home' : 'market', 'willow', tier.tier);
      expect(view.sites.some((t) => t.id === 'store')).toBe(view.id === 'market');
      settle(s, previous, end, serviceRate(tier.tier, 10000), []);
      previous = end;
    }
    return { store: s.store, inventory: s.inventory, stats: s.stats, wallet: s.wallet };
  };
  const a = run(true);
  expect(a).toEqual(run(false));
  expect(a.store.sales?.map((e) => e.occurredAtUtc)).toEqual([1000, 2000, 3000, 4000]);
  expect(a.wallet.coins).toBe(160n);
  expect(a.store.serviceQ).toBe(10000n);
});
