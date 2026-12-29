import { count, warehouseUsed } from '../inventory';
import type { GameState } from '../state';
import { balance } from '../../content/catalog';

// Durable counters also cover pre-receipt profiles. Hiding hints never consumes an entitlement.
export function tutorial(s: GameState) {
  const l = s.inventory,
    field = s.fields[0]!.crop;
  const pending = field.kind === 'output_blocked';
  const room = l.shelfCapacity - count(l, 'store.shelf');
  const free = count(l, 'warehouse.free', s.seedBook.starter);
  const paid = s.stats.sold > 0n;
  const plots = s.world.maps.farm_home!.ownedPlotIds.length;
  const completed = {
    'tut.first_harvest': s.stats.harvested > 0n,
    'tut.first_sale': paid,
    'tut.buy_plot_3': plots >= 2,
  };
  const repair =
    pending && warehouseUsed(l) < l.capacity
      ? 'Collect pending carrots'
      : pending && !free
        ? 'Free storage space for pending carrots'
        : pending && !room
          ? 'Wait for shelf space, then restock'
          : pending
            ? 'Stock the shelf to free storage'
            : '';
  const action =
    repair ||
    (!paid && count(l, 'store.shelf')
      ? 'Wait for the first checkout'
      : free && room
        ? 'Stock the shelf'
        : field.kind === 'ripe'
          ? 'Harvest carrots'
          : field.kind === 'growing'
            ? 'Wait for ripe carrots'
            : 'Plant carrots for free');
  const target = BigInt(balance.land.homePriceByOrdinal[1]!);
  const goal = paid && plots === 1 ? 'Plot 2 · ' + target + ' coins' : action;
  return { completed, goal, action, repair };
}
