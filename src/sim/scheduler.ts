import { stand, starter, sizes } from '../content/foundation';
import { ceilDiv } from '../core/numeric';
import { efficiencyBps, elapsedWorkQ, utcMs, workForDuration } from '../core/time';
import { count } from './inventory';
import type { GameState, Event } from './state';

export const serviceUnit = workForDuration(stand.rateDen * 1000);
export type Mode = 'online' | 'offline';
type Sale = Event & { sku: string; unitPrice: bigint; total: bigint; period: 'base' };

function settle(s: GameState, work: bigint, end: number, events: (Event | Sale)[]) {
  const credit = s.store.serviceQ + work * BigInt(stand.rateNum);
  s.store.serviceQ = credit % serviceUnit;
  let capacity = credit / serviceUnit;
  for (const stack of s.inventory.stacks) {
    if (!capacity) break;
    if (stack.place !== 'store.shelf') continue;
    const qty = stack.qty < capacity ? stack.qty : capacity;
    const sample = stack.sample;
    const multiplier = sample
      ? sizes.find((r) => r[0] === sample.size)![4] * (sample.double ? 2 : 1) * (sample.golden ? 3 : 1)
      : 1;
    const unitPrice = BigInt(starter.salePrice) * BigInt(multiplier);
    const total = unitPrice * qty;
    stack.qty -= qty;
    capacity -= qty;
    s.wallet.coins += total;
    s.wallet.lifetimeRetailRevenue += total;
    s.stats.sold += qty;
    const id = 'retail:' + s.stats.sold;
    events.push({
      type: 'RetailSaleRecorded',
      eventId: id,
      sourceOperationId: id,
      occurredAtUtc: end,
      targetId: s.store.id,
      sku: stack.sku,
      qty,
      unitPrice,
      total,
      period: 'base',
    });
  }
  s.inventory.stacks = s.inventory.stacks.filter((x) => x.qty > 0n);
}

// Operates only on a caller-owned draft. Integrate [start,end), then resolve
// priority 20 in stable entity order, followed by 60. Manual commands run last.
export function advanceTo(s: GameState, target: number, mode: Mode) {
  const events: (Event | Sale)[] = [];
  const h = s.header;
  const rate = efficiencyBps(mode, 0);
  const fields = [...s.fields].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  while (h.simulatedThroughUtc < utcMs(target)) {
    let end = target;
    const deadline = (remaining: bigint, speed: bigint) => {
      const dt = ceilDiv(remaining, speed);
      if (dt === 0n) throw Error('Non-progressing deadline');
      if (dt < BigInt(end - h.simulatedThroughUtc)) end = h.simulatedThroughUtc + Number(dt);
    };
    for (const { crop } of fields)
      if (crop.kind === 'growing') deadline(crop.requiredQ - crop.progressQ, BigInt(rate));
    const onShelf = count(s.inventory, 'store.shelf');
    if (onShelf)
      deadline(
        serviceUnit * (s.stats.sold === 0n ? 1n : onShelf) - s.store.serviceQ,
        BigInt(rate * stand.rateNum),
      );
    const work = elapsedWorkQ(h.simulatedThroughUtc, end, rate);
    h.workQ += work;
    h.simulatedThroughUtc = end;
    for (const f of fields) {
      if (f.crop.kind !== 'growing') continue;
      f.crop.progressQ += work;
      if (f.crop.progressQ < f.crop.requiredQ) continue;
      const { progressQ: _progress, ...snapshot } = f.crop;
      f.crop = { ...snapshot, kind: 'ripe', lootTableSnapshotId: 'clear' };
      events.push({
        type: 'Ripe',
        eventId: 'ripe:' + snapshot.cycleId,
        sourceOperationId: snapshot.cycleId,
        occurredAtUtc: end,
        targetId: f.id,
        qty: snapshot.yieldSnapshot,
      });
    }
    settle(s, work, end, events);
  }
  return events;
}
