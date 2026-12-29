import { pressView } from './factory';
import { tutorial } from './tutorial';
import { serviceUnit } from './retail';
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
export function farm(s: GameState) {
  const f = s.fields[0]!,
    crop = f.crop,
    l = s.inventory;
  const available = count(l, 'warehouse.free', s.seedBook.starter),
    shelf = count(l, 'store.shelf');
  const fit = l.shelfCapacity - shelf;
  const price = BigInt(balance.seedChests.productionCost);
  const plots = s.world.maps.farm_home!.ownedPlotIds.length;
  const home = s.world.maps.farm_home!;
  const land = BigInt(balance.land.homePriceByOrdinal[plots] ?? 0);
  return Object.freeze({
    ...summary(s),
    tutorial: tutorial(s),
    sale: s.store.sales?.length ? Object.freeze({ ...s.store.sales.at(-1)! }) : undefined,
    revenue: s.wallet.lifetimeRetailRevenue,
    serviceMs: Number((serviceUnit - s.store.serviceQ + 9999n) / 10000n),
    lastAction: s.receipts.length ? Object.freeze({ ...s.receipts.at(-1)!.events[0]! }) : undefined,
    saveId: s.header.saveId,
    stage: s.world.businessStage,
    variant: home.variant!,
    tier: s.store.tier,
    owned: [...home.ownedPlotIds],
    fieldPlot: Object.keys(home.placements).find((k) => home.placements[k] === f.id)!,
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
    canPlant: s.seedBook.starter === 'carrot' && crop.kind === 'empty',
    seconds: crop.kind === 'growing' ? ceilDiv(crop.requiredQ - crop.progressQ, 10000000n) : 0n,
    available,
    locked: count(l, 'warehouse.locked'),
    reserved: count(l, 'warehouse.reserved'),
    escrow: count(l, 'order.escrow'),
    pending: count(l, 'field.pendingOutput'),
    used: warehouseUsed(l),
    capacity: l.capacity,
    shelfCapacity: l.shelfCapacity,
    shelf,
    protected: count(l, 'collection.protected'),
    stock: available < fit ? available : fit,
    sold: s.stats.sold,
    plots,
    land,
    canBuy: s.wallet.coins >= land,
  });
}
