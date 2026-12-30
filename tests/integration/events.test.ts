import 'fake-indexeddb/auto';
import { it, expect, vi } from 'vitest';
import {
  openDatabase,
  previewDatabase,
  releaseDatabase,
  snapshot,
  transact,
} from '../../src/platform/save/database';
import { SaveCoordinator } from '../../src/platform/save/saveCoordinator';
import { exportSave, importSave } from '../../src/platform/saveTransfer';
import { prepare, type Command } from '../../src/sim/commands';
import { requestFocus } from '../../src/app/eventFocus';
import { CameraController } from '../../src/view/CameraController';
import { farm } from '../../src/sim/queries';
import { advanceTo } from '../../src/sim/scheduler';
import { storeId } from '../../src/sim/newGame';
import { fullFarm, commit } from '../fixtures/p04';

const pedestal = 'mega:farm_home';
const sow = { type: 'SowMega', targetId: pedestal, payload: { sequence: '0' } } as const;
const call = { type: 'CallRush', targetId: storeId, payload: { sequence: '0' } } as const;
const start = 60_000;
function planted() {
  return commit(fullFarm(start), sow);
}

it('schema 1 → 4 preserves a paid farm, never invents elapsed events or consumes either entitlement', () => {
  const original = fullFarm(start);
  const v1 = JSON.parse(exportSave(original, start));
  v1.schemaVersion = 1;
  const restored = importSave(JSON.stringify(v1));
  expect(restored).toEqual(original);
  expect(farm(restored).rush.canCall).toBe(true);
  expect(farm(restored).mega.tutorial).toBe(true);
  const active = commit(commit(restored, sow), call);
  const next = JSON.parse(exportSave(active, start));
  expect(next.schemaVersion).toBe(5);
  expect(importSave(JSON.stringify(next))).toEqual(active);
  next.schemaVersion = 1;
  expect(() => importSave(JSON.stringify(next))).toThrow();
});

it('first write migrates an existing schema 1 profile with a byte-exact backup', async () => {
  const db = await openDatabase(releaseDatabase);
  const a = new SaveCoordinator(db, 'migration', () => start);
  try {
    await a.heartbeat(true);
    await a.replace(fullFarm(start), undefined);
    const save = JSON.parse(a.durable!);
    save.schemaVersion = 1;
    const raw = JSON.stringify(save);
    await transact(db, ['profiles'], 'readwrite', async (tx) => {
      tx.objectStore('profiles').put(raw, 'main');
    });
    await a.refresh();
    expect(
      await a.dispatch({ ...sow, commandId: 'sow', expectedRevision: farm(a.state!).revision }, start),
    ).toMatchObject({ ok: true });
    const disk = await snapshot(db);
    expect(disk.backups[2]).toBe(raw);
    expect(JSON.parse(disk.main!).schemaVersion).toBe(5);
    expect(importSave(disk.main!).mega?.cycle?.seedSource).toBe('tutorial');
  } finally {
    db.close();
  }
});

it('CF-P05.12 SIM-03 expiry, lift and checkout precede manual input. Truck and report cannot interrupt a decision', () => {
  // The tier-three fixture already carries 1 s of fractional service.
  // Sow 2 s later to align its final checkout and lift at the same tick.
  const base = start + 2000;
  const s = commit(commit(fullFarm(start), sow, base), call, base + 330_000);
  const stocked = commit(
    s,
    { type: 'StockShelf', targetId: storeId, payload: { sku: 'apple', qty: '3' } },
    base + 419_100,
  );
  const end = base + 420_000;
  const split = structuredClone(stocked);
  advanceTo(split, end - 1, 'online');
  expect(farm(split).mega.phase).toBe('Growing');
  expect(farm(split).rush.phase).toBe('Active');
  advanceTo(split, end, 'online');
  advanceTo(stocked, end, 'online');
  expect(split).toEqual(stocked);
  expect(farm(split).mega.phase).toBe('Liftable');
  expect(farm(split).rush).toMatchObject({ phase: 'Summary', units: 3n });
  expect(split.store.sales?.at(-1)?.occurredAtUtc).toBe(end);
  const { megaCycleId } = farm(split).mega;
  const pending = commit(split, { type: 'HarvestMega', targetId: pedestal, payload: { megaCycleId } });
  const resumed = importSave(exportSave(pending, end));
  const priority = farm(resumed).priority;
  expect(priority).toBe('mega');
  const camera = new CameraController(1920, 1536);
  camera.resize(1024, 768, 1);
  camera.restoreDetail({ x: 96, y: 384 });
  const before = camera.snapshot('mega');
  const truck = { x: 84 * 16, y: 85 * 16 };
  for (const source of ['truck', 'event', 'player'] as const) {
    expect(requestFocus(camera, priority, source, truck)).toBe(false);
    expect(camera.snapshot('mega')).toEqual(before);
  }
  const close = { type: 'CloseRush', targetId: storeId, payload: { sequence: '1' } } as const;
  expect(() => commit(resumed, close)).toThrow('MEGA_PENDING');
  expect(() => commit(resumed, call)).toThrow('MEGA_PENDING');
  const displayed = commit(resumed, {
    type: 'ResolveMega',
    targetId: pedestal,
    payload: { megaCycleId, choice: 'showcase' },
  });
  expect(farm(displayed).priority).toBe('rush');
  const done = commit(displayed, close);
  expect(farm(done).priority).toBe('none');
  expect(requestFocus(camera, farm(done).priority, 'player', truck)).toBe(true);
  expect(camera.snapshot('mega').center).not.toEqual(before.center);
  expect(done.wallet).toEqual(pending.wallet);
  expect(importSave(exportSave(done, end))).toEqual(done);
});

it('Selling a record during Rush adds recognized revenue without adding one checkout to the report', () => {
  const s = commit(planted(), call, start + 390_000);
  const { megaCycleId } = farm(s).mega;
  const pending = commit(
    s,
    { type: 'HarvestMega', targetId: pedestal, payload: { megaCycleId } },
    start + 420_000,
  );
  const resolved = commit(pending, {
    type: 'ResolveMega',
    targetId: pedestal,
    payload: { megaCycleId, choice: 'sell' },
  });
  advanceTo(resolved, start + 480_000, 'online');
  expect(resolved.wallet.coins - pending.wallet.coins).toBe(farm(pending).mega.pending!.price);
  expect(resolved.rush).toMatchObject({ phase: 'Summary', revenue: 0n, units: 0n, emptyMs: 60_000 });
  expect(importSave(exportSave(resolved, start + 480_000))).toEqual(resolved);
});

it('MEGA-01/02 abort after put, writer handoff, competing choice and replay preserve the single harvest', async () => {
  const now = start + 420_000;
  const s = planted();
  advanceTo(s, now, 'online');
  const { megaCycleId } = farm(s).mega;
  const db = await openDatabase(previewDatabase);
  const a = new SaveCoordinator(db, 'a', () => now);
  const b = new SaveCoordinator(db, 'b', () => now);
  try {
    await a.heartbeat(true);
    await a.replace(s, undefined);
    const harvest: Command = {
      type: 'HarvestMega',
      targetId: pedestal,
      payload: { megaCycleId },
      commandId: 'lift',
      expectedRevision: farm(a.state!).revision,
    };
    expect(await a.dispatch(harvest, now)).toMatchObject({ ok: true, replayed: false });
    const before = await snapshot(db);
    const pending = importSave(before.main!);
    expect(pending.wallet).toEqual(s.wallet);
    const resolve: Command = {
      type: 'ResolveMega',
      targetId: pedestal,
      payload: { megaCycleId, choice: 'sell' },
      commandId: 'choice',
      expectedRevision: farm(pending).revision,
    };
    const put = IDBObjectStore.prototype.put;
    const spy = vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementation(function (
      this: IDBObjectStore,
      ...args: Parameters<typeof put>
    ) {
      const op = put.apply(this, args);
      if (this.name === 'profiles') op.onsuccess = () => this.transaction.abort();
      return op;
    });
    expect(await a.dispatch(resolve, now)).toMatchObject({ ok: false, code: 'SAVE_FAILED' });
    spy.mockRestore();
    expect(await snapshot(db)).toEqual(before);
    await a.release();
    await b.heartbeat(true);
    expect(b.state).toEqual(pending);
    expect(await b.dispatch(harvest, now)).toMatchObject({ replayed: true });
    expect(await b.dispatch(resolve, now)).toMatchObject({ ok: true, replayed: false });
    await b.refresh();
    const paid = await snapshot(db);
    expect(b.state!.wallet.coins - s.wallet.coins).toBe(farm(pending).mega.pending!.price);
    expect(await b.dispatch(resolve, now)).toMatchObject({ replayed: true });
    const other: Command = { ...resolve, payload: { megaCycleId, choice: 'showcase' } };
    expect(await b.dispatch(other, now)).toMatchObject({ code: 'COMMAND_CONFLICT' });
    expect(await b.dispatch({ ...other, commandId: 'racing' }, now)).toMatchObject({ code: 'STALE_STATE' });
    expect(
      prepare(b.state!, { ...other, commandId: 'new', expectedRevision: farm(b.state!).revision }, now, true),
    ).toMatchObject({ code: 'STALE_STATE' });
    expect(await snapshot(db)).toEqual(paid);
  } finally {
    vi.restoreAllMocks();
    db.close();
  }
});
