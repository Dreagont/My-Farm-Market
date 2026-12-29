import { expect, it } from 'vitest';
import { exportSave, importSave } from '../../src/platform/saveTransfer';
import { quoteChest } from '../../src/sim/chests';
import { prepare } from '../../src/sim/commands';
import { rushView } from '../../src/sim/events/rush';
import { count, receive } from '../../src/sim/inventory';
import { newGame, storeId } from '../../src/sim/newGame';
import { advanceTo } from '../../src/sim/scheduler';
import type { GameState, Sale } from '../../src/sim/state';
import { CustomerQueue } from '../../src/view/customers/queue';
import { commit, earlyStore } from '../fixtures/p04';

const call = { type: 'CallRush', targetId: storeId, payload: { sequence: '0' } } as const;
const close = { type: 'CloseRush', targetId: storeId, payload: { sequence: '1' } } as const;
const reload = (s: GameState) => importSave(exportSave(s, s.header.simulatedThroughUtc));
const stock = (s: GameState, qty: number) =>
  commit(s, { type: 'StockShelf', targetId: storeId, payload: { sku: 'carrot', qty: String(qty) } });

// Ordinary unsold carrots from a declared prior harvest. No grants during Rush.
function harvest(qty: bigint) {
  const s = newGame('rush', 'Bus Stop', 0, [92, 7, 13, 2026]);
  s.stats.harvested = qty;
  receive(s.inventory, { sku: 'carrot', qty, owner: '', place: 'warehouse.free', sample: null });
  return s;
}

// F02_RUSH_READY. Sixty historical checkouts, 400 free, tier upgrades paid,
// no price campaigns until plot two. No additional production in this test.
function ready() {
  let s = earlyStore(0);
  for (const [tier, price] of [
    [2, '200'],
    [3, '800'],
  ] as const)
    s = commit(s, { type: 'UpgradeStore', targetId: storeId, payload: { tier, price } });
  expect(rushView(s)).toMatchObject({ ticket: true, canCall: true });
  return reload(s);
}

it('CF-P05.01/02 retains the ticket on sellout and cannot launch on elapsed time alone', () => {
  let s = harvest(4n);
  advanceTo(s, 600_000, 'online');
  expect(rushView(s)).toMatchObject({ ticket: false, canCall: false, phase: 'Idle' });
  expect(() => commit(s, call)).toThrow('LOCKED');
  s = stock(s, 4);
  advanceTo(s, 605_000, 'online');
  expect(rushView(s)).toMatchObject({ ticket: true, canCall: true });
  // A race with the last checkout must revalidate at command time.
  expect(() => commit(s, call, 620_000)).toThrow('NOT_ENOUGH_ITEMS');
  advanceTo(s, 620_000, 'online');
  s = reload(s);
  expect(rushView(s)).toMatchObject({ ticket: true, canCall: false, phase: 'WaitingForStock' });
  expect(() => commit(s, call)).toThrow('NOT_ENOUGH_ITEMS');
  advanceTo(s, 3_600_000, 'offline');
  expect(reload(s).rush).toBeUndefined();
});

it('ignores locked, reserved and escrow stock when claiming the tutorial ticket', () => {
  const s = stock(harvest(2n), 1);
  advanceTo(s, 5_000, 'online');
  for (const place of ['warehouse.locked', 'warehouse.reserved', 'order.escrow'] as const) {
    s.inventory.stacks[0]!.place = place;
    expect(() => commit(s, call)).toThrow('NOT_ENOUGH_ITEMS');
    expect(rushView(s)).toMatchObject({ ticket: true, phase: 'WaitingForStock' });
  }
});

it('SHOP-01 / LOG-04 confirms once, sells out in Warning and finishes all 15 groups with zero Rush sales', () => {
  let s = stock(harvest(7n), 7);
  advanceTo(s, 5_000, 'online');
  s = commit(s, call);
  const replay = prepare(s, { ...call, expectedRevision: '1', commandId: 'step:1' }, 5_001, true);
  expect(replay).toMatchObject({ ok: true, replayed: true, state: s });
  expect(() => commit(s, call)).toThrow('STALE_STATE');
  expect(() => commit(s, { ...call, payload: { sequence: '1' } })).toThrow('LOCKED');
  advanceTo(s, 34_999, 'online');
  expect(rushView(s)).toMatchObject({ phase: 'Warning', remainingMs: 1, ticket: false });
  advanceTo(s, 35_000, 'online');
  expect(s.stats.sold).toBe(7n);
  expect(rushView(reload(s))).toMatchObject({ phase: 'Active', remainingMs: 60_000 });
  const before = structuredClone(s.wallet);
  for (let i = 0; i < 15; i++) {
    advanceTo(s, 35_000 + i * 4000, 'online');
    expect(rushView(s).groups).toBe(i + 1);
  }
  advanceTo(s, 335_000, 'online');
  expect(rushView(reload(s))).toMatchObject({
    phase: 'Summary',
    units: 0n,
    potential: 120n,
    revenue: 0n,
    emptyMs: 60_000,
    combo: 0,
  });
  expect(s.wallet).toEqual(before);
});

it('CF-P05.03 / SHOP-03 sells exactly one item with 0, 8 or 16 displayed shoppers', () => {
  const initial = commit(ready(), call);
  advanceTo(initial, 30_000, 'online');
  const stocked = stock(initial, 1);
  const results = ([0, 8, 16] as const).map((limit) => {
    const s = structuredClone(stocked);
    const queue = new CustomerQueue();
    for (const time of [30_000, 30_299, 30_300, 90_000]) {
      advanceTo(s, time, 'online');
      const d = queue.sample(
        {
          limit,
          shelf: Number(count(s.inventory, 'store.shelf')),
          effects: true,
          sale: s.store.sales?.at(-1),
          serviceMs: 300,
          serviceDuration: 300,
        },
        time / 1000,
        true,
      );
      if (time === 30_300 && limit) expect(d.buyer?.eventId).toBe('retail:61');
    }
    expect(rushView(s)).toMatchObject({
      potential: 200n,
      units: 1n,
      revenue: 40n,
      combo: 1,
      emptyMs: 59_700,
    });
    expect(s.wallet.coins - initial.wallet.coins).toBe(40n);
    return s;
  });
  expect(results[1]).toEqual(results[0]);
  expect(results[2]).toEqual(results[0]);
});

it('CF-P05.04 / SHOP-02 late restock loses unused demand and reload preserves the first sale', () => {
  let s = commit(ready(), call);
  advanceTo(s, 60_000, 'online');
  expect(rushView(s)).toMatchObject({ units: 0n, potential: 100n, emptyMs: 30_000 });
  s = stock(s, 3);
  advanceTo(s, 60_299, 'online');
  expect(s.stats.sold).toBe(60n);
  advanceTo(s, 60_300, 'online');
  s = reload(s);
  expect(count(s.inventory, 'store.shelf')).toBe(2n);
  expect(rushView(s)).toMatchObject({ units: 1n, revenue: 40n });
  advanceTo(s, 90_000, 'online');
  expect(rushView(s)).toMatchObject({ units: 3n, revenue: 120n, potential: 200n, emptyMs: 59_100 });
});

it('CF-P05.05 reconciles aggregate receipt runs despite chest spending and repeated report reads', () => {
  let s = commit(ready(), call);
  advanceTo(s, 30_000, 'online');
  const start = s.wallet.coins;
  const events = [];
  for (const time of [60_000, 90_000]) {
    s = stock(s, 100);
    if (time === 90_000)
      s = commit(s, { type: 'OpenSeedChest', targetId: storeId, payload: quoteChest(s, 1, '0') });
    events.push(...advanceTo(s, time, 'online'));
  }
  const sales = events.filter((e): e is Sale => e.type === 'RetailSaleRecorded');
  const units = sales.reduce((n, sale) => n + sale.qty, 0n);
  const revenue = sales.reduce((n, sale) => n + sale.total, 0n);
  expect([units, revenue, s.wallet.coins - start]).toEqual([200n, 8000n, 7880n]);
  const report = { hasReport: true, units, revenue, potential: 200n, combo: 50, emptyMs: 0 };
  expect(rushView(reload(s))).toMatchObject(report);
  const edited = structuredClone(s);
  edited.rush!.revenue--;
  expect(() => reload(edited)).toThrow();
  const wallet = structuredClone(s.wallet);
  const receipts = structuredClone(s.store.sales);
  s = reload(commit(s, close));
  expect(() => commit(s, close)).toThrow('STALE_STATE');
  expect(() => commit(s, call)).toThrow('STALE_STATE');
  for (let i = 0; i < 2; i++) expect(rushView(s)).toMatchObject({ ...report, phase: 'Idle', ticket: false });
  expect(s.wallet).toEqual(wallet);
  expect(s.store.sales).toEqual(receipts);
});

it('SIM-02 / MAP-05 keeps identical state with 5-second view resets, mid-Rush reload and no renderer', () => {
  const control = commit(stock(ready(), 100), call);
  let split = structuredClone(control);
  advanceTo(control, 95_000, 'online');
  for (let time = 5000; time <= 95_000; time += 5000) {
    advanceTo(split, time, 'online');
    const queue = new CustomerQueue(split.store.sales?.at(-1));
    const view = queue.sample(
      {
        limit: 8,
        effects: false,
        serviceMs: 300,
        sale: split.store.sales?.at(-1),
        shelf: Number(count(split.inventory, 'store.shelf')),
      },
      0,
      false,
    );
    expect(view.buyer).toBeUndefined();
    if (time === 45_000) split = reload(split);
  }
  expect(split).toEqual(control);
  expect(rushView(split)).toMatchObject({ units: 90n, revenue: 3600n, emptyMs: 33_000 });
});

it('offline service discounts work once and never stretches the real-time deadline', () => {
  const s = commit(stock(ready(), 100), call);
  const split = structuredClone(s);
  advanceTo(s, 180_000, 'offline');
  for (const time of [29_999, 30_000, 30_001, 63_201, 89_999, 90_000, 180_000])
    advanceTo(split, time, 'offline');
  expect(reload(split)).toEqual(s);
  expect(rushView(s)).toMatchObject({
    phase: 'Summary',
    units: 93n,
    potential: 140n,
    revenue: 3720n,
    remainingMs: 0,
  });
});

it('rejects edited ticket consumption, clocks and sale reports at save import', () => {
  const s = commit(stock(ready(), 12), call);
  advanceTo(s, 60_000, 'online');
  const file = exportSave(s, 60_000);
  for (const edit of [{ phase: 'Idle' }, { endUtc: 91_000 }, { units: '1' }, { revenue: '1' }, null]) {
    const data = JSON.parse(file);
    if (edit) Object.assign(data.save.rush, edit);
    else delete data.save.rush;
    expect(() => importSave(JSON.stringify(data))).toThrow();
  }
});

it('splits prices at UTC rollover and preserves fractional credit on a mid-Rush tier upgrade', () => {
  let s = commit(earlyStore(260_000), {
    type: 'PurchasePlot',
    targetId: 'plot:farm_home:0:1',
    payload: { price: '150' },
  });
  s = commit(s, { type: 'UpgradeStore', targetId: storeId, payload: { tier: 2, price: '200' } });
  s = commit(s, call);
  advanceTo(s, 290_000, 'online');
  s = stock(s, 30);
  advanceTo(s, 300_000, 'online');
  expect(rushView(s)).toMatchObject({ units: 25n, revenue: 1000n });
  const price = (40n * BigInt(s.family!.demand.carrot!)) / 10_000n;
  expect(price).toBeGreaterThan(40n);
  s = commit(s, { type: 'UpgradeStore', targetId: storeId, payload: { tier: 3, price: '800' } });
  s = stock(reload(s), 95);
  advanceTo(s, 300_149, 'online');
  expect(rushView(s).units).toBe(25n);
  advanceTo(s, 300_150, 'online');
  expect(s.store.sales?.at(-1)).toMatchObject({ period: '1', unitPrice: price });
  advanceTo(s, 350_000, 'online');
  const report = { units: 125n, revenue: 1000n + 100n * price, potential: 192n, emptyMs: 20_150 };
  expect(rushView(reload(s))).toMatchObject(report);
  s = stock(s, 2);
  advanceTo(s, 357_000, 'online');
  expect(rushView(reload(s))).toMatchObject(report);
});
