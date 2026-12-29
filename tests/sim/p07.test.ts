import { expect, it } from 'vitest';
import { familyBays } from '../../src/content/slices/familySlice';
import { advanceTo } from '../../src/sim/scheduler';
import { prepare } from '../../src/sim/commands';
import { storeId, fieldId } from '../../src/sim/newGame';
import { animalYield, feedQuote } from '../../src/sim/animals';
import { count, moveItems, receive, warehouseUsed } from '../../src/sim/inventory';
import { gate, fragments } from '../../src/sim/chests';
import { cargo, paidTypes, unlocked } from '../../src/sim/automation/orders';
import { bottleneck } from '../../src/sim/queries/bottleneck';
import { throughput } from '../../src/sim/queries/throughput';
import { exportSave, importSave } from '../../src/platform/saveTransfer';
import type { GameState } from '../../src/sim/state';
import { commit } from '../fixtures/p04';
import { gardens, gift, press, chicken, start, recipe, tools, tool } from '../fixtures/p07';

function reload(s: GameState) {
  const result = importSave(exportSave(s, s.header.simulatedThroughUtc));
  expect(result).toEqual(s);
  return result;
}
function run(s: GameState, ms: number, offline = false) {
  advanceTo(s, s.header.simulatedThroughUtc + ms, offline ? 'offline' : 'online');
  return s;
}
function fill(s: GameState) {
  const n = s.inventory.capacity - warehouseUsed(s.inventory);
  s.stats.harvested += n;
  s.family!.harvested.carrot! += n;
  receive(s.inventory, { sku: 'carrot', place: 'warehouse.free', owner: '', qty: n, sample: null });
}
function shelf(s: GameState, sku: string, n: number) {
  return commit(s, { type: 'StockShelf', targetId: storeId, payload: { sku, qty: String(n) } });
}
const producer = 'producer:1';
const give = (qty: string) =>
  ({ type: 'Restaurant', targetId: 'tut.restaurant', payload: { action: 'give', qty } }) as const;
it('CF-P07.01 · 7 + 1 escrow, cancellation at full, exactly one kit, discovery starts without export', () => {
  const s = reload(commit(gardens(), give('7')));
  expect(cargo(s)?.qty).toBe(7n);
  expect(s.operations!.kit).toBe(false);
  const order = { ...give('1'), expectedRevision: String(s.header.revision), commandId: 'last' };
  const result = prepare(s, order, 60000, true);
  if (!result.ok) throw Error(result.code);
  const won = reload(result.state);
  expect(won.operations?.kit).toBe(true);
  expect(won.family!.supplies.feed_basic).toBe(20n);
  expect(gate(won, 'wheat')).toBe(true);
  expect(fragments(won, 'wheat')).toBeUndefined();
  expect(won.orders).toEqual([]);
  expect(prepare(won, order, 60000, true)).toMatchObject({ replayed: true });
  expect(() => commit(won, give('1'))).toThrow();
  fill(s);
  const cancelled = reload(commit(s, { ...give('0'), payload: { action: 'cancel', qty: '0' } }));
  expect(count(cancelled.inventory, 'reclaim.pending')).toBe(7n);
  expect(count(reload(shelf(cancelled, 'carrot', 7)).inventory, 'reclaim.pending')).toBe(0n);
});
it('CF-P07.02/03 · no death or free cycle; real shop recovery, next-cycle premium and habitat', () => {
  let s = chicken();
  for (let i = 0; i < 20; i++) s = run(start(s, producer, 'egg'), 45000);
  expect(count(s.inventory, undefined, 'egg')).toBe(40n);
  expect(() => start(s, producer, 'egg')).toThrow();
  s = reload(run(s, 86400000, true));
  expect(s.operations!.units[0]?.completed).toBe(20n);
  const cash = s.wallet.coins;
  s = commit(s, { type: 'BuyFeed', targetId: 'feed_basic', payload: { qty: '2', price: '10' } });
  expect(s.wallet.coins).toBe(cash - 10n);
  s = start(s, producer, 'egg');
  s = commit(s, { type: 'UpgradeProducer', targetId: producer, payload: { habitat: true, price: '375' } });
  expect(s.operations!.units[0]!.batch?.habitat).toBe(0);
  expect(feedQuote(s, s.operations!.units[0]!, false)).toMatchObject({ standard: 2n, premium: 2n });
  expect(animalYield(2, 6n, true, 0, 0n)).toBe(15n);
  reload(s);
});
it('CF-P07.04/05/06 · only one consumer, move, next policy, full, reload twice, clear once', () => {
  let s = press(press(), 1);
  s = start(s);
  expect(() => start(s, 'producer:2')).toThrow();
  expect(() =>
    commit(s, { type: 'ConfigureProducer', targetId: producer, payload: recipe('bread') }),
  ).toThrow();
  expect(() => commit(s, { type: 'MoveProducer', targetId: producer, payload: { site: '' } })).toThrow();
  s = commit(run(s, 15000), { type: 'MoveProducer', targetId: producer, payload: { site: familyBays[3]! } });
  s = commit(s, {
    type: 'ConfigureProducer',
    targetId: producer,
    payload: { ...recipe(), enabled: false, repeat: false },
  });
  fill(s);
  s = reload(reload(run(reload(s), 15000)));
  expect(count(s.inventory, 'machine.pendingOutput')).toBe(1n);
  s = reload(shelf(s, 'carrot', 1));
  expect(count(s.inventory, 'warehouse.free', 'apple_juice')).toBe(1n);
  expect(s.operations!.units[0]).toMatchObject({ used: 3n, made: 1n, starts: 1n });
  s = commit(s, { type: 'MoveProducer', targetId: producer, payload: { site: '' } });
  s = reload(commit(s, { type: 'MoveProducer', targetId: producer, payload: { site: familyBays[5]! } }));
  expect(s.operations!.units[0]!.enabled).toBe(false);
});
const policy = {
  type: 'FieldPolicy',
  targetId: fieldId,
  payload: { water: true, plant: 'carrot', harvest: true },
} as const;
it('CF-P07.07/08/09 · no retrospective watering, zero-cost exact cycle, no substitution, blocked route', () => {
  let s = tools();
  s = commit(s, { type: 'Plant', targetId: fieldId, payload: { cropId: 'carrot' } });
  const active = run(s, 5000).fields[0]!.crop;
  s = commit(s, policy);
  expect(s.fields[0]!.crop).toEqual(active);
  const manual = { type: 'Harvest', targetId: fieldId, payload: { cycleId: 'cycle:1' } } as const;
  expect(() => commit(s, manual, 75000)).toThrow();
  s = reload(run(s, 10000));
  expect(s.fields[0]!.crop).toMatchObject({ watered: true, cycleId: 'cycle:2', progressQ: 15000000n });
  expect(s.fields[0]!.rng.draws).toBe(17n);
  expect(s.stats.cycles).toBe(304n);
  expect(() => commit(s, { ...policy, payload: { ...policy.payload, plant: 'galaxy_fruit' } })).toThrow();
  s = commit(s, { ...policy, payload: { ...policy.payload, plant: 'wheat' } });
  s.wallet.lifetimeSpending += s.wallet.coins;
  s.wallet.coins = 0n;
  run(s, 13500);
  expect(s.fields[0]!.crop.kind).toBe('empty');
  expect(s.family!.chest.rng.draws).toBe(gardens().family!.chest.rng.draws);
  s = commit(s, policy);
  expect(s.fields[0]!.crop.kind).toBe('growing');
  fill(s);
  reload(run(s, 14000));
  expect(s.fields[0]!.crop.kind).toBe('ripe');
});
it('CF-P07.12 · mixed tractor selection preserves individual results and the Lucky watermark', () => {
  let s = tools();
  s = run(commit(s, { type: 'Plant', targetId: fieldId, payload: { cropId: 'carrot' } }), 15000);
  s = commit(s, { type: 'Plant', targetId: s.fields[1]!.id, payload: { cropId: 'carrot' } });
  const order = {
    type: 'BulkHarvest',
    targetId: storeId,
    payload: {
      rows: s.fields
        .slice(0, 2)
        .map((f) => ({ id: f.id, cycle: f.crop.kind === 'empty' ? '' : f.crop.cycleId })),
    },
  } as const;
  s = reload(commit(s, order));
  expect(s.operations!.bulk.map((r) => r.result)).toEqual(['Harvested', 'Not ready']);
  expect(commit(s, order).stats).toEqual(s.stats);
});
it('CF-P07.14 · selling gift never pays a grant, recovery via the permanent Apple right', () => {
  let s = gift();
  expect(paidTypes(s)).toBe(1);
  s = commit(s, { type: 'ReleaseApples', targetId: 'apple', payload: { confirmed: true } });
  s = reload(run(shelf(s, 'apple', 3), 9000));
  expect(() => commit(s, { type: 'ClaimApple', targetId: 'apple', payload: {} })).toThrow();
  s = press(s);
  expect(() => start(s)).toThrow();
  s = commit(s, { type: 'Plant', targetId: s.fields[2]!.id, payload: { cropId: 'apple' } });
  run(s, 120000);
  s = commit(s, { type: 'Harvest', targetId: s.fields[2]!.id, payload: { cycleId: 'cycle:1' } });
  reload(start(s));
});
it('CF-P07.15/16 · fixed potential vs real blocked rate, shelf evidence and cooldown', () => {
  let s = run(start(press()), 60000);
  const actual = throughput(s);
  expect(actual.production).toBe(1000n);
  run(s, 60000);
  expect(throughput(s)).toMatchObject({ potential: actual.potential, production: 0n });
  fill(s);
  s = shelf(s, 'carrot', 100);
  expect(bottleneck(s)?.target).toBe('store');
  expect(throughput(s).eta).toBeUndefined();
});
it('CF-P07.10/11 · protects locked, reserved and escrow, stock priority, fixed UTC budget survives split offline', () => {
  let s = tools(press(chicken()));
  s = run(start(s, 'producer:2'), 30000);
  s = run(start(s, producer, 'egg'), 45000);
  s = run(shelf(shelf(s, 'egg', 1), 'apple_juice', 1), 6000);
  expect(paidTypes(s)).toBe(3);
  s = tool(tool(s, 'auto_stocker'), 'auto_feeder');
  s = commit(s, { type: 'KeepStock', targetId: 'feed_basic', payload: { qty: '18' } });
  s = commit(s, { type: 'ConfigureProducer', targetId: producer, payload: recipe('egg') });
  const carrots = s.inventory.stacks.find((i) => i.sku === 'carrot')!;
  moveItems(s.inventory, carrots, { place: 'warehouse.locked', owner: 'player' }, 1n, 'Lock');
  s = commit(s, { type: 'StockPolicy', targetId: storeId, payload: { active: true, priority: ['egg'] } });
  expect(s.inventory.stacks.find((i) => i.place === 'store.shelf')?.sku).toBe('egg');
  s = commit(s, { type: 'FeedBudget', targetId: storeId, payload: { active: true, cap: '5', hold: '300' } });
  const split = structuredClone(s);
  run(s, 7200000, true);
  for (let i = 0; i < 80; i++) run(split, 90000, true);
  expect(s).toEqual(split);
  expect(s.family!.supplies.feed_basic).toBe(18n);
  expect(count(s.inventory, 'warehouse.locked')).toBe(1n);
  expect(s.operations!.budget.spent).toBe(5n);
  reload(s);
  expect(unlocked(s, 'bee')).toBe(false);
});
