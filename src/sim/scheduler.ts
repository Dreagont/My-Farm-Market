import { sample } from './queries/throughput';
import { advise } from './queries/bottleneck';
import { automate, complete, canStock } from './automation';
import { visit } from './shops/truck';
import { discover } from './chests';
import { workPress, routeJuice } from './factory';
import { ceilDiv } from '../core/numeric';
import { efficiencyBps, elapsedWorkQ, utcMs } from '../core/time';
import { count } from './inventory';
import type { GameState, Event, Sale } from './state';

import { rushBoundary, rushFactor, settleRush } from './events/rush';
import { workMega } from './mega';
import { serviceRate, serviceUnit } from './retail';
export { serviceUnit };
export type Mode = 'online' | 'offline';
// Operates only on a caller-owned draft. Integrate [start,end), then resolve
// priority 20 in stable entity order, followed by 60. Manual commands run last.
export function advanceTo(s: GameState, target: number, mode: Mode) {
  const events: (Event | Sale)[] = [];
  const h = s.header;
  // Pre-P04 farms settle their absence with base prices and no discovery
  // progress. Capture the baseline only when that legacy interval is complete.
  const legacy = !s.family && s.world.maps.farm_home!.ownedPlotIds.length >= 2;
  if (legacy && mode === 'online') discover(s);
  const rate = efficiencyBps(mode, 0);
  const baseService = serviceRate(s.store.tier, rate);
  const fields = [...s.fields].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  while (h.simulatedThroughUtc < utcMs(target)) {
    let end = Math.min(target, rushBoundary(s));
    const service = { unit: baseService.unit, speed: baseService.speed * rushFactor(s) };
    const deadline = (remaining: bigint, speed: bigint) => {
      const dt = ceilDiv(remaining, speed);
      if (dt === 0n) throw Error('Non-progressing deadline');
      if (dt < BigInt(end - h.simulatedThroughUtc)) end = h.simulatedThroughUtc + Number(dt);
    };
    for (const { crop } of fields)
      if (crop.kind === 'growing') deadline(crop.requiredQ - crop.progressQ, BigInt(rate));
    if (s.press?.batch) deadline(s.press.batch.requiredQ - s.press.batch.progressQ, BigInt(rate));
    for (const u of s.operations?.units ?? [])
      if (u.batch) deadline(u.batch.requiredQ - u.batch.progressQ, BigInt(rate));
    if (
      s.automation.autoBuyFeed &&
      s.operations?.units.some((u) => u.repeat && !u.batch && !u.pending && u.enabled)
    )
      end = Math.min(end, (Math.floor(h.simulatedThroughUtc / 3600000) + 1) * 3600000);
    const onShelf = count(s.inventory, 'store.shelf');
    if (onShelf)
      deadline(
        service.unit * (s.stats.sold === 0n || canStock(s) ? 1n : onShelf) - s.store.serviceQ,
        service.speed,
      );
    if (s.operations) {
      const o = s.operations;
      const active =
        fields.some((f) => f.crop.kind === 'growing') ||
        onShelf ||
        o.units.some((u) => u.batch) ||
        !o.previous ||
        o.startUsed !==
          s.inventory.stacks.reduce((n, i) => n + (i.place.startsWith('warehouse.') ? i.qty : 0n), 0n) ||
        o.startCost !== s.wallet.lifetimeSpending ||
        o.startSold !== s.stats.sold ||
        o.startHarvest !== s.stats.harvested ||
        o.previous.production ||
        o.previous.input ||
        o.previous.sold ||
        o.previous.cost ||
        o.previous.used !== o.previous.initial;
      if (active) end = Math.min(end, o.since + 60000);
      else if (end >= o.since + 60000) o.since += Math.floor((end - o.since - 1) / 60000) * 60000;
      if (o.hint && h.simulatedThroughUtc < o.hintAt + 60000) end = Math.min(end, o.hintAt + 60000);
    }
    const start = h.simulatedThroughUtc;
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
    workMega(s, work);
    workPress(s, work);
    routeJuice(s);
    if (s.operations) {
      // Output cannot pay a customer whose checkout was due before completion.
      if (end > start + 1) settleRush(s, start, end - 1, service, events);
      complete(s, work);
      automate(s, true);
      settleRush(s, end - 1, end, service, events);
      automate(s);
      sample(s);
      advise(s);
    } else settleRush(s, start, end, service, events);
  }
  if (legacy && mode === 'offline') discover(s);
  if (s.truck) s.truck = visit(s);
  return events;
}
