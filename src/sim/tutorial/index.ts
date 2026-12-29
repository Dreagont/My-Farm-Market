import { count, warehouseUsed } from '../inventory';
import type { GameState } from '../state';
import { balance } from '../../content/catalog';

// Durable counters also cover pre-receipt profiles. Hiding hints never consumes an entitlement.
export function tutorial(s: GameState) {
  const l = s.inventory,
    field = s.fields[0]!.crop;
  const pending = s.fields.some((f) => f.crop.kind === 'output_blocked');
  const firstPlaced = Object.values(s.world.maps.farm_home!.placements).includes(s.fields[0]!.id);
  const single =
    s.fields.length === 1 &&
    firstPlaced &&
    (field.kind === 'empty' || field.cropId === 'carrot' || !field.cropId);
  const room = l.shelfCapacity - count(l, 'store.shelf');
  const free = count(l, 'warehouse.free');
  const paid = s.stats.sold > 0n;
  const plots = s.world.maps.farm_home!.ownedPlotIds.length;
  const completed = {
    'tut.first_harvest': s.stats.harvested > 0n,
    'tut.first_sale': paid,
    'tut.buy_plot_3': plots >= 2,
  };
  const repair =
    pending && warehouseUsed(l) < l.capacity
      ? single
        ? 'Collect pending carrots'
        : 'Collect pending goods in Build & land'
      : pending && !free
        ? single
          ? 'Free storage space for pending carrots'
          : 'Expand storage to collect pending goods'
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
        : !firstPlaced
          ? 'Place a field from Build & land'
          : !single
            ? s.fields.some((f) => f.crop.kind === 'ripe')
              ? 'Harvest in Build & land'
              : s.fields.some((f) => f.crop.kind === 'empty')
                ? 'Choose seeds in Build & land'
                : 'Check gardens in Build & land'
            : field.kind === 'ripe'
              ? 'Harvest carrots'
              : field.kind === 'growing'
                ? 'Wait for ripe carrots'
                : 'Plant carrots for free');
  const target = BigInt(balance.land.homePriceByOrdinal[1]!);
  const production =
    s.family?.appleGift && paid && !repair
      ? !s.operations?.delivered
        ? 'Production · Give 8 carrots'
        : s.operations.kit
          ? 'Animal Shop · Place the coop'
          : !s.operations.units.some((u) => u.kind === 'juicer' && u.starts)
            ? 'Factory · Make Apple Juice'
            : ''
      : '';
  const goal = production || (paid && plots === 1 && firstPlaced ? 'Plot 2 · ' + target + ' coins' : action);
  return { completed, goal, action, repair };
}
