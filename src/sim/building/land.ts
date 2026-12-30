import { balance } from '../../content/catalog';
import { district, frontier, validateDistrict, type District } from '../../content/world';
import { checkRoutes } from '../../content/walks';
import { parsePlotId, entityId } from '../../core/ids';
import { allocate } from '../../core/rng';
import type { GameState } from '../state';

export function accessible(map: District) {
  try {
    validateDistrict(map);
    checkRoutes(map);
  } catch {
    throw Error('PATH_BLOCKED');
  }
}

// Bed footprints, including empty and locked beds, are already solid in the
// authored grid. Only cache this private, fully occupied topology. Ownership,
// occupancy, affordability and the selected entity are rechecked on every call.
const layouts = new Map<string, District>();
function productionMap(s: GameState, mapId: 'farm_home' | 'ranch') {
  const area = s.world.maps[mapId];
  if (!area || area.layoutVersion !== 2 || (mapId === 'farm_home' && !area.variant))
    throw Error('INVALID_PLOT');
  const { businessStage } = s.world;
  const variant = area.variant ?? 'willow';
  const key = [businessStage, mapId, variant, s.store.tier].join(':');
  let map = layouts.get(key);
  if (!map) {
    map = district(businessStage, mapId, variant, s.store.tier);
    accessible(map);
    layouts.set(key, map);
  }
  if (map.kind !== area.kind || map.width !== area.bounds[0] || map.height !== area.bounds[1])
    throw Error('INVALID_PLOT');
  return { map, area };
}

export function validateHome(s: GameState): void {
  productionMap(s, 'farm_home');
}

export function quotePlot(s: GameState, target: string) {
  const { mapId, id } = parsePlotId(target);
  if (mapId === 'market') throw Error('INVALID_PLOT');
  const { map, area } = productionMap(s, mapId);
  const list = area.ownedPlotIds;
  const predecessor = frontier(map, list).get(id);
  const prices = mapId === 'ranch' ? balance.land.ranchPriceByOrdinal : balance.land.homePriceByOrdinal;
  const price = prices[list.length];
  if (!predecessor || !price || list.length >= map.sites.filter((t) => t.type === 'plot').length)
    throw Error('INVALID_PLOT');
  return { area, price, predecessor, ordinal: list.length + 1, after: s.wallet.coins - BigInt(price) };
}

export type BuildingIntent =
  | { type: 'PlaceBuilding'; payload: { building: 'field' | 'orchard'; plot: string } }
  | { type: 'MoveBuilding' | 'PlaceStoredBuilding'; payload: { plot: string } }
  | { type: 'PackBuilding'; payload: { plot: string } };

type Placement = BuildingIntent & { targetId: string };

export function quotePlacement(s: GameState, c: Placement) {
  const { area: home, map } = productionMap(s, 'farm_home');
  const table = home.placements;
  const to = c.payload.plot;
  if (
    !['family', 'mixed'].includes(map.kind) ||
    !home.ownedPlotIds.includes(to) ||
    !map.sites.some((site) => site.type === 'plot' && site.id === to)
  )
    throw Error('INVALID_PLOT');

  const field = s.fields.find((f) => f.id === c.targetId);
  const from = Object.keys(table).find((k) => table[k] === c.targetId);
  const building = c.type === 'PlaceBuilding' ? c.payload.building : (field?.building ?? 'field');
  if (c.type === 'PackBuilding') {
    if (!field || from !== to) throw Error('INVALID_TARGET');
    if (field.crop.kind !== 'empty') throw Error('BUSY_FIELD');
  } else {
    if (table[to]) throw Error('OCCUPIED');
    if (c.type === 'PlaceBuilding') {
      if (c.targetId !== to || (building !== 'field' && building !== 'orchard'))
        throw Error('INVALID_TARGET');
      // Rebuilding from the depot must preserve the original ID and stream.
      // Free construction cannot be used to keep rolling new field streams.
      const deployed = new Set(Object.values(table));
      if (s.fields.some((f) => (f.building ?? 'field') === building && !deployed.has(f.id)))
        throw Error('USE_STORED');
    } else if (!field || (c.type === 'MoveBuilding') !== !!from) throw Error('INVALID_TARGET');
  }

  return { from, to, building, price: 0n, after: s.wallet.coins, revision: String(s.header.revision) };
}

// Mutate only a validated command draft. A packed field remains in fields,
// with no placement. Fields are never discarded or reallocated on a move.
export function placement(s: GameState, c: Placement) {
  const { from, to, building } = quotePlacement(s, c);
  const home = s.world.maps.farm_home!;
  if (from) delete home.placements[from];
  if (s.operations && c.type === 'PackBuilding') delete s.operations.fields[c.targetId];
  if (c.type === 'PlaceBuilding') {
    const id = entityId(BigInt(s.fields.length + 3)); // IDs 2 and 3 are the store and Juicer.
    s.fields.push({ id, building, level: 1n, crop: { kind: 'empty' }, rng: allocate(s.rng.allocator) });
    home.placements[to] = id;
  } else if (c.type !== 'PackBuilding') {
    home.placements[to] = c.targetId;
  }
  home.layoutRevision = ++s.world.layoutRevision;
  return 1n;
}
