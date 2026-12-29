import { describe, expect, it } from 'vitest';
import { balance, getCrop } from '../../src/content/catalog';
import { district, frontier } from '../../src/content/world';
import { exportSave, importSave } from '../../src/platform/saveTransfer';
import { accessible, quotePlacement, quotePlot } from '../../src/sim/building/land';
import { quoteChest } from '../../src/sim/chests';
import { prepare, type Command } from '../../src/sim/commands';
import { count, receive, warehouseUsed } from '../../src/sim/inventory';
import { newGame, firstPlot, fieldId, storeId } from '../../src/sim/newGame';
import { advanceTo } from '../../src/sim/scheduler';
import type { GameState } from '../../src/sim/state';
import { F00_NEW, F21_HUGE_NUMBERS } from '../fixtures/foundation';

const second = 'plot:farm_home:0:1';
const third = 'plot:farm_home:1:0';
const buy = (targetId = second, price = '150') => ({
  type: 'PurchasePlot' as const, targetId, payload: { price },
});
const sow = (targetId: string, cropId: string) => ({
  type: 'Plant' as const, targetId, payload: { cropId },
});
const stock = (qty: bigint) => ({
  type: 'StockShelf' as const, targetId: storeId, payload: { sku: 'carrot', qty: String(qty) },
});
const reload = (s: GameState) => importSave(exportSave(s, s.header.simulatedThroughUtc));

type Intent<C> = C extends Command ? Omit<C, 'commandId' | 'expectedRevision'> : never;
type Action = Intent<Command>;
function command(s: GameState, action: Action): Command {
  return { ...action, commandId: 'land-' + s.header.revision, expectedRevision: String(s.header.revision) };
}
function apply(s: GameState, action: Action) {
  const result = prepare(s, command(s, action), s.header.simulatedThroughUtc, true);
  if (!result.ok) throw Error(action.type + ' ' + result.code);
  return result.state;
}
function reject(s: GameState, action: Action, code: string) {
  const before = structuredClone(s);
  expect(prepare(s, command(s, action), s.header.simulatedThroughUtc, true)).toMatchObject({ ok: false, code });
  expect(s).toEqual(before);
}
function tick(s: GameState, ms: number) {
  advanceTo(s, s.header.simulatedThroughUtc + ms, 'online');
}
function fillWarehouse(s: GameState) {
  const qty = s.inventory.capacity - warehouseUsed(s.inventory);
  receive(s.inventory, { place: 'warehouse.free', sku: 'carrot', qty, owner: '', sample: null });
  s.stats.harvested += qty;
  s.family!.harvested.carrot = (s.family!.harvested.carrot ?? 0n) + qty;
}

describe('Family ownership, building and production', () => {
  it.each([0, 1])('CF-P04.01 F57 seed word %i reaches 12, then 36 only on the Mixed map', (word) => {
    let s = newGame('land', 'Garden', 0, [word, 2, 3, 4]);
    s.wallet.coins = s.wallet.lifetimeGiftCoins = 100000n;
    const variant = s.world.maps.farm_home!.variant!;
    const d = district('family', 'farm_home', variant);
    const mixed = district('growing', 'farm_home', variant);
    reject(s, buy('plot:farm_home:1:1'), 'INVALID_PLOT');
    for (let i = 1; i < 12; i++) {
      const choices = [...frontier(d, s.world.maps.farm_home!.ownedPlotIds).keys()];
      const price = balance.land.homePriceByOrdinal[i]!;
      for (const target of choices) expect(quotePlot(s, target)).toMatchObject({ price, ordinal: i + 1 });
      const target = choices.at(word ? 0 : -1)!;
      s = apply(s, buy(target, price));
      expect(s.world.maps.farm_home!.placements[target]).toBeUndefined();
      s = apply(s, { type: 'PlaceBuilding', targetId: target, payload: { building: 'field', plot: target } });
    }
    const home = s.world.maps.farm_home!;
    expect(home.ownedPlotIds).toHaveLength(12);
    expect(s.wallet.lifetimeSpending).toBe(33750n);
    expect(new Set(Object.values(home.placements)).size).toBe(12);
    expect(s.rng.allocator.draws).toBe(60n);
    const next = [...frontier(mixed, home.ownedPlotIds).keys()];
    expect(next.length).toBeGreaterThan(1);
    for (const id of next) reject(s, buy(id, '25000'), 'INVALID_PLOT');
    reject(s, buy('plot:ranch:0:1'), 'INVALID_PLOT');

    // Quote-only F57 topology. This fixture does not perform a business expansion.
    const fixture = structuredClone(s);
    fixture.world.businessStage = 'growing';
    fixture.store.tier = 4;
    const area = fixture.world.maps.farm_home!;
    area.kind = 'mixed';
    area.bounds = [mixed.width, mixed.height];
    for (const id of next) expect(quotePlot(fixture, id)).toMatchObject({ ordinal: 13, price: '25000' });
    while (area.ownedPlotIds.length < 36) {
      const id = [...frontier(mixed, area.ownedPlotIds).keys()][0]!;
      expect(quotePlot(fixture, id).price).toBe(balance.land.homePriceByOrdinal[area.ownedPlotIds.length]);
      area.ownedPlotIds.push(id);
    }
    expect(frontier(mixed, area.ownedPlotIds).size).toBe(0);
    for (const { id } of s.fields) s = apply(s, sow(id, 'carrot'));
    tick(s, 15000);
    expect(s.fields.every((f) => f.crop.kind === 'ripe')).toBe(true);
    const ripe = reload(s);
    for (const { id, crop } of ripe.fields) {
      if (crop.kind !== 'ripe') throw Error('Missing ripe cycle');
      s = apply(s, { type: 'Harvest', targetId: id, payload: { cycleId: crop.cycleId } });
    }
    expect(count(s.inventory)).toBe(s.stats.harvested);
    expect(s.fields.every((f) => f.rng.draws >= 17n && f.crop.kind === 'empty')).toBe(true);
    expect(reload(s)).toEqual(s);
  });

  it('CF-P04.02 CMD-02 previews, rejects stale funds and double-clicks without a second debit', () => {
    const s = F00_NEW();
    s.wallet.coins = s.wallet.lifetimeGiftCoins = 150n;
    expect(quotePlot(s, second)).toMatchObject({ predecessor: firstPlot, after: 0n, price: '150' });
    const request = command(s, buy());
    s.wallet.coins = s.wallet.lifetimeGiftCoins = 149n;
    reject(s, buy(), 'NOT_ENOUGH_MONEY');
    s.wallet.coins = s.wallet.lifetimeGiftCoins = 150n;
    reject(s, buy(second, '149'), 'STALE_STATE');
    const committed = apply(s, buy());
    expect(committed.wallet.coins).toBe(0n);
    expect(prepare(committed, request, 0, true)).toMatchObject({ replayed: true, state: committed });
    expect(prepare(committed, { ...request, commandId: 'competitor', targetId: third }, 0, true))
      .toMatchObject({ code: 'STALE_STATE' });
    reject(committed, buy(), 'INVALID_PLOT');
    expect(committed.wallet.lifetimeSpending).toBe(150n);
    expect(committed.world.maps.farm_home!.ownedPlotIds).toEqual([firstPlot, second]);
  });

  it('F57 ranch topology prices its own next ordinal and never recharges the six grants', () => {
    const s = F21_HUGE_NUMBERS();
    // Isolated geography, no gameplay route to Empire or new map unlock.
    const ranch = district('empire', 'ranch', 'willow');
    s.world.businessStage = 'empire';
    s.store.tier = 6;
    const ordered = ranch.sites.filter((p) => p.type === 'plot').map((p) => p.id).sort();
    const granted = ordered.slice(0, 6);
    s.world.maps.ranch = {
      kind: 'animal', bounds: [ranch.width, ranch.height], layoutRevision: 0n, layoutVersion: 2,
      ownedPlotIds: granted, placements: {}, serviceBayAssignments: {},
    };
    expect(() => quotePlot(s, granted[0]!)).toThrow('INVALID_PLOT');
    expect(quotePlot(s, ordered[6]!)).toMatchObject({ ordinal: 7, price: '50000' });
    for (const id of ordered.slice(6)) {
      expect(quotePlot(s, id).price).toBe(balance.land.ranchPriceByOrdinal[granted.length]);
      granted.push(id);
    }
    expect(frontier(ranch, granted).size).toBe(0);
    expect(s.world.maps.farm_home!.ownedPlotIds).toEqual([firstPlot]);
    expect(s.wallet.lifetimeSpending).toBe(0n);
  });

  it('CF-P04.03 BUILD-01/03 preserves growing, pending and packed identities through reload', () => {
    let s = apply(apply(F21_HUGE_NUMBERS(), buy()), sow(fieldId, 'carrot'));
    const wallet = structuredClone(s.wallet);
    tick(s, 7200);
    const move = { type: 'MoveBuilding', targetId: fieldId, payload: { plot: second } } as const;
    const pack = { type: 'PackBuilding', targetId: fieldId, payload: { plot: second } } as const;
    const before = structuredClone(s);
    expect(quotePlacement(s, move)).toMatchObject({ from: firstPlot, to: second, price: 0n });
    expect(s).toEqual(before);
    s = apply(s, move);
    expect(s.fields).toEqual(before.fields);
    expect(s.rng).toEqual(before.rng);
    expect(s.world.maps.farm_home!.placements).toEqual({ [second]: fieldId });
    reject(s, pack, 'BUSY_FIELD');
    reject(s, move, 'OCCUPIED');
    tick(s, 7800);
    reject(s, pack, 'BUSY_FIELD');
    fillWarehouse(s);
    const cycle = { targetId: fieldId, payload: { cycleId: 'cycle:1' } };
    s = apply(s, { type: 'Harvest', ...cycle });
    reject(s, pack, 'BUSY_FIELD');
    expect(count(s.inventory, 'field.pendingOutput')).toBeGreaterThan(0n);
    const pending = structuredClone(s);
    s = reload(apply(s, { ...move, payload: { plot: firstPlot } }));
    expect(s.inventory).toEqual(pending.inventory);
    expect(s.fields).toEqual(pending.fields);
    expect(s.grants.golden).toBe(false);
    s = apply(s, stock(10n));
    s = apply(s, { type: 'CollectPending', ...cycle });
    const idle = structuredClone(s.fields);
    s = reload(apply(s, { ...pack, payload: { plot: firstPlot } }));
    expect(s.world.maps.farm_home!.placements).toEqual({});
    reject(s, move, 'INVALID_TARGET');
    reject(s, sow(fieldId, 'carrot'), 'INVALID_TARGET');
    reject(s, { type: 'PlaceBuilding', targetId: second, payload: { plot: second, building: 'field' } }, 'USE_STORED');
    const restore = { ...move, type: 'PlaceStoredBuilding' } as const;
    s = reload(apply(s, restore));
    reject(s, restore, 'OCCUPIED');
    expect(s.wallet).toEqual(wallet);
    expect(s.fields).toEqual(idle);
    expect(s.rng).toEqual(before.rng);
  });

  it('CF-P04.04 invalid footprint, last approach, overlap and cancellation are non-mutating', () => {
    const s = apply(F21_HUGE_NUMBERS(), buy());
    const original = structuredClone(s);
    const wanted = { type: 'PlaceBuilding', targetId: second, payload: { building: 'field', plot: second } } as const;
    for (const targetId of [third, 'storeServiceLot', 'plot:ranch:0:0', 'plot:farm_home:4:5'])
      reject(s, { ...wanted, targetId, payload: { ...wanted.payload, plot: targetId } }, 'INVALID_PLOT');
    reject(s, { ...wanted, targetId: firstPlot, payload: { ...wanted.payload, plot: firstPlot } }, 'OCCUPIED');
    const map = district('family', 'farm_home', 'orchard');
    const bed = map.sites.find((p) => p.id === second)!;
    map.blocks.push({ ...bed.entry, w: 1, h: 1 });
    expect(() => accessible(map)).toThrow('PATH_BLOCKED');
    expect(quotePlacement(s, wanted)).toMatchObject({ to: second, price: 0n, after: s.wallet.coins });
    expect(s).toEqual(original);
    const placed = apply(s, wanted);
    reject(placed, wanted, 'OCCUPIED');
    expect(placed.fields).toHaveLength(2);
  });
});

// Play the ordinary starter loop. No gift coins, phase flags or test-only grants.
function plantedOrchard() {
  let s = F00_NEW();
  for (let n = 1; n <= 3; n++) {
    s = apply(s, sow(fieldId, 'carrot'));
    tick(s, 15000);
    s = apply(s, { type: 'Harvest', targetId: fieldId, payload: { cycleId: 'cycle:' + n } });
    s = apply(s, stock(count(s.inventory, 'warehouse.free', 'carrot')));
    tick(s, 25000);
  }
  expect(s.wallet.lifetimeGiftCoins).toBe(0n);
  s = apply(s, buy());
  s = apply(s, { type: 'PlaceBuilding', targetId: second, payload: { building: 'orchard', plot: second } });
  const tree = s.world.maps.farm_home!.placements[second]!;
  reject(s, sow(tree, 'apple'), 'INVALID_CROP');
  s = apply(s, { type: 'UpgradeStore', targetId: storeId, payload: { tier: 2, price: '200' } });
  s = apply(s, { type: 'ClaimApple', targetId: 'apple', payload: {} });
  reject(s, sow(fieldId, 'apple'), 'INVALID_CROP');
  reject(s, sow(tree, 'carrot'), 'INVALID_CROP');
  reject(s, sow(fieldId, 'wheat'), 'INVALID_CROP');
  return reload(apply(s, sow(tree, 'apple')));
}

it('CF-P04.06 FARM-01 one orchard, fresh fruit snapshots, no Wheat or repeated awards', () => {
  expect(getCrop('wheat')).toMatchObject({ cycleSeconds: 30, baseYield: 6, salePrice: 50, unlock: 'tut.restaurant complete' });
  let s = plantedOrchard();
  const tree = s.fields[1]!;
  expect(tree.crop).toMatchObject({
    cropId: 'apple', kind: 'growing', yieldSnapshot: 6n, requiredQ: 1200000000n, cycleId: 'cycle:4',
  });
  const wallet = structuredClone(s.wallet);
  const reap = { type: 'Harvest', targetId: tree.id, payload: { cycleId: 'cycle:4' } } as const;
  const mastery = s.family!.mastery.carrot;
  tick(s, 119999);
  reject(s, reap, 'NOT_READY');
  tick(s, 1);
  const request = command(s, reap);
  s = reload(apply(s, reap));
  expect(s.fields).toHaveLength(2);
  expect(s.fields[1]!.id).toBe(tree.id);
  expect(s.fields[1]!.crop).toMatchObject({
    cropId: 'apple', kind: 'growing', yieldSnapshot: 6n, progressQ: 0n, cycleId: 'cycle:5',
  });
  expect(s.grants.golden).toBe(true);
  expect(count(s.inventory, undefined, 'apple')).toBe(3n + s.family!.harvested.apple!);
  expect(s.family!.mastery.apple).toBeGreaterThan(0n);
  expect(s.family!.mastery.carrot).toBe(mastery);
  expect(s.family!.chest.sequence).toBe(0n);
  expect(prepare(s, request, s.header.simulatedThroughUtc, true)).toMatchObject({ replayed: true, state: s });
  reject(s, reap, 'STALE_STATE');
  const cancel = { type: 'CancelCrop', targetId: tree.id, payload: { cycleId: 'cycle:5', confirmed: false } } as const;
  reject(s, cancel, 'INVALID_COMMAND');
  const discarded = apply(s, { ...cancel, payload: { ...cancel.payload, confirmed: true } });
  expect(discarded.fields[1]!.crop.kind).toBe('empty');
  const next = reload(apply(discarded, sow(tree.id, 'apple')));
  expect(next.fields[1]!.crop).toMatchObject({ cycleId: 'cycle:6', progressQ: 0n });
  expect(next.wallet).toEqual(wallet);
  expect(next.family!.rights).toEqual(s.family!.rights);
  expect(next.inventory).toEqual(s.inventory);
});

it('P04.03/.12 rejects ambiguous ownership, impossible crop snapshots and duplicated live cycles', () => {
  const orchard = apply(plantedOrchard(), sow(fieldId, 'carrot'));
  const rejectEdit = (edit: (s: GameState) => void) => {
    const bad = structuredClone(orchard);
    edit(bad);
    expect(() => exportSave(bad, bad.header.simulatedThroughUtc)).toThrow();
  };
  rejectEdit((s) => { delete s.world.maps.farm_home!.placements[second]; });
  rejectEdit((s) => { s.world.maps.farm_home!.placements[second] = fieldId; });
  rejectEdit((s) => { s.fields[1]!.building = 'field'; });
  rejectEdit((s) => { s.fields[1]!.id = storeId; });
  rejectEdit((s) => { s.fields[1]!.rng.draws = 0n; });
  rejectEdit((s) => { s.fields[1]!.crop = s.fields[0]!.crop; });
  for (const bad of [{ cycleId: 'cycle:5' }, { requiredQ: 1n }, { yieldSnapshot: 60n }])
    rejectEdit((s) => Object.assign(s.fields[1]!.crop, bad));
  expect(reload(orchard)).toEqual(orchard);
});

it('INV-03 partial Apple transfers start one new fruit cycle only after the last item clears', () => {
  let s = plantedOrchard();
  fillWarehouse(s);
  const tree = s.fields[1]!;
  const crop = { targetId: tree.id, payload: { cycleId: 'cycle:4' } };
  tick(s, 120000);
  s = reload(apply(s, { ...crop, type: 'Harvest' }));
  expect(s.fields[1]!.crop).toMatchObject({ kind: 'output_blocked', cropId: 'apple' });
  const before = structuredClone(s);
  const pending = count(s.inventory, 'field.pendingOutput', 'apple');
  expect(pending).toBeGreaterThan(1n);
  const collect = { ...crop, type: 'CollectPending' } as const;
  reject(s, collect, 'CAPACITY_FULL');
  s = reload(apply(apply(s, stock(1n)), collect));
  expect(count(s.inventory, 'field.pendingOutput', 'apple')).toBe(pending - 1n);
  expect(s.fields[1]!.crop.kind).toBe('output_blocked');
  expect(s.header.sequence).toBe(4n);
  tick(s, 120000);
  expect(s.fields[1]!.crop.kind).toBe('output_blocked');
  s = reload(apply(apply(s, stock(pending - 1n)), collect));
  expect(count(s.inventory, 'field.pendingOutput')).toBe(0n);
  expect(s.fields[1]!.crop).toMatchObject({ kind: 'growing', cycleId: 'cycle:5', progressQ: 0n, cropId: 'apple' });
  expect(s.fields[1]!.rng).toEqual(before.fields[1]!.rng);
  expect(s.stats.harvested).toBe(before.stats.harvested);
  expect(s.stats.masteryXp).toBe(before.stats.masteryXp);
  expect(count(s.inventory, undefined, 'apple')).toBe(count(before.inventory, undefined, 'apple'));
  reject(s, collect, 'STALE_STATE');
});

it('CF-P04.06 paid fragments affect the next fruit cycle only, independently of mastery', () => {
  let s = plantedOrchard();
  const treeId = s.fields[1]!.id;
  // Leave the first fruit on the tree. Earn three orders from actual checkout.
  for (let n = 0; s.wallet.coins < 3240n && n < 30; n++) {
    s = apply(s, sow(fieldId, 'carrot'));
    tick(s, 15000);
    s = apply(s, {
      type: 'Harvest', targetId: fieldId, payload: { cycleId: 'cycle:' + s.header.sequence },
    });
    s = apply(s, stock(count(s.inventory, 'warehouse.free', 'carrot')));
    tick(s, 25000);
  }
  expect(s.wallet.coins).toBeGreaterThanOrEqual(3240n);
  const ripe = structuredClone(s.fields[1]);
  expect(ripe!.crop).toMatchObject({ kind: 'ripe', cycleId: 'cycle:4', snapshot: { seedLevel: 1 } });
  const before = structuredClone(s.stats);
  for (let n = 1; n <= 3; n++) {
    s = reload(apply(s, { type: 'OpenSeedChest', targetId: storeId, payload: quoteChest(s, 10, '0') }));
    s = apply(s, { type: 'AcknowledgeChest', targetId: storeId, payload: { sequence: String(n) } });
  }
  expect(s.family!.rights.apple).toBe(2n);
  expect(s.fields[1]).toEqual(ripe);
  expect(s.stats).toEqual(before);
  s = reload(apply(s, { type: 'Harvest', targetId: treeId, payload: { cycleId: 'cycle:4' } }));
  expect(s.fields[1]!.crop).toMatchObject({
    cropId: 'apple', kind: 'growing', snapshot: { seedLevel: 2 }, requiredQ: 1152000000n, progressQ: 0n,
  });
});
