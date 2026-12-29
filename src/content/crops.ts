import { balance, getCrop } from './catalog';

export const starter = getCrop(balance.starting.starterChest);
// Filter in catalog order for weighted draws. Wheat is catalogued but remains
// disabled until the restaurant milestone is available.
export const familyCrops = ['carrot', 'potato', 'tomato', 'corn', 'apple'] as const;
export const crops = Object.freeze(balance.crops.filter((c) => familyCrops.some((id) => id === c.id)));
export const cropNames: Readonly<Record<string, string>> = Object.freeze(
  Object.fromEntries([...balance.crops.map((c) => c.id), 'apple_juice'].map((id) => [
    id, id.split('_').map((word) => word[0]!.toUpperCase() + word.slice(1)).join(' '),
  ])),
);
export function cropName(id: string) {
  if (!Object.hasOwn(cropNames, id)) throw Error('Missing English crop name');
  return cropNames[id]!;
}
