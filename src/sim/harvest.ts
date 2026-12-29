import { grant, pick as seedPick, poolFor } from './chests';
import { plant } from './farming';
import { clearGoldenBps, lucky, sizes } from '../content/foundation';
import { drawBelow, type Stream } from '../core/rng';
import { receive, warehouseUsed, type Stack } from './inventory';
import type { Field, GameState } from './state';

function pick<T extends readonly [string, number, ...number[]]>(rng: Stream, table: readonly T[]): T {
  let roll = drawBelow(rng, 10000);
  for (const row of table) {
    roll -= row[1];
    if (roll < 0) return row;
  }
  throw Error('Incomplete loot table');
}

// Both immediate harvest and the last successful pending transfer finish the
// old cycle here. A perennial takes a fresh work snapshot only at this point.
export function clearHarvest(s: GameState, field: Field, cropId: string) {
  field.crop = { kind: 'empty' };
  if (field.building === 'orchard') plant(s, field, cropId);
}

export function harvest(s: GameState, f: Field) {
  const crop = f.crop;
  if (crop.kind !== 'ripe') throw Error('NOT_READY');
  const rolled = pick(f.rng, lucky)[0];
  const golden = s.grants.golden && crop.cropId === 'carrot';
  const outcome = golden ? 'golden' : rolled;
  if (golden) s.grants.golden = false;
  const size = pick(f.rng, sizes);
  const mutation = drawBelow(f.rng, 10000) < clearGoldenBps;
  const grams = size[2] + drawBelow(f.rng, size[3] - size[2] + 1);
  // Keep the original bound of 1 for a singleton. This preserves the fifth
  // draw even when the bonus is unused, without adding a rejection retry.
  const pool = poolFor(s);
  const bonus = drawBelow(f.rng, pool.length === 1 ? 1 : pool.reduce((n, c) => n + c.weight, 0));
  if (outcome === 'seed') grant(s, seedPick(pool, bonus));
  if (outcome === 'secret') grant(s, 'galaxy_fruit');
  const sample = {
    id: crop.cycleId,
    size: outcome === 'giant' ? sizes[3][0] : size[0],
    grams,
    double: outcome === 'double',
    golden: outcome === 'golden' || mutation,
  };
  s.stats.maxGrams = Math.max(s.stats.maxGrams, grams);
  const extra = crop.yieldSnapshot / 4n || 1n;
  const qty = crop.yieldSnapshot + (outcome === 'extra' ? extra : 0n);
  s.stats.harvested += qty;
  const xp = 10n + BigInt(Math.min(100, (qty + 1n).toString(2).length - 1));
  s.stats.masteryXp += xp;
  if (s.family) {
    const { harvested, mastery } = s.family;
    harvested[crop.cropId] = (harvested[crop.cropId] ?? 0n) + qty;
    mastery[crop.cropId] = (mastery[crop.cropId] ?? 0n) + xp;
  }
  let bulk = qty;
  let blocked = false;
  function route(item: Stack) {
    const space = s.inventory.capacity - warehouseUsed(s.inventory);
    const fit = item.qty < space ? item.qty : space;
    if (fit) receive(s.inventory, { ...item, qty: fit });
    if (item.qty > fit) {
      blocked = true;
      receive(s.inventory, { ...item, qty: item.qty - fit, place: 'field.pendingOutput', owner: sample.id });
    }
  }
  const item: Stack = { sku: crop.cropId, place: 'warehouse.free', owner: '', qty: 1n, sample: null };
  if (sample.size !== 'normal' || sample.golden || sample.double) {
    bulk--;
    if (sample.golden || ['giant', 'titanic', 'colossal'].includes(sample.size)) {
      receive(s.inventory, { ...item, sample, place: 'collection.protected', owner: sample.id });
    } else route({ ...item, sample });
  }
  if (bulk) route({ ...item, qty: bulk });
  if (blocked) f.crop = { kind: 'output_blocked', cycleId: crop.cycleId, cropId: crop.cropId };
  else clearHarvest(s, f, crop.cropId);
  return qty;
}
