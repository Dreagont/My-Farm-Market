import { balance } from '../content/catalog';
import { ceilDiv } from '../core/numeric';
import type { GameState } from './state';

export type Totals = Record<string, bigint>;
export interface Batch {
  id: string;
  recipe: string;
  input: string;
  consumed: bigint;
  quantity: bigint;
  output: bigint;
  requiredQ: bigint;
  progressQ: bigint;
  premium: boolean;
  habitat: number;
  mastery: bigint;
}
export interface Producer {
  id: string;
  kind: string;
  level: number;
  habitat: number;
  premium: boolean;
  priority: number;
  partial: boolean;
  repeat: boolean;
  enabled: boolean;
  limit: bigint;
  reserve: number;
  batch?: Batch | undefined;
  pending?: string | undefined;
  starts: bigint;
  completed: bigint;
  used: bigint;
  made: bigint;
}
export type FieldPolicy = { plant: string; water: boolean; harvest: boolean };
export interface Operations {
  delivered: boolean;
  kit: boolean;
  saveCarrots: boolean;
  units: Producer[];
  xp: Totals;
  tools: string[];
  fields: Record<string, FieldPolicy>;
  stock: boolean;
  priority: string[];
  minimum: Totals;
  budget: { hour: number; spent: bigint; cap: bigint; hold: bigint };
  changes: bigint;
  investment: bigint;
  bulk: { id: string; result: string; qty: bigint }[];
  since: number;
  startUsed: bigint;
  startSold: bigint;
  startHarvest: bigint;
  startIncome: bigint;
  startCost: bigint;
  startMade: bigint;
  startInput: bigint;
  previous?:
    | {
        ms: number;
        production: bigint;
        input: bigint;
        sold: bigint;
        income: bigint;
        cost: bigint;
        used: bigint;
        initial: bigint;
      }
    | undefined;
  hint: string;
  hintAt: number;
}
export const blankPolicy = (): FieldPolicy => ({ plant: '', water: false, harvest: false });
export function tickHour(s: GameState) {
  return Math.floor(s.header.simulatedThroughUtc / 3600000);
}
export const min = (a: bigint, b: bigint) => (a < b ? a : b);
export const above = (a: bigint, b: bigint) => (a > b ? a - b : 0n);
export const compare = (a: Producer, b: Producer) =>
  a.priority - b.priority || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
export function freshUnit(id: string, kind: string): Producer {
  return {
    id,
    kind,
    level: 1,
    habitat: 0,
    premium: false,
    priority: 100,
    partial: true,
    repeat: false,
    enabled: true,
    limit: 0n,
    reserve: 1,
    starts: 0n,
    completed: 0n,
    used: 0n,
    made: 0n,
  };
}
export function pay(s: GameState, cost: bigint) {
  if (cost < 0n || s.wallet.coins < cost) throw Error('NOT_ENOUGH_MONEY');
  s.wallet.coins -= cost;
  s.wallet.lifetimeSpending += cost;
}

// Invert the integer geometric inequality, including the rational cost tail.
const cache = new Map<number, { capacity: bigint; cost: bigint }>();
function curve(level: number, key: 'yield' | 'nextLevelCost') {
  const anchors = balance.fieldAnchors;
  const next = anchors.find((a) => a.level >= level);
  if (next?.level === level) return BigInt(next[key]);
  let n: bigint,
    target: bigint,
    den = 1n;
  if (next) {
    const prior = anchors[anchors.indexOf(next) - 1]!;
    n = BigInt(next.level - prior.level);
    const k = BigInt(level - prior.level);
    target = BigInt(prior[key]) ** (n - k) * BigInt(next[key]) ** k;
  } else {
    const last = anchors.at(-1)!,
      k = BigInt(level - last.level);
    n = 100n;
    target = BigInt(last[key]) ** n * (key === 'yield' ? 2n : 41n) ** k;
    if (key !== 'yield') den = 20n ** k;
  }
  let lo = 0n,
    hi = 1n;
  while (hi ** n * den < target) hi *= 2n;
  while (lo + 1n < hi) {
    const m = (lo + hi) / 2n;
    if (m ** n * den < target) lo = m;
    else hi = m;
  }
  return hi;
}
export function levelStats(level: number) {
  let row = cache.get(level);
  if (!row) {
    row = { capacity: curve(level, 'yield') / 4n, cost: curve(level, 'nextLevelCost') };
    cache.set(level, row);
  }
  return row;
}
export function capacity(u: Producer) {
  const max = levelStats(u.level).capacity;
  return u.limit ? min(u.limit, max) : max;
}
export function price(u: Producer, base: number, habitat: boolean) {
  return habitat
    ? ceilDiv(BigInt(base * (u.habitat + 1) ** 2), 4n)
    : ceilDiv(levelStats(u.level).cost * BigInt(base), 1500n);
}
export function harvestCycles(s: GameState) {
  // Old profiles retained the last twenty finds and receipts, but no count.
  // A Family harvest earned 12 or 13 XP. Use only provable cycles.
  if (s.stats.cycles !== undefined) return s.stats.cycles;
  const known = BigInt(
    Math.max(
      s.collection?.latest.length ?? 0,
      s.receipts.filter((r) => r.events[0]?.type === 'Harvest').length,
    ),
  );
  const lower = ceilDiv(s.stats.masteryXp, 13n);
  return known > lower ? known : lower;
}
