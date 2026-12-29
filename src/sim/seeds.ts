import { balance } from '../content/catalog';
import { starter } from '../content/foundation';
import { workForDuration } from '../core/time';

const rules = balance.seedChests;

// Total duplicates are the source of truth, including overflow at level six.
export function seedLevel(duplicates: bigint) {
  return 1 + rules.duplicateThresholds.filter((threshold) => duplicates >= threshold).length;
}

export function carrotWork(duplicates: bigint) {
  return workAtLevel(seedLevel(duplicates));
}

export function workAtLevel(level: number, seconds = starter.cycleSeconds) {
  const bps = 10_000 - (level - 1) * rules.workReductionBpsPerLevel;
  return (workForDuration(seconds * 1000) * BigInt(bps)) / 10_000n;
}
