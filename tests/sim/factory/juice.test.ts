import { it, expect } from 'vitest';
import { familySlice } from '../../fixtures/familySlice';
import { familyBays, firstBay, pressId } from '../../../src/content/slices/familySlice';
import { prepare, type Command } from '../../../src/sim/commands';
import { fieldId, newGame, storeId } from '../../../src/sim/newGame';
import { advanceTo } from '../../../src/sim/scheduler';
import { farm } from '../../../src/sim/queries';
import { receive, count } from '../../../src/sim/inventory';
import { exportSave, importSave } from '../../../src/platform/saveTransfer';

type Save = ReturnType<typeof familySlice>;
const reload = (s: Save) => importSave(exportSave(s, s.header.simulatedThroughUtc));
const command = (s: Save, type: 'ReserveJuicer' | 'StartJuicer') => ({
  type,
  targetId: pressId,
  commandId: type,
  expectedRevision: String(s.header.revision),
  payload: { recipe: 'apple_juice' as const },
});
function apply(s: Save, c: Command) {
  const r = prepare(s, c, s.header.simulatedThroughUtc, true);
  if (!r.ok) throw Error(r.code);
  return r.state;
}
it('CF-P16.01/.06 MACH-01/02 INV-03 holds a whole batch, consumes once, moves and delivers once after two reloads', () => {
  const s = familySlice();
  const held = reload(apply(s, command(s, 'ReserveJuicer')));
  expect(farm(held).press).toMatchObject({ apples: 0n, reserved: 3n, state: 'idle' });
  expect(count(held.inventory)).toBe(3n);
  const start = command(held, 'StartJuicer');
  const running = reload(apply(held, start));
  expect(apply(running, start)).toBe(running);
  expect(count(running.inventory)).toBe(0n);
  const bays = running.world.maps.farm_home!.serviceBayAssignments;
  delete bays[firstBay];
  bays[familyBays[1]!] = pressId;
  expect(
    prepare(
      running,
      { ...start, commandId: 'change', expectedRevision: '2', payload: { recipe: 'other' as 'apple_juice' } },
      0,
      true,
    ).ok,
  ).toBe(false);
  advanceTo(running, 29999, 'online');
  expect(farm(running).press?.state).toBe('running');
  const full = running.inventory.capacity;
  receive(running.inventory, { sku: 'carrot', place: 'warehouse.free', owner: '', qty: full, sample: null });
  running.stats.harvested = full;
  advanceTo(running, 30000, 'online');
  const blocked = reload(reload(running));
  expect(farm(blocked).press?.state).toBe('blocked');
  expect(count(blocked.inventory, 'machine.pendingOutput')).toBe(1n);
  const stock: Command = {
    commandId: 'free',
    expectedRevision: '2',
    type: 'StockShelf',
    targetId: storeId,
    payload: { sku: 'carrot', qty: '1' },
  };
  const ready = reload(apply(blocked, stock));
  advanceTo(ready, 60000, 'online');
  expect(farm(apply(ready, stock)).press).toMatchObject({ state: 'ready', juice: 1n });
  expect(count(ready.inventory, 'machine.pendingOutput')).toBe(0n);
  expect(count(ready.inventory, undefined, 'apple_juice')).toBe(1n);
  ready.press!.batches++;
  expect(() => reload(ready)).toThrow();
});
it('no free inputs, partial batch, missing machine and competing starts cannot run', () => {
  for (const s of [newGame('fresh', 'Farm', 0, [1, 2, 3, 4]), familySlice(0, 1, 2n)]) {
    for (const type of ['ReserveJuicer', 'StartJuicer'] as const)
      expect(prepare(s, command(s, type), 0, true).ok).toBe(false);
  }
  const s = familySlice();
  expect(prepare(s, command(s, 'StartJuicer'), 0, true).ok).toBe(false);
});
it('water adds exactly one tenth of snapshotted work once and keeps free replant', () => {
  const s = apply(familySlice(), {
    commandId: 'plant',
    expectedRevision: '0',
    targetId: fieldId,
    type: 'Plant',
    payload: { cropId: 'carrot' },
  });
  const water: Command = {
    commandId: 'water',
    expectedRevision: '1',
    targetId: fieldId,
    type: 'WaterField',
    payload: { cycleId: 'cycle:1' },
  };
  const wet = reload(apply(s, water));
  expect(prepare(wet, { ...water, commandId: 'again', expectedRevision: '2' }, 1, true).ok).toBe(false);
  advanceTo(wet, 13499, 'online');
  expect(farm(wet).kind).toBe('growing');
  advanceTo(wet, 13500, 'online');
  expect(farm(wet).kind).toBe('ripe');
  expect(farm(s).seconds).toBe(15n);
  expect(wet.wallet.coins).toBe(0n);
});
