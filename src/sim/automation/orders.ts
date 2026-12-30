import { marketBays } from '../../content/stores';
import { services } from '../business/previewExpansion';
import { balance, getCrop } from '../../content/catalog';
import { familyBays } from '../../content/slices/familySlice';
import { recipeFor } from '../../content/recipes';
import { decodeInteger } from '../../core/numeric';
import { animal, buyFeed, feed, feedPrice } from '../animals';
import { discover, gate } from '../chests';
import { consume, ordinary, release, start } from '../factory/allocation';
import { harvest } from '../harvest';
import { receive, warehouseUsed } from '../inventory';
import { products } from '../market';
import {
  freshUnit,
  harvestCycles,
  levelStats,
  pay,
  price,
  tickHour,
  type Operations,
  type Producer,
} from '../production';
import type { GameState } from '../state';

const homeLimit = (s: GameState) => (s.store.market ? 36 : 12);
export const jobs = [
  'Restaurant',
  'BuyFeed',
  'BuildProducer',
  'MoveProducer',
  'ConfigureProducer',
  'StartBatch',
  'UpgradeProducer',
  'BuyTool',
  'FieldPolicy',
  'StockPolicy',
  'FeedBudget',
  'KeepStock',
  'BulkHarvest',
] as const;
export type Job =
  | { type: 'Restaurant'; payload: { action: 'give' | 'cancel' | 'save'; qty: string } }
  | { type: 'BuyFeed'; payload: { qty: string; price: string } }
  | { type: 'BuildProducer'; payload: { kind: string; price: string } }
  | { type: 'MoveProducer'; payload: { site: string } }
  | {
      type: 'ConfigureProducer';
      payload: {
        recipe: string;
        priority: number;
        partial: boolean;
        repeat: boolean;
        enabled: boolean;
        limit: string;
        reserve: number;
        premium: boolean;
      };
    }
  | { type: 'StartBatch'; payload: { recipe: string } }
  | { type: 'UpgradeProducer'; payload: { habitat: boolean; price: string } }
  | { type: 'BuyTool'; payload: { price: string } }
  | { type: 'FieldPolicy'; payload: { plant: string; water: boolean; harvest: boolean } }
  | { type: 'StockPolicy'; payload: { active: boolean; priority: string[] } }
  | { type: 'FeedBudget'; payload: { active: boolean; cap: string; hold: string } }
  | { type: 'KeepStock'; payload: { qty: string } }
  | { type: 'BulkHarvest'; payload: { rows: { id: string; cycle: string }[] } };
export const restaurant = 'tut.restaurant';
export function offered(s: GameState) {
  return !!(s.stats.sold && s.family?.appleGift) || s.rush?.phase === 'Summary' || s.rush?.phase === 'Idle';
}
export function initial(s: GameState): Operations {
  return {
    delivered: false,
    kit: false,
    saveCarrots: false,
    units: [],
    xp: {},
    tools: [],
    fields: {},
    stock: false,
    priority: [],
    minimum: {},
    budget: { hour: tickHour(s), spent: 0n, cap: 0n, hold: 0n },
    changes: 0n,
    investment: 0n,
    bulk: [],
    startMade: 0n,
    startInput: 0n,
    since: s.header.simulatedThroughUtc,
    startUsed: warehouseUsed(s.inventory),
    startSold: s.stats.sold,
    startHarvest: s.stats.harvested,
    startIncome: s.wallet.lifetimeRetailRevenue,
    startCost: s.wallet.lifetimeSpending,
    hint: '',
    hintAt: 0,
  };
}
export function paidTypes(s: GameState) {
  return Object.values(s.family?.sold ?? {}).filter((n) => n > 0n).length;
}
export function siteOf(s: GameState, u: Producer) {
  const home = s.world.maps.farm_home!,
    table = animal(u.kind) ? home.placements : services(s);
  return Object.keys(table).find((k) => table[k] === u.id) ?? '';
}
export function unlocked(s: GameState, kind: string) {
  const o = s.operations,
    tools = o?.tools ?? [],
    plots = s.world.maps.farm_home!.ownedPlotIds.length;
  const delivered = s.stats.exports ?? 0n;
  switch (kind) {
    case 'chicken':
      return !!o?.delivered;
    case 'cow':
      return s.store.tier >= 4 && delivered >= 1n;
    case 'bee':
      return s.store.tier >= 5 && delivered >= 3n;
    case 'juicer':
      return !!o?.delivered && !!s.family?.appleGift;
    case 'bakery':
      return s.store.tier >= 4 && !!s.family?.harvested.wheat;
    case 'cheese_maker':
      return s.store.tier >= 4 && !!o?.units.some((u) => u.kind === 'cow');
    case 'sprinkler':
      return plots >= 2;
    case 'auto_planter':
      return tools.includes('sprinkler') && harvestCycles(s) >= 12n;
    case 'harvester':
      return tools.includes('auto_planter') && harvestCycles(s) >= 30n;
    case 'auto_stocker':
      return tools.includes('harvester') && paidTypes(s) >= 3;
    case 'auto_feeder':
      return tools.includes('auto_stocker') && !!o?.units.some((u) => animal(u.kind) && siteOf(s, u));
    case 'tractor':
      return s.store.tier >= 3 && plots >= 4;
    default:
      return false;
  }
}
export function contribute(s: GameState, qty: bigint) {
  const o = s.operations!,
    l = s.inventory;
  const need = 8n - (cargo(s)?.qty ?? 0n);
  const i = ordinary(s, 'carrot');
  if (!i || qty <= 0n || qty > need || qty > i.qty) throw Error('NOT_ENOUGH_ITEMS');
  consume(s, i, qty);
  receive(l, { place: 'order.escrow', sku: 'carrot', owner: restaurant, qty, sample: null });
  if (qty === need) {
    l.stacks = l.stacks.filter((i) => i.place !== 'order.escrow' || i.owner !== restaurant);
    o.delivered = true;
    o.kit = true;
    o.saveCarrots = false;
    const bag = s.family!.supplies;
    bag.feed_basic = (bag.feed_basic ?? 0n) + 20n;
    discover(s);
  }
}
export const cargo = (s: GameState) =>
  s.inventory.stacks.find((i) => i.owner === restaurant && i.place === 'order.escrow');
function place(s: GameState, u: Producer, site: string) {
  const home = s.world.maps.farm_home!,
    pen = !!animal(u.kind);
  const table = pen ? home.placements : services(s),
    from = siteOf(s, u);
  if (!site) {
    if (!from || u.batch || u.pending) throw Error('BUSY');
    u.enabled = false;
    u.repeat = false;
    release(s, u);
  } else {
    if (!(pen ? home.ownedPlotIds : s.store.market ? marketBays : familyBays).includes(site) || table[site])
      throw Error('INVALID_TARGET');
    table[site] = u.id;
  }
  if (from) delete table[from];
  home.layoutRevision = ++s.world.layoutRevision;
}
export function runJob(s: GameState, c: Job & { targetId: string }) {
  discover(s);
  const id = c.targetId,
    o = (s.operations ??= initial(s));
  const invest = (cost: bigint, quote: string) => {
    if (String(cost) !== quote) throw Error('STALE_STATE');
    pay(s, cost);
    o.investment += cost;
  };
  const requireTool = (key: string) => {
    if (!o.tools.includes(key)) throw Error('LOCKED');
  };
  const fields = Object.values(s.world.maps.farm_home!.placements);
  const u = o.units.find((u) => u.id === id);
  switch (c.type) {
    case 'Restaurant': {
      if (id !== restaurant || !offered(s) || o.delivered) throw Error('LOCKED');
      const { action, qty } = c.payload;
      if (action === 'give') contribute(s, decodeInteger(qty));
      else if (action === 'save') o.saveCarrots = !o.saveCarrots;
      else if (action === 'cancel') {
        o.saveCarrots = false;
        const item = cargo(s);
        if (item) item.place = 'reclaim.pending';
      } else throw Error('INVALID_COMMAND');
      return action === 'give' ? BigInt(qty) : 1n;
    }
    case 'BuyFeed': {
      const n = decodeInteger(c.payload.qty);
      if (String(feedPrice(id) * n) !== c.payload.price) throw Error('STALE_STATE');
      buyFeed(s, id, n);
      return n;
    }
    case 'BuildProducer': {
      const { kind, price } = c.payload;
      const row = animal(kind) ?? recipeFor(kind);
      if (!row || !unlocked(s, kind)) throw Error('LOCKED');
      const kit = kind === 'chicken' && o.kit;
      if (o.units.some((u) => u.kind === kind && !siteOf(s, u))) throw Error('USE_STORED');
      const unit = freshUnit('producer:' + (o.units.length + 1), kind);
      place(s, unit, id);
      invest(kit ? 0n : BigInt(row.buildPrice), price);
      if (kit) o.kit = false;
      o.units.push(unit);
      break;
    }
    case 'MoveProducer':
      if (!u) throw Error('INVALID_TARGET');
      place(s, u, c.payload.site);
      break;
    case 'UpgradeProducer': {
      if (!u || typeof c.payload.habitat !== 'boolean') throw Error('INVALID_TARGET');
      const habitat = c.payload.habitat;
      if (habitat && (!animal(u.kind) || u.habitat >= balance.feed.habitatMaximumLevel))
        throw Error('LOCKED');
      invest(price(u, (animal(u.kind) ?? recipeFor(u.kind))!.buildPrice, habitat), c.payload.price);
      if (habitat) u.habitat++;
      else u.level++;
      break;
    }
    case 'StartBatch':
      if (!u || !siteOf(s, u) || (animal(u.kind)?.product ?? recipeFor(u.kind)?.id) !== c.payload.recipe)
        throw Error('INVALID_RECIPE');
      if (!(animal(u.kind) ? feed(s, u, false) : start(s, u))) throw Error('NOT_ENOUGH_ITEMS');
      break;
    case 'ConfigureProducer': {
      const p = c.payload;
      if (!u || !siteOf(s, u) || (animal(u.kind)?.product ?? recipeFor(u.kind)?.id) !== p.recipe)
        throw Error('INVALID_RECIPE');
      const limit = decodeInteger(p.limit);
      if (
        [p.partial, p.enabled, p.repeat, p.premium].some((x) => typeof x !== 'boolean') ||
        !Number.isSafeInteger(p.priority) ||
        p.priority < 1 ||
        p.priority > 999 ||
        ![0, 1, 2, 5].includes(p.reserve) ||
        limit > levelStats(u.level).capacity ||
        (!animal(u.kind) && p.premium)
      )
        throw Error('INVALID_POLICY');
      if (animal(u.kind) && p.repeat) requireTool('auto_feeder');
      release(s, u);
      Object.assign(u, {
        priority: p.priority,
        partial: p.partial,
        enabled: p.enabled,
        repeat: p.repeat,
        premium: p.premium,
        reserve: p.reserve,
        limit,
      });
      break;
    }
    case 'BuyTool': {
      const t = balance.automation.find((t) => t.id === id);
      if (!t || o.tools.includes(id) || !unlocked(s, id)) throw Error('LOCKED');
      invest(BigInt(t.price), c.payload.price);
      o.tools.push(id);
      break;
    }
    case 'FieldPolicy': {
      const field = s.fields.find((a) => a.id === id),
        { water, plant, harvest } = c.payload;
      if (
        !field ||
        !fields.includes(id) ||
        typeof plant !== 'string' ||
        typeof water !== 'boolean' ||
        typeof harvest !== 'boolean'
      )
        throw Error('INVALID_TARGET');
      if (water) requireTool('sprinkler');
      if (plant) {
        requireTool('auto_planter');
        if (!gate(s, plant) || getCrop(plant).perennial !== (field.building === 'orchard'))
          throw Error('INVALID_CROP');
      }
      if (harvest) requireTool('harvester');
      o.fields[id] = { water, plant, harvest };
      break;
    }
    case 'KeepStock':
      if (!products.includes(id) && !['feed_basic', 'feed_flower'].includes(id))
        throw Error('INVALID_TARGET');
      o.minimum[id] = decodeInteger(c.payload.qty);
      for (const unit of o.units) if (recipeFor(unit.kind)?.input === id) release(s, unit);
      break;
    case 'StockPolicy': {
      requireTool('auto_stocker');
      const { active, priority } = c.payload;
      if (
        id !== s.store.id ||
        typeof active !== 'boolean' ||
        !Array.isArray(priority) ||
        priority.some((x) => !products.includes(x)) ||
        new Set(priority).size !== priority.length
      )
        throw Error('INVALID_POLICY');
      o.stock = active;
      o.priority = [...priority];
      break;
    }
    case 'FeedBudget': {
      requireTool('auto_feeder');
      if (id !== s.store.id || typeof c.payload.active !== 'boolean') throw Error('INVALID_TARGET');
      o.budget.cap = decodeInteger(c.payload.cap);
      o.budget.hold = decodeInteger(c.payload.hold);
      s.automation.autoBuyFeed = c.payload.active;
      break;
    }
    case 'BulkHarvest': {
      requireTool('tractor');
      const { rows } = c.payload;
      if (
        id !== s.store.id ||
        !Array.isArray(rows) ||
        !rows.length ||
        rows.length > homeLimit(s) ||
        new Set(rows.map((i) => i.id)).size !== rows.length
      )
        throw Error('INVALID_COMMAND');
      o.bulk = rows.map((row) => {
        const field = s.fields.find((f) => f.id === row.id);
        if (!field || !fields.includes(row.id)) throw Error('INVALID_TARGET');
        if (field.crop.kind !== 'ripe' || field.crop.cycleId !== row.cycle)
          return { id: row.id, result: field.crop.kind === 'ripe' ? 'Changed' : 'Not ready', qty: 0n };
        return { id: row.id, result: 'Harvested', qty: harvest(s, field, row.cycle) };
      });
      break;
    }
  }
  return 1n;
}
