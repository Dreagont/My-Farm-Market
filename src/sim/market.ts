import { fill, blueprint, checkLayout } from './retail/layout';
import { commission } from './employees';
import { juiceOwner, appleGrant, visit, truckView, type TruckIntent } from './shops/truck';
import { balance, getCrop } from '../content/catalog';
import { crops } from '../content/crops';
import { storeLot } from '../content/foundation';
import { district } from '../content/world';
import { ceilDiv, decodeInteger, type Wallet } from '../core/numeric';
import { drawBelow, periodStream } from '../core/rng';
import { accessible } from './building/land';
import { discover, fragments, gate, grant, periodAt } from './chests';
import { count, moveItems, receive } from './inventory';
import type { GameState } from './state';

import { supplies } from '../content/supplies';
export { supplies };
export function offers(s: GameState) {
  const period = s.family?.period ?? periodAt(s.header.simulatedThroughUtc);
  const rng = periodStream(s.rng.seed, BigInt(period), 1);
  const list = [...supplies];
  return Array.from({ length: Math.min(3, list.length) }, () => {
    const item = list.splice(drawBelow(rng, list.length), 1)[0]!;
    return {
      ...item,
      period,
      left: 1n - (s.family?.purchased[item.id] ?? 0n),
      held: s.family?.supplies[item.id] ?? 0n,
    };
  });
}

export function demandFactor(roll: number) {
  if (!Number.isInteger(roll) || roll < 0 || roll >= 10_000) throw Error('INVALID_ROLL');
  return roll < 6000 ? 15000 : roll < 8500 ? 20000 : roll < 9500 ? 30000 : 50000;
}

// Update the watermark and both schedules together. Empty spans can jump
// straight to their last period. A checkout calls this at its own timestamp.
export function rotate(s: GameState, time: number) {
  const f = s.family;
  const period = periodAt(time);
  if (!f || period <= f.period) return;
  f.period = period;
  f.purchased = {};
  f.demandPool = demandSources(s);
  f.demand = demandFor(s.rng.seed, period, f.demandPool);
}

// Packing after a rotation cannot change its quote. Import can still check
// the snapshot against permanent rights and existing (including packed) buildings.
export function demandSources(s: GameState, includePacked = false) {
  // Base pricing for the opening one-plot tutorial. After plot two, lock
  // promotions at the next UTC boundary, including a basic crop when possible.
  const home = s.world.maps.farm_home!;
  if (home.ownedPlotIds.length < 2) return [];
  const placed = new Set(Object.values(home.placements));
  const types = new Set(
    s.fields.filter((b) => includePacked || placed.has(b.id)).map((b) => b.building ?? 'field'),
  );
  const pool = crops
    .filter(
      (c) =>
        gate(s, c.id) && fragments(s, c.id) !== undefined && types.has(c.perennial ? 'orchard' : 'field'),
    )
    .map((c) => c.id);
  if ((s.press || s.operations?.units.some((u) => u.kind === 'juicer')) && pool.includes('apple'))
    pool.push('apple_juice');
  return pool;
}

export function demandFor(seed: GameState['rng']['seed'], period: number, pool: readonly string[]) {
  const demand: Record<string, number> = {};
  if (!pool.length) return demand;
  const rng = periodStream(seed, BigInt(period), 4);
  const selected = [pool[0]!];
  if (pool.length > 1) selected.push(pool[1 + drawBelow(rng, pool.length - 1)]!);
  for (const id of selected) demand[id] = demandFactor(drawBelow(rng, 10_000));
  return demand;
}

export function priceOf(id: string) {
  return BigInt(
    balance.recipes.find((r) => r.id === id)?.salePrice ??
      balance.animals.find((a) => a.product === id)?.salePrice ??
      getCrop(id).salePrice,
  );
}
export function retailPrice(id: string, quality: number, demand: number, masteryBps = 10000) {
  return (priceOf(id) * BigInt(quality) * BigInt(demand) * BigInt(masteryBps)) / 100_000_000n;
}

export function warehouseCost(n: number) {
  return ceilDiv(500n * 5n ** BigInt(n), 2n ** BigInt(n));
}
export function nextTier(s: GameState) {
  const target = balance.storeTiers[s.store.tier];
  if (!target || target.stage !== s.world.businessStage) return;
  const need = BigInt(target.unlock.split(' ').at(-1)!);
  const progress =
    target.tier === 5
      ? (s.stats.exports ?? 0n)
      : target.tier === 6
        ? BigInt(s.stats.route ?? 0)
        : s.stats.sold;
  return { target, need, progress, ready: progress >= need && s.wallet.coins >= BigInt(target.price) };
}
export const policies = ['rotation', 'price', 'demand', 'pinned'];
export const products = [...crops.map((c) => c.id), 'apple_juice', 'bread', 'cheese', 'egg', 'milk', 'honey'];

export type MarketIntent =
  | TruckIntent
  | { type: 'UpgradeStore'; payload: { tier: number; price: string } }
  | { type: 'UpgradeWarehouse'; payload: { level: number; price: string } }
  | { type: 'BuySupply'; payload: { period: number; price: string; qty: string } }
  | { type: 'ClaimApple'; payload: Record<string, never> }
  | { type: 'SetPolicy'; payload: { policy: string; pins: string[] } }
  | { type: 'StockShelf'; payload: { sku: string; qty: string; fixture?: string } };

type Spend = (wallet: Wallet, price: bigint) => void;

function upgradeStore(s: GameState, tier: number, price: string, spend: Spend) {
  const quote = nextTier(s);
  if (!quote) throw Error('INVALID_TIER');
  const { target, need } = quote;
  if (target.tier !== tier || String(target.price) !== price) throw Error('STALE_STATE');
  if (quote.progress < need) throw Error('LOCKED');
  const home = s.world.maps.farm_home!;
  const { store, inventory } = s;
  const current = balance.storeTiers[store.tier - 1]!;
  if (store.market) {
    const draft = blueprint(tier, store.market.shelves);
    checkLayout(tier, draft);
    accessible(district('growing', 'market', home.variant!, tier));
    spend(s.wallet, BigInt(target.price));
    store.market.shelves = draft;
    store.footprint = [...target.footprint];
    store.lot.splice(2, 2, ...target.footprint);
    store.tier = tier;
    inventory.shelfCapacity = BigInt(target.shelfCapacity);
    commission(s, current.tier);
    home.layoutRevision = s.world.maps.market!.layoutRevision = ++s.world.layoutRevision;
    return 1n;
  }
  const layout = district('family', 'farm_home', home.variant!, tier);
  const box = layout.sites.find((site) => site.id === 'store')!.box;
  if (
    home.serviceBayAssignments.storeServiceLot !== store.id ||
    store.footprint.length !== current.footprint.length ||
    current.footprint.some((n, i) => store.footprint[i] !== n) ||
    inventory.shelfCapacity !== BigInt(current.shelfCapacity) ||
    inventory.stacks.some((item) => item.place === 'store.shelf' && item.owner !== store.id) ||
    store.lot.length !== storeLot.length ||
    storeLot.some((n, i) => store.lot[i] !== n) ||
    box.x !== storeLot[0] ||
    box.y !== storeLot[1] ||
    box.w !== target.footprint[0] ||
    box.h !== target.footprint[1] ||
    box.w > storeLot[2]! ||
    box.h > storeLot[3]!
  )
    throw Error('INVALID_TARGET');
  accessible(layout);
  const stock = count(inventory, 'store.shelf');
  if (stock > inventory.shelfCapacity || stock > BigInt(target.shelfCapacity)) throw Error('CAPACITY_FULL');

  // Preserve the exact fraction of a service, even for a save with a
  // sub-millisecond remainder. 20 = 5 × 4 covers both Family tier transitions.
  const family = s.family!;
  const scaled = (store.serviceQ * 20n + family.fraction) * BigInt(target.rateDen);
  if (scaled % BigInt(current.rateDen)) throw Error('INVALID_FRACTION');
  const credit = scaled / BigInt(current.rateDen);
  spend(s.wallet, BigInt(target.price));
  family.fraction = credit % 20n;
  store.serviceQ = credit / 20n;
  store.tier = tier;
  store.footprint = [...target.footprint];
  inventory.shelfCapacity = BigInt(target.shelfCapacity);
  home.layoutRevision = ++s.world.layoutRevision;
  discover(s);
  return 1n;
}

// The host calls this only on a private draft after settlement. StockShelf
// takes exactly the previewed quantity. The panel clamps it to the space left.
export function trade(s: GameState, c: MarketIntent & { targetId: string }, spend: Spend) {
  const f = s.family!;
  const { inventory: ledger } = s;
  if (c.type === 'UpgradeWarehouse') {
    const cost = warehouseCost(f.warehouse);
    if (c.targetId !== 'warehouse') throw Error('INVALID_TARGET');
    if (c.payload.level !== f.warehouse + 1 || c.payload.price !== String(cost)) throw Error('STALE_STATE');
    spend(s.wallet, cost);
    f.warehouse++;
    ledger.capacity = BigInt(balance.starting.storageCapacity) * 2n ** BigInt(f.warehouse);
    return 1n;
  }
  if (c.type === 'BuySupply') {
    const item = offers(s).find((o) => o.id === c.targetId);
    if (!item || item.period !== c.payload.period) throw Error('EXPIRED_OFFER');
    if (c.payload.price !== String(item.price)) throw Error('STALE_STATE');
    const qty = decodeInteger(c.payload.qty);
    if (!qty || qty > item.left) throw Error('NOT_ENOUGH_ITEMS');
    spend(s.wallet, BigInt(item.price) * qty);
    f.purchased[item.id] = (f.purchased[item.id] ?? 0n) + qty;
    f.supplies[item.id] = item.held + qty;
    return qty;
  }
  if (c.type === 'ReleaseApples') {
    const held = ledger.stacks.find((i) => i.place === 'warehouse.reserved' && i.owner === juiceOwner);
    if (!held || c.targetId !== 'apple' || c.payload.confirmed !== true) throw Error('INVALID_TARGET');
    moveItems(ledger, held, { place: 'warehouse.free', owner: '' }, held.qty, 'ReleaseApples');
    return 3n;
  }
  if (c.type === 'BuyTruckOffer' || c.type === 'TruckGift') {
    const truck = truckView(s);
    if (!truck.open || truck.id !== c.payload.visit) throw Error('EXPIRED_OFFER');
    const v = (s.truck = visit(s));
    if (c.type === 'BuyTruckOffer') {
      const item = truck.offers.find((o) => o.id === c.targetId);
      if (!item || c.payload.price !== String(item.price)) throw Error('STALE_STATE');
      if (item.bought) throw Error('NOT_ENOUGH_ITEMS');
      spend(s.wallet, BigInt(item.price));
      v.bought.push(item.id);
      v.totals[item.id] = (v.totals[item.id] ?? 0n) + 1n;
      f.supplies[item.id] = item.held + BigInt(item.units);
      return BigInt(item.units);
    }
  }
  if (c.type === 'ClaimApple' || c.type === 'TruckGift') {
    if (c.targetId !== 'apple') throw Error('INVALID_TARGET');
    if (
      c.type === 'ClaimApple' &&
      (typeof c.payload !== 'object' || Array.isArray(c.payload) || Object.keys(c.payload).length)
    )
      throw Error('INVALID_COMMAND');
    if (s.store.tier < 2 || s.world.maps.farm_home!.ownedPlotIds.length < 2) throw Error('LOCKED');
    if (f.appleGift || s.press?.supplied) throw Error('ALREADY_CLAIMED');
    if (count(ledger, 'warehouse.reserved', 'apple')) throw Error('ALREADY_RESERVED');
    receive(ledger, { sku: 'apple', qty: 3n, place: 'warehouse.reserved', owner: juiceOwner, sample: null });
    f.appleGrant = {
      id: appleGrant,
      via: c.type === 'TruckGift' ? c.payload.visit : 'counter',
      first: fragments(s, 'apple') === undefined,
      at: s.header.simulatedThroughUtc,
    };
    f.appleGift = true;
    grant(s, 'apple');
    return 3n;
  }
  if (c.targetId !== s.store.id) throw Error('INVALID_TARGET');
  if (c.type === 'UpgradeStore') return upgradeStore(s, c.payload.tier, c.payload.price, spend);
  if (c.type === 'SetPolicy') {
    const { policy, pins } = c.payload;
    if (
      !policies.includes(policy) ||
      !Array.isArray(pins) ||
      pins.length > products.length ||
      pins.some((sku) => !products.includes(sku)) ||
      new Set(pins).size !== pins.length ||
      (policy === 'pinned' && !pins.length)
    )
      throw Error('INVALID_POLICY');
    f.policy = policy;
    f.pins = [...pins];
    return 1n;
  }
  const { sku } = c.payload;
  if (!products.includes(sku) || (c.payload.fixture !== undefined && !s.store.market))
    throw Error('INVALID_TARGET');
  const qty = decodeInteger(c.payload.qty);
  if (!qty || count(ledger, 'warehouse.free', sku) < qty) throw Error('NOT_ENOUGH_ITEMS');
  if (count(ledger, 'store.shelf') + qty > ledger.shelfCapacity) throw Error('CAPACITY_FULL');
  if (s.store.market) {
    if (fill(s, sku, qty, c.payload.fixture) !== qty) throw Error('CAPACITY_FULL');
    return qty;
  }
  let left = qty;
  for (const item of [...ledger.stacks]) {
    if (!left) break;
    if (item.place !== 'warehouse.free' || item.sku !== sku) continue;
    const n = left < item.qty ? left : item.qty;
    moveItems(ledger, item, { place: 'store.shelf', owner: s.store.id }, n, 'StockShelf');
    left -= n;
  }
  return qty;
}
