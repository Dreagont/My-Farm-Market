import { expect, it } from 'vitest';
import { exportSave, importSave } from '../../src/platform/saveTransfer';
import { prepare, type Command } from '../../src/sim/commands';
import { discover, fragments, gate, pick, poolFor, quoteChest } from '../../src/sim/chests';
import { count, receive, warehouseUsed } from '../../src/sim/inventory';
import { demandFactor, offers, priceOf, retailPrice, warehouseCost } from '../../src/sim/market';
import { newGame, fieldId, storeId } from '../../src/sim/newGame';
import { advanceTo } from '../../src/sim/scheduler';
import { seedLevel, workAtLevel } from '../../src/sim/seeds';
import type { GameState } from '../../src/sim/state';

const plot = 'plot:farm_home:0:1';
const fresh = (seed = 0) => newGame('earned', 'Orchard', 0, [seed, 2, 3, 4]);
const reload = (s: GameState) => importSave(exportSave(s, s.header.simulatedThroughUtc));

type Intent = Command extends infer C ? (C extends Command ? Pick<C, 'type' | 'payload'> : never) : never;
function command(s: GameState, intent: Intent, targetId: string = storeId): Command {
  return {
    ...intent,
    commandId: 'm' + s.header.revision,
    expectedRevision: String(s.header.revision),
    targetId,
  };
}
function act(s: GameState, intent: Intent, targetId: string = storeId) {
  const result = prepare(s, command(s, intent, targetId), s.header.simulatedThroughUtc, true);
  if (!result.ok) throw Error(intent.type + ': ' + result.code);
  return result.state;
}
function reject(
  s: GameState,
  intent: Intent,
  targetId: string = storeId,
  time = s.header.simulatedThroughUtc,
) {
  const before = structuredClone(s);
  const result = prepare(s, command(s, intent, targetId), time, true);
  if (result.ok) throw Error('Unexpected acceptance of ' + intent.type);
  expect(s).toEqual(before);
  return result.code;
}
const stock = (s: GameState, qty: number, sku = 'carrot') =>
  act(s, { type: 'StockShelf', payload: { sku, qty: String(qty) } });
const land = (s: GameState) => act(s, { type: 'PurchasePlot', payload: { price: '150' } }, plot);
const upgrade = (s: GameState, tier: 2 | 3) =>
  act(s, { type: 'UpgradeStore', payload: { tier, price: tier === 2 ? '200' : '800' } });
const open = (s: GameState, count: 1 | 10) =>
  act(s, { type: 'OpenSeedChest', payload: quoteChest(s, count, '0') });

// Isolated bulk inventory fixture. All funding, tier transitions and discovery
// progress after creation use real StockShelf, paid checkout and commands.
function paid(batches: number, seed = 2) {
  let s = fresh(seed);
  s.stats.harvested = 200n;
  receive(s.inventory, { place: 'warehouse.free', sku: 'carrot', qty: 200n, owner: '', sample: null });
  for (let i = 1; i <= batches; i++) {
    s = stock(s, 10);
    advanceTo(s, 50_000 * i, 'online');
  }
  return s;
}
const ready = () => upgrade(upgrade(land(paid(6)), 2), 3);

it('CHEST-01/03 actual fresh path: choosing a chest delays plot two from sale four to sale seven', () => {
  let s = act(fresh(), { type: 'Plant', payload: { cropId: 'carrot' } }, fieldId);
  advanceTo(s, 15_000, 'online');
  s = act(s, { type: 'Harvest', payload: { cycleId: 'cycle:1' } }, fieldId);
  s = stock(s, 4);
  advanceTo(s, 30_000, 'online');
  expect(s.wallet.coins).toBe(120n);
  expect(quoteChest(s, 1, '0')).toMatchObject({ pool: 'carrot=100', price: '120' });
  const save = structuredClone(s);
  advanceTo(save, 35_000, 'online');
  expect(land(save).wallet.coins).toBe(10n);
  s = open(s, 1);
  expect(s.wallet.coins).toBe(0n);
  expect(s.seedBook.carrotDuplicates).toBe(1n);
  expect(seedLevel(s.seedBook.carrotDuplicates)).toBe(1);
  s = act(s, { type: 'AcknowledgeChest', payload: { sequence: '1' } });
  s = act(s, { type: 'Plant', payload: { cropId: 'carrot' } }, fieldId);
  expect(s.fields[0]!.crop).toMatchObject({ requiredQ: 150_000_000n });
  advanceTo(s, 45_000, 'online');
  s = act(s, { type: 'Harvest', payload: { cycleId: 'cycle:2' } }, fieldId);
  s = stock(s, 4);
  advanceTo(s, 55_000, 'online');
  expect(s.stats.sold).toBe(6n);
  expect(reject(s, { type: 'PurchasePlot', payload: { price: '150' } }, plot)).toBe('NOT_ENOUGH_MONEY');
  advanceTo(s, 60_000, 'online');
  expect(s.stats.sold).toBe(7n);
  expect(land(s).wallet.coins).toBe(10n);
});

it('P04.05 preserves full shelves, stable ID, exact service fractions and policy, with no direct T4', () => {
  let s = stock(paid(6), 10);
  s = act(s, { type: 'SetPolicy', payload: { policy: 'price', pins: [] } });
  advanceTo(s, 302_500, 'online');
  const before = structuredClone(s.inventory.stacks);
  s = upgrade(s, 2);
  expect(s.inventory.stacks).toEqual(before);
  expect(s.store).toMatchObject({ id: storeId, tier: 2, footprint: [8, 5], serviceQ: 20_000_000n });
  expect(s.inventory.shelfCapacity).toBe(30n);
  s = stock(s, 20);
  const full = structuredClone(s.inventory.stacks);
  s = upgrade(s, 3);
  expect(s.inventory.stacks).toEqual(full);
  expect(s.family?.policy).toBe('price');
  expect(s.store).toMatchObject({ id: storeId, tier: 3, footprint: [14, 8], serviceQ: 15_000_000n });
  expect(s.inventory.shelfCapacity).toBe(100n);
  expect(s.world.maps.farm_home!.ownedPlotIds).toHaveLength(1);
  expect(s.wallet.coins).toBe(1400n);
  advanceTo(s, 303_999, 'online');
  expect(count(s.inventory, 'store.shelf')).toBe(30n);
  advanceTo(s, 304_000, 'online');
  expect(count(s.inventory, 'store.shelf')).toBe(29n);
  s.wallet.lifetimeGiftCoins = 20_000n;
  s.wallet.coins += 20_000n;
  expect(reject(s, { type: 'UpgradeStore', payload: { tier: 4, price: '20000' } })).toBe('INVALID_TIER');
  const invalid = paid(2);
  invalid.store.lot[2] = 7;
  expect(reject(invalid, { type: 'UpgradeStore', payload: { tier: 2, price: '200' } })).toBe(
    'INVALID_TARGET',
  );
  const oversold = stock(paid(2), 10);
  oversold.inventory.stacks.find((item) => item.place === 'store.shelf')!.qty++;
  expect(reject(oversold, { type: 'UpgradeStore', payload: { tier: 2, price: '200' } })).toBe(
    'CAPACITY_FULL',
  );
  expect(reject(fresh(), { type: 'UpgradeStore', payload: { tier: 2, price: '200' } })).toBe('LOCKED');
});

it('P04.05 preserves sub-quantum imported service credit across both tier changes', () => {
  const s = paid(3);
  s.store.serviceQ = 1n;
  const t2 = reload(upgrade(s, 2));
  expect(t2.store.serviceQ).toBe(0n);
  expect(t2.family!.fraction).toBe(16n);
  const t3 = reload(upgrade(t2, 3));
  expect(t3.store.serviceQ).toBe(0n);
  expect(t3.family!.fraction).toBe(12n);
});

it('CHEST-02 ten identical singleton rolls cross three levels in order, preserving ongoing work and mastery', () => {
  let s = act(paid(3), { type: 'Plant', payload: { cropId: 'carrot' } }, fieldId);
  const before = structuredClone(s);
  const q = quoteChest(s, 10, '0');
  expect(s).toEqual(before);
  for (const change of [{ price: '120' }, { pool: 'apple=30' }, { catalog: 'old' }, { sequence: '2' }])
    expect(reject(s, { type: 'OpenSeedChest', payload: { ...q, ...change } })).toBe('STALE_STATE');
  s = open(s, 10);
  const chest = s.family!.chest;
  expect(chest.spent).toBe(1080n);
  expect(s.wallet.coins).toBe(120n);
  expect(chest.archive[0]!.rows.map((r) => r.level)).toEqual([1, 2, 2, 2, 3, 3, 3, 3, 4, 4]);
  expect(chest.rng).toEqual(before.family!.chest.rng);
  expect(s.fields).toEqual(before.fields);
  expect(s.stats).toEqual(before.stats);
  expect(s.seedBook.carrotDuplicates).toBe(10n);
  expect(reject(s, { type: 'OpenSeedChest', payload: quoteChest(s, 1, '0') })).toBe('UNREAD_CHEST');
  expect([0n, 2n, 5n, 9n, 15n, 24n, 10n ** 25n].map((n) => workAtLevel(seedLevel(n)))).toEqual([
    150_000_000n,
    144_000_000n,
    138_000_000n,
    132_000_000n,
    126_000_000n,
    120_000_000n,
    120_000_000n,
  ]);
});

it('CHEST-03 exhausts eligible weighted intervals; no Secret, Wheat or direct seed offers', () => {
  const s = ready();
  s.seedBook.galaxyCopies = 1n;
  expect(gate(s, 'galaxy_fruit')).toBe(false);
  expect(gate(s, 'wheat')).toBe(false);
  expect(quoteChest(land(paid(1)), 1, '0').pool).toBe('carrot=100,potato=100');
  const pool = poolFor(s);
  const hits: Record<string, number> = {};
  for (let roll = 0; roll < 390; roll++) {
    const id = pick(pool, roll);
    hits[id] = (hits[id] ?? 0) + 1;
  }
  expect(hits).toEqual({ carrot: 100, potato: 100, tomato: 100, corn: 60, apple: 30 });
  for (const n of [-1, 390, NaN, 0.5]) expect(() => pick(pool, n)).toThrow();
  expect(() => pick([], 0)).toThrow();
  expect(reject(s, { type: 'BuySupply', payload: { period: 1, price: '120', qty: '1' } }, 'carrot')).toBe(
    'EXPIRED_OFFER',
  );
});

it('CHEST-02/04 rare row ten, reload before reveal, replay after acknowledgement and conflict', () => {
  const s = ready();
  const q = command(s, { type: 'OpenSeedChest', payload: quoteChest(s, 10, '0') });
  const opened = open(s, 10);
  const rows = opened.family!.chest.archive[0]!.rows;
  expect(rows.map((r) => r.roll)).toEqual([239, 225, 268, 146, 279, 32, 260, 0, 233, 362]);
  expect(rows.map((r) => r.crop)).toEqual([
    'tomato',
    'tomato',
    'tomato',
    'potato',
    'tomato',
    'carrot',
    'tomato',
    'carrot',
    'tomato',
    'apple',
  ]);
  expect(rows[9]).toMatchObject({ rarity: 'Rare', first: true, cursor: 22n });
  expect(opened.rng).toEqual(s.rng);
  const after = reload(opened);
  expect(after).toEqual(opened);
  expect(prepare(after, q, 300_000, true)).toMatchObject({ replayed: true, state: after });
  const ack = reload(act(after, { type: 'AcknowledgeChest', payload: { sequence: '1' } }));
  expect(prepare(ack, q, 300_000, true)).toMatchObject({ replayed: true, state: ack });
  expect(
    prepare(ack, { ...q, type: 'OpenSeedChest', payload: quoteChest(ack, 1, '0') }, 300_000, true),
  ).toMatchObject({ code: 'COMMAND_CONFLICT' });
});

it('Discovery credits only 12 further payments, concurrently, offline and without relying on random rolls', () => {
  let s = ready();
  expect(s.family!.eligible).toEqual({ carrot: 0n, potato: 60n, apple: 60n, tomato: 60n, corn: 60n });
  s = stock(s, 12);
  advanceTo(s, 351_428, 'offline');
  expect(s.stats.sold).toBe(71n);
  expect(s.family!.rights).toEqual({});
  advanceTo(s, 351_429, 'offline');
  expect(s.stats.sold).toBe(72n);
  expect(s.family!.rights).toEqual({ potato: 0n, apple: 0n, corn: 0n, tomato: 0n });
  expect(s.family!.discoveries).toEqual({ potato: 72n, apple: 72n, corn: 72n, tomato: 72n });
  s = act(s, { type: 'ClaimApple', payload: {} }, 'apple');
  expect(fragments(s, 'apple')).toBe(1n);
  expect(count(s.inventory, 'warehouse.reserved', 'apple')).toBe(3n);
  expect(reject(s, { type: 'ClaimApple', payload: {} }, 'apple')).toBe('ALREADY_CLAIMED');
  expect(s.stats.sold).toBe(72n);
  discover(s);
  expect(fragments(s, 'apple')).toBe(1n);
  expect(reload(s)).toEqual(s);
});

it('P04.07 supply rotation enforces one per offer and rejects expired, stale, short and rolled-back orders', () => {
  let s = paid(1);
  const list = offers(s);
  expect(new Set(list.map((o) => o.id)).size).toBe(3);
  expect(offers(s)).toEqual(list);
  const { id, period, price } = list[0]!;
  const buy = { type: 'BuySupply' as const, payload: { period, price: String(price), qty: '1' } };
  expect(reject(s, { ...buy, payload: { ...buy.payload, qty: '2' } }, id)).toBe('NOT_ENOUGH_ITEMS');
  expect(reject(s, { ...buy, payload: { ...buy.payload, price: '0' } }, id)).toBe('STALE_STATE');
  expect(reject(s, buy, id, 300_000)).toBe('EXPIRED_OFFER');
  const before = structuredClone(s);
  s = reload(act(s, buy, id));
  const reset = structuredClone(s);
  reset.family!.purchased = {};
  expect(() => reload(reset)).toThrow();
  expect(s.wallet.coins).toBe(before.wallet.coins - BigInt(price));
  expect(s.inventory).toEqual(before.inventory);
  expect(s.seedBook).toEqual(before.seedBook);
  expect(s.family!.chest).toEqual(before.family!.chest);
  advanceTo(s, 0, 'offline');
  expect(offers(s)[0]).toMatchObject({ id, held: 1n, left: 0n });
  expect(reject(s, buy, id)).toBe('NOT_ENOUGH_ITEMS');
  advanceTo(s, 300_000, 'online');
  advanceTo(s, 1, 'offline');
  expect(s.family!.period).toBe(1);
  expect(s.family!.purchased).toEqual({});
  expect(s.family!.supplies[id]).toBe(1n);
  expect(reject(s, buy, id)).toBe('EXPIRED_OFFER');
  expect(offers(reload(s))).toEqual(offers(s));
});

it('P04.12 settles legacy absences at base prices before recording eligibility', () => {
  const prior = stock(land(paid(1)), 2);
  delete prior.family;
  prior.header.simulatedThroughUtc = 299_000;
  const migrated = reload(prior);
  advanceTo(migrated, 320_000, 'offline');
  expect(migrated.wallet.coins - prior.wallet.coins).toBe(80n);
  expect(migrated.family!.eligible.potato).toBe(12n);
  expect(reload(migrated)).toEqual(migrated);
});

it('P04.08 two checkouts straddle a UTC boundary, retaining the original price and paid-unit crossing', () => {
  const s = stock(land(paid(1)), 2);
  // Use a fresh interval for stock: no paid units while the shelf is empty.
  const wait = land(paid(1));
  advanceTo(wait, 290_000, 'online');
  expect(wait.wallet).toEqual(s.wallet);
  const changed = stock(wait, 2);
  advanceTo(changed, 295_000, 'online');
  const old = structuredClone(changed.store.sales!.at(-1)!);
  expect(old).toMatchObject({ period: '0', demandBps: 10_000, total: 40n });
  advanceTo(changed, 300_000, 'online');
  const second = changed.store.sales!.at(-1)!;
  expect(changed.store.sales!.at(-2)).toEqual(old);
  expect(second.period).toBe('1');
  expect(second.demandBps).toBeGreaterThan(10_000);
  expect(second.unitPrice).toBe(retailPrice('carrot', 1, changed.family!.demand.carrot!));
  expect(priceOf('carrot')).toBe(40n);
  expect(changed.wallet.coins).toBe(wait.wallet.coins + 40n + second.total);
  const direct = stock(wait, 2);
  advanceTo(direct, 300_000, 'online');
  expect(reload(direct)).toEqual(changed);
  const prior = structuredClone(direct.family!.demand);
  const unlocked = upgrade(direct, 2);
  expect(unlocked.family!.demand).toEqual(prior);
  expect([0, 5999, 6000, 8499, 8500, 9499, 9500, 9999].map(demandFactor)).toEqual([
    15000, 15000, 20000, 20000, 30000, 30000, 50000, 50000,
  ]);
  expect(retailPrice('potato', 1, 15_000)).toBe(82n);
  expect(retailPrice('potato', 2, 15_000)).toBe(165n);
});

it('P04.09 only free goods move and the next sale uses the changed priority', () => {
  let s = act(ready(), { type: 'ClaimApple', payload: {} }, 'apple');
  s = act(s, {type:'ReleaseApples', payload:{confirmed:true}}, 'apple');
  s = stock(stock(s, 3, 'apple'), 3);
  const changed = act(s, { type: 'SetPolicy', payload: { policy: 'pinned', pins: ['carrot'] } });
  expect(changed.inventory).toEqual(s.inventory);
  expect(changed.wallet).toEqual(s.wallet);
  advanceTo(changed, 303_000, 'online');
  expect(changed.store.sales!.at(-1)!.sku).toBe('carrot');
  const priced = act(s, { type: 'SetPolicy', payload: { policy: 'price', pins: [] } });
  advanceTo(priced, 303_000, 'online');
  expect(priced.store.sales!.at(-1)!.sku).toBe('apple');
  advanceTo(s, 318_000, 'online');
  expect(s.store.sales!.slice(-6).map((r) => r.sku)).toEqual([
    'apple',
    'carrot',
    'apple',
    'carrot',
    'apple',
    'carrot',
  ]);
  expect(reload(s)).toEqual(s);
  expect(reject(s, { type: 'SetPolicy', payload: { policy: 'pinned', pins: ['apple', 'apple'] } })).toBe(
    'INVALID_POLICY',
  );
  const locked = fresh();
  for (const place of ['warehouse.reserved', 'warehouse.locked'] as const) {
    receive(locked.inventory, { sku: 'carrot', qty: 4n, place, owner: 'order', sample: null });
    locked.stats.harvested += 4n;
    expect(reject(locked, { type: 'StockShelf', payload: { sku: 'carrot', qty: '1' } })).toBe(
      'NOT_ENOUGH_ITEMS',
    );
  }
  expect(warehouseUsed(locked.inventory)).toBe(8n);
});

it('P04.10 full warehouse keeps output at source, twice the space after upgrade, exactly one collection', () => {
  let s = paid(2);
  receive(s.inventory, { place: 'warehouse.free', sku: 'carrot', qty: 220n, sample: null, owner: '' });
  s.stats.harvested += 220n;
  s.family!.harvested.carrot! += 220n;
  s = act(s, { type: 'Plant', payload: { cropId: 'carrot' } }, fieldId);
  advanceTo(s, 115_000, 'online');
  const payload = { cycleId: 'cycle:1' };
  s = reload(act(s, { type: 'Harvest', payload }, fieldId));
  expect(warehouseUsed(s.inventory)).toBe(400n);
  expect(count(s.inventory, 'field.pendingOutput')).toBe(4n);
  const collect = { type: 'CollectPending' as const, payload };
  expect(reject(s, collect, fieldId)).toBe('CAPACITY_FULL');
  expect([0, 1, 2, 3, 4].map(warehouseCost)).toEqual([500n, 1250n, 3125n, 7813n, 19532n]);
  expect(reject(s, { type: 'UpgradeWarehouse', payload: { level: 1, price: '499' } }, 'warehouse')).toBe(
    'STALE_STATE',
  );
  s = reload(act(s, { type: 'UpgradeWarehouse', payload: { level: 1, price: '500' } }, 'warehouse'));
  expect(s.inventory.capacity).toBe(800n);
  expect(s.wallet.coins).toBe(300n);
  s = reload(act(s, collect, fieldId));
  expect(warehouseUsed(s.inventory)).toBe(404n);
  expect(count(s.inventory, 'field.pendingOutput')).toBe(0n);
  expect(reject(s, collect, fieldId)).toBe('STALE_STATE');
});

it('P04.08/09 bulk offline settlement matches fine steps across policy ties, period and discovery barriers', () => {
  let s = ready();
  s = stock(s, 12);
  advanceTo(s, 336_000, 'online');
  for (const sku of ['potato', 'tomato', 'corn']) {
    receive(s.inventory, { place: 'warehouse.free', sku, qty: 25n, sample: null, owner: '' });
    s.stats.harvested += 25n;
    s.family!.harvested[sku] = 25n;
  }
  for (const sku of ['carrot', 'potato', 'tomato', 'corn']) s = stock(s, 25, sku);
  for (const policy of ['rotation', 'price', 'pinned', 'demand']) {
    const a = act(s, { type: 'SetPolicy', payload: { policy, pins: ['corn', 'tomato'] } });
    const b = structuredClone(a);
    const events = advanceTo(a, 900_000, 'offline');
    for (let i = 336_000; i < 900_000; i += 823) advanceTo(b, i, 'offline');
    advanceTo(b, 900_000, 'offline');
    expect(events.reduce((n, e) => n + e.qty, 0n)).toBe(100n);
    expect(events.length).toBeLessThan(100);
    expect(a.stats.sold).toBe(172n);
    expect(a.store.sales).toHaveLength(16);
    expect(reload(a)).toEqual(b);
  }
});

it.each([1, 10] as const)('F56 rejects one coin short and retains capped overflow for %i openings', (n) => {
  // Exact balance boundary fixture. The opening budget is isolated from the
  // first-player progression test, where every coin comes from fresh harvests.
  const s = fresh();
  const order = quoteChest(s, n, '0');
  const price = BigInt(order.price);
  s.wallet.coins = s.wallet.lifetimeGiftCoins = price - 1n;
  s.seedBook.carrotDuplicates = 24n;
  expect(reject(s, { type: 'OpenSeedChest', payload: order })).toBe('NOT_ENOUGH_MONEY');
  s.wallet.coins++;
  s.wallet.lifetimeGiftCoins++;
  const result = reload(open(s, n));
  const rows = result.family!.chest.archive[0]!.rows;
  expect(rows).toHaveLength(n);
  expect(rows.every((r) => r.level === 6 && r.oldLevel === 6 && !r.first)).toBe(true);
  expect(result.wallet.coins).toBe(0n);
  expect(result.seedBook.carrotDuplicates).toBe(24n + BigInt(n));
  expect(result.stats).toEqual(s.stats);
});

it('P04.07 exact rejection cursor and no repeat discovery after a paid first copy', () => {
  const s = ready();
  // Isolated stream-boundary vector, separate from the persisted seeded stream.
  const boundary = structuredClone(s);
  boundary.family!.chest.rng.words = [0xffffffff, 0, 0, 0];
  const result = open(boundary, 1);
  expect(result.family!.chest.archive[0]!.rows[0]!.cursor).toBe(14n);
  const unlocked = open(s, 1);
  expect(fragments(unlocked, 'tomato')).toBe(0n);
  const paidNext = stock(unlocked, 12);
  advanceTo(paidNext, 336_000, 'online');
  expect(fragments(paidNext, 'tomato')).toBe(0n);
  expect(paidNext.family!.discoveries.tomato).toBeUndefined();
  expect(paidNext.family!.discoveries.potato).toBe(72n);
  expect(reload(paidNext)).toEqual(paidNext);
});

it('P04.08 packed sources cannot be promoted and reopening them does not reroll an active period', () => {
  const s = land(paid(1));
  const site = s.world.maps.farm_home!.ownedPlotIds[0]!;
  const packed = act(s, { type: 'PackBuilding', payload: { plot: site } }, fieldId);
  advanceTo(packed, 300_000, 'online');
  expect(packed.family!.demand).toEqual({});
  const restored = act(packed, { type: 'PlaceStoredBuilding', payload: { plot: site } }, fieldId);
  expect(restored.family!.demand).toEqual({});
  advanceTo(restored, 600_000, 'online');
  expect(Object.keys(restored.family!.demand)).toEqual(['carrot']);
  expect(reload(restored)).toEqual(restored);
  const stored = act(restored, { type: 'PackBuilding', payload: { plot: site } }, fieldId);
  expect(reload(stored)).toEqual(stored);
});

it('P04.08 import verifies the locked source pool, seeded factors and current receipts', () => {
  const one = paid(1);
  one.family!.demandPool = ['carrot'];
  one.family!.demand = { carrot: 50000 };
  expect(() => reload(one)).toThrow();

  const farm = land(paid(1));
  advanceTo(farm, 300_000, 'online');
  expect(reload(farm)).toEqual(farm);
  const altered = structuredClone(farm);
  altered.family!.demand.carrot = farm.family!.demand.carrot === 50000 ? 15000 : 50000;
  expect(() => reload(altered)).toThrow();
  const sold = stock(farm, 1);
  advanceTo(sold, 305_000, 'online');
  expect(reload(sold)).toEqual(sold);
  sold.family!.demandPool = [];
  sold.family!.demand = {};
  expect(() => reload(sold)).toThrow();
});

it('Fresh 0/2/3/4 farm reaches five paid SKUs with no purchased chest or Lucky seeds', () => {
  let s = fresh();
  function produce(cropId: string, duration: number, id: string = fieldId) {
    s = act(s, { type: 'Plant', payload: { cropId } }, id);
    advanceTo(s, s.header.simulatedThroughUtc + duration, 'online');
    const crop = s.fields.find((f) => f.id === id)!.crop;
    if (crop.kind !== 'ripe') throw Error('Harvest expected');
    s = act(s, { type: 'Harvest', payload: { cycleId: crop.cycleId } }, id);
    const qty = Number(count(s.inventory, 'warehouse.free', cropId));
    s = stock(s, qty, cropId);
    advanceTo(s, s.header.simulatedThroughUtc + qty * 5000, 'online');
    s = reload(s);
  }
  for (let i = 0; i < 10; i++) {
    produce('carrot', 15_000);
    if (s.world.maps.farm_home!.ownedPlotIds.length === 1 && s.wallet.coins >= 150n) s = land(s);
    if (s.store.tier === 1 && s.stats.sold >= 8n && s.wallet.coins >= 200n) {
      s = upgrade(s, 2);
      s = act(s, { type: 'ClaimApple', payload: {} }, 'apple');
      s = act(s, { type: 'ReleaseApples', payload: {confirmed:true} }, 'apple');
    }
    if (s.store.tier === 2 && s.stats.sold >= 20n && s.wallet.coins >= 800n) s = upgrade(s, 3);
  }
  expect(s.family!.eligible).toEqual({ carrot: 0n, potato: 4n, tomato: 11n, apple: 11n, corn: 28n });
  expect(s.family!.discoveries).toEqual({ potato: 16n, tomato: 23n, corn: 40n });
  expect(s.family!.rights).toEqual({ potato: 0n, apple: 0n, corn: 0n, tomato: 0n });
  expect(s.seedBook).toEqual(fresh().seedBook);
  s = act(s, { type: 'PlaceBuilding', payload: { plot, building: 'orchard' } }, plot);
  produce('potato', 20_000);
  produce('tomato', 20_000);
  produce('corn', 45_000);
  produce('apple', 120_000, s.fields[1]!.id);
  expect(s.family!.sold).toEqual({ carrot: 40n, potato: 4n, tomato: 5n, corn: 6n, apple: 9n });
  expect(s.family!.chest.spent).toBe(0n);
  expect(s.wallet.lifetimeSpending).toBe(1150n);
  expect(s.wallet.coins + s.wallet.lifetimeSpending).toBe(s.wallet.lifetimeRetailRevenue);
});
