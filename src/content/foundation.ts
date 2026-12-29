import layout from '../../docs/design/world-layout.v3.json';
import { balance, getCrop } from './catalog';
import { deepFreeze } from '../core/readonly';

export const family = deepFreeze(layout.stages[0]!);
export const storeLot = deepFreeze(layout.farmHome.storeServiceLot);
export const stand = balance.storeTiers.find((t) => t.tier === balance.starting.storeTier)!;
export const starter = getCrop('carrot');
// Master §6.2–4. First field, clear weather. Inclusive gram intervals for carrot.
export const sizes = [
  ['normal', 7500, 80, 120, 1],
  ['large', 1800, 121, 200, 2],
  ['huge', 500, 201, 500, 5],
  ['giant', 180, 501, 1500, 15],
  ['titanic', 19, 1501, 5000, 50],
  ['colossal', 1, 5001, 25000, 250],
] as const;
export const lucky = [
  ['normal', 6990],
  ['extra', 1500],
  ['double', 800],
  ['seed', 400],
  ['golden', 200],
  ['giant', 100],
  ['secret', 10],
] as const;
export const clearGoldenBps = 100;
