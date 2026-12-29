import 'fake-indexeddb/auto';
import { it, expect, vi } from 'vitest';
import { openDatabase, releaseDatabase, snapshot, transact } from '../../src/platform/save/database';
import { SaveCoordinator } from '../../src/platform/save/saveCoordinator';
import { importSave } from '../../src/platform/saveTransfer';
import { gardens } from '../fixtures/p07';
import { familyBays } from '../../src/content/slices/familySlice';
import { count } from '../../src/sim/inventory';
import { commit } from '../fixtures/p04';

it('P07 v3 backup and ambiguous retry preserve one kit and exactly one irreversible input debit', async () => {
  const db = await openDatabase(releaseDatabase);
  const host = new SaveCoordinator(db, 'first', () => 60000);
  try {
    await host.heartbeat(true);
    await host.replace(gardens(), undefined);
    const old = JSON.parse(host.durable!);
    old.schemaVersion = 3;
    delete old.save.stats.cycles;
    const raw = JSON.stringify(old);
    await transact(db, ['profiles'], 'readwrite', async (tx) => {
      tx.objectStore('profiles').put(raw, 'main');
    });
    await host.refresh();

    const command = {
      type: 'Restaurant',
      targetId: 'tut.restaurant',
      commandId: 'once',
      expectedRevision: String(host.state!.header.revision),
      payload: { action: 'give', qty: '8' },
    } as const;

    await host.dispatch(command, 60000);
    const migrated = await snapshot(db);
    expect(migrated.backups[2]).toBe(raw);
    expect(importSave(migrated.main!).operations?.kit).toBe(true);
    expect(await host.dispatch(command, 60000)).toMatchObject({ ok: true, replayed: true });
    expect(host.state!.family!.supplies.feed_basic).toBe(20n);
    const build = {
      type: 'BuildProducer',
      targetId: familyBays[0]!,
      payload: { kind: 'juicer', price: '1200' },
    } as const;
    const expected = commit(host.state!, build);
    await host.dispatch(
      { ...build, commandId: 'build', expectedRevision: String(host.state!.header.revision) },
      60000,
    );
    expect(host.state!.wallet).toEqual(expected.wallet);
    const batch = {
      type: 'StartBatch',
      targetId: 'producer:1',
      payload: { recipe: 'apple_juice' },
      commandId: 'start',
      expectedRevision: String(host.state!.header.revision),
    } as const;
    const before = await snapshot(db);
    const put = IDBObjectStore.prototype.put;
    const spy = vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementation(function (
      this: IDBObjectStore,
      ...args: Parameters<typeof put>
    ) {
      const op = put.apply(this, args);
      if (this.name === 'profiles') op.onsuccess = () => this.transaction.abort();
      return op;
    });
    expect(await host.dispatch(batch, 60000)).toMatchObject({ ok: false, code: 'SAVE_FAILED' });
    spy.mockRestore();
    expect(await snapshot(db)).toEqual(before);
    expect(host.state).toEqual(importSave(before.main!));
    await host.release();
    const other = new SaveCoordinator(db, 'next', () => 60000);
    await other.heartbeat(true);
    expect(await other.dispatch(batch, 60000)).toMatchObject({ ok: true, replayed: false });
    const saved = await snapshot(db);

    await other.refresh();
    expect(await other.dispatch(batch, 60000)).toMatchObject({ ok: true, replayed: true });
    expect(await snapshot(db)).toEqual(saved);
    const state = importSave(saved.main!);
    expect(count(state.inventory, undefined, 'apple')).toBe(0n);
    expect(state.operations!.units[0]!.used).toBe(3n);
    for (const [a, b] of [
      ['"consumed":"3"', '"consumed":"6"'],
      ['"output":"1"', '"output":"2"'],
      ['"starts":"1"', '"starts":"0"'],
    ]) {
      const edit = saved.main!.replace(a!, b!);
      expect(edit).not.toEqual(saved.main);
      expect(() => importSave(edit)).toThrow();
    }
    await other.tick(90000, 'online', true);
    await other.refresh();
    expect(count(other.state!.inventory, undefined, 'apple_juice')).toBe(1n);
    expect(await other.dispatch(batch, 90000)).toMatchObject({ ok: true, replayed: true });
    expect(other.state!.operations!.units[0]!.starts).toBe(1n);
  } finally {
    vi.restoreAllMocks();
    db.close();
  }
});
