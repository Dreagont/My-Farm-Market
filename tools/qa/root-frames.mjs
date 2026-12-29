// Fresh UI only. Keep the full desktop and the actual Fit calculation when resizing.
import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
const base = new URL(process.argv[2]);
const { buildId } = JSON.parse(readFileSync('dist/build-meta.json'));
const dir = process.env.P16_CAPTURE;
assert(dir);
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--use-angle=d3d11', '--force_high_performance_gpu'],
});
try {
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
  const b = (name) => p.getByRole('button', { name, exact: true });
  const world = p.locator('canvas[data-world]');
  const errors = [],
    frames = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const capture = async (name) => {
    await p.waitForTimeout(350);
    const view = await world.evaluate((c) => JSON.parse(c.dataset.world));
    const image = name + '.png';
    await p.screenshot({ path: dir + '/' + image });
    frames.push({ image, view, viewport: p.viewportSize() });
  };
  await p.goto(new URL('?review=' + buildId, base).href);
  assert.equal(await p.getByTestId('build-id').innerText(), buildId);
  assert.equal(await p.locator('html').getAttribute('data-profile'), 'release');
  assert.equal(await p.locator('html').getAttribute('lang'), 'en');
  await b('New Farm').click();
  await p.getByLabel('Farm name').fill('Honeybrook');
  await b('Confirm').click();
  await world.waitFor();
  await b('Plant carrots · Free').waitFor();
  await capture('wide');
  await b('Fit Map').click();
  await capture('wide-fit');
  await p.setViewportSize({ width: 1024, height: 768 });
  await capture('compact-fit');
  await b('Follow').click();
  await capture('compact');
  assert.deepEqual(
    frames.map((f) => f.view.fit),
    [false, true, true, false],
  );
  assert.deepEqual(errors, []);
  const pending = p.waitForEvent('download');
  await b('Export save').click();
  const { save } = JSON.parse(readFileSync(await (await pending).path()));
  assert.equal(save.receipts.length, 0);
  const evidence = {
    buildId,
    url: base.href,
    browser: browser.version(),
    seed: save.rng.seed,
    variant: save.world.maps.farm_home.variant,
    frames,
    errors,
  };
  writeFileSync(dir + '/root-frames.json', JSON.stringify(evidence, null, 2) + '\n');
  console.log('Root frames PASS', buildId, evidence.variant, evidence.seed);
} finally {
  await browser.close();
}
