import { clearGoldenBps } from '../../content/foundation';
import { nonnegative } from '../../core/numeric';
import type { Stream } from '../../core/rng';
import { workForDuration } from '../../core/time';
import { priceOf } from '../market';

// Master §6.9 (WEB_BALANCE_V3). The pedestal is a home landmark, never a plot.
export const pedestal = 'mega:farm_home';
export const thresholdQ = workForDuration(420_000);
export const waterQ = workForDuration(15_000);
export const cooldown = 60_000;
export const maxFertilizer = 5;
export const milestones = [1, 10, 100, 1000, 10000];
export const cycleId = (sequence: bigint) => pedestal + ':' + sequence;

export interface MegaSnapshot {
  megaCycleId: string;
  weightGram: bigint;
  previousGram: bigint;
  price: bigint;
  mutation: 'none' | 'golden';
  roll: number;
  fertilizerCount: number;
  harvestedAtUtc: number;
}

export interface Cycle {
  megaCycleId: string;
  skin: 'carrot';
  seedSource: 'tutorial' | 'supply';
  plantedAtUtc: number;
  workQ: bigint;
  weightGram: bigint;
  growthRemainder: bigint;
  feedRemainder: bigint;
  fertilizerCount: number;
  lastWaterAtUtc?: number | undefined;
  waterCount: number;
  feedsBySku: Record<string, bigint>;
  rng: Stream;
  pending?: MegaSnapshot | undefined;
}

export interface MegaState {
  id: typeof pedestal;
  sequence: bigint;
  recordGram: bigint;
  revenue: bigint;
  fed: Record<string, bigint>;
  fertilizer: bigint;
  cycle?: Cycle | undefined;
  // Read-only history of the last resolution. Only the inventory grants ownership.
  last?: MegaSnapshot | undefined;
  choice?: 'sell' | 'showcase' | undefined;
}

// Both growth segments have the same denominator. Splitting at the exact
// threshold keeps fractional offline work and permits arbitrary chunk sizes.
export function growth(workQ: bigint) {
  const early = workQ < thresholdQ ? workQ : thresholdQ;
  return nonnegative(early) * 99_000n + (workQ - early) * 100_000n;
}
export function nutrition(sku: string, qty: bigint) {
  return priceOf(sku) * qty * 1000n;
}
export const nutritionUnit = 200n;

export function mutationFor(roll: number, fertilizer: number) {
  // Clear is P05's only profile. Its one enabled mutation gets the entire
  // transfer from None (no proportional allocation remainder).
  return roll < clearGoldenBps + 200 * fertilizer ? 'golden' : 'none';
}
export function saleValue(weightGram: bigint, mutation: MegaSnapshot['mutation']) {
  const factor = mutation === 'golden' ? 30_000n : 10_000n;
  return (weightGram * 20n * factor) / (1000n * 10_000n);
}
