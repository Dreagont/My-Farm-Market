import { stand } from '../../content/stores';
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
) {
  const queue = new CustomerQueue(initial.sale);
  const { texture, animation } = bundle;
  const goods = Array.from({ length: stand.shelfCapacity }, (_, i) => {
    const food = parent.addChild(new Sprite(materials.get('carrot')));
    food.position.set(x + 2 + (i % 5) * 7, y - 5 + Math.floor(i / 5) * 6);
    food.zIndex = (y + 16) * 10000 + 3000 + i;
    return food;
  });
  const till = parent.addChild(new Sprite(materials.get('register')));
  till.position.set(x + 40, y + 2);
  till.zIndex = (y + 16) * 10000 + 200;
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
  coin.zIndex = (y + 62) * 10000;
  let stats = { phase: 'idle', basket: '', paid: '', visible: 0, limit: initial.limit };
  function draw(d: Demand, t: number, motion: boolean) {
    if (lastService !== d.serviceMs || !syncedAt) {
      lastService = d.serviceMs;
      syncedAt = t;
    }
    const projected = { ...d, serviceMs: Math.max(0, d.serviceMs - Math.min(0.3, t - syncedAt) * 1000) };
    const { buyer, progress, demand, coin: pop, age } = queue.sample(projected, t, motion);
    goods.forEach((food, i) => (food.visible = i < d.shelf));
    const phase = progress < 0.38 ? 'enter' : progress < 0.58 ? 'browse' : progress < 0.86 ? 'walk' : 'wait';
    const frame = motion ? Math.floor(t * 8) : 0;
    resize(d.limit);
    const leaving = line.at(-1);
    const visible = Math.min(demand, 4);
    line.forEach(({ body, sprite, bag }, i) => {
      bag.visible = false;
      body.visible = i < visible;
      if (!body.visible) return;
      const head = i === 0;
      const dx = Math.round(32 * Math.min(1, Math.max(0, (progress - 0.58) / 0.28)));
      const dy = Math.round(62 * Math.max(0, 1 - progress / 0.38));
      body.position.set(x + 16 + (head ? dx : 0), y + 34 + (head ? dy : dy + i * 22));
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
      leaving.body.position.set(x + 48, y + 34 + offset);
      leaving.body.zIndex = leaving.body.y * 10000 + 600;
      leaving.sprite.texture = animation(
        'character.customer_hat',
        offset ? 'carry_down' : 'checkout_up',
        frame,
      );
      leaving.bag.visible = true;
      if (pop) coin.position.set(x + 48, y - 6 - Math.round(13 * (1 - (1 - age * 2) ** 3)));
    }
    stats = {
      phase: buyer ? (age < 0.55 ? 'checkout' : 'leave') : visible ? phase : 'idle',
      basket: buyer?.sku ?? '',
      paid: buyer?.eventId ?? '',
      visible: visible + Number(!!buyer),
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
