import { expect, it } from 'vitest';
import { balance } from '../../src/content/catalog';
import { district, familyMap, frontier } from '../../src/content/world';
import { exportSave, importSave } from '../../src/platform/saveTransfer';
import { prepare } from '../../src/sim/commands';
import { count, receive } from '../../src/sim/inventory';
import { offers } from '../../src/sim/market';
import { megaView, megaTotals, validateMega } from '../../src/sim/mega';
import { mutationFor, saleValue } from '../../src/sim/mega/model';
import { advanceTo } from '../../src/sim/scheduler';
import type { GameState } from '../../src/sim/state';
import { commit, earlyStore, fullFarm } from '../fixtures/p04';

const start = 900000;
const targetId = 'mega:farm_home';
const sow = { type: 'SowMega', targetId, payload: { sequence: '0' } } as const;
const payload = { megaCycleId: targetId + ':1' };
const harvest = { type: 'HarvestMega', targetId, payload } as const;
const water = { type: 'WaterMega', targetId, payload } as const;
const fertilize = { type: 'FertilizeMega', targetId, payload } as const;
const sell = { type: 'ResolveMega', targetId, payload: { ...payload, choice: 'sell' } } as const;
const display = { type: 'ResolveMega', targetId, payload: { ...payload, choice: 'showcase' } } as const;
const reload = (s: GameState) => importSave(exportSave(s, s.header.simulatedThroughUtc));

function growing() {
  const farm = earlyStore(start);
  const plot = frontier(familyMap, farm.world.maps.farm_home!.ownedPlotIds).keys().next().value!;
  const ready = commit(farm, {
    type: 'PurchasePlot',
    targetId: plot,
    payload: { price: balance.land.homePriceByOrdinal[1]! },
  });
  return commit(ready, sow);
}

// F03_MEGA_PENDING via clock and a committed harvest, no injected price/roll.
function pending() {
  return commit(growing(), harvest, start + 420000);
}

function buy(s: GameState, id: 'mega_seed' | 'fertilizer_basic') {
  for (let i = 0; i < 20; i++) {
    const offer = offers(s).find((row) => row.id === id && row.left);
    if (offer)
      return commit(s, {
        type: 'BuySupply',
        targetId: id,
        payload: { price: String(offer.price), period: offer.period, qty: '1' },
      });
    advanceTo(s, s.header.simulatedThroughUtc + 300000, 'online');
  }
  throw Error('No supply offer in fixture');
}

it('CF-P05.06 one outside-grid landmark survives Family, Mixed and Crop stage projections', () => {
  const farm = fullFarm(start);
  const home = farm.world.maps.farm_home!;
  expect(home.ownedPlotIds).toHaveLength(12);
  const growing = commit(farm, sow);
  expect(growing.world).toEqual(farm.world);
  expect(growing.fields).toEqual(farm.fields);
  expect(growing.rng.allocator.draws).toBe(farm.rng.allocator.draws + 4n);
  advanceTo(growing, start + 253657, 'online');
  const lifted = commit(growing, harvest, start + 420000);
  // Projection fixture only. No expansion command or future-stage import.
  for (const state of [growing, lifted]) {
    const projected = structuredClone(state);
    for (const [stage, kind, capacity] of [
      ['family', 'family', 12],
      ['growing', 'mixed', 36],
      ['empire', 'crop', 36],
    ] as const) {
      projected.world.businessStage = stage;
      projected.world.maps.farm_home!.kind = kind;
      const map = district(stage, 'farm_home', 'willow');
      expect(map.sites.filter((site) => site.type === 'plot')).toHaveLength(capacity);
      expect(map.sites.filter((site) => site.id === 'mega')).toHaveLength(1);
      validateMega(projected);
      expect(megaView(projected).id).toBe(targetId);
      expect(projected.mega).toEqual(state.mega);
      expect(projected.fields).toEqual(state.fields);
    }
    advanceTo(projected, start + 600000, 'online');
    advanceTo(state, start + 600000, 'online');
    expect(projected.mega).toEqual(state.mega);
  }
});

it('CF-P05.07 free after second plot + sale, exactly seven minutes without care, no automatic lift', () => {
  const first = earlyStore(start);
  expect(() => commit(first, sow)).toThrow('LOCKED');
  const s = growing();
  expect(megaView(s)).toMatchObject({
    phase: 'Growing',
    remainingMs: 420000,
    weightGram: 1000n,
    badges: [1],
  });
  expect(s.wallet.lifetimeSpending).toBe(BigInt(balance.land.homePriceByOrdinal[1]!));
  expect(() => commit(s, sow)).toThrow('STALE_STATE');
  expect(() => commit(s, harvest, start + 419999)).toThrow('NOT_READY');
  advanceTo(s, start + 419999, 'online');
  expect(megaView(s)).toMatchObject({ weightGram: 99999n, remainingMs: 1 });
  advanceTo(s, start + 420000, 'online');
  expect(megaView(reload(s))).toMatchObject({
    phase: 'Liftable',
    weightGram: 100000n,
    pending: undefined,
    recordGram: 0n,
  });
  advanceTo(s, start + 840000, 'online');
  expect(megaView(s)).toMatchObject({ phase: 'Liftable', weightGram: 200000n });
});

it('SIM-02 work, RNG and fractional grams match across chunking and reload at 70% offline productivity', () => {
  const s = growing();
  let split = structuredClone(s);
  advanceTo(s, start + 600003, 'offline');
  for (const dt of [1, 173128, 599999, 600000, 600003]) {
    advanceTo(split, start + dt, 'offline');
    split = reload(split);
    if (dt === 599999) expect(megaView(split).phase).toBe('Growing');
    if (dt === 600000) expect(megaView(split)).toMatchObject({ phase: 'Liftable', weightGram: 100000n });
  }
  expect(split).toEqual(s);
});

it('CF-P05.08 / MEGA-03 ordinary goods only, explicit confirmation, quote and availability revalidated', () => {
  let s = growing();
  const quote = megaView(s).feed.find((row) => row.sku === 'carrot')!;
  expect(quote).toMatchObject({ available: 400n, grams: 200n });
  const feed = {
    type: 'FeedMega',
    targetId,
    payload: { ...payload, sku: 'carrot', unitPrice: String(quote.unitPrice), qty: '400', confirmed: true },
  } as const;
  expect(() => commit(s, { ...feed, payload: { ...feed.payload, confirmed: false } })).toThrow(
    'INVALID_COMMAND',
  );
  expect(() => commit(s, { ...feed, payload: { ...feed.payload, unitPrice: '99999' } })).toThrow(
    'STALE_STATE',
  );
  expect(() => commit(s, { ...feed, payload: { ...feed.payload, qty: '401' } })).toThrow('NOT_ENOUGH_ITEMS');
  advanceTo(s, start + 90000, 'online');
  s = reload(commit(s, feed));
  expect(count(s.inventory, 'warehouse.free', 'carrot')).toBe(0n);
  expect(megaView(s)).toMatchObject({
    phase: 'Growing',
    weightGram: 102214n,
    remainingMs: 330000,
    fed: { carrot: 400n },
  });
  expect(() => commit(s, harvest)).toThrow('NOT_READY');
  // Negative ownership fixture, outside the Family import surface.
  for (const place of [
    'warehouse.locked',
    'warehouse.reserved',
    'order.escrow',
    'collection.protected',
    'store.shelf',
  ] as const)
    receive(s.inventory, {
      place,
      owner: place === 'store.shelf' ? s.store.id : 'other',
      sku: 'carrot',
      qty: 1n,
      sample: null,
    });
  receive(s.inventory, {
    place: 'warehouse.free',
    owner: '',
    sku: 'carrot',
    qty: 1n,
    sample: { id: 'rare', grams: 170, size: 'large', golden: false, double: false },
  });
  const before = structuredClone(s);
  expect(megaView(s).feed).toEqual([]);
  expect(() => commit(s, { ...feed, payload: { ...feed.payload, qty: '1' } })).toThrow('NOT_ENOUGH_ITEMS');
  expect(s).toEqual(before);
});

it('water uses a real 60-second cooldown, including offline intervals, and adds 15 seconds per use', () => {
  let s = commit(growing(), water);
  expect(megaView(s)).toMatchObject({ waterMs: 60000, remainingMs: 405000 });
  expect(() => commit(s, water, start + 59999)).toThrow('COOLDOWN');
  advanceTo(s, start + 60000, 'offline');
  s = reload(commit(s, water));
  expect(megaView(s).remainingMs).toBe(348000);
  advanceTo(s, start + 408000, 'online');
  expect(megaView(s)).toMatchObject({ phase: 'Liftable', weightGram: 100000n });
});

it('fertilizer needs a paid input, consumes at most five, shifts only clear Golden by 200 bps each', () => {
  let s = growing();
  expect(() => commit(s, fertilize)).toThrow('NOT_ENOUGH_ITEMS');
  for (let i = 1; i <= 5; i++) {
    s = reload(commit(buy(s, 'fertilizer_basic'), fertilize));
    expect(megaView(s)).toMatchObject({ fertilizerCount: i, fertilizer: 0n });
    expect(mutationFor(100 + 200 * i - 1, i)).toBe('golden');
    expect(mutationFor(100 + 200 * i, i)).toBe('none');
  }
  s = buy(s, 'fertilizer_basic');
  expect(() => commit(s, fertilize)).toThrow('LIMIT_REACHED');
  expect(megaView(s).fertilizer).toBe(1n);
  expect(megaTotals(s).fertilizer).toBe(5n);
  const p = megaView(reload(commit(s, harvest))).pending!;
  expect(p.mutation).toBe(p.roll < 1100 ? 'golden' : 'none');
  expect(saleValue(100016n, 'golden')).toBe(6000n);
});

it('CF-P05.09 exact kg milestones, visually bounded but still growing after ten tonnes', () => {
  const s = growing();
  const badges: number[] = [];
  for (const [kg, dt] of [
    [1, 0],
    [10, 38182],
    [100, 420000],
    [1000, 4200000],
    [10000, 42000000],
  ] as const) {
    if (dt) {
      advanceTo(s, start + dt - 1, 'online');
      expect(megaView(s).badges).toEqual(badges);
    }
    badges.push(kg);
    advanceTo(s, start + dt, 'online');
    expect(megaView(s).badges).toEqual(badges);
    expect(megaView(s).weightGram).toBe(BigInt(kg) * 1000n);
    if (kg >= 100) expect(megaView(s).scale).toBe(1);
  }
  advanceTo(s, start + 42420000, 'online');
  expect(megaView(reload(s))).toMatchObject({ scale: 1, weightGram: 10100000n, badges });
  expect(saleValue(10n ** 25n, 'golden')).toBe(6n * 10n ** 23n);
});

it('CF-P05.10 / MEGA-01 abort between crane and choice, reimport frozen snapshot without reward', () => {
  const before = growing();
  const s = reload(pending());
  const v = megaView(s);
  expect(v).toMatchObject({
    phase: 'HarvestedPendingChoice',
    recordGram: 100000n,
    pending: { ...payload, price: 2000n, weightGram: 100000n, previousGram: 0n, mutation: 'none' },
  });
  expect(s.wallet).toEqual(before.wallet);
  expect(s.inventory).toEqual(before.inventory);
  advanceTo(s, start + 86400000, 'offline');
  expect(megaView(reload(s))).toEqual(v);
  for (const action of [water, harvest, fertilize, sow]) expect(() => commit(s, action)).toThrow();
  expect(s.mega!.cycle!.rng.draws).toBe(13n);
});

it('MEGA-02 same-command retry, conflicting payload and competing display cannot collect twice', () => {
  const s = pending();
  const command = { ...sell, commandId: 'sale', expectedRevision: String(s.header.revision) };
  const now = s.header.simulatedThroughUtc;
  const resolved = reload(commit(s, sell));
  expect(resolved.wallet.coins - s.wallet.coins).toBe(2000n);
  expect(resolved.wallet.lifetimeRetailRevenue - s.wallet.lifetimeRetailRevenue).toBe(2000n);
  expect(resolved.stats.sold).toBe(s.stats.sold);
  expect(() => commit(resolved, display)).toThrow('STALE_STATE');
  expect(() => commit(resolved, sell)).toThrow('STALE_STATE');
  const draft = prepare(s, command, now, true);
  if (!draft.ok) throw Error(draft.code);
  expect(prepare(draft.state, command, now, true)).toMatchObject({ replayed: true, receipt: draft.receipt });
  expect(prepare(draft.state, { ...command, ...display }, now, true)).toMatchObject({
    ok: false,
    code: 'COMMAND_CONFLICT',
  });
});

it('showcase owns exactly one ID, next cycle uses real supply and later sale pays frozen price once', () => {
  const s = pending();
  let kept = reload(commit(s, display));
  expect(kept.wallet).toEqual(s.wallet);
  expect(kept.inventory.megaShowcase).toEqual([s.mega!.cycle!.pending]);
  expect(() => commit(kept, sell)).toThrow('STALE_STATE');
  const again = { ...sow, payload: { sequence: '1' } };
  expect(() => commit(kept, again)).toThrow('NOT_ENOUGH_ITEMS');
  kept = reload(commit(buy(kept, 'mega_seed'), again));
  expect(megaView(kept)).toMatchObject({
    phase: 'Growing',
    megaCycleId: targetId + ':2',
    seeds: 0n,
    recordGram: 100000n,
  });
  const sale = { type: 'SellDisplayedMega', targetId, payload: { ...payload, confirmed: true } } as const;
  expect(() => commit(kept, { ...sale, payload: { ...payload, confirmed: false } })).toThrow(
    'INVALID_COMMAND',
  );
  const paid = reload(commit(kept, sale));
  expect(paid.wallet.coins - kept.wallet.coins).toBe(2000n);
  expect(paid.inventory.megaShowcase).toEqual([]);
  expect(() => commit(paid, sale)).toThrow('STALE_STATE');
  const next = commit(
    paid,
    { ...harvest, payload: { megaCycleId: targetId + ':2' } },
    paid.header.simulatedThroughUtc + 840000,
  );
  expect(megaView(reload(next))).toMatchObject({
    recordGram: 200000n,
    pending: { previousGram: 100000n, weightGram: 200000n },
  });
});

it('rejects save edits to progress, record, snapshot price, pending ID or display ownership', () => {
  const s = pending();
  const file = exportSave(s, s.header.simulatedThroughUtc);
  for (const key of ['workQ', 'growthRemainder', 'recordGram', 'price', 'megaCycleId', 'weightGram']) {
    const data = JSON.parse(file);
    const m = data.save.mega;
    const field = key === 'recordGram' ? m : key in m.cycle.pending ? m.cycle.pending : m.cycle;
    field[key] = key === 'megaCycleId' ? 'wrong' : '123';
    expect(() => importSave(JSON.stringify(data))).toThrow();
  }
  const paid = commit(s, sell);
  paid.mega!.revenue++;
  expect(() => validateMega(paid)).toThrow('INVALID_MEGA');
  const kept = commit(s, display);
  kept.inventory.megaShowcase!.push({ ...kept.mega!.last! });
  expect(() => validateMega(kept)).toThrow('INVALID_MEGA');
});
