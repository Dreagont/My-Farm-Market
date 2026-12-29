// node --import tsx tools/qa/family-smoke.mjs <built base URL>
// Disposable Chromium only. No database writes from the harness.
import { chromium, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { fullFarm } from '../../tests/fixtures/p04.ts';
import { exportSave, importSave } from '../../src/platform/saveTransfer.ts';

const base = new URL(process.argv[2]);
const build = JSON.parse(await readFile('dist/build-meta.json', 'utf8'));
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
try {
  const p = await browser.newPage({ locale: 'vi-VN', viewport: { width: 1024, height: 768 } });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('response', (r) => { if (r.status() >= 400) errors.push(r.url()); });
  const b = (name) => p.getByRole('button', { name, exact: true });
  const click = (name) => b(name).click();
  const visit = async (entry) => {
    await p.goto(new URL(entry + '?family=' + build.buildId, base).href);
    await expect(b('New Farm')).toBeEnabled({ timeout: 30000 });
    await expect(p.getByTestId('build-id')).toHaveText(build.buildId);
    await expect(p.locator('html')).toHaveAttribute('lang', 'en');
    await expect(b('Continue')).toHaveCount(0);
  };
  const restore = async (buffer) => {
    await p.locator('input[type=file]').setInputFiles({ name: 'family.json', mimeType: 'application/json', buffer });
    await click('Confirm import');
    await p.locator('canvas[data-world]').waitFor();
  };
  const read = (name) => p.evaluate(async (database) => {
    const raw = await new Promise((resolve, reject) => {
      const request = indexedDB.open(database);
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        const row = db.transaction('profiles').objectStore('profiles').get('main');
        row.onerror = () => reject(row.error);
        row.onsuccess = () => { db.close(); resolve(row.result); };
      };
    });
    return JSON.parse(raw).save;
  }, name);
  const release = 'my-farm-market', preview = release + '-preview';
  const meta = await p.request.get(new URL('build-meta.json?family=' + build.buildId, base).href);
  expect(await meta.json()).toEqual(build);
  await visit('./');
  const now = Date.now();
  await restore(Buffer.from(exportSave(fullFarm(now), now)));
  const initial = await read(release);
  await click('Seed chests');
  await click('Open 10 · 1,080 coins');
  await click('Confirm 10 · 1,080 coins');
  await b('Skip').waitFor();
  const paid = await read(release);
  expect(paid.family.chest.unread).toBeTruthy();
  expect(paid.family.chest.archive[0].rows[9].rarity).toBe('Rare');
  expect(BigInt(initial.wallet.coins) - BigInt(paid.wallet.coins)).toBe(1080n);
  await expect(p.locator('.chest-reveal.animated')).toHaveCount(1);
  await p.reload();
  await expect(b('New Farm')).toBeEnabled({ timeout: 30000 });
  await click('Continue');
  await expect(p.locator('.rewards li')).toHaveCount(10);
  await expect(b('Skip')).toHaveCount(0);
  expect((await read(release)).family.chest).toEqual(paid.family.chest);
  await click('Close');
  await expect.poll(async () => (await read(release)).family.chest.unread).toBeUndefined();
  const download = p.waitForEvent('download');
  await click('Export save');
  const file = await readFile(await (await download).path());
  const checked = importSave(file.toString());
  const exported = JSON.parse(file).save;
  expect(checked.family.chest.sequence).toBe(1n);
  expect(exported.family.chest.archive[0].rows).toEqual(paid.family.chest.archive[0].rows);
  await visit('preview/');
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await restore(file);
  const imported = await read(preview);
  expect(imported.family.chest).toEqual(exported.family.chest);
  expect(imported.world).toEqual(exported.world);
  expect(imported.wallet).toEqual(exported.wallet);
  await click('Seed chests');
  await click('Recent orders');
  await expect(p.locator('.rewards li').last()).toContainText('10. Apple · Rare');
  await click('Close');
  await click('Seed chests');
  await click('Open 1 · 120 coins');
  await click('Confirm 1 · 120 coins');
  await expect(p.locator('.rewards li')).toHaveCount(1);
  await expect(b('Skip')).toHaveCount(0);
  const separate = await read(preview);
  expect(separate.family.chest.sequence).toBe('2');
  expect((await read(release)).family.chest).toEqual(exported.family.chest);
  expect(errors).toEqual([]);
  console.log(JSON.stringify({
    base: base.href, build, utc: new Date().toISOString(), browser: browser.version(),
    fixture: 'fullFarm', coins: [initial, paid, imported, separate].map((s) => s.wallet.coins),
    release: { size: exported.family.chest.archive[0].rows.length, cursor: paid.family.chest.rng.draws,
      plots: exported.world.maps.farm_home.ownedPlotIds.length, tier: exported.store.tier,
      sequence: exported.family.chest.sequence, acknowledged: !!exported.family.chest.archive[0].acknowledgement },
    preview: { sequence: separate.family.chest.sequence }, errors,
  }, null, 2));
} finally {
  await browser.close();
}
