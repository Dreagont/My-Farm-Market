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
    const onShelf = count(s.inventory, 'store.shelf');
    if (onShelf)
      deadline(service.unit * (s.stats.sold === 0n ? 1n : onShelf) - s.store.serviceQ, service.speed);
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
    settleRush(s, start, end, service, events);
  }
  if (legacy && mode === 'offline') discover(s);
  if (s.truck) s.truck = visit(s);
  return events;
}
