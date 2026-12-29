import { products } from '../market';
import { count } from '../inventory';
import { ceilDiv } from '../../core/numeric';
import { efficiencyBps } from '../../core/time';
import { serviceRate, settle } from '../retail';
import type { GameState } from '../state';

// Master §6.7. Real-time windows, independent of offline efficiency.
const rules = { warningMs: 30_000, activeMs: 60_000, speed: 10n, groups: 15, combo: 50n } as const;

export type RushIntent =
  | { type: 'CallRush'; payload: { sequence: string } }
  | { type: 'CloseRush'; payload: { sequence: string } };

// Missing on legacy farms and until the tutorial ticket is committed.
// Keep the closed report as the durable consumption record.
export interface RushState {
  phase: 'Warning' | 'Active' | 'Summary' | 'Idle';
  commandId: string;
  startUtc: number;
  endUtc: number;
  baselineSold: bigint;
  baselineRevenue: bigint;
  potential: bigint;
  units: bigint;
  revenue: bigint;
  emptyMs: number;
}

// A Mega sale increases recognized revenue but never passes the checkout.
function checkoutRevenue(s: GameState) {
  return s.wallet.lifetimeRetailRevenue - (s.mega?.revenue ?? 0n) - (s.collection?.revenue ?? 0n);
}

function hasStock(s: GameState) {
  return s.inventory.stacks.some(
    (item) =>
      item.qty > 0n &&
      products.includes(item.sku) &&
      ((item.place === 'warehouse.free' && !item.owner) ||
        (item.place === 'store.shelf' && item.owner === s.store.id)),
  );
}

export function rushView(s: GameState) {
  const r = s.rush;
  const ticket = !r && s.stats.sold > 0n;
  const canCall = ticket && hasStock(s);
  const phase: RushState['phase'] | 'WaitingForStock' =
    r?.phase ?? (ticket && !canCall ? 'WaitingForStock' : 'Idle');
  const now = s.header.simulatedThroughUtc;
  const deadline = rushBoundary(s);
  const remainingMs = Number.isFinite(deadline) ? deadline - now : 0;
  const units = r?.units ?? 0n;
  const emptyMs = r?.emptyMs ?? 0;
  const hasReport = !!r && (phase === 'Summary' || phase === 'Idle');
  const reason: string = canCall
    ? ''
    : phase === 'WaitingForStock'
      ? 'Harvest a crop before calling the bus.'
      : phase === 'Warning' || phase === 'Active'
        ? 'Your bus is already booked.'
        : hasReport
          ? 'Tutorial ticket used.'
          : 'Make your first sale to earn a ticket.';
  return {
    phase,
    sequence: r ? '1' : '0',
    ticket,
    canCall,
    reason,
    remainingMs,
    groups: hasReport
      ? rules.groups
      : phase === 'Active'
        ? 1 + Math.floor(((rules.activeMs - remainingMs) * rules.groups) / rules.activeMs)
        : 0,
    combo: Number(units < rules.combo ? units : rules.combo),
    potential: r?.potential ?? 0n,
    units,
    revenue: r?.revenue ?? 0n,
    emptyMs,
    hasReport,
    tip: emptyMs
      ? 'Grow a reserve and restock before the last item sells.'
      : 'Keep shelves full and upgrade your store for faster checkout.',
  };
}

export function rushCommand(s: GameState, c: RushIntent & { targetId: string; commandId: string }) {
  if (c.targetId !== s.store.id) throw Error('INVALID_TARGET');
  if (Object.keys(c.payload).length !== 1 || c.payload.sequence !== (s.rush ? '1' : '0'))
    throw Error('STALE_STATE');
  if (c.type === 'CloseRush') {
    if (s.rush?.phase !== 'Summary') throw Error('STALE_STATE');
    s.rush.phase = 'Idle';
    return 1n;
  }
  if (s.rush || !s.stats.sold) throw Error('LOCKED');
  if (!hasStock(s)) throw Error('NOT_ENOUGH_ITEMS');
  const startUtc = s.header.simulatedThroughUtc + rules.warningMs;
  const endUtc = startUtc + rules.activeMs;
  if (endUtc > 8640000000000000) throw Error('INVALID_TIME');
  s.rush = {
    phase: 'Warning',
    commandId: c.commandId,
    startUtc,
    endUtc,
    baselineSold: s.stats.sold,
    baselineRevenue: checkoutRevenue(s),
    potential: 0n,
    units: 0n,
    revenue: 0n,
    emptyMs: 0,
  };
  return 1n;
}

export function rushBoundary(s: GameState) {
  const r = s.rush;
  if (r?.phase === 'Warning') return r.startUtc;
  if (r?.phase === 'Active') return r.endUtc;
  return Infinity;
}

export function rushFactor(s: GameState) {
  return s.rush?.phase === 'Active' ? rules.speed : 1n;
}

// Scheduler cuts at stock exhaustion and both UTC boundaries. Work on
// [start,end) produces the checkouts due through end, including its last ms.
// Accumulate emitted sales, including aggregate runs beyond the 16-buyer tail.
export function settleRush(...args: Parameters<typeof settle>) {
  const [s, start, end, , events] = args;
  const r = s.rush;
  const before = events.length;
  if (r?.phase === 'Active' && !count(s.inventory, 'store.shelf')) r.emptyMs += end - start;
  const capacity = settle(...args);
  if (r?.phase === 'Warning' && end === r.startUtc) {
    r.phase = 'Active';
    r.baselineSold = s.stats.sold;
    r.baselineRevenue = checkoutRevenue(s);
  } else if (r?.phase === 'Active') {
    r.potential += capacity;
    for (let i = before; i < events.length; i++) {
      const sale = events[i]!;
      if (sale.type !== 'RetailSaleRecorded' || !('total' in sale)) continue;
      r.units += sale.qty;
      r.revenue += sale.total;
    }
    if (end === r.endUtc) r.phase = 'Summary';
  }
}

function check(condition: boolean) {
  if (!condition) throw Error('INVALID_RUSH');
}

export function validateRush(s: GameState) {
  const r = s.rush;
  const calls = s.receipts.filter((receipt) => receipt.events[0]?.type === 'CallRush');
  const closes = s.receipts.filter((receipt) => receipt.events[0]?.type === 'CloseRush');
  if (!r) {
    check(!calls.length && !closes.length);
    return;
  }
  const now = s.header.simulatedThroughUtc;
  const callUtc = r.startUtc - rules.warningMs;
  check(callUtc >= 0 && callUtc <= now && r.endUtc === r.startUtc + rules.activeMs);
  if (now < r.startUtc) check(r.phase === 'Warning');
  else if (now < r.endUtc) check(r.phase === 'Active');
  else check(r.phase === 'Idle' || r.phase === 'Summary');

  const call = calls[0];
  const close = closes[0];
  const evicted = s.receipts.length === 512;
  check(calls.length <= 1 && closes.length <= 1);
  if (call) {
    check(call.commandId === r.commandId && call.appliedAtUtc === callUtc && call.events[0]?.qty === 1n);
    check(call.intentKey === '[["sequence","0"]]');
  } else check(evicted);
  if (close) {
    check(r.phase === 'Idle' && close.appliedAtUtc >= r.endUtc && close.events[0]?.qty === 1n);
    check(close.intentKey === '[["sequence","1"]]');
  } else if (r.phase === 'Idle') check(evicted && !call);

  // Bound demand even with tier changes, mode switches and initial service credit.
  const elapsed = Math.min(rules.activeMs, Math.max(0, now - r.startUtc));
  const low = serviceRate(1, efficiencyBps('offline', 0));
  const high = serviceRate(s.store.tier, efficiencyBps('online', 0));
  const duration = BigInt(elapsed) * rules.speed;
  check(r.potential >= (duration * low.speed) / low.unit);
  check(r.potential <= ceilDiv(duration * high.speed, high.unit));
  check(r.emptyMs <= elapsed && r.units <= r.potential && !!r.units === !!r.revenue);
  check(r.units === r.potential || r.emptyMs > 0);
  const soldAfter = s.stats.sold - r.baselineSold - r.units;
  const earnedAfter = checkoutRevenue(s) - r.baselineRevenue - r.revenue;
  check(soldAfter >= 0n && earnedAfter >= 0n && !!soldAfter === !!earnedAfter);
  if (r.phase === 'Warning') return;
  if (r.phase === 'Active') check(soldAfter === 0n);

  // Reconcile the report and any later checkout totals with all retained sales.
  const sales = s.store.sales ?? [];
  let units = 0n,
    revenue = 0n,
    laterUnits = 0n,
    laterRevenue = 0n;
  for (const sale of sales) {
    if (sale.occurredAtUtc > r.endUtc) {
      laterUnits += sale.qty;
      laterRevenue += sale.total;
    } else if (sale.occurredAtUtc > r.startUtc) {
      units += sale.qty;
      revenue += sale.total;
    }
  }
  check(units <= r.units && revenue <= r.revenue);
  check(laterUnits <= soldAfter && laterRevenue <= earnedAfter);
  if (soldAfter <= BigInt(sales.length)) check(laterUnits === soldAfter && laterRevenue === earnedAfter);
  if (soldAfter + r.units <= BigInt(sales.length)) check(units === r.units && revenue === r.revenue);
}
