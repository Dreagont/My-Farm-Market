import { CONTENT_VERSION, BALANCE_VERSION } from '../../core/identity';
import { commercial, growing, marketBays, opening, spec } from '../../content/stores';
import { family } from '../../content/foundation';
import { locations, count } from '../inventory';
import type { GameState } from '../state';
import { eligibility } from './expansionEligibility';

export function services(s: GameState) {
  return (s.world.maps.market ?? s.world.maps.farm_home!).serviceBayAssignments;
}
export function previewExpansion(s: GameState, bays: readonly string[] = marketBays) {
  const home = s.world.maps.farm_home!,
    tier = spec(opening.includesTier!);
  const requirements = eligibility(s);
  const machines = Object.entries(home.serviceBayAssignments)
    .filter(([key]) => key !== 'storeServiceLot')
    .sort(([, a], [, b]) => (a < b ? -1 : a > b ? 1 : 0));
  const moves = [
    { id: s.store.id, from: 'storeServiceLot', to: 'storeServiceLot' },
    ...machines.map(([from, id], i) => ({ id, from, to: bays[i] ?? '' })),
  ];
  const capacity =
    machines.length <= bays.length &&
    new Set(bays).size === bays.length &&
    bays.every((id) => marketBays.includes(id));
  const reasons = requirements
    .filter((r) => !r.pass)
    .map((r) => r.label + ' · ' + r.need.toLocaleString('en-US') + ' more');
  if (!capacity) reasons.push('Not enough processing bays');
  const layoutRevision = String(s.world.layoutRevision);
  const placementToken = JSON.stringify([
    home.variant,
    home.layoutVersion,
    home.ownedPlotIds,
    Object.entries(home.placements).sort(),
    moves,
    commercial.storeOrigin,
    tier.footprint,
    bays.length,
  ]);
  const quoteId = JSON.stringify([
    opening.id,
    s.header.saveId,
    s.world.businessStage,
    s.store.tier,
    CONTENT_VERSION,
    BALANCE_VERSION,
    opening.cost,
    layoutRevision,
    placementToken,
  ]);
  const inventory = Object.fromEntries(locations.map((place) => [place, String(count(s.inventory, place))]));
  const groups = new Map<string, { sku: string; place: (typeof locations)[number]; qty: string }>();
  for (const { sku, place, qty } of s.inventory.stacks) {
    const key = place + '/' + sku;
    groups.set(key, { sku, place, qty: String(BigInt(groups.get(key)?.qty ?? 0) + qty) });
  }
  const assets = {
    stock: [...groups.values()],
    fields: s.fields.length,
    pens: s.operations?.units.filter((u) => Object.values(home.placements).includes(u.id)).length ?? 0,
    employees: s.employees.length,
    machines: machines.length,
    orders: s.orders.map((o) => o.id),
    cycles: s.fields.flatMap((f) => (f.crop.kind === 'empty' ? [] : [f.crop.cycleId])),
    batches: [
      s.press?.batch?.operation,
      s.press?.pending,
      ...(s.operations?.units.map((u) => u.batch?.id ?? u.pending) ?? []),
    ].filter((x): x is string => !!x),
    inventory,
    policy: s.family?.policy ?? 'rotation',
    autoStock: s.operations?.stock ?? false,
    placements: { ...home.placements },
    owned: [...home.ownedPlotIds],
    warehouse: String(s.inventory.capacity),
  };
  const fee = BigInt(opening.cost);
  return {
    expansionId: 'grand_opening' as const,
    quoteId,
    revision: String(s.header.revision),
    layoutRevision,
    placementToken,
    balanceVersion: BALANCE_VERSION,
    contentVersion: CONTENT_VERSION,
    requirements,
    reasons,
    fee,
    breakdown: opening.costBreakdown,
    before: {
      stage: s.world.businessStage,
      plots: family.productionCapacity,
      shelves: s.inventory.shelfCapacity,
      coins: s.wallet.coins,
      maps: ['farm_home'],
    },
    after: {
      stage: opening.to,
      plots: growing.productionCapacity,
      shelves: BigInt(tier.shelfCapacity),
      coins: s.wallet.coins - fee,
      maps: ['farm_home', 'market'],
      tier: tier.tier,
      crew: tier.includedCrew,
      bays: bays.length,
    },
    newlyEligible: growing.productionCapacity - family.productionCapacity,
    grantedPlots: [],
    assets,
    moves,
    capacity,
  };
}
export function confirmation(q: ReturnType<typeof previewExpansion>) {
  return {
    expansionId: q.expansionId,
    quoteId: q.quoteId,
    expectedLayoutRevision: q.layoutRevision,
    expectedBalanceVersion: q.balanceVersion,
  };
}
