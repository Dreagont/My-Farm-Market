import { it, expect } from 'vitest';
import { district, validateDistrict, frontier, mapsAt, variantFor } from '../../src/content/world';
import { checkRoutes } from '../../src/content/walks';
import { BUSINESS_STAGES } from '../../src/core/identity';
import { importSave, exportSave } from '../../src/platform/saveTransfer';
import { prepare } from '../../src/sim/commands';
import { newGame, firstPlot } from '../../src/sim/newGame';
import { plant } from '../fixtures/foundation';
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
