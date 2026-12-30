import type { GameState } from '../state';
import { previewExpansion, type confirmation } from './previewExpansion';
import { conserve, transform } from './grandOpeningTransform';

export type ExpansionIntent = { type: 'ExpandBusiness'; payload: ReturnType<typeof confirmation> };
export function expand(s: GameState, c: ExpansionIntent & { commandId: string; targetId: string }) {
  const q = previewExpansion(s),
    p = c.payload;
  if (s.world.completedExpansions.grand_opening) throw Error('ALREADY_APPLIED');
  if (c.targetId !== s.store.id || p.expansionId !== q.expansionId) throw Error('INVALID_TARGET');
  if (!q.capacity) throw Error('MIGRATION_CAPACITY');
  if (
    p.expectedBalanceVersion !== q.balanceVersion ||
    p.expectedLayoutRevision !== q.layoutRevision ||
    p.quoteId !== q.quoteId
  )
    throw Error('STALE_STATE');
  if (s.wallet.coins < q.fee) throw Error('NOT_ENOUGH_MONEY');
  if (q.reasons.length) throw Error('NOT_UNLOCKED');
  const before = structuredClone(s);
  transform(s, q);
  conserve(before, s, q);
  s.world.completedExpansions.grand_opening = {
    expansionId: q.expansionId,
    operationId: c.commandId,
    committedRevision: s.header.revision + 1n,
    tConfirm: s.header.simulatedThroughUtc,
    fee: q.fee,
    reportId: 'opening:' + c.commandId,
    grantedPlots: [],
    assets: q.assets,
    moves: q.moves,
    placements: Object.fromEntries(q.moves.map((m) => [m.id, { mapId: 'market' as const, location: m.to }])),
  };
  s.grants['grant.grand_opening_rush'] = true;
  return q.fee;
}
