import { district } from '../content/world';
import { marketBays, growing, spec, commercial, opening } from '../content/stores';
import { services } from '../sim/business/previewExpansion';
import { eligibility } from '../sim/business/expansionEligibility';
import { hireCost, trainingCost, serviceDen } from '../sim/employees';
import { checkLayout, shelfRoom, compatible } from '../sim/retail/layout';
import { jobs, cargo, offered, restaurant, siteOf, unlocked } from '../sim/automation/orders';
import { animal, animalValue, animalYield, mastery, species } from '../sim/animals';
import { recipeFor } from '../content/recipes';
import { capacity, levelStats, tickHour } from '../sim/production';
import { workForDuration } from '../core/time';
import type { Find } from '../sim/specimens/collection';
import { mutations, profiles } from '../content/specimens';
import { keyFor, trait } from '../sim/specimens/collection';
import { gramRange } from '../sim/specimens/quality';
import { appleGrant, juiceOwner, manifest, truckPack } from '../sim/shops/truck';
import { familyBays, pressId } from '../content/slices/familySlice';
import { juice } from '../content/recipes';
import { familyMap, frontier, variantFor } from '../content/world';
import { z } from 'zod';
import { balance, getCrop } from '../content/catalog';
import { family, lucky, sizes, starter, storeLot } from '../content/foundation';
import { CONTENT_VERSION, BALANCE_VERSION } from '../core/identity';
import { entityId } from '../core/ids';
import { decodeInteger, encodeInteger } from '../core/numeric';
import { RNG_VERSION, drawBelow, periodStream } from '../core/rng';
import { workAtLevel, seedLevel } from '../sim/seeds';
import { count, locations, warehouseUsed } from '../sim/inventory';
import { fieldId, firstPlot, storeId } from '../sim/newGame';
import { familyCrops } from '../content/crops';
import { gate, fragments, rules, pick, periodAt, poolFor, createFamily } from '../sim/chests';
import { orderKey, commandKey } from '../sim/commands';
import {
  demandSources,
  demandFor,
  warehouseCost,
  offers,
  supplies,
  policies,
  products,
  retailPrice,
} from '../sim/market';
import { serviceRate, receiptLimit } from '../sim/retail';
import { megaTotals, validateMega } from '../sim/mega';
import { validateRush } from '../sim/events/rush';
import { eventKey, isEventCommand } from '../sim/events/coordinator';
import { commandTypes, type GameState, type Receipt } from '../sim/state';

export const maxBytes = 16 * 1024 * 1024;
export const schemaVersion = 5;
const format = 'my-farm-market-save';
export class SaveInputError extends Error {}
export class FutureSaveError extends SaveInputError {}
const record = z.strictObject;
const uint = z.int().nonnegative();
const big = z
  .string()
  .max(4096)
  .regex(/^(0|[1-9][0-9]*)$/)
  .transform((v, ctx) => {
    try {
      return decodeInteger(v);
    } catch {
      ctx.addIssue({ code: 'custom', message: 'decimal' });
      return z.NEVER;
    }
  });
const positive = big.refine((n) => n > 0n);
const word = uint.max(0xffffffff);
const words = z.tuple([word, word, word, word]);
const stream = record({ words, draws: big });
const id = z
  .string()
  .min(1)
  .max(128)
  .regex(/^[a-zA-Z0-9:_-]+$/);
const utc = uint.max(8640000000000000);
const sku = z.enum(familyCrops);
const product = z.enum([...familyCrops, 'apple_juice', 'bread', 'cheese', 'egg', 'milk', 'honey']);
const demand = uint.refine((n) => [10000, 15000, 20000, 30000, 50000].includes(n));
const profile = z.enum(Object.keys(profiles) as (keyof typeof profiles)[]);
const base = {
  cycleId: id,
  cropId: sku,
  seedSource: z.enum(['book', 'grant', 'seed', 'coins']),
  snapshot: record({ seedLevel: uint.min(1).max(6), fieldLevel: positive }).optional(),
  watered: z.boolean().optional(),
  yieldSnapshot: positive,
  requiredQ: positive,
};
const crop = z.discriminatedUnion('kind', [
  record({ kind: z.literal('empty') }),
  record({ kind: z.literal('growing'), ...base, progressQ: big }),
  record({ kind: z.literal('ripe'), ...base, lootTableSnapshotId: profile }),
  record({ kind: z.literal('output_blocked'), cycleId: id, cropId: sku.optional() }),
]);
const sample = record({
  id,
  size: z.enum(sizes.map((r) => r[0])),
  grams: uint.min(1).max(2500000),
  mutation: z.enum(Object.keys(mutations) as (keyof typeof mutations)[]).optional(),
  source: record({ field: id, at: utc, profile }).optional(),
  pinned: z.boolean().optional(),
  pile: record({ min: uint.positive(), max: uint.positive(), first: id, last: id, best: id }).optional(),
  golden: z.boolean(),
  double: z.boolean(),
});
const event = record({
  sku: product.optional(),
  eventId: z.string().max(150),
  sourceOperationId: id,
  occurredAtUtc: utc,
  type: z.enum(commandTypes),
  targetId: z.union([id, z.literal(restaurant), z.enum([...familyBays, ...marketBays])]),
  qty: positive,
});
const receipt = record({
  intentKey: z.string().min(2).max(16384).optional(),
  commandId: id,
  receiptId: z.string().max(150),
  revision: positive,
  appliedAtUtc: utc,
  events: z.array(event).length(1),
});
const award = record({
  index: uint,
  roll: uint,
  crop: sku,
  rarity: id,
  first: z.boolean(),
  before: big,
  after: big,
  oldLevel: uint,
  level: uint,
  cursor: big,
});
const batch = record({
  acknowledgement: receipt.optional(),
  key: z.string().max(1024),
  sequence: positive,
  price: positive,
  pool: z.string().max(200),
  catalog: z.literal(rules.revision),
  receipt,
  rows: z.array(award).min(1).max(10),
});
const quantities = z.record(
  z.string().refine((key) => familyCrops.some((c) => c === key)),
  big,
);
const stock = z.record(
  z.string().refine((key) => supplies.some((c) => c.id === key)),
  positive,
);
const find = sample.extend({ sku });
const collection = record({
  entries: z.record(id, record({ first: find, best: find, count: positive, fresh: z.boolean() })),
  unweighed: quantities,
  records: z.array(find).max(100),
  breaks: big,
  latest: z
    .array(
      find.extend({
        outcome: z.enum(lucky.map((r) => r[0])),
        seed: z.union([sku, z.literal('galaxy_fruit'), z.literal('')]),
        qty: positive,
        cursor: positive,
        previous: uint,
        record: z.boolean(),
        tutorial: z.boolean(),
      }),
    )
    .max(20),
  sales: quantities,
  revenue: big,
});
const familyData = record({
  appleGrant: record({ id: z.literal(appleGrant), via: id, first: z.boolean(), at: utc }).optional(),
  rights: quantities,
  eligible: quantities,
  discoveries: quantities,
  harvested: quantities,
  sold: z.record(
    z.string().refine((v) => products.includes(v)),
    big,
  ),
  mastery: quantities,
  appleGift: z.boolean(),
  warehouse: uint.max(13600),
  chest: record({ rng: stream, sequence: big, spent: big, archive: z.array(batch), unread: id.optional() }),
  period: uint,
  demandPool: z.array(product).max(products.length),
  demand: z.record(
    z.string().refine((v) => products.includes(v)),
    demand,
  ),
  purchased: stock,
  supplies: stock,
  policy: z.enum(policies),
  pins: z.array(product).max(products.length),
  last: z.union([z.literal(''), product]),
  fraction: big.refine((v) => v < 20n),
});
const same = (expected: readonly number[]) =>
  z
    .array(uint)
    .length(expected.length)
    .refine((a) => a.every((n, i) => n === expected[i]));
const home = record({
  kind: z.literal('family'),
  bounds: same(family.maps[0]!.size),
  layoutRevision: big,
  layoutVersion: z.union([z.literal(1), z.literal(2)]),
  variant: z.enum(['willow', 'orchard']).optional(),
  ownedPlotIds: z.array(id).min(1).max(family.productionCapacity),
  placements: z.record(id, id),
  serviceBayAssignments: z.record(z.string(), id),
});
const rushData = record({
  phase: z.enum(['Warning', 'Active', 'Summary', 'Idle']),
  commandId: id,
  startUtc: utc,
  endUtc: utc,
  units: big,
  revenue: big,
  potential: big,
  emptyMs: uint,
  baselineSold: positive,
  baselineRevenue: positive,
});
const megaSnapshot = record({
  megaCycleId: id,
  weightGram: positive,
  previousGram: big,
  price: positive,
  mutation: z.enum(['none', 'golden']),
  harvestedAtUtc: utc,
  roll: uint.max(9999),
  fertilizerCount: uint.max(5),
});
const donations = z.record(
  z.string().refine((v) => products.includes(v)),
  positive,
);
const megaData = record({
  id: z.literal('mega:farm_home'),
  sequence: positive,
  recordGram: big,
  revenue: big,
  fed: donations,
  fertilizer: big,
  cycle: record({
    megaCycleId: id,
    skin: z.literal('carrot'),
    seedSource: z.enum(['tutorial', 'supply']),
    plantedAtUtc: utc,
    workQ: big,
    weightGram: positive,
    growthRemainder: big,
    feedRemainder: big,
    fertilizerCount: uint.max(5),
    lastWaterAtUtc: utc.optional(),
    waterCount: uint,
    feedsBySku: donations,
    rng: stream,
    pending: megaSnapshot.optional(),
  }).optional(),
  last: megaSnapshot.optional(),
  choice: z.enum(['sell', 'showcase']).optional(),
});
const amounts = z.record(
  z.string().refine((v) => products.includes(v) || ['feed_basic', 'feed_flower'].includes(v)),
  big,
);
const producer = record({
  id,
  kind: id,
  level: uint.positive(),
  habitat: uint.max(3),
  premium: z.boolean(),
  priority: uint.min(1).max(999),
  partial: z.boolean(),
  repeat: z.boolean(),
  enabled: z.boolean(),
  limit: big,
  reserve: uint.refine((v) => [0, 1, 2, 5].includes(v)),
  starts: big,
  completed: big,
  used: big,
  made: big,
  pending: id.optional(),
  batch: record({
    id,
    recipe: product,
    input: id,
    consumed: positive,
    quantity: positive,
    output: positive,
    requiredQ: positive,
    progressQ: big,
    premium: z.boolean(),
    habitat: uint.max(3),
    mastery: big,
  }).optional(),
});
const operations = record({
  delivered: z.boolean(),
  kit: z.boolean(),
  saveCarrots: z.boolean(),
  units: z.array(producer).max(72),
  xp: z.record(
    z.string().refine((v) => !!animal(v)),
    big,
  ),
  tools: z.array(id).max(6),
  fields: z.record(
    id,
    record({ water: z.boolean(), plant: z.union([sku, z.literal('')]), harvest: z.boolean() }),
  ),
  stock: z.boolean(),
  priority: z.array(product).max(products.length),
  minimum: amounts,
  budget: record({ hour: uint, spent: big, cap: big, hold: big }),
  changes: big,
  investment: big,
  bulk: z.array(record({ id, result: z.enum(['Harvested', 'Not ready', 'Changed']), qty: big })).max(36),
  startMade: big,
  startInput: big,
  previous: record({
    ms: uint,
    production: big,
    input: big,
    sold: big,
    income: big,
    cost: big,
    used: big,
    initial: big,
  }).optional(),
  since: utc,
  startUsed: big,
  startSold: big,
  startHarvest: big,
  startIncome: big,
  startCost: big,
  hint: z.string().max(128),
  hintAt: utc,
});
const schemaFour = record({
  format: z.literal(format),
  schemaVersion: z.literal(4),
  contentVersion: z.literal(CONTENT_VERSION),
  balanceVersion: z.literal(BALANCE_VERSION),
  rngVersion: z.literal(RNG_VERSION),
  exportedAtUtc: utc,
  save: record({
    operations: operations.optional(),
    family: familyData.optional(),
    collection: collection.optional(),
    truck: record({ id, offers: z.array(id).max(3), bought: z.array(id).max(3), totals: stock }).optional(),
    rush: rushData.optional(),
    mega: megaData.optional(),
    header: record({
      saveId: id,
      farmName: z
        .string()
        .max(64)
        .refine((n) => !!n.trim() && n === n.trim()),
      revision: big,
      sequence: big,
      simulatedThroughUtc: utc,
      workQ: big,
    }),
    world: record({
      businessStage: z.literal('family'),
      layoutRevision: big,
      completedExpansions: record({}),
      maps: record({ farm_home: home }),
    }),
    wallet: record({
      coins: big,
      researchPoints: big,
      lifetimeRetailRevenue: big,
      lifetimeExportRevenue: big,
      lifetimeGiftCoins: big,
      lifetimeSpending: big,
    }),
    inventory: record({
      megaShowcase: z.array(megaSnapshot).optional(),
      capacity: big,
      shelfCapacity: big,
      stacks: z
        .array(
          record({
            sku: product,
            qty: positive,
            place: z.enum(locations),
            owner: z.string().max(128),
            sample: sample.nullable(),
          }),
        )
        .max(4096),
    }),
    press: record({
      id: z.literal(pressId),
      supplied: big,
      batches: big,
      batch: record({
        recipe: z.literal('apple_juice'),
        apples: positive,
        output: positive,
        requiredQ: positive,
        progressQ: big,
        operation: id,
      }).optional(),
      pending: id.optional(),
    }).optional(),
    fields: z
      .array(
        record({
          id,
          harvestedCycle: id.optional(),
          building: z.enum(['field', 'orchard']).optional(),
          level: positive,
          rng: stream,
          crop,
        }),
      )
      .min(1)
      .max(24),
    store: record({
      id: z.literal(storeId),
      tier: uint.min(1).max(3),
      serviceQ: big,
      sales: z
        .array(
          record({
            eventId: z.string().max(4104),
            sourceOperationId: z.string().max(4104),
            type: z.literal('RetailSaleRecorded'),
            occurredAtUtc: utc,
            targetId: z.literal(storeId),
            sku: product,
            qty: positive,
            unitPrice: positive,
            multiplier: uint.positive(),
            total: positive,
            period: z.string().max(20),
            demandBps: demand.optional(),
            masteryBps: z.literal(10500).optional(),
          }),
        )
        .min(1)
        .max(receiptLimit)
        .optional(),
      lot: same(storeLot),
      footprint: z.array(uint).length(2),
    }),
    employees: z.array(z.never()).max(0),
    automation: record({ autoBuyFeed: z.boolean() }),
    seedBook: record({ starter: z.literal('carrot'), carrotDuplicates: big, galaxyCopies: big }),
    grants: record({ golden: z.boolean() }),
    stats: record({
      cycles: big.optional(),
      harvested: big,
      sold: big,
      maxGrams: uint.max(2500000),
      masteryXp: big,
    }),
    orders: z.array(record({ id, sku, quota: positive })).max(32),
    rng: record({ seed: words, allocator: stream }),
    receipts: z.array(receipt).max(512),
  }),
});

// Existing farms have no committed event, a free first sow and an unused
// Rush entitlement derived from their actual sales. No new RNG draws. Parse the former envelope
// before translating unspent items. A paid in-flight cycle keeps its old work.
const prior = schemaFour.shape.save.shape;
const moved = record({ id, from: z.string(), to: z.string() });
const openingData = record({
  expansionId: z.literal('grand_opening'),
  operationId: id,
  committedRevision: positive,
  tConfirm: utc,
  fee: positive,
  reportId: z.string(),
  grantedPlots: z.array(id).max(0),
  receipt,
  moves: z.array(moved).min(1).max(15),
  placements: z.record(id, record({ mapId: z.literal('market'), location: z.string() })),
  assets: record({
    fields: uint,
    pens: uint,
    employees: uint,
    machines: uint,
    orders: z.array(id),
    cycles: z.array(id),
    batches: z.array(z.string()),
    stock: z
      .array(record({ sku: product, place: z.enum(locations), qty: z.string().regex(/^[1-9]\d*$/) }))
      .max(4096),
    inventory: z.record(z.enum(locations), z.string().regex(/^\d+$/)),
    policy: z.enum(policies),
    autoStock: z.boolean(),
    placements: z.record(id, id),
    owned: z.array(id).min(10).max(36),
    warehouse: z.string().regex(/^\d+$/),
  }),
});
const marketData = record({
  shelves: z
    .array(
      record({
        id,
        x: uint,
        y: uint,
        vertical: z.boolean(),
        sku: z.union([product, z.literal('')]),
        priority: uint.max(100),
        floor: big,
        enabled: z.boolean(),
      }),
    )
    .max(20),
  cashier: big,
  restocker: big,
  transferQ: big,
  demandQ: big,
  since: utc,
  demand: big,
  sold: big,
  substitutions: big,
  score: uint.max(100),
  openingRush: receipt.optional(),
  tutorialUsed: z.boolean(),
});
const schema = schemaFour.extend({
  schemaVersion: z.literal(schemaVersion),
  save: schemaFour.shape.save.extend({
    orders: z
      .array(
        prior.orders.element.extend({
          terms: record({
            status: z.enum(['Active', 'Ready']),
            reward: big,
            deadlineUtc: utc,
            cooldownUntilUtc: utc,
            repeat: z.boolean(),
            ratioRemainder: big,
            sourceId: id,
            allocationId: id,
          }).optional(),
        }),
      )
      .max(32),
    world: z.union([
      prior.world,
      record({
        businessStage: z.literal('growing'),
        layoutRevision: big,
        completedExpansions: record({ grand_opening: openingData }),
        maps: record({
          farm_home: home.extend({
            kind: z.literal('mixed'),
            bounds: same(growing.maps[0]!.size),
            ownedPlotIds: z.array(id).min(10).max(36),
            layoutVersion: z.literal(2),
            serviceBayAssignments: record({}),
          }),
          market: home.extend({
            kind: z.literal('supermarket'),
            bounds: same(growing.maps[1]!.size),
            ownedPlotIds: z.array(id).max(0),
            placements: record({}),
            layoutVersion: z.literal(2),
          }),
        }),
      }),
    ]),
    inventory: prior.inventory.extend({
      stacks: z.array(prior.inventory.shape.stacks.element.extend({ fixture: id.optional() })).max(4096),
    }),
    fields: z.array(prior.fields.element).min(1).max(72),
    employees: z
      .array(
        record({
          id,
          role: z.enum(['cashier', 'restocker']),
          lane: uint,
          active: z.boolean(),
          included: z.boolean(),
          level: uint.max(balance.employee.maxRoleTrainingLevel),
          work: big,
        }),
      )
      .max(14),
    store: prior.store.extend({
      tier: uint.min(1).max(6),
      market: marketData.optional(),
      lot: z.array(uint).length(4),
    }),
    grants: prior.grants.extend({ 'grant.grand_opening_rush': z.boolean().optional() }),
    stats: prior.stats.extend({ exports: big.optional(), route: uint.min(1).max(10).optional() }),
  }),
});

// P05 has no collection journal or truck purchases. Existing exact samples
// remain intact, without inventing their harvest timestamps or new rolls.
const schemaThree = schemaFour.extend({
  schemaVersion: z.literal(3),
  save: schemaFour.shape.save
    .omit({ operations: true })
    .extend({ automation: record({ autoBuyFeed: z.literal(false) }) }),
});
const schemaTwo = schemaThree.extend({
  schemaVersion: z.literal(2),
  save: schemaThree.shape.save.omit({ collection: true, truck: true }),
});
const schemaOne = schemaTwo.extend({
  schemaVersion: z.literal(1),
  save: schemaTwo.shape.save.omit({ mega: true, rush: true }).extend({
    inventory: prior.inventory.omit({ megaShowcase: true }),
  }),
});
const legacy = schemaOne.extend({
  contentVersion: z.literal('3.0.0'),
  save: schemaOne.shape.save.omit({ seedBook: true, family: true }).extend({
    store: prior.store.omit({ sales: true }),
    automation: prior.automation.extend({ autoBuySeeds: z.literal(false) }),
    grants: prior.grants.extend({ 'grant.initial_carrot_seed': z.boolean() }),
    stats: prior.stats.extend({ carrotSeeds: big, galaxySeeds: big }),
  }),
});

function invariant(valid: boolean) {
  if (!valid) throw new SaveInputError('The save contains inconsistent ownership or quantities.');
}
function purchasedQuantity(s: GameState, key: string) {
  const used = megaTotals(s);
  const spent = key === 'mega_seed' ? used.seeds : key === 'fertilizer_basic' ? used.fertilizer : 0n;
  const consumed = (s.operations?.units ?? []).reduce(
    (n, u) => n + (animal(u.kind)?.feed === key ? u.used : 0n),
    0n,
  );
  return (
    (s.family?.supplies[key] ?? 0n) +
    spent +
    consumed -
    (key === 'feed_basic' && s.operations?.delivered ? 20n : 0n)
  );
}
function validateFamily(s: GameState) {
  const { fed } = megaTotals(s);
  const f = s.family ?? createFamily(s);
  const p = s.press,
    sold = s.stats.sold;
  const sum = (totals: Record<string, bigint>) => Object.values(totals).reduce((a, b) => a + b, 0n);
  invariant(
    sum(f.harvested) === s.stats.harvested && sum(f.sold) === sold && sum(f.mastery) === s.stats.masteryXp,
  );
  for (const id of products) {
    let sources = f.harvested[id] ?? 0n;
    let sinks =
      (s.collection?.sales[id] ?? 0n) +
      count(s.inventory, undefined, id) +
      (f.sold[id] ?? 0n) +
      (fed[id] ?? 0n);
    if (id === 'apple') {
      sources += (f.appleGift ? 3n : 0n) + (p?.supplied ?? 0n);
      sinks += juice.apples * (p?.batches ?? 0n);
    }
    if (id === 'apple_juice') {
      sources = (p?.batches ?? 0n) * juice.output;
      sinks += p?.batch?.output ?? 0n;
    }
    for (const u of s.operations?.units ?? []) {
      const recipe = recipeFor(u.kind);
      if (recipe?.input === id) sinks += u.used;
      if ((recipe?.id ?? animal(u.kind)?.product) === id) sources += u.made;
    }
    if (id === 'carrot' && s.operations?.delivered) sinks += 8n;
    invariant(sources === sinks);
  }
  if (!s.family) {
    invariant(
      !s.receipts.some((r) =>
        [
          'OpenSeedChest',
          'AcknowledgeChest',
          'ClaimApple',
          'UpgradeStore',
          'SetPolicy',
          'BuySupply',
          'UpgradeWarehouse',
          'PlaceBuilding',
          'MoveBuilding',
          'PackBuilding',
          'PlaceStoredBuilding',
        ].includes(r.events[0]!.type),
      ),
    );
    return;
  }
  invariant((s.store.tier !== 1 || f.fraction === 0n) && (s.store.tier !== 2 || f.fraction % 4n === 0n));
  invariant(
    s.store.tier >= 4 ||
      s.store.tier === 1 ||
      sold >= BigInt(balance.storeTiers[s.store.tier - 1]!.unlock.split(' ').at(-1)!),
  );
  invariant(f.eligible.carrot === 0n && f.rights.carrot === undefined && !f.discoveries.carrot);
  invariant(
    !f.appleGift ||
      (s.store.tier >= 2 &&
        s.world.maps.farm_home!.ownedPlotIds.length >= 2 &&
        !p?.supplied &&
        f.rights.apple !== undefined),
  );
  for (const id of familyCrops) {
    const start = f.eligible[id],
      discovery = f.discoveries[id],
      copies = fragments(s, id);
    invariant((start !== undefined) === gate(s, id));
    invariant(copies !== undefined || (!f.harvested[id] && !f.mastery[id]));
    if (start === undefined) {
      invariant(copies === undefined && discovery === undefined);
      continue;
    }
    const finish = start + BigInt(rules.discoveryPaidUnits);
    invariant(start <= sold && (sold < finish || copies !== undefined));
    invariant(discovery === undefined || (discovery === finish && discovery <= sold && copies !== undefined));
  }
  invariant(f.eligible.apple === f.eligible.tomato);
  for (const [crop, index] of [
    ['tomato', 1],
    ['corn', 2],
  ] as const) {
    const start = f.eligible[crop];
    if (start !== undefined) invariant(start >= BigInt(balance.storeTiers[index]!.unlock.split(' ').at(-1)!));
  }
  invariant(f.period === periodAt(s.header.simulatedThroughUtc) && Object.keys(f.demand).length <= 2);
  invariant(new Set(f.pins).size === f.pins.length && (f.policy !== 'pinned' || f.pins.length > 0));
  const possible = demandSources(s, true);
  const pool = f.demandPool;
  invariant(possible.filter((id) => pool.includes(id)).join(',') === pool.join(','));
  invariant(!pool.includes('apple_juice') || pool.includes('apple'));
  invariant(pool.every((id) => id === 'apple' || id === 'apple_juice' || pool.includes('carrot')));
  const expected = demandFor(s.rng.seed, f.period, pool);
  invariant(Object.keys(expected).length === Object.keys(f.demand).length);
  for (const [sku, factor] of Object.entries(expected)) invariant(f.demand[sku] === factor);
  const current = offers(s);
  for (const [id, n] of Object.entries(f.purchased))
    invariant(n === 1n && purchasedQuantity(s, id) >= n && current.some((item) => item.id === id));

  const consumed = new Set<string>();
  for (const r of s.receipts) {
    const e = r.events[0]!;
    if (e.type !== 'BuySupply') continue;
    const period = periodAt(r.appliedAtUtc);
    const key = period + '/' + e.targetId;
    invariant(e.qty === 1n && !consumed.has(key) && purchasedQuantity(s, e.targetId) > 0n);
    invariant(period !== f.period || f.purchased[e.targetId] === 1n);
    consumed.add(key);
  }

  // Check each archived operation against its historical pool, including
  // every rejection draw. No reroll or replay touches the stored stream.
  const chest = f.chest,
    rng = periodStream(s.rng.seed, 0n, 6);
  const ids = new Set<string>(),
    previous = new Map<string, bigint>();
  const available = poolFor(s);
  const archived = new Map<string, (typeof s.receipts)[number]>();
  let spent = 0n,
    rev = 0n;
  for (const [i, b] of chest.archive.entries()) {
    const r = b.receipt,
      e = r.events[0]!,
      n = b.rows.length;
    invariant(
      (n === 1 || n === 10) &&
        b.sequence === BigInt(i + 1) &&
        b.price === BigInt(n === 1 ? rules.single : rules.ten),
    );
    invariant(
      !archived.has(r.commandId) &&
        r.revision > rev &&
        r.revision <= s.header.revision &&
        r.appliedAtUtc <= s.header.simulatedThroughUtc &&
        r.receiptId === 'receipt:' + r.commandId &&
        e.type === 'OpenSeedChest' &&
        e.sku === undefined &&
        e.targetId === storeId &&
        e.qty === BigInt(n) &&
        e.sourceOperationId === r.commandId &&
        e.eventId === 'command:' + r.commandId &&
        e.occurredAtUtc === r.appliedAtUtc,
    );
    ids.add(r.commandId);
    rev = r.revision;
    spent += b.price;
    archived.set(r.commandId, r);
    const ack = b.acknowledgement;
    if (ack) {
      const event = ack.events[0]!;
      invariant(
        !archived.has(ack.commandId) &&
          ack.revision > rev &&
          ack.revision <= s.header.revision &&
          ack.appliedAtUtc >= r.appliedAtUtc &&
          ack.appliedAtUtc <= s.header.simulatedThroughUtc &&
          ack.receiptId === 'receipt:' + ack.commandId &&
          event.sourceOperationId === ack.commandId &&
          event.eventId === 'command:' + ack.commandId &&
          event.occurredAtUtc === ack.appliedAtUtc &&
          event.type === 'AcknowledgeChest' &&
          event.sku === undefined &&
          event.targetId === storeId &&
          event.qty === 1n,
      );
      rev = ack.revision;
      archived.set(ack.commandId, ack);
    } else invariant(i === chest.archive.length - 1 && chest.unread === r.commandId);
    const parts = b.pool.split(',');
    const pool = available.filter((a) => parts.includes(a.id + '=' + a.weight));
    invariant(pool[0]?.id === 'carrot' && pool.map((a) => a.id + '=' + a.weight).join(',') === b.pool);
    let epoch: unknown;
    try {
      epoch = JSON.parse(b.key)[1];
    } catch {
      invariant(false);
    }
    invariant(
      typeof epoch === 'string' &&
        b.key !== '' &&
        orderKey({
          saveId: s.header.saveId,
          epoch,
          sequence: String(i + 1),
          catalog: b.catalog,
          pool: b.pool,
          count: n === 1 ? 1 : 10,
          price: String(b.price),
        }) === b.key,
    );
    const total = pool.reduce((n, c) => n + c.weight, 0);
    const inOrder = new Set<string>();
    for (const [index, row] of b.rows.entries()) {
      const roll = pool.length === 1 ? 0 : drawBelow(rng, total);
      const before = previous.get(row.crop);
      invariant(
        (!inOrder.has(row.crop) || row.before === before) &&
          (!row.first || f.discoveries[row.crop] === undefined) &&
          row.index === index + 1 &&
          row.roll === roll &&
          row.cursor === rng.draws &&
          row.crop === pick(pool, roll) &&
          row.rarity === getCrop(row.crop).rarity &&
          row.level === seedLevel(row.after) &&
          (row.first
            ? row.crop !== 'carrot' &&
              before === undefined &&
              row.oldLevel === 0 &&
              row.before === 0n &&
              row.after === 0n
            : row.oldLevel === seedLevel(row.before) &&
              row.after === row.before + 1n &&
              row.before >= (before ?? 0n)) &&
          (fragments(s, row.crop) ?? -1n) >= row.after,
      );
      inOrder.add(row.crop);
      previous.set(row.crop, row.after);
    }
  }
  invariant(
    chest.sequence === BigInt(ids.size) &&
      chest.spent === spent &&
      spent <= s.wallet.lifetimeSpending &&
      rng.draws === chest.rng.draws &&
      rng.words.every((w, i) => chest.rng.words[i] === w) &&
      (chest.unread === undefined ||
        (!chest.archive.at(-1)?.acknowledgement && chest.unread === chest.archive.at(-1)?.receipt.commandId)),
  );
  for (const r of s.receipts) {
    const match = archived.get(r.commandId),
      event = r.events[0]!;
    invariant((event.type === 'OpenSeedChest' || event.type === 'AcknowledgeChest') === !!match);
    if (match)
      invariant(
        event.sku === undefined &&
          match.revision === r.revision &&
          match.appliedAtUtc === r.appliedAtUtc &&
          match.events[0]!.type === event.type &&
          match.events[0]!.qty === event.qty,
      );
  }
}

function validTarget(s: GameState, r: Receipt, ids: Set<string>) {
  const e = r.events[0]!;
  if (isEventCommand(e.type)) {
    if (!r.intentKey) return false;
    try {
      const payload = Object.fromEntries(JSON.parse(r.intentKey));
      if (eventKey(e.type, payload) !== r.intentKey) return false;
      if (e.type === 'CallRush' || e.type === 'CloseRush')
        return !!s.rush && e.targetId === storeId && !e.sku;
      if (e.targetId !== 'mega:farm_home' || !s.mega) return false;
      if (e.type === 'FeedMega')
        return payload.confirmed === true && e.sku === payload.sku && payload.qty === String(e.qty);
      if (e.sku) return false;
      if (e.type === 'ResolveMega')
        return e.qty === 1n ? payload.choice === 'showcase' : payload.choice === 'sell' && e.qty >= 2000n;
      if (e.type === 'SellDisplayedMega') return payload.confirmed === true && e.qty >= 2000n;
      return e.qty === 1n;
    } catch {
      return false;
    }
  }
  if (r.intentKey) {
    try {
      const data = Object.fromEntries(JSON.parse(r.intentKey));
      if (
        e.type === 'Ripe' ||
        e.type === 'RetailSaleRecorded' ||
        commandKey(e.type, data) !== r.intentKey ||
        (e.type === 'Harvest' || e.type === 'StockShelf' ? !e.sku : !!e.sku)
      )
        return false;
      if (
        ['ExpandBusiness', 'OpeningRush', 'AssignShelfProduct', 'ApplyStoreLayout', 'Hire'].includes(e.type)
      )
        return !!s.store.market && e.targetId === storeId;
      if (e.type === 'StockShelf')
        return (
          e.targetId === storeId &&
          data.sku === e.sku &&
          String(e.qty) === data.qty &&
          !!s.store.market?.shelves.some((r) => r.id === data.fixture)
        );
      if (e.type === 'Train' || e.type === 'AssignWorker')
        return s.employees.some((w) => w.id === e.targetId);
      if (jobs.some((j) => j === e.type)) {
        const o = s.operations;
        if (!o) return false;
        switch (e.type) {
          case 'Restaurant':
            return e.targetId === restaurant && offered(s);
          case 'BuyTool':
            return o.tools.includes(e.targetId);
          case 'BuyFeed':
            return ['feed_basic', 'feed_flower'].includes(e.targetId) && data.qty === String(e.qty);
          case 'KeepStock':
            return o.minimum[e.targetId] !== undefined;
          case 'FieldPolicy':
            return ids.has(e.targetId);
          case 'BuildProducer':
            return (
              s.world.maps.farm_home!.ownedPlotIds.includes(e.targetId) ||
              familyBays.includes(e.targetId) ||
              (!!s.store.market && marketBays.includes(e.targetId))
            );
          case 'FeedBudget':
          case 'StockPolicy':
          case 'BulkHarvest':
            return e.targetId === storeId;
          default:
            return o.units.some((u) => u.id === e.targetId);
        }
      }
      if (e.type === 'Harvest') {
        const field = s.fields.find((f) => f.id === e.targetId);
        return (
          !!field?.harvestedCycle &&
          /^cycle:[1-9][0-9]*$/.test(data.cycleId) &&
          BigInt(data.cycleId.slice(6)) <= BigInt(field.harvestedCycle.slice(6))
        );
      }
      if (e.type === 'BuyTruckOffer' || e.type === 'TruckGift') {
        const v = manifest(s.rng.seed, periodAt(r.appliedAtUtc));
        if (!s.truck || data.visit !== v.id || r.appliedAtUtc % 300000 >= 90000) return false;
        if (e.type === 'TruckGift')
          return e.targetId === 'apple' && e.qty === 3n && s.family?.appleGrant?.via === v.id;
        if (!v.offers.includes(e.targetId)) return false;
        const pack = truckPack(e.targetId);
        return (
          data.price === String(pack.price) &&
          e.qty === BigInt(pack.units) &&
          (s.truck.id !== v.id || s.truck.bought.includes(e.targetId))
        );
      }
      if (e.type === 'ReleaseApples')
        return e.targetId === 'apple' && data.confirmed === true && e.qty === 3n && !!s.family?.appleGift;
      if (e.type === 'MarkSeen') return !!s.collection?.entries[e.targetId];
      return (
        data.confirmed === true &&
        /^(pile:)?cycle:[1-9][0-9]*(:[1-9][0-9]*)?$/.test(e.targetId) &&
        (e.type !== 'SellSpecimen' || (!!s.collection && data.qty === String(e.qty)))
      );
    } catch {
      return false;
    }
  }
  if (jobs.some((j) => j === e.type)) return false;
  if (
    [
      'MarkSeen',
      'SellSpecimen',
      'LockSpecimen',
      'ShowcaseSpecimen',
      'TruckGift',
      'BuyTruckOffer',
      'ReleaseApples',
    ].includes(e.type)
  )
    return false;
  switch (e.type) {
    case 'PurchasePlot':
    case 'PlaceBuilding':
      return s.world.maps.farm_home!.ownedPlotIds.includes(e.targetId);
    case 'ReserveJuicer':
    case 'StartJuicer':
      return e.targetId === s.press?.id && e.qty === juice.apples;
    case 'UpgradeWarehouse':
      return e.targetId === 'warehouse';
    case 'BuySupply':
      return supplies.some((item) => item.id === e.targetId);
    case 'ClaimApple':
      return e.targetId === 'apple' && s.family?.appleGift === true;
    case 'StockShelf':
    case 'SetPolicy':
    case 'UpgradeStore':
    case 'OpenSeedChest':
    case 'AcknowledgeChest':
      return e.targetId === storeId;
    default:
      return ids.has(e.targetId);
  }
}

function validateBusiness(s: GameState) {
  const m = s.store.market,
    t = spec(s.store.tier),
    report = s.world.completedExpansions.grand_opening;
  const grant = s.grants['grant.grand_opening_rush'];
  invariant(t.stage === s.world.businessStage && !!m === !!report);
  const expected = m ? [...commercial.storeOrigin, ...t.footprint] : storeLot;
  invariant(expected.every((v, i) => s.store.lot[i] === v));
  for (const item of s.inventory.stacks) invariant((!!m && item.place === 'store.shelf') === !!item.fixture);
  if (!m || !report) {
    invariant(
      !s.employees.length &&
        grant === undefined &&
        s.stats.exports === undefined &&
        s.stats.route === undefined,
    );
    return 0n;
  }
  const h = s.world.maps.farm_home!,
    r = report.receipt!;
  for (const place of locations)
    invariant(
      report.assets.stock.filter((item) => item.place === place).reduce((n, i) => n + BigInt(i.qty), 0n) ===
        BigInt(report.assets.inventory[place]!),
    );
  invariant(
    !!s.family &&
      s.world.maps.market!.layoutRevision <= s.world.layoutRevision &&
      s.world.layoutRevision <= s.header.revision,
  );
  invariant(
    eligibility(s)
      .slice(2, -1)
      .every((g) => g.pass) &&
      report.assets.owned.every((v, i) => h.ownedPlotIds[i] === v) &&
      report.fee === BigInt(opening.cost) &&
      report.operationId === r.commandId &&
      report.reportId === 'opening:' + r.commandId &&
      report.committedRevision === r.revision &&
      r.revision <= s.header.revision &&
      report.tConfirm === r.appliedAtUtc &&
      r.appliedAtUtc <= s.header.simulatedThroughUtc &&
      r.events[0]?.type === 'ExpandBusiness' &&
      r.events[0].qty === report.fee &&
      r.events[0].targetId === storeId &&
      r.receiptId === 'receipt:' + r.commandId &&
      report.moves.length === Object.keys(report.placements).length &&
      report.moves.every(
        (v, i) =>
          report.placements[v.id]?.location === v.to &&
          (i
            ? v.to === marketBays[i - 1] && familyBays.includes(v.from)
            : v.id === storeId && v.to === 'storeServiceLot'),
      ),
  );
  invariant(
    grant === !m.openingRush &&
      (!m.openingRush || (!!s.rush && m.openingRush.events[0]?.type === 'OpeningRush')) &&
      (!m.tutorialUsed || !!s.rush) &&
      (!s.rush || !!m.openingRush || m.tutorialUsed),
  );
  for (const archived of [r, m.openingRush]) {
    if (!archived) continue;
    const current = s.receipts.find((x) => x.commandId === archived.commandId);
    invariant(
      current
        ? current.revision === archived.revision &&
            current.intentKey === archived.intentKey &&
            current.events[0]?.type === archived.events[0]?.type
        : s.receipts.length === 512 && archived.revision < s.receipts[0]!.revision,
    );
  }
  invariant(s.store.tier < 5 || (s.stats.exports ?? 0n) >= 3n);
  invariant(s.store.tier < 6 || (s.stats.route ?? 0) >= 3);
  invariant(
    m.since <= s.header.simulatedThroughUtc &&
      m.demandQ < serviceDen &&
      m.transferQ < serviceDen &&
      m.substitutions <= m.cashier &&
      m.cashier <= s.stats.sold,
  );
  checkLayout(s.store.tier, m.shelves);
  for (const row of m.shelves) invariant(shelfRoom(s, row) >= 0n && compatible(row, row.sku));
  for (const item of s.inventory.stacks)
    if (item.fixture)
      invariant(m.shelves.some((row) => item.fixture === row.id && compatible(row, item.sku)));
  invariant(
    s.employees.length <= t.employeeCapacity &&
      s.employees.filter((w) => w.included).length === t.includedCrew,
  );
  let spent = 0n;
  for (const role of ['cashier', 'restocker'] as const) {
    const team = s.employees.filter((w) => w.role === role);
    invariant(
      team.filter((w) => w.included).length ===
        (role === 'cashier' ? t.checkoutLanes : t.includedCrew - t.checkoutLanes),
    );
    invariant(team.reduce((n, w) => n + w.work, 0n) === m[role]);
    for (const w of team) {
      invariant(
        w.id === 'crew:' + (s.employees.indexOf(w) + 1) &&
          w.lane < t.checkoutLanes &&
          (role === 'cashier' ? team.filter((x) => x.lane === w.lane).length <= 2 : w.lane === 0),
      );
      if (!w.included) spent += hireCost(w.role);
      for (let level = 0; level < w.level; level++) spent += trainingCost({ ...w, level });
    }
  }
  return spent;
}

function validate(s: GameState) {
  const staffCost = validateBusiness(s);
  const h = s.header,
    map = s.world.maps.farm_home!,
    l = s.inventory;
  const owned = map.ownedPlotIds;
  invariant(
    map.layoutRevision === s.world.layoutRevision &&
      map.layoutRevision <= h.revision &&
      s.world.layoutRevision >= BigInt(owned.length - 1 + s.fields.length - 1 + s.store.tier - 1),
  );
  invariant(owned[0] === firstPlot && new Set(owned).size === owned.length);
  if (map.layoutVersion === 1) {
    invariant(map.variant === undefined);
    map.layoutVersion = 2;
    map.variant = variantFor(s.rng.seed[0]);
  } else invariant(map.layoutVersion === 2 && map.variant === variantFor(s.rng.seed[0]));
  for (let i = 1; i < owned.length; i++)
    invariant(
      frontier(
        i < (s.world.completedExpansions.grand_opening?.assets.owned.length ?? 13)
          ? familyMap
          : district('growing', 'farm_home', map.variant!),
        owned.slice(0, i),
      ).has(owned[i]!),
    );
  const tier = balance.storeTiers[s.store.tier - 1]!;
  if (!s.family) {
    invariant(
      s.fields.length === 1 &&
        !s.fields[0]!.building &&
        map.placements[firstPlot] === fieldId &&
        s.store.tier === 1 &&
        s.world.layoutRevision === BigInt(owned.length - 1),
    );
  }
  const placements = Object.values(map.placements);
  const ids = new Set(s.fields.map((f) => f.id));
  invariant(
    new Set(placements).size === placements.length &&
      placements.every(
        (v) => ids.has(v) || !!s.operations?.units.some((u) => animal(u.kind) && u.id === v),
      ) &&
      Object.keys(map.placements).every((k) => owned.includes(k)),
  );
  invariant(s.rng.allocator.draws === 12n + 4n * (BigInt(s.fields.length) + (s.mega?.sequence ?? 0n)));
  invariant(!s.grants.golden || owned.length >= 2);
  const cycles = new Set<string>(),
    blocked = new Map<string, string>();
  for (const type of ['field', 'orchard'])
    invariant(s.fields.filter((f) => (f.building ?? 'field') === type).length <= owned.length);
  for (const [i, field] of s.fields.entries()) {
    const c = field.crop;
    invariant(
      field.id === (i === 0 ? fieldId : entityId(BigInt(i + 3))) &&
        field.level === 1n &&
        field.rng.draws >= 12n,
    );
    if (i === 0) invariant((field.building ?? 'field') === 'field');
    else invariant(!!field.building);
    if (field.harvestedCycle) {
      const prior = field.harvestedCycle;
      invariant(/^cycle:[1-9][0-9]*$/.test(prior) && BigInt(prior.slice(6)) <= h.sequence && !!s.collection);
      if (c.kind !== 'empty')
        invariant(
          c.kind === 'output_blocked'
            ? c.cycleId === prior
            : /^cycle:[1-9][0-9]*$/.test(c.cycleId) && BigInt(c.cycleId.slice(6)) > BigInt(prior.slice(6)),
        );
    }
    if (c.kind === 'empty') continue;
    invariant(
      placements.includes(field.id) &&
        /^cycle:[1-9][0-9]*$/.test(c.cycleId) &&
        BigInt(c.cycleId.slice(6)) <= h.sequence &&
        !cycles.has(c.cycleId),
    );
    if (!s.family) invariant(c.cycleId === 'cycle:' + h.sequence);
    cycles.add(c.cycleId);
    const cropId = c.cropId ?? starter.id,
      config = getCrop(cropId),
      copies = fragments(s, cropId);
    invariant(gate(s, cropId) && copies !== undefined && config.perennial === (field.building === 'orchard'));
    if (c.kind === 'output_blocked') {
      blocked.set(c.cycleId, cropId);
      const pending = l.stacks.reduce(
        (n, i) => n + (i.place === 'field.pendingOutput' && i.owner === c.cycleId ? i.qty : 0n),
        0n,
      );
      invariant(
        pending > 0n && pending <= BigInt(config.baseYield + Math.max(1, Math.floor(config.baseYield / 4))),
      );
      continue;
    }
    const level = c.seedSource === 'book' ? seedLevel(copies!) : 1;
    if (!c.snapshot) invariant(c.cropId === starter.id && !s.family);
    c.snapshot ??= { seedLevel: level, fieldLevel: field.level };
    if (c.kind === 'growing' && c.watered) invariant(c.progressQ >= c.requiredQ / 10n);
    invariant(
      c.snapshot.fieldLevel === field.level &&
        c.snapshot.seedLevel <= level &&
        c.requiredQ === workAtLevel(c.snapshot.seedLevel, config.cycleSeconds) &&
        c.yieldSnapshot === BigInt(config.baseYield) &&
        (c.kind === 'ripe' || c.progressQ < c.requiredQ),
    );
  }
  invariant(
    s.store.serviceQ < (s.store.market ? serviceDen : serviceRate(s.store.tier, 10000).unit) &&
      s.store.footprint.every((n, i) => tier.footprint[i] === n) &&
      l.capacity === BigInt(balance.starting.storageCapacity) * 2n ** BigInt(s.family?.warehouse ?? 0) &&
      l.shelfCapacity === BigInt(tier.shelfCapacity),
  );
  invariant(warehouseUsed(l) <= l.capacity && count(l, 'store.shelf') <= l.shelfCapacity);
  try {
    validateRush(s);
    validateMega(s);
  } catch {
    throw new SaveInputError('Check the Shopping Rush report and Mega crop history in this save.');
  }
  validateFamily(s);
  const grant = s.family?.appleGrant;
  if (grant)
    invariant(
      !!s.family?.appleGift &&
        grant.at <= h.simulatedThroughUtc &&
        (grant.via === 'counter' ||
          (grant.via === 'truck:' + periodAt(grant.at) && grant.at % 300000 < 90000)),
    );
  const truck = s.truck;
  if (truck) {
    const expected = manifest(s.rng.seed, periodAt(h.simulatedThroughUtc));
    invariant(
      !!s.family &&
        truck.id === expected.id &&
        truck.offers.join() === expected.offers.join() &&
        new Set(truck.bought).size === truck.bought.length &&
        truck.bought.every((id) => truck.offers.includes(id) && !!truck.totals[id]),
    );
    const buys = s.receipts.filter((r) => r.events[0]!.type === 'BuyTruckOffer');
    invariant(
      new Set(buys.map((r) => periodAt(r.appliedAtUtc) + '/' + r.events[0]!.targetId)).size === buys.length,
    );
    for (const item of supplies) {
      const n = buys.filter((r) => r.events[0]!.targetId === item.id);
      const total = truck.totals[item.id] ?? 0n;
      invariant(s.receipts.length === 512 ? total >= BigInt(n.length) : total === BigInt(n.length));
      if (truck.bought.includes(item.id) && s.receipts.length < 512)
        invariant(n.some((r) => periodAt(r.appliedAtUtc) === periodAt(h.simulatedThroughUtc)));
    }
  }
  const journal = s.collection;
  const validCycle = (id: string) => /^cycle:[1-9][0-9]*$/.test(id) && BigInt(id.slice(6)) <= h.sequence;
  const checkFind = (item: Find) => {
    const [min, max] = gramRange(
      item.sku,
      sizes.find((r) => r[0] === item.size)!,
    );
    invariant(
      validCycle(item.id) &&
        !!item.source &&
        ids.has(item.source.field) &&
        item.source.at <= h.simulatedThroughUtc &&
        item.grams >= min &&
        item.grams <= max &&
        item.grams <= s.stats.maxGrams &&
        !item.pile &&
        item.golden === (item.mutation === 'golden'),
    );
  };
  if (journal) {
    const sales = s.receipts.filter((r) => r.events[0]!.type === 'SellSpecimen');
    let retained = 0n;
    for (const r of sales) {
      try {
        const fields = Object.fromEntries(JSON.parse(r.intentKey!));
        const parts = fields.quote.split(':');
        retained += BigInt(parts.at(-1)) * r.events[0]!.qty;
      } catch {
        invariant(false);
      }
    }
    invariant(s.receipts.length === 512 ? retained <= journal.revenue : retained === journal.revenue);
    invariant(BigInt(journal.records.length) === (journal.breaks < 100n ? journal.breaks : 100n));
    let total = Object.values(journal.unweighed).reduce((a, b) => a + b, 0n);
    for (const [key, entry] of Object.entries(journal.entries)) {
      checkFind(entry.first);
      checkFind(entry.best);
      invariant(
        keyFor(entry.first.sku, entry.first) === key &&
          keyFor(entry.best.sku, entry.best) === key &&
          entry.best.grams >= entry.first.grams,
      );
      total += entry.count;
    }
    invariant(
      total <= s.stats.harvested && new Set(journal.latest.map((r) => r.id)).size === journal.latest.length,
    );
    for (const row of [...journal.records, ...journal.latest]) {
      checkFind(row);
      invariant((journal.entries[keyFor(row.sku, row)]?.best.grams ?? 0) >= row.grams);
    }
    for (const row of journal.latest) {
      invariant(
        row.record === row.grams > row.previous &&
          (row.outcome !== 'giant' || row.size === 'giant') &&
          (row.outcome !== 'golden' || row.golden) &&
          (row.outcome === 'double') === row.double &&
          row.cursor <= s.fields.find((f) => f.id === row.source!.field)!.rng.draws &&
          (!row.tutorial || (row.sku === 'carrot' && row.outcome === 'golden' && !s.grants.golden)) &&
          (row.outcome === 'secret'
            ? row.seed === 'galaxy_fruit' && !!s.seedBook.galaxyCopies
            : row.outcome === 'seed'
              ? fragments(s, row.seed) !== undefined
              : !row.seed),
      );
    }
  }
  const p = s.press,
    bays = services(s),
    bayIds = s.store.market ? marketBays : familyBays;
  const o = s.operations;
  const units = o?.units ?? [];
  const machines = units.filter((u) => recipeFor(u.kind) && siteOf(s, u));
  invariant(bays.storeServiceLot === storeId && Object.keys(bays).length === (p ? 2 : 1) + machines.length);
  invariant(!s.automation.autoBuyFeed || !!o?.tools.includes('auto_feeder'));
  if (o) {
    invariant(
      !!s.family &&
        o.since <= h.simulatedThroughUtc &&
        h.simulatedThroughUtc - o.since < 60000 &&
        (!o.previous || o.previous.ms === 60000) &&
        o.hintAt <= h.simulatedThroughUtc &&
        o.startMade <= units.reduce((n, u) => n + u.made, 0n) &&
        o.startInput <= units.reduce((n, u) => n + u.used, 0n) &&
        o.budget.hour <= tickHour(s) &&
        o.budget.spent <= s.wallet.lifetimeSpending,
    );
    invariant(
      o.startIncome <= s.wallet.lifetimeRetailRevenue &&
        o.startCost <= s.wallet.lifetimeSpending &&
        o.startHarvest <= s.stats.harvested &&
        o.startSold <= s.stats.sold &&
        o.startUsed <= l.capacity,
    );
    invariant(!o.delivered || (offered(s) && !o.saveCarrots && !cargo(s)));
    invariant(o.kit === (o.delivered && !units.some((u) => u.kind === 'chicken')));
    invariant(new Set(o.tools).size === o.tools.length && new Set(o.priority).size === o.priority.length);
    invariant(!o.stock || o.tools.includes('auto_stocker'));
    let investment = 0n;
    for (const tool of o.tools) {
      invariant(
        unlocked(s, tool) ||
          (tool === 'auto_feeder' && o.tools.includes('auto_stocker') && units.some((u) => animal(u.kind))),
      );
      investment += BigInt(balance.automation.find((t) => t.id === tool)!.price);
    }
    for (const [key, policy] of Object.entries(o.fields)) {
      const field = s.fields.find((f) => f.id === key);
      invariant(
        !!field &&
          placements.includes(key) &&
          (!policy.harvest || o.tools.includes('harvester')) &&
          (!policy.water || o.tools.includes('sprinkler')) &&
          (!policy.plant ||
            (o.tools.includes('auto_planter') &&
              gate(s, policy.plant) &&
              getCrop(policy.plant).perennial === (field.building === 'orchard'))),
      );
    }
    for (const [index, u] of units.entries()) {
      const a = animal(u.kind),
        r = recipeFor(u.kind),
        site = siteOf(s, u),
        b = u.batch;
      invariant(u.id === 'producer:' + (index + 1) && unlocked(s, u.kind) && !!(a || r));
      invariant(site ? (a ? owned : bayIds).includes(site) : !u.enabled && !u.repeat && !b && !u.pending);
      invariant(
        u.starts === u.completed + BigInt(!!b) &&
          (!u.pending ||
            (!b &&
              u.completed > 0n &&
              u.pending === u.id + ':' + u.starts &&
              l.stacks.some((i) => i.owner === u.pending && i.place.endsWith('pendingOutput')))),
      );
      invariant(
        u.level <= 1 + Number(h.revision) &&
          u.level <= 1000 + 100 * (s.wallet.lifetimeSpending + 1n).toString(2).length &&
          u.limit <= levelStats(u.level).capacity,
      );
      const base = (a ?? r)!.buildPrice;
      investment += BigInt(base);
      for (let i = 1; i < u.level; i++) {
        investment += (levelStats(i).cost * BigInt(base) + 1499n) / 1500n;
        invariant(investment <= s.wallet.lifetimeSpending + 1500n);
      }
      for (let i = 1; i <= u.habitat; i++) investment += BigInt(Math.ceil((base * i * i) / 4));
      if (a)
        invariant(
          (!u.repeat || o.tools.includes('auto_feeder')) &&
            u.used >= u.starts * BigInt(a.feedQuantity) &&
            u.made >= u.completed * BigInt(a.baseYield),
        );
      if (r)
        invariant(
          !u.habitat &&
            !u.premium &&
            u.used === (u.made + (b?.output ?? 0n)) * r.amount &&
            u.made >= u.completed,
        );
      if (b) {
        invariant(
          !u.pending &&
            b.id === u.id + ':' + u.starts &&
            b.progressQ < b.requiredQ &&
            b.quantity <= levelStats(u.level).capacity,
        );
        if (r)
          invariant(
            b.recipe === r.id &&
              b.input === r.input &&
              b.requiredQ === r.requiredQ &&
              b.consumed === b.quantity * r.amount &&
              b.output === b.quantity &&
              !b.premium &&
              !b.habitat &&
              !b.mastery,
          );
        if (a)
          invariant(
            b.recipe === a.product &&
              b.input === a.feed &&
              b.requiredQ === workForDuration(a.cycleSeconds * 1000) &&
              b.habitat <= u.habitat &&
              b.mastery <= mastery(o.xp[u.kind] ?? 0n) &&
              b.consumed === b.quantity * BigInt(a.feedQuantity) * (b.premium ? 2n : 1n) &&
              b.output === animalYield(a.baseYield, b.quantity, b.premium, b.habitat, b.mastery),
          );
      }
    }
    for (const row of species) {
      const completed = units.filter((u) => u.kind === row.id).reduce((n, u) => n + u.completed, 0n);
      const earned = o.xp[row.id] ?? 0n;
      invariant(earned >= completed * 11n && earned <= completed * 110n);
    }
    if (o.delivered && !o.kit) investment -= BigInt(animal('chicken')!.buildPrice);
    invariant(investment === o.investment);
  }

  if (p) {
    invariant(bayIds.some((k) => bays[k] === p.id));
    invariant(p.supplied <= 3n);
    invariant(
      l.stacks.filter((i) => i.place === 'machine.pendingOutput' && i.owner === p.pending).length ===
        Number(!!p.pending),
    );
    const held = l.stacks.find((i) => i.place === 'warehouse.reserved' && i.owner === p.id)?.qty ?? 0n;
    invariant(held === 0n || (held === juice.apples && !p.batch && !p.pending));
    const b = p.batch;
    if (b)
      invariant(
        !p.pending &&
          b.apples === juice.apples &&
          b.output === juice.output &&
          b.requiredQ === juice.requiredQ &&
          b.progressQ < b.requiredQ,
      );
  }
  invariant(new Set(s.orders.map((o) => o.id)).size === s.orders.length);
  const samples = new Set<string>();
  for (const item of l.stacks) {
    const { sample, place, owner } = item;
    if (!familyCrops.some((c) => c === item.sku)) invariant(!sample);
    if (owner === restaurant && ['order.escrow', 'reclaim.pending'].includes(place)) {
      invariant(
        !!o &&
          offered(s) &&
          !sample &&
          item.sku === 'carrot' &&
          item.qty < 8n &&
          (!o?.delivered || place === 'reclaim.pending'),
      );
      continue;
    }
    const producer = units.find((u) => u.pending === owner);
    if (producer && place.endsWith('pendingOutput')) {
      const pen = animal(producer.kind);
      invariant(
        !sample &&
          item.sku === (pen?.product ?? recipeFor(producer.kind)?.id) &&
          place === (pen ? 'animal.pendingOutput' : 'machine.pendingOutput') &&
          item.qty <= producer.made,
      );
      continue;
    }
    const machine = machines.find((u) => u.id === owner);
    if (place === 'warehouse.reserved' && machine) {
      const r = recipeFor(machine.kind)!;
      invariant(
        machine.enabled &&
          !sample &&
          item.sku === r.input &&
          item.qty % r.amount === 0n &&
          item.qty <= r.amount * capacity(machine) * BigInt(machine.reserve),
      );
      continue;
    }

    if (place === 'machine.pendingOutput') {
      invariant(!!p?.pending && item.sku === 'apple_juice' && owner === p?.pending);
      continue;
    }
    if (place === 'warehouse.reserved' && owner === juiceOwner) {
      invariant(!!grant && item.sku === 'apple' && !sample && item.qty === 3n);
      continue;
    }
    if (place === 'warehouse.reserved' && owner === p?.id) {
      invariant(item.sku === 'apple' && !sample);
      continue;
    }
    if (sample) {
      if (!sample.source && !sample.pile) invariant(!sample.mutation && sample.grams <= 25000);
      invariant(
        (sample.pile
          ? /^pile:cycle:[1-9][0-9]*(:[1-9][0-9]*)?$/.test(sample.id)
          : item.qty === 1n && validCycle(sample.id)) &&
          !samples.has(sample.id) &&
          (sample.size !== 'normal' || sample.double || trait(sample) !== 'none'),
      );
      if (sample.source) {
        checkFind({ ...sample, sku: item.sku });
        invariant(!!journal?.entries[keyFor(item.sku, sample)]);
      }
      if (sample.pile) {
        const a = sample.pile;
        const [low, high] = gramRange(
          item.sku,
          sizes.find((r) => r[0] === sample.size)!,
        );
        invariant(
          !sample.source &&
            !sample.pinned &&
            a.min >= low &&
            a.min <= a.max &&
            a.max <= high &&
            a.max === sample.grams &&
            [a.first, a.last, a.best].every(validCycle) &&
            !!journal?.entries[keyFor(item.sku, sample)],
        );
      }
      if (sample.pinned)
        invariant(
          ['collection.protected', 'warehouse.locked', 'collection.showcase', 'reclaim.pending'].includes(
            place,
          ),
        );
      samples.add(sample.id);
    }
    switch (place) {
      case 'warehouse.free':
        invariant(owner === '');
        break;
      case 'warehouse.locked':
        invariant(owner === 'player');
        break;
      case 'warehouse.reserved':
        invariant(s.orders.some((o) => o.id === owner && o.sku === item.sku));
        break;
      case 'collection.showcase':
        invariant(!!sample?.pinned && owner === sample.id);
        break;
      case 'reclaim.pending':
        invariant(!!sample && owner === 'player');
        break;
      case 'collection.protected':
        invariant(!!sample && owner === sample.id);
        break;
      case 'store.shelf':
        invariant(owner === storeId);
        break;
      case 'field.pendingOutput':
        invariant(blocked.get(owner) === item.sku);
        break;
      case 'order.escrow':
        invariant(s.orders.some((o) => o.id === owner && o.sku === item.sku));
        break;
      default:
        invariant(false);
    }
  }
  for (const order of s.orders) {
    const held = l.stacks.reduce(
      (n, i) => n + (i.place === 'order.escrow' && i.owner === order.id ? i.qty : 0n),
      0n,
    );
    invariant(held <= order.quota);
    if (order.terms) {
      const t = order.terms;
      invariant((t.status === 'Ready') === (held === order.quota));
      invariant(
        t.sourceId === storeId ||
          t.sourceId === s.press?.id ||
          s.fields.some((f) => f.id === t.sourceId) ||
          units.some((u) => u.id === t.sourceId),
      );
    }
  }
  const w = s.wallet;
  // Prior versions may also have spent coins on consumable seeds.
  let minimum = staffCost + (s.family?.chest.spent ?? 0n) + (o?.investment ?? 0n);
  for (let i = 1; i < owned.length; i++) minimum += BigInt(balance.land.homePriceByOrdinal[i]!);
  for (let i = 1; i < s.store.tier; i++) minimum += BigInt(balance.storeTiers[i]!.price);
  for (const item of supplies) {
    const packs = truck?.totals[item.id] ?? 0n;
    const pack = truckPack(item.id);
    const regular = purchasedQuantity(s, item.id) - packs * BigInt(pack.units);
    invariant(regular >= (s.family?.purchased[item.id] ?? 0n));
    minimum += regular * BigInt(item.price) + packs * BigInt(pack.price);
  }
  for (let i = 0; i < (s.family?.warehouse ?? 0); i++) {
    minimum += warehouseCost(i);
    invariant(minimum <= w.lifetimeSpending);
  }
  invariant(minimum <= w.lifetimeSpending);
  const sales = s.store.sales ?? [];
  let sequence = s.stats.sold - BigInt(sales.length),
    previousTime = -1,
    revenue = megaTotals(s).revenue + (journal?.revenue ?? 0n);
  invariant(sequence >= 0n);
  for (const sale of sales) {
    invariant(
      sale.eventId === 'retail:' + ++sequence &&
        sale.sourceOperationId === sale.eventId &&
        sale.occurredAtUtc > previousTime &&
        sale.occurredAtUtc <= h.simulatedThroughUtc &&
        sale.qty === 1n &&
        sale.total === sale.unitPrice &&
        (sale.period === 'base'
          ? (sale.demandBps ?? 10000) === 10000
          : sale.period === String(periodAt(sale.occurredAtUtc)) && sale.demandBps !== undefined) &&
        (periodAt(sale.occurredAtUtc) !== s.family?.period ||
          (sale.demandBps ?? 10000) === (s.family.demand[sale.sku] ?? 10000)) &&
        (!sale.masteryBps || animalValue(s, sale.sku) === sale.masteryBps) &&
        sale.unitPrice === retailPrice(sale.sku, sale.multiplier, sale.demandBps ?? 10000, sale.masteryBps) &&
        sizes.some((row) =>
          Object.values(mutations).some((f) => [1, 2].some((d) => row[4] * f * d === sale.multiplier)),
        ),
    );
    previousTime = sale.occurredAtUtc;
    revenue += sale.total;
  }
  invariant(
    revenue <= w.lifetimeRetailRevenue &&
      (BigInt(sales.length) !== s.stats.sold || revenue === w.lifetimeRetailRevenue),
  );
  invariant(
    w.coins + w.lifetimeSpending === w.lifetimeRetailRevenue + w.lifetimeGiftCoins + w.lifetimeExportRevenue,
  );
  invariant(new Set(s.receipts.map((r) => r.commandId)).size === s.receipts.length);
  let prev = 0n;
  for (const r of s.receipts) {
    const e = r.events[0]!;
    invariant(
      r.revision > prev &&
        r.revision <= h.revision &&
        r.appliedAtUtc <= h.simulatedThroughUtc &&
        r.receiptId === 'receipt:' + r.commandId &&
        e.sourceOperationId === r.commandId &&
        e.eventId === 'command:' + r.commandId &&
        e.occurredAtUtc === r.appliedAtUtc &&
        validTarget(s, r, ids),
    );
    prev = r.revision;
  }
  return s;
}

export function importSave(text: string): GameState {
  if (typeof text !== 'string' || new TextEncoder().encode(text).length > maxBytes)
    throw new SaveInputError('Choose a save file smaller than or equal to 16 MiB.');
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new SaveInputError('Invalid JSON. Choose a valid farm export.');
  }
  if (
    typeof parsed === 'object' &&
    parsed &&
    'schemaVersion' in parsed &&
    typeof parsed.schemaVersion === 'number' &&
    parsed.schemaVersion > schemaVersion
  )
    throw new FutureSaveError('This save requires a newer version. Keep the original file.');
  const result = schema.safeParse(parsed);
  if (result.success) return validate(result.data.save);
  const v4 = schemaFour.safeParse(parsed);
  if (v4.success) return validate(v4.data.save);
  const v3 = schemaThree.safeParse(parsed);
  const prior = v3.success ? v3 : schemaTwo.safeParse(parsed);
  const older = prior.success ? prior : schemaOne.safeParse(parsed);
  if (older.success) {
    const s = older.data.save;
    if ((s.family?.sold.apple ?? 0n) >= 5n && s.family) s.family.eligible.strawberry ??= s.stats.sold;
    return validate(s);
  }
  const old = legacy.safeParse(parsed);
  if (!old.success) throw new SaveInputError('Unsupported or damaged save. Choose another export.');
  const s = old.data.save;
  invariant(s.grants['grant.initial_carrot_seed'] === (s.header.sequence === 0n));
  const active = s.fields[0]!.crop;
  invariant(!('seedSource' in active) || (active.seedSource !== 'book' && !active.snapshot));
  invariant(!s.press && !('watered' in active) && (active.kind !== 'output_blocked' || !active.cropId));
  invariant(
    s.receipts.every(
      (r) =>
        !r.events[0]!.sku &&
        ['Plant', 'Harvest', 'CollectPending', 'StockShelf', 'PurchasePlot'].includes(r.events[0]!.type),
    ),
  );
  const { carrotSeeds, galaxySeeds, ...stats } = s.stats;
  return validate({
    ...s,
    seedBook: { starter: 'carrot', carrotDuplicates: carrotSeeds, galaxyCopies: galaxySeeds },
    automation: { autoBuyFeed: s.automation.autoBuyFeed },
    grants: { golden: s.grants.golden },
    stats,
  });
}
export function exportSave(save: GameState, exportedAtUtc: number) {
  const text = JSON.stringify(
    {
      format,
      schemaVersion,
      contentVersion: CONTENT_VERSION,
      balanceVersion: BALANCE_VERSION,
      rngVersion: RNG_VERSION,
      exportedAtUtc,
      save,
    },
    (_, v: unknown) => (typeof v === 'bigint' ? encodeInteger(v) : v),
  );
  importSave(text);
  return text;
}
