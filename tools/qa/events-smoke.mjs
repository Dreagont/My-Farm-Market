// node --import tsx tools/qa/events-smoke.mjs <built base URL> [--device]
// Real elapsed time. Import through the player UI. Never write browser storage from the harness.
import { chromium, expect } from '@playwright/test';
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { cpus, release } from 'node:os';
import { earlyStore, commit } from '../../tests/fixtures/p04.ts';
import { frontier, familyMap } from '../../src/content/world.ts';
import { exportSave, importSave } from '../../src/platform/saveTransfer.ts';

const device = process.argv.includes('--device');
const base = new URL(process.argv[2]);
const build = JSON.parse(await readFile('dist/build-meta.json', 'utf8'));
const folder = process.env.P05_CAPTURE;
if (folder) await mkdir(folder, { recursive: true });
const browser = await chromium.launch(
  device
    ? {
        channel: 'chrome',
        args: ['--use-gl=angle', '--use-angle=d3d11', '--enable-gpu', '--force_high_performance_gpu'],
      }
    : {
        executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
        args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
      },
);
const errors = [];
try {
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, locale: 'vi-VN' });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const b = (name) => page.getByRole('button', { name, exact: typeof name === 'string' });
  const click = async (name) => {
    await b(name).click();
  };
  const shot = async (name) => {
    if (folder) await page.screenshot({ path: folder + '/' + name + '.png' });
  };
  const read = async (database = 'my-farm-market') =>
    importSave(
      await page.evaluate(
        (name) =>
          new Promise((resolve, reject) => {
            const request = indexedDB.open(name);
            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
              const db = request.result,
                row = db.transaction('profiles').objectStore('profiles').get('main');
              row.onerror = () => reject(row.error);
              row.onsuccess = () => {
                db.close();
                resolve(row.result);
              };
            };
          }),
        database,
      ),
    );
  const visit = async (entry) => {
    await page.goto(new URL(entry + '?events=' + build.buildId, base).href);
    await expect(b('New Farm')).toBeEnabled({ timeout: 30000 });
    await expect(page.getByTestId('build-id')).toHaveText(build.buildId);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  };
  const restore = async (buffer) => {
    await page
      .locator('input[type=file]')
      .setInputFiles({ name: 'events.json', mimeType: 'application/json', buffer });
    await click('Confirm import');
    await page.locator('canvas[data-world]').waitFor();
  };
  await visit('./');
  const now = Date.now();
  let s = earlyStore(now - 480000);
  const plot = frontier(familyMap, s.world.maps.farm_home.ownedPlotIds).keys().next().value;
  s = commit(s, { type: 'PurchasePlot', targetId: plot, payload: { price: '150' } });
  s = commit(s, { type: 'SowMega', targetId: 'mega:farm_home', payload: { sequence: '0' } });
  for (const [tier, price] of [
    [2, '200'],
    [3, '800'],
  ])
    s = commit(s, { type: 'UpgradeStore', targetId: s.store.id, payload: { tier, price } });
  s = commit(s, { type: 'CallRush', targetId: s.store.id, payload: { sequence: '0' } }, now - 22000);
  s = commit(s, { type: 'StockShelf', targetId: s.store.id, payload: { sku: 'carrot', qty: '100' } }, now);
  await restore(Buffer.from(exportSave(s, now)));
  await click('Watch stall');
  const info = await page.evaluate(() => {
    const canvas = document.querySelector('canvas[data-world]');
    const gl = canvas.getContext('webgl2');
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const data = (window.rushTrace = {
      frames: [],
      long: [],
      groups: [],
      peak: 0,
      pool: 0,
      coins: 0,
      flights: 0,
      observed: 0,
    });
    let previous,
      start = 0;
    const observer = new PerformanceObserver((list) => {
      for (const e of list.getEntries())
        if (start && e.startTime >= start) data.long.push([e.startTime, e.duration]);
    });
    observer.observe({ type: 'longtask' });
    function frame(t) {
      const retail = JSON.parse(canvas.dataset.world).retail;
      if (retail.group) {
        start ||= t;
        if (previous) data.frames.push(Math.round((t - previous) * 100) / 100);
        previous = t;
        data.observed = t - start;
        if (data.groups.at(-1) !== retail.group) data.groups.push(retail.group);
        data.peak = Math.max(data.peak, retail.visible);
        data.pool = Math.max(data.pool, retail.limit);
        data.coins += Number(retail.coin);
        data.flights = Math.max(data.flights, document.querySelectorAll('.flight').length);
      } else if (start) {
        observer.disconnect();
        data.done = true;
        return;
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return {
      renderer: ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
      preset: canvas.dataset.preset,
      dpr: devicePixelRatio,
    };
  });
  if (device) expect(info.renderer).toMatch(/RTX 5070 Ti/);
  const sales = new Map();
  const collect = async () => {
    const state = await read();
    const { startUtc, endUtc } = state.rush;
    for (const row of state.store.sales ?? [])
      if (row.occurredAtUtc > startUtc && row.occurredAtUtc <= endUtc) sales.set(row.eventId, row.total);
    return state;
  };
  await page.waitForFunction(() => window.rushTrace.groups.length > 0, null, { timeout: 18000 });
  const restock = async () => {
    await click(/^Shopping Rush/);
    await click(/^Restock [0-9]/);
    await expect(page.locator('.panel-body')).not.toHaveAttribute('aria-busy', 'true');
    await click('Watch checkout');
  };
  let refills = 0,
    stage = 'Active';
  while (stage === 'Active') {
    const state = await collect();
    stage = state.rush.phase;
    if (state.rush.units >= BigInt((refills + 1) * 70) && refills < 2) {
      // Software rendering can keep a click pending longer than the 16-sale
      // receipt history. Keep reading committed snapshots during those clicks.
      // Leave the hardware measurement's sampling and input sequence unchanged.
      if (device) await restock();
      else {
        let busy = true;
        const observe = async () => {
          while (busy) {
            await page.waitForTimeout(500);
            await collect();
          }
        };
        await Promise.all([
          restock().finally(() => {
            busy = false;
          }),
          observe(),
        ]);
      }
      refills++;
    }
    if (stage === 'Active') await page.waitForTimeout(1000);
    if (Date.now() > now + 90000) throw Error('Rush did not settle');
  }
  await page.waitForFunction(() => window.rushTrace.done);
  const report = await collect();
  const trace = await page.evaluate(() => window.rushTrace);
  const sorted = trace.frames.slice().sort((a, b) => a - b);
  trace.p95 = sorted[Math.ceil(sorted.length * 0.95) - 1];
  expect(trace.groups).toEqual(Array.from({ length: 15 }, (_, i) => i + 1));
  expect(trace.peak).toBeLessThanOrEqual(trace.pool);
  expect(trace.coins).toBeGreaterThan(0);
  expect(trace.flights).toBeGreaterThan(0);
  expect(report.rush).toMatchObject({ units: 200n, potential: 200n, emptyMs: 0, phase: 'Summary' });
  expect(sales.size).toBe(200);
  expect([...sales.values()].reduce((a, b) => a + b, 0n)).toBe(report.rush.revenue);
  await expect(b('Done')).toBeVisible();
  await shot('full-rush-report');
  await click('Done');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await click(/^Mega Crop/);
  await click('Call crane');
  await expect(b('Skip')).toBeVisible();
  const lifted = await read();
  const pending = lifted.mega.cycle.pending;
  // Ordinary checkout continues behind the choice. Reconcile any intervening
  // sales by ID, keeping the harvest and sale ledgers separate.
  const reconcile = (state, prior, megaCoins) => {
    const extra = state.store.sales.filter((row) => BigInt(row.eventId.split(':')[1]) > prior.stats.sold);
    expect(BigInt(extra.length)).toBe(state.stats.sold - prior.stats.sold);
    const delta = extra.reduce((n, row) => n + row.total, 0n) + megaCoins;
    expect(state.wallet.coins - prior.wallet.coins).toBe(delta);
    expect(state.mega.revenue - prior.mega.revenue).toBe(megaCoins);
  };
  reconcile(lifted, report, 0n);
  await page.reload();
  await expect(b('New Farm')).toBeEnabled({ timeout: 30000 });
  await click('Continue');
  await expect(b('Display')).toBeEnabled();
  const resumed = await read();
  expect(resumed.mega.cycle.pending).toEqual(pending);
  reconcile(resumed, lifted, 0n);
  await shot('restored-choice');
  const downloading = page.waitForEvent('download');
  await click('Close');
  await click('Export save');
  const file = await readFile(await (await downloading).path());
  // The two farms diverge at the exported snapshot. Check every segment
  // before its ordinary checkouts roll out of the retained receipt window.
  const exported = importSave(file.toString());
  expect(exported.mega.cycle.pending).toEqual(pending);
  reconcile(exported, resumed, 0n);
  await click(/^Mega Crop/);
  await click('Display');
  await expect.poll(async () => (await read()).inventory.megaShowcase).toEqual([pending]);
  await visit('preview/');
  await expect(b('Continue')).toHaveCount(0);
  await restore(file);
  const preview = 'my-farm-market-preview';
  const imported = await read(preview);
  expect(imported.mega.cycle.pending).toEqual(pending);
  reconcile(imported, exported, 0n);
  await click(/^Sell ·/);
  await expect.poll(async () => (await read(preview)).mega.revenue).toBe(pending.price);
  const paid = await read(preview);
  reconcile(paid, imported, pending.price);
  await page.reload();
  await expect(b('New Farm')).toBeEnabled({ timeout: 30000 });
  await click('Continue');
  await expect(b(/^Mega Crop/)).toBeVisible();
  const sold = await read(preview),
    kept = await read();
  expect(kept.inventory.megaShowcase).toEqual([pending]);
  reconcile(kept, exported, 0n);
  reconcile(sold, paid, 0n);
  expect(sold.mega.choice).toBe('sell');
  expect(sold.mega.cycle).toBeUndefined();
  expect(sold.rush).toEqual(kept.rush);
  expect(errors).toEqual([]);
  const evidence = {
    build,
    base: base.href,
    utc: new Date().toISOString(),
    browser: browser.version(),
    cpu: cpus()[0].model,
    os: release(),
    viewport: '1366x768',
    ...info,
    refills,
    checkouts: sales.size,
    report: report.rush,
    pending,
    root: kept.mega.choice,
    preview: sold.mega.choice,
    errors,
    trace,
  };
  const json = (o) => JSON.stringify(o, (_, v) => (typeof v === 'bigint' ? String(v) : v), 2);
  if (folder) await writeFile(folder + '/events.json', json(evidence) + '\n');
  console.log(json({ ...evidence, trace: { ...trace, frames: trace.frames.length } }));
} finally {
  await browser.close();
}
