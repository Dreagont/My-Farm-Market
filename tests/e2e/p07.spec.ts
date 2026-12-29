import { expect, test, type Page } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { disk } from './online';

const now = Date.UTC(2026, 11, 29, 12, 0, 22);
const b = (p: Page, name: string | RegExp) =>
  p.getByRole('button', { name, exact: typeof name === 'string' });
async function load(p: Page, blocked = false) {
  const source = `import {gardens,gift,press,start} from './tests/fixtures/p07.ts';
 import {exportSave} from './src/platform/saveTransfer.ts';
 import {receive,warehouseUsed} from './src/sim/inventory/index.ts';
 import {advanceTo} from './src/sim/scheduler.ts';
 const s=${blocked ? 'start(press(gift(gardens(' + String(now - 30000) + '))))' : 'gardens(' + now + ')'};
 if(${blocked}){
 const qty=s.inventory.capacity-warehouseUsed(s.inventory);
 s.stats.harvested+=qty;s.family.harvested.carrot+=qty;
 receive(s.inventory,{sku:'carrot',qty,place:'warehouse.free',owner:'',sample:null});
 advanceTo(s,${now},'online');
 }
 process.stdout.write(exportSave(s,${now}))`;
  const buffer = execFileSync(process.execPath, ['--import', 'tsx', '--input-type=module', '-e', source]);
  if (blocked) await p.addInitScript(() => localStorage.setItem('mfm.release.quality', 'Low'));
  await p.clock.setFixedTime(new Date(now));
  await p.goto('./');
  await p
    .locator('input[type=file]')
    .setInputFiles({ name: 'family.json', mimeType: 'application/json', buffer });
  await b(p, 'Confirm import').click();
  await p.locator('canvas[data-world]').waitFor();
  await b(p, 'Build & land').click();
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
  const dir = process.env.P07_EVIDENCE;
  if (!dir) return;
  mkdirSync(dir, { recursive: true });
  const data = await p.locator('canvas[data-world]').evaluate((el) => ({
    build: document.querySelector('[data-testid=build-id]')?.textContent,
    viewport: [innerWidth, innerHeight, devicePixelRatio],
    preset: el.getAttribute('data-preset'),
    world: JSON.parse(el.getAttribute('data-world')!),
    focus: document.activeElement?.textContent?.slice(0, 55),
    motion: [...document.querySelectorAll('.mill-strip img')].map((i) => getComputedStyle(i).transform),
  }));
  writeFileSync(dir + '/' + key + '.json', JSON.stringify(data, null, 2) + '\n');
  await p.screenshot({ path: dir + '/' + key + '.png' });
}
test.describe.configure({ timeout: 120000 });
test('P07 Family · restaurant, egg, live producer poses, reserve and tools', async ({ page: p }) => {
  const errors: string[] = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await p.setViewportSize({ width: 1440, height: 900 });
  await load(p);
  await b(p, 'Production').click();
  await shot(p, 'order');
  await act(p, 'Give 8 carrots', 'Restaurant');
  await expect(b(p, 'Close')).toBeFocused();
  await b(p, 'Place kit').click();
  await b(p, 'Place Chicken coop').click();
  await act(p, 'Garden 5', 'BuildProducer');
  await act(p, 'Feed once', 'StartBatch');
  await expect(p.getByRole('dialog')).toContainText('Running');
  await shot(p, 'feed');
  const icon = p.locator('.mill-strip.Running img');
  const pos = await icon.evaluate((i) => getComputedStyle(i).transform);
  await expect.poll(() => icon.evaluate((i) => getComputedStyle(i).transform)).not.toBe(pos);
  await shot(p, 'feed-motion');
  await b(p, 'Locate Garden 5').click();
  await expect(p.getByRole('dialog')).toHaveCount(0);
  await expect(p.locator('.farm-prompt')).toContainText('Chicken coop');
  await shot(p, 'yard');
  await b(p, 'Build & land').click();
  await b(p, 'Factory').click();
  await b(p, 'Place Juicer').click();
  await act(p, 'Bay 1', 'BuildProducer');
  await p.setViewportSize({ width: 1024, height: 768 });
  await act(p, 'Start & repeat', 'ConfigureProducer');
  await expect(p.getByRole('dialog')).toContainText('3 Apples spent');
  await shot(p, 'juicer');
  await act(p, 'Stop after current', 'ConfigureProducer');
  await expect(p.getByRole('dialog')).toContainText('Running');
  await b(p, 'Automation').click();
  await act(p, 'Buy · 100 coins', 'BuyTool');
  await shot(p, 'tools');
  await b(p, 'Garden policies').click();
  await b(p, 'Water · Off').first().click();
  await expect(b(p, 'Water · On')).toHaveCount(1);
  await p.keyboard.press('Escape');
  await expect(p.getByRole('dialog')).toHaveCount(0);
  const state = await disk(p);
  expect(state.operations.units.map((i: { used: string }) => i.used)).toEqual(['1', '3']);
  expect(state.family.supplies.feed_basic).toBe('19');
  expect(errors).toEqual([]);
});
test('CF-P07.13 · blocked producer opens exact bay, frees space and turns off', async ({ page: p }) => {
  await p.setViewportSize({ width: 1024, height: 768 });
  await load(p, true);
  await b(p, 'Production').click();
  await b(p, /Output waiting/).click();
  await expect(p.getByRole('dialog')).toContainText('Blocked · Bay 1');
  await shot(p, 'blocked');
  await b(p, 'Locate Bay 1').click();
  await expect(p.locator('.farm-prompt')).toContainText('Juicer · Blocked');
  await b(p, 'Inventory').click();
  await p.getByLabel('Quantity to display').fill('1');
  await act(p, 'Move to shelf', 'StockShelf');
  await b(p, 'Build & land').click();
  await b(p, 'Factory').click();
  await b(p, 'Manage Bay 1').click();
  await expect(p.getByRole('dialog')).toContainText('Starved');
  await shot(p, 'starved');
  await act(p, 'Turn off', 'ConfigureProducer');
  await expect(p.getByRole('dialog')).toContainText('Off · Bay 1');
  await shot(p, 'off');
});
