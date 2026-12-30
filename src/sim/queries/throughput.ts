import { rates, scale } from '../employees';
import { balance } from '../../content/catalog';
import { recipeFor } from '../../content/recipes';
import { ceilDiv } from '../../core/numeric';
import { animal, feedQuote } from '../animals';
import { siteOf } from '../automation/orders';
import { warehouseUsed } from '../inventory';
import { capacity } from '../production';
import type { GameState } from '../state';

// Fixed UTC minutes keep measurements independent of frame and save frequency.
export function sample(s: GameState) {
  const o = s.operations;
  if (!o) return;
  const now = s.header.simulatedThroughUtc;
  if (now - o.since < 60000) return;
  o.previous = observed(s);
  o.startUsed = warehouseUsed(s.inventory);
  o.startSold = s.stats.sold;
  o.startHarvest = s.stats.harvested;
  o.startIncome = s.wallet.lifetimeRetailRevenue;
  o.startCost = s.wallet.lifetimeSpending;
  o.startMade = o.units.reduce((n, u) => n + u.made, 0n);
  o.startInput = o.units.reduce((n, u) => n + u.used, 0n);
  o.since = now;
}
export function observed(s: GameState) {
  const o = s.operations!;
  return {
    ms: s.header.simulatedThroughUtc - o.since,
    production: s.stats.harvested - o.startHarvest + o.units.reduce((n, u) => n + u.made, 0n) - o.startMade,
    input: o.units.reduce((n, u) => n + u.used, 0n) - o.startInput,
    sold: s.stats.sold - o.startSold,
    income: s.wallet.lifetimeRetailRevenue - o.startIncome,
    cost: s.wallet.lifetimeSpending - o.startCost,
    used: warehouseUsed(s.inventory),
    initial: o.startUsed,
  };
}
export function throughput(s: GameState) {
  let potential = 0n;
  for (const u of s.operations?.units ?? []) {
    if (!siteOf(s, u)) continue;
    const a = animal(u.kind);
    const q = a ? feedQuote(s, u, u.repeat) : undefined;
    const amount = q ? (u.premium ? q.premium : q.standard) : capacity(u);
    potential += (amount * 60000n) / BigInt((a ?? recipeFor(u.kind))!.cycleSeconds);
  }
  for (const f of s.fields) {
    if (!('yieldSnapshot' in f.crop)) continue;
    potential +=
      (f.crop.yieldSnapshot * 600000000000n) /
      (f.crop.requiredQ - (f.crop.watered ? f.crop.requiredQ / 10n : 0n));
  }
  const data = s.operations && (s.operations.previous ?? observed(s));
  const rate = (n: bigint) => (data?.ms ? (n * 60000000n) / BigInt(data.ms) : 0n);
  const config = balance.storeTiers[s.store.tier - 1]!;
  const growth = data ? data.used - data.initial : 0n;
  const space = s.inventory.capacity - warehouseUsed(s.inventory);
  return {
    ms: data?.ms ?? 0,
    production: rate(data?.production ?? 0n),
    potential,
    input: rate(data?.input ?? 0n),
    retail: rate(data?.sold ?? 0n),
    checkout: s.store.market
      ? (rates(s).checkout * 60000n) / scale
      : (60000n * BigInt(config.rateNum)) / BigInt(config.rateDen),
    net: rate(data ? data.income - data.cost : 0n),
    exports: 0n,
    eta: !space ? 0n : data?.ms && growth > 0n ? ceilDiv(space * BigInt(data.ms), 1000n * growth) : undefined,
  };
}
