import sourceBalance from '../../docs/economy/web-balance-v3.json';
import { deepFreeze } from '../core/readonly';
import type { ContentAssetBinding } from './schema';

/** The shipped values are the canonical V3 values, not a second test catalog. */
export const balance = deepFreeze(sourceBalance);
export type BalanceCatalog = typeof balance;

const bindings: ContentAssetBinding[] = [
  ...balance.crops.map((crop) => ({
    kind: 'crop' as const,
    entityId: crop.id,
    assets: { growth: `crop.${crop.id}.growth`, icon: `product.${crop.id}.icon` },
  })),
  ...balance.animals.map((animal) => ({
    kind: 'animal' as const,
    entityId: animal.id,
    assets: {
      body: `animal.${animal.id}.body`,
      pen: `pen.${animal.id}.building`,
      icon: `product.${animal.product}.icon`,
    },
  })),
  {
    kind: 'variant',
    entityId: balance.animalVariant.id,
    assets: {
      body: `animal.${balance.animalVariant.id}.body`,
      icon: `product.${balance.animalVariant.product}.icon`,
    },
  },
  ...balance.recipes.map((recipe) => ({
    kind: 'recipe' as const,
    entityId: recipe.id,
    assets: { machine: `machine.${recipe.machine}.body`, icon: `product.${recipe.id}.icon` },
  })),
  ...balance.storeTiers.map((tier) => ({
    kind: 'store' as const,
    entityId: tier.id,
    assets: { front: `building.store_t${tier.tier}.front` },
  })),
  ...balance.automation.map((tool) => ({
    kind: 'tool' as const,
    entityId: tool.id,
    assets: { icon: `tool.${tool.id}.icon` },
  })),
  ...['feed_basic', 'feed_flower', 'feed_premium'].map((id) => ({
    kind: 'feed' as const,
    entityId: id,
    assets: { icon: `product.${id}.icon` },
  })),
];

/** Only logical keys ship; the large authoring manifest stays in build tooling. */
export const contentAssetBindings = deepFreeze(bindings);

export function getCrop(id: string): BalanceCatalog['crops'][number] {
  const crop = balance.crops.find((entry) => entry.id === id);
  if (!crop) throw new Error(`Unknown crop content ID: ${id}`);
  return crop;
}
