import { animal, feed } from '../animals';
import { fragments, gate } from '../chests';
import { ordinary, reserve, start } from '../factory/allocation';
import { plant, water } from '../farming';
import { clearHarvest, harvest } from '../harvest';
import { count, moveItems, receive, warehouseUsed } from '../inventory';
import { products } from '../market';
import { above, compare, min } from '../production';
import type { GameState } from '../state';
import { cargo, contribute, restaurant, siteOf } from './orders';

export function complete(s: GameState, work: bigint) {
  const o = s.operations;
  if (!o) return;
  for (const u of o.units) {
    const b = u.batch;
    if (!b) continue;
    b.progressQ += work;
    if (b.progressQ < b.requiredQ) continue;
    const pen = !!animal(u.kind);
    if (pen)
      o.xp[u.kind] =
        (o.xp[u.kind] ?? 0n) + 10n + BigInt(Math.min(100, (1n + b.output).toString(2).length - 1));
    u.pending = b.id;
    receive(s.inventory, {
      place: pen ? 'animal.pendingOutput' : 'machine.pendingOutput',
      owner: b.id,
      qty: b.output,
      sku: b.recipe,
      sample: null,
    });
    u.made += b.output;
    u.completed++;
    o.changes++;
    delete u.batch;
  }
}
function drain(s: GameState) {
  const l = s.inventory;
  let space = l.capacity - warehouseUsed(l);
  for (const i of [...l.stacks]) {
    if (!space) break;
    if (!i.place.endsWith('pendingOutput') && !(i.place === 'reclaim.pending' && i.owner === restaurant))
      continue;
    if (
      i.place === 'field.pendingOutput' &&
      !s.fields.some(
        (f) =>
          s.operations!.fields[f.id]?.harvest &&
          f.crop.kind === 'output_blocked' &&
          f.crop.cycleId === i.owner,
      )
    )
      continue;
    const n = min(i.qty, space);
    if (i.owner === restaurant && i.place === 'reclaim.pending') {
      i.qty -= n;
      if (!i.qty) l.stacks.splice(l.stacks.indexOf(i), 1);
      receive(l, { place: 'warehouse.free', owner: '', sample: null, qty: n, sku: 'carrot' });
    } else moveItems(l, i, { place: 'warehouse.free', owner: '' }, n, 'DeliverOutput');
    space -= n;
    s.operations!.changes++;
  }
  for (const u of s.operations!.units)
    if (u.pending && !l.stacks.some((i) => i.owner === u.pending)) delete u.pending;
  for (const f of s.fields)
    if (
      f.crop.kind === 'output_blocked' &&
      !l.stacks.some((i) => i.owner === f.harvestedCycle && i.place === 'field.pendingOutput')
    )
      clearHarvest(s, f, f.crop.cropId ?? 'carrot');
}
export function canStock(s: GameState) {
  const o = s.operations;
  return (
    o?.stock &&
    s.store.tier <= 3 &&
    s.inventory.stacks.some(
      (i) =>
        i.place === 'warehouse.free' &&
        i.owner === '' &&
        !i.sample?.pinned &&
        count(s.inventory, 'warehouse.free', i.sku) > (o.minimum[i.sku] ?? 0n),
    )
  );
}
function stock(s: GameState) {
  const o = s.operations!,
    l = s.inventory;
  if (!o.stock || s.store.tier > 3) return;
  let room = l.shelfCapacity - count(l, 'store.shelf');
  for (const sku of new Set([...o.priority, ...[...products].sort()])) {
    if (!room) break;
    let available = above(count(l, 'warehouse.free', sku), o.minimum[sku] ?? 0n);
    if (!available) continue;
    for (const i of [...l.stacks]) {
      if (i.place !== 'warehouse.free' || i.owner || i.sku !== sku || i.sample?.pinned) continue;
      const n = min(room, min(available, i.qty));
      moveItems(l, i, { place: 'store.shelf', owner: s.store.id }, n, 'AutoStock');
      o.changes++;
      room -= n;
      available -= n;
      if (!room || !available) break;
    }
  }
}
function route(s: GameState) {
  const o = s.operations!;
  drain(s);
  if (o.saveCarrots) {
    const n = min(8n - (cargo(s)?.qty ?? 0n), ordinary(s, 'carrot')?.qty ?? 0n);
    if (n) contribute(s, n);
  }
  reserve(s);
  stock(s);
}
export function automate(s: GameState, beforeCheckout = false) {
  const o = s.operations;
  if (!o) return;
  const plots = Object.values(s.world.maps.farm_home!.placements);
  const fields = s.fields
    .filter((f) => plots.includes(f.id) && o.fields[f.id])
    .sort((a, b) => (a.id < b.id ? -1 : 1));
  const l = s.inventory;
  const reap = () => {
    for (const f of fields) {
      if (o.fields[f.id]!.harvest && f.crop.kind === 'ripe' && warehouseUsed(l) < l.capacity) {
        harvest(s, f, f.crop.cycleId);
        o.changes++;
      }
    }
  };
  reap();
  route(s);
  if (beforeCheckout) return;
  // Revisit only when a transfer freed capacity or a batch started.
  let previous: bigint;
  do {
    previous = o.changes;
    reap();
    for (const u of [...o.units].sort(compare)) {
      if (!u.repeat || !u.enabled || u.batch || u.pending || !siteOf(s, u)) continue;
      if (animal(u.kind) ? feed(s, u, true) : start(s, u)) o.changes++;
    }
    route(s);
  } while (previous !== o.changes);
  for (const f of fields) {
    const policy = o.fields[f.id]!;
    const id = policy.plant;
    if (
      id &&
      f.crop.kind === 'empty' &&
      warehouseUsed(l) < l.capacity &&
      gate(s, id) &&
      fragments(s, id) !== undefined
    ) {
      plant(s, f, id);
      o.changes++;
    }
    if (policy.water && f.crop.kind === 'growing' && !f.crop.watered && !f.crop.progressQ) {
      water(f);
      o.changes++;
    }
  }
}
