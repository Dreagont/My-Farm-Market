import { ceilDiv, decodeInteger } from '../../core/numeric';
import { allocate, drawBelow } from '../../core/rng';
import { WORK_Q_PER_MS } from '../../core/time';
import { products, retailPrice } from '../market';
import type { GameState } from '../state';
import {
  cooldown,
  cycleId,
  growth,
  maxFertilizer,
  milestones,
  mutationFor,
  nutrition,
  nutritionUnit,
  pedestal,
  saleValue,
  thresholdQ,
  waterQ,
  type Cycle,
  type MegaState,
  type MegaSnapshot,
} from './model';

export type { MegaState, MegaSnapshot };
export { validateMega } from './validation';

type Target = { megaCycleId: string };
export type MegaIntent =
  | { type: 'SowMega'; payload: { sequence: string } }
  | { type: 'WaterMega' | 'FertilizeMega' | 'HarvestMega'; payload: Target }
  | {
      type: 'FeedMega';
      payload: Target & { sku: string; qty: string; unitPrice: string; confirmed: boolean };
    }
  | { type: 'ResolveMega'; payload: Target & { choice: 'sell' | 'showcase' } }
  | { type: 'SellDisplayedMega'; payload: Target & { confirmed: boolean } };

function sowReason(s: GameState) {
  if (s.mega?.cycle) return 'Finish the current Mega Crop first.';
  if (!s.stats.sold || s.world.maps.farm_home!.ownedPlotIds.length < 2)
    return 'Make a sale and own two plots to claim your free Mega seed.';
  if (s.mega && !s.family?.supplies.mega_seed) return 'Buy a Mega input from the rotating supplies.';
  return '';
}

function useSupply(s: GameState, id: 'mega_seed' | 'fertilizer_basic') {
  const supplies = s.family?.supplies;
  if (!supplies || !supplies[id]) throw Error('NOT_ENOUGH_ITEMS');
  if (--supplies[id] === 0n) delete supplies[id];
}

function sow(s: GameState, sequence: string) {
  if (sequence !== String(s.mega?.sequence ?? 0n)) throw Error('STALE_STATE');
  if (s.mega?.cycle) throw Error('STALE_STATE');
  if (sowReason(s)) throw Error(s.mega ? 'NOT_ENOUGH_ITEMS' : 'LOCKED');
  const m: MegaState = (s.mega ??= {
    id: pedestal,
    sequence: 0n,
    recordGram: 0n,
    revenue: 0n,
    fed: {},
    fertilizer: 0n,
  });
  // Claim and consume the first entitlement atomically. This sequence survives
  // receipt eviction and never reopens, even after a subsequent display sale.
  const seedSource = m.sequence ? 'supply' : 'tutorial';
  if (seedSource === 'supply') useSupply(s, 'mega_seed');
  m.cycle = {
    megaCycleId: cycleId(++m.sequence),
    skin: 'carrot',
    seedSource,
    plantedAtUtc: s.header.simulatedThroughUtc,
    workQ: 0n,
    weightGram: 1000n,
    growthRemainder: 0n,
    feedRemainder: 0n,
    fertilizerCount: 0,
    waterCount: 0,
    feedsBySku: {},
    rng: allocate(s.rng.allocator),
  };
  return 1n;
}

export function workMega(s: GameState, workQ: bigint) {
  const c = s.mega?.cycle;
  if (!c || c.pending || !workQ) return;
  const added = growth(c.workQ + workQ) - growth(c.workQ) + c.growthRemainder;
  c.workQ += workQ;
  c.weightGram += added / thresholdQ;
  c.growthRemainder = added % thresholdQ;
}

function waterMs(c: Cycle, now: number) {
  return c.lastWaterAtUtc === undefined ? 0 : Math.max(0, cooldown - (now - c.lastWaterAtUtc));
}

function eligible(s: GameState, sku: string) {
  return s.inventory.stacks.filter(
    (i) => i.sku === sku && i.place === 'warehouse.free' && !i.owner && i.sample === null,
  );
}
function quote(s: GameState, sku: string) {
  return {
    sku,
    available: eligible(s, sku).reduce((n, i) => n + i.qty, 0n),
    unitPrice: retailPrice(sku, 1, s.family?.demand[sku] ?? 10_000),
    grams: nutrition(sku, 1n) / nutritionUnit,
  };
}
function feed(s: GameState, m: MegaState, c: Cycle, p: Extract<MegaIntent, { type: 'FeedMega' }>['payload']) {
  if (p.confirmed !== true || !products.includes(p.sku)) throw Error('INVALID_COMMAND');
  const { sku } = p;
  const qty = decodeInteger(p.qty);
  const offer = quote(s, sku);
  if (String(offer.unitPrice) !== p.unitPrice) throw Error('STALE_STATE');
  if (!qty || qty > offer.available) throw Error('NOT_ENOUGH_ITEMS');
  let remaining = qty;
  for (const stack of eligible(s, sku)) {
    const used = stack.qty < remaining ? stack.qty : remaining;
    stack.qty -= used;
    remaining -= used;
    if (!remaining) break;
  }
  s.inventory.stacks = s.inventory.stacks.filter((i) => i.qty > 0n);
  const raw = nutrition(sku, qty) + c.feedRemainder;
  c.feedsBySku[sku] = (c.feedsBySku[sku] ?? 0n) + qty;
  m.fed[sku] = (m.fed[sku] ?? 0n) + qty;
  c.weightGram += raw / nutritionUnit;
  c.feedRemainder = raw % nutritionUnit;
  return qty;
}

function pay(s: GameState, m: MegaState, snapshot: MegaSnapshot) {
  m.revenue += snapshot.price;
  s.wallet.coins += snapshot.price;
  s.wallet.lifetimeRetailRevenue += snapshot.price;
  return snapshot.price;
}

// Called on a private command draft. No animation, panel or clock can resolve it.
export function megaCommand(s: GameState, action: MegaIntent & { targetId: string; commandId: string }) {
  if (action.targetId !== pedestal) throw Error('INVALID_TARGET');
  const fields =
    action.type === 'FeedMega'
      ? 5
      : action.type === 'ResolveMega' || action.type === 'SellDisplayedMega'
        ? 2
        : 1;
  if (Object.keys(action.payload).length !== fields) throw Error('INVALID_COMMAND');
  if (action.type === 'SowMega') return sow(s, action.payload.sequence);
  const m = s.mega;
  if (!m) throw Error('STALE_STATE');
  const { megaCycleId } = action.payload;
  if (action.type === 'SellDisplayedMega') {
    if (action.payload.confirmed !== true) throw Error('INVALID_COMMAND');
    const items = s.inventory.megaShowcase;
    const index = items?.findIndex((i) => i.megaCycleId === megaCycleId) ?? -1;
    if (!items || index < 0) throw Error('STALE_STATE');
    const item = items.splice(index, 1)[0]!;
    if (m.last?.megaCycleId === megaCycleId) m.choice = 'sell';
    return pay(s, m, item);
  }
  const c = m.cycle;
  if (!c || megaCycleId !== c.megaCycleId) throw Error('STALE_STATE');
  if (action.type === 'ResolveMega') {
    const { choice } = action.payload;
    if (!c.pending) throw Error('NOT_READY');
    if (choice !== 'sell' && choice !== 'showcase') throw Error('INVALID_COMMAND');
    const item = c.pending;
    m.last = { ...item };
    m.choice = choice;
    delete m.cycle;
    if (choice === 'sell') return pay(s, m, item);
    (s.inventory.megaShowcase ??= []).push(item);
    return 1n;
  }
  if (c.pending) throw Error('STALE_STATE');
  const now = s.header.simulatedThroughUtc;
  switch (action.type) {
    case 'WaterMega':
      if (waterMs(c, now)) throw Error('COOLDOWN');
      c.lastWaterAtUtc = now;
      c.waterCount++;
      workMega(s, waterQ);
      return 1n;
    case 'FertilizeMega':
      if (c.fertilizerCount >= maxFertilizer) throw Error('LIMIT_REACHED');
      useSupply(s, 'fertilizer_basic');
      c.fertilizerCount++;
      m.fertilizer++;
      return 1n;
    case 'FeedMega':
      return feed(s, m, c, action.payload);
    case 'HarvestMega': {
      if (c.workQ < thresholdQ) throw Error('NOT_READY');
      const roll = drawBelow(c.rng, 10_000);
      const mutation = mutationFor(roll, c.fertilizerCount);
      c.pending = {
        megaCycleId,
        weightGram: c.weightGram,
        previousGram: m.recordGram,
        price: saleValue(c.weightGram, mutation),
        mutation,
        roll,
        fertilizerCount: c.fertilizerCount,
        harvestedAtUtc: now,
      };
      if (c.weightGram > m.recordGram) m.recordGram = c.weightGram;
      return 1n;
    }
  }
}

export function megaTotals(s: GameState) {
  const m = s.mega;
  return {
    fed: m?.fed ?? {},
    seeds: m ? m.sequence - 1n : 0n,
    fertilizer: m?.fertilizer ?? 0n,
    revenue: m?.revenue ?? 0n,
  };
}

function phaseOf(c?: Cycle) {
  if (!c) return 'Empty';
  if (c.pending) return 'HarvestedPendingChoice';
  return c.workQ >= thresholdQ ? 'Liftable' : 'Growing';
}

export function megaView(s: GameState) {
  const m = s.mega,
    c = m?.cycle;
  const reason = sowReason(s);
  const recordGram = m?.recordGram ?? 0n,
    weightGram = c?.weightGram ?? 0n;
  const best = weightGram > recordGram ? weightGram : recordGram;
  const work = c?.workQ ?? 0n;
  return {
    id: pedestal,
    phase: phaseOf(c),
    sequence: String(m?.sequence ?? 0n),
    megaCycleId: c?.megaCycleId ?? '',
    canSow: !reason,
    reason,
    tutorial: !m && !reason,
    seeds: s.family?.supplies.mega_seed ?? 0n,
    fertilizer: s.family?.supplies.fertilizer_basic ?? 0n,
    fertilizerCount: c?.fertilizerCount ?? 0,
    waterMs: c ? waterMs(c, s.header.simulatedThroughUtc) : 0,
    remainingMs: work >= thresholdQ ? 0 : Number(ceilDiv(thresholdQ - work, WORK_Q_PER_MS)),
    weightGram,
    scale: weightGram >= 100_000n ? 1 : Math.sqrt(Number(weightGram) / 100_000),
    recordGram,
    badges: milestones.filter((kg) => best >= BigInt(kg) * 1000n),
    feed: c && !c.pending ? products.map((sku) => quote(s, sku)).filter((row) => row.available > 0n) : [],
    fed: { ...c?.feedsBySku },
    pending: c?.pending && { ...c.pending },
    last: m?.last && { ...m.last },
    choice: m?.choice,
    showcase: (s.inventory.megaShowcase ?? []).map((item) => ({ ...item })),
  };
}
