import layout from '../../docs/design/world-layout.v3.json';
import { BUSINESS_STAGES, type BusinessStage, type MapId } from '../core/identity';
import { parsePlotId } from '../core/ids';

export const tile = layout.tileSize;
const { parcels, farmHome: home, ranch, market } = layout;
export type Variant = keyof typeof parcels.variants;
export const variantFor = (word: number): Variant => (word % 2 ? 'orchard' : 'willow');
export type Point = { x: number; y: number };
export type Rect = Point & { w: number; h: number };
const point = (a: number[]): Point => ({ x: a[0]!, y: a[1]! });
const rect = (a: number[]): Rect => ({ ...point(a), w: a[2]!, h: a[3]! });
export const contains = (r: Rect, p: Point) => p.x >= r.x && p.y >= r.y && p.x < r.x + r.w && p.y < r.y + r.h;
export const overlap = (a: Rect, b: Rect) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
export type Site = {
  id: string;
  name: string;
  box: Rect;
  entry: Point;
  type: 'plot' | 'service' | 'fixture' | 'tree';
};
export interface District {
  id: MapId;
  name: string;
  kind: string;
  width: number;
  height: number;
  spawn: Point;
  river: Rect | null;
  bridge: Rect | null;
  glades: Rect[];
  lots: Rect[];
  sites: Site[];
  blocks: Rect[];
  links: [string, string][];
  walks: Rect[];
}
export const mapsAt = (stage: BusinessStage) => layout.stages[BUSINESS_STAGES.indexOf(stage)]!.maps;
export function frontier(map: District, owned: readonly string[]) {
  const from = new Map<string, string>();
  for (const [a, b] of map.links) {
    if (owned.includes(a) && !owned.includes(b)) from.set(b, a);
    if (owned.includes(b) && !owned.includes(a)) from.set(a, b);
  }
  return from;
}
export function district(
  stage: BusinessStage,
  id: MapId,
  variant: Variant,
  tier = stage === 'family' ? 1 : stage === 'growing' ? 4 : 6,
): District {
  const source = mapsAt(stage).find((m) => m.id === id);
  if (!source) throw Error('MAP_NOT_UNLOCKED');
  const family = stage === 'family',
    animal = id === 'ranch',
    retail = id === 'market';
  const area = animal ? ranch : home;
  const height = source.size[1]!,
    width = source.size[0]!;
  const d: District = {
    id,
    kind: source.kind,
    name: retail
      ? 'Market'
      : animal
        ? 'Animal Farm'
        : family
          ? 'Family Farm'
          : stage === 'growing'
            ? 'Mixed Farm'
            : 'Crop Farm',
    width,
    height,
    spawn: point(retail ? market.spawn : area.spawn),
    river: retail ? null : { ...rect(area.river), h: height },
    bridge: retail ? null : rect(area.bridge),
    glades: [],
    lots: [],
    sites: [],
    blocks: [],
    links: [],
    walks: [],
  };
  function site(
    key: string,
    name: string,
    box: Rect,
    entry: Point,
    type: Site['type'] = 'service',
    solid = true,
  ) {
    d.sites.push({ id: key, name, box, entry, type });
    if (solid) d.blocks.push(box);
  }
  function service(key: string, name: string, a: number[], entry?: number[]) {
    const b = rect(a);
    site(key, name, b, entry ? point(entry) : { x: b.x + Math.floor(b.w / 2), y: b.y + b.h });
  }
  if (!retail) {
    const v = parcels.variants[variant];
    if (!v) throw Error('UNKNOWN_LAYOUT');
    const origins = animal ? parcels.ranch.origins : { ...parcels.home.origins, ...v.replace };
    const edges = animal
      ? parcels.ranch.links
      : family
        ? parcels.familyLinks
        : [...parcels.familyLinks, ...parcels.home.links, v.extraLink];
    const keys = new Set(parcels.familyLinks.flat());
    const address = (key: string) => parsePlotId('plot:' + id + ':' + key).id;
    d.links = edges.map((e) => [address(e[0]!), address(e[1]!)]);
    d.glades = (animal ? parcels.ranchGlades : parcels.homeGlades).map(rect).filter((r) => r.y < height);
    for (const [key, pos] of Object.entries(origins)) {
      if (family && !keys.has(key)) continue;
      const b = rect([...pos, ...parcels.footprint]);
      const name = animal ? 'Paddock' : b.x > home.river[0]! ? 'River bed' : b.y >= 44 ? 'Terrace' : 'Garden';
      site(
        address(key),
        name + ' ' + (1 + d.sites.filter((s) => s.name.startsWith(name + ' ')).length),
        b,
        { x: b.x + 2, y: b.y + b.h },
        'plot',
        false,
      );
      d.blocks.push({ x: b.x + 0.5, y: b.y + 0.5, w: b.w - 1, h: b.h - 1 });
    }
  }
  if (id === 'farm_home') {
    d.walks = [
      [6, 12, 2, height - 12],
      [6, 12, 50, 4],
      [6, 42, 50, 2],
      // The expanded terraces reach x=55. Bend the towpath at the
      // crosswalk so that both public tiles continue beside the river.
      [54, 12, 2, family ? height - 12 : 32],
      ...(!family ? [[54, 42, 4, 2], [56, 42, 2, height - 42]] : []),
      [54, 26, family ? width - 54 : 12, 3],
      ...(family
        ? [
            [6, 50, 36, 2],
            [14, 50, 2, 6],
          ]
        : [
            [64, 14, 2, 55],
            [66, 15, 28, 2],
            [66, 28, 28, 2],
          ]),
    ].map(rect);
    d.lots = [rect(home.storeServiceLot), rect(home.processingArea)];
    service('warehouse', family ? 'Warehouse' : 'Farm depot', home.warehouse, [6, 45]);
    service('mega', 'Mega lot', home.mega, [6, 24]);
    service('crane', 'Crane lot', home.crane, [6, 32]);
    for (const [key, a] of Object.entries(family ? home.shops : home.expandedShops)) {
      service(
        key,
        (
          {
            seed: 'Seed kiosk',
            equipment: 'Equipment kiosk',
            animal: 'Animal kiosk',
            agriculturalResearch: 'Research',
          } as Record<string, string>
        )[key]!,
        a,
      );
    }
    if (family)
      site('gate', 'South gate', { ...point(home.gate), w: 2, h: 1 }, point(home.gate), 'service', false);
  } else if (animal) {
    d.walks = [
      [6, 64, 64, 4],
      [66, 6, 4, 66],
      [6, 4, 2, 74],
    ].map(rect);
    service('ranch.shop', 'Animal shop', ranch.animalShop, [69, 12]);
    service('silo', 'Feed silo', ranch.feedSilo, [69, 26]);
    service('depot', 'Ranch depot', ranch.remoteDepot, [69, 66]);
    service('lab', 'Research', ranch.research, [69, 45]);
    service('pond', 'Pond', ranch.pond, [69, 55]);
  } else {
    d.walks = [[0, 70, 118, 4], [92, 12, 2, 89], market.road].map(rect);
    d.blocks.push(
      ...[
        [0, 102, 18, 8],
        [22, 102, 64, 8],
        [90, 102, 38, 8],
      ].map(rect),
    );
    service('warehouse', 'Warehouse', market.warehouse, [93, 28]);
    service('export', 'Export center', market.export, [92, 86]);
    service('truck', 'Mystery truck', [82, 76, 10, 8], [84, 85]);
    service('bus', 'Tourist bus', [8, 92, 12, 6], [20, 94]);
  }
  if (family || retail) {
    const store = layout.tiers[tier - 1];
    if (!store || family !== tier <= 3) throw Error('INVALID_TIER');
    const b = rect([...(store.homeOrigin ?? market.storeOrigin), ...store.outerSize]);
    site(
      'store',
      store.displayName ?? 'Farm stall',
      b,
      { x: b.x + Math.floor(b.w / 2), y: b.y + b.h },
      'service',
      false,
    );
    for (const fixture of [...store.shelfFixtures, ...store.checkoutFixtures]) {
      const r = rect(fixture.localRect);
      r.x += b.x;
      r.y += b.y;
      site(fixture.id, 'Retail fixture', r, { x: r.x, y: r.y + r.h }, 'fixture');
    }
    for (const bay of (family ? home : market).processorBays) {
      const r = rect(bay.rect);
      site(bay.id, 'Processing bay', r, { x: r.x + 1, y: r.y + 3 }, 'fixture', false);
      d.blocks.push({ ...r, w: 3, h: 2 });
    }
  }
  // Reserve the outside belts for tree roots. Crowns have independent bounds.
  for (const x of [2, 6, 12, 17, 24, 33, 42, 47, 51, 55, ...(width > 64 ? [73, 80, 88, 92] : [])]) {
    const y = 1 + (x % 2);
    const root = { x, y, w: 1, h: 1 };
    if (!d.glades.some((r) => overlap(root, r))) site('oak:' + x, 'Oak', root, { x, y: y + 1 }, 'tree');
  }
  if (id === 'farm_home') {
    for (const [x, y] of [
      [3, 10],
      [24, 8],
      [26, 6],
      [56, 9],
      [56, 19],
      [56, 34],
      [56, 40],
      [56, 51],
      [43, 48],
      [47, 50],
      [52, 47],
      [3, 15],
      [3, 38],
      [17, 52],
      [29, 53],
      [41, 53],
    ] as const) {
      if (!family && y > 41) continue;
      site('oak:' + x + ':' + y, 'Oak', { x, y, w: 1, h: 1 }, { x: x + 1, y }, 'tree');
    }
  }
  if (family && id === 'farm_home') {
    // Copse boundaries leave the north court, glade, west walk and towpath open.
    const groves: [number, number][] = [];
    for (let x = 0; x < 58; x += 2)
      if (x !== 48 && x !== 52 && (x < 8 || x > 12))
        groves.push([x, 3 + (x % 4 === 0 && (x < 7 || (x > 12 && x < 28)) ? 1 : 0)]);
    for (let y = 6; y < 55; y += 2) {
      if (y < 17 || y >= 54) groves.push([1, y]);
      if (![8, 18, 50].includes(y) && Math.abs(y - 27) > 4) groves.push([57, y]);
      if (Math.abs(y - 27) > 3) groves.push([63, y]);
    }
    for (let x = 2; x <= 54; x += 2) if (x < 13 || x > 16) groves.push([x, 55 - (x % 3 === 0 ? 1 : 0)]);
    for (const [x, y] of [
      ...groves,
      [4, 6],
      [5, 8],
      [1, 9],
      [18, 6],
      [20, 5],
      [22, 6],
      [26, 9],
      [19, 9],
      [21, 9],
      [16, 8],
      [14, 6],
      [28, 5],
      [28, 9],
      [52, 51],
      [49, 52],
      [44, 52],
      [45, 46],
      [50, 45],
      [48, 47],
      [0, 17],
      [3, 17],
      [4, 16],
      [0, 39],
      [3, 39],
    ] as [number, number][]) {
      const box = { x, y, w: 1, h: 1 };
      if (
        [...d.blocks, ...d.glades, ...d.walks, ...d.lots].some((r) => overlap(r, box)) ||
        d.sites.some((s) => contains(box, s.entry))
      )
        continue;
      const entry = [
        { x, y: y + 1 },
        { x: x - 1, y },
        { x: x + 1, y },
        { x, y: y - 1 },
      ].find(
        (p) =>
          p.x >= 0 &&
          p.x < width &&
          p.y >= 0 &&
          p.y < height &&
          !d.blocks.some((r) => contains(r, p)) &&
          !contains(d.river!, p),
      );
      if (entry) site('grove:' + x + ':' + y, 'Oak', box, entry, 'tree');
    }
  }
  return d;
}
export const familyMap = district('family', 'farm_home', 'willow');
export function validateDistrict(map: District) {
  const plots = map.sites.filter((s) => s.type === 'plot');
  const reserves = [...map.lots, ...map.glades, ...map.walks];
  if (map.river) reserves.push(map.river);
  if (map.bridge) reserves.push(map.bridge);
  if (map.id !== 'market' && map.walks.some((walk) => map.blocks.some((block) => overlap(walk, block))))
    throw Error('Public walkway obstructed');
  for (const { box: b, entry, id, type } of map.sites) {
    if (
      b.x < 0 ||
      b.y < 0 ||
      b.x + b.w > map.width ||
      b.y + b.h > map.height ||
      entry.x < 0 ||
      entry.y < 0 ||
      entry.x >= map.width ||
      entry.y >= map.height
    )
      throw Error('Bounds ' + id);
    if (
      type === 'plot' &&
      (reserves.some((r) => overlap(r, b)) ||
        map.sites.some((s) => s.id !== id && overlap(s.box, b)))
    )
      throw Error('Overlap ' + id);
    if (
      type === 'plot' &&
      (b.w !== parcels.footprint[0] ||
        b.h !== parcels.footprint[1] ||
        entry.x !== b.x + 2 ||
        entry.y !== b.y + b.h ||
        parsePlotId(id).mapId !== map.id)
    )
      throw Error('Invalid plot ' + id);
  }
  const capacity = map.id === 'market' ? 0 : map.kind === 'family' ? 12 : 36;
  const neighbors = new Map(plots.map((p) => [p.id, new Set<string>()]));
  if (plots.length !== capacity || neighbors.size !== capacity) throw Error('Capacity');
  for (const [a, b] of map.links) {
    const left = neighbors.get(a), right = neighbors.get(b);
    if (!left || !right || a === b || left.has(b)) throw Error('Link');
    left.add(b);
    right.add(a);
  }
  if (capacity) {
    const visited = new Set(['plot:' + map.id + ':0:0']);
    for (const current of visited) for (const next of neighbors.get(current) ?? []) visited.add(next);
    if (visited.size !== capacity) throw Error('Disconnected');
  }
}
