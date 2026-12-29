import { BALANCE_VERSION, CONTENT_VERSION, isBusinessStage, isMapId } from '../core/identity';
import type { ContentDiagnostic, ContentPack } from './schema';

const BALANCE_FILE = 'docs/economy/web-balance-v3.json';
const BINDINGS_FILE = 'src/content/catalog.ts';
const ASSETS_FILE = 'references/assets/manifest.v3.json';
const ID_PATTERN = /^[a-z][a-z0-9_]*$/;
const ASSET_PATTERN = /^[a-z][a-z0-9._-]+$/;

type Row = Record<string, unknown>;

function isRecord(value: unknown): value is Row {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isWhole(value: unknown): boolean {
  return typeof value === 'string'
    ? /^(0|[1-9]\d*)$/.test(value)
    : typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

export function formatContentDiagnostic(issue: ContentDiagnostic): string {
  return `${issue.file}/${issue.entityId}/${issue.field}: ${issue.message}`;
}

/** Pure validation runs in Node, workers or the app without DOM/Pixi/storage. */
export function validateContentPack(pack: ContentPack): ContentDiagnostic[] {
  const issues: ContentDiagnostic[] = [];
  const fail = (entityId: string, field: string, message: string, file = BALANCE_FILE): void => {
    issues.push({ file, entityId, field, message });
  };
  if (!isRecord(pack.balance)) {
    fail('catalog', 'balance', 'expected an object');
    return issues;
  }
  const source = pack.balance;
  if (source.balanceVersion !== BALANCE_VERSION) fail('catalog', 'balanceVersion', `expected ${BALANCE_VERSION}`);
  if (source.contentVersion !== CONTENT_VERSION) fail('catalog', 'contentVersion', `expected ${CONTENT_VERSION}`);

  // Every numeric scalar in this catalog denotes a nonnegative exact integer.
  const inspectNumbers = (value: unknown, path: string, entity: string): void => {
    if (typeof value === 'number' && (!Number.isSafeInteger(value) || value < 0)) {
      fail(entity, path, 'expected a nonnegative safe integer; use a decimal string for large amounts');
    } else if (Array.isArray(value)) {
      value.forEach((child: unknown, index) => inspectNumbers(child, `${path}[${index}]`, entity));
    } else if (isRecord(value)) {
      const nextEntity = typeof value.id === 'string' ? value.id : entity;
      Object.entries(value).forEach(([key, child]) => inspectNumbers(child, path ? `${path}.${key}` : key, nextEntity));
    }
  };
  inspectNumbers(source, '', 'catalog');

  const rows = (key: string): Row[] => {
    const entries = source[key];
    if (!Array.isArray(entries) || entries.length === 0) {
      fail('catalog', key, 'expected a nonempty catalog array');
      return [];
    }
    const seen = new Set<string>();
    const validRows: Row[] = [];
    entries.forEach((entry: unknown, index) => {
      if (!isRecord(entry)) {
        fail(`${key}[${index}]`, key, 'expected an object');
        return;
      }
      const id = entry.id;
      if (typeof id !== 'string' || !ID_PATTERN.test(id)) {
        fail(`${key}[${index}]`, 'id', 'expected a stable lowercase content ID');
      } else {
        if (seen.has(id)) fail(id, `${key}.id`, 'duplicate ID');
        seen.add(id);
      }
      validRows.push(entry);
    });
    return validRows;
  };
  const crops = rows('crops');
  const animals = rows('animals');
  const recipes = rows('recipes');
  const tiers = rows('storeTiers');
  const stages = rows('stages');
  const tools = rows('automation');
  const expansions = rows('expansions');
  const entityId = (row: Row): string => typeof row.id === 'string' ? row.id : '<invalid id>';

  const starting = source.starting;
  if (!isRecord(starting) || starting.starterChest !== 'carrot' || starting.storeTier !== 1)
    fail('starting', 'starterChest', 'expected permanent Carrot and Tier 1');
  if (!isRecord(source.seedChests) || source.seedChests.productionCost !== 0)
    fail('carrot', 'productionCost', 'planting must be free');
  const checkFirst = (rows: Row[], id: string, expected: Row) => {
    const row = rows.find((r) => r.id === id);
    for (const [key, value] of Object.entries(expected))
      if (row?.[key] !== value) fail(id, key, 'expected WEB 3.1.1 starter value ' + String(value));
  };
  checkFirst(crops, 'carrot', { unlock: 'initial', cycleSeconds: 15, baseYield: 4, salePrice: 40 });
  checkFirst(tiers, 'wood_crate', { tier: 1, name: 'Vegetable Stand', rateNum: 1, rateDen: 5, shelfCapacity: 10 });

  const amount = (row: Row, key: string, positive = false): void => {
    if (!isWhole(row[key])) fail(entityId(row), key, 'expected a nonnegative exact integer or decimal whole string');
    else if (positive && BigInt(row[key] as string | number) === 0n) fail(entityId(row), key, 'must be greater than zero');
  };
  const requiredText = (row: Row, key: string): void => {
    if (typeof row[key] !== 'string' || (row[key] as string).trim().length === 0) fail(entityId(row), key, 'expected nonempty text');
  };
  for (const row of [...crops, ...animals, ...recipes]) {
    amount(row, 'cycleSeconds', true);
    amount(row, 'salePrice', true);
    requiredText(row, 'unlock');
  }
  for (const row of crops) {
    amount(row, 'baseYield', true);
    if ('seedPrice' in row) fail(entityId(row), 'seedPrice', 'direct seed sales retired');
    if (!isRecord(source.seedChests) || !isRecord(source.seedChests.weights) || !Object.hasOwn(source.seedChests.weights, String(row.rarity))) fail(entityId(row), 'rarity', 'missing chest weight');
  }
  for (const row of animals) {
    amount(row, 'baseYield', true);
    amount(row, 'feedQuantity', true);
    amount(row, 'buildPrice', true);
    if (!['feed_basic', 'feed_flower'].includes(String(row.feed))) fail(entityId(row), 'feed', `unknown feed reference ${String(row.feed)}`);
  }

  const products = new Set<string>();
  for (const row of [...crops, ...animals, ...recipes]) {
    const id = animals.includes(row) ? row.product : row.id;
    if (typeof id !== 'string' || !ID_PATTERN.test(id)) fail(entityId(row), 'product', 'invalid product ID');
    else if (products.has(id)) fail(entityId(row), 'product', `duplicate product ID ${id}`);
    else products.add(id);
  }
  const recipeGraph = new Map<string, string[]>();
  const machineIds = new Set<string>();
  for (const row of recipes) {
    amount(row, 'buildPrice', true);
    const id = entityId(row);
    requiredText(row, 'machine');
    if (typeof row.machine === 'string') {
      if (machineIds.has(row.machine)) fail(id, 'machine', `duplicate machine ID ${row.machine}`);
      machineIds.add(row.machine);
    }
    if (!isRecord(row.inputs) || Object.keys(row.inputs).length === 0) {
      fail(id, 'inputs', 'recipe needs at least one source product');
      continue;
    }
    recipeGraph.set(id, Object.keys(row.inputs));
    Object.entries(row.inputs).forEach(([input, quantity]) => {
      if (!products.has(input)) fail(id, `inputs.${input}`, 'unknown product reference');
      if (!isWhole(quantity) || BigInt(quantity as string | number) === 0n) fail(id, `inputs.${input}`, 'input quantity must be a positive exact integer');
    });
  }
  const finished = new Set<string>();
  const visiting = new Set<string>();
  const visitRecipe = (id: string): void => {
    if (finished.has(id)) return;
    if (visiting.has(id)) { fail(id, 'inputs', 'recipe dependency cycle has no independent source'); return; }
    visiting.add(id);
    for (const input of recipeGraph.get(id) ?? []) if (recipeGraph.has(input)) visitRecipe(input);
    visiting.delete(id);
    finished.add(id);
  };
  recipeGraph.forEach((_inputs, id) => visitRecipe(id));

  for (const row of tiers) {
    for (const key of ['tier', 'shelfCapacity', 'rateNum', 'rateDen', 'shelfFixtures', 'checkoutLanes']) amount(row, key, true);
    for (const key of ['price', 'employeeCapacity', 'includedCrew']) amount(row, key);
    if (!isBusinessStage(row.stage)) fail(entityId(row), 'stage', 'unknown business stage');
    requiredText(row, 'name');
    requiredText(row, 'unlock');
  }
  for (const row of stages) {
    if (!isBusinessStage(row.id)) fail(entityId(row), 'id', 'unknown business stage');
    if (!Array.isArray(row.maps) || !row.maps.length) fail(entityId(row), 'maps', 'expected one or more map IDs');
    else row.maps.forEach((id: unknown, index) => { if (!isMapId(id)) fail(entityId(row), `maps[${index}]`, `unknown map reference ${String(id)}`); });
  }
  for (const row of tools) { amount(row, 'price', true); requiredText(row, 'unlock'); }
  for (const row of expansions) {
    amount(row, 'cost', true);
    amount(row, 'recognizedRevenue', true);
    amount(row, 'retailUnits');
    for (const key of ['from', 'to']) if (!isBusinessStage(row[key])) fail(entityId(row), key, 'unknown business stage');
    if (!isRecord(row.costBreakdown) || !Object.keys(row.costBreakdown).length) fail(entityId(row), 'costBreakdown', 'expected explicit expansion cost components');
    else Object.entries(row.costBreakdown).forEach(([key, value]) => {
      if (!isWhole(value)) fail(entityId(row), `costBreakdown.${key}`, 'expected a nonnegative exact amount');
    });
  }
  if (isRecord(source.animalVariant)) {
    const variant = source.animalVariant;
    if (!animals.some((row) => row.id === variant.species)) fail(entityId(variant), 'species', 'unknown animal reference');
    if (!products.has(String(variant.product))) fail(entityId(variant), 'product', 'unknown product reference');
    amount(variant, 'conversionPrice', true);
  } else fail('catalog', 'animalVariant', 'expected variant object');
  if (isRecord(source.starting)) {
    for (const key of ['cash', 'rp', 'storageCapacity']) amount({ ...source.starting, id: 'starting' }, key);
  } else fail('catalog', 'starting', 'expected initial content object');

  const wholeArray = (parent: unknown, field: string, label: string): void => {
    const values = isRecord(parent) ? parent[field] : undefined;
    if (!Array.isArray(values) || !values.length) fail(label, field, 'expected a nonempty amount array');
    else values.forEach((value: unknown, index) => {
      if (!isWhole(value)) fail(label, `${field}[${index}]`, 'expected a nonnegative exact amount');
    });
  };
  wholeArray(source.land, 'homePriceByOrdinal', 'land');
  wholeArray(source.land, 'ranchPriceByOrdinal', 'land');
  wholeArray(source.export, 'routeQ', 'export');
  if (!Array.isArray(source.fieldAnchors) || !source.fieldAnchors.length) fail('catalog', 'fieldAnchors', 'expected level anchor array');
  else source.fieldAnchors.forEach((entry: unknown, index) => {
    if (!isRecord(entry)) fail(`anchor[${index}]`, 'fieldAnchors', 'expected level anchor object');
    else for (const key of ['level', 'yield', 'nextLevelCost']) amount({ ...entry, id: `level_${String(entry.level)}` }, key, true);
  });
  if (isRecord(source.employee) && isRecord(source.employee.hirePrice)) {
    for (const [role, value] of Object.entries(source.employee.hirePrice)) {
      if (!isWhole(value) || BigInt(value as string | number) === 0n) fail(role, 'hirePrice', 'expected a positive exact amount');
    }
  } else fail('employee', 'hirePrice', 'expected role hire prices');
  if (isRecord(source.feed)) {
    for (const key of ['feed_basic', 'feed_flower']) amount({ ...source.feed, id: 'feed' }, key, true);
  } else fail('catalog', 'feed', 'expected feed price catalog');

  const assetIds = new Set<string>();
  if (!Array.isArray(pack.assetIds) || !pack.assetIds.length) fail('manifest', 'assetIds', 'expected a nonempty asset registry', ASSETS_FILE);
  else pack.assetIds.forEach((id: unknown, index) => {
    if (typeof id !== 'string' || !ASSET_PATTERN.test(id)) fail('manifest', `assetIds[${index}]`, 'invalid asset ID', ASSETS_FILE);
    else {
      if (assetIds.has(id)) fail(id, 'assetId', 'duplicate asset ID', ASSETS_FILE);
      assetIds.add(id);
    }
  });

  const bindingEntities = new Map<string, Set<string>>([
    ['crop', new Set(crops.map(entityId))], ['animal', new Set(animals.map(entityId))],
    ['recipe', new Set(recipes.map(entityId))], ['store', new Set(tiers.map(entityId))],
    ['tool', new Set(tools.map(entityId))], ['feed', new Set(['feed_basic', 'feed_flower', 'feed_premium'])],
    ['variant', new Set(isRecord(source.animalVariant) ? [entityId(source.animalVariant)] : [])],
  ]);
  const bindingKeys = new Set<string>();
  if (!Array.isArray(pack.bindings) || !pack.bindings.length) fail('catalog', 'bindings', 'expected a nonempty asset binding list', BINDINGS_FILE);
  else pack.bindings.forEach((binding: unknown, index) => {
    if (!isRecord(binding)) { fail(`binding[${index}]`, 'binding', 'expected an object', BINDINGS_FILE); return; }
    const id = typeof binding.entityId === 'string' ? binding.entityId : `<binding ${index}>`;
    const kind = String(binding.kind);
    if (!bindingEntities.get(kind)?.has(id)) fail(id, 'entityId', `unknown ${kind} content reference`, BINDINGS_FILE);
    const key = `${kind}:${id}`;
    if (bindingKeys.has(key)) fail(id, 'entityId', 'duplicate asset binding', BINDINGS_FILE);
    bindingKeys.add(key);
    if (!isRecord(binding.assets) || !Object.keys(binding.assets).length) fail(id, 'assets', 'expected named asset keys', BINDINGS_FILE);
    else Object.entries(binding.assets).forEach(([field, asset]) => {
      if (typeof asset !== 'string' || !assetIds.has(asset)) fail(id, `assets.${field}`, `unknown asset key ${String(asset)}`, BINDINGS_FILE);
    });
  });
  for (const [kind, ids] of bindingEntities) {
    for (const id of ids) if (!bindingKeys.has(`${kind}:${id}`)) fail(id, 'assets', `missing ${kind} asset binding`, BINDINGS_FILE);
  }
  return issues;
}
