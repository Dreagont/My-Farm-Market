import 'fake-indexeddb/auto';
import { beforeEach, afterEach, it, expect, vi } from 'vitest';
import { openDatabase, previewDatabase, snapshot } from '../../src/platform/save/database';
import { SaveCoordinator } from '../../src/platform/save/saveCoordinator';
import { exportSave, importSave } from '../../src/platform/saveTransfer';
import { prepare, type Command } from '../../src/sim/commands';
import { farm } from '../../src/sim/queries';
import { advanceTo } from '../../src/sim/scheduler';
import { newGame, storeId, fieldId } from '../../src/sim/newGame';
import { commit, fullFarm } from '../fixtures/p04';
import { F00_NEW } from '../fixtures/foundation';
import { receive } from '../../src/sim/inventory';
import { quoteChest } from '../../src/sim/chests';

let db: IDBDatabase, a: SaveCoordinator, b: SaveCoordinator, now: number;
beforeEach(async () => {
  now = 600000;
  db = await openDatabase(previewDatabase);
  a = new SaveCoordinator(db, 'alpha', () => now);
  b = new SaveCoordinator(db, 'beta', () => now);
  await a.heartbeat(true);
  await a.replace(fullFarm(now), undefined);
});
afterEach(async () => {
  vi.restoreAllMocks();
  db.close();
  await new Promise<void>((resolve) => {
    indexedDB.deleteDatabase(previewDatabase).onsuccess = () => resolve();
  });
});
function order(host: SaveCoordinator, id = 'ten') {
  return {
    type: 'OpenSeedChest' as const,
    commandId: id,
    targetId: storeId,
    expectedRevision: String(host.state!.header.revision),
    payload: quoteChest(host.state!, 10, host.epoch),
  };
}
it.each(['abort', 'quota'])(
  'CHEST-02 %s after staging leaves disk, wallet, RNG, seed book, backups and presentation unchanged',
  async (fault) => {
    const initial = await snapshot(db),
      prior = structuredClone(a.state),
      request = order(a);
    const put = IDBObjectStore.prototype.put;
    const spy = vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementation(function (
      this: IDBObjectStore,
      ...args: Parameters<typeof put>
    ) {
      if (this.name === 'profiles' && fault === 'quota')
        throw new DOMException('quota', 'QuotaExceededError');
      const r = put.apply(this, args);
      if (this.name === 'profiles')
        r.onsuccess = () => {
          expect(farm(a.state!).unread).toBeUndefined();
          this.transaction.abort();
        };
      return r;
    });
    expect(await a.dispatch(request, now)).toMatchObject({ code: 'SAVE_FAILED' });
    expect(a.state).toEqual(prior);
    expect(await snapshot(db)).toEqual(initial);
    spy.mockRestore();
    await a.retry(now, 'online', false);
    expect(await a.dispatch(request, now)).toMatchObject({ code: 'STALE_STATE' });
    expect(await a.dispatch(order(a), now)).toMatchObject({ ok: true });
    expect(a.state!.family!.chest.spent).toBe(1080n);
  },
);
it('CHEST-02 stale epoch, racing writers, crash after commit, conflicts, eviction and duplicate acknowledgement', async () => {
  const old = order(a);
  expect(await b.heartbeat(true)).toBe(false);
  now += 15001;
  expect(await b.heartbeat(true)).toBe(true);
  const c = order(b);
  expect(await b.dispatch(old, now)).toMatchObject({ code: 'READ_ONLY_TAB' });
  const [stale, accepted] = await Promise.all([a.dispatch(old, now), b.dispatch(c, now)]);
  expect(stale).toMatchObject({ code: 'READ_ONLY_TAB' });
  expect(accepted).toMatchObject({ ok: true, replayed: false });
  const saved = await snapshot(db);
  const before = importSave(saved.backups[0]!),
    after = importSave(saved.main!);
  const result = farm(after).unread!;
  expect(result.rows.map((r) => r.roll)).toEqual([275, 59, 103, 141, 261, 356, 143, 306, 272, 385]);
  expect(result.rows.at(-1)).toMatchObject({ index: 10, crop: 'apple', rarity: 'Rare', cursor: 22n });
  expect(after.wallet.coins).toBe(before.wallet.coins - 1080n);
  expect(after.wallet.lifetimeSpending).toBe(before.wallet.lifetimeSpending + 1080n);
  expect(after.fields.map((f) => f.rng)).toEqual(before.fields.map((f) => f.rng));
  expect(after.stats).toEqual(before.stats);
  await b.release();
  await a.heartbeat(true);
  expect(farm(a.state!).unread).toEqual(result);
  expect(await a.dispatch(c, now)).toMatchObject({ replayed: true });
  expect(await a.dispatch({ ...c, payload: { ...c.payload, price: '120' } }, now)).toMatchObject({
    code: 'COMMAND_CONFLICT',
  });
  expect(await a.dispatch(order(a, 'second'), now)).toMatchObject({ code: 'UNREAD_CHEST' });
  let unread = after;
  for (let i = 0; i < 513; i++)
    unread = commit(unread, { type: 'SetPolicy', targetId: storeId, payload: { policy: 'price', pins: [] } });
  const restored = importSave(exportSave(unread, now));
  expect(restored.receipts.some((r) => r.commandId === c.commandId)).toBe(false);
  expect(farm(restored).unread).toEqual(result);
  expect(prepare(restored, c, now, true, c.payload.epoch)).toMatchObject({ replayed: true });
  const ack: Command = {
    type: 'AcknowledgeChest',
    commandId: 'skip',
    targetId: storeId,
    expectedRevision: String(after.header.revision),
    payload: { sequence: '1' },
  };
  expect(await a.dispatch(ack, now)).toMatchObject({ ok: true, replayed: false });
  expect(await a.dispatch(ack, now)).toMatchObject({ replayed: true });
  let s = a.state!;
  for (let i = 0; i < 513; i++)
    s = commit(s, {
      type: 'SetPolicy',
      targetId: storeId,
      payload: { policy: i % 2 ? 'rotation' : 'price', pins: [] },
    });
  expect(s.receipts.some((r) => r.commandId === c.commandId)).toBe(false);
  await a.replace(importSave(exportSave(s, now)), a.durable);
  const current = a.durable;
  expect(await a.dispatch(c, now)).toMatchObject({ replayed: true });
  expect(await a.dispatch({ ...order(a), commandId: c.commandId }, now)).toMatchObject({
    code: 'COMMAND_CONFLICT',
  });
  expect(a.durable).toBe(current);
  const archived = a.state!.family!.chest.archive;
  expect(archived).toHaveLength(1);
  expect(archived[0]).toEqual({ ...result, acknowledgement: expect.objectContaining({ commandId: 'skip' }) });
  expect(await a.dispatch(ack, now)).toMatchObject({ replayed: true });
  expect(await a.dispatch({ ...ack, payload: { sequence: '2' } }, now)).toMatchObject({
    code: 'COMMAND_CONFLICT',
  });
  expect(a.state!.family!.chest.unread).toBeUndefined();
  expect(a.state!.wallet).toEqual(after.wallet);
  expect(a.state!.family!.rights).toEqual(after.family!.rights);
});
it('CHEST-01/02/03 singleton ten crosses three thresholds, never accelerates live crop or advances dedicated draw', () => {
  let s = F00_NEW();
  s.stats.harvested = s.stats.sold = 27n;
  s.wallet.coins = s.wallet.lifetimeRetailRevenue = 1080n;
  s = commit(s, { type: 'Plant', targetId: fieldId, payload: { cropId: 'carrot' } });
  const before = structuredClone(s.fields);
  const payload = quoteChest(s, 10, '0');
  const command = { type: 'OpenSeedChest' as const, targetId: storeId, payload };
  for (const patch of [
    { price: '120' },
    { saveId: 'foreign' },
    { sequence: '2' },
    { pool: 'apple=30' },
    { catalog: 'expired' },
    { count: 3 },
  ]) {
    const invalid = {
      ...command,
      commandId: 'bad',
      payload: { ...payload, ...patch },
      expectedRevision: '1',
    } as Command;
    expect(prepare(s, invalid, 0, true).ok).toBe(false);
  }
  expect(s.wallet.coins).toBe(1080n);
  s = commit(s, command);
  s = importSave(exportSave(s, 0));
  expect(s.fields).toEqual(before);
  expect(s.stats.masteryXp).toBe(0n);
  expect(farm(s).unread?.rows.map((r) => r.level)).toEqual([1, 2, 2, 2, 3, 3, 3, 3, 4, 4]);
  expect(s.family?.chest.rng.draws).toBe(12n);
  expect(s.wallet.coins).toBe(0n);
  expect(s.seedBook.carrotDuplicates).toBe(10n);
  const bad = structuredClone(s);
  bad.family!.chest.archive[0]!.rows[3]!.after++;
  expect(() => exportSave(bad, 0)).toThrow();
});
it('P04.12 legacy P03 three on shelf, migration backup, checkout, offline reload, discovery and no repeated grant', async () => {
  const s = newGame('legacy', 'Pear Lane', now, [1, 2, 3, 4]);
  s.stats.harvested = 3n;
  receive(s.inventory, { place: 'store.shelf', sku: 'carrot', qty: 3n, sample: null, owner: storeId });
  await a.replace(s, a.durable);
  await a.tick((now += 5000), 'online');
  const prior = a.durable!;
  expect(importSave(prior).wallet.coins).toBe(40n);
  const policy: Command = {
    type: 'SetPolicy',
    payload: { policy: 'price', pins: [] },
    targetId: storeId,
    commandId: 'policy',
    expectedRevision: String(a.state!.header.revision),
  };
  expect(await a.dispatch(policy, now)).toMatchObject({ ok: true });
  expect((await snapshot(db)).backups[2]).toBe(prior);
  const r = importSave(a.durable!);
  expect(r.inventory.stacks[0]?.qty).toBe(2n);
  expect(r.world).toEqual(s.world);
  expect(r.store.tier).toBe(1);
  advanceTo(r, now + 60000, 'offline');
  expect(r.wallet.coins).toBe(120n);
  expect(r.family?.sold.carrot).toBe(3n);
  expect(importSave(exportSave(r, now + 60000))).toEqual(r);
});
it('P04.11 available cash and price are revalidated across a competing purchase', () => {
  let s = F00_NEW();
  s.stats.sold = s.stats.harvested = 4n;
  s.wallet.coins = s.wallet.lifetimeRetailRevenue = 160n;
  const q = farm(s);
  expect(q.canBuy).toBe(true);
  s = commit(s, { type: 'OpenSeedChest', payload: q.single, targetId: storeId });
  expect(farm(s)).toMatchObject({ cash: 40n, canBuy: false, land: 150n });
  expect(
    prepare(
      s,
      {
        type: 'PurchasePlot',
        targetId: 'plot:farm_home:0:1',
        payload: { price: '150' },
        commandId: 'plot',
        expectedRevision: '1',
      },
      0,
      true,
    ),
  ).toMatchObject({ code: 'NOT_ENOUGH_MONEY' });
});

it('P04.12 rejects receipt divergence, lost unread flags, future layout revisions and mixed legacy shapes', () => {
  const s = fullFarm(now);
  const opened = commit(s, { type: 'OpenSeedChest', targetId: storeId, payload: quoteChest(s, 10, '0') });
  const raw = exportSave(opened, now);
  for (const change of ['receipt', 'unread', 'revision', 'fraction', 'sku', 'refund', 'first']) {
    const data = JSON.parse(raw),
      state = data.save;
    if (change === 'receipt') state.receipts.at(-1).events[0].qty = '1';
    if (change === 'sku') state.receipts.at(-1).events[0].sku = 'carrot';
    if (change === 'refund') {
      state.wallet.coins = String(BigInt(state.wallet.lifetimeRetailRevenue) - 1080n);
      state.wallet.lifetimeSpending = '1080';
    }
    if (change === 'first') {
      const row = state.family.chest.archive[0].rows.find((r: { crop: string }) => r.crop === 'tomato');
      Object.assign(row, { first: true, oldLevel: 0, after: '0' });
    }
    if (change === 'unread') delete state.family.chest.unread;
    if (change === 'revision')
      state.world.layoutRevision = state.world.maps.farm_home.layoutRevision = '5000';
    if (change === 'fraction') state.family.fraction = '20';
    expect(() => importSave(JSON.stringify(data))).toThrow();
  }
  const old = commit(F00_NEW(), { type: 'Plant', targetId: fieldId, payload: { cropId: 'carrot' } });
  const prior = JSON.parse(exportSave(old, 0));
  prior.save.header.sequence = '5';
  expect(() => importSave(JSON.stringify(prior))).toThrow();
  prior.save.header.sequence = '1';
  prior.schemaVersion = 1;
  prior.contentVersion = '3.0.0';
  delete prior.save.seedBook;
  prior.save.automation.autoBuySeeds = false;
  prior.save.grants['grant.initial_carrot_seed'] = false;
  Object.assign(prior.save.stats, { carrotSeeds: '0', galaxySeeds: '0' });
  const active = prior.save.fields[0].crop;
  delete active.snapshot;
  active.seedSource = 'grant';
  expect(importSave(JSON.stringify(prior)).header.sequence).toBe(1n);
  prior.save.receipts[0].events[0].type = 'PackBuilding';
  expect(() => importSave(JSON.stringify(prior))).toThrow();
});
