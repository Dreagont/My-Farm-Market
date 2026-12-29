import type { Projection } from '../world/PlotLayer';
import { balance } from '../../content/catalog';
import type { Site } from '../../content/world';
import { Container, Sprite } from 'pixi.js';
import type { Bundle } from '../assets/BundleManager';
import type { Materials } from '../world/Materials';
import { CustomerQueue, type Demand } from './queue';

export function stallView(
  parent: Container,
  bundle: Bundle,
  materials: Materials,
  x: number,
  y: number,
  initial: Demand,
  tier = 1,
  sites: readonly Site[] = [],
) {
  const queue = new CustomerQueue(initial.sale);
  const { texture, animation } = bundle;
  const stand = balance.storeTiers[tier - 1]!;
  const racks = sites.filter((s) => s.id.startsWith('t' + tier + '.shelf.'));
  const lane = sites.find((s) => s.id.startsWith('t' + tier + '.lane.'))?.box;
  const tillX = lane ? lane.x * 16 + 8 : x + 40,
    tillY = lane ? (lane.y + lane.h) * 16 : y + 16;
  const furniture = (left: number, bottom: number) => {
    for (const dy of [0, 8]) {
      const shelf = parent.addChild(new Sprite(materials.get('plank', 32)));
      shelf.position.set(left, bottom - 24 + dy);
      shelf.zIndex = bottom * 10000 + dy + 100;
    }
  };
  if (tier > 1) {
    racks.forEach(({ box: b }) => furniture(b.x * 16, (b.y + b.h) * 16));
    furniture(tillX - 8, tillY);
  }
  // Up to ten sample icons per fixture, never one sprite per inventory unit.
  const goods = Array.from({ length: stand.shelfFixtures * 10 }, (_, i) => {
    const b = racks[Math.floor(i / 10)]?.box;
    const left = b ? b.x * 16 : x,
      bottom = b ? (b.y + b.h) * 16 : y + 16;
    const food = parent.addChild(new Sprite(texture('product.carrot.icon')));
    food.position.set(left + (i % 5) * 6 - 2, bottom - 23 + Math.floor((i % 10) / 5) * 7);
    food.scale.set(0.42);
    food.zIndex = bottom * 10000 + 3000 + i;
    return food;
  });
  const till = parent.addChild(new Sprite(materials.get('register')));
  till.position.set(tillX, tillY - 14);
  till.zIndex = tillY * 10000 + 200;
  const aisle = tillY + 18;
  const actor = () => {
    const body = parent.addChild(new Container());
    const shadow = body.addChild(new Sprite(texture('fx.contact_shadow')));
    shadow.position.set(-8, -3);
    const sprite = body.addChild(new Sprite(texture('character.avatar')));
    sprite.position.set(-8, -23);
    const bag = body.addChild(new Sprite(materials.get('carrot')));
    bag.position.set(1, -13);
    return { body, sprite, bag };
  };
  let lastService = initial.serviceMs,
    syncedAt = 0;
  const line: ReturnType<typeof actor>[] = [];
  function resize(limit: number) {
    while (line.length > limit) line.pop()!.body.destroy({ children: true });
    while (line.length < limit) line.push(actor());
  }
  const coin = parent.addChild(new Sprite(texture('ui.coin')));
  coin.scale.set(0.5);
  coin.zIndex = (aisle + 28) * 10000;
  const bus = parent.addChild(new Sprite(materials.event('coach')));
  bus.visible = false;
  const truck = parent.addChild(new Sprite(materials.event('truck')));
  truck.visible = false;
  truck.position.set(x + 144, y + 103);
  truck.zIndex = (truck.y + 38) * 10000;
  let stats = {
    group: 0,
    coin: false,
    phase: 'idle',
    basket: '',
    paid: '',
    visible: 0,
    limit: initial.limit,
  };
  function draw(d: Demand, t: number, motion: boolean, rush?: Projection['rush'], visiting = false) {
    truck.visible = visiting;
    const active = rush?.phase === 'Active';
    const arrival = active ? ((60000 - rush.remainingMs) % 4000) / 4000 : 0;
    bus.visible = active && !!d.limit;
    bus.position.set(
      x - 52 - Math.round(motion && active ? 48 * Math.max(0, 1 - (60000 - rush.remainingMs) / 700) : 0),
      aisle + 45,
    );
    bus.zIndex = (bus.y + 34) * 10000;
    if (lastService !== d.serviceMs || !syncedAt) {
      lastService = d.serviceMs;
      syncedAt = t;
    }
    const projected = {
      ...d,
      serviceDuration: (stand.rateDen * 1000) / stand.rateNum / (active ? 10 : 1),
      serviceMs: Math.max(0, d.serviceMs - Math.min(0.3, t - syncedAt) * 1000),
    };
    const { buyer, progress, demand, coin: pop, age } = queue.sample(projected, t, motion);
    goods.forEach((food, i) => {
      let slot = Math.floor((i * stand.shelfCapacity) / goods.length);
      food.visible = slot < d.shelf;
      if (!food.visible) return;
      const item = d.goods?.find((g) => (slot -= Number(g.shelf)) < 0);
      food.texture = texture('product.' + (item?.sku ?? 'carrot') + '.icon');
    });
    const phase = progress < 0.38 ? 'enter' : progress < 0.58 ? 'browse' : progress < 0.86 ? 'walk' : 'wait';
    const frame = motion ? Math.floor(t * 8) : 0;
    resize(d.limit);
    const leaving = line.at(-1);
    // Four places at the till, a bounded group walking from the coach
    // and one dedicated actor for the most recent paid receipt.
    const places = Math.min(demand, 4);
    const wave = active ? Math.min(5, Math.max(0, d.limit - places - 1)) : 0;
    const visible = places + wave;
    line.forEach(({ body, sprite, bag }, i) => {
      bag.visible = false;
      body.visible = i < visible;
      if (!body.visible) return;
      if (i >= places) {
        const index = i - places;
        const u = motion ? Math.max(0, Math.min(1, (arrival - index * 0.075) * 1.55)) : 1;
        body.position.set(
          x + Math.round(3 + u * (36 + (index % 2) * 15)),
          aisle + Math.round(66 - u * (60 - Math.floor(index / 2) * 18)),
        );
        body.zIndex = body.y * 10000 + 500 + i;
        sprite.y = -23;
        sprite.texture = animation(
          i % 2 ? 'character.customer_jacket' : 'character.customer_hat',
          motion && u < 1 ? 'walk_up' : 'idle_up',
          frame + index,
        );
        body.visible = !motion || (arrival >= index * 0.075 && arrival < 0.91 + index * 0.02);
        return;
      }
      const head = i === 0;
      const dx = Math.round((tillX - x - 8) * Math.min(1, Math.max(0, (progress - 0.58) / 0.28)));
      const dy = Math.round(62 * Math.max(0, 1 - progress / 0.38));
      body.position.set(x + 16 + (head ? dx : 0), aisle + (head ? dy : dy + i * 22));
      body.zIndex = body.y * 10000 + 500 + i;
      const pose =
        phase === 'enter'
          ? 'walk_up'
          : head && phase === 'walk'
            ? 'walk_right'
            : head && phase === 'browse'
              ? 'browse_up'
              : 'idle_up';
      sprite.texture = animation(i % 2 ? 'character.customer_jacket' : 'character.customer_hat', pose, frame);
      sprite.y = -23 + Number(motion && head && phase === 'browse' && frame % 2 === 0);
    });
    if (leaving) leaving.body.visible = !!buyer;
    coin.visible = pop;
    if (buyer && leaving) {
      const offset = motion ? Math.round((80 * Math.max(0, age - 0.55)) / 1.85) : 10;
      leaving.body.position.set(tillX + 8, aisle + offset);
      leaving.body.zIndex = leaving.body.y * 10000 + 600;
      leaving.sprite.texture = animation(
        'character.customer_hat',
        offset ? 'carry_down' : 'checkout_up',
        frame,
      );
      leaving.bag.visible = true;
      leaving.bag.texture = texture('product.' + buyer.sku + '.icon');
      leaving.bag.scale.set(0.5);
      if (pop) coin.position.set(tillX + 8, tillY - 22 - Math.round(13 * (1 - (1 - age * 2) ** 3)));
    }
    stats = {
      group: active ? rush.groups : 0,
      coin: coin.visible,
      phase: buyer ? (age < 0.55 ? 'checkout' : 'leave') : visible ? phase : 'idle',
      basket: buyer?.sku ?? '',
      paid: buyer?.eventId ?? '',
      visible: line.reduce((n, a) => n + Number(a.body.visible), 0),
      limit: line.length as Demand['limit'],
    };
    return stats;
  }
  return {
    draw,
    get stats() {
      return stats;
    },
  };
}
