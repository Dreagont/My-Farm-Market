import { familyMap, frontier } from '../../src/content/world';
import { fieldId, storeId } from '../../src/sim/newGame';
import { advanceTo } from '../../src/sim/scheduler';
import { commit, earlyStore } from './p04';

export function readyFarm(now = 60000) {
  let s = earlyStore(now - 20000);
  const plot = frontier(familyMap, s.world.maps.farm_home!.ownedPlotIds).keys().next().value!;
  s = commit(s, { type: 'PurchasePlot', targetId: plot, payload: { price: '150' } });
  s = commit(s, { type: 'UpgradeStore', targetId: storeId, payload: { tier: 2, price: '200' } });
  s = commit(s, { type: 'UpgradeWarehouse', targetId: 'warehouse', payload: { level: 1, price: '500' } });
  s = commit(s, { type: 'Plant', targetId: fieldId, payload: { cropId: 'carrot' } });
  advanceTo(s, now, 'online');
  return s;
}
