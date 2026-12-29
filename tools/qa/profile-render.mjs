// Local isolated Chromium, production preview. Use npm run preview on port 4173.
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';
import { cpus, release } from 'node:os';
import assert from 'node:assert/strict';
// Repeat the same 60 s Medium route without the switch stress test or replacing the original trace.
// Isolate browser composition on the software renderer. The WebGL pipeline stays enabled.
const compositor = process.argv.includes('--compositor-1920');
const repeat = compositor || process.argv.includes('--repeat-1366');
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  args: [
    '--no-sandbox',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    ...(compositor ? ['--disable-gpu-compositing'] : []),
  ],
});
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
const cdp = await page.context().newCDPSession(page);
const results = {
  utc: new Date().toISOString(),
  browser: browser.version(),
  cpu: cpus()[0].model,
  os: release(),
  viewport: [1366, 768],
  deviceScaleFactor: 1,
  passes: {},
  snapshots: [],
  swaps: [],
};
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
const stats = (values) => {
  const sorted = values.slice().sort((a, b) => a - b);
  return [0.5, 0.95, 0.99].map((p) => sorted[Math.ceil(sorted.length * p) - 1]);
};
async function counters(i) {
  await cdp.send('HeapProfiler.collectGarbage');
  const counts = await cdp.send('Memory.getDOMCounters');
  const { usedSize } = await cdp.send('Runtime.getHeapUsage');
  const snapshot = await page.locator('canvas').evaluate((c) => JSON.parse(c.dataset.resources));
  assert.equal(snapshot.views, 1);
  assert.equal(snapshot.targets, 2);
  assert.deepEqual(Object.values(snapshot.leases), [1, 1, 1, 1]);
  results.snapshots.push({ i, ...counts, usedSize, ...snapshot, workers: page.workers().length });
}
try {
  await page.addInitScript(() => {
    const raf = requestAnimationFrame.bind(window);
    let draws = 0;
    for (const key of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) {
      const proto = WebGL2RenderingContext.prototype;
      const draw = proto[key];
      proto[key] = function (...args) {
        draws++;
        return draw.apply(this, args);
      };
    }
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) window.measure?.long.push([entry.startTime, entry.duration]);
    }).observe({ type: 'longtask' });
    window.requestAnimationFrame = (callback) =>
      raf((time) => {
        const start = performance.now();
        draws = 0;
        callback(time);
        if (window.measure && draws)
          window.measure.draw.push([Math.round((performance.now() - start) * 100) / 100, draws]);
      });
  });
  await page.goto('http://127.0.0.1:4173/My-Farm-Market/preview/');
  await page.waitForSelector('canvas');
  await page.locator('summary').click();
  results.build = await page.getByTestId('build-id').textContent();
  results.gpu = await page.locator('canvas').evaluate((c) => {
    const gl = c.getContext('webgl2');
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  });
  results.payload = await page.evaluate(() =>
    performance.getEntriesByType('resource').reduce((s, r) => s + r.encodedBodySize, 0),
  );
  await page.selectOption('#pose', 'Walk');
  await page.selectOption('#zoom', '2');
  for (const [quality, width, height] of [
    ['Medium', 1366, 768],
    ['Low', 1366, 768],
    ['Medium', 1920, 1080],
    ['Medium', 1024, 768],
  ]) {
    if (repeat && (width !== (compositor ? 1920 : 1366) || quality !== 'Medium')) continue;
    await page.setViewportSize({ width, height });
    await page.selectOption('#quality', quality);
    await page.waitForSelector('canvas[data-preset=' + quality + ']');
    await page.waitForTimeout(1200);
    const trace = await page.evaluate(async () => {
      window.measure = { draw: [], long: [], frames: [], heap: [], inputToFrame: [] };
      const data = window.measure;
      const frame = () => new Promise(requestAnimationFrame);
      const first = await frame();
      let last = first;
      const pan = document.querySelector('#pan');
      let step = 0;
      while (last - first < 60000) {
        let start;
        if (last - first >= step * 1000 && step < 60) {
          pan.value = String(8 - Math.abs((step % 32) - 16));
          start = performance.now();
          pan.dispatchEvent(new Event('input', { bubbles: true }));
          step++;
        }
        const t = await frame();
        if (start !== undefined) data.inputToFrame.push(Math.round((performance.now() - start) * 10) / 10);
        data.frames.push(Math.round((t - last) * 100) / 100);
        last = t;
        if (data.frames.length % 60 === 0) data.heap.push(performance.memory?.usedJSHeapSize);
      }
      delete window.measure;
      return data;
    });
    assert.ok(trace.draw.length > 0);
    const summary = {
      rafMs: stats(trace.frames),
      cpuSubmitMs: stats(trace.draw.map((x) => x[0])),
      drawCalls: stats(trace.draw.map((x) => x[1])),
      long: trace.long.length,
      inputToFrameMs: stats(trace.inputToFrame),
    };
    results.passes[quality + width] = { width, height, quality, summary, trace };
    console.log(quality, width, summary);
  }
  if (!repeat) {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.selectOption('#quality', 'Medium');
    await page.waitForSelector('canvas[data-preset=Medium]');
    for (let j = 0; j < 110; j++) {
      const group = ['map.market', 'map.ranch', 'map.home'][j % 3];
      const dt = await page.evaluate(async (group) => {
        const s = document.querySelector('#surface');
        s.value = group;
        const t = performance.now();
        s.dispatchEvent(new Event('change', { bubbles: true }));
        while (!document.querySelector('canvas').dataset.resources.includes(group)) {
          if (performance.now() - t > 5000) throw Error('Bundle timed out ' + group);
          await new Promise(requestAnimationFrame);
        }
        return Math.round((performance.now() - t) * 10) / 10;
      }, group);
      results.swaps.push(dt);
      await page.waitForTimeout(Math.max(0, 400 - dt));
      if ([9, 59, 109].includes(j)) await counters(j + 1);
    }
    results.warmMs = stats(results.swaps.slice(10));
  }
  results.errors = errors;
  assert.deepEqual(errors, []);
  console.log(results.warmMs, results.snapshots);
  writeFileSync(
    compositor
      ? 'docs/evidence/p15/compositor-1920.json'
      : repeat
        ? 'docs/evidence/p15/repeat-1366.json'
        : 'docs/evidence/p15/profile.json',
    JSON.stringify(results) + '\n',
  );
} finally {
  await browser.close();
}
