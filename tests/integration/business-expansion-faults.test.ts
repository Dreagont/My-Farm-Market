import 'fake-indexeddb/auto';
import { it, expect, vi } from 'vitest';
import { ready, openCommand } from '../fixtures/p17';
import { commit } from '../fixtures/p04';
import { quoteChest } from '../../src/sim/chests';
import { openDatabase, releaseDatabase, transact, read, snapshot } from '../../src/platform/save/database';
import { SaveCoordinator } from '../../src/platform/save/saveCoordinator';
import { importSave } from '../../src/platform/saveTransfer';
import { storeId } from '../../src/sim/newGame';
import { prepare } from '../../src/sim/commands';

it('03 + 05 abort at each write, quota, stale epoch and lost acknowledgement with an unread ten', async () => {
  const db = await openDatabase(releaseDatabase);
  let now = 240000;
  const host = new SaveCoordinator(db, 'one', () => now);
  await host.heartbeat(true);
  let s = ready();
  s = commit(s, { type: 'OpenSeedChest', targetId: storeId, payload: quoteChest(s, 10, '0') });
  await host.replace(s, undefined);
  const c = openCommand(host.state!);
  const inspect = () =>
    transact(db, ['backups', 'reports'], 'readonly', async (tx) =>
      Promise.all([
        read<string>(tx, 'backups', 'before_business_expansion:grand_opening'),
        read(tx, 'reports', 'opening:open'),
      ]),
    );
  try {
    for (const boundary of ['quota', 'backups', 'reports', 'profiles', 'ownership']) {
      const before = await snapshot(db),
        original = IDBObjectStore.prototype.put;
      const spy = vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementation(function (
        this: IDBObjectStore,
        ...args: Parameters<typeof original>
      ) {
        if (boundary === 'quota' && this.name === 'profiles')
          throw new DOMException('Full', 'QuotaExceededError');
        const req = original.apply(this, args);
        if (
          this.name === boundary &&
          (boundary !== 'backups' || args[1] === 'before_business_expansion:grand_opening')
        )
          req.onsuccess = () => this.transaction.abort();
        return req;
      });
      expect(await host.dispatch(c, now)).toMatchObject({ code: 'SAVE_FAILED' });
      spy.mockRestore();
      expect(await snapshot(db)).toEqual(before);
      expect(await inspect()).toEqual([undefined, undefined]);
      expect(host.state).toEqual(importSave(before.main!));
      await host.retry(now, 'online', false);
    }
    const before = await snapshot(db);
    now += 16000;
    const second = new SaveCoordinator(db, 'two', () => now);
    await second.heartbeat(true);
    expect(await host.dispatch(c, now)).toMatchObject({ code: 'READ_ONLY_TAB' });
    expect(await snapshot(db)).toEqual(before);
    await second.run(() => second.dispatch(c, now));
    await second.refresh();
    const [backup, report] = await inspect();
    const saved = importSave((await snapshot(db)).main!),
      prior = importSave(backup!);
    expect(prior.world.businessStage).toBe('family');
    expect(prior.header.simulatedThroughUtc).toBe(now);
    expect(report).toEqual(saved.world.completedExpansions.grand_opening);
    expect(saved.wallet.coins).toBe(s.wallet.coins - 20000n);
    expect(saved.family!.chest).toEqual(s.family!.chest);
    expect(saved.rng).toEqual(s.rng);
    expect(await second.dispatch(c, now)).toMatchObject({ replayed: true });
    expect(await second.dispatch({ ...c, commandId: 'another' }, now)).toMatchObject({
      code: 'ALREADY_APPLIED',
    });
    for (let i = 0; i < 512; i++)
      Object.assign(
        saved,
        commit(saved, { type: 'SetPolicy', targetId: storeId, payload: { policy: 'rotation', pins: [] } }),
      );
    expect(prepare(saved, c, now, true)).toMatchObject({ ok: true, replayed: true });
    expect(prepare(saved, { ...c, commandId: 'new' }, now, true)).toMatchObject({ code: 'ALREADY_APPLIED' });
  } finally {
    vi.restoreAllMocks();
    db.close();
  }
});
