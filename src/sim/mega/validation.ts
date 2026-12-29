import { decodeInteger } from '../../core/numeric';
import { elapsedWorkQ } from '../../core/time';
import type { GameState } from '../state';
import {
  cooldown,
  cycleId,
  growth,
  maxFertilizer,
  mutationFor,
  nutrition,
  nutritionUnit,
  pedestal,
  saleValue,
  thresholdQ,
  waterQ,
  type MegaSnapshot,
} from './model';

function check(ok: boolean) {
  if (!ok) throw Error('INVALID_MEGA');
}
const max = (a: bigint, b: bigint) => (a > b ? a : b);

// Called after structural decoding. Reject fabricated progress, a moving pending
// crop, duplicate display ownership, or an inconsistent consumption history.
export function validateMega(s: GameState) {
  const m = s.mega;
  const displayed = s.inventory.megaShowcase ?? [];
  if (!m) {
    check(!displayed.length);
    return;
  }
  const now = s.header.simulatedThroughUtc;
  const c = m.cycle;
  const completed = m.sequence - (c ? 1n : 0n);
  check(m.id === pedestal && !!s.stats.sold && s.world.maps.farm_home!.ownedPlotIds.length >= 2);
  check(completed > 0n === !!m.last && !!m.last === !!m.choice);
  check(m.fertilizer <= completed * BigInt(maxFertilizer) + BigInt(c?.fertilizerCount ?? 0));
  check(m.fertilizer >= BigInt((m.last?.fertilizerCount ?? 0) + (c?.fertilizerCount ?? 0)));

  function snapshot(item: MegaSnapshot) {
    check(item.weightGram >= 100_000n && item.harvestedAtUtc <= now);
    check(mutationFor(item.roll, item.fertilizerCount) === item.mutation);
    check(saleValue(item.weightGram, item.mutation) === item.price);
  }

  const previous = m.last ? max(m.last.weightGram, m.last.previousGram) : 0n;
  check(m.recordGram === max(previous, c?.pending?.weightGram ?? 0n));
  const sold = completed - BigInt(displayed.length);
  check(sold >= 0n && (sold === 0n ? m.revenue === 0n : m.revenue >= sold * 2000n));
  check(m.revenue <= s.wallet.lifetimeRetailRevenue);
  if (m.last) {
    snapshot(m.last);
    check(m.last.megaCycleId === cycleId(completed) && m.last.harvestedAtUtc <= (c?.plantedAtUtc ?? now));
    check(completed === 1n ? m.last.previousGram === 0n : m.last.previousGram >= 100_000n);
    if (m.choice === 'sell') check(sold === 1n ? m.revenue === m.last.price : m.revenue >= m.last.price);
  }
  let index = 0n;
  let priorRecord = 0n;
  let priorUtc = 0;
  for (const item of displayed) {
    snapshot(item);
    const n = decodeInteger(item.megaCycleId.slice(pedestal.length + 1));
    check(n > index && n <= completed && item.megaCycleId === cycleId(n));
    check(item.harvestedAtUtc >= priorUtc && item.harvestedAtUtc <= m.last!.harvestedAtUtc);
    check(item.previousGram >= priorRecord && item.weightGram <= previous);
    if (n < completed) check(max(item.weightGram, item.previousGram) <= m.last!.previousGram);
    if (n === completed) {
      for (const key of Object.keys(item) as (keyof MegaSnapshot)[]) check(item[key] === m.last![key]);
    }
    index = n;
    priorRecord = max(item.weightGram, item.previousGram);
    priorUtc = item.harvestedAtUtc;
  }
  check((index === completed && completed > 0n) === (m.choice === 'showcase'));
  // Command history is bounded. A retained suffix can only establish lower
  // bounds after eviction. Before that point it must reconcile exactly.
  const full = s.receipts.length < 512;
  let sown = 0n,
    harvested = 0n,
    resolved = 0n,
    revenue = 0n,
    fertilizer = 0n;
  for (const receipt of s.receipts) {
    const event = receipt.events[0]!;
    switch (event.type) {
      case 'SowMega':
        sown++;
        break;
      case 'HarvestMega':
        harvested++;
        break;
      case 'FertilizeMega':
        fertilizer++;
        break;
      case 'ResolveMega':
        resolved++;
        if (event.qty !== 1n) revenue += event.qty;
        break;
      case 'SellDisplayedMega':
        revenue += event.qty;
        break;
    }
  }
  const matches = (retained: bigint, total: bigint) => (full ? retained === total : retained <= total);
  check(matches(sown, m.sequence) && matches(resolved, completed));
  check(matches(harvested, completed + (c?.pending ? 1n : 0n)));
  check(matches(revenue, m.revenue) && matches(fertilizer, m.fertilizer));
  if (!c) return;

  check(c.megaCycleId === cycleId(m.sequence) && c.seedSource === (completed ? 'supply' : 'tutorial'));
  const stop = c.pending?.harvestedAtUtc ?? now;
  check(c.plantedAtUtc <= stop);
  check((c.lastWaterAtUtc !== undefined) === c.waterCount > 0);
  if (c.lastWaterAtUtc !== undefined)
    check(c.lastWaterAtUtc >= c.plantedAtUtc + (c.waterCount - 1) * cooldown && c.lastWaterAtUtc <= stop);
  const water = BigInt(c.waterCount) * waterQ;
  check(
    c.workQ >= elapsedWorkQ(c.plantedAtUtc, stop, 7000) + water &&
      c.workQ <= elapsedWorkQ(c.plantedAtUtc, stop, 10000) + water,
  );
  let donated = 0n;
  for (const [sku, qty] of Object.entries(c.feedsBySku)) {
    check(qty <= (m.fed[sku] ?? 0n));
    donated += nutrition(sku, qty);
  }
  if (!completed) for (const [sku, qty] of Object.entries(m.fed)) check(qty === c.feedsBySku[sku]);
  const grown = growth(c.workQ);
  check(c.growthRemainder === grown % thresholdQ && c.feedRemainder === donated % nutritionUnit);
  check(c.weightGram === 1000n + grown / thresholdQ + donated / nutritionUnit);
  if (c.pending) {
    snapshot(c.pending);
    check(c.workQ >= thresholdQ && c.rng.draws >= 13n);
    check(c.pending.megaCycleId === c.megaCycleId && c.pending.weightGram === c.weightGram);
    check(c.pending.previousGram === previous && c.pending.fertilizerCount === c.fertilizerCount);
  } else check(c.rng.draws === 12n);
}
