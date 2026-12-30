import { splitStock } from '../inventory';
import { commercial, growing, spec } from '../../content/stores';
import { district } from '../../content/world';
import { accessible } from '../building/land';
import { commission, scale } from '../employees';
import { blueprint, checkLayout, displays, shelfRoom } from '../retail/layout';
import type { GameState } from '../state';
import { pay, min } from '../production';
import type { previewExpansion } from './previewExpansion';

type Preview = ReturnType<typeof previewExpansion>;
const exact = (v: unknown) => JSON.stringify(v, (_, x: unknown) => (typeof x === 'bigint' ? String(x) : x));
function manifest(s: GameState) {
  const { world, store, employees, wallet, inventory, ...rest } = s;
  const { coins, lifetimeSpending, ...money } = wallet;
  const { shelfCapacity: _cap, stacks, ...storage } = inventory;
  const stock = new Map<string, bigint>();
  for (const { qty, fixture: _fixture, ...key } of stacks) {
    if (key.sample?.pile) key.sample = { ...key.sample, id: 'pile:' + key.sample.pile.first };
    stock.set(exact(key), (stock.get(exact(key)) ?? 0n) + qty);
  }
  const home = world.maps.farm_home!;
  return exact([
    rest,
    money,
    coins + lifetimeSpending,
    storage,
    [...stock].sort(),
    store.id,
    store.sales,
    home.variant,
    home.layoutVersion,
    home.ownedPlotIds,
    home.placements,
    employees.filter((w) => !w.included),
  ]);
}
export function conserve(before: GameState, after: GameState, q: Preview) {
  const bays = after.world.maps.market?.serviceBayAssignments;
  if (
    manifest(before) !== manifest(after) ||
    before.wallet.coins - after.wallet.coins !== q.fee ||
    !bays ||
    q.moves.length !== Object.keys(bays).length ||
    q.moves.some((m) => bays[m.to] !== m.id) ||
    Object.keys(after.world.maps.farm_home!.serviceBayAssignments).length ||
    after.inventory.shelfCapacity !== q.after.shelves ||
    after.employees.length !== q.after.crew ||
    after.store.serviceQ * 60n !== (before.store.serviceQ * 20n + before.family!.fraction) * scale
  )
    throw Error('MIGRATION_CONSERVATION');
}
export function transform(s: GameState, q: Preview) {
  const home = s.world.maps.farm_home!,
    tier = spec(q.after.tier);
  for (const id of ['farm_home', 'market'] as const)
    accessible(district('growing', id, home.variant!, tier.tier));
  const shelves = blueprint(tier.tier);
  checkLayout(tier.tier, shelves);
  const revision = ++s.world.layoutRevision;
  home.kind = 'mixed';
  home.bounds = [...growing.maps[0]!.size];
  home.layoutRevision = revision;
  home.serviceBayAssignments = {};
  s.world.businessStage = 'growing';
  s.world.maps.market = {
    kind: 'supermarket',
    bounds: [...growing.maps[1]!.size],
    layoutRevision: revision,
    layoutVersion: 2,
    placements: {},
    ownedPlotIds: [],
    serviceBayAssignments: Object.fromEntries(q.moves.map((m) => [m.to, m.id])),
  };
  pay(s, q.fee);
  s.store.serviceQ = ((s.store.serviceQ * 20n + s.family!.fraction) * scale) / 60n;
  s.store.market = {
    shelves,
    transferQ: 0n,
    demandQ: s.store.serviceQ,
    cashier: 0n,
    restocker: 0n,
    since: s.header.simulatedThroughUtc,
    demand: 0n,
    sold: 0n,
    substitutions: 0n,
    score: 0,
    tutorialUsed: !!s.rush,
  };
  s.store.tier = tier.tier;
  s.store.footprint = [...tier.footprint];
  s.store.lot = [...commercial.storeOrigin, ...tier.footprint];
  s.inventory.shelfCapacity = q.after.shelves;
  commission(s, 3);
  // Assign existing stacks in place. Exact samples keep their IDs, even at a shelf boundary.
  for (const item of [...s.inventory.stacks]) {
    if (item.place !== 'store.shelf') continue;
    for (const r of displays(s, item.sku)) {
      const n = min(item.qty, shelfRoom(s, r));
      if (!n) continue;
      if (n === item.qty) {
        item.fixture = r.id;
        break;
      }
      s.inventory.stacks.push({ ...splitStock(s.inventory, item, n), fixture: r.id });
    }
    if (!item.fixture) throw Error('MIGRATION_CAPACITY');
  }
}
