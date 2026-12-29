import { familyBays, pressId } from '../content/slices/familySlice';
import { juice } from '../content/recipes';
import { familyMap, frontier, variantFor } from '../content/world';
import { z } from 'zod';
import { balance } from '../content/catalog';
import { family, sizes, stand, starter, storeLot } from '../content/foundation';
import { CONTENT_VERSION, BALANCE_VERSION } from '../core/identity';
import { cycleId } from '../core/ids';
import { decodeInteger, encodeInteger } from '../core/numeric';
import { RNG_VERSION } from '../core/rng';
import { workAtLevel, seedLevel } from '../sim/seeds';
import { count, locations, warehouseUsed } from '../sim/inventory';
import { fieldId, firstPlot, storeId } from '../sim/newGame';
import { serviceUnit, receiptLimit } from '../sim/retail';
import { commandTypes, type GameState } from '../sim/state';

export const maxBytes = 16 * 1024 * 1024;
export const schemaVersion = 1;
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
const sku = z.literal(starter.id);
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
  record({ kind: z.literal('ripe'), ...base, lootTableSnapshotId: z.literal('clear') }),
  record({ kind: z.literal('output_blocked'), cycleId: id }),
]);
const sample = record({
  id,
  size: z.enum(sizes.map((r) => r[0])),
  grams: uint.min(1).max(25000),
  golden: z.boolean(),
  double: z.boolean(),
});
const event = record({
  eventId: z.string().max(150),
  sourceOperationId: id,
  occurredAtUtc: utc,
  type: z.enum(commandTypes),
  targetId: id,
  qty: positive,
});
const receipt = record({
  commandId: id,
  receiptId: z.string().max(150),
  revision: positive,
  appliedAtUtc: utc,
  events: z.array(event).length(1),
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
  placements: record({ [firstPlot]: z.literal(fieldId) }),
  serviceBayAssignments: z.record(z.string(), id),
});
const schema = record({
  format: z.literal(format),
  schemaVersion: z.literal(schemaVersion),
  contentVersion: z.literal(CONTENT_VERSION),
  balanceVersion: z.literal(BALANCE_VERSION),
  rngVersion: z.literal(RNG_VERSION),
  exportedAtUtc: utc,
  save: record({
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
      capacity: big,
      shelfCapacity: big,
      stacks: z
        .array(
          record({
            sku: z.union([sku, z.literal('apple'), z.literal('apple_juice')]),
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
    fields: z.array(record({ id: z.literal(fieldId), level: positive, rng: stream, crop })).length(1),
    store: record({
      id: z.literal(storeId),
      tier: z.literal(stand.tier),
      serviceQ: big,
      sales: z
        .array(
          record({
            eventId: z.string().max(4104),
            sourceOperationId: z.string().max(4104),
            type: z.literal('RetailSaleRecorded'),
            occurredAtUtc: utc,
            targetId: z.literal(storeId),
            sku: z.union([sku, z.literal('apple'), z.literal('apple_juice')]),
            qty: positive,
            unitPrice: positive,
            multiplier: uint.positive(),
            total: positive,
            period: z.literal('base'),
          }),
        )
        .min(1)
        .max(receiptLimit)
        .optional(),
      lot: same(storeLot),
      footprint: same(stand.footprint),
    }),
    employees: z.array(z.never()).max(0),
    automation: record({ autoBuyFeed: z.literal(false) }),
    seedBook: record({ starter: z.literal('carrot'), carrotDuplicates: big, galaxyCopies: big }),
    grants: record({ golden: z.boolean() }),
    stats: record({
      harvested: big,
      sold: big,
      maxGrams: uint.max(25000),
      masteryXp: big,
    }),
    orders: z.array(record({ id, sku, quota: positive })).max(32),
    rng: record({ seed: words, allocator: stream }),
    receipts: z.array(receipt).max(512),
  }),
});

// Schema 1 stays in the same preview DB. Parse the exact former envelope
// before translating unspent items. A paid in-flight cycle keeps its old work.
const prior = schema.shape.save.shape;
const legacy = schema.extend({
  contentVersion: z.literal('3.0.0'),
  save: schema.shape.save.omit({ seedBook: true }).extend({
    store: prior.store.omit({ sales: true }),
    automation: prior.automation.extend({ autoBuySeeds: z.literal(false) }),
    grants: prior.grants.extend({ 'grant.initial_carrot_seed': z.boolean() }),
    stats: prior.stats.extend({ carrotSeeds: big, galaxySeeds: big }),
  }),
});

function invariant(valid: boolean) {
  if (!valid) throw new SaveInputError('The save contains inconsistent ownership or quantities.');
}
function validate(s: GameState) {
  const h = s.header,
    map = s.world.maps.farm_home!,
    l = s.inventory;
  const owned = map.ownedPlotIds;
  invariant(
    map.layoutRevision === s.world.layoutRevision && s.world.layoutRevision === BigInt(owned.length - 1),
  );
  invariant(owned[0] === firstPlot && new Set(owned).size === owned.length);
  if (map.layoutVersion === 1) {
    invariant(map.variant === undefined);
    map.layoutVersion = 2;
    map.variant = variantFor(s.rng.seed[0]);
  } else invariant(map.layoutVersion === 2 && map.variant === variantFor(s.rng.seed[0]));
  for (let i = 1; i < owned.length; i++) invariant(frontier(familyMap, owned.slice(0, i)).has(owned[i]!));
  const field = s.fields[0]!,
    c = field.crop;
  invariant(field.level === 1n && s.rng.allocator.draws === 16n && field.rng.draws >= 12n);
  invariant(!s.grants.golden || owned.length >= 2);
  if (c.kind !== 'empty') invariant(h.sequence > 0n && c.cycleId === cycleId(h.sequence));
  if (c.kind === 'growing' || c.kind === 'ripe') {
    const level = c.seedSource === 'book' ? seedLevel(s.seedBook.carrotDuplicates) : 1;
    // Earlier previews never awarded a duplicate during growth. Paid work is always level one.
    c.snapshot ??= { seedLevel: level, fieldLevel: field.level };
    if (c.kind === 'growing' && c.watered) invariant(c.progressQ >= c.requiredQ / 10n);
    invariant(c.snapshot.fieldLevel === field.level && c.snapshot.seedLevel <= level);
    invariant(
      c.requiredQ === workAtLevel(c.snapshot.seedLevel) &&
        c.yieldSnapshot === BigInt(starter.baseYield) &&
        (c.kind === 'ripe' || c.progressQ < c.requiredQ),
    );
  }
  invariant(
    s.store.serviceQ < serviceUnit &&
      l.capacity === BigInt(balance.starting.storageCapacity) &&
      l.shelfCapacity === BigInt(stand.shelfCapacity),
  );
  invariant(warehouseUsed(l) <= l.capacity && count(l, 'store.shelf') <= l.shelfCapacity);
  invariant(count(l, undefined, starter.id) + s.stats.sold === s.stats.harvested);
  const p = s.press,
    bays = map.serviceBayAssignments;
  invariant(bays.storeServiceLot === storeId && Object.keys(bays).length === (p ? 2 : 1));
  if (p) {
    invariant(familyBays.some((k) => bays[k] === p.id));
    invariant(p.supplied <= 3n && count(l, undefined, 'apple') + juice.apples * p.batches === p.supplied);
    invariant(count(l, undefined, 'apple_juice') + BigInt(!!p.batch) === p.batches);
    invariant(count(l, 'machine.pendingOutput') === BigInt(!!p.pending));
    const held = count(l, 'warehouse.reserved', 'apple');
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
  } else invariant(count(l) === count(l, undefined, starter.id));
  const pending = count(l, 'field.pendingOutput');
  invariant((c.kind === 'output_blocked') === pending > 0n && pending <= BigInt(starter.baseYield + 1));
  invariant(new Set(s.orders.map((o) => o.id)).size === s.orders.length);
  const samples = new Set<string>();
  for (const item of l.stacks) {
    const { sample, place, owner } = item;
    if (item.sku !== starter.id) {
      invariant(
        !!p &&
          !sample &&
          ((place === 'warehouse.free' && !owner) ||
            (item.sku === 'apple' && place === 'warehouse.reserved' && owner === p?.id) ||
            (item.sku === 'apple_juice' && place === 'machine.pendingOutput' && owner === p?.pending)),
      );
      continue;
    }
    if (sample) {
      invariant(
        item.qty === 1n &&
          /^cycle:[1-9][0-9]*$/.test(sample.id) &&
          BigInt(sample.id.slice(6)) <= h.sequence &&
          !samples.has(sample.id) &&
          (sample.size !== 'normal' || sample.double || sample.golden),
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
      case 'collection.protected':
        invariant(!!sample && owner === sample.id);
        break;
      case 'store.shelf':
        invariant(owner === storeId);
        break;
      case 'field.pendingOutput':
        invariant(c.kind === 'output_blocked' && owner === c.cycleId);
        break;
      case 'order.escrow':
        invariant(s.orders.some((o) => o.id === owner && o.sku === item.sku));
        break;
      default:
        invariant(false);
    }
  }
  for (const order of s.orders)
    invariant(
      l.stacks.reduce((n, i) => n + (i.place === 'order.escrow' && i.owner === order.id ? i.qty : 0n), 0n) <=
        order.quota,
    );
  const w = s.wallet;
  const sales = s.store.sales ?? [];
  let sequence = s.stats.sold - BigInt(sales.length),
    previousTime = -1,
    revenue = 0n;
  invariant(sequence >= 0n);
  for (const sale of sales) {
    invariant(
      sale.eventId === 'retail:' + ++sequence &&
        sale.sourceOperationId === sale.eventId &&
        sale.occurredAtUtc > previousTime &&
        sale.occurredAtUtc <= h.simulatedThroughUtc &&
        sale.qty === 1n &&
        sale.total === sale.unitPrice &&
        sale.unitPrice === BigInt(starter.salePrice) * BigInt(sale.multiplier) &&
        sizes.some((row) => [1, 2, 3, 6].some((f) => row[4] * f === sale.multiplier)),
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
        (e.type === 'PurchasePlot'
          ? owned.includes(e.targetId)
          : e.type === 'ReserveJuicer' || e.type === 'StartJuicer'
            ? e.targetId === p?.id && e.qty === juice.apples
            : e.targetId === (e.type === 'StockShelf' ? storeId : fieldId)),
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
  const old = legacy.safeParse(parsed);
  if (!old.success) throw new SaveInputError('Unsupported or damaged save. Choose another export.');
  const s = old.data.save;
  invariant(s.grants['grant.initial_carrot_seed'] === (s.header.sequence === 0n));
  const active = s.fields[0]!.crop;
  invariant(!('seedSource' in active) || (active.seedSource !== 'book' && !active.snapshot));
  invariant(!s.press && !('watered' in active));
  invariant(
    !s.receipts.some((r) =>
      ['CancelCrop', 'WaterField', 'ReserveJuicer', 'StartJuicer'].includes(r.events[0]!.type),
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
