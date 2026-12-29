import { it, expect } from 'vitest';
import { anchor, FakeClock } from '../../src/core/clock';
import { nextU32, cosmeticRandom, periodStream, drawBelow, type Stream } from '../../src/core/rng';
import { prepare, type Command } from '../../src/sim/commands';
import { advanceTo } from '../../src/sim/scheduler';
import { count, moveItems, receive, warehouseUsed } from '../../src/sim/inventory';
import { F00_NEW, plant, harvest, stock } from '../fixtures/foundation';

it('CF-P01.02 — exactly one field, grant and stand on separate lots', () => {
  const s = F00_NEW();
  expect(Object.keys(s.world.maps)).toEqual(['farm_home']);
  expect(s.world.maps.farm_home).toMatchObject({
    kind: 'family',
    ownedPlotIds: ['plot:farm_home:0:0'],
    serviceBayAssignments: { storeServiceLot: s.store.id },
  });
  expect(s.wallet.coins).toBe(0n);
  expect(s.seedBook.starter).toBe('carrot');
  expect(s.inventory.stacks).toEqual([]);
  expect(s.employees).toEqual([]);
});
it('CF-P01.03 — SIM-02 exact deadline, repeated boundary and wall rollback', () => {
  const result = prepare(F00_NEW(), plant, 0, true);
  if (!result.ok) throw Error(result.code);
  const { state } = result;
  const clock = new FakeClock(0),
    now = anchor(clock);
  clock.step(14999);
  expect(advanceTo(state, now(), 'online')).toEqual([]);
  expect(prepare(state, harvest, now(), true)).toMatchObject({ code: 'NOT_READY' });
  clock.resetWall(1);
  clock.step(1);
  expect(advanceTo(state, now(), 'online').map((e) => e.type)).toEqual(['Ripe']);
  expect(advanceTo(state, now(), 'online')).toEqual([]);
  expect(advanceTo(state, clock.nowUtcMs(), 'offline')).toEqual([]);
  expect(state.header.simulatedThroughUtc).toBe(15000);
});
it('CF-P01.04 — golden vector, rejection cursor and period stream isolation', () => {
  const raw: Stream = { words: [1, 2, 3, 4], draws: 0n };
  expect(Array.from({ length: 8 }, () => nextU32(raw))).toEqual([
    7, 34, 56623200, 188882296, 3431242869, 399395954, 785775158, 3843710725,
  ]);
  const other: Stream = { words: [0xffffffff, 0, 0, 0], draws: 0n };
  expect(drawBelow(other, 10)).toBe(1);
  expect(other.draws).toBe(2n);
  expect(periodStream(raw.words, 2n ** 32n, 1)).not.toEqual(periodStream(raw.words, 0n, 1));
});
it('CF-P01.05 — CMD-01/02 only the first buyer wins', () => {
  const s = F00_NEW();
  s.wallet.coins = s.wallet.lifetimeGiftCoins = 150n;
  const c: Command = {
    type: 'PurchasePlot',
    commandId: 'land',
    expectedRevision: '0',
    payload: { price: '150' },
    targetId: 'plot:farm_home:0:1',
  };
  expect(prepare(s, c, 0, false)).toMatchObject({ code: 'READ_ONLY_TAB' });
  const r = prepare(s, c, 0, true);
  if (!r.ok) throw Error(r.code);
  expect(r.state.wallet.coins).toBe(0n);
  expect(prepare(r.state, c, 1, true)).toMatchObject({ receipt: r.receipt, replayed: true });
  expect(
    prepare(r.state, { ...c, commandId: 'other', targetId: 'plot:farm_home:1:0' }, 1, true),
  ).toMatchObject({ code: 'STALE_STATE' });
  expect(s.wallet.coins).toBe(150n);
});
it('CF-P01.06 — INV-01 owners, no double allocation, shelf and stock conservation', () => {
  const s = F00_NEW(),
    l = s.inventory;
  const put = (place: 'warehouse.free' | 'field.pendingOutput' | 'order.escrow', qty: bigint, owner = '') =>
    receive(l, { place, qty, sku: 'carrot', owner, sample: null });
  put('warehouse.free', 100n);
  put('field.pendingOutput', 4n, 'cycle:2');
  put('order.escrow', 10n, 'order:1');
  const free = l.stacks[0]!;
  moveItems(l, free, { place: 'warehouse.reserved', owner: 'machine:1' }, 20n, 'reserve');
  moveItems(l, free, { place: 'warehouse.locked', owner: 'player' }, 5n, 'lock');
  expect(count(l, 'warehouse.free')).toBe(75n);
  expect(warehouseUsed(l)).toBe(100n);
  expect(count(l)).toBe(114n);
  expect(() => moveItems(l, l.stacks[3]!, { place: 'store.shelf', owner: s.store.id }, 1n, 'bypass')).toThrow(
    'PROTECTED',
  );
  expect(() => moveItems(l, free, { place: 'store.shelf', owner: s.store.id }, 11n, 'overflow')).toThrow(
    'CAPACITY_FULL',
  );
  advanceTo(s, 60000, 'online');
  expect(s.wallet.coins).toBe(0n);
  moveItems(l, free, { place: 'store.shelf', owner: s.store.id }, 4n, 'stock');
  expect(s.wallet.coins).toBe(0n);
  advanceTo(s, 65000, 'online');
  expect(s.wallet.coins).toBe(40n);
  advanceTo(s, 80000, 'online');
  expect(s.wallet.coins).toBe(160n);
  expect(count(l) + s.stats.sold).toBe(114n);
});

function replay(fps: number, particles: number) {
  let s = F00_NEW();
  const fx = cosmeticRandom(s.rng.seed),
    clock = new FakeClock(0);
  function step(to: number) {
    while (clock.nowUtcMs() < to) {
      const delta = Math.min(to - clock.nowUtcMs(), fps ? Math.ceil(1000 / fps) + Math.floor(fx() * 4) : to);
      clock.step(delta);
      advanceTo(s, clock.nowUtcMs(), 'online');
    }
  }
  for (const [ms, c] of [
    [0, plant],
    [15000, harvest],
    [15000, stock],
  ] as const) {
    step(ms);
    for (let i = 0; i < particles; i++) fx();
    const r = prepare(s, c, ms, true);
    if (!r.ok) throw Error(r.code);
    s = r.state;
  }
  step(600000);
  return s;
}
it('CF-P01.13 SIM-01/02, SIM-MAP-02, RNG_REPLAY_01 — 600s jitter vs deadlines, 100 particles', () => {
  const reference = replay(0, 0);
  expect(reference.stats.sold).toBe(3n);
  expect(reference.fields[0]!.rng.draws).toBe(17n);
  expect(reference.stats.harvested).toBe(count(reference.inventory) + 3n);
  for (const fps of [30, 60, 120]) expect(replay(fps, 100)).toEqual(reference);
});

it('SIM-MAP-01 stable all-source order across 120s of view changes and reverse insertion', () => {
  const first = prepare(F00_NEW(), plant, 0, true);
  if (!first.ok) throw Error(first.code);
  const reference = first.state;
  const field = structuredClone(reference.fields[0]!);
  field.id = 'entity:3';
  if (field.crop.kind !== 'growing') throw Error('Expected starter crop');
  field.crop.cycleId = 'cycle:2';
  reference.fields.push(field);
  const results = [['farm_home'], ['market'], ['ranch'], ['ranch', 'farm_home', 'market']].map((views, i) => {
    const state = structuredClone(reference);
    if (i % 2) state.fields.reverse();
    const events = views.flatMap((view, j) => {
      // Camera and cosmetic work are deliberately outside the authoritative tree.
      const fx = cosmeticRandom(state.rng.seed);
      for (let k = 0; k < view.length; k++) fx();
      return advanceTo(state, ((j + 1) * 120000) / views.length, 'online');
    });
    state.fields.sort((a, b) => a.id.localeCompare(b.id));
    return { events, state };
  });
  expect(results[0]!.events.map((e) => e.targetId)).toEqual(['entity:1', 'entity:3']);
  for (const r of results) expect(r).toEqual(results[0]);
});

it('Long replay retains terminal grant and sequence after receipt eviction', () => {
  let s = F00_NEW();
  s.wallet.coins = s.wallet.lifetimeGiftCoins = 100000n;
  for (let i = 0; i < 180; i++) {
    const time = i * 35000;
    for (const c of [plant, harvest, stock]) {
      const action =
        c.type === 'Harvest'
          ? { ...c, payload: { cycleId: 'cycle:' + (i + 1) } }
          : c.type === 'StockShelf'
            ? { ...c, payload: { sku: 'carrot', qty: String(count(s.inventory, 'warehouse.free')) } }
            : c;
      const d = prepare(
        s,
        { ...action, commandId: c.commandId + i, expectedRevision: String(s.header.revision) },
        time + (c.type === 'Plant' ? 0 : 15000),
        true,
      );
      if (!d.ok) throw Error(d.code);
      s = d.state;
    }
  }
  expect(s.receipts).toHaveLength(512);
  expect(s.header.sequence).toBe(180n);
  expect(s.seedBook.starter).toBe('carrot');
  expect(
    prepare(s, { ...harvest, commandId: 'two0', expectedRevision: String(s.header.revision) }, 6300000, true),
  ).toMatchObject({ code: 'STALE_STATE' });
  expect(s.stats.sold + count(s.inventory)).toBe(s.stats.harvested);
});

it('replants at zero coins with a permanent unlock and snapshots duplicate speed', () => {
  const first = prepare(F00_NEW(), plant, 0, true);
  if (!first.ok) throw Error(first.code);
  const ripe = prepare(first.state, harvest, 15000, true);
  if (!ripe.ok) throw Error(ripe.code);
  ripe.state.seedBook.carrotDuplicates = 9n;
  const again = prepare(ripe.state, { ...plant, commandId: 'again', expectedRevision: '2' }, 15000, true);
  if (!again.ok) throw Error(again.code);
  expect(again.state.fields[0]?.crop).toMatchObject({ seedSource: 'book', requiredQ: 132000000n });
  expect(again.state.wallet).toEqual(F00_NEW().wallet);
  expect(again.state.seedBook.carrotDuplicates).toBe(9n);
  expect(again.state.stats.masteryXp).toBe(ripe.state.stats.masteryXp);
});
