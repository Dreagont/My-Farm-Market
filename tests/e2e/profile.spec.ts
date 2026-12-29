import { execFileSync } from 'node:child_process';
import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true });
const panel = (p: Page) => p.locator('.farm-panel');
async function open(p: Page) {
  await p.goto('preview/');
  await expect(panel(p)).toBeVisible({ timeout: 30000 });
}
async function create(p: Page, name = 'Đồi xanh') {
  await button(p, 'New Farm').click();
  await p.getByLabel('Farm name').fill(name);
  await button(p, 'Confirm').click();
  await expect(button(p, 'Plant carrots · Free')).toBeEnabled();
}
async function backup(p: Page) {
  const wait = p.waitForEvent('download');
  await button(p, 'Export save').click();
  const file = await wait;
  return readFile(await file.path(), 'utf8');
}
async function disk(p: Page, damage?: 'main' | 'both') {
  return p.evaluate(async (damage) => {
    const db = await new Promise<IDBDatabase>((resolve) => {
      const r = indexedDB.open('my-farm-market-preview');
      r.onsuccess = () => resolve(r.result);
    });
    const tx = db.transaction(
      ['profiles', 'backups', 'ownership', 'settings'],
      damage ? 'readwrite' : 'readonly',
    );
    const read = (store: string, key: string) => tx.objectStore(store).get(key);
    if (damage) tx.objectStore('profiles').put('broken', 'main');
    if (damage === 'both') tx.objectStore('backups').put('broken', 'last_good');
    const current = read('profiles', 'main'),
      last = read('backups', 'last_good'),
      before = read('backups', 'before_import'),
      owner = read('ownership', 'main'),
      settings = read('settings', 'device');
    await new Promise<void>((resolve) => {
      tx.oncomplete = () => resolve();
    });
    db.close();
    return {
      main: current.result as string,
      last: last.result as string,
      before: before.result as string,
      epoch: String(owner.result.epoch),
      settings: settings.result,
    };
  }, damage);
}
async function capture(p: Page, name: string) {
  if (process.env.P01_CAPTURE)
    await p.screenshot({ path: 'docs/evidence/p01/' + name + '.png', fullPage: true });
}
async function upload(p: Page, content: string) {
  await panel(p)
    .locator('input[type=file]')
    .setInputFiles({ name: 'farm.json', mimeType: 'application/json', buffer: Buffer.from(content) });
}
test.setTimeout(120000);
test('WEB-02 create, plant, harvest, shelf, sale, reload and WEB-03 explicit import', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await open(page);
  await capture(page, 'title');
  await create(page, '<b>Vườn an toàn</b>');
  await expect(panel(page).locator('b')).toHaveCount(0);
  const text = await backup(page);
  const fresh = JSON.parse(text).save;
  expect(fresh.wallet.coins).toBe('0');
  expect(fresh.world.maps.farm_home.ownedPlotIds).toHaveLength(1);
  expect(fresh.grants['grant.initial_carrot_seed']).toBe(true);
  await button(page, 'Plant carrots · Free').click();
  await expect(panel(page)).toContainText('Carrots ready');
  await button(page, 'Harvest').click({ timeout: 24000 });
  await page.getByRole('button', { name: /Stock shelf/ }).click();
  await expect(panel(page)).toContainText('Sold: 0');
  await expect(panel(page)).toContainText(/Sold: [1-9]/, { timeout: 10000 });
  await capture(page, 'sale');
  const committed = (await disk(page)).main;
  const paid = JSON.parse(committed).save;
  // Compare the Pixi-hosted run against deadline-only headless replay.
  // Technical autosaves affect revisions but no economic field.
  execFileSync(process.execPath, ['--import', 'tsx', 'tests/fixtures/replay.ts'], {
    input: JSON.stringify({ text, committed }),
  });
  expect(BigInt(paid.wallet.coins)).toBeGreaterThanOrEqual(40n);
  expect(paid.stats.sold).toBe('1');
  await page.reload();
  await expect(button(page, 'New Farm')).toBeEnabled({ timeout: 30000 });
  await button(page, 'Continue').click({ timeout: 30000 });
  await expect(panel(page)).toContainText(/Sold: [1-9]/);
  await button(page, 'Back to title').click();
  await button(page, 'Hide description').click();
  await expect(button(page, 'Show description')).toBeVisible();
  const before = await disk(page);
  await upload(page, text);
  await expect(panel(page)).toContainText('Import preview');
  await capture(page, 'import');
  await button(page, 'Back').focus();
  await page.keyboard.press('Escape');
  await expect(button(page, 'New Farm')).toBeEnabled({ timeout: 24000 });
  expect((await disk(page)).main).toBe(before.main);
  await upload(page, text.replace('"schemaVersion":1', '"schemaVersion":2'));
  await expect(panel(page)).toContainText('newer version');
  expect(await disk(page)).toEqual(before);
  await upload(page, text);
  await button(page, 'Confirm import').click();
  await expect(button(page, 'Plant carrots · Free')).toBeVisible();
  const restored = await disk(page);
  expect(restored.before).toBe(before.main);
  expect(restored.settings.compact).toBe(true);
  expect(JSON.parse(restored.main).save.wallet.coins).toBe('0');
  expect((await page.evaluate(() => indexedDB.databases())).map((d) => d.name)).not.toContain(
    'my-farm-market',
  );
});

test('SAVE-01/02 WEB-04 CF-P01.14 read-only, voluntary handoff, close and resume', async ({
  context,
  page,
}) => {
  await open(page);
  await create(page);
  // Isolated post-sale fixture, loaded through the player's transfer path.
  const fixture = JSON.parse(await backup(page));
  Object.assign(fixture.save.wallet, { coins: '160', lifetimeRetailRevenue: '160' });
  Object.assign(fixture.save.stats, { sold: '4', harvested: '4', masteryXp: '12' });
  fixture.save.header.sequence = '1';
  fixture.save.grants['grant.initial_carrot_seed'] = false;
  await button(page, 'Back to title').click();
  await upload(page, JSON.stringify(fixture));
  await button(page, 'Confirm import').click();
  await expect(button(page, 'Buy plot · 150 coins')).toBeEnabled();
  const b = await context.newPage();
  await open(b);
  await expect(panel(b)).toContainText('Read only');
  await expect(button(b, 'New Farm')).toBeDisabled();
  await expect(button(b, 'Import save')).toHaveCount(0);
  await button(b, 'Continue').click();
  await expect(button(b, 'Buy plot · 150 coins')).toBeDisabled();
  await expect(button(b, 'Buy plot · 150 coins')).toHaveAccessibleDescription('Another tab controls this save.');
  await capture(b, 'reader');
  await button(b, 'Play in this tab').click();
  await expect(panel(page)).toContainText('Read only');
  await expect(button(b, 'Buy plot · 150 coins')).toBeEnabled({ timeout: 24000 });
  await button(b, 'Buy plot · 150 coins').click();
  await expect(panel(b)).toContainText('10 coins · 2 plots');
  const latest = await disk(b);
  await b.close();
  await button(page, 'Play in this tab').click();
  await expect(button(page, 'New Farm')).toBeEnabled({ timeout: 24000 });
  await button(page, 'Continue').click();
  await expect(panel(page)).toContainText('10 coins · 2 plots');
  expect(BigInt((await disk(page)).epoch)).toBeGreaterThan(BigInt(latest.epoch));
});

for (const fault of ['abort', 'quota'] as const)
  test('F41_SAVE_FAULTS SAVE-03/08 ' + fault + ' after durable new game', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await open(page);
    await create(page);
    const before = await disk(page);
    await page.evaluate((fault) => {
      const original = IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put = function (...args: Parameters<typeof original>) {
        if (this.name === 'profiles') {
          IDBObjectStore.prototype.put = original;
          if (fault === 'quota') throw new DOMException('Full', 'QuotaExceededError');
          const req = original.apply(this, args);
          req.addEventListener('success', () => this.transaction.abort());
          return req;
        }
        return original.apply(this, args);
      };
    }, fault);
    await button(page, 'Plant carrots · Free').click();
    await expect(panel(page)).toContainText('Could not save');
    await expect(panel(page)).not.toContainText('Saved');
    await capture(page, fault);
    expect(await disk(page)).toEqual(before);
    expect(await backup(page)).toBe(before.main);
    await button(page, 'Retry save').click();
    await expect(button(page, 'Plant carrots · Free')).toBeEnabled();
    await page.reload();
    await expect(button(page, 'Continue')).toBeVisible({ timeout: 30000 });
    expect(JSON.parse((await disk(page)).main).save.grants['grant.initial_carrot_seed']).toBe(true);
  });
test('SAVE-07 CF-P01.11 damaged current and then both records, no automatic reset', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await open(page);
  await create(page, 'Vườn của tôi ở miền núi Tây Bắc');
  await button(page, 'Plant carrots · Free').click();
  await expect(panel(page)).toContainText('Carrots ready');
  await disk(page, 'main');
  await page.reload();
  await expect(panel(page)).toContainText('Recover farm', { timeout: 30000 });
  await page.getByRole('button', { name: /Restore ·/ }).click({ timeout: 25000 });
  await capture(page, 'recovery');
  expect((await disk(page)).main).toBe('broken');
  await button(page, 'Back').click();
  await disk(page, 'both');
  await page.reload();
  await expect(button(page, 'Export damaged data')).toBeVisible({ timeout: 30000 });
  await expect(button(page, 'Continue')).toHaveCount(0);
  await capture(page, 'damaged');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  expect((await disk(page)).main).toBe('broken');
});
