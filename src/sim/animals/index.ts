import { balance } from '../../content/catalog';
import { workForDuration } from '../../core/time';
import { above, capacity, min, pay, tickHour, type Producer } from '../production';
import type { GameState } from '../state';

export const species = balance.animals.slice(0, 3);
export const animal = (kind: string) => species.find((a) => a.id === kind);
export const feedPrice = (sku: string) => {
  if (sku !== 'feed_basic' && sku !== 'feed_flower') throw Error('INVALID_FEED');
  return BigInt(balance.feed[sku]);
};
export function buyFeed(s: GameState, sku: string, n: bigint) {
  if (n <= 0n) throw Error('INVALID_COMMAND');
  pay(s, n * feedPrice(sku));
  const bag = s.family!.supplies;
  bag[sku] = (bag[sku] ?? 0n) + n;
}
export function mastery(xp: bigint) {
  let lo = 0n,
    hi = 1n;
  while (50n * hi * (hi + 1n) <= xp) hi *= 2n;
  while (lo + 1n < hi) {
    const m = (hi + lo) / 2n;
    if (50n * m * (m + 1n) <= xp) lo = m;
    else hi = m;
  }
  return lo;
}
export function animalValue(s: GameState, sku: string) {
  const a = species.find((a) => a.product === sku);
  return a && mastery(s.operations?.xp[a.id] ?? 0n) >= 25n ? 10500 : 10000;
}
export function animalYield(base: number, n: bigint, premium: boolean, habitat: number, m: bigint) {
  return (
    (BigInt(base) *
      n *
      (premium ? BigInt(balance.feed.premiumYieldBps) : 10000n) *
      BigInt(10000 + balance.feed.habitatYieldBpsPerLevel * habitat) *
      (10000n + (m >= 10n ? 500n : 0n) + (m >= 100n ? 500n : 0n))) /
    1000000000000n
  );
}
export function feedQuote(s: GameState, u: Producer, automatic: boolean) {
  const a = animal(u.kind)!,
    o = s.operations!,
    b = o.budget;
  const m = mastery(o.xp[u.kind] ?? 0n);
  const have = s.family!.supplies[a.feed] ?? 0n;
  const keep = automatic ? (o.minimum[a.feed] ?? 0n) : 0n;
  const available = above(have, keep);
  const per = BigInt(a.feedQuantity) * (u.premium ? BigInt(balance.feed.premiumInputMultiplier) : 1n);
  const full = capacity(u);
  const need = above(per * full, available);
  const cost = need * feedPrice(a.feed);
  const spent = tickHour(s) > b.hour ? 0n : b.spent;
  const buy =
    automatic && s.automation.autoBuyFeed && cost + spent <= b.cap && cost + b.hold <= s.wallet.coins
      ? need
      : 0n;
  let quantity = min(full, (available + buy) / per);
  if (!u.partial && quantity < full) quantity = 0n;
  const yieldAt = (n: bigint, premium: boolean) => animalYield(a.baseYield, n, premium, u.habitat, m);
  return {
    have,
    keep,
    available,
    buy,
    spent,
    per,
    full,
    m,
    quantity,
    output: yieldAt(quantity, u.premium),
    standardCost: BigInt(a.feedQuantity) * full * feedPrice(a.feed),
    standard: yieldAt(full, false),
    premium: yieldAt(full, true),
  };
}
export function feed(s: GameState, u: Producer, automatic: boolean) {
  const a = animal(u.kind)!,
    q = feedQuote(s, u, automatic);
  if (!q.quantity || !u.enabled || u.batch || u.pending) return false;
  if (q.buy) {
    buyFeed(s, a.feed, q.buy);
    const b = s.operations!.budget;
    b.hour = tickHour(s);
    b.spent = q.spent + q.buy * feedPrice(a.feed);
  }
  const consumed = q.per * q.quantity;
  const bag = s.family!.supplies;
  bag[a.feed] = bag[a.feed]! - consumed;
  if (!bag[a.feed]) delete bag[a.feed];
  u.used += consumed;
  u.batch = {
    id: u.id + ':' + ++u.starts,
    recipe: a.product,
    input: a.feed,
    consumed,
    quantity: q.quantity,
    output: q.output,
    requiredQ: workForDuration(a.cycleSeconds * 1000),
    progressQ: 0n,
    premium: u.premium,
    habitat: u.habitat,
    mastery: q.m,
  };
  return true;
}
