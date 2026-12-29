import { balance } from '../../src/content/catalog';
import { familyMap, frontier } from '../../src/content/world';
import { prepare, type Command } from '../../src/sim/commands';
import { receive } from '../../src/sim/inventory';
import { newGame, storeId } from '../../src/sim/newGame';
import { advanceTo } from '../../src/sim/scheduler';
import type { GameState } from '../../src/sim/state';

type Action<C> = C extends Command ? Omit<C, 'commandId' | 'expectedRevision'> : never;
export function commit(s: GameState, action: Action<Command>, now = s.header.simulatedThroughUtc) {
  const revision = String(s.header.revision);
  const draft = prepare(
    s,
    { ...action, commandId: 'step:' + revision, expectedRevision: revision },
    now,
    true,
  );
  if (!draft.ok) throw Error(action.type + ' ' + draft.code);
  return draft.state;
}

// F57 + F56. Historical ordinary carrot totals, no free wallet or production
// command in the shipped game. Seed 92 has its first Rare at ordered draw 10.
export function fullFarm(now = Date.now()) {
  let s = newGame('full-family', 'Oriole Vale', now - 55000, [92, 7, 13, 2026]);
  s.stats.harvested = 1212n;
  s.stats.sold = 1200n;
  s.wallet.coins = s.wallet.lifetimeRetailRevenue = 48000n;
  receive(s.inventory, { place: 'warehouse.free', owner: '', sku: 'carrot', qty: 12n, sample: null });
  for (let i = 1; i < 12; i++) {
    const plot = frontier(familyMap, s.world.maps.farm_home!.ownedPlotIds).keys().next().value!;
    s = commit(s, {
      type: 'PurchasePlot',
      targetId: plot,
      payload: { price: balance.land.homePriceByOrdinal[i]! },
    });
    s = commit(s, {
      type: 'PlaceBuilding',
      targetId: plot,
      payload: { plot, building: i === 11 ? 'orchard' : 'field' },
    });
  }
  for (const tier of [2, 3])
    s = commit(s, {
      type: 'UpgradeStore',
      targetId: storeId,
      payload: { tier, price: String(balance.storeTiers[tier - 1]!.price) },
    });
  s = commit(s, { type: 'ClaimApple', targetId: 'apple', payload: {} });
  s = commit(s, { type: 'ReleaseApples', targetId: 'apple', payload: {confirmed:true} });
  s = commit(s, { type: 'StockShelf', targetId: storeId, payload: { sku: 'carrot', qty: '12' } });
  advanceTo(s, now - 18000, 'online');
  for (let i = 0; i < 12; i++) {
    const cropId = i === 11 ? 'apple' : ['carrot', 'potato', 'tomato', 'corn'][i % 4]!;
    s = commit(s, { type: 'Plant', targetId: s.fields[i]!.id, payload: { cropId } });
  }
  advanceTo(s, now, 'online');
  return s;
}

// Early-store import, before P04. One empty field, 400 products, 60 paid units.
export function earlyStore(now: number) {
  const s = newGame('early', 'Rosewater', now, [92, 7, 13, 2026]);
  s.stats.harvested = 460n;
  s.stats.sold = 60n;
  s.wallet.coins = s.wallet.lifetimeRetailRevenue = 2400n;
  receive(s.inventory, { place: 'warehouse.free', owner: '', sku: 'carrot', qty: 400n, sample: null });
  return s;
}
