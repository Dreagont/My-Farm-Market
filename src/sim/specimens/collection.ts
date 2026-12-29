import type { lucky } from '../../content/foundation';
import { decodeInteger } from '../../core/numeric';
import { warehouseUsed, type Stack } from '../inventory';
import { retailPrice } from '../market';
import { multiplierFor } from './quality';
import type { GameState } from '../state';

type Sample = NonNullable<Stack['sample']>;
export type Find = Sample & { sku: string };
export type Result = Find & {
  outcome: (typeof lucky)[number][0];
  seed: string;
  qty: bigint;
  cursor: bigint;
  previous: number;
  record: boolean;
  tutorial: boolean;
};
export interface Collection {
  entries: Record<string, { first: Find; best: Find; count: bigint; fresh: boolean }>;
  unweighed: Record<string, bigint>;
  records: Find[];
  breaks: bigint;
  latest: Result[];
  sales: Record<string, bigint>;
  revenue: bigint;
}
export function book(s: GameState): Collection {
  return (s.collection ??= {
    entries: {},
    unweighed: {},
    records: [],
    breaks: 0n,
    latest: [],
    sales: {},
    revenue: 0n,
  });
}
export function trait(s: Sample) {
  return s.mutation ?? (s.golden ? 'golden' : 'none');
}
export function keyFor(sku: string, item: Sample) {
  return [sku, item.size, trait(item)].join(':');
}
export function recordFind(
  s: GameState,
  find: Find,
  qty: bigint,
  outcome: Result['outcome'],
  seed: string,
  cursor: bigint,
  tutorial: boolean,
) {
  const b = book(s);
  const key = keyFor(find.sku, find);
  const entry = (b.entries[key] ??= { first: find, best: find, count: 0n, fresh: true });
  const previous = entry.count ? entry.best.grams : 0;
  // Count received units, including ordinary produce from the rest of this lot.
  entry.count++;
  if (find.size === 'normal' && trait(find) === 'none') {
    entry.count += b.unweighed[find.sku] ?? 0n;
    delete b.unweighed[find.sku];
  }
  if (qty > 1n) {
    const bulk = b.entries[find.sku + ':normal:none'];
    if (bulk) bulk.count += qty - 1n;
    else b.unweighed[find.sku] = (b.unweighed[find.sku] ?? 0n) + qty - 1n;
  }
  const record = find.grams > previous;
  if (record) {
    entry.best = find;
    entry.fresh = true;
    b.breaks++;
    b.records = [...b.records.slice(-99), find];
  }
  b.latest = [...b.latest.slice(-19), { ...find, previous, record, qty, outcome, seed, cursor, tutorial }];
}

// Preserve one real representative separately. A pile retains only measured
// bounds and provenance, never a weight that could be assigned to a new item.
export function compact(s: GameState, item: Stack) {
  const x = item.sample;
  if (!x?.source || x.pinned || x.pile || !['collection.protected', 'warehouse.free'].includes(item.place))
    return;
  const matches = s.inventory.stacks.filter(
    (i) =>
      i !== item &&
      i.place === item.place &&
      i.sku === item.sku &&
      i.sample &&
      !i.sample.pinned &&
      (i.sample.source || i.sample.pile) &&
      i.sample.double === x.double &&
      keyFor(i.sku, i.sample) === keyFor(item.sku, x),
  );
  const exact = matches.find((i) => !i.sample!.pile);
  if (!exact) return;
  const [kept, lost] = exact.sample!.grams >= x.grams ? [exact, item] : [item, exact];
  const y = lost.sample!;
  const old = matches.find((i) => i.sample!.pile);
  if (old) {
    const pile = old.sample!.pile!;
    pile.min = Math.min(pile.min, y.grams);
    pile.max = Math.max(pile.max, y.grams);
    if (BigInt(y.id.slice(6)) < BigInt(pile.first.slice(6))) pile.first = y.id;
    if (BigInt(y.id.slice(6)) > BigInt(pile.last.slice(6))) pile.last = y.id;
    if (y.grams > old.sample!.grams) {
      old.sample!.grams = y.grams;
      pile.best = y.id;
    }
    old.qty++;
    s.inventory.stacks.splice(s.inventory.stacks.indexOf(lost), 1);
  } else {
    y.pile = { min: y.grams, max: y.grams, first: y.id, last: y.id, best: y.id };
    y.id = 'pile:' + y.id;
    delete y.source;
    if (lost.place === 'collection.protected') lost.owner = y.id;
  }
  return kept;
}

export type SpecimenIntent =
  | { type: 'MarkSeen'; payload: { best: string } }
  | { type: 'LockSpecimen'; payload: { action: 'lock' | 'unlock' | 'pin' | 'unpin'; confirmed: boolean } }
  | { type: 'ShowcaseSpecimen'; payload: { action: 'display' | 'remove'; confirmed: boolean } }
  | { type: 'SellSpecimen'; payload: { qty: string; quote: string; confirmed: boolean; release: boolean } };

export function specimenQuote(s: GameState, i: Stack) {
  const price = retailPrice(i.sku, multiplierFor(i.sample), s.family?.demand[i.sku] ?? 10000);
  return { price, quote: [i.sample!.id, i.place, i.qty, price].join(':') };
}
export function specimens(s: GameState, c: SpecimenIntent & { targetId: string }) {
  if (c.type === 'MarkSeen') {
    const entry = s.collection?.entries[c.targetId];
    if (!entry || entry.best.id !== c.payload.best || !entry.fresh) throw Error('STALE_STATE');
    entry.fresh = false;
    return 1n;
  }
  const l = s.inventory;
  const i = l.stacks.find((i) => i.sample?.id === c.targetId);
  if (!i?.sample || c.payload.confirmed !== true) throw Error('INVALID_TARGET');
  const sample = i.sample;
  const archived = i.place === 'collection.protected';
  const held = archived || i.place === 'warehouse.locked';
  const shown = i.place === 'collection.showcase';
  if (!held && !shown && i.place !== 'warehouse.free' && i.place !== 'reclaim.pending')
    throw Error('PROTECTED');
  const capacity = () => {
    if (warehouseUsed(l) + i.qty > l.capacity) throw Error('CAPACITY_FULL');
  };
  const pin = () => {
    if (sample.pile) throw Error('AGGREGATE');
    if (!sample.pinned && l.stacks.filter((j) => j.sample?.pinned).length >= 256) throw Error('PIN_LIMIT');
    sample.pinned = true;
  };
  if (c.type === 'ShowcaseSpecimen') {
    if (sample.pile) throw Error('AGGREGATE');
    if (c.payload.action === 'display' && !shown && i.place !== 'reclaim.pending') {
      pin();
      i.place = 'collection.showcase';
      i.owner = sample.id;
    } else if (shown && c.payload.action === 'remove') {
      i.place = warehouseUsed(l) < l.capacity ? 'warehouse.locked' : 'reclaim.pending';
      i.owner = 'player';
    } else throw Error('STALE_STATE');
    return 1n;
  }
  if (shown) throw Error('PROTECTED');
  if (c.type === 'LockSpecimen') {
    const action = c.payload.action;
    if (action === 'unlock' && (held || i.place === 'reclaim.pending')) {
      if (archived || i.place === 'reclaim.pending') capacity();
      i.place = 'warehouse.free';
      i.owner = '';
      delete sample.pinned;
    } else if (action === 'lock' && !held) {
      if (i.place === 'reclaim.pending') capacity();
      i.place = 'warehouse.locked';
      i.owner = 'player';
    } else if (action === 'pin' && !sample.pinned && held) pin();
    else if (action === 'unpin' && sample.pinned) delete sample.pinned;
    else throw Error('STALE_STATE');
    return i.qty;
  }
  const { price, quote } = specimenQuote(s, i);
  const qty = decodeInteger(c.payload.qty);
  if (quote !== c.payload.quote || !qty || qty > i.qty) throw Error('STALE_STATE');
  if (i.place === 'reclaim.pending' || c.payload.release !== held) throw Error('PROTECTED');
  const b = book(s);
  i.qty -= qty;
  if (!i.qty) l.stacks.splice(l.stacks.indexOf(i), 1);
  b.sales[i.sku] = (b.sales[i.sku] ?? 0n) + qty;
  b.revenue += price * qty;
  s.wallet.coins += price * qty;
  s.wallet.lifetimeRetailRevenue += price * qty;
  return qty;
}

export function collectionView(s: GameState) {
  const b = s.collection;
  return {
    entries: structuredClone(b?.entries ?? {}),
    recent: structuredClone(b?.latest ?? []),
    history: structuredClone(b?.records ?? []),
    items: s.inventory.stacks.flatMap((i) =>
      i.sample
        ? [
            {
              ...structuredClone(i.sample),
              sku: i.sku,
              key: keyFor(i.sku, i.sample),
              qty: i.qty,
              place: i.place,
              held: i.place === 'collection.protected' || i.place === 'warehouse.locked',
              base: retailPrice(i.sku, multiplierFor(i.sample), 10000),
              ...specimenQuote(s, i),
            },
          ]
        : [],
    ),
  };
}
