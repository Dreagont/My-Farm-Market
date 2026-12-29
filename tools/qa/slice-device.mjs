import { PNG } from 'pngjs';
import { build, preview } from 'vite';
import { chromium } from '@playwright/test';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { cpus, release } from 'node:os';
import { strict as assert } from 'node:assert';
const config = {
  configFile: false,
  base: '/My-Farm-Market/',
  build: {
    target: 'es2022',
    outDir: '.slice-profile.local',
    rolldownOptions: { input: 'tools/qa/districts.html' },
  },
  preview: { port: 4188, host: '127.0.0.1', strictPort: true },
};
const layers = process.argv.includes('--layers');
const quick = process.argv.includes('--quick') || layers;
const confirm = process.argv.includes('--confirm');
const folder =
  quick && !layers
    ? 'test-results/p16/'
    : confirm || layers
      ? 'docs/evidence/P16/' + JSON.parse(readFileSync('dist/build-meta.json')).buildId + '/device/'
      : 'docs/evidence/P16/device/';
mkdirSync(folder, { recursive: true });
const gpu = () =>
  execFileSync('nvidia-smi', [
    '--query-gpu=name,driver_version,utilization.gpu,memory.used,temperature.gpu',
    '--format=csv',
  ])
    .toString()
    .trim();
const bundle = await build(config);
const server = await preview(config);
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--use-gl=angle', '--use-angle=d3d11', '--enable-gpu', '--force_high_performance_gpu'],
});
try {
  const p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  await p.goto('http://127.0.0.1:4188/My-Farm-Market/tools/qa/districts.html');
  await p.waitForFunction(() => !!window.harness);
  const device = await p.evaluate(() => {
    const gl = document.querySelector('canvas').getContext('webgl2');
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    window.longs = [];
    new PerformanceObserver((list) =>
      list.getEntries().forEach((e) => window.longs.push([e.startTime, e.duration])),
    ).observe({ type: 'longtask' });
    return {
      adapter: gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
      version: gl.getParameter(gl.VERSION),
      dpr: devicePixelRatio,
    };
  });
  console.log(device);
  assert.match(device.adapter, /RTX 5070 Ti/);
  const log = {
    device,
    cpu: cpus()[0].model,
    os: release(),
    browser: browser.version(),
    bundle: bundle.output.map((o) => o.fileName),
    errors,
    runs: [],
  };
  const shot = (name) => p.screenshot({ path: folder + name + '.png' });
  const mount = (preset, variant, sky = 'Day') =>
    p.evaluate((o) => window.harness.mount(o), {
      preset,
      medium: preset !== 'Low',
      stage: 'family',
      tier: 1,
      variant,
      sky,
    });
  for (const preset of quick ? ['High'] : confirm ? ['High', 'Ultra'] : ['Low', 'Medium', 'High', 'Ultra']) {
    for (const width of quick ? [1366] : confirm ? [preset === 'Ultra' ? 1920 : 1366] : [1920, 1366, 1024]) {
      const height = width === 1920 ? 1080 : 768;
      await p.setViewportSize({ width, height });
      const variant = width === 1366 ? 'orchard' : 'willow';
      const initial = await mount(preset, variant);
      if (width === 1366) {
        await shot('full-' + preset);
        await p.evaluate(() => window.harness.detail({ x: 960, y: 430 }));
        await shot('bridge-' + preset);
        if (preset === 'High') {
          await p.evaluate(() => window.harness.detail({ x: 236, y: 195 }));
          for (const pass of ['base', 'shadow', 'light', 'bloom', 'final']) {
            await p.evaluate((k) => window.harness.inspect(k), pass);
            const raw = await shot('layer-' + pass);
            const png = PNG.sync.read(raw);
            assert(new Set(new Uint32Array(png.data.buffer)).size > 1, 'Empty ' + pass);
          }
          const enabled = await p.screenshot();
          await p.evaluate(() => window.harness.render(1, false));
          assert.deepEqual(Buffer.compare(enabled, await p.screenshot()), 0);
          for (const sky of ['Night', 'Rain']) {
            await mount(preset, variant, sky);
            await p.evaluate(() => window.harness.detail({ x: 220, y: 190 }));
            await shot(sky);
          }
          await mount(preset, variant);
        }
      }
      if (layers) {
        writeFileSync(folder + 'passes.json', JSON.stringify(log));
        continue;
      }
      const before = gpu(),
        start = new Date().toISOString();
      const result = await p.evaluate(
        async (ms) => {
          window.longs = [];
          const r = await window.harness.trace(ms);
          return { ...r, longTasks: window.longs, heap: performance.memory?.usedJSHeapSize };
        },
        quick ? 4000 : 60000,
      );
      assert(result.same);
      const after = gpu();
      const percentile = (a, q) => [...a].sort((x, y) => x - y)[Math.ceil(a.length * q) - 1];
      log.runs.push({
        p50: percentile(result.times, 0.5),
        p99: percentile(result.times, 0.99),
        preset,
        width,
        height,
        variant,
        start,
        before,
        after,
        initial,
        ...result,
      });
      console.log(preset, width, result.p95, result.p95Raf, result.maxCalls, result.p95Submit, errors);
      writeFileSync(folder + 'device.json', JSON.stringify(log));
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
