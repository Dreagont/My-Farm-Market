import { expect, test, type Page } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { disk } from './online';
const now = Date.UTC(2026, 11, 29, 12, 0, 22);
const b = (p: Page, name: string | RegExp) =>
  p.getByRole('button', { name, exact: typeof name === 'string' });
const world = (p: Page) =>
  p.locator('canvas[data-world]').evaluate((el) => JSON.parse(el.getAttribute('data-world')!));
async function load(p: Page, market = false) {
  const source = `import {ready,opened} from './tests/fixtures/p17.ts';
 import {commit} from './tests/fixtures/p04.ts';
 import {receive} from './src/sim/inventory/index.ts';
 import {exportSave} from './src/platform/saveTransfer.ts';
 let s=ready(${now});
 s.stats.harvested+=60n;s.family.harvested.carrot+=60n;
 receive(s.inventory,{sku:'carrot',qty:60n,place:'warehouse.free',owner:'',sample:null});
 s=commit(s,{type:'StockShelf',targetId:s.store.id,payload:{sku:'carrot',qty:'60'}});
 process.stdout.write(exportSave(${market ? 'opened(s)' : 's'},${now}))`;
  const buffer = execFileSync(process.execPath, ['--import', 'tsx', '--input-type=module', '-e', source]);
  await p.addInitScript(() => localStorage.setItem('mfm.release.quality', 'Low'));
  await p.clock.setFixedTime(new Date(now));
  await p.goto('./');
  await p
    .locator('input[type=file]')
    .setInputFiles({ name: 'family.json', mimeType: 'application/json', buffer });
  await b(p, 'Confirm import').click();
  if (market) await b(p, '1 Market').click();
  else await b(p, 'Grand Opening').press('Enter');
}
async function act(p: Page, name: string | RegExp, type: string) {
  const prior = (await disk(p)).receipts.at(-1).commandId;
  await b(p, name).press('Enter');
  await expect
    .poll(async () => {
      const r = (await disk(p)).receipts.at(-1);
      return r.commandId !== prior && r.events[0].type;
    })
    .toBe(type);
  await expect(p.locator('.panel-body[aria-busy=true]')).toHaveCount(0);
}
async function shot(p: Page, key: string) {
  const dir = process.env.P17_EVIDENCE;
  if (!dir) return;
  mkdirSync(dir, { recursive: true });
  writeFileSync(dir + '/' + key + '.json', JSON.stringify(await world(p), null, 2) + '\n');
  await p.screenshot({ path: dir + '/' + key + '.png' });
}
test('Grand Opening · durable receipt, transport, skip, two districts and remote service', async ({
  page: p,
}) => {
  const errors: string[] = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await p.setViewportSize({ width: 1440, height: 900 });
  await load(p);
  await shot(p, 'preview');
  await act(p, /Open supermarket/, 'ExpandBusiness');
  const skip = b(p, 'Skip celebration');
  await expect(skip).toBeFocused();
  const receipt = (await disk(p)).world.completedExpansions.grand_opening;
  expect(receipt.fee).toBe('20000');
  const van = p.locator('.grand-opening canvas');
  const x = await van.evaluate((el) => el.getBoundingClientRect().x);
  await expect.poll(() => van.evaluate((el) => el.getBoundingClientRect().x)).not.toBe(x);
  await p.keyboard.press('Enter');
  await expect(skip).toHaveCount(0);
  await expect(p.locator('canvas[data-world]')).toBeFocused();
  await expect.poll(async () => (await world(p)).id).toBe('market');
  await shot(p, 'market');
  await p.reload();
  await b(p, 'Continue').click();
  await b(p, 'Business overview').waitFor();
  expect((await disk(p)).world.completedExpansions.grand_opening).toEqual(receipt);
  await expect(skip).toHaveCount(0);
  expect(errors).toEqual([]);
});
test('Market and Mixed Farm · switch and manage staff remotely', async ({ page: p }) => {
  const errors: string[] = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await load(p, true);
  await expect.poll(async () => (await world(p)).id).toBe('market');
  await p.keyboard.press('2');
  await expect.poll(async () => (await world(p)).id).toBe('farm_home');
  await shot(p, 'mixed');
  await b(p, 'Business overview').click();
  await shot(p, 'overview');
  await b(p, 'Employees').click();
  await act(p, /Train 1 ·/, 'Train');
  await expect(b(p, 'Close')).toBeFocused();
  await shot(p, 'crew');
  await b(p, 'Business').click();
  await b(p, 'Displays').click();
  await b(p, 'Edit floor plan').click();
  await shot(p, 'plan');
  await expect(b(p, 'Apply floor plan')).toBeEnabled();
  await b(p, 'Left').press('Enter');
  await expect(b(p, 'Apply floor plan')).toBeDisabled();
  await p.keyboard.press('Escape');
  await p.setViewportSize({ width: 1024, height: 768 });
  await b(p, '1 Market').click();
  await expect.poll(async () => (await world(p)).id).toBe('market');
  await shot(p, 'compact');
  expect((await disk(p)).employees[0].level).toBe(1);
  expect(errors).toEqual([]);
});
