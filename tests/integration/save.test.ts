import 'fake-indexeddb/auto';
import { beforeEach, afterEach, it, expect, vi } from 'vitest';
import { openDatabase, previewDatabase, snapshot, transact } from '../../src/platform/save/database';
import { SaveCoordinator } from '../../src/platform/save/saveCoordinator';
import { exportSave, importSave } from '../../src/platform/saveTransfer';
import { loadGame } from '../../src/app/loadGame';
import { spend } from '../../src/sim/commands';
import { F00_NEW, F21_HUGE_NUMBERS, plant } from '../fixtures/foundation';

let db: IDBDatabase, a: SaveCoordinator, b: SaveCoordinator, now: number;
const request = { ...plant, expectedRevision: '1' };
beforeEach(async () => {
  now = 0;
  db = await openDatabase(previewDatabase);
  a = new SaveCoordinator(db, 'A', () => now);
  b = new SaveCoordinator(db, 'B', () => now);
  await a.heartbeat(true);
  await a.replace(F00_NEW(), undefined);
});
afterEach(async () => {
  vi.restoreAllMocks();
  db.close();
  await new Promise<void>((resolve) => {
    indexedDB.deleteDatabase(previewDatabase).onsuccess = () => resolve();
  });
});

it('F40_SAVE_VERSIONS NUM-01 SAVE-09 full exact schema with sample, order, RNG and 10^24−1', () => {
  const s = F21_HUGE_NUMBERS();
  spend(s.wallet, 1n);
  s.orders = [{ id: 'order:1', quota: 3n, sku: 'carrot' }];
  s.inventory.stacks = [
    { sku: 'carrot', place: 'order.escrow', qty: 2n, owner: 'order:1', sample: null },
    {
      sku: 'carrot',
      place: 'collection.protected',
      qty: 1n,
      owner: 'cycle:1',
      sample: { id: 'cycle:1', size: 'large', grams: 140, double: false, golden: true },
    },
  ];
  s.stats.harvested = 3n;
  s.header.sequence = 1n;
  const text = exportSave(s, 0);
  expect(importSave(text)).toEqual(s);
  expect(importSave(text).wallet.coins).toBe(10n ** 24n - 1n);
  expect(() => importSave(text.replace('"quota":"3"', '"quota":"1"'))).toThrow();
});
it('SAVE-04/05 negative, unknown, future, truncated, oversized and orphaned input leave both records unchanged', async () => {
  const text = a.durable!;
  await a.dispatch(request, 1);
  const disk = await snapshot(db);
  for (const bad of [
    text.slice(1),
    text.replace('"coins":"0"', '"coins":"-1"'),
    text.replace('farm_home', 'market'),
    text.replace('plot:farm_home:0:0', 'plot:ranch:0:0'),
    text.replace('"schemaVersion":4', '"schemaVersion":5'),
    text.replace('"sequence":"0"', '"sequence":"' + '1'.repeat(4097) + '"'),
    ' '.repeat(16 * 1024 * 1024 + 1),
  ])
    expect(() => importSave(bad)).toThrow();
  expect(await snapshot(db)).toEqual(disk);
  await expect(a.replace(F00_NEW(), text)).rejects.toThrow('STALE_STATE');
});
it('F41_SAVE_FAULTS CF-P01.07 abort on put success rolls back current, backup, grant and receipt', async () => {
  const disk = await snapshot(db);
  const put = IDBObjectStore.prototype.put;
  vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementation(function (
    this: IDBObjectStore,
    ...args: Parameters<typeof put>
  ) {
    const result = put.apply(this, args);
    if (this.name === 'profiles') result.onsuccess = () => this.transaction.abort();
    return result;
  });
  expect(await a.dispatch(request, 1)).toMatchObject({ code: 'SAVE_FAILED' });
  expect(a.blocked).toBe(true);
  expect(await snapshot(db)).toEqual(disk);
  expect(a.state?.seedBook.starter).toBe('carrot');
});
it('CF-P01.08 immediate receipt survives reopen, no duplicate effect, dirty flush at 10s', async () => {
  expect(await a.dispatch(request, 0)).toMatchObject({ durability: 'committed' });
  await a.release();
  await b.heartbeat(true);
  expect(await b.dispatch(request, 0)).toMatchObject({ replayed: true });
  expect(b.state?.header.sequence).toBe(1n);
  const main = b.durable;
  await b.tick((now = 9999), 'online');
  expect((await snapshot(db)).main).toBe(main);
  await b.tick((now = 10000), 'online');
  expect(importSave((await snapshot(db)).main!).header.simulatedThroughUtc).toBe(10000);
});
it('CF-P01.09 SAVE_EPOCH_01 lease expiry and stale base even without broadcast', async () => {
  expect(await b.heartbeat(true)).toBe(false);
  now = 15001;
  expect(await b.heartbeat(true)).toBe(true);
  expect(await a.dispatch(request, now)).toMatchObject({ code: 'READ_ONLY_TAB' });
  expect(await b.dispatch(request, now)).toMatchObject({ durability: 'committed' });
  const saved = b.durable;
  await transact(db, ['profiles'], 'readwrite', async (tx) => {
    tx.objectStore('profiles').put(exportSave(F00_NEW(), 0), 'main');
  });
  await expect(b.tick(++now, 'online', true)).rejects.toThrow('READ_ONLY_TAB');
  expect(b.durable).not.toBe(saved);
});
it('SAVE-07 validate and restore only after confirmation, preserve broken bytes', async () => {
  await a.dispatch(request, 1);
  await transact(db, ['profiles'], 'readwrite', async (tx) => {
    tx.objectStore('profiles').put('{broken', 'main');
  });
  const disk = await a.refresh();
  const result = loadGame(disk);
  expect(result.recovery).toBe(true);
  expect(result.backups).toHaveLength(1);
  expect((await snapshot(db)).main).toBe('{broken');
  await a.replace(result.backups[0]!.state, disk.main);
  expect((await snapshot(db)).damaged).toBe('{broken');
});

it('imports strict 3.0.0 profiles without replay, refund, reroll or in-flight speed changes', () => {
  const prior = JSON.parse(exportSave(F00_NEW(), 0));
  prior.schemaVersion = 1;
  prior.contentVersion = '3.0.0';
  const s = prior.save;
  delete s.seedBook;
  s.automation.autoBuySeeds = false;
  s.grants['grant.initial_carrot_seed'] = true;
  Object.assign(s.stats, { carrotSeeds: '0', galaxySeeds: '0' });
  expect(importSave(JSON.stringify(prior))).toEqual(F00_NEW());
  s.grants['grant.initial_carrot_seed'] = false;
  expect(() => importSave(JSON.stringify(prior))).toThrow();
  s.header.sequence = '2';
  Object.assign(s.stats, { carrotSeeds: '5', galaxySeeds: '2', sold: '4', harvested: '4' });
  Object.assign(s.wallet, { coins: '150', lifetimeRetailRevenue: '160', lifetimeSpending: '10' });
  s.fields[0].crop = { kind: 'growing', cycleId: 'cycle:2', cropId: 'carrot', seedSource: 'coins',
    yieldSnapshot: '4', requiredQ: '150000000', progressQ: '500' };
  const migrated = importSave(JSON.stringify(prior));
  expect(migrated.seedBook).toEqual({ starter: 'carrot', carrotDuplicates: 5n, galaxyCopies: 2n });
  expect(migrated.header.farmName).toBe('Vườn nhà');
  expect(migrated.wallet).toMatchObject({ coins: 150n, lifetimeSpending: 10n });
  expect(migrated.fields[0]?.crop).toMatchObject({ requiredQ: 150000000n, progressQ: 500n });
  expect(importSave(exportSave(migrated, 0))).toEqual(migrated);
  prior.contentVersion = '3.1.1';
  expect(() => importSave(JSON.stringify(prior))).toThrow();
});

it('P02 legacy IDB binding is durable once and preserves active cycle, authority and exact prior bytes',async()=>{
 await a.dispatch(request,1);
 const old=JSON.parse(a.durable!);
 delete old.save.world.maps.farm_home.variant;
 old.save.world.maps.farm_home.layoutVersion=1;
 const raw=JSON.stringify(old);
 await transact(db,['profiles'],'readwrite',async tx=>{tx.objectStore('profiles').put(raw,'main')});
 await a.refresh();
 expect(a.state!.world.maps.farm_home).toMatchObject({layoutVersion:2,variant:'orchard'});
 expect((await snapshot(db)).main).toBe(raw);
 await a.tick(++now+1,'online',true);
 const disk=await snapshot(db);
 const bound=JSON.parse(disk.main!).save;
 expect(bound.world.maps.farm_home).toMatchObject({layoutVersion:2,variant:'orchard'});
 expect(bound.fields[0].crop.cycleId).toBe(old.save.fields[0].crop.cycleId);
 for(const key of ['wallet','inventory','seedBook','receipts','rng'])expect(bound[key]).toEqual(old.save[key]);
 await a.refresh();
 expect((await snapshot(db)).main).toBe(disk.main);
});

it('F41 SAVE-03 and SHOP-02 abort at checkout, reopen, retry and lose the lease after commit',async()=>{
  const s=F00_NEW();
  s.inventory.stacks=[{place:'store.shelf',owner:s.store.id,sku:'carrot',qty:3n,sample:null}];
  s.stats.harvested=3n;
  await a.replace(s,a.durable);
  const before=await snapshot(db);
  const put=IDBObjectStore.prototype.put;
  const spy=vi.spyOn(IDBObjectStore.prototype,'put').mockImplementation(function(this:IDBObjectStore,...args){
    const req=put.apply(this,args);
    if(this.name==='profiles') req.onsuccess=()=>this.transaction.abort();
    return req;
  });
  now=5000;
  await expect(a.tick(now,'online')).rejects.toThrow();
  expect(await snapshot(db)).toEqual(before);
  expect(a.state?.wallet.coins).toBe(0n);
  spy.mockRestore();
  await a.release();
  await b.heartbeat(true);
  await b.tick(now,'online');
  const paid=await snapshot(db);
  expect(importSave(paid.main!)).toMatchObject({stats:{sold:1n},wallet:{coins:40n},inventory:{stacks:[{qty:2n}]}});
  await b.refresh();
  await b.tick(now,'online');
  expect(await snapshot(db)).toEqual(paid);
  expect(b.state!.store.sales).toHaveLength(1);
});

it('CF-P03.12 fresh IDB readers see 3 → 2 on sale one with the same anonymous starter', async()=>{
  const s=F00_NEW();
  s.stats.harvested=3n;
  s.inventory.stacks=[{sku:'carrot',qty:3n,place:'store.shelf',owner:s.store.id,sample:null}];
  await a.replace(s,a.durable);
  await a.refresh();
  expect(a.state!.inventory.stacks[0]!.qty).toBe(3n);
  await a.tick(now=5000,'online');
  await b.refresh();
  expect(b.state!.inventory.stacks[0]!.qty).toBe(2n);
  expect(b.state!.wallet.coins).toBe(40n);
  expect(b.state!.store.sales).toHaveLength(1);
  expect(b.state!.seedBook).toEqual(s.seedBook);
});
