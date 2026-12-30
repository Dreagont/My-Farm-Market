import { overview } from './queries/businessOverview';
import { checkout } from './retail/customers';
import { animalValue } from './animals';
import { production } from './queries/production';
import { collectionView } from './specimens/collection';
import { truckView } from './shops/truck';
import { eventPriority } from './events/coordinator';
import { rushFactor, rushView } from './events/rush';
import { megaView } from './mega';
import { pressView } from './factory';
import { tutorial } from './tutorial';
import { serviceRate } from './retail';
import { cropName } from '../content/crops';
import { poolFor, quoteChest, fragments } from './chests';
import { products, nextTier, offers, retailPrice, warehouseCost } from './market';
import { validateHome } from './building/land';
import { growthStage } from './farming';
import { count, warehouseUsed } from './inventory';
import { seedLevel } from './seeds';
import { balance } from '../content/catalog';
import { ceilDiv } from '../core/numeric';
import type { GameState } from './state';

function rank(revenue: bigint) {
  const digits = revenue.toString().length;
  return digits < 5 ? 1 : digits < 10 ? digits - 3 : 7 + Math.floor((digits - 10) / 3);
}
export function summary(s: GameState) {
  const { header: h, wallet: w } = s;
  return Object.freeze({
    name: h.farmName,
    revision: String(h.revision),
    utc: h.simulatedThroughUtc,
    coins: w.coins.toLocaleString('en-US'),
    rank: rank(w.lifetimeRetailRevenue + w.lifetimeExportRevenue),
  });
}
const gateMessage: Record<string, string> = {
  potato: 'Own two plots',
  tomato: 'Upgrade to Tier 2',
  apple: 'Upgrade to Tier 2',
  corn: 'Upgrade to Tier 3',
  strawberry: 'Sell five apples',
  wheat: 'Complete the Restaurant tutorial',
  watermelon: 'Reach Tier 4 and complete an export',
  pumpkin: 'Reach Tier 4 and Carrot mastery 10',
  pineapple: 'Reach Tier 5 and Route 2',
  grape: 'Reach Tier 5 and Yield research 3',
  mango: 'Reach Tier 6 and Route 3',
  dragon_fruit: 'Reach Tier 6 and Rank 5',
  star_fruit: 'Reach Tier 6 and deliver five Route 3 orders',
  moon_melon: 'Reach Tier 6, mastery 50 and Route 3',
  sunflower_king: 'Reach Tier 7 and Route 4',
  galaxy_fruit: 'Reach Tier 9 and Route 8',
};
function fieldViews(s: GameState) {
  const positions = new Map(
    Object.entries(s.world.maps.farm_home!.placements).map(([plot, id]) => [id, plot]),
  );
  return s.fields.map((f) => {
    const crop = f.crop;
    return {
      id: f.id,
      plot: positions.get(f.id) ?? '',
      building: f.building ?? 'field',
      level: f.level,
      cropId: crop.kind === 'empty' ? '' : (crop.cropId ?? 'carrot'),
      kind: crop.kind,
      cycleId: crop.kind === 'empty' ? '' : crop.cycleId,
      watered: 'watered' in crop && !!crop.watered,
      stageIndex: growthStage(crop),
      cycleLevel: 'snapshot' in crop ? crop.snapshot?.seedLevel : undefined,
      seconds: crop.kind === 'growing' ? ceilDiv(crop.requiredQ - crop.progressQ, 10000000n) : 0n,
    };
  });
}
export function farm(s: GameState, epoch = '0') {
  const f = s.fields[0]!,
    crop = f.crop,
    l = s.inventory;
  const available = count(l, 'warehouse.free', s.seedBook.starter),
    shelf = count(l, 'store.shelf');
  const fit = l.shelfCapacity - shelf;
  const price = BigInt(balance.seedChests.productionCost);
  const plots = s.world.maps.farm_home!.ownedPlotIds.length;
  const home = s.world.maps.farm_home!;
  const land = plots >= (s.store.market ? 36 : 12) ? 0n : BigInt(balance.land.homePriceByOrdinal[plots] ?? 0);
  const family = s.family,
    fields = fieldViews(s),
    pool = poolFor(s);
  const service = s.store.market ? checkout(s, 10000) : serviceRate(s.store.tier, 10000);
  service.speed *= rushFactor(s);
  const priority = eventPriority(s);
  const rush = { ...rushView(s) };
  if (priority === 'mega' && rush.canCall) {
    rush.canCall = false;
    rush.reason = 'Choose what to do with your Mega crop first.';
  }
  const level = family?.warehouse ?? 0;
  let placementError = '';
  try {
    validateHome(s);
  } catch {
    placementError = 'A path or entrance is blocked. Choose another plot.';
  }
  return Object.freeze({
    ...summary(s),
    business: overview(s),
    chestSpent: s.family?.chest.spent ?? 0n,
    production: production(s),
    collection: collectionView(s),
    truck: truckView(s),
    appleGrant: family?.appleGrant ? { ...family.appleGrant } : undefined,
    priority,
    rush,
    mega: megaView(s),
    fields,
    placementError,
    cash: s.wallet.coins,
    seeds: balance.crops.map(({ id, rarity }) => {
      const copies = fragments(s, id),
        entry = pool.find((p) => p.id === id);
      const start = family?.eligible[id] ?? s.stats.sold;
      return {
        id,
        name: cropName(id),
        rarity,
        reason: entry
          ? ''
          : gateMessage[id] +
            (['potato', 'corn', 'apple', 'tomato', 'wheat', 'strawberry'].includes(id)
              ? '.'
              : '. Available in a later update.'),
        owned: copies !== undefined,
        eligible: !!entry,
        fragments: copies ?? 0n,
        level: copies === undefined ? 0 : seedLevel(copies),
        weight: entry?.weight ?? 0,
        progress: copies === undefined ? s.stats.sold - start : 0n,
        mastery: family?.mastery[id] ?? (id === 'carrot' ? s.stats.masteryXp : 0n),
      };
    }),
    single: quoteChest(s, 1, epoch),
    ten: quoteChest(s, 10, epoch),
    unread: family?.chest.unread ? structuredClone(family.chest.archive.at(-1)) : undefined,
    history: structuredClone(family?.chest.archive.slice(-5) ?? []),
    appleGift: !!family?.appleGift || !!s.press?.supplied,
    appleReady:
      plots >= 2 &&
      s.store.tier >= 2 &&
      !family?.appleGift &&
      !s.press?.supplied &&
      warehouseUsed(l) + 3n <= l.capacity,
    offers: offers(s),
    policy: family?.policy ?? 'rotation',
    pins: [...(family?.pins ?? [])],
    goods: products.map((sku) => {
      const demand = family?.demand[sku] ?? 10000;
      return {
        sku,
        name: cropName(sku),
        available: count(l, 'warehouse.free', sku),
        shelf: count(l, 'store.shelf', sku),
        demand,
        price: retailPrice(sku, 1, demand, animalValue(s, sku)),
      };
    }),
    storeUpgrade: nextTier(s),
    warehouseLevel: level,
    warehousePrice: warehouseCost(level),
    tutorial: tutorial(s),
    sale: s.store.sales?.length ? Object.freeze({ ...s.store.sales.at(-1)! }) : undefined,
    revenue: s.wallet.lifetimeRetailRevenue,
    serviceMs: service.speed ? Number(ceilDiv(service.unit - s.store.serviceQ, service.speed)) : 0,
    lastAction: s.receipts.length ? Object.freeze({ ...s.receipts.at(-1)!.events[0]! }) : undefined,
    saveId: s.header.saveId,
    stage: s.world.businessStage,
    variant: home.variant!,
    tier: s.store.tier,
    owned: [...home.ownedPlotIds],
    fieldPlot: fields[0]!.plot,
    fieldId: f.id,
    storeId: s.store.id,
    press: pressView(s),
    watered: 'watered' in crop && !!crop.watered,
    kind: crop.kind,
    stageIndex: growthStage(crop),
    cycleLevel: 'snapshot' in crop ? crop.snapshot?.seedLevel : undefined,
    masteryXp: s.stats.masteryXp,
    cycleId: crop.kind === 'empty' ? '' : crop.cycleId,
    price,
    seedLevel: seedLevel(s.seedBook.carrotDuplicates),
    canPlant: !!fields[0]!.plot && s.seedBook.starter === 'carrot' && crop.kind === 'empty',
    seconds: crop.kind === 'growing' ? ceilDiv(crop.requiredQ - crop.progressQ, 10000000n) : 0n,
    available,
    locked: count(l, 'warehouse.locked'),
    reserved: count(l, 'warehouse.reserved'),
    escrow: count(l, 'order.escrow'),
    pending:
      count(l, 'field.pendingOutput') + count(l, 'animal.pendingOutput') + count(l, 'machine.pendingOutput'),
    used: warehouseUsed(l),
    capacity: l.capacity,
    shelfCapacity: l.shelfCapacity,
    shelf,
    protected: count(l, 'collection.protected'),
    stock: available < fit ? available : fit,
    sold: s.stats.sold,
    plots,
    land,
    canBuy: plots < (s.store.market ? 36 : 12) && land > 0n && s.wallet.coins >= land && !placementError,
  });
}
