import { variantFor } from '../content/world';
import { balance } from '../content/catalog';
import { family, stand, storeLot } from '../content/foundation';
import { entityId, plotId } from '../core/ids';
import { warm, allocate, type Words } from '../core/rng';
import { utcMs } from '../core/time';
import type { GameState } from './state';

export const fieldId = entityId(1n);
export const storeId = entityId(2n);
export const firstPlot = plotId('farm_home', 0, 0);
export function newGame(saveId: string, farmName: string, utc: number, seed: Words): GameState {
  const start = balance.starting,
    allocator = warm(seed);
  if (!farmName.trim() || farmName.length > 64) throw Error('INVALID_NAME');
  return {
    header: {
      saveId,
      farmName: farmName.trim(),
      revision: 0n,
      sequence: 0n,
      simulatedThroughUtc: utcMs(utc),
      workQ: 0n,
    },
    world: {
      businessStage: 'family',
      layoutRevision: 0n,
      completedExpansions: {},
      maps: {
        farm_home: {
          kind: 'family',
          bounds: [...family.maps[0]!.size],
          layoutRevision: 0n,
          layoutVersion: 2,
          variant: variantFor(seed[0]),
          ownedPlotIds: [firstPlot],
          placements: { [firstPlot]: fieldId },
          serviceBayAssignments: { storeServiceLot: storeId },
        },
      },
    },
    wallet: {
      coins: BigInt(start.cash),
      researchPoints: BigInt(start.rp),
      lifetimeRetailRevenue: 0n,
      lifetimeExportRevenue: 0n,
      lifetimeGiftCoins: 0n,
      lifetimeSpending: 0n,
    },
    inventory: {
      stacks: [],
      capacity: BigInt(start.storageCapacity),
      shelfCapacity: BigInt(stand.shelfCapacity),
    },
    fields: [{ id: fieldId, level: 1n, rng: allocate(allocator), crop: { kind: 'empty' } }],
    store: {
      id: storeId,
      tier: stand.tier,
      serviceQ: 0n,
      lot: [...storeLot],
      footprint: [...stand.footprint],
    },
    employees: [],
    automation: { autoBuyFeed: start.autoBuyFeed },
    grants: { golden: false },
    seedBook: { starter: 'carrot', carrotDuplicates: 0n, galaxyCopies: 0n },
    stats: { harvested: 0n, sold: 0n, maxGrams: 0, masteryXp: 0n },
    orders: [],
    rng: { seed: [...seed], allocator },
    receipts: [],
  };
}
