import { operate, routeJuice } from './factory';
import { familyMap, frontier } from '../content/world';
import { balance } from '../content/catalog';
import { starter } from '../content/foundation';
import { parsePlotId } from '../core/ids';
import { decodeInteger, type Wallet } from '../core/numeric';
import { cancelCrop, plant } from './farming';
import { harvest } from './harvest';
import { count, moveItems, warehouseUsed } from './inventory';
import { advanceTo } from './scheduler';
import type { GameState, Receipt } from './state';

type Intent =
  | { type: 'StartJuicer'; payload: { recipe: 'apple_juice' } }
  | { type: 'ReserveJuicer'; payload: { recipe: 'apple_juice' } }
  | { type: 'WaterField'; payload: { cycleId: string } }
  | { type: 'CancelCrop'; payload: { cycleId: string; confirmed: boolean } }
  | { type: 'Plant'; payload: { cropId: string } }
  | { type: 'Harvest' | 'CollectPending'; payload: { cycleId: string } }
  | { type: 'PurchasePlot'; payload: { price: string } }
  | { type: 'StockShelf'; payload: { sku: string; qty: string } };
export type Command = Intent & { commandId: string; expectedRevision: string; targetId: string };
export interface Failure {
  ok: false;
  commandId: string;
  code: string;
  currentRevision: string;
  details: Record<string, string>;
}
export type Draft = { ok: true; state: GameState; receipt: Receipt; replayed: boolean };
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
    const home = s.world.maps.farm_home!;
    const { id } = parsePlotId(c.targetId);
    const plots = home.ownedPlotIds;
    if (!frontier(familyMap, plots).has(id)) throw Error('INVALID_PLOT');
    const price = balance.land.homePriceByOrdinal[plots.length]!;
    if (c.payload.price !== price) throw Error('STALE_STATE');
    spend(s.wallet, BigInt(price));
    plots.push(id);
    home.layoutRevision = ++s.world.layoutRevision;
    if (plots.length === 2) s.grants.golden = true;
    return 1n;
  }
  if (c.type === 'StockShelf') {
    if (c.targetId !== s.store.id || c.payload.sku !== starter.id) throw Error('INVALID_TARGET');
    const qty = decodeInteger(c.payload.qty);
    if (!qty || count(l, 'warehouse.free', starter.id) < qty) throw Error('NOT_ENOUGH_ITEMS');
    let left = qty;
    for (const stack of [...l.stacks]) {
      if (!left) break;
      if (stack.place !== 'warehouse.free' || stack.sku !== starter.id) continue;
      const n = left < stack.qty ? left : stack.qty;
      moveItems(l, stack, { place: 'store.shelf', owner: s.store.id }, n, 'StockShelf');
      left -= n;
    }
    return qty;
  }
  const field = s.fields.find((f) => f.id === c.targetId);
  if (!field) throw Error('INVALID_TARGET');
  if (c.type === 'Plant') return plant(s, field, c.payload.cropId);
  if (field.crop.kind === 'empty' || field.crop.cycleId !== c.payload.cycleId) throw Error('STALE_STATE');
  if (c.type === 'WaterField') {
    const crop = field.crop;
    if (crop.kind !== 'growing' || crop.watered) throw Error('STALE_STATE');
    crop.watered = true;
    crop.progressQ += crop.requiredQ / 10n;
    if (crop.progressQ >= crop.requiredQ) {
      const { progressQ: _progress, ...snapshot } = crop;
      field.crop = { ...snapshot, kind: 'ripe', lootTableSnapshotId: 'clear' };
    }
    return 1n;
  }
  if (c.type === 'CancelCrop') return cancelCrop(field, c.payload.confirmed);
  if (c.type === 'Harvest') return harvest(s, field);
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
    field.crop = { kind: 'empty' };
  return moved;
}

// A successful draft is private to the host until its IDB transaction completes.
export function prepare(s: GameState, c: Command, utc: number, writer: boolean): Draft | Failure {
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
  const cached = s.receipts.find((r) => r.commandId === id);
  if (cached) return { ok: true, state: s, receipt: cached, replayed: true };
  try {
    if (decodeInteger(c.expectedRevision) !== s.header.revision) return fail('STALE_STATE');
    const state = structuredClone(s);
    advanceTo(state, utc, 'online');
    const qty = reduce(state, c);
    routeJuice(state);
    const receipt: Receipt = {
      commandId: id,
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
          qty,
        },
      ],
    };
    state.receipts = [...state.receipts.slice(-511), receipt];
    return { ok: true, state, receipt, replayed: false };
  } catch (e) {
    return fail(e instanceof Error && /^[A-Z_]+$/.test(e.message) ? e.message : 'INVALID_COMMAND');
  }
}
