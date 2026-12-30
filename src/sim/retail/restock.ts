import { recipeFor } from '../../content/recipes';
import { moveItems, type Stack } from '../inventory';
import { above, min } from '../production';
import { recordWork } from '../employees';
import type { GameState } from '../state';
import { displays, shelfRoom } from './layout';

// When storage is full a pending batch can feed a display directly. Respect
// stronger claims first, even if the reserved goods have no warehouse slot yet.
function source(s: GameState, i: Stack) {
  const o = s.operations!;
  if (i.sample?.pinned) return false;
  if (i.place === 'warehouse.free') return !i.owner;
  if (!i.place.endsWith('.pendingOutput') || i.owner === s.press?.pending) return false;
  if (
    i.place === 'field.pendingOutput' &&
    !s.fields.some(
      (f) => f.crop.kind === 'output_blocked' && f.crop.cycleId === i.owner && o.fields[f.id]?.harvest,
    )
  )
    return false;
  if (i.sku === 'carrot' && o.saveCarrots) return false;
  return !o.units.some((u) => u.enabled && u.reserve && recipeFor(u.kind)?.input === i.sku);
}
function* candidates(s: GameState) {
  const o = s.operations,
    m = s.store.market;
  if (!o?.stock || !m) return;
  const goods = s.inventory.stacks.filter((i) => source(s, i));
  const free = [...new Set(goods.map((i) => i.sku))].sort();
  const cursor = Number(m.restocker % BigInt(free.length || 1));
  const ids = [...new Set([...o.priority, ...free.slice(cursor), ...free.slice(0, cursor)])].filter((k) =>
    free.includes(k),
  );
  const rows = ids
    .flatMap((sku) => displays(s, sku).map((r) => ({ r, sku })))
    .sort((a, b) => a.r.priority - b.r.priority);
  for (const { r, sku } of rows) {
    const floor = o.minimum[sku] ?? 0n;
    const items = goods.filter((i) => i.sku === sku);
    const available = items.reduce((n, i) => n + i.qty, 0n);
    const n = min(shelfRoom(s, r), above(available, floor > r.floor ? floor : r.floor));
    if (n) yield { r, items, n };
  }
}
export const waiting = (s: GameState) => !candidates(s).next().done;
export function transfer(s: GameState, credit: bigint) {
  if (!credit) return;
  for (const { r, items, n } of candidates(s)) {
    let left = min(credit, n);
    for (const item of items) {
      if (!item.qty || !left) continue;
      const moved = min(item.qty, left);
      moveItems(
        s.inventory,
        item,
        { place: 'store.shelf', owner: s.store.id, fixture: r.id },
        moved,
        item.place === 'warehouse.free' ? 'AutoStock' : 'DirectRestock',
      );
      left -= moved;
      credit -= moved;
      recordWork(s, 'restocker', moved);
      s.operations!.changes++;
    }
    if (!credit) break;
  }
}
