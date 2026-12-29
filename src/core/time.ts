import { BPS_BASE, boundedBps, nonnegative } from './numeric';
import type { Bps } from './numeric';
export type UtcMs = number;
export type DurationMs = number;
export type WorkQ = bigint;
export const WORK_Q_PER_MS = BPS_BASE;

export function utcMs(value: number): UtcMs {
  if (!Number.isSafeInteger(value) || value < 0) throw new RangeError('Invalid UTC milliseconds');
  return value;
}
export function durationMs(value: number): DurationMs {
  if (!Number.isSafeInteger(value) || value <= 0) throw new RangeError('Invalid duration');
  return value;
}
export function elapsedMs(from: UtcMs, to: UtcMs): number {
  const delta = utcMs(to) - utcMs(from);
  if (delta < 0) throw new RangeError('Time cannot move backwards');
  return delta;
}
export function workForDuration(duration: DurationMs): WorkQ {
  return BigInt(durationMs(duration)) * WORK_Q_PER_MS;
}
export function efficiencyBps(mode: 'online' | 'offline', researchBonusBps: Bps): Bps {
  boundedBps(researchBonusBps);
  return mode === 'online' ? 10_000 : Math.min(9_000, 7_000 + researchBonusBps);
}
export function elapsedWorkQ(from: UtcMs, to: UtcMs, efficiency: Bps): WorkQ {
  return BigInt(elapsedMs(from, to)) * BigInt(boundedBps(efficiency));
}
// Source speed is unbounded via a rational multiplier represented in bigint bps.
export function advanceSourceWork(delta: WorkQ, speedBps: bigint, remainder: bigint): { progressQ: WorkQ; remainder: bigint } {
  nonnegative(remainder);
  if (remainder >= WORK_Q_PER_MS) throw new RangeError('Invalid source remainder');
  const raw = nonnegative(delta) * nonnegative(speedBps) + remainder;
  return { progressQ: raw / WORK_Q_PER_MS, remainder: raw % WORK_Q_PER_MS };
}
