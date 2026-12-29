import { balance, getCrop } from '../content/catalog';
import { crops } from '../content/crops';
import { drawBelow, periodStream } from '../core/rng';
import { seedLevel } from './seeds';
import type { Family, GameState, Reward } from './state';

export const rules = balance.seedChests;
export const periodAt = (utc: number) => Math.floor(utc / 300_000);

// T1 imports have only Carrot harvest and sale totals. Capture those before
// allowing another SKU into the ledger. The starter stays in its original slot.
export function createFamily(s: GameState): Family {
  return {
    rights: {},
    eligible: { carrot: 0n },
    discoveries: {},
    appleGift: false,
    warehouse: 0,
    chest: { rng: periodStream(s.rng.seed, 0n, 6), sequence: 0n, spent: 0n, archive: [] },
    harvested: { carrot: s.stats.harvested },
    sold: { carrot: s.stats.sold },
    mastery: { carrot: s.stats.masteryXp },
    period: periodAt(s.header.simulatedThroughUtc),
    demandPool: [],
    demand: {},
    purchased: {},
    supplies: {},
    policy: 'rotation',
    pins: [],
    last: '',
    fraction: 0n,
  };
}

// The enabled Family predicates are monotonic. Wheat needs the restaurant
// milestone, while awarded Secret copies remain collection-only.
export function gate(s: GameState, id: string) {
  switch (id) {
    case 'carrot':
      return true;
    case 'potato':
      return s.world.maps.farm_home!.ownedPlotIds.length >= 2;
    case 'apple':
      return !!s.family?.appleGift || s.store.tier >= 2;
    case 'tomato':
      return s.store.tier >= 2;
    case 'wheat':
      return !!s.operations?.delivered;
    case 'strawberry':
      return (s.family?.sold.apple ?? 0n) >= 5n;
    case 'corn':
      return s.store.tier >= 3;
    default:
      return false;
  }
}

export function fragments(s: GameState, id: string) {
  if (id === 'carrot') return s.seedBook.carrotDuplicates;
  if (id === 'galaxy_fruit') return s.seedBook.galaxyCopies ? s.seedBook.galaxyCopies - 1n : undefined;
  if (s.family && Object.hasOwn(s.family.rights, id)) return s.family.rights[id];
  return undefined;
}

export function grant(s: GameState, id: string) {
  if (id === 'carrot') s.seedBook.carrotDuplicates++;
  else if (id === 'galaxy_fruit') s.seedBook.galaxyCopies++;
  else {
    if (!gate(s, id)) throw Error('INVALID_CROP');
    const f = (s.family ??= createFamily(s));
    f.rights[id] = (f.rights[id] ?? -1n) + 1n;
  }
}

// Capture a baseline at the eligibility transition, regardless of panel or
// player activity. A first copy (zero fragments) closes its track permanently.
export function discover(s: GameState) {
  const f = (s.family ??= createFamily(s));
  for (const { id } of crops) {
    if (!gate(s, id)) continue;
    const start = (f.eligible[id] ??= s.stats.sold);
    if (fragments(s, id) === undefined && s.stats.sold - start >= BigInt(rules.discoveryPaidUnits)) {
      grant(s, id);
      f.discoveries[id] = start + BigInt(rules.discoveryPaidUnits);
    }
  }
  return f;
}

export function poolFor(s: GameState) {
  return crops
    .filter((c) => gate(s, c.id))
    .map((c) => ({
      id: c.id,
      weight: rules.weights[c.rarity as keyof typeof rules.weights],
    }));
}

export function pick(pool: ReturnType<typeof poolFor>, roll: number) {
  if (Number.isInteger(roll) && roll >= 0) for (const p of pool) if ((roll -= p.weight) < 0) return p.id;
  throw Error('INVALID_POOL');
}

export function quoteChest(s: GameState, count: 1 | 10, epoch: string) {
  const pool = poolFor(s);
  if (!pool.length || ![1, 10].includes(count)) throw Error('INVALID_POOL');
  return {
    saveId: s.header.saveId,
    epoch,
    sequence: String((s.family?.chest.sequence ?? 0n) + 1n),
    catalog: rules.revision,
    pool: pool.map((c) => c.id + '=' + c.weight).join(','),
    count,
    price: String(count === 1 ? rules.single : rules.ten),
  };
}

export type Order = ReturnType<typeof quoteChest>;

// Operates only on a command draft. The host owns the wallet, writer fence,
// replay key and receipt. No consumer of presentation data calls this reducer.
export function rollBatch(s: GameState, order: Order) {
  const expected = quoteChest(s, order.count, order.epoch);
  if ((Object.keys(expected) as (keyof Order)[]).some((k) => order[k] !== expected[k]))
    throw Error('STALE_STATE');
  const chest = discover(s).chest;
  if (chest.unread) throw Error('UNREAD_CHEST');
  const pool = poolFor(s);
  const rows: Reward[] = [];
  const total = pool.reduce((n, c) => n + c.weight, 0);
  for (let index = 1; index <= order.count; index++) {
    const roll = pool.length === 1 ? 0 : drawBelow(chest.rng, total);
    const crop = pick(pool, roll);
    const before = fragments(s, crop);
    grant(s, crop);
    const after = fragments(s, crop)!;
    rows.push({
      index,
      roll,
      crop,
      rarity: getCrop(crop).rarity,
      first: before === undefined,
      before: before ?? 0n,
      after,
      oldLevel: before === undefined ? 0 : seedLevel(before),
      level: seedLevel(after),
      cursor: chest.rng.draws,
    });
  }
  chest.spent += BigInt(order.price);
  chest.sequence++;
  return rows;
}
