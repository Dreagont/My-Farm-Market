import { balance } from './catalog';
export const stand = balance.storeTiers.find((t) => t.tier === balance.starting.storeTier)!;

import layout from '../../docs/design/world-layout.v3.json';
import { deepFreeze } from '../core/readonly';

export const growing = deepFreeze(layout.stages[1]!);
export const commercial = deepFreeze(layout.market);
export const marketBays = commercial.processorBays.map((b) => b.id);
export const blueprints = deepFreeze(layout.tiers);
export const opening = balance.expansions.find((e) => e.id === 'grand_opening')!;
export const spec = (tier: number) => balance.storeTiers[tier - 1]!;
