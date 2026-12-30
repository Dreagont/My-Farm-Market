import { rates, serviceDen } from '../employees';
import { count } from '../inventory';
import { min } from '../production';
import type { GameState } from '../state';
import { category } from './layout';

// Repeating weighted preferences, independent of the number of actors on screen.
// No individual patience penalty. Unavailable categories accept substitution.
const groups = [
  'Produce',
  'Pantry',
  'Animal',
  'Produce',
  'Pantry',
  'Produce',
  'Animal',
  'Produce',
  'Pantry',
  'Produce',
];
export function preferred(s: GameState, sku: string) {
  const kind = category(sku);
  return groups[Number(s.store.market!.cashier % 10n)] === (kind === 'Chilled' ? 'Animal' : kind);
}
export function saleable(s: GameState) {
  if (!s.store.market) return count(s.inventory, 'store.shelf');
  const ids = new Set(s.store.market.shelves.filter((r) => r.enabled).map((r) => r.id));
  return s.inventory.stacks.reduce((n, i) => n + (i.fixture && ids.has(i.fixture) ? i.qty : 0n), 0n);
}
export function checkout(s: GameState, efficiency: number) {
  const { checkout, demand } = rates(s);
  return { speed: min(demand, checkout) * BigInt(efficiency), unit: serviceDen };
}
export function recordDemand(s: GameState, work: bigint, factor: bigint) {
  const m = s.store.market!;
  const speed = rates(s).demand * factor;
  const now = s.header.simulatedThroughUtc;
  const elapsed = now - m.since;
  // Jump over complete empty windows without drifting the reporting clock.
  // The scheduler already cuts active windows and changes in efficiency.
  if (elapsed > 60000) {
    const skip = Math.floor((elapsed - 1) / 60000) * 60000;
    const idle = (work * BigInt(skip)) / BigInt(elapsed);
    m.since += skip;
    m.score = 0;
    m.demandQ = (m.demandQ + speed * idle) % serviceDen;
    work -= idle;
  }
  const credit = m.demandQ + speed * work;
  m.demand += credit / serviceDen;
  m.demandQ = credit % serviceDen;
  if (s.header.simulatedThroughUtc - m.since >= 60000) {
    m.score = m.demand ? Number(min(100n, (m.sold * 100n) / m.demand)) : m.score;
    m.sold = m.demand = 0n;
    m.since = s.header.simulatedThroughUtc;
  }
}
