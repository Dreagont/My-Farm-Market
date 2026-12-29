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
  const camera = new CameraController(map.width * 16, map.height * 16);
  const grid = walkGrid(map),
    player = new Player(grid, map.spawn);
  const root = new Container(),
    materials = new Materials();
  const clip = root.addChild(new Graphics().rect(0, 0, map.width * 16, map.height * 16).fill(0xffffff));
  root.mask = clip;
  const ground = root.addChild(new Container());
  const water = map.river ? new WaterRenderer(texture, medium, sky === 'Rain', map.height) : null;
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
  const planted = new Map<string, Sprite[]>();
  const dirt = map.id === 'ranch' ? 'terrain.pasture_grass' : 'terrain.soil_dry';
  const store = map.sites.find((s) => s.id === 'store');
  // Native terrain is batched by 16×16 tile chunks. Paths never replace production beds.
  for (let top = 0; top < map.height; top += 16)
    for (let left = 0; left < map.width; left += 16) {
      const chunk = ground.addChild(new Container());
      for (let y = top; y < Math.min(top + 16, map.height); y++)
        for (let x = left; x < Math.min(left + 16, map.width); x++) {
          const p = { x, y };
          if (map.river && contains(map.river, p)) continue;
          const bed = beds.find((b) => contains(b.site.box, p));
          const walk =
            !map.glades.some((r) => contains(r, p)) &&
            ((map.id === 'farm_home' &&
              ((x >= 9 && x <= 10 && y >= 7 && y < 12 && map.kind === 'family') ||
                (((x >= 16 && x <= 17) || (x >= 42 && x <= 43)) && y >= 16 && y < 42) ||
                (map.kind !== 'family' && y > 43 && (x === 17 || x === 18)))) ||
              map.walks.some((r) => contains(r, p)) ||
              beds.some(
                (b) =>
                  y >= b.site.entry.y && y < b.site.entry.y + 2 && x >= b.site.box.x && x < b.site.box.x + 6,
              ));
          const shop = store && contains(store.box, p);
          const noise = ((x + 7) * 241 + y * 413 + x * y * 79) % 997;
          const base =
            bed?.status === 'owned'
              ? texture(dirt)
              : !bed && (walk || shop)
                ? texture(shop && map.id === 'market' ? 'terrain.retail_floor' : 'terrain.stone_path')
                : texture('terrain.grass_base', noise % 3);
          const grass = make(chunk, base, x * 16, y * 16);
          if (bed?.status === 'available') grass.tint = 0xffec99;
          if (bed?.status === 'locked') grass.tint = 0xbee5bb;
          if (!walk && !shop && !bed) {
            if (noise % 21 === 0) make(chunk, texture('environment.flowers_white'), x * 16, y * 16);
            if (map.id === 'farm_home' && ((x < 5 && y < 12) || (y > 4 && y < 11 && x >= 17 && x < 23)))
              make(chunk, materials.get('wheat'), x * 16, y * 16);
            if (
              map.id === 'farm_home' &&
              ((y === 11 && x >= 18 && x < 27) || (x === 57 && y % 10 < 5 && Math.abs(y - 27) > 3))
            )
              make(chunk, materials.get('hedge'), x * 16, y * 16);
          }
        }
      watch(chunk, { x: left * 16, y: top * 16, w: 256, h: 256 }, chunk.children.length);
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
        make(lot, materials.get('plank'), x + 16 * i, y - 4).height = 6;
        if (i !== 2 && i !== 3) make(lot, materials.get('plank'), x + 16 * i, y + 92).height = 6;
        for (const j of [0, 92]) make(lot, materials.get('plank'), x + j, y + 16 * i).width = 4;
      }
      if (map.id === 'farm_home') {
        const crops = [];
        for (let i = 0; i < (medium ? 16 : 9); i++)
          crops.push(actor(texture('crop.carrot.growth'), x, y, y + 96, site.id));
        planted.set(site.id, crops);
      }
    } else {
      for (const xx of [x, x + 80])
        for (const yy of [y, y + 80]) {
          const stake = make(lot, mark, xx, yy);
          if (!trail) stake.tint = 0x8cb797;
        }
      if (trail) {
        for (const p of trail) {
          const dot = make(ground, materials.get('dot'), p.x * 16, p.y * 16);
          watch(dot, { x: dot.x, y: dot.y, w: 16, h: 16 });
        }
        const outline = lot.addChild(new Graphics());
        outline.rect(x + 4, y + 5, 88, 86).stroke({ width: 2, color: 0xfff09a });
      }
      const icon = make(lot, texture(trail ? 'ui.coin' : 'ui.lock'), x + 36, y + 36);
      if (!trail) {
        icon.tint = 0xc5d7bf;
        icon.alpha = 0.8;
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
      const trunk = actor(texture('environment.tree_oak'), cx - 24, cy - 63, cy, id);
      const crown = make(crowns, texture('environment.tree_oak', 1), trunk.x, trunk.y);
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
  if (store && map.id === 'farm_home') lamp(15 * 16, 12 * 16);
  const stall =
    store && initial.retail
      ? stallView(bodies, bundle, materials, store.box.x * 16, store.box.y * 16, initial.retail)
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
    width: map.width * 4,
    height: map.height * 4,
    lamps,
  });
  const selection = root.addChild(new Graphics());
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
    selection.rect(x * 16, y * 16, w * 16, h * 16).stroke({ color: 0x14424d, width: 5 });
    selection.rect(x * 16, y * 16, w * 16, h * 16).stroke({ color: 0x77dfeb, width: 3 });
    selection.circle(site.entry.x * 16 + 8, site.entry.y * 16 + 8, 6).stroke({ color: 0x77dfeb, width: 3 });
  }
  const bounds = () => ({
    x: -camera.x / camera.scale - 64,
    y: -camera.y / camera.scale - 64,
    w: camera.width / camera.scale + 128,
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
    if (projection.retail) stall?.draw(projection.retail, t, motion);
    if (lastAction !== projection.action?.eventId) {
      lastAction = projection.action?.eventId;
      started = t;
    }
    const age = t - started;
    const fx = motion && projection.retail?.effects;
    const action = projection.action?.type;
    const harvest = fx && action === 'Harvest' && age < 0.3;
    const sow = fx && action === 'Plant' && age < 0.4;
    const origin = beds.find((b) => b.site.id in projection.crops);
    burst.forEach((s, i) => {
      s.visible = !!harvest && !!origin;
      if (!s.visible || !origin) return;
      const a = anchor(origin.site),
        u = age / 0.3;
      s.position.set(
        Math.round(a.x - 6 + (i - 2.5) * 11 * (1 + u)),
        Math.round(a.y - (i % 2) * 18 - 27 * 4 * u * (1 - u)),
      );
      s.zIndex = (a.y + 60) * 10000 + i;
      s.alpha = 1 - u * u;
    });
    const side = camera.scale < 1 ? (medium ? 2 : 1) : medium ? 4 : 3;
    for (const { site } of beds) {
      const crop = projection.crops[site.id];
      const list = planted.get(site.id);
      if (!list) continue;
      const a = anchor(site);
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
        s.position.set(
          a.x - 56 + (((k % side) + 0.5) * 96) / side,
          a.y - 63 + ((Math.floor(k / side) + 0.5) * 96) / side,
        );
        s.zIndex = (s.y + 23) * 10000 + order.indexOf(site.id);
        if (sow) s.y -= Math.round((1 - age / 0.4) * 9);
        s.texture = texture('crop.carrot.growth', crop === 'growing' ? (projection.stageIndex ?? 2) : 4);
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
      (player.walking ? 'walk_' : 'idle_') + player.facing,
      player.walking ? Math.floor(t / 0.12) : Number(t % 4 > 3.75),
    );
    if (!player.walking && (sow || (fx && action === 'Harvest' && age < 0.6)))
      avatar.texture = cast.texture = animation(
        'character.avatar',
        (sow ? 'plant_' : 'harvest_') + player.facing,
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
    const sx = app.screen.width / camera.width,
      sy = app.screen.height / camera.height;
    root.position.set(camera.x * sx, camera.y * sy);
    root.scale.set(camera.scale * sx, camera.scale * sy);
  }
  function dispose() {
    player.cancel();
    root.destroy({ children: true });
    clearLight();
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
      return t - started < 0.7 || !!stall?.stats.paid;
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
        materials: materials.bytes,
        lights: medium ? map.width * map.height * 64 * (1 + Number(sky === 'Day') + Number(post)) : 0,
        water: stream ? stream.width * stream.height * 4 : 0,
        opacity: masks.filter((m) => m.sprite.alpha < 1).length,
        foot: player.foot,
        order: avatar.zIndex,
        walking: player.walking,
        retail: stall?.stats,
        stageIndex: projection.stageIndex,
      };
    },
  };
}
export type WorldScene = ReturnType<typeof buildScene>;
