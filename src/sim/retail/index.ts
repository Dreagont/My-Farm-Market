import { preferred } from './customers';
import { recordWork } from '../employees';
import { animalValue } from '../animals';
import { balance } from '../../content/catalog';
import { stand } from '../../content/foundation';
import { ceilDiv } from '../../core/numeric';
import { workForDuration } from '../../core/time';
import { discover, fragments, periodAt, rules } from '../chests';
import type { Stack } from '../inventory';
import { retailPrice, rotate } from '../market';
import type { Event, GameState, Sale } from '../state';

export const serviceUnit = workForDuration(stand.rateDen * 1000);
export const receiptLimit = 16;

// Base owner-run demand and checkout have the same catalog rate.
export function serviceRate(tier: number, efficiency: number) {
  const config = balance.storeTiers.find((item) => item.tier === tier);
  if (!config) throw Error('INVALID_TIER');
  return { unit: workForDuration(config.rateDen * 1000), speed: BigInt(efficiency) * BigInt(config.rateNum) };
}

import { multiplierFor } from '../specimens/quality';
export { multiplierFor };

interface Candidate {
  item: Stack;
  demandBps: number;
  masteryBps?: number;
  multiplier: number;
  unitPrice: bigint;
}

// Keep one economic stack per highest-priority SKU. Equal priority rotates
// over SKU IDs, independent of the number of quality variants on the shelf.
function rotation(s: GameState, shelf: Stack[]) {
  const f = s.family;
  let best = -1n;
  const choices = new Map<string, Candidate>();
  for (const item of shelf) {
    if (!item.qty) continue;
    const { sku } = item;
    const demandBps = f?.demand[sku] ?? 10_000;
    const multiplier = multiplierFor(item.sample);
    const masteryBps = animalValue(s, sku);
    const unitPrice = retailPrice(sku, multiplier, demandBps, masteryBps);
    let score = 0n;
    if (f?.policy === 'demand') score = BigInt(demandBps);
    if (f?.policy === 'price') score = unitPrice;
    if (f?.policy === 'pinned' && f.pins.includes(sku)) score = BigInt(f.pins.length - f.pins.indexOf(sku));
    if (s.store.market && preferred(s, sku)) score += 1n << 100n;
    if (score < best) continue;
    if (score > best) {
      best = score;
      choices.clear();
    }
    if (!choices.has(sku))
      choices.set(sku, {
        item,
        demandBps,
        multiplier,
        unitPrice,
        ...(masteryBps > 10000 ? { masteryBps } : {}),
      });
  }
  const last = f?.last ?? '';
  const keys = [...choices.keys()].sort();
  return [...keys.filter((id) => id > last), ...keys.filter((id) => id <= last)].map((id) =>
    choices.get(id)!,
  );
}

function limitByDiscovery(s: GameState, limit: bigint) {
  if (!s.family) return limit;
  for (const [id, baseline] of Object.entries(s.family.eligible)) {
    if (fragments(s, id) !== undefined) continue;
    const remaining = baseline + BigInt(rules.discoveryPaidUnits) - s.stats.sold;
    if (remaining > 0n && remaining < limit) limit = remaining;
  }
  return limit;
}

// Integrate service once. Cut each run at stock, discovery or UTC pricing
// boundaries. Empty time costs constant work even after long absences.
export function settle(
  s: GameState,
  start: number,
  end: number,
  { unit, speed }: ReturnType<typeof serviceRate>,
  events: (Event | Sale)[],
) {
  const initial = s.store.serviceQ;
  const credit = initial + BigInt(end - start) * speed;
  s.store.serviceQ = credit % unit;
  const capacity = credit / unit;
  const checkoutAt = (index: bigint) => start + Number(ceilDiv(index * unit - initial, speed));
  const shelf = capacity
    ? s.inventory.stacks.filter(
        (i) =>
          i.place === 'store.shelf' &&
          i.owner === s.store.id &&
          (!s.store.market || s.store.market.shelves.some((r) => r.enabled && r.id === i.fixture)),
      )
    : [];
  let served = 0n;
  while (served < capacity && shelf.length) {
    const first = checkoutAt(served + 1n);
    rotate(s, first);
    const f = s.family;
    const group = rotation(s, shelf);
    if (!group.length) break;
    const width = BigInt(group.length);
    const through = Math.min(end, (periodAt(first) + 1) * 300_000 - 1);
    const beforeRollover = (initial + BigInt(through - start) * speed) / unit - served;
    let n = limitByDiscovery(s, beforeRollover);
    // A category change ends an aggregate run. Single-SKU runs are bounded by the stock ledger.
    if (s.store.market && shelf.some((i) => i.qty && i.sku !== group[0]!.item.sku)) n = 1n;
    for (const { item } of group) if (item.qty * width < n) n = item.qty * width;
    const apple = group.findIndex(({ item }) => item.sku === 'apple');
    const untilEligible = 5n - (f?.sold.apple ?? 0n);
    if (f && apple >= 0 && untilEligible > 0n) {
      const cut = (untilEligible - 1n) * width + BigInt(apple + 1);
      if (cut < n) n = cut;
    }

    // The bounded save trail records exact per-buyer timestamps regardless
    // of chunk size. The output ledger can aggregate repeated rotations.
    const at = (i: bigint) => group[Number((i - 1n) % width)]!;
    const receipt = (i: bigint, qty: bigint): Sale => {
      const { item, ...price } = at(i);
      const id = 'retail:' + (s.stats.sold + i);
      return {
        type: 'RetailSaleRecorded',
        eventId: id,
        sourceOperationId: id,
        occurredAtUtc: checkoutAt(served + i),
        targetId: s.store.id,
        sku: item.sku,
        qty,
        ...price,
        total: price.unitPrice * qty,
        period: f ? String(f.period) : 'base',
      };
    };
    const sales = (s.store.sales ??= []);
    const tail = BigInt(receiptLimit);
    for (let i = n > tail ? n - tail + 1n : 1n; i <= n; i++) {
      const sale = receipt(i, 1n);
      sales.push(sale);
      if (n <= tail) events.push(sale);
    }
    if (sales.length > receiptLimit) sales.splice(0, sales.length - receiptLimit);
    for (let i = n > width ? n - width + 1n : 1n; i <= n; i++) {
      const qty = ceilDiv(i, width);
      const { item, unitPrice } = at(i);
      item.qty -= qty;
      s.wallet.coins += unitPrice * qty;
      s.wallet.lifetimeRetailRevenue += unitPrice * qty;
      if (f) f.sold[item.sku] = (f.sold[item.sku] ?? 0n) + qty;
      if (n > tail) events.push(receipt(i, qty));
    }
    if (s.store.market) {
      const m = s.store.market;
      if (n > 1n) {
        const k = group[0]!.item.sku;
        const start = m.cashier;
        for (let i = 0n; i < 10n && i < n; i++) {
          m.cashier = start + i;
          if (!preferred(s, k)) m.substitutions += ceilDiv(n - i, 10n);
        }
        m.cashier = start;
      } else if (!preferred(s, group[0]!.item.sku)) m.substitutions++;
      m.sold += n;
      recordWork(s, 'cashier', n);
    }
    s.stats.sold += n;
    served += n;
    if (f) {
      f.last = at(n).item.sku;
      discover(s);
    }
  }
  if (served) s.inventory.stacks = s.inventory.stacks.filter((i) => i.qty > 0n);
  rotate(s, end);
  return capacity;
}
