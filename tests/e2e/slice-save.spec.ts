import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
test('CF-P16.06/.10 blocked juice survives confirmed import, backup and two reopens', async ({ page: p }) => {
  test.setTimeout(120000);
  const btn = (name: string) => p.getByRole('button', { name, exact: true });
  const canvas = p.locator('canvas[data-world]');
  const download = async () => {
    const file = p.waitForEvent('download');
    await btn('Export save').click();
    return JSON.parse(await readFile(await (await file).path(), 'utf8')).save;
  };
  const state = async () => canvas.evaluate((el) => JSON.parse(el.getAttribute('data-world')!).machine);
  await p.goto('preview/');
  await btn('New Farm').click();
  await btn('Confirm').click();
  await canvas.waitFor();
  const initial = await download();
  await btn('Back to title').click();
  const sample = execFileSync(process.execPath, ['--import', 'tsx', 'tests/fixtures/pressReplay.ts']);
  const count = (
    l: { stacks: { place: string; sku: string; qty: string }[] },
    place: string,
    sku = 'apple_juice',
  ) => l.stacks.filter((s) => s.place === place && s.sku === sku).reduce((n, i) => n + BigInt(i.qty), 0n);
  await p.locator('input[type=file]').setInputFiles({
    name: 'busy-press.json',
    mimeType: 'application/json',
    buffer: sample,
  });
  await btn('Confirm import').click();
  for (let i = 0; i < 2; i++) {
    await expect.poll(state, { timeout: 20000 }).toBe('blocked');
    await p.reload();
    await btn('Continue').click();
  }
  await expect.poll(state, { timeout: 20000 }).toBe('blocked');
  const before = await download();
  expect(count(before.inventory, 'machine.pendingOutput')).toBe(1n);
  await btn('Inventory').click();
  await p.getByRole('spinbutton').fill('1');
  await btn('Move to shelf').click();
  await expect.poll(state, { timeout: 20000 }).toBe('ready');
  const after = await download();
  expect(count(after.inventory, 'warehouse.free', 'apple_juice')).toBe(1n);
  expect(count(after.inventory, 'machine.pendingOutput')).toBe(0n);
  expect(after.press?.batches).toBe('1');
  await btn('Back to title').click();
  const backup = await p.evaluate(
    async () =>
      new Promise<string>((resolve, reject) => {
        const request = indexedDB.open('my-farm-market-preview');
        request.onsuccess = () => {
          const db = request.result,
            r = db.transaction('backups').objectStore('backups').get('before_import');
          r.onsuccess = () => {
            db.close();
            resolve(r.result);
          };
          r.onerror = () => reject(r.error);
        };
      }),
  );
  expect(JSON.parse(backup).save.header.saveId).toBe(initial.header.saveId);
});
