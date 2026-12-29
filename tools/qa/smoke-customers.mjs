// Run with node --import tsx against npm run preview.
// Use one valid post-harvest export in three fresh contexts. No page clock hooks.
import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { F00_NEW, plant, harvest } from '../../tests/fixtures/foundation.ts';
import { prepare } from '../../src/sim/commands.ts';
import { exportSave, importSave } from '../../src/platform/saveTransfer.ts';
import { advanceTo } from '../../src/sim/scheduler.ts';

const fresh = F00_NEW();
const planted = prepare(fresh, plant, 0, true);
assert(planted.ok);
const picked = prepare(planted.state, harvest, 15000, true);
assert(picked.ok);
const source = exportSave(picked.state, 15000);
const { buildId } = JSON.parse(await readFile('dist/build-meta.json', 'utf8'));
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
});
const results = [];
try {
  for (const limit of [0, 8, 16]) {
    const p = await browser.newPage({ viewport: { width: 1024, height: 768 } });
    const b = (name) => p.getByRole('button', { name, exact: true });
    const canvas = p.locator('canvas[data-world]');
    const download = async () => {
      const d = p.waitForEvent('download');
      await b('Export save').click();
      return importSave(await readFile(await (await d).path(), 'utf8'));
    };
    const setting = async (name) => {
      await b('Settings').click();
      await b(name).click();
    };
    await p.goto('http://127.0.0.1:4173/My-Farm-Market/preview/');
    assert.equal(await p.getByTestId('build-id').innerText(), buildId);
    await p
      .locator('input[type=file]')
      .setInputFiles({ name: 'f01.json', mimeType: 'application/json', buffer: Buffer.from(source) });
    await b('Confirm import').click();
    await b('Watch stall').click();
    await setting('Effects · On');
    if (limit !== 16) await setting('Customers · 16');
    if (!limit) await setting('Customers · 8');
    await p.waitForFunction(
      (n) => JSON.parse(document.querySelector('canvas[data-world]').dataset.world).retail.limit === n,
      limit,
    );
    const before = await download();
    assert.equal(before.stats.sold, 0n);
    await b('Stock shelf · 4').click();
    await p
      .locator('.farm-panel')
      .getByText(/On shelf: [1-4]/)
      .waitFor();
    const observed = await canvas.evaluate((c) => JSON.parse(c.dataset.world).retail);
    assert.equal(observed.limit, limit);
    if (limit) assert(observed.visible > 0);
    else assert.equal(observed.visible, 0);
    await p
      .locator('.paid')
      .filter({ hasText: /Receipt #4/ })
      .waitFor({ timeout: 33000 });
    const after = await download();
    const r = after.receipts.at(-1);
    const command = {
      type: 'StockShelf',
      commandId: r.commandId,
      targetId: after.store.id,
      expectedRevision: String(r.revision - 1n),
      payload: { sku: 'carrot', qty: '4' },
    };
    before.header.revision = r.revision - 1n;
    const expected = prepare(before, command, r.appliedAtUtc, true);
    assert(expected.ok);
    advanceTo(expected.state, after.header.simulatedThroughUtc, 'online');
    expected.state.header.revision = after.header.revision;
    assert.deepEqual(after, expected.state);
    assert.equal(after.wallet.coins, 160n);
    assert.equal(after.inventory.stacks.length, 0);
    results.push({
      limit,
      observed,
      coins: String(after.wallet.coins),
      sold: String(after.stats.sold),
      receipts: after.store.sales.map((r) => r.eventId),
      stockUtc: r.appliedAtUtc,
      paidUtc: after.store.sales.map((r) => r.occurredAtUtc),
    });
    await p.close();
  }
  console.log(JSON.stringify({ buildId, seed: fresh.rng.seed, fx: false, results }, null, 2));
} finally {
  await browser.close();
}
