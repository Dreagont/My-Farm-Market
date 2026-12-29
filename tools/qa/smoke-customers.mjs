// Run with node --import tsx against npm run preview.
// Use one valid post-harvest export in three fresh contexts. No page clock hooks.
import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { F00_NEW, plant, harvest } from '../../tests/fixtures/foundation.ts';
import { prepare } from '../../src/sim/commands.ts';
import { exportSave, importSave } from '../../src/platform/saveTransfer.ts';
import { advanceTo } from '../../src/sim/scheduler.ts';

const slice = process.argv.includes('--slice');
const fresh = F00_NEW();
const planted = prepare(fresh, plant, 0, true);
assert(planted.ok);
const picked = prepare(planted.state, harvest, 15000, true);
assert(picked.ok);
advanceTo(planted.state, 15000, 'online');
const source = exportSave(slice ? planted.state : picked.state, 15000);
const { buildId } = JSON.parse(await readFile('dist/build-meta.json', 'utf8'));
const server = slice
  ? await (await import('vite')).preview({ preview: { port: 4189, host: '127.0.0.1', strictPort: true } })
  : null;
const browser = await chromium.launch(
  slice
    ? { channel: 'chrome', args: ['--use-angle=d3d11', '--force_high_performance_gpu'] }
    : {
        executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
        args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
      },
);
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
    const preset = limit === 16 ? 'Ultra' : limit === 8 ? 'Medium' : 'Low';
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    if (slice && !limit) await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.goto('http://127.0.0.1:' + (slice ? 4189 : 4173) + '/My-Farm-Market/preview/');
    assert.equal(await p.getByTestId('build-id').innerText(), buildId);
    await p
      .locator('input[type=file]')
      .setInputFiles({ name: 'f01.json', mimeType: 'application/json', buffer: Buffer.from(source) });
    await b('Confirm import').click();
    if (!slice || !limit) await setting('Effects · On');
    if (slice && limit) await setting('Sound · Off');
    if (limit !== 16) await setting('Customers · 16');
    if (!limit) await setting('Customers · 8');
    await p.waitForFunction(
      (n) => JSON.parse(document.querySelector('canvas[data-world]').dataset.world).retail.limit === n,
      limit,
    );
    if (slice) {
      const modes = ['Medium', 'High', 'Ultra', 'Low'];
      for (let i = 0; i < modes.indexOf(preset); i++) {
        await setting('Graphics · ' + modes[i]);
        await p.waitForSelector('canvas[data-world][data-preset=' + modes[i + 1] + ']');
      }
      await b('Harvest').click();
      await b('Stock shelf · 4').waitFor();
      await canvas.focus();
      await p.keyboard.down('d');
      await p.waitForTimeout(125);
      await p.keyboard.up('d');
      await p.waitForFunction(
        () => !JSON.parse(document.querySelector('canvas[data-world]').dataset.world).walking,
      );
      const v = await canvas.evaluate((c) => JSON.parse(c.dataset.world));
      assert(v.carrying);
    }
    await b('Watch stall').click();
    const before = await download();
    assert.equal(before.stats.harvested, 4n);
    assert.equal(before.wallet.coins, 0n);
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
    assert.deepEqual(errors, []);
    results.push({
      ...(slice
        ? {
            preset,
            muted: !limit,
            reduced: !limit,
            effects: !!limit,
            harvest: String(before.stats.harvested),
            matchedHeadless: true,
          }
        : {}),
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
  const output = JSON.stringify(
    { buildId, seed: fresh.rng.seed, fx: slice ? 'per case' : false, results },
    null,
    2,
  );
  console.log(output);
  if (slice)
    await (
      await import('node:fs/promises')
    ).writeFile('docs/evidence/P16/' + buildId + '/parity.json', output);
} finally {
  await browser.close();
  await server?.close();
}
