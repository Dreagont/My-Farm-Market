import { balance } from './catalog';
// Master §5.4, §5.10. Each displayed offer has one item in stock.
// Supply stacks do not use product capacity or confer planting rights.
export const supplies = [
  { id: 'feed_basic', name: 'Basic feed', price: balance.feed.feed_basic },
  { id: 'feed_flower', name: 'Flower feed', price: balance.feed.feed_flower },
  { id: 'fertilizer_basic', name: 'Basic fertilizer', price: 100 },
  { id: 'mega_seed', name: 'Mega input', price: 200 },
];
