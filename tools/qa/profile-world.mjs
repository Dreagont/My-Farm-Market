import { build, preview } from 'vite';
import { chromium } from '@playwright/test';
import { writeFileSync, readFileSync, mkdirSync, readdirSync } from 'node:fs';
import { cpus } from 'node:os';
import assert from 'node:assert/strict';
const outDir = '.world-profile.local',
  dest = 'docs/evidence/p02/';
mkdirSync(dest, { recursive: true });
const config = {
  configFile: false,
  base: '/My-Farm-Market/',
  build: { target: 'es2022', outDir, rolldownOptions: { input: 'tools/qa/districts.html' } },
  preview: { port: 4188, host: '127.0.0.1', strictPort: true },
};
await build(config);
const server = await preview(config);
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
const errors = [];
page.on('pageerror', (e) => {
  console.error(e);
  errors.push(e.message);
});
page.on('console', (m) => {
  if (m.type() === 'error') {
    console.error(m.text());
    errors.push(m.text());
  }
});
page.on('response', (r) => {
  if (r.status() >= 400) errors.push(r.url());
});
const result = {
  utc: new Date().toISOString(),
  browser: browser.version(),
  cpu: cpus()[0].model,
  dpr: 1,
  chunks: readdirSync(outDir + '/assets').filter((f) => f.endsWith('.js')),
  runs: [],
  errors,
};
const mount = (options) => page.evaluate((o) => window.harness.mount(o), options);
const shot = (name) => page.screenshot({ path: dest + name + '.png' });
try {
  await page.goto('http://127.0.0.1:4188/My-Farm-Market/tools/qa/districts.html');
  await page.waitForFunction(() => window.harness !== undefined);
  const short = process.argv.includes('--short');
  for (const variant of ['willow', 'orchard']) {
    const initial = await mount({ variant });
    console.log(initial);
    await shot(variant + '-fit');
    await page.evaluate(() => window.harness.detail());
    await shot(variant + '-detail');
    const before = readFileSync(dest + variant + '-detail.png');
    await page.evaluate(() => window.harness.render(1, false));
    assert.deepEqual(Buffer.compare(before, await page.screenshot()), 0);
  }
  for (const id of ['ranch', 'market']) {
    await mount({ id, tier: 9 });
    await shot(id);
  }
  if (!short) {
    const cdp = await page.context().newCDPSession(page);
    result.swaps = [];
    for (let i = 0; i <= 100; i++) {
      const state = await mount({ id: ['farm_home', 'ranch', 'market'][i % 3] });
      assert.equal(state.views, 1);
      assert.deepEqual(Object.values(state.leases), [1, 1, 1, 1]);
      if (i % 20 === 0) {
        await cdp.send('HeapProfiler.collectGarbage');
        result.swaps.push({
          i,
          ...state,
          ...(await cdp.send('Memory.getDOMCounters')),
          heap: (await cdp.send('Runtime.getHeapUsage')).usedSize,
        });
      }
    }
  }
  for (const width of short ? [1024] : [1024, 1366, 1920]) {
    const height = width === 1920 ? 1080 : 768;
    await page.setViewportSize({ width, height });
    for (const medium of [true, false])
      for (const variant of ['willow', 'orchard']) {
        await mount({ medium, variant });
        const stats = await page.evaluate((ms) => window.harness.trace(ms), short ? 600 : 60000);
        assert.equal(stats.same, true);
        result.runs.push({ variant, medium, width, height, ...stats });
        console.log(variant, medium, width, stats.p95, stats.maxCalls);
        if (!short) writeFileSync(dest + 'frames.json', JSON.stringify(result) + '\n');
      }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
