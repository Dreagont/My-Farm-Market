import type { previewExpansion } from './business/previewExpansion';
import type { Market } from './retail/layout';
import type { Worker } from './employees';

import { jobs } from './automation/orders';
import type { Operations } from './production';
import type { Collection } from './specimens/collection';
import type { Visit } from './shops/truck';
import type { Profile } from '../content/specimens';
import type { MegaState } from './mega';
import type { RushState } from './events/rush';
import type { Press } from './factory';
import type { Variant } from '../content/world';
import type { MapId, BusinessStage } from '../core/identity';
import type { Wallet } from '../core/numeric';
import type { Stream, Words } from '../core/rng';
import type { Ledger } from './inventory';

export interface MapState {
  kind: 'family' | 'mixed' | 'crop' | 'animal' | 'supermarket';
  bounds: number[];
  layoutVersion: number;
  variant?: Variant | undefined;
  layoutRevision: bigint;
  ownedPlotIds: string[];
  placements: Record<string, string>;
  serviceBayAssignments: Record<string, string>;
}
export interface ExpansionReceipt {
  expansionId: 'grand_opening' | 'great_ranch';
  operationId: string;
  committedRevision: bigint;
  tConfirm: number;
  fee: bigint;
  reportId: string;
  assets: ReturnType<typeof previewExpansion>['assets'];
  moves: { id: string; from: string; to: string }[];
  receipt?: Receipt | undefined;
  grantedPlots: string[];
  placements: Record<string, { mapId: MapId; location: string }>;
}
export interface Field {
  // Monotonic per field, independent of the bounded command and feedback histories.
  harvestedCycle?: string | undefined;
  building?: 'field' | 'orchard' | undefined;
  id: string;
  level: bigint;
  rng: Stream;
  crop:
    | { kind: 'empty' }
    | { kind: 'output_blocked'; cropId?: string | undefined; cycleId: string }
    | ({
        cycleId: string;
        cropId: string;
        seedSource: 'book' | 'grant' | 'seed' | 'coins';
        snapshot?: { seedLevel: number; fieldLevel: bigint } | undefined;
        watered?: boolean | undefined;
        yieldSnapshot: bigint;
        requiredQ: bigint;
      } & ({ kind: 'growing'; progressQ: bigint } | { kind: 'ripe'; lootTableSnapshotId: Profile }));
}
export const eventCommands = [
  'CallRush',
  'CloseRush',
  'SowMega',
  'WaterMega',
  'FertilizeMega',
  'FeedMega',
  'HarvestMega',
  'ResolveMega',
  'SellDisplayedMega',
] as const;
export const commandTypes = [
  ...eventCommands,
  'ExpandBusiness',
  'Hire',
  'Train',
  'AssignWorker',
  'AssignShelfProduct',
  'ApplyStoreLayout',
  'OpeningRush',
  ...jobs,
  'MarkSeen',
  'LockSpecimen',
  'ShowcaseSpecimen',
  'SellSpecimen',
  'TruckGift',
  'BuyTruckOffer',
  'ReleaseApples',
  'PlaceBuilding',
  'MoveBuilding',
  'PackBuilding',
  'PlaceStoredBuilding',
  'UpgradeStore',
  'UpgradeWarehouse',
  'SetPolicy',
  'BuySupply',
  'OpenSeedChest',
  'AcknowledgeChest',
  'ClaimApple',
  'Plant',
  'WaterField',
  'ReserveJuicer',
  'StartJuicer',
  'Harvest',
  'StockShelf',
  'PurchasePlot',
  'CollectPending',
  'CancelCrop',
] as const;
export interface Event {
  sku?: string | undefined;
  eventId: string;
  sourceOperationId: string;
  occurredAtUtc: number;
  type: (typeof commandTypes)[number] | 'RetailSaleRecorded' | 'Ripe';
  targetId: string;
  qty: bigint;
}
export interface Sale extends Event {
  type: 'RetailSaleRecorded';
  sku: string;
  unitPrice: bigint;
  multiplier: number;
  total: bigint;
  period: string;
  demandBps?: number | undefined;
  masteryBps?: number | undefined;
}
export interface Receipt {
  intentKey?: string | undefined;
  commandId: string;
  receiptId: string;
  revision: bigint;
  appliedAtUtc: number;
  events: Event[];
}
export interface Reward {
  index: number;
  roll: number;
  crop: string;
  rarity: string;
  first: boolean;
  before: bigint;
  after: bigint;
  oldLevel: number;
  level: number;
  cursor: bigint;
}
export interface Batch {
  key: string;
  sequence: bigint;
  price: bigint;
  pool: string;
  catalog: string;
  receipt: Receipt;
  rows: Reward[];
  acknowledgement?: Receipt | undefined;
}
export interface Family {
  // Carrot and Secret totals remain in seedBook for released saves.
  rights: Record<string, bigint>;
  eligible: Record<string, bigint>;
  discoveries: Record<string, bigint>;
  chest: { rng: Stream; sequence: bigint; spent: bigint; archive: Batch[]; unread?: string | undefined };
  harvested: Record<string, bigint>;
  sold: Record<string, bigint>;
  mastery: Record<string, bigint>;
  appleGift: boolean;
  appleGrant?: { id: string; via: string; first: boolean; at: number } | undefined;
  warehouse: number;
  supplies: Record<string, bigint>;
  period: number;
  demandPool: string[];
  demand: Record<string, number>;
  purchased: Record<string, bigint>;
  policy: string;
  pins: string[];
  last: string;
  fraction: bigint;
}
export interface GameState {
  operations?: Operations | undefined;
  truck?: Visit | undefined;
  collection?: Collection | undefined;
  mega?: MegaState | undefined;
  rush?: RushState | undefined;
  family?: Family | undefined;
  press?: Press | undefined;
  header: {
    saveId: string;
    farmName: string;
    revision: bigint;
    sequence: bigint;
    simulatedThroughUtc: number;
    workQ: bigint;
  };
  world: {
    businessStage: BusinessStage;
    layoutRevision: bigint;
    maps: Partial<Record<MapId, MapState>>;
    completedExpansions: Partial<Record<ExpansionReceipt['expansionId'], ExpansionReceipt>>;
  };
  wallet: Wallet;
  inventory: Ledger;
  fields: Field[];
  store: {
    market?: Market | undefined;
    sales?: Sale[] | undefined;
    id: string;
    tier: number;
    serviceQ: bigint;
    lot: number[];
    footprint: number[];
  };
  employees: Worker[];
  automation: { autoBuyFeed: boolean };
  grants: { golden: boolean; 'grant.grand_opening_rush'?: boolean | undefined };
  seedBook: { starter: 'carrot'; carrotDuplicates: bigint; galaxyCopies: bigint };
  stats: {
    cycles?: bigint | undefined;
    exports?: bigint | undefined;
    route?: number | undefined;
    harvested: bigint;
    sold: bigint;

    maxGrams: number;
    masteryXp: bigint;
  };
  // Accepted order terms are preserved during relocation. Order creation
  // and dispatch are separate from the opening transaction.
  orders: {
    id: string;
    sku: string;
    quota: bigint;
    terms?:
      | {
          status: 'Active' | 'Ready';
          reward: bigint;
          deadlineUtc: number;
          cooldownUntilUtc: number;
          repeat: boolean;
          ratioRemainder: bigint;
          sourceId: string;
          allocationId: string;
        }
      | undefined;
  }[];
  rng: { seed: Words; allocator: Stream };
  receipts: Receipt[];
}
