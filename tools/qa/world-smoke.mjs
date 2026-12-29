// Test an isolated browser profile on a production preview. Optional stress stays local.
import { chromium } from '@playwright/test';
import { writeFileSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const { buildId } = JSON.parse(readFileSync('dist/build-meta.json', 'utf8'));
const local = !process.argv[2];
const base = process.argv[2] ?? 'http://127.0.0.1:4173/My-Farm-Market/';
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
});
try {
  for (const entry of ['', 'preview/']) {
    const p = await browser.newPage({
      viewport: { width: 1024, height: 768 },
      locale: 'vi-VN',
      reducedMotion: 'reduce',
    });
    const errors = [],
      snapshots = [],
      cdp = await p.context().newCDPSession(p);
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    p.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    const url = (tail) => new URL(tail + '?build=' + buildId, base).href;
    await p.goto(url('demo.html'));
    await p.reload();
    assert.equal((await p.locator('#cash').innerText()).trim(), '1,250');
    await p.goto(url(entry));
    assert.equal(await p.locator('html').getAttribute('lang'), 'en');
    assert.equal(await p.getByTestId('build-id').innerText(), buildId);
    const b = (name) => p.getByRole('button', { name, exact: true });
    const canvas = p.locator('canvas[data-world]');
    const view = () => canvas.evaluate((c) => JSON.parse(c.dataset.world));
    await b('New Farm').click();
    await p.getByLabel('Farm name').fill('Đồi xanh');
    await b('Confirm').click();
    await canvas.waitFor();
    for (let i = 0; i < (local ? 20 : 1); i++) {
      if (i) {
        await b('Back to title').click();
        await canvas.waitFor({ state: 'detached' });
        await b('Continue').click();
        await canvas.waitFor();
      }
      for (let j = 0; j < (local ? 5 : 1); j++) {
        const trigger = b(j % 2 ? 'Settings' : 'Inventory');
        await trigger.click();
        await p.getByRole('dialog').waitFor();
        await p.keyboard.press('Escape');
        assert(await trigger.evaluate((e) => e === document.activeElement));
      }
      const resources = await canvas.evaluate((c) => JSON.parse(c.dataset.resources));
      assert.equal(resources.views, 1);
      assert.deepEqual(Object.values(resources.leases), [1, 1, 1, 1]);
      if (local && (i % 5 === 0 || i === 19)) {
        await cdp.send('HeapProfiler.collectGarbage');
        snapshots.push({
          i,
          resources,
          ...(await cdp.send('Memory.getDOMCounters')),
          heap: (await cdp.send('Runtime.getHeapUsage')).usedSize,
        });
      }
    }
    const button = b('Fit Map');
    await button.click();
    await p.waitForFunction(() => JSON.parse(document.querySelector('canvas').dataset.world).fit);
    const a = await view();
    assert.equal(a.id, 'farm_home');
    await canvas.click({ position: { x: a.x + 208 * a.z, y: a.y + 320 * a.z } });
    await p.waitForFunction(
      () => JSON.parse(document.querySelector('canvas').dataset.world).selection === 'plot:farm_home:0:0',
    );
    assert.equal((await view()).z, 2);
    await b('Plant carrots · Free').click();
    await p.getByText(/Carrots ready in/).waitFor();
    const wait = p.waitForEvent('download');
    await b('Export save').click();
    const bank = JSON.parse(readFileSync(await (await wait).path(), 'utf8')).save;
    assert.equal(bank.receipts.length, 1);
    assert.equal(bank.receipts[0].events[0].type, 'Plant');
    assert.equal(bank.world.maps.farm_home.layoutVersion, 2);
    await p.reload();
    await b('Continue').click();
    await canvas.waitFor();
    await p.getByRole('heading', { name: 'Đồi xanh' }).waitFor();
    assert.equal((await view()).selection, 'plot:farm_home:0:0');
    assert.deepEqual(errors, []);
    const report = {
      entry,
      buildId,
      browser: browser.version(),
      snapshots,
      errors,
      actions: bank.receipts.length,
    };
    if (local && entry)
      writeFileSync('docs/evidence/p02/mounts.json', JSON.stringify(report, null, 2) + '\n');
    console.log('World smoke PASS', base, report);
    await p.context().close();
  }
} finally {
  await browser.close();
}
