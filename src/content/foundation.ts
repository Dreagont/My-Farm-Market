import layout from '../../docs/design/world-layout.v3.json';
import { deepFreeze } from '../core/readonly';

export const family = deepFreeze(layout.stages[0]!);
export const storeLot = deepFreeze(layout.farmHome.storeServiceLot);
export { stand } from './stores';
export { starter } from './crops';
export { lucky, sizes, clearGoldenBps } from './lucky';
