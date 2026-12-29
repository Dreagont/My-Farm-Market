import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { balance, contentAssetBindings, getCrop } from '../../src/content/catalog';
import { formatContentDiagnostic, validateContentPack } from '../../src/content/validation';

const manifest = JSON.parse(readFileSync(new URL('../../references/assets/manifest.v3.json', import.meta.url), 'utf8')) as { assets: { assetId: string }[] };
const assetIds = manifest.assets.map((asset) => asset.assetId);
const freshPack = () => ({ balance: structuredClone(balance), bindings: structuredClone(contentAssetBindings), assetIds: [...assetIds] });

describe('P00.08 shipped content validation', () => {
  it('validates the same canonical values imported by the runtime', () => {
    expect(validateContentPack(freshPack())).toEqual([]);
    expect(getCrop('carrot')).toMatchObject({ rarity: 'Common', baseYield: 4, cycleSeconds: 15, salePrice: 40 });
  });

  it('reports duplicate IDs with source file and entity', () => {
    const pack = freshPack();
    const first = pack.balance.crops[0];
    if (!first) throw new Error('canonical crop missing');
    // Fault injection intentionally bypasses the immutable public catalog.
    (pack.balance.crops as unknown as unknown[]).push(first);
    expect(validateContentPack(pack)).toContainEqual(expect.objectContaining({ file: 'docs/economy/web-balance-v3.json', entityId: 'carrot', field: 'crops.id', message: 'duplicate ID' }));
  });

  it.each([-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER + 1])('rejects inexact/negative quantity %s', (invalid) => {
    const pack = freshPack();
    const crop = pack.balance.crops[0] as unknown as { baseYield: number };
    crop.baseYield = invalid;
    expect(validateContentPack(pack).some((issue) => issue.entityId === 'carrot' && issue.field.includes('baseYield'))).toBe(true);
  });

  it('rejects unknown recipe products instead of silently replacing them', () => {
    const pack = freshPack();
    const recipe = pack.balance.recipes[0] as unknown as { inputs: Record<string, number> };
    recipe.inputs = { missing_apple: 3 };
    expect(validateContentPack(pack)).toContainEqual(expect.objectContaining({ entityId: 'apple_juice', field: 'inputs.missing_apple', message: 'unknown product reference' }));
  });

  it('keeps large decimal amounts exact and rejects negative or noncanonical money strings', () => {
    const pack = freshPack();
    const land = pack.balance.land as unknown as { homePriceByOrdinal: string[] };
    land.homePriceByOrdinal[1] = '-100';
    const starting = pack.balance.starting as unknown as { cash: string };
    starting.cash = '01';
    const issues = validateContentPack(pack);
    expect(issues.some((issue) => issue.entityId === 'land' && issue.field === 'homePriceByOrdinal[1]')).toBe(true);
    expect(issues.some((issue) => issue.entityId === 'starting' && issue.field === 'cash')).toBe(true);
    expect(issues.some((issue) => issue.entityId === 'export' && issue.field.startsWith('routeQ'))).toBe(false);
  });

  it('rejects a self-consuming recipe and a zero denominator', () => {
    const pack = freshPack();
    const recipe = pack.balance.recipes[0] as unknown as { inputs: Record<string, number> };
    recipe.inputs = { apple_juice: 3 };
    const tier = pack.balance.storeTiers[0] as unknown as { rateDen: number };
    tier.rateDen = 0;
    const issues = validateContentPack(pack);
    expect(issues.some((issue) => issue.entityId === 'apple_juice' && issue.message.includes('cycle'))).toBe(true);
    expect(issues.some((issue) => issue.entityId === 'wood_crate' && issue.field === 'rateDen')).toBe(true);
  });

  it('CF-P00.08 identifies the file, entity and field of an unknown asset key', () => {
    const pack = freshPack();
    const binding = pack.bindings[0] as unknown as { assets: Record<string, string> };
    binding.assets.growth = 'crop.unknown.growth';
    const issues = validateContentPack(pack);
    expect(issues).toContainEqual({ file: 'src/content/catalog.ts', entityId: 'carrot', field: 'assets.growth', message: 'unknown asset key crop.unknown.growth' });
    expect(issues.map(formatContentDiagnostic)).toContain('src/content/catalog.ts/carrot/assets.growth: unknown asset key crop.unknown.growth');
  });

  it('rejects omitted asset bindings and orphan map references', () => {
    const pack = freshPack();
    (pack.bindings as unknown as unknown[]).shift();
    const stage = pack.balance.stages[0] as unknown as { maps: string[] };
    stage.maps = ['missing_map'];
    const issues = validateContentPack(pack);
    expect(issues.some((issue) => issue.entityId === 'carrot' && issue.field === 'assets')).toBe(true);
    expect(issues.some((issue) => issue.entityId === 'family' && issue.field === 'maps[0]')).toBe(true);
  });

  it.each(['__proto__', 'constructor', 'unknown_kind'])('rejects malformed binding kind %s with a diagnostic', (kind) => {
    const pack = freshPack();
    const binding = pack.bindings[0] as unknown as { kind: string };
    binding.kind = kind;
    expect(validateContentPack(pack)).toContainEqual(expect.objectContaining({ entityId: 'carrot', field: 'entityId', message: `unknown ${kind} content reference` }));
  });

  it('never mutates the input while validating an error', () => {
    const pack = freshPack();
    const before = structuredClone(pack);
    validateContentPack(pack);
    expect(pack).toEqual(before);
    expect(() => getCrop('unknown')).toThrow('Unknown crop content ID');
    expect(Object.isFrozen(balance.crops[0])).toBe(true);
  });
});

import { cropName, starter } from '../../src/content/crops';
import { stand } from '../../src/content/stores';
it('CF-P03.01 and COPY-EN-02 reject missing names, zero duration and starter drift', () => {
  expect(cropName(starter.id)).toBe('Carrot');
  expect(cropName(balance.starting.starterChest)).toBe('Carrot');
  expect(() => cropName('missing')).toThrow('Missing English');
  expect(stand.name).toBe('Vegetable Stand');
  const pack = freshPack();
  Object.assign(pack.balance.crops[0]!, { cycleSeconds: 0 });
  Object.assign(pack.balance.storeTiers[0]!, { name: 'wood_crate' });
  Object.assign(pack.balance.seedChests, { productionCost: 1 });
  expect(validateContentPack(pack)).toEqual(expect.arrayContaining([
    expect.objectContaining({ entityId: 'carrot', field: 'cycleSeconds' }),
    expect.objectContaining({ entityId: 'wood_crate', field: 'name' }),
    expect.objectContaining({ entityId: 'carrot', field: 'productionCost' }),
  ]));
});
