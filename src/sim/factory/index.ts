import { juiceOwner } from '../shops/truck';
import { juice } from '../../content/recipes';
import { count, moveItems, receive, warehouseUsed } from '../inventory';
import type { GameState } from '../state';

export interface Press {
  id: string;
  supplied: bigint;
  batches: bigint;
  batch?:
    | {
        recipe: string;
        apples: bigint;
        output: bigint;
        requiredQ: bigint;
        progressQ: bigint;
        operation: string;
      }
    | undefined;
  pending?: string | undefined;
}

export function pressView(s: GameState) {
  const p = s.press;
  if (!p) return;
  const apples = count(s.inventory, 'warehouse.free', 'apple');
  const reserved = count(s.inventory, 'warehouse.reserved', 'apple');
  return {
    bay: Object.keys(s.world.maps.farm_home!.serviceBayAssignments).find(
      (k) => s.world.maps.farm_home!.serviceBayAssignments[k] === p.id,
    )!,
    state: p.pending
      ? 'blocked'
      : p.batch
        ? 'running'
        : reserved
          ? 'idle'
          : count(s.inventory, 'warehouse.free', 'apple_juice')
            ? 'ready'
            : apples < juice.apples
              ? 'starved'
              : 'idle',
    apples,
    reserved,
    juice: count(s.inventory, 'warehouse.free', 'apple_juice'),
    remaining: p.batch ? (p.batch.requiredQ - p.batch.progressQ + 9999999n) / 10000000n : 0n,
  };
}

export function operate(s: GameState, id: string, operation: string, reserve: boolean) {
  const p = s.press,
    l = s.inventory;
  if (!p || p.id !== id || p.pending || p.batch) throw Error('INVALID_TARGET');
  const place = reserve ? 'warehouse.free' : 'warehouse.reserved';
  if (reserve && count(l, 'warehouse.reserved', 'apple')) throw Error('ALREADY_RESERVED');
  const inputs = l.stacks.filter(
    (item) =>
      item.place === place &&
      item.sku === 'apple' &&
      !item.sample &&
      (item.owner === (reserve ? '' : id) || (!reserve && item.owner === juiceOwner)),
  );
  if (inputs.reduce((sum, i) => sum + i.qty, 0n) < juice.apples) throw Error('NOT_ENOUGH_ITEMS');
  let left = juice.apples;
  for (const i of inputs) {
    const take = i.qty < left ? i.qty : left;
    if (reserve) moveItems(l, i, { place: 'warehouse.reserved', owner: id }, take, 'ReserveJuicer');
    else {
      if (i.owner === juiceOwner) i.owner = id;
      i.qty -= take;
      if (!i.qty) l.stacks.splice(l.stacks.indexOf(i), 1);
    }
    left -= take;
    if (!left) break;
  }
  if (!reserve) {
    p.batches++;
    p.batch = { ...juice, progressQ: 0n, operation };
  }
  return juice.apples;
}

export function routeJuice(s: GameState) {
  const p = s.press,
    l = s.inventory;
  if (!p?.pending || warehouseUsed(l) >= l.capacity) return;
  const item = l.stacks.find((i) => i.place === 'machine.pendingOutput' && i.owner === p.pending)!;
  moveItems(l, item, { place: 'warehouse.free', owner: '' }, item.qty, 'DeliverJuice');
  delete p.pending;
}

export function workPress(s: GameState, work: bigint) {
  const p = s.press;
  if (!p?.batch) return;
  const b = p.batch;
  b.progressQ += work;
  if (b.progressQ < b.requiredQ) return;
  p.pending = b.operation;
  receive(s.inventory, {
    place: 'machine.pendingOutput',
    owner: b.operation,
    qty: b.output,
    sku: b.recipe,
    sample: null,
  });
  delete p.batch;
  routeJuice(s);
}
