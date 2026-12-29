import { familyMap, frontier } from '../../src/content/world';
import { balance } from '../../src/content/catalog';
import { commit, earlyStore } from './p04';
import { advanceTo } from '../../src/sim/scheduler';
import { exportSave } from '../../src/platform/saveTransfer';

export function eventSave(scenario: 'ready' | 'lift' | 'pending' | 'overlap', now = Date.now()) {
  const start = now - (scenario === 'ready' ? 0 : 420000);
  let s = earlyStore(start);
  const plot = frontier(familyMap, s.world.maps.farm_home!.ownedPlotIds).keys().next().value!;
  s = commit(s, {
    type: 'PurchasePlot',
    targetId: plot,
    payload: { price: balance.land.homePriceByOrdinal[1]! },
  });
  if (scenario !== 'ready') {
    const targetId = 'mega:farm_home';
    s = commit(s, { type: 'SowMega', targetId, payload: { sequence: '0' } });
    if (scenario === 'pending' || scenario === 'overlap')
      s = commit(
        s,
        { type: 'CallRush', targetId: s.store.id, payload: { sequence: '0' } },
        now - (scenario === 'overlap' ? 32000 : 90000),
      );
    advanceTo(s, now, 'online');
    if (scenario === 'pending' || scenario === 'overlap')
      s = commit(s, { type: 'HarvestMega', targetId, payload: { megaCycleId: s.mega!.cycle!.megaCycleId } });
  }
  return exportSave(s, now);
}
