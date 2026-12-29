import { it, expect } from 'vitest';
import { contains, district, validateDistrict, frontier, mapsAt, overlap, variantFor } from '../../src/content/world';
import { checkRoutes, walkGrid } from '../../src/content/walks';
import { BUSINESS_STAGES } from '../../src/core/identity';
import { importSave, exportSave } from '../../src/platform/saveTransfer';
import { prepare } from '../../src/sim/commands';
import { newGame, firstPlot } from '../../src/sim/newGame';
import { F21_HUGE_NUMBERS, plant } from '../fixtures/foundation';
import { balance } from '../../src/content/catalog';
it('CF-P02.01 F57 all stages and tiers retain addresses, full footprint access and distinct unlocks', () => {
  expect(() => district('family', 'market', 'willow')).toThrow('MAP_NOT_UNLOCKED');
  expect(() => district('growing', 'ranch', 'orchard')).toThrow();
  for (const v of ['willow', 'orchard'] as const) {
    const first = district('family', 'farm_home', v);
    expect([...frontier(first, [firstPlot]).keys()]).toEqual(['plot:farm_home:0:1', 'plot:farm_home:1:0']);
    for (const stage of BUSINESS_STAGES) {
      let count = 0;
      for (const { id } of mapsAt(stage)) {
        const d = district(stage, id as 'farm_home' | 'market' | 'ranch', v);
        validateDistrict(d);
        checkRoutes(d);
        count += d.sites.filter((s) => s.type === 'plot').length;
        if (id === 'farm_home')
          for (const p of first.sites.filter((s) => s.type === 'plot')) expect(d.sites).toContainEqual(p);
      }
      expect(count).toBe({ family: 12, growing: 36, empire: 72 }[stage]);
    }
    const expanded = district('growing', 'farm_home', v);
    expect(frontier(expanded, ['plot:farm_home:0:3']).has('plot:farm_home:0:4')).toBe(v === 'willow');
    expect(expanded.sites.find((s) => s.id === 'plot:farm_home:3:0')!.box.y).toBe(v === 'willow' ? 46 : 48);
  }
  for (let tier = 1; tier <= 9; tier++)
    checkRoutes(
      district(
        tier <= 3 ? 'family' : tier <= 6 ? 'growing' : 'empire',
        tier <= 3 ? 'farm_home' : 'market',
        'willow',
        tier,
      ),
    );
});
it('MAP-BEDS-01 rejects bounds, collisions, blocked bridge, isolated last ranch parcel and scenic intrusion', () => {
  const d = district('family', 'farm_home', 'willow');
  for (const [x, y] of [
    [-1, 17],
    [8, 4],
    [27, 18],
  ] as const) {
    Object.assign(d.sites[0]!.box, { x, y });
    expect(() => validateDistrict(d)).toThrow();
  }
  const ranch = district('empire', 'ranch', 'willow');
  ranch.links = ranch.links.filter((edge) => !edge.some((id) => id.endsWith('5:5')));
  expect(() => validateDistrict(ranch)).toThrow('Disconnected');
  ranch.blocks.push(ranch.bridge!);
  expect(() => checkRoutes(ranch)).toThrow();
});

it('MAP-BEDS-01 rejects a single-file approach, reversed duplicate link and reserved walkway', () => {
  const d = district('family', 'farm_home', 'willow');
  const plot = d.sites.find((p) => p.id === firstPlot)!;
  const [a, b] = d.links[0]!;
  d.links.push([b, a]);
  expect(() => validateDistrict(d)).toThrow('Link');
  d.links.pop();
  d.walks.push({ ...plot.box });
  expect(() => validateDistrict(d)).toThrow('Public walkway obstructed');
  d.walks.pop();
  d.blocks.push({ ...plot.entry, x: plot.entry.x + 1, w: 1, h: 1 });
  expect(walkGrid(d).open(plot.entry.x, plot.entry.y)).toBe(true);
  expect(() => checkRoutes(d)).toThrow('Narrow route');
});

it('P04.04 rasterized collision matches exact foot-box checks across all maps and Family upgrades', () => {
  for (const v of ['willow', 'orchard'] as const) {
    const maps = [
      ...[1, 2, 3].map((tier) => district('family', 'farm_home', v, tier)),
      district('growing', 'farm_home', v),
      district('empire', 'farm_home', v),
      district('empire', 'ranch', v),
      district('empire', 'market', v, 9),
    ];
    for (const d of maps) {
      validateDistrict(d);
      checkRoutes(d);
      const grid = walkGrid(d);
      for (let y = 0; y < d.height; y++) for (let x = 0; x < d.width; x++) {
        const water = d.river && contains(d.river, { x, y }) && !(d.bridge && contains(d.bridge, { x, y }));
        const foot = { x: x + 0.25, y: y + 0.25, w: 0.5, h: 0.5 };
        const canWalk = !water && !d.blocks.some((r) => overlap(r, foot));
        if (grid.open(x, y) !== canWalk) throw Error('Collision mismatch at ' + d.id + '/' + x + '/' + y);
      }
    }
  }
});
it.each([0, 1])(
  'binds legacy layout with seed %i once, preserving a growing cycle and all ownership',
  (word) => {
    const s = prepare(newGame('fixture', 'Đồi xanh', 0, [word, 2, 3, 4]), plant, 0, true);
    if (!s.ok) throw Error(s.code);
    const file = JSON.parse(exportSave(s.state, 0));
    const map = file.save.world.maps.farm_home;
    expect(map.variant).toBe(variantFor(word));
    delete map.variant;
    map.layoutVersion = 1;
    const recovered = importSave(JSON.stringify(file));
    expect(recovered).toEqual(s.state);
    expect(importSave(exportSave(recovered, 2))).toEqual(s.state);
    map.layoutVersion = 2;
    expect(() => importSave(JSON.stringify(file))).toThrow();
    map.variant = 'unknown';
    expect(() => importSave(JSON.stringify(file))).toThrow();
    map.layoutVersion = 3;
    map.variant = 'willow';
    expect(() => importSave(JSON.stringify(file))).toThrow();
  },
);

it('F57 checks zero, one and thirty-six compatible ranch placements without consuming home ownership', () => {
  const m = district('growing', 'farm_home', 'orchard'),
    crop = district('empire', 'farm_home', 'orchard'),
    r = district('empire', 'ranch', 'orchard');
  const ids = (d: typeof m) =>
    d.sites
      .filter((p) => p.type === 'plot')
      .map((p) => p.id)
      .sort();
  expect(ids(m)).toEqual(ids(crop));
  for (const count of [0, 1, 36]) {
    const occupied = ids(m).slice(0, count);
    const granted = ids(r).slice(0, Math.max(6, count));
    expect(new Set([...granted, ...ids(crop)]).size).toBe(36 + Math.max(6, count));
    for (let n = 1; n < granted.length; n++)
      expect(frontier(r, granted.slice(0, n)).has(granted[n]!)).toBe(true);
    for (const [i, former] of occupied.entries()) {
      expect(ids(crop)).toContain(former);
      expect(r.sites.find((s) => s.id === granted[i])?.box).toMatchObject({ w: 6, h: 6 });
    }
  }
});

it('buys all eleven linked Family neighbors through commands and preserves purchase order on reload', () => {
  let s = F21_HUGE_NUMBERS();
  const initial = s.wallet.coins;
  const d = district('family', 'farm_home', 'orchard');
  const purchase = (targetId: string, i: number) =>
    prepare(
      s,
      {
        type: 'PurchasePlot',
        targetId,
        commandId: 'land-' + i,
        expectedRevision: String(s.header.revision),
        payload: { price: balance.land.homePriceByOrdinal[i]! },
      },
      i,
      true,
    );
  expect(purchase('plot:farm_home:2:3', 1)).toMatchObject({ ok: false, code: 'INVALID_PLOT' });
  expect(purchase('plot:farm_home:0:4', 1)).toMatchObject({ ok: false, code: 'INVALID_PLOT' });
  expect(s.wallet.coins).toBe(initial);
  for (let i = 1; i < 12; i++) {
    const ids = s.world.maps.farm_home!.ownedPlotIds;
    const next = [...frontier(d, ids).keys()].at(-1)!;
    const result = purchase(next, i);
    if (!result.ok) throw Error(result.code);
    expect(result.state.world.maps.farm_home!.ownedPlotIds).toEqual([...ids, next]);
    s = result.state;
    expect(importSave(exportSave(s, i))).toEqual(s);
  }
  expect(frontier(d, s.world.maps.farm_home!.ownedPlotIds).size).toBe(0);
  expect(initial - s.wallet.coins).toBe(
    balance.land.homePriceByOrdinal.slice(1, 12).reduce((sum, cost) => sum + BigInt(cost), 0n),
  );
  expect(s.receipts).toHaveLength(11);
});

it('COPY-EN-02 requires every Family service name and detects a missing English key', () => {
  const d = district('family', 'farm_home', 'willow');
  const actual = Object.fromEntries(d.sites.filter((s) => s.type === 'service').map((s) => [s.id, s.name]));
  const expected = {
    warehouse: 'Warehouse',
    mega: 'Mega lot',
    crane: 'Crane lot',
    seed: 'Seed kiosk',
    equipment: 'Equipment kiosk',
    animal: 'Animal kiosk',
    gate: 'South gate',
    store: 'Farm stall',
  };
  const check = (names: Record<string, string>) =>
    Object.entries(expected).every(([key, name]) => names[key] === name);
  expect(actual).toEqual(expected);
  expect(check(actual)).toBe(true);
  delete actual.seed;
  expect(check(actual)).toBe(false);
});
