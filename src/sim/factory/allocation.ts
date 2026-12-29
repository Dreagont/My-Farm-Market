import { recipeFor } from '../../content/recipes';
import { moveItems, type Stack } from '../inventory';
import { above, capacity, compare, min, type Producer } from '../production';
import { juiceOwner } from '../shops/truck';
import type { GameState } from '../state';

export function ordinary(s: GameState, sku: string, owner = '') {
  return s.inventory.stacks.find(
    (i) =>
      !i.sample &&
      i.sku === sku &&
      i.place === (owner ? 'warehouse.reserved' : 'warehouse.free') &&
      i.owner === owner,
  );
}
export function consume(s: GameState, i: Stack, n: bigint) {
  if (n <= 0n || n > i.qty || i.sample || !s.inventory.stacks.includes(i)) throw Error('NOT_ENOUGH_ITEMS');
  i.qty -= n;
  if (!i.qty) s.inventory.stacks.splice(s.inventory.stacks.indexOf(i), 1);
}
export function release(s: GameState, u: Producer) {
  const r = recipeFor(u.kind);
  if (!r) return;
  const i = ordinary(s, r.input, u.id);
  if (i) {
    i.place = 'warehouse.free';
    i.owner = '';
    const free = ordinary(s, r.input);
    if (free && free !== i) {
      free.qty += i.qty;
      s.inventory.stacks.splice(s.inventory.stacks.indexOf(i), 1);
    }
  }
}
export function materials(s: GameState, u: Producer) {
  const r = recipeFor(u.kind)!;
  const held = ordinary(s, r.input, u.id)?.qty ?? 0n;
  const gift = r.input === 'apple' ? (ordinary(s, r.input, juiceOwner)?.qty ?? 0n) : 0n;
  const free = above(ordinary(s, r.input)?.qty ?? 0n, s.operations!.minimum[r.input] ?? 0n);
  const full = capacity(u);
  const n = min(full, (held + gift + free) / r.amount);
  return { held, gift, free, full, quantity: n === full || u.partial ? n : 0n };
}
export function reserve(s: GameState) {
  for (const u of [...s.operations!.units].sort(compare)) {
    const r = recipeFor(u.kind);
    if (!r || !u.enabled || !u.reserve) continue;
    const { held, gift, free, full } = materials(s, u);
    const n = min(above(full * BigInt(u.reserve) * r.amount, held + gift), (free / r.amount) * r.amount);
    if (n)
      moveItems(
        s.inventory,
        ordinary(s, r.input)!,
        { place: 'warehouse.reserved', owner: u.id },
        n,
        'ReserveBatch',
      );
  }
}
export function start(s: GameState, u: Producer) {
  if (u.batch || u.pending || !u.enabled) return false;
  const r = recipeFor(u.kind)!,
    { quantity } = materials(s, u);
  if (!quantity) return false;
  const consumed = quantity * r.amount;
  let left = consumed;
  for (const owner of [juiceOwner, u.id, '']) {
    const i = ordinary(s, r.input, owner);
    if (!i || !left) continue;
    const n = min(left, i.qty);
    if (!owner) moveItems(s.inventory, i, { place: 'warehouse.reserved', owner: u.id }, n, 'StartBatch');
    else if (owner === juiceOwner) i.owner = u.id;
    consume(s, owner ? i : ordinary(s, r.input, u.id)!, n);
    left -= n;
  }
  if (left) throw Error('NOT_ENOUGH_ITEMS');
  u.used += consumed;
  u.batch = {
    id: u.id + ':' + ++u.starts,
    recipe: r.id,
    input: r.input,
    consumed,
    quantity,
    output: quantity,
    requiredQ: r.requiredQ,
    progressQ: 0n,
    premium: false,
    habitat: 0,
    mastery: 0n,
  };
  return true;
}
