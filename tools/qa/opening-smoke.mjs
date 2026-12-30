// Native time, ordinary import and desktop UI. No state injection or fake clock.
import { chromium, expect } from '@playwright/test';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { stocked } from '../../tests/fixtures/p17.ts';
import { exportSave } from '../../src/platform/saveTransfer.ts';
import { disk } from '../../tests/e2e/online.ts';
const { buildId } = JSON.parse(readFileSync('dist/build-meta.json', 'utf8'));
const base = process.argv[2] ?? 'http://127.0.0.1:4173/My-Farm-Market/';
const dir = process.env.P17_EVIDENCE;
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  args: [
    '--no-sandbox',
    '--enable-unsafe-swiftshader',
    '--use-angle=swiftshader',
    ...(dir ? ['--disable-gpu-compositing'] : []),
  ],
});
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  if (dir) await p.addInitScript(() => localStorage.setItem('mfm.release.quality', 'Low'));
  const button = (name) => p.getByRole('button', { name, exact: typeof name === 'string' });
  const canvas = p.locator('canvas[data-world]');
  const view = () => canvas.evaluate((el) => JSON.parse(el.dataset.world));
  const shot = async (key) => {
    if (!dir) return;
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + '/' + key + '.json', JSON.stringify(await view(), null, 2) + '\n');
    await p.screenshot({ path: dir + '/' + key + '.png' });
  };
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });

  await p.goto(new URL('?opening=' + buildId, base).href);
  await expect(button('New Farm')).toBeEnabled({ timeout: 30000 });
  await expect(p.getByTestId('build-id')).toHaveText(buildId);
  const time = Date.now();
  const buffer = Buffer.from(exportSave(stocked(time), time));
  await p
    .locator('input[type=file]')
    .setInputFiles({ name: 'family.json', mimeType: 'application/json', buffer });
  await button('Confirm import').click();
  await canvas.waitFor();
  await button('Grand Opening').press('Enter');
  await shot('preview');
  const capture = dir ? await p.context().newCDPSession(p) : undefined;
  if (capture) {
    let frame = 0;
    mkdirSync(dir + '/frames', { recursive: true });
    capture.on('Page.screencastFrame', ({ data, sessionId }) => {
      void capture.send('Page.screencastFrameAck', { sessionId });
      writeFileSync(
        dir + '/frames/' + String(frame++).padStart(4, '0') + '.jpg',
        Buffer.from(data, 'base64'),
      );
    });
    await capture.send('Page.startScreencast', { format: 'jpeg', quality: 88, everyNthFrame: 1 });
  }
  await button(/Open supermarket/).click();
  await expect.poll(async () => (await disk(p)).world.businessStage, { timeout: 15000 }).toBe('growing');
  const s = await disk(p),
    record = s.world.completedExpansions.grand_opening;
  expect(record.fee).toBe('20000');
  expect(s.world.maps.market.serviceBayAssignments['market.proc.00']).toBe('producer:1');
  expect(s.world.maps.farm_home.ownedPlotIds).toEqual(record.assets.owned);
  expect(s.employees).toHaveLength(3);
  expect(s.store.tier).toBe(4);
  expect(s.rush).toBeUndefined();
  expect(s.grants['grant.grand_opening_rush']).toBe(true);
  await expect.poll(async () => (await view()).id, { timeout: 15000 }).toBe('market');
  await expect(button('Skip celebration')).toHaveCount(0, { timeout: 10000 });
  if (capture) await capture.send('Page.stopScreencast');
  await shot('market');
  const sale = (await disk(p)).store.sales.at(-1);
  expect(sale.sku).toBe('carrot');
  await p.keyboard.press('2');
  await expect.poll(async () => (await view()).id, { timeout: 15000 }).toBe('farm_home');
  await shot('mixed');
  await expect
    .poll(async () => Number((await disk(p)).stats.sold), { timeout: 15000 })
    .toBeGreaterThan(Number(s.stats.sold));
  await button('Business overview').press('Enter');
  await shot('overview');
  await button('Employees').press('Enter');
  await button(/Train 1 ·/).press('Enter');
  await expect.poll(async () => (await disk(p)).employees[0].level, { timeout: 15000 }).toBe(1);
  await expect(p.locator('.panel-body[aria-busy=true]')).toHaveCount(0, { timeout: 15000 });
  await shot('crew');
  await button('Business').press('Enter');
  await button('Displays').press('Enter');
  await shot('displays');
  await button('Edit floor plan').press('Enter');
  await shot('plan');
  await p.keyboard.press('Escape');
  await p.setViewportSize({ width: 1024, height: 768 });
  await button('1 Market').click();
  await expect.poll(async () => (await view()).id, { timeout: 15000 }).toBe('market');
  await shot('compact');
  await p.reload();
  // A reload can interrupt pagehide before its lease release commits.
  // Continue also works in a read-only tab, so verify actual write access.
  await expect(button('New Farm')).toBeEnabled({ timeout: 30000 });
  await button('Continue').click();
  await canvas.waitFor();
  expect((await view()).id).toBe('market');
  const after = await disk(p);
  expect(after.world.completedExpansions.grand_opening).toEqual(record);
  expect(after.employees[0].level).toBe(1);
  expect(after.wallet.lifetimeSpending).toBe(String(BigInt(s.wallet.lifetimeSpending) + 1500n));
  expect(after.grants['grant.grand_opening_rush']).toBe(true);
  expect(after.receipts.filter((r) => r.events[0].type === 'ExpandBusiness')).toHaveLength(1);
  await expect(button('Skip celebration')).toHaveCount(0);
  await button('Business overview').click();
  const ticket = button(/Use opening Rush/);
  await expect(ticket).toBeEnabled();
  await ticket.focus();
  await expect(ticket).toBeFocused();
  await p.keyboard.press('Enter');
  await expect(p.locator('.panel-body[aria-busy=true]')).toHaveCount(0, { timeout: 15000 });
  await expect(p.locator('.panel-error')).toHaveText('');
  await expect
    .poll(async () => (await disk(p)).grants['grant.grand_opening_rush'], { timeout: 15000 })
    .toBe(false);
  const final = await disk(p);
  expect(final.rush.endUtc - final.rush.startUtc).toBe(60000);
  expect(final.rush.startUtc - final.receipts.at(-1).appliedAtUtc).toBe(30000);
  expect(errors).toEqual([]);
  const result = {
    buildId,
    base,
    elapsedMs: Date.now() - time,
    fee: record.fee,
    plots: record.assets.owned.length,
    bays: after.world.maps.market.serviceBayAssignments,
    staff: after.employees,
    sale,
    soldAtCommit: s.stats.sold,
    soldOnReload: after.stats.sold,
    wallet: after.wallet,
    spentAtOpening: s.wallet.lifetimeSpending,
    entitlementAfterReload: after.grants['grant.grand_opening_rush'],
    rush: final.rush,
    errors,
  };
  console.log('P17 Grand Opening ' + JSON.stringify(result));
  if (dir) writeFileSync(dir + '/loopback.json', JSON.stringify(result, null, 2) + '\n');
} finally {
  await browser.close();
}
