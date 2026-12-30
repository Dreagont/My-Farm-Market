import { describe, it, expect } from 'vitest';
import { ready, opened, openCommand } from '../fixtures/p17';
import { commit } from '../fixtures/p04';
import { gardens, tool } from '../fixtures/p07';
import { exportSave, importSave } from '../../src/platform/saveTransfer';
import { advanceTo } from '../../src/sim/scheduler';
import { count, receive } from '../../src/sim/inventory';
import { storeId } from '../../src/sim/newGame';
import { previewExpansion } from '../../src/sim/business/previewExpansion';
import { conserve } from '../../src/sim/business/grandOpeningTransform';
import { prepare } from '../../src/sim/commands';
import { blueprint, checkLayout, limit } from '../../src/sim/retail/layout';
import { rates, scale } from '../../src/sim/employees';
import { spec } from '../../src/content/stores';
import type { GameState } from '../../src/sim/state';

function reload(s: GameState) {
  return importSave(exportSave(s, s.header.simulatedThroughUtc));
}
const stock = (s: GameState, qty = '4') =>
  commit(s, { type: 'StockShelf', targetId: storeId, payload: { sku: 'carrot', qty } });
const toggle = (s: GameState, id: number, active: boolean) =>
  commit(s, {
    type: 'AssignWorker',
    targetId: 'crew:' + id,
    payload: { active, lane: s.employees[id - 1]!.lane },
  });
describe('Grand Opening', () => {
  it('01 90 minutes, duplicates and Apple pack alone never qualify; every gate matters', () => {
    const early = gardens();
    early.seedBook.carrotDuplicates = 1000n;
    advanceTo(early, 6000000, 'online');
    expect(previewExpansion(early).reasons).toHaveLength(2);
    const s = ready();
    expect(previewExpansion(s).reasons).toEqual([]);
    for (const drop of [
      (x: GameState) => (x.store.tier = 2),
      (x: GameState) => x.world.maps.farm_home!.ownedPlotIds.pop(),
      (x: GameState) => (x.stats.sold = 249n),
      (x: GameState) => (x.family!.sold.egg = 0n),
      (x: GameState) => (x.wallet.lifetimeRetailRevenue = 39999n),
    ]) {
      const x = structuredClone(s);
      drop(x);
      expect(previewExpansion(x).reasons).toHaveLength(1);
      expect(prepare(x, openCommand(x), 240000, true)).toMatchObject({ code: 'NOT_UNLOCKED' });
    }
    s.world.maps.farm_home!.placements = {};
    s.operations!.units = [];
    s.world.maps.farm_home!.serviceBayAssignments = { storeServiceLot: storeId };
    expect(previewExpansion(s).reasons).toEqual([]);
    s.wallet.coins = 19999n;
    expect(prepare(s, openCommand(s), 240000, true)).toMatchObject({ code: 'NOT_ENOUGH_MONEY' });
    s.wallet.coins++;
    expect(opened(s).wallet.coins).toBe(0n);
  });
  it('02 pure preview binds topology and balance, tolerates ordinary retail', () => {
    const s = stock(ready()),
      before = structuredClone(s),
      q = previewExpansion(s),
      c = openCommand(s);
    expect(s).toEqual(before);
    expect(previewExpansion(s)).toEqual(q);
    expect(previewExpansion(s, []).capacity).toBe(false);
    advanceTo(s, 243000, 'online');
    s.header.revision++;
    expect(prepare(s, c, 243000, true)).toMatchObject({ ok: true });
    for (const key of ['expectedBalanceVersion', 'quoteId', 'expectedLayoutRevision'] as const)
      expect(prepare(s, { ...c, payload: { ...c.payload, [key]: 'wrong' } }, 243000, true)).toMatchObject({
        code: 'STALE_STATE',
      });
    s.world.layoutRevision++;
    expect(prepare(s, c, 243000, true)).toMatchObject({ code: 'STALE_STATE' });
  });
  it('04 + 12 complete manifest, full storage, reserved, locked, active and ready escrow, one in-flight batch', () => {
    let s = ready();
    const put = (
      qty: bigint,
      place: GameState['inventory']['stacks'][number]['place'],
      owner: string,
      sku = 'carrot',
    ) => {
      receive(s.inventory, { qty, sku, place, owner, sample: null });
      s.stats.harvested += qty;
      s.family!.harvested[sku] = (s.family!.harvested[sku] ?? 0n) + qty;
    };
    put(3n, 'warehouse.free', '', 'apple');
    s = commit(s, { type: 'StartBatch', targetId: 'producer:1', payload: { recipe: 'apple_juice' } });
    const terms = {
      reward: 1200n,
      deadlineUtc: 440000,
      cooldownUntilUtc: 480000,
      repeat: true,
      ratioRemainder: 4n,
      sourceId: 'producer:1',
    };
    s.orders = [
      {
        id: 'active',
        sku: 'carrot',
        quota: 100n,
        terms: { ...terms, status: 'Active', allocationId: 'allocation:1' },
      },
      {
        id: 'ready',
        sku: 'carrot',
        quota: 2n,
        terms: { ...terms, status: 'Ready', allocationId: 'allocation:2' },
      },
    ];
    put(25n, 'order.escrow', 'active');
    put(2n, 'order.escrow', 'ready');
    put(10n, 'warehouse.reserved', 'active');
    put(20n, 'warehouse.locked', 'player');
    put(s.inventory.capacity - 35n, 'warehouse.free', '');
    advanceTo(s, 255000, 'online');
    const a = opened(reload(s));
    expect(a.operations).toEqual(s.operations);
    expect(reload(a).orders).toEqual(s.orders);
    expect(a.world.maps.market!.serviceBayAssignments['market.proc.00']).toBe('producer:1');
    expect(a.inventory.stacks).toEqual(s.inventory.stacks);
    for (const remove of [
      (x: GameState) => x.orders.pop(),
      (x: GameState) => x.operations!.units.pop(),
      (x: GameState) => x.inventory.stacks.pop(),
      (x: GameState) => (x.family!.rights = {}),
      (x: GameState) => x.rng.allocator.draws++,
    ]) {
      const bad = structuredClone(a);
      remove(bad);
      expect(() => conserve(s, bad, previewExpansion(s))).toThrow('MIGRATION_CONSERVATION');
    }
    advanceTo(a, 270000, 'online');
    expect(count(reload(a).inventory, 'machine.pendingOutput', 'apple_juice')).toBe(1n);
    expect(count(stock(a, '1').inventory, 'warehouse.free', 'apple_juice')).toBe(1n);
  });
  it('06 no view state, four exact checkouts, one inactive crop, same split and uninterrupted timeline', () => {
    const s = stock(opened()),
      a = commit(s, { type: 'Plant', targetId: s.fields[0]!.id, payload: { cropId: 'carrot' } }),
      b = structuredClone(a);
    const sold = a.stats.sold;
    for (let i = 1; i <= 100; i++) advanceTo(a, 240000 + i * 1200, 'online');
    advanceTo(b, 360000, 'online');
    expect(a).toEqual(b);
    expect(a.store.sales!.slice(-4).map((r) => r.occurredAtUtc)).toEqual([241000, 242000, 243000, 244000]);
    expect(a.stats.sold - sold).toBe(4n);
    expect(a.fields[0]!.crop.kind).toBe('ripe');
    expect(reload(a)).toEqual(a);
  });
  it('07 layout, chilled assignment and paid logistics with one transfer pool', () => {
    for (const tier of [4, 5, 6]) {
      const r = blueprint(tier);
      checkLayout(tier, r);
      expect(r.reduce((n, _, i) => n + limit(tier, i), 0n)).toBe(BigInt(spec(tier).shelfCapacity));
      r[0]!.y = r[1]!.y;
      r[0]!.x = r[1]!.x;
      expect(() => checkLayout(tier, r)).toThrow();
    }
    let s = ready();
    for (const id of ['sprinkler', 'auto_planter', 'harvester', 'auto_stocker']) s = tool(s, id);
    s = toggle(toggle(opened(s), 1, false), 2, false);
    s = commit(s, {
      type: 'StockPolicy',
      targetId: storeId,
      payload: { active: true, priority: ['carrot'] },
    });
    advanceTo(s, 241000, 'online');
    expect(count(s.inventory, 'store.shelf')).toBe(2n);
    s = toggle(reload(s), 3, false);
    advanceTo(s, 242000, 'online');
    expect(count(s.inventory, 'store.shelf')).toBe(2n);
    s = toggle(s, 3, true);
    advanceTo(s, 243000, 'online');
    expect(count(reload(s).inventory, 'store.shelf')).toBe(4n);
  });
  it('08 + 09 demand cannot outpace assigned lanes; training, disabled roles and work survive', () => {
    let s = toggle(stock(opened()), 1, false);
    expect(rates(s).checkout).toBe(scale / 2n);
    advanceTo(s, 242000, 'online');
    expect(s.store.market!.cashier).toBe(1n);
    s = commit(s, { type: 'Train', targetId: 'crew:2', payload: { price: '1500' } });
    expect(rates(reload(s)).checkout).toBe((scale * 105n) / 200n);
    s = toggle(s, 2, false);
    advanceTo(s, 542000, 'online');
    expect(reload(s).store.market!.cashier).toBe(1n);
    expect(s.store.market!.score).toBe(0);
  });
  it('11 opening and tutorial grants are independent through both schedules', () => {
    let s = opened();
    for (const type of ['OpeningRush', 'CallRush'] as const) {
      const start = s.header.simulatedThroughUtc;
      s = commit(s, { type, targetId: storeId, payload: { sequence: s.rush ? '1' : '0' } });
      expect(s.rush!.startUtc).toBe(start + 30000);
      advanceTo(s, start + 90000, 'online');
      expect(reload(s).rush!.revenue).toBe(0n);
      s = commit(s, { type: 'CloseRush', targetId: storeId, payload: { sequence: '1' } });
    }
    expect(reload(s).grants['grant.grand_opening_rush']).toBe(false);
    expect(() => commit(s, { type: 'OpeningRush', targetId: storeId, payload: { sequence: '1' } })).toThrow(
      'LOCKED',
    );
  });
});

import { notifications } from '../../src/sim/queries/businessOverview';
it('10 resolves the migrated processor and home crop by live ID, and clears stale alerts', () => {
  let s = commit(ready(), { type: 'Plant', targetId: ready().fields[0]!.id, payload: { cropId: 'carrot' } });
  advanceTo(s, 269000, 'online');
  s = opened(s);
  s.family!.supplies.feed_basic = 0n;
  const u = s.operations!.units.find((x) => x.kind === 'juicer')!;
  u.pending = 'batch:waiting';
  const list = notifications(s);
  expect(list).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ entity: u.id, site: 'market.proc.00', map: 'market' }),
      expect.objectContaining({ entity: s.store.id, site: 'store', map: 'market' }),
      expect.objectContaining({ entity: s.fields[0]!.id, map: 'farm_home' }),
      expect.objectContaining({ entity: 'producer:2', map: 'farm_home' }),
    ]),
  );
  delete u.pending;
  expect(notifications(s).find((x) => x.entity === u.id)).toBeUndefined();
});
it('07 and 09 block unearned upgrades and retain assignments, stock and training over both catalog upgrades', () => {
  let s = stock(opened());
  const upgrade = (tier: number) =>
    commit(s, {
      type: 'UpgradeStore',
      targetId: storeId,
      payload: { tier, price: String(spec(tier).price) },
    });
  s.wallet.coins += 3000000n;
  s.wallet.lifetimeRetailRevenue += 3000000n;
  s = commit(s, { type: 'Train', targetId: 'crew:1', payload: { price: '1500' } });
  const fixture = s.inventory.stacks.find((i) => i.place === 'store.shelf')!.fixture!;
  s = commit(s, {
    type: 'AssignShelfProduct',
    targetId: storeId,
    payload: { fixture, sku: 'carrot', enabled: true, floor: '3', priority: 2 },
  });
  for (const tier of [5, 6]) {
    expect(() => upgrade(tier)).toThrow('LOCKED');
    // Synthetic unlock counters only, no export or route gameplay in this phase.
    if (tier === 5) s.stats.exports = 3n;
    else s.stats.route = 3;
    const before = structuredClone(s);
    s = reload(upgrade(tier));
    expect(s.inventory.stacks).toEqual(before.inventory.stacks);
    expect(s.wallet.coins).toBe(before.wallet.coins - BigInt(spec(tier).price));
    expect(s.employees.slice(0, before.employees.length)).toEqual(before.employees);
    expect(s.store.market!.shelves.find((r) => r.id === fixture)).toMatchObject({
      sku: 'carrot',
      priority: 2,
      floor: 3n,
    });
  }
});
it('08 idle periods and fractional service preserve exact online and offline chunking', () => {
  for (const mode of ['offline', 'online'] as const) {
    const s = stock(opened()),
      copy = structuredClone(s);
    for (const t of [240811, 249444, 268374, 293877, 399938, 1208937, 3500001]) advanceTo(copy, t, mode);
    advanceTo(s, 3500001, mode);
    expect(copy).toEqual(s);
  }
});

it('07 Auto Stocker respects locked, reserved and escrow priorities after free goods run out', () => {
  let s = ready();
  for (const key of ['sprinkler', 'auto_planter', 'harvester', 'auto_stocker']) s = tool(s, key);
  s = toggle(toggle(opened(s), 1, false), 2, false);
  s = commit(s, { type: 'StockPolicy', targetId: storeId, payload: { active: true, priority: ['carrot'] } });
  s.orders = [{ id: 'active', sku: 'carrot', quota: 60n }];
  for (const [place, owner, qty] of [
    ['warehouse.reserved', 'active', 10n],
    ['warehouse.locked', 'player', 5n],
    ['order.escrow', 'active', 4n],
  ] as const) {
    receive(s.inventory, { place, owner, qty, sku: 'carrot', sample: null });
    s.stats.harvested += qty;
    s.family!.harvested.carrot! += qty;
  }
  const keep = s.inventory.stacks.filter((i) => !!i.owner);
  advanceTo(s, 258000, 'online');
  expect(count(s.inventory, 'store.shelf', 'carrot')).toBe(4n);
  expect(reload(s).inventory.stacks.filter((i) => i.owner && i.owner !== storeId)).toEqual(keep);
  expect(s.store.market!.restocker).toBe(5n);
});

it('04 pending juice has one allocation before, during and after relocation', () => {
  let s = ready();
  const put = (sku: string, qty: bigint) => {
    receive(s.inventory, { sku, qty, sample: null, place: 'warehouse.free', owner: '' });
    s.stats.harvested += qty;
    s.family!.harvested[sku] = (s.family!.harvested[sku] ?? 0n) + qty;
  };
  put('apple', 3n);
  s = commit(s, { type: 'StartBatch', targetId: 'producer:1', payload: { recipe: 'apple_juice' } });
  put('carrot', s.inventory.capacity - 5n);
  advanceTo(s, 270000, 'online');
  const id = s.operations!.units.find((u) => u.kind === 'juicer')!.pending;
  expect(id).toBeTruthy();
  const moved = reload(opened(s));
  expect(moved.inventory.stacks.find((i) => i.owner === id)).toMatchObject({ sku: 'apple_juice', qty: 1n });
  const next = reload(stock(moved, '1'));
  expect(count(next.inventory, 'warehouse.free', 'apple_juice')).toBe(1n);
  expect(next.operations!.units.find((u) => u.kind === 'juicer')).toMatchObject({ used: 6n, made: 2n });
  expect(count(stock(next, '1').inventory, 'warehouse.free', 'apple_juice')).toBe(1n);
});
it('07 StockShelf targets a specific display, binds its ID and never refreshes a sale', () => {
  let s = opened();
  const op = {
    type: 'StockShelf' as const,
    targetId: storeId,
    payload: { qty: '2', sku: 'carrot', fixture: 'shelf:4' },
  };
  s = reload(commit(s, op));
  expect(s.inventory.stacks.find((i) => i.fixture === 'shelf:4')?.qty).toBe(2n);
  const r = s.receipts.at(-1)!;
  expect(
    prepare(
      s,
      {
        ...op,
        commandId: r.commandId,
        expectedRevision: String(r.revision),
        payload: { ...op.payload, fixture: 'shelf:3' },
      },
      240000,
      true,
    ),
  ).toMatchObject({ code: 'COMMAND_CONFLICT' });
  const assign = {
    type: 'AssignShelfProduct' as const,
    targetId: storeId,
    payload: { fixture: 'shelf:4', sku: 'egg', priority: 5, enabled: true, floor: '0' },
  };
  const sold = s.stats.sold;
  s = reload(commit(s, assign));
  expect(s.stats.sold).toBe(sold);
  expect(count(s.inventory, 'warehouse.free', 'carrot')).toBe(4n);
  expect(() => commit(s, op)).toThrow('CAPACITY_FULL');
});
it('08 saturated demand is bounded by active lanes with no idle credit or display-driven reward', () => {
  let s = stock(opened());
  s = toggle(toggle(s, 1, false), 2, false);
  s = commit(s, { type: 'OpeningRush', targetId: storeId, payload: { sequence: '0' } });
  advanceTo(s, 285000, 'online');
  expect(s.rush!.potential).toBe(0n);
  s = toggle(s, 2, true);
  advanceTo(s, 285199, 'online');
  expect(s.rush!.units).toBe(0n);
  advanceTo(s, 285200, 'online');
  expect(s.rush!.units).toBe(1n);
  advanceTo(s, 286000, 'online');
  expect(reload(s).rush!).toMatchObject({ units: 4n, potential: 5n });
});
