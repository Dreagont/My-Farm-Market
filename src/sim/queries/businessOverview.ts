import { spec } from '../../content/stores';
import { siteOf } from '../automation/orders';
import { animal, feedQuote } from '../animals';
import { previewExpansion } from '../business/previewExpansion';
import { rates, scale, trainingCost } from '../employees';
import { count } from '../inventory';
import { contents, limit, shelfRoom } from '../retail/layout';
import { saleable } from '../retail/customers';
import type { GameState } from '../state';

export function notifications(s: GameState) {
  const alerts: { entity: string; text: string; site: string; map: 'farm_home' | 'market' }[] = [];
  function add(entity: string, text: string, site: string, retail = false) {
    alerts.push({ entity, text, site, map: retail && s.store.market ? 'market' : 'farm_home' });
  }
  if (!saleable(s)) add(s.store.id, 'Empty displays · Check inventory', 'store', true);
  if (s.press?.pending)
    add(
      s.press.id,
      'Juice waiting · Make room',
      Object.keys((s.world.maps.market ?? s.world.maps.farm_home!).serviceBayAssignments).find(
        (k) => (s.world.maps.market ?? s.world.maps.farm_home!).serviceBayAssignments[k] === s.press!.id,
      )!,
      true,
    );
  for (const u of s.operations?.units ?? []) {
    const site = siteOf(s, u),
      pen = animal(u.kind);
    if (!site) continue;
    if (u.pending) add(u.id, 'Output waiting · Make room', site, !pen);
    else if (pen && u.enabled && !u.batch && !feedQuote(s, u, u.repeat).quantity)
      add(u.id, 'Feed needed · Check reserves', site);
  }
  const plots = s.world.maps.farm_home!.placements;
  for (const [site, id] of Object.entries(plots)) {
    const crop = s.fields.find((f) => f.id === id)?.crop;
    if (crop?.kind === 'ripe') add(id, 'Harvest ready', site);
    if (crop?.kind === 'output_blocked') add(id, 'Harvest waiting · Make room', site);
  }
  for (const o of s.orders)
    if (s.inventory.stacks.some((i) => i.owner === o.id && i.place === 'order.escrow' && i.qty === o.quota))
      add(o.id, 'Order ready', 'warehouse', true);
  return alerts;
}
export function overview(s: GameState) {
  const m = s.store.market;
  const mega = s.mega?.revenue ?? 0n,
    special = s.collection?.revenue ?? 0n;
  const revenue = {
    checkout: s.wallet.lifetimeRetailRevenue - mega - special,
    mega,
    special,
    exports: s.wallet.lifetimeExportRevenue,
    cost: s.wallet.lifetimeSpending,
  };
  const alerts = notifications(s);
  const base = { revenue, alerts, layout: String(s.world.layoutRevision) };
  if (!m) return { ...base, quote: previewExpansion(s), market: undefined };
  const { checkout, restock, demand, team } = rates(s);
  const rate = (n: bigint) => Number((n * 1000n) / scale) / 1000;
  const queue = checkout < demand ? Number(((demand - checkout) * 60n) / scale) : 0;
  const bottleneck = !checkout
    ? 'Checkout closed · Assign a cashier'
    : !saleable(s)
      ? count(s.inventory, 'warehouse.free')
        ? 'Restock the displays'
        : 'Produce more goods'
      : queue
        ? 'Long wait · Add checkout staff'
        : restock < checkout && s.operations?.stock
          ? 'Restocking behind · Train your team'
          : 'Demand limited · Keep displays stocked';
  const market = {
    report: structuredClone(s.world.completedExpansions.grand_opening!),
    bottleneck,
    queue,
    demand: rate(demand),
    checkout: rate(checkout),
    restock: rate(restock),
    score: m.score,
    substitutions: m.substitutions,
    slots: spec(s.store.tier).employeeCapacity,
    team: team.map(({ w, rate: n }) => ({ ...w, rate: rate(n), price: trainingCost(w) })),
    shelves: m.shelves.map((r, i) => ({
      ...r,
      capacity: limit(s.store.tier, i),
      room: shelfRoom(s, r),
      goods: contents(s, r.id).map(({ sku, qty }) => ({ sku, qty })),
    })),
  };
  return { ...base, quote: undefined, market };
}
