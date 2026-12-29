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
export function harvest(s: GameState, f: Field) {
  const crop = f.crop;
  if (crop.kind !== 'ripe') throw Error('NOT_READY');
  const rolled = pick(f.rng, lucky)[0];
  const outcome = s.grants.golden ? 'golden' : rolled;
  s.grants.golden = false;
  const size = pick(f.rng, sizes);
  const mutation = drawBelow(f.rng, 10000) < clearGoldenBps;
  const grams = size[2] + drawBelow(f.rng, size[3] - size[2] + 1);
  drawBelow(f.rng, 1); // only carrot unlocked in the starter pool
  if (outcome === 'seed') s.seedBook.carrotDuplicates++;
  if (outcome === 'secret') s.seedBook.galaxyCopies++;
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
  s.stats.masteryXp += 10n + BigInt(Math.min(100, (qty + 1n).toString(2).length - 1));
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
  f.crop = blocked ? { kind: 'output_blocked', cycleId: crop.cycleId } : { kind: 'empty' };
  return qty;
}
