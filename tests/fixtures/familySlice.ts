import { firstBay, pressId } from '../../src/content/slices/familySlice';
import { newGame } from '../../src/sim/newGame';
import { receive } from '../../src/sim/inventory';

// Isolated post-tutorial machine fixture, never installed by New Farm.
// Assumes paid construction, prerequisites and a released apple gift.
export function familySlice(now = 0, seed = 2, apples = 3n) {
  const s = newGame('p16', 'Honeybrook', now, [seed, 7, 13, 2026]);
  s.press = { id: pressId, batches: 0n, supplied: apples };
  s.world.maps.farm_home!.serviceBayAssignments[firstBay] = pressId;
  if (apples)
    receive(s.inventory, { place: 'warehouse.free', sku: 'apple', qty: apples, owner: '', sample: null });
  return s;
}
