import { balance } from '../../src/content/catalog';
import { familyMap, frontier } from '../../src/content/world';
import { familyBays } from '../../src/content/slices/familySlice';
import { newGame, storeId } from '../../src/sim/newGame';
import { receive } from '../../src/sim/inventory';
import type { GameState } from '../../src/sim/state';
import { commit } from './p04';

export function gardens(now = 60000) {
  let s = newGame('family-chain', 'Five Gardens', now, [92, 7, 13, 2026]);
  // F01 history, 1,200 paid carrots and twelve ordinary carrots in stock.
  s.stats = { ...s.stats, harvested: 1212n, sold: 1200n, cycles: 303n, masteryXp: 3636n };
  s.wallet.coins = s.wallet.lifetimeRetailRevenue = 48000n;
  receive(s.inventory, { place: 'warehouse.free', owner: '', sku: 'carrot', qty: 12n, sample: null });
  for (let i = 1; i < 5; i++) {
    const plot = frontier(familyMap, s.world.maps.farm_home!.ownedPlotIds).keys().next().value!;
    s = commit(s, {
      type: 'PurchasePlot',
      targetId: plot,
      payload: { price: balance.land.homePriceByOrdinal[i]! },
    });
    if (i < 4)
      s = commit(s, {
        type: 'PlaceBuilding',
        targetId: plot,
        payload: { building: i === 1 ? 'field' : 'orchard', plot },
      });
  }
  for (const tier of [2, 3])
    s = commit(s, {
      type: 'UpgradeStore',
      targetId: storeId,
      payload: { tier, price: String(balance.storeTiers[tier - 1]!.price) },
    });
  return commit(s, { type: 'ClaimApple', targetId: 'apple', payload: {} });
}
export function gift(s = gardens()) {
  return commit(s, { type: 'Restaurant', targetId: 'tut.restaurant', payload: { action: 'give', qty: '8' } });
}
export function press(s = gift(), i = 0) {
  return commit(s, {
    type: 'BuildProducer',
    targetId: familyBays[i]!,
    payload: { kind: 'juicer', price: '1200' },
  });
}
export function chicken(s = gift()) {
  return commit(s, {
    type: 'BuildProducer',
    targetId: s.world.maps.farm_home!.ownedPlotIds[4]!,
    payload: { kind: 'chicken', price: '0' },
  });
}
export function tool(s: GameState, id: string) {
  return commit(s, {
    type: 'BuyTool',
    targetId: id,
    payload: { price: balance.automation.find((t) => t.id === id)!.price },
  });
}
export function tools(s = chicken()) {
  for (const key of ['sprinkler', 'auto_planter', 'harvester', 'tractor']) s = tool(s, key);
  return s;
}
export const recipe = (name = 'apple_juice') => ({
  recipe: name,
  limit: '0',
  partial: true,
  priority: 100,
  enabled: true,
  premium: false,
  repeat: true,
  reserve: 1,
});
export function start(s: GameState, id = 'producer:1', sku = 'apple_juice') {
  return commit(s, { type: 'StartBatch', targetId: id, payload: { recipe: sku } });
}
