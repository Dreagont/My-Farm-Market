import 'fake-indexeddb/auto';
import { it, expect, vi } from 'vitest';
import { openDatabase, releaseDatabase, snapshot, transact } from '../../src/platform/save/database';
import { SaveCoordinator } from '../../src/platform/save/saveCoordinator';
import { importSave } from '../../src/platform/saveTransfer';
import { fieldId } from '../../src/sim/newGame';
import { readyFarm } from '../fixtures/p06';

it('CF-P06.12 failed Golden commit does not advance the field, consume entitlement or publish a result. Retry migrates v2 once', async () => {
  const db = await openDatabase(releaseDatabase);
  const host = new SaveCoordinator(db, 'first', () => 60000);
  try {
    await host.heartbeat(true);
    await host.replace(readyFarm(), undefined);
    const old = JSON.parse(host.durable!);
    old.schemaVersion = 2;
    const raw = JSON.stringify(old);
    await transact(db, ['profiles'], 'readwrite', async (tx) => {
      tx.objectStore('profiles').put(raw, 'main');
    });
    await host.refresh();
    const before = await snapshot(db);
    const command = {
      type: 'Harvest',
      targetId: fieldId,
      commandId: 'once',
      expectedRevision: String(host.state!.header.revision),
      payload: { cycleId: 'cycle:1' },
    } as const;
    const put = IDBObjectStore.prototype.put;
    const spy = vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementation(function (
      this: IDBObjectStore,
      ...args: Parameters<typeof put>
    ) {
      const op = put.apply(this, args);
      if (this.name === 'profiles') op.onsuccess = () => this.transaction.abort();
      return op;
    });
    expect(await host.dispatch(command, 60000)).toMatchObject({ ok: false, code: 'SAVE_FAILED' });
    spy.mockRestore();
    expect(await snapshot(db)).toEqual(before);
    expect(host.state).toEqual(importSave(raw));
    await host.release();
    const other = new SaveCoordinator(db, 'next', () => 60000);
    await other.heartbeat(true);
    expect(await other.dispatch(command, 60000)).toMatchObject({ ok: true, replayed: false });
    const saved = await snapshot(db);
    expect(saved.backups[2]).toBe(raw);
    expect(JSON.parse(saved.main!).schemaVersion).toBe(5);
    await other.refresh();
    for (let i = 0; i < 30; i++)
      expect(await other.dispatch(command, 60000)).toMatchObject({ ok: true, replayed: true });
    expect(await snapshot(db)).toEqual(saved);
    const s = importSave(saved.main!);
    expect(s.grants.golden).toBe(false);
    expect(s.collection!.records).toHaveLength(1);
    expect(s.collection!.latest[0]!.cursor).toBe(s.fields[0]!.rng.draws);
    for (const edit of [
      (text: string) => text.replace('"golden":false', '"golden":true'),
      (text: string) => text.replace('"grams":95', '"grams":99999'),
      (text: string) => text.replace('"cursor":"17"', '"cursor":"999"'),
    ]) {
      const changed = edit(saved.main!);
      expect(changed).not.toEqual(saved.main);
      expect(() => importSave(changed)).toThrow();
    }
  } finally {
    vi.restoreAllMocks();
    db.close();
  }
});
