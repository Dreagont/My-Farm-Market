import { supermarket } from './Supermarket';
import { stallView } from '../customers/Stall';
import { Container, Sprite, Graphics, type Application, type Texture } from 'pixi.js';
import { contains, overlap, type District, type Site, type Rect } from '../../content/world';
import { walkGrid } from '../../content/walks';
import { CameraController } from '../CameraController';
import { Player } from '../player/Player';
import type { Bundle } from '../assets/BundleManager';
import type { RenderTexturePool } from '../assets/RenderTexturePool';
import { light, illuminate } from '../effects/LightingSystem';
import { ShadowSystem } from '../effects/ShadowSystem';
import { WaterRenderer } from '../effects/WaterRenderer';
import type { Study } from '../renderer/WorldPipeline';
import { Materials } from './Materials';
import { plots, anchor, type Projection } from './PlotLayer';
import { opacity } from './OcclusionSystem';

export function buildScene(
  app: Application,
  bundle: Bundle,
  pool: RenderTexturePool,
  settings: Study,
  map: District,
  initial: Projection,
) {
  const { texture, animation } = bundle,
    { sky, medium, post } = settings;
  const high = medium && (settings.preset === 'High' || settings.preset === 'Ultra');
  const ultra = high && settings.preset === 'Ultra';
  const nearby = ultra ? 6 : high ? 5 : medium ? 4 : 3;
  const camera = new CameraController(map.width * 16, map.height * 16);
  const grid = walkGrid(map),
    player = new Player(grid, map.spawn);
  const root = new Container(),
    materials = new Materials();
  const clip = root.addChild(new Graphics().rect(0, 0, map.width * 16, map.height * 16).fill(0xffffff));
  root.mask = clip;
  const ground = root.addChild(new Container());
  const water = map.river
    ? new WaterRenderer(texture, medium, sky === 'Rain', map.height, high ? 1 : 0)
    : null;
  const stream = water ? pool.take(64, map.height * 16) : null;
  const waterView = stream ? root.addChild(new Sprite(stream)) : null;
  if (water && map.river && waterView) {
    water.layer.x = 0;
    waterView.x = map.river.x * 16;
  }
  const [ambient, bodyTint, direction] = light[sky];
  const shadows = new ShadowSystem(texture, direction);
  root.addChild(shadows.layer);
  const deck = root.addChild(new Container()),
    selection = root.addChild(new Graphics()),
    bodies = root.addChild(new Container()),
    crowns = root.addChild(new Container());
  bodies.sortableChildren = true;
  const order = [...map.sites.map((s) => s.id), 'avatar'].sort();
  const groups: { node: Container; bounds: Rect; size: number }[] = [];
  const masks: { sprite: Sprite; bounds: Rect }[] = [];
  const lamps: [number, number][] = [];
  const make = (parent: Container, t: Texture, x: number, y: number) => {
    const s = parent.addChild(new Sprite(t));
    s.position.set(x, y);
    return s;
  };
  const watch = (node: Container, bounds: Rect, size = 1) => groups.push({ node, bounds, size });
  const actor = (t: Texture, x: number, y: number, foot: number, id: string, bias = 0) => {
    const s = make(bodies, t, x, y);
    s.zIndex = foot * 10000 + bias * 1000 + order.indexOf(id);
    return s;
  };
  const occluder = (s: Sprite) => {
    const bounds = { x: s.x, y: s.y, w: s.width, h: s.height };
    masks.push({ sprite: s, bounds });
    watch(s, bounds);
  };
  const lamp = (x: number, y: number) => {
    const s = actor(texture('environment.lantern'), x - 8, y - 31, y, 'lamp');
    shadows.cast(s.texture, x, y);
    lamps.push([x, y - 20]);
  };
  const beds = plots(map, grid, initial.owned);
  const soil: { sprite: Sprite; frame: number; plot: string }[] = [];
  const markers = new Map<string, Sprite>();
  const pending = new Map<string, Sprite>();
  const machines: { sprite: Sprite; bay: string; empty: Texture; fixed: boolean }[] = [];
  const coops = new Map<string, { house: Sprite; hens: Sprite[] }>();
  const planted = new Map<string, Sprite[]>();
  const dirt = map.id === 'ranch' ? 'terrain.pasture_grass' : 'terrain.soil_dry';
  const store = map.sites.find((s) => s.id === 'store');
  let giant: Sprite | undefined;
  const family = map.kind === 'family';
  // A mask for the continuous walk surface, independent of the collision grid.
  function paving(x: number, y: number) {
    const p = { x, y };
    if (map.glades.some((r) => contains(r, p)) || beds.some((b) => contains(b.site.box, p))) return false;
    if (store && contains(store.box, p)) return true;
    if (map.id === 'market' && store) {
      const b = store.box;
      if (x >= b.x - 1 && x <= b.x + b.w && y >= b.y - 1 && y <= b.y + b.h + 3) return true;
      if (Math.abs(x - b.x - Math.floor(b.w / 2)) <= 1 && y >= b.y + b.h && y < 71) return true;
      if (y >= b.y + b.h + 3 && y < b.y + b.h + 6 && x >= b.x && x < 94) return true;
      if (x >= 8 && x < 80 && y >= 76 && y < 100) return true;
    }
    if (map.kind === 'mixed' && y > 5 && y < 13 && x >= 8 && x < 22) return true;
    return (
      (map.id === 'farm_home' &&
        ((family && x >= 9 && x <= 10 && y >= 7 && y < 13) ||
          (((x >= 16 && x <= 17) || (x >= 42 && x <= 43)) && y >= 15 && y < 42) ||
          (family && x >= 28 && x <= 29 && y >= 7 && y < 13) ||
          (!family && y > 43 && (x === 17 || x === 18)))) ||
      map.walks.some(
        (r) => contains(r, p) && !(family && r.y === 12 && r.h === 4 && (y === 12 || y === 15)),
      ) ||
      beds.some(
        (b) =>
          b.status !== 'locked' &&
          y >= b.site.entry.y &&
          y < b.site.entry.y + 2 &&
          x >= b.site.box.x &&
          x < b.site.box.x + 6,
      )
    );
  }
  // Extend each approach to the nearest spine. Leave the central glade as open grass.
  const approaches = beds
    .filter((b) => b.status !== 'locked')
    .map(({ site }) => {
      const { x, y } = site.box;
      const spine = x < 18 ? 16 : x < 27 ? 18 : x < 44 ? 42 : 44;
      return { x: Math.min(x, spine), y: y + 6, w: Math.max(x + 6, spine) - Math.min(x, spine), h: 2 };
    });
  const roads = Array.from({ length: map.height }, (_, y) =>
    Array.from(
      { length: map.width },
      (_, x) =>
        paving(x, y) ||
        (family &&
          !map.glades.some((r) => contains(r, { x, y })) &&
          !beds.some((b) => contains(b.site.box, { x, y })) &&
          approaches.some((r) => contains(r, { x, y }))),
    ),
  );
  const noiseAt = (x: number, y: number) => {
    const k = Math.imul(x * 7169 + y * 337, 0x5bd1e995);
    return ((k ^ (k >>> 13)) >>> 0) % 997;
  };
  for (let top = 0; top < map.height; top += 16)
    for (let left = 0; left < map.width; left += 16) {
      const chunk = ground.addChild(new Container());
      const lawn = map.kind === 'mixed' || map.id === 'market';
      if (lawn)
        make(
          chunk,
          materials.lawn((i) => texture('terrain.grass_base', i)),
          left * 16,
          top * 16,
        );
      for (let y = top; y < Math.min(top + 16, map.height); y++)
        for (let x = left; x < Math.min(left + 16, map.width); x++) {
          const p = { x, y },
            X = x * 16,
            Y = y * 16;
          if (map.river && contains(map.river, p)) continue;
          const bed = beds.find((b) => contains(b.site.box, p));
          const noise = noiseAt(x, y);
          const road = roads[y]![x];
          const shop = store && contains(store.box, p);
          const verge = !!(roads[y - 1]?.[x] || roads[y + 1]?.[x] || roads[y]?.[x - 1] || roads[y]?.[x + 1]);
          const edge = x < 5 || x > map.width - 9 || y < 5 || y > map.height - 4;
          const grove = family && (edge || (y < 12 && (x < 7 || (x >= 17 && x < 29))) || (y > 44 && x > 42));
          const glade = map.glades.some((r) => contains(r, p));
          if (bed?.status === 'owned') {
            const tile = make(chunk, texture(dirt, map.id === 'farm_home' ? noise % 5 : 0), X, Y);
            if (map.id === 'farm_home') soil.push({ sprite: tile, frame: noise % 5, plot: bed.site.id });
          } else if (road) {
            if (shop || !family)
              make(
                chunk,
                texture(shop && map.id === 'market' ? 'terrain.retail_floor' : 'terrain.stone_path'),
                X,
                Y,
              );
            else {
              make(chunk, texture('terrain.dirt_path', noise % 6), X, Y);
              const mask =
                Number(!roads[y - 1]?.[x]) +
                2 * Number(!roads[y]?.[x + 1]) +
                4 * Number(!roads[y + 1]?.[x]) +
                8 * Number(!roads[y]?.[x - 1]);
              if (mask) make(chunk, texture('terrain.dirt_edge', mask), X, Y);
            }
          } else {
            if (!lawn) make(chunk, texture('terrain.grass_base', noise % 4), X, Y);
            if (family) {
              make(chunk, materials.meadow(x, y), X, Y);
              // An apron of low flowers guides the eye from the crossroads to the shop.
              const market = (x === 8 || x === 11) && y >= 7 && y <= 11;
              const knoll = x >= 16 && x <= 23 && y >= 8 && y <= 11;
              if (market || knoll) {
                if (
                  (market && (y !== 9 || x !== 11) && (y !== 8 || x !== 8)) ||
                  (noise % 5 === 0 && y < 11 && x > 21)
                ) {
                  make(chunk, texture('environment.bush', noise % 4), X - 4, Y - 3);
                  if (y % 2 || !market)
                    make(
                      chunk,
                      texture(
                        noise % 2 ? 'environment.flowers_pink' : 'environment.flowers_white',
                        (noise >> 3) % 4,
                      ),
                      X - 1,
                      Y,
                    );
                } else if ((y === 9 && x >= 18 && x <= 21) || (y === 10 && x >= 17 && x <= 20)) {
                  make(chunk, materials.get('wheat'), X + (noise % 6) - 2, Y + (noise % 8) - 4);
                }
                continue;
              }
            }
            if (glade || bed?.status === 'available') continue;
            if (bed) {
              const dx = x - bed.site.box.x,
                dy = y - bed.site.box.y;
              if ((dx === 2 || dx === 3) && (dy === 2 || dy === 3)) continue;
              if ((dx === 0 || dx === 5) && (dy === 0 || dy === 5)) continue;
            }
            if (
              bed &&
              (x === bed.site.box.x ||
                y === bed.site.box.y ||
                x === bed.site.box.x + 5 ||
                y === bed.site.box.y + 5)
            ) {
              if (noise % 11 === 0)
                make(
                  chunk,
                  texture(
                    noise % 2 ? 'environment.flowers_white' : 'environment.flowers_pink',
                    (noise >> 3) % 4,
                  ),
                  X,
                  Y,
                );
              continue;
            }
            const cluster = noiseAt(Math.floor(x / 3), Math.floor(y / 3)) % 5 < 2;
            if ((grove || (bed && cluster)) && (noise >> 3) % 4 === 0)
              make(chunk, texture('environment.bush', noise % 4), X - 4, Y);
            else if (noise % (grove ? 4 : cluster ? (verge ? 3 : 5) : 29) === 0)
              make(
                chunk,
                texture(noise % 5 < 2 ? 'environment.flowers_pink' : 'environment.flowers_white', noise % 4),
                X,
                Y,
              );
          }
        }
      watch(chunk, { x: left * 16, y: top * 16, w: 256, h: 256 }, chunk.children.length);
    }
  if (map.river && map.id === 'farm_home') {
    for (let y = 1; y < map.height - 1; y++) {
      if (map.bridge && y >= map.bridge.y - 1 && y <= map.bridge.y + map.bridge.h) continue;
      for (const west of [false, true]) {
        const n = noiseAt(west ? 57 : 62, y);
        if (n % 5 > 1) continue;
        const bank = (map.river.x + (west ? 0 : map.river.w)) * 16;
        const dx = west ? 1 : -1;
        make(
          deck,
          materials.get(n % 5 === 0 ? 'pebbles' : 'reeds'),
          bank - 8 + dx * (4 + (n % 6)),
          y * 16 - 6,
        );
        if (n % 3 === 0) make(deck, materials.get('reeds'), bank - 8 + dx * 2, y * 16 + 4);
      }
    }
  }
  if (map.bridge) {
    const b = map.bridge;
    for (let x = b.x * 16; x < (b.x + b.w) * 16; x += 16) {
      const bottom = (b.y + b.h) * 16;
      const shade = make(shadows.layer, texture('terrain.bridge_deck'), x + direction * 3, bottom - 9);
      shade.tint = 0x102d35;
      shade.alpha = 0.6;
      for (let y = b.y; y < b.y + b.h; y++) make(deck, texture('terrain.bridge_deck'), x, y * 16);
      make(deck, texture('terrain.bridge_rail'), x, b.y * 16 - 12);
      actor(texture('terrain.bridge_rail'), x, bottom - 10, bottom, 'bridge');
    }
    lamp(b.x * 16 - 8, b.y * 16);
    lamp((b.x + b.w) * 16 - 8, b.y * 16);
  }
  for (const { site, trail, status } of beds) {
    const b = site.box,
      x = b.x * 16,
      y = b.y * 16;
    const lot = ground.addChild(new Container());
    const mark = materials.get('stake');
    if (status === 'owned') {
      for (let i = 0; i < 6; i++) {
        const rail = texture('environment.fence_straight', i % 2);
        make(lot, rail, x + 16 * i, y - 18);
        if (i !== 2 && i !== 3) make(lot, rail, x + 16 * i, y + 75);
        for (const j of [0, 92]) {
          const edge = make(lot, texture('terrain.bridge_deck'), x + j, y + 16 * i);
          edge.width = 4;
        }
      }
      if (map.id === 'farm_home') {
        const house = actor(texture('pen.chicken.building'), x, y, y + 49, site.id);
        const hens = Array.from({ length: high ? 3 : medium ? 2 : 1 }, (_, i) =>
          actor(texture('animal.chicken.body'), x + 6 + i * 26, y + 52, y + 80, site.id),
        );
        coops.set(site.id, { house, hens });
        const crops = [];
        for (let i = 0; i < nearby * nearby; i++)
          crops.push(actor(texture('crop.carrot.growth'), x, y, y + 96, site.id));
        planted.set(site.id, crops);
        const flag = actor(mark, x + 40, y + 33, y + 92, site.id);
        markers.set(site.id, flag);
        pending.set(site.id, actor(texture('ui.lock'), x + 36, y + 36, y + 96, site.id, 1));
      }
    } else {
      for (const xx of [x, x + 80])
        for (const yy of [y + 2, y + 78]) {
          const stake = make(lot, mark, xx, yy);
          if (!trail) {
            stake.tint = 0x94be70;
            stake.alpha = 0.65;
          }
        }
      if (trail) {
        for (const p of trail) {
          const dot = make(ground, materials.get('dot'), p.x * 16, p.y * 16);
          const n = noiseAt(p.x, p.y);
          dot.position.set(dot.x + (n % 5) - 2, dot.y + ((n >> 4) % 5) - 2);
          dot.alpha = 0.78;
          watch(dot, { x: dot.x, y: dot.y, w: 16, h: 16 });
        }
      }
      const icon = make(lot, texture(trail ? 'ui.coin' : 'ui.lock'), x + 42, y + 42);
      icon.scale.set(0.5);
      if (!trail) {
        icon.alpha = 0.68;
        icon.tint = 0xb6dbac;
      }
    }
    watch(lot, { x, y, w: 96, h: 96 }, lot.children.length);
  }
  for (const s of map.sites) {
    const { box: b, id } = s;
    const x = b.x * 16,
      y = b.y * 16,
      w = b.w * 16,
      h = b.h * 16;
    if (s.type === 'tree') {
      const cx = x + 8,
        cy = y + 12;
      const variant = 2 * ((b.x + b.y * 7) % 3);
      const trunk = actor(texture('environment.tree_oak', variant), cx - 24, cy - 63, cy, id);
      // The north treeline sits behind the expanding service lot and its roof.
      const behindShop =
        family && store && b.y < store.box.y && b.x >= store.box.x - 1 && b.x <= store.box.x + store.box.w;
      const crown = make(
        behindShop ? bodies : crowns,
        texture('environment.tree_oak', variant + 1),
        trunk.x,
        trunk.y,
      );
      crown.zIndex = behindShop ? trunk.zIndex + 1 : cy;
      crowns.sortableChildren = true;
      shadows.contact(cx, cy, 26);
      shadows.cast(trunk.texture, cx, cy);
      shadows.cast(crown.texture, cx, cy);
      occluder(crown);
      continue;
    }
    if (s.type === 'plot') continue;
    if (id === 'gate') {
      lamp(x, y + 16);
      lamp(x + w, y + 16);
      continue;
    }
    if (id === 'pond') {
      for (let j = 0; j < h; j += 16)
        for (let i = 0; i < w; i += 16) make(ground, materials.get('water'), x + i, y + j);
      continue;
    }
    if (map.id === 'market' && id === 'store') {
      for (const xx of [x + 9, x + w - 10]) {
        lamp(xx, y + h + 6);
        lamp(xx, y + 12);
      }
      continue;
    }
    if ((family || map.id === 'market') && s.type === 'fixture') {
      if (id.includes('.proc.')) {
        const active = initial.press?.bay === id || initial.occupiedBays?.includes(id);
        const module = actor(
          active
            ? texture('machine.juicer.body')
            : texture(
                'fixture.warehouse_module',
                (Math.floor(b.x / 4) + (b.y === 4 ? 0 : 2) + Math.floor(b.x / 20)) % 3,
              ),
          x - 8,
          y - 32,
          y + 32,
          id,
        );
        shadows.contact(x + 24, y + 32, 52);
        shadows.cast(module.texture, x + 24, y + 32);
        machines.push({ sprite: module, bay: id, empty: module.texture, fixed: !!active });
      }
      continue;
    }
    if (family || (map.kind === 'mixed' && id !== 'agriculturalResearch')) {
      if (id === 'store') {
        const tile = texture('building.store_t' + (initial.tier ?? 1) + '.front');
        const edge = y + (initial.tier === 3 ? 16 : initial.tier === 2 ? 0 : 16);
        const front = actor(tile, x, edge - tile.height, edge, id);
        occluder(front);
        shadows.contact(x + w / 2, edge, w);
        shadows.cast(front.texture, x + w / 2, edge);
        lamps.push([x + 8, edge - 18], [x + w - 9, edge - 18]);
      } else {
        const key = 'building.family_' + id;
        const body = actor(texture(key), x, y, y + h, id);
        const roof = make(crowns, texture(key, 1), x, y);
        roof.zIndex = y + h;
        occluder(roof);
        shadows.contact(x + w / 2, y + h, w);
        // Cover the decorative pumpkin painted on the service building.
        // This separate layer follows the real crop and never covers the path.
        if (id === 'mega' && initial.mega) {
          const base = make(crowns, materials.event('pedestal'), x + 8, y + 82);
          base.zIndex = y + h + 1;
          giant = make(crowns, materials.event('giant'), x + w / 2, y + 94);
          giant.anchor.set(0.5, 1);
          giant.zIndex = map.height * 16 + 1;
        }
        shadows.cast(body.texture, x + w / 2, y + h);
        shadows.cast(roof.texture, x + w / 2, y + h);
        lamps.push([x + w / 2 - 22, y + h - 36], [x + w / 2 + 21, y + h - 36]);
        for (let k = 0; k < w; k += 16) {
          make(ground, texture('environment.bush', (k / 16) % 4), x + k - 3, y + 12);
          make(ground, texture('environment.fence_straight', (k / 16) % 2), x + k, y - 4);
        }
      }
      continue;
    }
    if (s.type === 'fixture') {
      if (id.includes('.proc.')) {
        for (let i = 0; i < 3; i++) make(ground, texture('terrain.stone_path'), x + i * 16, y + 32);
        actor(materials.get('plank', 48), x, y + 12, y + 27, id);
        actor(texture('ui.lock'), x + 12, y - 4, y + 28, id);
      } else actor(materials.get(initial.retail ? 'plank' : 'counter', w), x, y + h - 16, y + h, id);
      continue;
    }
    const stall = id === 'store';
    const awning = stall || ['seed', 'equipment', 'animal'].includes(id);
    const span = w;
    const left = x;
    const bottom = stall ? y + 16 : y + h - 4;
    if (!stall) {
      for (let j = y; j < y + h - 16; j += 16) actor(materials.get('plank', w), x, j, bottom, id);
      for (let xx = 12; xx < w - 18; xx += 32) {
        if (Math.abs(xx + 8 - w / 2) > 21) actor(materials.get('window'), x + xx, bottom - 34, bottom, id, 1);
      }
      actor(materials.get('door', 32), x + w / 2 - 16, bottom - 28, bottom, id, 1).height = 28;
      for (let xx = 0; xx < w; xx += 16)
        if (Math.abs(xx + 8 - w / 2) > 20) actor(materials.get('hedge'), x + xx, bottom - 14, bottom, id, 1);
      if (id !== 'warehouse') actor(texture('ui.lock'), x + w / 2 - 12, bottom - 40, bottom, id, 1);
    }
    const roof = make(crowns, materials.get(awning ? 'awning' : 'roof', span), left, y - 22);
    if (!stall) roof.height = Math.max(40, h - 22);
    if (id === 'equipment') roof.tint = 0xffcb85;
    if (id === 'animal') roof.tint = 0x92c8ff;
    occluder(roof);
    shadows.contact(x + w / 2, bottom + 2, w);
    lamp(stall ? x - 6 : x + 8, y + h);
  }
  if (store && map.id === 'farm_home') {
    lamp(15 * 16, 12 * 16);
    if (family) {
      actor(materials.get('arrow', 24), 15 * 16 - 18, 12 * 16 - 18, 12 * 16, 'sign', 1);
      make(ground, texture('environment.bush', 3), 15 * 16 - 17, 12 * 16 - 10);
      make(ground, texture('environment.flowers_pink', 2), 15 * 16 - 10, 12 * 16 - 7);
    }
  }
  if (map.kind === 'mixed') {
    // The old grocery footprint stays walkable. Border the new paved plaza.
    for (const col of [8, 21]) {
      for (const row of [6, 11]) lamp(col * 16 + 6, row * 16 + 10);
      for (let j = 0; j < 5; j++) {
        make(ground, texture('environment.bush', j % 4), col * 16, (j + 6) * 16);
        make(
          ground,
          texture(j % 2 ? 'environment.flowers_white' : 'environment.flowers_pink', j % 4),
          col * 16,
          (j + 6) * 16 + 6,
        );
      }
    }
    for (let col = 9; col < 21; col++) {
      make(ground, texture('environment.fence_straight', col % 2), col * 16, 5 * 16 + 2);
      make(ground, texture('environment.flowers_pink', col % 4), col * 16, 5 * 16 + 10);
    }
  }
  const commerce =
    map.id === 'market' && store && initial.commerce
      ? supermarket(map, ground, bodies, bundle, materials, initial)
      : undefined;
  const stall =
    family && store && initial.retail
      ? stallView(
          bodies,
          bundle,
          materials,
          store.box.x * 16,
          store.box.y * 16,
          initial.retail,
          initial.tier,
          map.sites,
        )
      : null;
  let lastAction = initial.action?.eventId,
    started = -Infinity;
  const burst = Array.from({ length: 6 }, () => make(bodies, materials.get('carrot'), 0, 0));
  const avatar = actor(texture('character.avatar'), 0, 0, 0, 'avatar', 1);
  const feet = shadows.contact(0, 0),
    cast = shadows.cast(avatar.texture, 0, 0);
  if (!medium) {
    ground.tint = ambient;
    deck.tint = ambient;
    bodies.tint = bodyTint;
    crowns.tint = bodyTint;
    if (waterView) waterView.tint = ambient;
  }
  const clearLight = illuminate(root, texture, sky, medium, post, {
    width: map.width * (high ? 8 : 4),
    height: map.height * (high ? 8 : 4),
    high,
    ultra,
    lamps,
  });
  ground.label = 'terrain';
  shadows.layer.label = 'shadow';
  if (waterView) waterView.label = 'river';
  const glows = root.children.filter((child) => child.label === 'glow');
  let selected: Site | undefined,
    lastSelection = '',
    lastWater = -1;
  let projection = initial;
  let culled = 0,
    live = 0;
  function select(site?: Site) {
    selected = site;
    if (lastSelection === (site?.id ?? '')) return;
    lastSelection = site?.id ?? '';
    selection.clear();
    if (!site) return;
    const { x, y, w, h } = site.box;
    // The entry ring sits below actors. Corner brackets keep the harvest pose clear.
    const l = x * 16,
      r = l + w * 16,
      top = y * 16,
      bottom = top + h * 16;
    for (const [color, width] of [
      [0x14424d, 4],
      [0x77dfeb, 2],
    ] as const) {
      for (const xx of [l, r])
        for (const yy of [top, bottom]) {
          selection
            .moveTo(xx + (xx === l ? 9 : -9), yy)
            .lineTo(xx, yy)
            .lineTo(xx, yy + (yy === top ? 9 : -9));
        }
      selection.stroke({ color, width });
    }
    selection
      .ellipse(site.entry.x * 16 + 8, site.entry.y * 16 + 8, 7, 3)
      .stroke({ color: 0x77dfeb, width: 2 });
  }
  const bounds = () => ({
    x: -camera.x / camera.scale - 64,
    y: -camera.y / camera.scale - 64,
    w: (camera.width + camera.overscan) / camera.scale + 128,
    h: camera.height / camera.scale + 128,
  });
  function draw(t: number, cull = true) {
    const visible = bounds();
    live = culled = 0;
    for (const g of groups) {
      g.node.visible = !cull || overlap(visible, g.bounds);
      if (g.node.visible) live += g.size;
      else culled += g.size;
    }
    const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const radius = sky === 'Night' ? 64 : 40;
    for (const glow of glows)
      glow.visible =
        !cull || overlap(visible, { x: glow.x - radius, y: glow.y - radius, w: radius * 2, h: radius * 2 });
    const fields = new Map(projection.fields?.map((f) => [f.plot, f]));
    for (const tile of soil) {
      const field = fields.get(tile.plot);
      tile.sprite.texture =
        projection.fields && !field
          ? texture('terrain.grass_base', tile.frame % 4)
          : texture(
              (field?.watered ?? projection.watered) ? 'terrain.soil_wet' : 'terrain.soil_dry',
              tile.frame,
            );
    }
    const producers = new Map(projection.producers?.filter((u) => u.site).map((u) => [u.site, u]));
    const animate = motion && projection.retail?.effects !== false;
    for (const { sprite, bay, empty, fixed } of machines) {
      const u = producers.get(bay);
      const state =
        projection.press?.bay === bay
          ? projection.press.state
          : u && u.state !== 'Off'
            ? u.state.toLowerCase()
            : 'idle';
      sprite.texture =
        fixed || u ? animation('machine.juicer.body', state, animate ? Math.floor(t * 8) : 0) : empty;
    }
    for (const [plot, { house, hens }] of coops) {
      const u = producers.get(plot);
      house.visible = !!u;
      if (u)
        house.texture = animation(
          'pen.chicken.building',
          u.state === 'Off' ? 'idle' : u.state.toLowerCase(),
          0,
        );
      hens.forEach((hen, i) => {
        hen.visible = !!u && (camera.scale >= 1 || !i);
        if (!hen.visible || !u) return;
        const phase = animate ? t + i * 1.3 : 0;
        const pose =
          u.state === 'Off'
            ? 'rest'
            : u.state === 'Blocked'
              ? 'output_ready'
              : u.state !== 'Running'
                ? 'idle'
                : phase % 6 < 2
                  ? 'feed'
                  : 'walk';
        hen.texture = animation('animal.chicken.body', pose, Math.floor(phase * (pose === 'idle' ? 2 : 8)));
        hen.x = house.x + 8 + i * 26 + Math.round(5 * Math.sin(phase));
        hen.y = house.y + 51 + (i % 2) * 9 + Math.round(4 * Math.cos(phase));
      });
    }
    if (giant && projection.mega) {
      const { phase, scale } = projection.mega;
      giant.visible = phase === 'Growing' || phase === 'Liftable';
      const width = 16 + Math.round(32 * scale) * 2;
      giant.width = width;
      giant.height = Math.round((width * 56) / 48);
    }
    commerce?.draw(projection, t, motion);
    if (projection.retail) stall?.draw(projection.retail, t, motion, projection.rush, projection.truck);
    if (lastAction !== projection.action?.eventId) {
      lastAction = projection.action?.eventId;
      started = t;
    }
    const age = t - started;
    const fx = motion && projection.retail?.effects;
    const action = projection.action?.type;
    const harvest = fx && action === 'Harvest' && age < 0.3;
    const sow = fx && action === 'Plant' && age < 0.4;
    const target = projection.fields?.find((f) => f.id === projection.action?.targetId);
    const origin = beds.find((b) => (target ? b.site.id === target.plot : b.site.id in projection.crops));
    burst.forEach((s, i) => {
      s.visible = !!harvest && !!origin;
      if (!s.visible || !origin) return;
      const sku = projection.action?.sku;
      if (sku) {
        s.texture = texture('product.' + sku + '.icon');
        s.scale.set(0.5);
      }
      const a = anchor(origin.site),
        u = age / 0.3;
      s.position.set(
        Math.round(a.x - 6 + (i - 2.5) * 11 * (1 + u)),
        Math.round(a.y - (i % 2) * 18 - 27 * 4 * u * (1 - u)),
      );
      s.zIndex = (a.y + 60) * 10000 + i;
      s.alpha = 1 - u * u;
    });
    const density = camera.scale < 1 ? (high ? 3 : medium ? 2 : 1) : nearby;
    for (const { site } of beds) {
      const crop = projection.crops[site.id];
      const list = planted.get(site.id);
      if (!list) continue;
      const field = fields.get(site.id);
      const orchard = field?.building === 'orchard';
      const side = orchard ? Math.min(3, density) : density;
      const a = anchor(site);
      const flag = markers.get(site.id)!;
      flag.visible =
        !producers.has(site.id) && !!projection.fields && (!field || (!!orchard && crop === 'empty'));
      if (flag.visible) flag.texture = orchard ? texture('product.apple.icon') : materials.get('stake');
      pending.get(site.id)!.visible = crop === 'output_blocked';
      const show =
        crop &&
        crop !== 'empty' &&
        crop !== 'output_blocked' &&
        (!cull || overlap(visible, { x: a.x - 48, y: a.y - 48, w: 96, h: 96 }));
      list.forEach((s, k) => {
        s.visible = !!show && k < side * side;
        if (!s.visible) {
          culled++;
          return;
        }
        live++;
        const stage = crop === 'growing' ? (field?.stageIndex ?? projection.stageIndex ?? 2) : 4;
        s.texture = texture('crop.' + (field?.cropId || 'carrot') + '.growth', stage);
        const foot = Math.round(a.y - 45 + ((Math.floor(k / side) + 0.88) * 90) / side);
        s.position.set(
          Math.round(a.x - 44 + (((k % side) + 0.5) * 88) / side) - s.texture.width / 2,
          foot - s.texture.height,
        );
        s.zIndex = foot * 10000 + order.indexOf(site.id);
        if (sow && site === origin?.site) s.y -= Math.round((1 - age / 0.4) * 9);
      });
    }
    const foot = player.foot,
      x = Math.round(foot.x),
      y = Math.round(foot.y);
    avatar.position.set(x - 8, y - 23);
    avatar.zIndex = y * 10000 + 1000 + order.indexOf('avatar');
    feet.position.set(x, y);
    cast.position.set(x, y);
    avatar.texture = cast.texture = animation(
      'character.avatar',
      (projection.carrying ? 'carry_' : player.walking ? 'walk_' : 'idle_') + player.facing,
      player.walking ? Math.floor(t / 0.12) : Number(t % 4 > 3.75),
    );
    const work =
      action === 'Harvest'
        ? 'harvest'
        : action === 'WaterField'
          ? 'water'
          : action === 'Plant'
            ? 'plant'
            : '';
    if (!player.walking && fx && work && age < (work === 'plant' ? 0.4 : 0.6))
      avatar.texture = cast.texture = animation(
        'character.avatar',
        work + '_' + player.facing,
        Math.floor(age * 10),
      );
    for (const mask of masks)
      mask.sprite.alpha = opacity(mask.bounds, foot, selected ? anchor(selected) : undefined);
    if (water && stream && waterView) {
      waterView.visible = !cull || overlap(visible, { x: waterView.x, y: 0, w: 64, h: map.height * 16 });
      const frame = Math.floor(t * (medium ? 30 : 8));
      if (waterView.visible && frame !== lastWater) {
        water.tick(t);
        app.renderer.render({ container: water.layer, target: stream, clear: true });
        lastWater = frame;
      }
    }
    // Pixi rounds backing dimensions to device pixels. Compensate for a
    // fractional last pixel so the CSS transform in the input bridge is exact.
    const sx = app.screen.width / (camera.width + camera.overscan),
      sy = app.screen.height / camera.height;
    root.position.set(camera.x * sx, camera.y * sy);
    root.scale.set(camera.scale * sx, camera.scale * sy);
  }
  function dispose() {
    player.cancel();
    root.destroy({ children: true });
    clearLight();
    commerce?.destroy();
    materials.destroy();
    water?.layer.destroy({ children: true });
    water?.destroy();
    if (stream) pool.release(stream);
    bundle.release();
  }
  return {
    root,
    map,
    camera,
    player,
    draw,
    dispose,
    select,
    update(value: Projection) {
      projection = value;
    },
    animating(t: number) {
      return !!commerce || t - started < 0.7 || !!stall?.stats.paid;
    },
    get selection() {
      return selected;
    },
    get stats() {
      return {
        culled,
        live,
        bounds: bounds(),
        atlasBytes: bundle.bytes,
        materials: materials.bytes + (commerce?.bytes ?? 0),
        lights: medium
          ? map.width *
            map.height *
            64 *
            ((high ? 4 : 1) * (1 + Number(sky === 'Day')) + Number(post) * (ultra ? 4 : 1))
          : 0,
        water: stream ? stream.width * stream.height * 4 : 0,
        opacity: masks.filter((m) => m.sprite.alpha < 1).length,
        foot: player.foot,
        order: avatar.zIndex,
        walking: player.walking,
        retail: commerce?.stats ?? stall?.stats,
        megaWidth: giant?.visible ? giant.width : 0,
        stageIndex: projection.stageIndex,
        machine: projection.press?.state,
        facing: player.facing,
        carrying: projection.carrying,
      };
    },
  };
}
export type WorldScene = ReturnType<typeof buildScene>;
