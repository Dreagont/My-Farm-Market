// Native wall clock, isolated Family Farm F01 import, ordinary UI actions only.
import { chromium, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { gardens } from '../../tests/fixtures/p07.ts';
import { exportSave } from '../../src/platform/saveTransfer.ts';
import { disk } from '../../tests/e2e/online.ts';
const { buildId } = JSON.parse(readFileSync('dist/build-meta.json', 'utf8'));
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
});
try {
  const p = await browser.newPage({ viewport: { width: 1024, height: 768 } });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const button = (name) => p.getByRole('button', { name, exact: true });
  const act = async (name, type) => {
    const prior = (await disk(p)).receipts.at(-1).commandId;
    await button(name).press('Enter');
    await expect
      .poll(
        async () => {
          const r = (await disk(p)).receipts.at(-1);
          return r.commandId !== prior && r.events[0].type;
        },
        { timeout: 15000 },
      )
      .toBe(type);
    await expect(p.locator('.panel-body[aria-busy=true]')).toHaveCount(0, { timeout: 15000 });
  };
  await p.goto(new URL('?production=' + buildId, process.argv[2]).href);
  await expect(button('New Farm')).toBeEnabled({ timeout: 30000 });
  await expect(p.getByTestId('build-id')).toHaveText(buildId);
  const time = Date.now();
  const buffer = Buffer.from(exportSave(gardens(time), time));
  await p
    .locator('input[type=file]')
    .setInputFiles({ name: 'gardens.json', mimeType: 'application/json', buffer });
  await button('Confirm import').click();
  await p.locator('canvas[data-world]').waitFor();
  const frames = await p.evaluateHandle(() => {
    const gaps = [];
    let last;
    function frame(time) {
      if (last) gaps.push(time - last);
      last = time;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return gaps;
  });
  await button('Build & land').click();
  await button('Production').press('Enter');
  await act('Give 8 carrots', 'Restaurant');
  await button('Place kit').press('Enter');
  await button('Place Chicken coop').press('Enter');
  await act('Garden 5', 'BuildProducer');
  await act('Feed once', 'StartBatch');
  await button('Factory').press('Enter');
  await button('Place Juicer').press('Enter');
  await act('Bay 1', 'BuildProducer');
  await act('Start once', 'StartBatch');
  await expect
    .poll(async () => (await disk(p)).operations.units.map((u) => u.made), {
      timeout: 70000,
      intervals: [1000, 2000],
    })
    .toEqual(['2', '1']);
  await expect(p.getByRole('dialog')).toContainText('Starved', { timeout: 15000 });
  await button('Close').click();
  await button('Inventory').click();
  await p.getByLabel('Product', { exact: true }).selectOption('apple_juice');
  await act('Move to shelf', 'StockShelf');
  await expect.poll(async () => (await disk(p)).family.sold.apple_juice, { timeout: 20000 }).toBe('1');
  const paid = await disk(p);
  const sale = paid.store.sales.at(-1);
  expect(sale.sku).toBe('apple_juice');
  expect(BigInt(sale.total)).toBe((600n * BigInt(sale.demandBps ?? 10000)) / 10000n);
  const timing = await frames.evaluate((gaps) => ({
    count: gaps.length,
    p95: gaps.sort((a, b) => a - b)[Math.ceil(0.95 * gaps.length) - 1],
  }));
  await p.reload();
  await button('Continue').click();
  await p.locator('canvas[data-world]').waitFor();
  const s = await disk(p);
  expect(s.operations.units.map((u) => [u.kind, u.used, u.made])).toEqual([
    ['chicken', '1', '2'],
    ['juicer', '3', '1'],
  ]);
  expect(s.family.supplies.feed_basic).toBe('19');
  expect(s.inventory.stacks.some((i) => i.sku === 'apple' || i.sku === 'apple_juice')).toBe(false);
  expect(s.wallet).toEqual(paid.wallet);
  expect(BigInt(s.wallet.coins)).toBe(43750n + BigInt(sale.total));
  expect(s.orders).toEqual([]);
  expect(s.stats.sold).toBe('1201');
  expect(errors).toEqual([]);
  console.log(
    'P07 live walkthrough',
    JSON.stringify({
      buildId,
      browser: browser.version(),
      timing,
      time,
      elapsedMs: Date.now() - time,
      units: s.operations.units,
      sale,
      stacks: s.inventory.stacks,
      wallet: s.wallet,
      errors,
    }),
  );
} finally {
  await browser.close();
}
