import { balance } from './catalog';
export const stand = balance.storeTiers.find((t) => t.tier === balance.starting.storeTier)!;
