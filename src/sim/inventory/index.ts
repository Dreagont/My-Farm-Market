import type { Mutation, Profile } from '../../content/specimens';
import type { MegaSnapshot } from '../mega';
import type { sizes } from '../../content/foundation';
export const locations = [
  'warehouse.free',
  'warehouse.reserved',
  'warehouse.locked',
  'store.shelf',
  'order.escrow',
  'field.pendingOutput',
  'animal.pendingOutput',
  'machine.pendingOutput',
  'collection.protected',
  'collection.showcase',
  'reclaim.pending',
] as const;
export type Place = (typeof locations)[number];
export interface Stack {
  fixture?: string | undefined;
  sku: string;
  place: Place;
  owner: string;
  qty: bigint;
  sample: {
    id: string;
    size: (typeof sizes)[number][0];
    grams: number;
    golden: boolean;
    mutation?: Mutation | undefined;
    source?: { field: string; at: number; profile: Profile } | undefined;
    pinned?: boolean | undefined;
    pile?: { min: number; max: number; first: string; last: string; best: string } | undefined;
    double: boolean;
  } | null;
}
export interface Ledger {
  megaShowcase?: MegaSnapshot[] | undefined;
  stacks: Stack[];
  capacity: bigint;
  shelfCapacity: bigint;
}
export function count(ledger: Ledger, place?: Place, sku?: string) {
  return ledger.stacks.reduce(
    (n, s) => n + ((!place || s.place === place) && (!sku || s.sku === sku) ? s.qty : 0n),
    0n,
  );
}
export function warehouseUsed(l: Ledger) {
  return count(l, 'warehouse.free') + count(l, 'warehouse.locked') + count(l, 'warehouse.reserved');
}
function isWarehouse(p: Place) {
  return p.startsWith('warehouse.');
}
function add(l: Ledger, item: Stack) {
  const pile =
    !item.sample &&
    l.stacks.find(
      (s) =>
        !s.sample &&
        s.place === item.place &&
        s.owner === item.owner &&
        s.fixture === item.fixture &&
        s.sku === item.sku,
    );
  if (pile) pile.qty += item.qty;
  else l.stacks.push(item);
}
export function receive(l: Ledger, item: Stack) {
  if (
    item.qty <= 0n ||
    (item.sample && (item.qty !== 1n || l.stacks.some((s) => s.sample?.id === item.sample?.id)))
  )
    throw Error('INVALID_STACK');
  if (isWarehouse(item.place) && warehouseUsed(l) + item.qty > l.capacity) throw Error('CAPACITY_FULL');
  if (item.place === 'store.shelf' && count(l, item.place) + item.qty > l.shelfCapacity)
    throw Error('CAPACITY_FULL');
  add(l, structuredClone(item));
}
export function splitStock(l: Ledger, source: Stack, qty: bigint) {
  if (qty <= 0n || qty >= source.qty || (source.sample && !source.sample.pile)) throw Error('INVALID_STACK');
  source.qty -= qty;
  const part = { ...source, qty };
  if (source.sample?.pile) {
    let suffix = 1;
    const key = 'pile:' + source.sample.pile.first + ':';
    while (l.stacks.some((i) => i.sample?.id === key + suffix)) suffix++;
    part.sample = { ...structuredClone(source.sample), id: key + suffix };
  }
  return part;
}
export function moveItems(
  l: Ledger,
  source: Stack,
  destination: { place: Place; owner: string; fixture?: string },
  qty: bigint,
  reason: string,
) {
  if (!reason || !l.stacks.includes(source) || qty <= 0n || qty > source.qty) throw Error('NOT_ENOUGH_ITEMS');
  if (
    source.place.startsWith('collection.') ||
    source.place === 'order.escrow' ||
    source.place === 'reclaim.pending' ||
    (source.place === 'warehouse.reserved' &&
      (source.owner !== 'tut.juice_1' || reason !== 'ReleaseApples')) ||
    (source.place === 'warehouse.locked' && source.sample)
  )
    throw Error('PROTECTED');
  const direct =
    reason === 'DirectRestock' &&
    destination.place === 'store.shelf' &&
    source.place.endsWith('.pendingOutput') &&
    !source.sample?.pinned;
  if (!direct && source.place !== 'warehouse.free' && destination.place !== 'warehouse.free')
    throw Error('PROTECTED');
  if (
    destination.place === 'order.escrow' ||
    destination.place.endsWith('pendingOutput') ||
    destination.place.startsWith('collection.') ||
    destination.place === 'reclaim.pending'
  )
    throw Error('INVALID_DESTINATION');
  if (destination.place === 'warehouse.reserved' && !destination.owner) throw Error('OWNER_REQUIRED');
  if (!isWarehouse(source.place) && isWarehouse(destination.place) && warehouseUsed(l) + qty > l.capacity)
    throw Error('CAPACITY_FULL');
  if (destination.place === 'store.shelf' && count(l, 'store.shelf') + qty > l.shelfCapacity)
    throw Error('CAPACITY_FULL');
  const whole = qty === source.qty;
  const part = whole ? { ...source } : splitStock(l, source, qty);
  if (whole) {
    source.qty = 0n;
    l.stacks.splice(l.stacks.indexOf(source), 1);
  }
  const next = { ...part, ...destination };
  if (destination.place !== 'store.shelf') delete next.fixture;
  add(l, next);
  return { reason, qty, sku: source.sku, from: source.place, to: destination.place };
}
