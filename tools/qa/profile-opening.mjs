// Only the two districts unlocked at Grand Opening. Compare assets and one
// renderer across round trips on the release root, with real browser time.
import { chromium, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { opened, stocked } from '../../tests/fixtures/p17.ts';
import { exportSave } from '../../src/platform/saveTransfer.ts';
import { disk } from '../../tests/e2e/online.ts';
const { buildId } = JSON.parse(readFileSync('dist/build-meta.json', 'utf8'));
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  args: [
    '--no-sandbox',
    '--disable-gpu-compositing',
    '--enable-unsafe-swiftshader',
    '--use-angle=swiftshader',
  ],
});
try {
  const page = await browser.newPage({ viewport: { width: 1024, height: 768 } });
  const cdp = await page.context().newCDPSession(page);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    localStorage.setItem('mfm.release.quality', 'Low');
    window.draws = 0;
    for (const api of [WebGLRenderingContext, WebGL2RenderingContext])
      for (const key of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) {
        const fn = api.prototype[key];
        if (fn)
          api.prototype[key] = function (...args) {
            window.draws++;
            return fn.apply(this, args);
          };
      }
  });
  await page.goto('http://127.0.0.1:4173/My-Farm-Market/');
  await expect(page.getByTestId('build-id')).toHaveText(buildId);
  const now = Date.now(),
    s = opened(stocked(now));
  const buffer = Buffer.from(exportSave(s, now));
  await page
    .locator('input[type=file]')
    .setInputFiles({ name: 'market.json', mimeType: 'application/json', buffer });
  await page.getByRole('button', { name: 'Confirm import' }).click();
  const canvas = page.locator('canvas[data-world]');
  await canvas.waitFor();
  // Initialize Playwright's own per-world listeners before taking the baseline.
  // Avoid further locator calls between samples (they install instrumentation).
  await canvas.evaluate((e) => e.dataset.world);
  const stats = async () => {
    // Let the outgoing canvas events, flights and IDB requests drain before measuring retained listeners.
    await page.waitForTimeout(1100);
    await cdp.send('HeapProfiler.collectGarbage');
    const listeners = [];
    for (const expression of [
      'window',
      'document',
      'document.querySelector(".boot-shell")',
      'document.querySelector("canvas[data-world]")',
    ]) {
      const { result } = await cdp.send('Runtime.evaluate', { expression });
      const events = await cdp.send('DOMDebugger.getEventListeners', { objectId: result.objectId });
      listeners.push(events.listeners.map((e) => e.type).sort());
      await cdp.send('Runtime.releaseObject', { objectId: result.objectId });
    }
    await cdp.send('HeapProfiler.collectGarbage');
    const { jsEventListeners, nodes } = await cdp.send('Memory.getDOMCounters');
    const { usedSize } = await cdp.send('Runtime.getHeapUsage');
    return {
      listeners,
      jsEventListeners,
      nodes,
      usedSize,
      ...(await page.evaluate(() => {
        const e = document.querySelector('canvas[data-world]');
        return {
          resources: JSON.parse(e.dataset.resources),
          world: JSON.parse(e.dataset.world),
        };
      })),
    };
  };
  const roundTrips = [],
    marks = [];
  const start = await page.evaluate(() => performance.timeOrigin);
  for (let i = 1; i <= 110; i++) {
    const id = i % 2 ? 'market' : 'farm_home';
    const delay = await page.evaluate(async (id) => {
      const from = performance.now();
      [...document.querySelectorAll('.district-tabs button')]
        .find((b) => b.textContent.startsWith(id === 'market' ? '1' : '2'))
        .click();
      await new Promise((resolve) => {
        const draw = () => {
          const state = document.querySelector('canvas[data-world]')?.dataset.world;
          if (state && JSON.parse(state).id === id) resolve();
          else requestAnimationFrame(draw);
        };
        requestAnimationFrame(draw);
      });
      return performance.now() - from;
    }, id);
    if (i > 10) roundTrips.push(delay);
    if ([9, 10, 59, 60, 109, 110].includes(i)) {
      const snapshot = await stats();
      expect(snapshot.resources.views).toBe(1);
      marks.push(snapshot);
      console.error(i, id, delay, snapshot.jsEventListeners, snapshot.usedSize);
    }
    if (delay < 400) await page.waitForTimeout(400 - delay);
  }
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(start);
  console.error('Warm measurements', JSON.stringify({ roundTrips, marks }));
  expect(marks[4].resources).toEqual(marks[0].resources);
  expect(marks[5].resources).toEqual(marks[1].resources);
  expect(marks[4].listeners).toEqual(marks[0].listeners);
  expect(marks[5].listeners).toEqual(marks[1].listeners);

  await page.getByRole('button', { name: '1 Market' }).click();
  await page.waitForFunction(
    () => JSON.parse(document.querySelector('canvas[data-world]')?.dataset.world ?? '{}').id === 'market',
  );
  const frames = await page.evaluate(async () => {
    const samples = [];
    await new Promise((resolve) => {
      const start = performance.now();
      let prev = start;
      function sample(now) {
        if (prev > start) samples.push([now - prev, window.draws]);
        window.draws = 0;
        prev = now;
        if (now - start < 60000) requestAnimationFrame(sample);
        else resolve();
      }
      requestAnimationFrame(sample);
    });
    return samples;
  });
  const percentile = (a, p) => [...a].sort((a, b) => a - b)[Math.ceil(a.length * p) - 1];
  const final = await disk(page);
  expect(BigInt(final.stats.sold)).toBe(s.stats.sold + 90n);
  expect(final.world.completedExpansions.grand_opening.fee).toBe('20000');
  expect(errors).toEqual([]);
  console.log(
    JSON.stringify(
      {
        buildId,
        marks,
        roundTrips,
        median: percentile(roundTrips, 0.5),
        p95: percentile(roundTrips, 0.95),
        frames,
        p95Frame: percentile(
          frames.map((f) => f[0]),
          0.95,
        ),
        p95Draws: percentile(
          frames.map((f) => f[1]),
          0.95,
        ),
        sold: final.stats.sold,
        errors,
      },
      null,
      2,
    ),
  );
  expect(marks[4].jsEventListeners).toBeLessThanOrEqual(marks[0].jsEventListeners + 2);
  expect(marks[5].jsEventListeners).toBeLessThanOrEqual(marks[1].jsEventListeners + 2);
} finally {
  await browser.close();
}
