import { balance } from '../../src/content/catalog';
import { familyMap, frontier } from '../../src/content/world';
import { storeId } from '../../src/sim/newGame';
import { advanceTo } from '../../src/sim/scheduler';
import { confirmation, previewExpansion } from '../../src/sim/business/previewExpansion';
import type { GameState } from '../../src/sim/state';
import { commit } from './p04';
import { gardens, gift, press, chicken, start } from './p07';

// F50. Prior paid carrots; two additional SKUs actually made and checked out.
export function ready(now = 240000) {
  let s = start(start(chicken(press(gift(gardens(now - 60000))))), 'producer:2', 'egg');
  const home = () => s.world.maps.farm_home!;
  for (let i = 5; i < 10; i++) {
    const plot = frontier(familyMap, home().ownedPlotIds).keys().next().value!;
    s = commit(s, {
      type: 'PurchasePlot',
      targetId: plot,
      payload: { price: balance.land.homePriceByOrdinal[i]! },
    });
  }
  advanceTo(s, now - 9000, 'online');
  for (const sku of ['egg', 'apple_juice'])
    s = commit(s, { type: 'StockShelf', targetId: storeId, payload: { sku, qty: '1' } });
  advanceTo(s, now, 'online');
  return s;
}
export function openCommand(s: GameState) {
  return {
    type: 'ExpandBusiness' as const,
    commandId: 'open',
    targetId: storeId,
    expectedRevision: String(s.header.revision),
    payload: confirmation(previewExpansion(s)),
  };
}
export const opened = (s = ready()) =>
  commit(s, { type: 'ExpandBusiness', targetId: storeId, payload: confirmation(previewExpansion(s)) });

import { receive } from '../../src/sim/inventory';
export function stocked(now: number) {
  const s = ready(now);
  s.stats.harvested += 90n;
  s.family!.harvested.carrot! += 90n;
  receive(s.inventory, { sku: 'carrot', qty: 90n, place: 'warehouse.free', owner: '', sample: null });
  return commit(s, { type: 'StockShelf', targetId: storeId, payload: { sku: 'carrot', qty: '90' } });
}
