import { balance } from '../../content/catalog';
import { spec } from '../../content/stores';
import { ceilDiv } from '../../core/numeric';
import { workForDuration } from '../../core/time';
import { pay } from '../production';
import type { GameState } from '../state';

export type Role = 'cashier' | 'restocker';
export interface Worker {
  id: string;
  role: Role;
  lane: number;
  active: boolean;
  level: number;
  work: bigint;
  included: boolean;
}
const rules = balance.employee;
export const hireCost = (role: Role) => BigInt(rules.hirePrice[role]);
export const trainingCost = (w: Worker) => ceilDiv(hireCost(w.role) * BigInt(w.level + 1) ** 2n, 2n);
function onboard(s: GameState, role: Role, lane: number, included: boolean) {
  s.employees.push({
    id: 'crew:' + (s.employees.length + 1),
    role,
    lane,
    active: true,
    level: 0,
    work: 0n,
    included,
  });
}
export function commission(s: GameState, previous: number) {
  const tier = spec(s.store.tier),
    old = spec(previous);
  for (let lane = old.includedCrew ? old.checkoutLanes : 0; lane < tier.checkoutLanes; lane++)
    onboard(s, 'cashier', lane, true);
  while (s.employees.filter((w) => w.included).length < tier.includedCrew) onboard(s, 'restocker', 0, true);
}
export type StaffIntent =
  | { type: 'Hire'; payload: { role: Role; lane: number; price: string } }
  | { type: 'Train'; payload: { price: string } }
  | { type: 'AssignWorker'; payload: { lane: number; active: boolean } };
export function staff(s: GameState, c: StaffIntent & { targetId: string }) {
  const tier = spec(s.store.tier);
  if (!s.store.market) throw Error('NOT_UNLOCKED');
  const worker = s.employees.find((w) => w.id === c.targetId);
  if (c.type === 'Train') {
    if (!worker || worker.level >= rules.maxRoleTrainingLevel) throw Error('INVALID_TARGET');
    const price = trainingCost(worker);
    if (c.payload.price !== String(price)) throw Error('STALE_STATE');
    pay(s, price);
    worker.level++;
    return 1n;
  }
  const lane = c.payload.lane;
  const role = c.type === 'Hire' ? c.payload.role : worker?.role;
  if (
    !Number.isInteger(lane) ||
    lane < 0 ||
    lane >= tier.checkoutLanes ||
    !role ||
    !['cashier', 'restocker'].includes(role) ||
    (role === 'restocker' && lane !== 0)
  )
    throw Error('INVALID_TARGET');
  if (
    role === 'cashier' &&
    s.employees.filter((w) => w !== worker && w.role === role && w.lane === lane).length >= 2
  )
    throw Error('LANE_FULL');
  if (c.type === 'Hire') {
    if (c.targetId !== s.store.id || s.employees.length >= tier.employeeCapacity)
      throw Error('CAPACITY_FULL');
    if (String(hireCost(role)) !== c.payload.price) throw Error('STALE_STATE');
    pay(s, hireCost(role));
    onboard(s, role, lane, false);
  } else {
    if (!worker || typeof c.payload.active !== 'boolean') throw Error('INVALID_TARGET');
    Object.assign(worker, c.payload);
  }
  return 1n;
}

// Common denominator for 2/3/4 lanes, quarter relief, training and T3's 1/60 sub-credit.
export const scale = 2400n;
export const serviceDen = workForDuration(1000) * scale;
export function rates(s: GameState) {
  const t = spec(s.store.tier),
    lanes = BigInt(t.checkoutLanes);
  const demand = scale * BigInt(t.rateNum);
  const perWorker = demand / BigInt(t.includedCrew - t.checkoutLanes);
  const minimum = BigInt(rules.restockMinimumUnitsPerSecond) * scale;
  const used = new Set<number>();
  const team = s.employees.map((w) => {
    const cash = w.role === 'cashier';
    const base = cash
      ? demand / lanes / (used.has(w.lane) ? 4n : 1n)
      : perWorker > minimum
        ? perWorker
        : minimum;
    if (w.active && cash) used.add(w.lane);
    return { w, rate: w.active ? (base * BigInt(10000 + w.level * rules.trainingBonusBps)) / 10000n : 0n };
  });
  const total = (role: Role) => team.reduce((n, x) => n + (x.w.role === role ? x.rate : 0n), 0n);
  return { team, checkout: total('cashier'), restock: total('restocker'), demand };
}
export function recordWork(s: GameState, role: Role, n: bigint) {
  if (!n) return;
  const m = s.store.market!,
    team = rates(s).team.filter((x) => x.w.role === role && x.rate);
  function gcd(a: bigint, b: bigint): bigint {
    return b ? gcd(b, a % b) : a;
  }
  const step = team.reduce((v, x) => gcd(v, x.rate), 0n);
  for (const x of team) x.rate /= step;
  const total = team.reduce((v, x) => v + x.rate, 0n);
  if (!total) throw Error('NO_STAFF');
  // Periodic weighted shares. The cursor advances only on completed work.
  const start = m[role],
    end = start + n;
  let prefix = 0n;
  for (const { w, rate } of team) {
    const share = (k: bigint) =>
      (k / total) * rate +
      (k % total <= prefix ? 0n : (k % total) - prefix < rate ? (k % total) - prefix : rate);
    w.work += share(end) - share(start);
    prefix += rate;
  }
  m[role] = end;
}
