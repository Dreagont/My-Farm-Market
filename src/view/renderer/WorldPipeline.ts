import { Container, Sprite, type Application } from 'pixi.js';
import type { Bundle } from '../assets/BundleManager';
import type { RenderTexturePool } from '../assets/RenderTexturePool';
import { light, illuminate, type Sky } from '../effects/LightingSystem';
import { ShadowSystem } from '../effects/ShadowSystem';
import { WaterRenderer } from '../effects/WaterRenderer';

export type Surface = 'map.home' | 'map.market' | 'map.ranch';
export interface Study {
  walk: boolean;
  sky: Sky;
  surface: Surface;
  medium: boolean;
  preset?: 'Low' | 'Medium' | 'High' | 'Ultra';
  post: boolean;
}
export type Crop = 'empty' | 'growing' | 'ripe' | 'output_blocked' | 'study';

export function buildWorld(app: Application, bundle: Bundle, pool: RenderTexturePool, settings: Study) {
  const { sky, surface, medium, post } = settings;
  const { texture, animation } = bundle;
  const world = new Container();
  const ground = world.addChild(new Container());
  const water = new WaterRenderer(texture, medium, sky === 'Rain');
  world.addChild(water.layer);
  const [ambient, bodyTint, direction] = light[sky];
  const shadows = new ShadowSystem(texture, direction);
  world.addChild(shadows.layer);
  const bridge = world.addChild(new Container());
  const actors = world.addChild(new Container());
  actors.sortableChildren = true;
  const canopy = world.addChild(new Container());
  const place = (layer: Container, id: string, x: number, y: number, index = 0) => {
    const sprite = layer.addChild(new Sprite(texture(id, index)));
    sprite.position.set(x, y);
    sprite.zIndex = y + sprite.texture.height - 1;
    return sprite;
  };
  // One authored 20×12 material study. Coordinates are local, never saved map IDs.
  const sample = { 'map.home': 'soil_dry', 'map.market': 'retail_floor', 'map.ranch': 'pasture_grass' }[
    surface
  ];
  for (let j = 0; j < 12; j++)
    for (let k = 0; k < 20; k++) {
      if (k >= 13 && k <= 16) continue;
      const bed = k >= 3 && k < 9 && j >= 1 && j < 7;
      const lane = j === 8 || j === 9 || k === 10 || k === 11;
      const id = bed ? sample : lane ? 'stone_path' : 'grass_base';
      place(ground, 'terrain.' + id, k * 16, j * 16, id === 'grass_base' ? (k * 7 + j * 13 + k * j) % 3 : 0);
    }
  for (let x = 192; x < 288; x += 16) {
    const s = place(shadows.layer, 'terrain.bridge_deck', x + direction * 4, 150);
    s.tint = 0x102d35;
    s.alpha = 0.6;
    place(bridge, 'terrain.bridge_deck', x, 128);
    place(bridge, 'terrain.bridge_deck', x, 144);
    place(bridge, 'terrain.bridge_rail', x, 116);
    place(actors, 'terrain.bridge_rail', x, 150);
  }
  const crowns: { s: Sprite; x: number; shadow: Sprite }[] = [];
  for (const [x, y] of [
    [12, 41],
    [29, 64],
    [4, 92],
    [313, 32],
    [305, 73],
    [328, 98],
    [153, 39],
    [193, 40],
    [8, 204],
    [48, 213],
    [87, 220],
    [150, 215],
    [307, 209],
    [280, 229],
  ] as const) {
    const trunk = place(actors, 'environment.tree_oak', x - 24, y - 63);
    const crown = place(canopy, 'environment.tree_oak', x - 24, y - 63, 1);

    shadows.contact(x, y, 26);
    shadows.cast(trunk.texture, x, y);
    crowns.push({ s: crown, x: crown.x, shadow: shadows.cast(crown.texture, x, y) });
  }
  for (const [x, y] of [
    [6, 99],
    [26, 109],
    [2, 165],
    [138, 114],
    [149, 91],
    [288, 101],
    [294, 161],
    [118, 169],
    [177, 169],
    [186, 41],
  ] as const)
    place(actors, 'environment.flowers_white', x, y);
  for (const x of [32, 180]) {
    const lamp = place(actors, 'environment.lantern', x, 111);
    shadows.cast(lamp.texture, x + 8, 142);
  }
  const crops: Sprite[] = [];
  const limit = medium ? 4 : 3;
  if (surface === 'map.home')
    for (let k = 0; k < limit * limit; k++) crops.push(place(actors, 'crop.carrot.growth', 0, 0, 4));
  const actor = place(actors, 'character.avatar', 159, 114);
  const feet = shadows.contact(167, 137),
    silhouette = shadows.cast(actor.texture, 167, 137);
  if (!medium) {
    ground.tint = ambient;
    water.layer.tint = ambient;
    actors.tint = bodyTint;
    bridge.tint = bodyTint;
    canopy.tint = bodyTint;
  }
  const clearLighting = illuminate(world, texture, sky, medium, post);
  const target = pool.take(320, 192);
  const output = new Sprite(target);
  let last: Crop | undefined;
  let lastSide = 0;
  function draw(t: number, crop: Crop) {
    const side = output.scale.x < 1 ? (medium ? 2 : 1) : limit;
    if (crop !== last || side !== lastSide) {
      crops.forEach((s, k) => {
        s.visible = crop !== 'empty' && k < side * side;
        if (!s.visible) return;
        const x = Math.round(48 + (((k % side) + 0.5) * 96) / side);
        const y = Math.round(16 + ((Math.floor(k / side) + 0.5) * 96) / side + 9);
        s.position.set(x - 8, y - 24);
        s.zIndex = y - 1;
        const frame =
          crop === 'study'
            ? Math.min(4, Math.floor(k / side) + (side < 4 ? 2 : 0) + (k % side > 1 ? 1 : 0))
            : crop === 'growing'
              ? 2
              : 4;
        s.texture = texture('crop.carrot.growth', frame);
      });
      last = crop;
      lastSide = side;
    }
    const walk = settings.walk && t > 0;
    const path = Math.round(t * 32) % 216;
    actor.y = walk ? 114 - Math.min(path, 216 - path) : 114;
    actor.zIndex = actor.y + 23;
    feet.y = silhouette.y = actor.zIndex;
    const pose = walk ? (path < 108 ? 'walk_up' : 'walk_down') : 'idle_down';
    silhouette.texture = actor.texture = animation(
      'character.avatar',
      pose,
      walk ? Math.floor(t / 0.12) : Number(t % 4 > 3.75),
    );
    crowns.forEach(({ s, x, shadow }, j) => {
      const sway = medium ? Math.round(Math.sin(Math.floor(t * 10) * 0.15 + j) * 0.65) : 0;
      s.x = x + sway;
      shadow.x = x + 24 + sway;
      s.alpha = Math.abs(s.x + 24 - 167) < 25 && actor.y < s.y + 48 && actor.zIndex > s.y ? 0.55 : 1;
    });
    water.tick(t);
    app.renderer.render({ container: world, target, clear: true });
  }
  function dispose() {
    output.destroy();
    world.destroy({ children: true });
    water.destroy();
    clearLighting();
    pool.release(target);
    bundle.release();
  }
  function sprites(node: Container): number {
    return node instanceof Sprite ? 1 : node.children.reduce((sum, child) => sum + sprites(child), 0);
  }
  return {
    output,
    draw,
    dispose,
    sprites: sprites(world),
    get visibleCrops() {
      return crops.filter((s) => s.visible).length;
    },
  };
}
