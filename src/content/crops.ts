import { balance, getCrop } from './catalog';

export const starter = getCrop(balance.starting.starterChest);
// Seed book entries use crop IDs. No purchasable consumable SKU.
export const cropNames = Object.freeze({ carrot: 'Carrot' });
export function cropName(id: string) {
  if (id !== 'carrot') throw Error('Missing English crop name');
  return cropNames[id];
}
