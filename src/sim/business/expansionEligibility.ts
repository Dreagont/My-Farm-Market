import { opening } from '../../content/stores';
import { paidTypes } from '../automation/orders';
import type { GameState } from '../state';

export function eligibility(s: GameState) {
  const rows = [
    ['Family Farm', Number(s.world.businessStage === opening.from), 1],
    ['Upgrade the grocery', s.store.tier, opening.storeTier],
    ['Own home plots', s.world.maps.farm_home!.ownedPlotIds.length, opening.ownedHomePlots],
    ['Sell retail units', s.stats.sold, opening.retailUnits],
    ['Sell different products', paidTypes(s), opening.soldSkuCount],
    [
      'Earn sales revenue',
      s.wallet.lifetimeRetailRevenue + s.wallet.lifetimeExportRevenue,
      opening.recognizedRevenue,
    ],
    ['Save coins', s.wallet.coins, opening.cost],
  ] as const;
  return rows.map(([label, value, required]) => {
    const current = BigInt(value),
      target = BigInt(required);
    return {
      label,
      current,
      target,
      pass: current >= target,
      need: current >= target ? 0n : target - current,
    };
  });
}
