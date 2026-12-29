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
  grantedPlots: string[];
  placements: Record<string, { mapId: MapId; location: string }>;
}
export interface Field {
  id: string;
  level: bigint;
  rng: Stream;
  crop:
    | { kind: 'empty' }
    | { kind: 'output_blocked'; cycleId: string }
    | ({
        cycleId: string;
        cropId: string;
        seedSource: 'book' | 'grant' | 'seed' | 'coins';
        snapshot?: { seedLevel: number; fieldLevel: bigint } | undefined;
        watered?: boolean | undefined;
        yieldSnapshot: bigint;
        requiredQ: bigint;
      } & ({ kind: 'growing'; progressQ: bigint } | { kind: 'ripe'; lootTableSnapshotId: 'clear' }));
}
export const commandTypes = [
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
  period: 'base';
}
export interface Receipt {
  commandId: string;
  receiptId: string;
  revision: bigint;
  appliedAtUtc: number;
  events: Event[];
}
export interface GameState {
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
    sales?: Sale[] | undefined;
    id: string;
    tier: number;
    serviceQ: bigint;
    lot: number[];
    footprint: number[];
  };
  employees: string[];
  automation: { autoBuyFeed: boolean };
  grants: { golden: boolean };
  seedBook: { starter: 'carrot'; carrotDuplicates: bigint; galaxyCopies: bigint };
  stats: {
    harvested: bigint;
    sold: bigint;

    maxGrams: number;
    masteryXp: bigint;
  };
  orders: { id: string; sku: string; quota: bigint }[];
  rng: { seed: Words; allocator: Stream };
  receipts: Receipt[];
}
