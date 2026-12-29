import { harvestCycles } from './production';
import { grant, pick as seedPick, poolFor } from './chests';
import { plant } from './farming';
import { candidate } from './specimens/quality';
import { compact, recordFind } from './specimens/collection';
import { receive, warehouseUsed, type Stack } from './inventory';
import type { Field, GameState } from './state';

// Both immediate harvest and the last successful pending transfer finish the
// old cycle here. A perennial takes a fresh work snapshot only at this point.
export function clearHarvest(s: GameState, field: Field, cropId: string) {
  field.crop = { kind: 'empty' };
  if (field.building === 'orchard') plant(s, field, cropId);
}

export function harvest(s: GameState, f: Field, cycleId: string) {
  const crop = f.crop;
  if (crop.kind !== 'ripe' || crop.cycleId !== cycleId || !s.fields.includes(f)) throw Error('NOT_READY');
  if (f.harvestedCycle && BigInt(cycleId.slice(6)) <= BigInt(f.harvestedCycle.slice(6)))
    throw Error('STALE_STATE');
  s.stats.cycles = harvestCycles(s) + 1n;
  f.harvestedCycle = cycleId;
  const tutorial = s.grants.golden && crop.cropId === 'carrot';
  const pool = poolFor(s);
  const bound = pool.length === 1 ? 1 : pool.reduce((n, c) => n + c.weight, 0);
  const { outcome, size, mutation, grams, bonus } = candidate(
    f.rng,
    crop.cropId,
    crop.lootTableSnapshotId,
    tutorial,
    bound,
  );
  if (tutorial) s.grants.golden = false;
  const seed = outcome === 'seed' ? seedPick(pool, bonus) : outcome === 'secret' ? 'galaxy_fruit' : '';
  if (seed) grant(s, seed);
  const sample = {
    id: crop.cycleId,
    size,
    mutation,
    grams,
    double: outcome === 'double',
    golden: mutation === 'golden',
    source: { field: f.id, at: s.header.simulatedThroughUtc, profile: crop.lootTableSnapshotId },
  };
  s.stats.maxGrams = Math.max(s.stats.maxGrams, grams);
  const extra = crop.yieldSnapshot / 4n || 1n;
  const qty = crop.yieldSnapshot + (outcome === 'extra' ? extra : 0n);
  recordFind(s, { ...sample, sku: crop.cropId }, qty, outcome, seed, f.rng.draws, tutorial);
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
  if (sample.size !== 'normal' || mutation !== 'none' || sample.double) {
    bulk--;
    if (mutation !== 'none' || ['giant', 'titanic', 'colossal'].includes(sample.size)) {
      receive(s.inventory, { ...item, sample, place: 'collection.protected', owner: sample.id });
    } else route({ ...item, sample });
  }
  const found = s.inventory.stacks.find((i) => i.sample?.id === sample.id);
  if (found) compact(s, found);
  if (bulk) route({ ...item, qty: bulk });
  if (blocked) f.crop = { kind: 'output_blocked', cycleId: crop.cycleId, cropId: crop.cropId };
  else clearHarvest(s, f, crop.cropId);
  return qty;
}
