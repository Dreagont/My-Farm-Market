// Unmodified browser clock and randomness. Inspect the durable profile, never write it from the harness.
import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
const { buildId } = JSON.parse(readFileSync('dist/build-meta.json', 'utf8'));
const base = process.argv[2] ?? 'http://127.0.0.1:4173/My-Farm-Market/';
const folder = process.env.P16_CAPTURE;
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
});
try {
  for (const [entry, database] of [
    ['', 'my-farm-market'],
    ['preview/', 'my-farm-market-preview'],
  ]) {
    const capture = folder
      ? folder + '/' + (entry ? 'preview' : 'release')
      : entry
        ? process.env.P03_CAPTURE
        : undefined;
    const p = await browser.newPage({ viewport: { width: 1366, height: 768 }, locale: 'vi-VN' });
    const errors = [],
      timeline = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await p.goto(base + entry + '?build=' + buildId);
    assert.equal(await p.locator('html').getAttribute('lang'), 'en');
    assert.equal(await p.getByTestId('build-id').innerText(), buildId);
    const b = (name) => p.getByRole('button', { name, exact: true });
    const canvas = p.locator('canvas[data-world]');
    const panel = p.locator('.farm-panel');
    async function save() {
      return p.evaluate(
        (dbName) =>
          new Promise((resolve) => {
            const req = indexedDB.open(dbName);
            req.onsuccess = () => {
              const db = req.result;
              const get = db.transaction('profiles').objectStore('profiles').get('main');
              get.onsuccess = () => {
                db.close();
                resolve(JSON.parse(get.result).save);
              };
            };
          }),
        database,
      );
    }
    await p.evaluate(() => {
      const samples = (window.motion = []);
      let previous = 0;
      function sample(t) {
        const c = document.querySelector('canvas[data-world]');
        if (c) {
          const w = JSON.parse(c.dataset.world);
          samples.push([
            Math.round(t),
            Math.round(t - previous),
            w.stageIndex,
            w.retail?.phase,
            w.retail?.paid,
            w.retail?.basket,
            w.retail?.visible,
          ]);
          previous = t;
        }
        requestAnimationFrame(sample);
      }
      requestAnimationFrame(sample);
    });
    const start = Date.now();
    async function shot(label) {
      const s = await save();
      const world = await canvas.evaluate((c) => JSON.parse(c.dataset.world));
      timeline.push({
        label,
        wallMs: Date.now() - start,
        utc: s.header.simulatedThroughUtc,
        revision: s.header.revision,
        persistedField: s.fields[0].crop.kind,
        stageIndex: world.stageIndex,
        serviceQ: s.store.serviceQ,
        coins: s.wallet.coins,
        sold: s.stats.sold,
        stacks: s.inventory.stacks.map((x) => [x.place, x.qty]),
        camera: [world.x, world.y, world.z],
        retail: world.retail,
      });
      if (capture) await p.screenshot({ path: capture + '/' + label + '.png' });
      return s;
    }
    await b('New Farm').click();
    await p.getByLabel('Farm name').fill('Willow & Pine');
    await b('Confirm').click();
    await canvas.waitFor();
    const fresh = await shot('starter');
    assert.equal(fresh.seedBook.starter, 'carrot');
    assert.equal(fresh.wallet.coins, '0');
    await b('Plant carrots · Free').focus();
    const planted = Date.now();
    await p.keyboard.press('Enter');
    await panel.getByText(/Carrots ready/).waitFor();
    await p.waitForTimeout(550);
    await shot('sown');
    await b('Cancel crop').click();
    await p.keyboard.press('Escape');
    await p.waitForTimeout(4400);
    await shot('growing');
    await b('Harvest').waitFor();
    assert(Date.now() - planted >= 15000);
    await shot('ready');
    await b('Harvest').click();
    await p.locator('[data-action=stock]').waitFor();
    await shot('harvest');
    await b('Watch stall').click();
    await b('Inventory').click();
    const qty = p.getByRole('spinbutton');
    await qty.fill('11');
    assert(await b('Move to shelf').isDisabled());
    await qty.fill('3');
    await shot('inventory-wide');
    await p.setViewportSize({ width: 1024, height: 768 });
    await shot('inventory');
    // Begin close to the start of a real service interval so the shopper's entire path is visible.
    const active = await save();
    const fraction =
      (Number(active.store.serviceQ) / 10000 +
        (await p.evaluate(() => Date.now())) -
        active.header.simulatedThroughUtc) %
      5000;
    if (fraction > 350) await p.waitForTimeout(5100 - fraction);
    await p.keyboard.press('Enter');
    await panel.getByText(/On shelf: 3/).waitFor();
    await shot('stock');
    await panel.getByText(/Sold: [1-9]/).waitFor({ timeout: 15000 });
    await p.waitForFunction(
      () => JSON.parse(document.querySelector('canvas[data-world]').dataset.world).retail.paid === 'retail:1',
      null,
      { timeout: 4500 },
    );
    const paid = await shot('checkout');
    await p.waitForTimeout(780);
    await shot('leaving');
    const motion = await p.evaluate(() => window.motion);
    const intervals = motion
      .slice(1)
      .map((x) => x[1])
      .sort((a, b) => a - b);
    const p95 = intervals[Math.floor(intervals.length * 0.95)];
    if (capture) writeFileSync(capture + '/motion.json', JSON.stringify(motion) + '\n');
    assert.equal(paid.stats.sold, '1');
    assert.equal(paid.store.sales[0].total, paid.wallet.coins);
    assert.equal(
      paid.inventory.stacks.filter((x) => x.place === 'store.shelf').reduce((n, x) => n + Number(x.qty), 0),
      2,
    );
    assert.equal(BigInt(paid.wallet.coins), 40n * BigInt(paid.store.sales[0].multiplier));
    assert.equal(paid.wallet.coins, paid.wallet.lifetimeRetailRevenue);
    assert.equal(paid.receipts.length, 3);
    await p.reload();
    await b('Continue').click();
    await canvas.waitFor();
    const resumed = await shot('resumed');
    assert.equal(resumed.header.saveId, fresh.header.saveId);
    assert.deepEqual(resumed.seedBook, paid.seedBook);
    assert(BigInt(resumed.stats.sold) >= 1n);
    assert.deepEqual(errors, []);
    const result = {
      entry,
      database,
      buildId,
      p95,
      browser: browser.version(),
      base,
      seed: fresh.rng.seed,
      variant: fresh.world.maps.farm_home.variant,
      timeline,
      receipts: paid.receipts,
      sales: paid.store.sales,
      errors,
    };
    if (capture) writeFileSync(capture + '/ledger.json', JSON.stringify(result, null, 2) + '\n');
    console.log(JSON.stringify(result));
    await p.context().close();
  }
} finally {
  await browser.close();
}

// An explicit deployment target also needs the real-time Rush and Mega transfer
// walkthrough. Run in a fresh browser before Pages can seal the publication.
if (process.argv[2]) {
  await import('tsx/esm');
  await import('./events-smoke.mjs');
  await import('./finds-smoke.mjs');
  await import('./production-smoke.mjs');
  await import('./opening-smoke.mjs');
}
