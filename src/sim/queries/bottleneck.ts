import { count, warehouseUsed } from '../inventory';
import { animal, feedQuote } from '../animals';
import { materials } from '../factory/allocation';
import { siteOf } from '../automation/orders';
import type { GameState } from '../state';

export function bottleneck(s: GameState) {
  const l = s.inventory,
    used = warehouseUsed(l),
    shelf = count(l, 'store.shelf'),
    free = count(l, 'warehouse.free');
  const units = s.operations?.units ?? [];
  const blocked = units.find((u) => u.pending);
  if (blocked) return { target: blocked.id, text: 'Output waiting · Free warehouse space' };
  if (used >= l.capacity) return { target: 'warehouse', text: 'Warehouse full · Move goods or expand' };
  if (shelf === l.shelfCapacity) return { target: 'store', text: 'Shelf full · Check checkout capacity' };
  if (free && !shelf) return { target: 'inventory', text: 'Empty shelf · Stock available goods' };
  if (used * 5n >= l.capacity * 4n)
    return { target: 'warehouse', text: 'Warehouse above 80% · Review storage' };
  const hungry = units.find(
    (u) =>
      siteOf(s, u) &&
      u.enabled &&
      !u.batch &&
      !(animal(u.kind) ? feedQuote(s, u, u.repeat) : materials(s, u)).quantity,
  );
  if (hungry)
    return {
      target: hungry.id,
      text: animal(hungry.kind) ? 'Feed needed · Check reserves' : 'Missing input · Check recipe',
    };
  const ripe = s.fields.find((f) => f.crop.kind === 'ripe');
  if (ripe) return { target: ripe.id, text: 'Ready · Harvest this garden' };
  return undefined;
}
export function advise(s: GameState) {
  const o = s.operations;
  if (!o) return;
  const hint = bottleneck(s);
  if (hint && hint.target !== o.hint && (!o.hint || s.header.simulatedThroughUtc - o.hintAt >= 60000)) {
    o.hint = hint.target;
    o.hintAt = s.header.simulatedThroughUtc;
  }
}
