import { clearGoldenBps, lucky, sizes } from '../../content/foundation';
import { mutations, profiles, weights, type Mutation, type Profile } from '../../content/specimens';
import { drawBelow, type Stream } from '../../core/rng';
import type { Stack } from '../inventory';

export function interval<T extends readonly [string, number, ...number[]]>(
  table: readonly T[],
  roll: number,
): T {
  if (!Number.isInteger(roll) || roll < 0 || roll >= 10000) throw Error('INVALID_ROLL');
  for (const row of table) if ((roll -= row[1]) < 0) return row;
  throw Error('INCOMPLETE_TABLE');
}

export function mutationAt(profile: Profile, roll: number): Mutation {
  if (!Number.isInteger(roll) || roll < 0 || roll >= 10000) throw Error('INVALID_ROLL');
  if (roll < clearGoldenBps) return 'golden';
  roll -= clearGoldenBps;
  for (const [id, bps] of Object.entries(profiles[profile])) {
    // Preserve None mass until P11. No redistribution to enabled mutations.
    if (!['angelic', 'celestial', 'galaxy'].includes(id) && (roll -= bps) < 0) return id as Mutation;
  }
  return 'none';
}

export function gramRange(sku: string, size: (typeof sizes)[number]) {
  const base = weights[sku]!;
  const low =
    size[0] === 'normal' ? Math.ceil((base * 80) / 100) : Math.floor((base * (size[2] - 1)) / 100) + 1;
  return [low, Math.floor((base * size[3]) / 100)] as const;
}

export function candidate(rng: Stream, sku: string, profile: Profile, tutorial: boolean, bonusBound: number) {
  const rolled = interval(lucky, drawBelow(rng, 10000))[0];
  const outcome = tutorial ? 'golden' : rolled;
  const raw = interval(sizes, drawBelow(rng, 10000));
  const size = outcome === 'giant' ? sizes[3] : raw;
  const natural = mutationAt(profile, drawBelow(rng, 10000));
  const mutation = outcome === 'golden' ? 'golden' : natural;
  const [low, high] = gramRange(sku, size);
  const grams = low + drawBelow(rng, high - low + 1);
  const bonus = drawBelow(rng, bonusBound);
  return { outcome, bonus, size: size[0], mutation, grams };
}

export function multiplierFor(sample: Stack['sample'], channel: 'retail' | 'export' = 'retail') {
  if (!sample || channel === 'export') return 1;
  return (
    sizes.find((r) => r[0] === sample.size)![4] *
    (sample.double ? 2 : 1) *
    mutations[sample.mutation ?? (sample.golden ? 'golden' : 'none')]
  );
}
