import { drawBelow, periodStream } from '../../core/rng';
import { periodAt } from '../chests';
import { supplies } from '../../content/supplies';
import type { GameState } from '../state';

export const appleGrant = 'grant.tut.apple_gift';
export const juiceOwner = 'tut.juice_1';
export type TruckIntent =
  | { type: 'BuyTruckOffer'; payload: { visit: string; price: string } }
  | { type: 'TruckGift'; payload: { visit: string } }
  | { type: 'ReleaseApples'; payload: { confirmed: boolean } };
export interface Visit {
  id: string;
  offers: string[];
  bought: string[];
  totals: Record<string, bigint>;
}
export function manifest(seed: GameState['rng']['seed'], period: number) {
  const rng = periodStream(seed, BigInt(period), 2);
  const rest = supplies.filter((i) => i.id !== 'feed_basic' && i.id !== 'fertilizer_basic');
  const offers = ['feed_basic', 'fertilizer_basic'];
  if (rest.length) offers.push(rest[drawBelow(rng, rest.length)]!.id);
  return { id: 'truck:' + period, offers };
}

export function visit(s: GameState) {
  const now = s.header.simulatedThroughUtc;
  const period = periodAt(now);
  const saved = s.truck;
  if (saved?.id === 'truck:' + period) return saved;
  return { ...manifest(s.rng.seed, period), bought: [] as string[], totals: saved?.totals ?? {} };
}

// Smallest whole basic-feed pack with an exact ten percent discount.
export function truckPack(id: string) {
  const item = supplies.find((i) => i.id === id)!;
  const units = id === 'feed_basic' ? 2 : id === 'fertilizer_basic' ? 5 : 1;
  const price = (item.price * units * (units === 1 ? 10 : 9)) / 10;
  return { ...item, price, units };
}
export function truckView(s: GameState) {
  const v = visit(s);
  const elapsed = s.header.simulatedThroughUtc % 300000;
  const open = elapsed < 90000;
  return {
    id: v.id,
    open,
    seconds: Math.ceil(((open ? 90000 : 300000) - elapsed) / 1000),
    offers: v.offers.map((id) => ({
      ...truckPack(id),
      bought: Number(v.bought.includes(id)),
      held: s.family?.supplies[id] ?? 0n,
    })),
    reserved: s.inventory.stacks.some((i) => i.place === 'warehouse.reserved' && i.owner === juiceOwner),
  };
}
