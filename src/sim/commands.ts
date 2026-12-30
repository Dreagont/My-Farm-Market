import { expand, type ExpansionIntent } from './business/expandBusiness';
import { staff, type StaffIntent } from './employees';
import { layoutCommand, type LayoutIntent } from './retail/layout';
import { jobs, runJob, type Job } from './automation/orders';
import { advise } from './queries/bottleneck';
import { automate } from './automation';
import { specimens, type SpecimenIntent } from './specimens/collection';
import { megaCommand, type MegaIntent } from './mega';
import { rushCommand, type RushIntent } from './events/rush';
import { eventPriority, eventKey, isEventCommand } from './events/coordinator';
import { operate, routeJuice } from './factory';
import { quotePlot, placement, type BuildingIntent } from './building/land';
import { discover, quoteChest, rollBatch, type Order } from './chests';
import { trade, type MarketIntent } from './market';
import { decodeInteger, type Wallet } from '../core/numeric';
import { cancelCrop, plant, water } from './farming';
import { harvest, clearHarvest } from './harvest';
import { moveItems, warehouseUsed } from './inventory';
import { advanceTo } from './scheduler';
import type { GameState, Receipt } from './state';

type Intent =
  | ExpansionIntent
  | StaffIntent
  | LayoutIntent
  | Job
  | RushIntent
  | MegaIntent
  | BuildingIntent
  | MarketIntent
  | SpecimenIntent
  | { type: 'OpenSeedChest'; payload: Order }
  | { type: 'AcknowledgeChest'; payload: { sequence: string } }
  | { type: 'StartJuicer'; payload: { recipe: 'apple_juice' } }
  | { type: 'ReserveJuicer'; payload: { recipe: 'apple_juice' } }
  | { type: 'WaterField'; payload: { cycleId: string } }
  | { type: 'CancelCrop'; payload: { cycleId: string; confirmed: boolean } }
  | { type: 'Plant'; payload: { cropId: string } }
  | { type: 'Harvest' | 'CollectPending'; payload: { cycleId: string } }
  | { type: 'PurchasePlot'; payload: { price: string } };
export type Command = Intent & { commandId: string; expectedRevision: string; targetId: string };
export interface Failure {
  ok: false;
  commandId: string;
  code: string;
  currentRevision: string;
  details: Record<string, string>;
}
export type Draft = { ok: true; state: GameState; receipt: Receipt; replayed: boolean; backup?: GameState };
export function failure(s: GameState, id: string, code: string): Failure {
  return { ok: false, commandId: id, code, currentRevision: String(s.header.revision), details: {} };
}
export function spend(wallet: Wallet, price: bigint) {
  if (price < 0n || wallet.coins < price) throw Error('NOT_ENOUGH_MONEY');
  wallet.coins -= price;
  wallet.lifetimeSpending += price;
}
function reduce(s: GameState, c: Command) {
  const l = s.inventory;
  if (c.type === 'ReserveJuicer' || c.type === 'StartJuicer') {
    if (c.payload.recipe !== 'apple_juice') throw Error('INVALID_RECIPE');
    return operate(s, c.targetId, c.commandId, c.type === 'ReserveJuicer');
  }
  if (c.type === 'PurchasePlot') {
    const { area, price } = quotePlot(s, c.targetId);
    if (c.payload.price !== String(price)) throw Error('STALE_STATE');
    spend(s.wallet, BigInt(price));
    area.ownedPlotIds.push(c.targetId);
    area.layoutRevision = ++s.world.layoutRevision;
    if (area.kind === 'family' && area.ownedPlotIds.length === 2) s.grants.golden = true;
    discover(s);
    return 1n;
  }
  switch (c.type) {
    case 'ExpandBusiness':
      return expand(s, c);
    case 'Train':
    case 'Hire':
    case 'AssignWorker':
      return staff(s, c);
    case 'AssignShelfProduct':
    case 'ApplyStoreLayout':
      return layoutCommand(s, c);
    case 'Restaurant':
    case 'BuyFeed':
    case 'BuildProducer':
    case 'MoveProducer':
    case 'ConfigureProducer':
    case 'StartBatch':
    case 'UpgradeProducer':
    case 'BuyTool':
    case 'FieldPolicy':
    case 'StockPolicy':
    case 'FeedBudget':
    case 'KeepStock':
    case 'BulkHarvest':
      return runJob(s, c);
    case 'LockSpecimen':
    case 'MarkSeen':
    case 'SellSpecimen':
    case 'ShowcaseSpecimen':
      return specimens(s, c);
    case 'OpeningRush':
    case 'CallRush':
    case 'CloseRush':
      if (eventPriority(s) === 'mega') throw Error('MEGA_PENDING');
      return rushCommand(s, c);
    case 'SowMega':
    case 'WaterMega':
    case 'FertilizeMega':
    case 'FeedMega':
    case 'HarvestMega':
    case 'ResolveMega':
    case 'SellDisplayedMega':
      return megaCommand(s, c);
    case 'PlaceBuilding':
    case 'MoveBuilding':
    case 'PackBuilding':
    case 'PlaceStoredBuilding':
      discover(s);
      if (c.type === 'PackBuilding' && s.operations) delete s.operations.fields[c.targetId];
      return placement(s, c);
    case 'UpgradeStore':
    case 'UpgradeWarehouse':
    case 'ClaimApple':
    case 'TruckGift':
    case 'BuyTruckOffer':
    case 'ReleaseApples':
    case 'SetPolicy':
    case 'BuySupply':
    case 'StockShelf':
      discover(s);
      return trade(s, c, spend);
    case 'AcknowledgeChest': {
      const chest = s.family?.chest;
      if (
        Object.keys(c.payload).length !== 1 ||
        c.targetId !== s.store.id ||
        !chest?.unread ||
        c.payload.sequence !== String(chest.sequence)
      )
        throw Error('STALE_STATE');
      delete chest.unread;
      return 1n;
    }
    case 'OpenSeedChest': {
      const chest = discover(s).chest;
      if (chest.unread) throw Error('UNREAD_CHEST');
      const expected = quoteChest(s, c.payload.count, c.payload.epoch);
      if (c.targetId !== s.store.id || !orderKey(c.payload) || orderKey(c.payload) !== orderKey(expected))
        throw Error('STALE_STATE');
      spend(s.wallet, BigInt(expected.price));
      return BigInt(expected.count);
    }
  }
  const field = s.fields.find((f) => f.id === c.targetId);
  if (!field || !Object.values(s.world.maps.farm_home!.placements).includes(field.id))
    throw Error('INVALID_TARGET');
  if (c.type === 'Plant') return plant(s, field, c.payload.cropId);
  if (field.crop.kind === 'empty' || field.crop.cycleId !== c.payload.cycleId) throw Error('STALE_STATE');
  if (c.type === 'WaterField') {
    return water(field);
  }
  if (c.type === 'CancelCrop') return cancelCrop(field, c.payload.confirmed);
  if (c.type === 'Harvest') return harvest(s, field, c.payload.cycleId);
  if (c.type !== 'CollectPending' || field.crop.kind !== 'output_blocked') throw Error('INVALID_COMMAND');
  let moved = 0n;
  for (const stack of [...l.stacks]) {
    if (stack.place !== 'field.pendingOutput' || stack.owner !== field.crop.cycleId) continue;
    const space = l.capacity - warehouseUsed(l);
    if (!space) break;
    const qty = space < stack.qty ? space : stack.qty;
    moveItems(l, stack, { place: 'warehouse.free', owner: '' }, qty, 'CollectPending');
    moved += qty;
  }
  if (!moved) throw Error('CAPACITY_FULL');
  if (!l.stacks.some((x) => x.place === 'field.pendingOutput' && x.owner === c.payload.cycleId))
    clearHarvest(s, field, field.crop.cropId ?? 'carrot');
  return moved;
}

// The archive survives receipt eviction. Compare the actual quoted fields in a
// stable order, independent of serialization order or the current writer.
export function orderKey(order: Order) {
  const { saveId, epoch, sequence, catalog, pool, count, price } = order;
  if (Object.keys(order).length !== 7 || typeof epoch !== 'string' || !/^(0|[1-9]\d*)$/.test(epoch))
    return '';
  return JSON.stringify([saveId, epoch, sequence, catalog, pool, count, price]);
}

// A successful draft is private to the host until its IDB transaction completes.
export function prepare(
  s: GameState,
  c: Command,
  utc: number,
  writer: boolean,
  epoch = '0',
): Draft | Failure {
  const id = c?.commandId;
  const fail = (code: string) => failure(s, id, code);
  if (!writer) return fail('READ_ONLY_TAB');
  if (
    typeof id !== 'string' ||
    !/^[a-zA-Z0-9:_-]{1,128}$/.test(id) ||
    !c.payload ||
    typeof c.targetId !== 'string'
  )
    return fail('INVALID_COMMAND');
  try {
    const archived = s.family?.chest.archive.find((b) => b.receipt.commandId === id);
    if (archived) {
      if (c.type !== 'OpenSeedChest' || c.targetId !== s.store.id || orderKey(c.payload) !== archived.key)
        return fail('COMMAND_CONFLICT');
      return { ok: true, state: s, receipt: archived.receipt, replayed: true };
    }
    const acknowledged = s.family?.chest.archive.find((b) => b.acknowledgement?.commandId === id);
    if (acknowledged) {
      if (
        c.type !== 'AcknowledgeChest' ||
        c.targetId !== s.store.id ||
        c.payload.sequence !== String(acknowledged.sequence) ||
        Object.keys(c.payload).length !== 1
      )
        return fail('COMMAND_CONFLICT');
      return { ok: true, state: s, receipt: acknowledged.acknowledgement!, replayed: true };
    }
    // Both choices target the same pedestal. Match the actual intent on
    // retry, even if a competing command reused the same operation ID.
    const intentKey = commandKey(c.type, c.payload);
    const cached =
      [s.world.completedExpansions.grand_opening?.receipt, s.store.market?.openingRush].find(
        (r) => r?.commandId === id,
      ) ?? s.receipts.find((r) => r.commandId === id);
    if (cached)
      return cached.events[0]?.type === c.type &&
        cached.events[0]?.targetId === c.targetId &&
        cached.intentKey === intentKey
        ? { ok: true, state: s, receipt: cached, replayed: true }
        : fail('COMMAND_CONFLICT');
    if (c.type === 'OpenSeedChest' && c.payload.epoch !== epoch) return fail('READ_ONLY_TAB');
    if (
      c.type === 'ExpandBusiness'
        ? decodeInteger(c.expectedRevision) > s.header.revision
        : decodeInteger(c.expectedRevision) !== s.header.revision
    )
      return fail('STALE_STATE');
    const state = structuredClone(s);
    advanceTo(state, utc, 'online');
    const before = state.fields.find((f) => f.id === c.targetId)?.crop;
    const sku =
      c.type === 'StockShelf' || c.type === 'FeedMega'
        ? c.payload.sku
        : c.type === 'Harvest' && before?.kind === 'ripe'
          ? before.cropId
          : undefined;
    const backup = c.type === 'ExpandBusiness' ? structuredClone(state) : undefined;
    const qty = reduce(state, c);
    if (!backup) {
      routeJuice(state);
      automate(state);
      advise(state);
    }
    const receipt: Receipt = {
      commandId: id,
      ...(intentKey ? { intentKey } : {}),
      receiptId: 'receipt:' + id,
      revision: ++state.header.revision,
      appliedAtUtc: state.header.simulatedThroughUtc,
      events: [
        {
          eventId: 'command:' + id,
          sourceOperationId: id,
          occurredAtUtc: state.header.simulatedThroughUtc,
          type: c.type,
          targetId: c.targetId,
          ...(sku ? { sku } : {}),
          qty,
        },
      ],
    };
    if (c.type === 'OpenSeedChest') {
      const chest = state.family!.chest,
        order = c.payload;
      const rows = rollBatch(state, order);
      chest.archive.push({
        key: orderKey(order),
        sequence: chest.sequence,
        price: BigInt(order.price),
        pool: order.pool,
        catalog: order.catalog,
        receipt,
        rows,
      });
      chest.unread = id;
    }
    if (c.type === 'AcknowledgeChest') state.family!.chest.archive.at(-1)!.acknowledgement = receipt;
    if (backup) state.world.completedExpansions.grand_opening!.receipt = receipt;
    if (c.type === 'OpeningRush') state.store.market!.openingRush = receipt;
    state.receipts = [...state.receipts.slice(-511), receipt];
    return { ok: true, state, receipt, replayed: false, ...(backup ? { backup } : {}) };
  } catch (e) {
    return fail(e instanceof Error && /^[A-Z_]+$/.test(e.message) ? e.message : 'INVALID_COMMAND');
  }
}

const payloadKeys: Record<string, string> = {
  ExpandBusiness: 'expansionId,expectedBalanceVersion,expectedLayoutRevision,quoteId',
  OpeningRush: 'sequence',
  Hire: 'lane,price,role',
  Train: 'price',
  AssignWorker: 'active,lane',
  ApplyStoreLayout: 'positions',
  AssignShelfProduct: 'enabled,fixture,floor,priority,sku',
  Restaurant: 'action,qty',
  BuyFeed: 'price,qty',
  BuildProducer: 'kind,price',
  MoveProducer: 'site',
  ConfigureProducer: 'enabled,limit,partial,premium,priority,recipe,repeat,reserve',
  StartBatch: 'recipe',
  UpgradeProducer: 'habitat,price',
  BuyTool: 'price',
  FieldPolicy: 'harvest,plant,water',
  StockPolicy: 'active,priority',
  FeedBudget: 'active,cap,hold',
  KeepStock: 'qty',
  BulkHarvest: 'rows',
  Harvest: 'cycleId',
  MarkSeen: 'best',
  LockSpecimen: 'action,confirmed',
  ShowcaseSpecimen: 'action,confirmed',
  SellSpecimen: 'confirmed,qty,quote,release',
  BuyTruckOffer: 'price,visit',
  TruckGift: 'visit',
  ReleaseApples: 'confirmed',
};
export function commandKey(type: Command['type'], payload: object) {
  if (type === 'StockShelf' && 'fixture' in payload) {
    if (
      Object.keys(payload).sort().join(',') !== 'fixture,qty,sku' ||
      typeof payload.fixture !== 'string' ||
      !/^shelf:\d+$/.test(payload.fixture)
    )
      throw Error('INVALID_COMMAND');
    return JSON.stringify(Object.entries(payload).sort(([a], [b]) => (a < b ? -1 : 1)));
  }
  if (
    jobs.some((j) => j === type) ||
    ['Hire', 'AssignWorker', 'ApplyStoreLayout', 'AssignShelfProduct'].includes(type)
  ) {
    if (Object.keys(payload).sort().join(',') !== payloadKeys[type]) throw Error('INVALID_COMMAND');
    const key = JSON.stringify(Object.entries(payload).sort(([a], [b]) => (a < b ? -1 : 1)));
    if (key.length > 16384) throw Error('INVALID_COMMAND');
    return key;
  }
  if (isEventCommand(type)) return eventKey(type, payload);
  if (!Object.hasOwn(payloadKeys, type)) return;
  const entries = Object.entries(payload).sort(([a], [b]) => (a < b ? -1 : 1));
  if (
    entries.map(([k]) => k).join(',') !== payloadKeys[type] ||
    entries.some(([k, v]) =>
      ['confirmed', 'release'].includes(k)
        ? typeof v !== 'boolean'
        : typeof v !== 'string' || !v || v.length > 4096,
    )
  )
    throw Error('INVALID_COMMAND');
  return JSON.stringify(entries);
}
