import { createServer, preview } from 'vite';
import { chromium } from '@playwright/test';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { familySlice } from '../../tests/fixtures/familySlice.ts';
import { exportSave } from '../../src/platform/saveTransfer.ts';
const dev = process.argv.includes('--dev');
const dir = dev
  ? 'test-results/p16/'
  : 'docs/evidence/P16/' + JSON.parse(readFileSync('dist/build-meta.json')).buildId + '/';
mkdirSync(dir, { recursive: true });
const options = { port: 4187, strictPort: true, host: '127.0.0.1' };
const server = dev ? await createServer({ server: options }) : await preview({ preview: options });
if (dev) await server.listen();
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--use-gl=angle', '--use-angle=d3d11', '--enable-gpu', '--force_high_performance_gpu'],
});
const errors = [];
const p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
p.on('pageerror', (e) => {
  errors.push(e.message);
  console.error(e);
});
p.on('console', (m) => {
  if (m.type() === 'error') console.error(m.text());
});
const button = (name) => p.getByRole('button', { name, exact: true });
const world = p.locator('canvas[data-world]');
const view = () => world.evaluate((c) => JSON.parse(c.dataset.world));
const adapter = () =>
  world.evaluate((c) => {
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL);
  });
import assert from 'node:assert/strict';
import { newGame } from '../../src/sim/newGame.ts';
import { execFileSync } from 'node:child_process';

const initial = Date.now();
const log = { version: browser.version(), build: dir, started: new Date().toISOString(), errors, frames: [] };
const save = () =>
  p.evaluate(
    () =>
      new Promise((resolve) => {
        const r = indexedDB.open('my-farm-market-preview');
        r.onsuccess = () => {
          const db = r.result,
            g = db.transaction('profiles').objectStore('profiles').get('main');
          g.onsuccess = () => {
            db.close();
            resolve(JSON.parse(g.result).save);
          };
        };
      }),
  );
const shot = async (name, delay = 180) => {
  await p.waitForTimeout(delay);
  const state = await save();
  const v = await view();
  const scale = await world.getAttribute('data-preset');
  log.frames.push({
    name,
    ms: Date.now() - initial,
    viewport: p.viewportSize(),
    scale,
    sky: await world.getAttribute('data-sky'),
    view: v,
    variant: state.world.maps.farm_home.variant,
    seed: state.rng.seed,
    revision: state.header.revision,
    coins: state.wallet.coins,
    field: state.fields[0].crop,
    inventory: state.inventory.stacks.map((i) => [i.sku, i.place, i.qty]),
    press: state.press,
    latest: state.receipts.at(-1)?.events[0],
    sale: state.store.sales?.at(-1),
  });
  await p.screenshot({ path: dir + name + '.png' });
  console.log(name, Date.now() - initial, v.stageIndex, v.retail.phase);
};
const move = async (x, y) => {
  const b = await world.boundingBox(),
    v = await view();
  await p.mouse.click(b.x + v.x + x * 16 * v.z, b.y + v.y + y * 16 * v.z);
};
const fit = async () => {
  await button('Fit Map').click();
  await p.waitForFunction(() => JSON.parse(document.querySelector('canvas[data-world]').dataset.world).fit);
};
const focus = async (x, y) => {
  await fit();
  await move(x, y);
  await p.waitForTimeout(150);
};
const importFixture = async (buffer) => {
  await button('Back to title').click();
  await p
    .locator('input[type=file]')
    .setInputFiles({ name: 'slice.json', mimeType: 'application/json', buffer });
  await button('Confirm import').click();
  await world.waitFor();
};
const set = async (name) => {
  await button('Settings').click();
  await button(name).click();
};
try {
  await p.goto('http://127.0.0.1:4187/My-Farm-Market/preview/');
  await button('New Farm').click();
  await p.getByLabel('Farm name').fill('Honeybrook');
  await button('Confirm').click();
  await world.waitFor();
  log.adapter = await adapter();
  assert.match(log.adapter, /RTX 5070 Ti/);
  log.identity = await p.getByTestId('build-id').innerText();
  await p.evaluate(() => {
    window.timings = [];
    window.longs = [];
    window.first = performance.now();
    new PerformanceObserver((list) =>
      list.getEntries().forEach((e) => window.longs.push([e.startTime, e.duration])),
    ).observe({ type: 'longtask' });
    let last = performance.now();
    function frame() {
      const now = performance.now();
      window.timings.push(Math.round(10 * (now - last)) / 10);
      last = now;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
  await shot('starter');
  const cta = button('Plant carrots · Free');
  const handle = await cta.elementHandle();
  await handle.evaluate((el) => (el.style.visibility = 'hidden'));
  await shot('review-a', 0);
  await handle.evaluate((el) => el.style.removeProperty('visibility'));
  await cta.focus();
  await shot('review-b', 0);
  await fit();
  await shot('fit');
  await move(13, 20);
  await world.focus();
  await p.keyboard.press('e');
  await shot('walk', 290);
  await shot('stride', 90);
  await shot('approach', 520);
  await button('Water · +10%').waitFor();
  await shot('seed', 80);
  await button('Water · +10%').click();
  await shot('watering', 140);
  for (let j = 1; j <= 4; j++) {
    await p.waitForFunction(
      (k) => JSON.parse(document.querySelector('canvas[data-world]').dataset.world).stageIndex === k,
      j,
    );
    await shot(['', 'sprout', 'leaves', 'mature', 'ready'][j]);
  }
  await button('Harvest').click();
  await p.locator('[data-action=stock]').waitFor();
  await shot('harvest', 80);
  const harvest = await save();
  assert.equal(harvest.wallet.coins, '0');
  await world.focus();
  await p.keyboard.down('a');
  await shot('carry', 310);
  await p.keyboard.up('a');
  await p.keyboard.press('Escape');
  await button('Watch stall').click();
  await button('Inventory').click();
  await shot('inventory');
  await p.setViewportSize({ width: 1024, height: 768 });
  await shot('compact');
  await p.keyboard.press('Escape');
  const start = await save();
  const pos = (Number(start.store.serviceQ) / 10000 + Date.now() - start.header.simulatedThroughUtc) % 5000;
  if (pos > 250) await p.waitForTimeout(5100 - pos);
  await p.locator('[data-action=stock]').click();
  await shot('queue', 750);
  await shot('browse', 1420);
  await shot('till', 1100);
  await p.waitForFunction(
    () => JSON.parse(document.querySelector('canvas[data-world]').dataset.world).retail.paid === 'retail:1',
  );
  await shot('checkout', 80);
  await shot('leave', 690);
  const paid = await save();
  assert.equal(paid.store.sales[0].total, paid.wallet.coins);
  await p.setViewportSize({ width: 1920, height: 1080 });
  await fit();
  await shot('wide-fit');
  await move(60, 27);
  await shot('river');
  await move(62.5, 27.5);
  await p.waitForFunction(
    () => JSON.parse(document.querySelector('canvas[data-world]').dataset.world).foot.x >= 915,
  );
  await shot('crossing', 250);
  await shot('crossing-next', 350);
  await shot('east', 580);
  await p.waitForFunction(() => performance.now() - window.first >= 60500);
  Object.assign(
    log,
    await p.evaluate(() => ({
      intervals: window.timings,
      longs: window.longs,
      dpr: devicePixelRatio,
      heap: performance.memory.usedJSHeapSize,
    })),
  );
  log.p95 = [...log.intervals].sort((a, b) => a - b)[Math.ceil(log.intervals.length * 0.95) - 1];
  console.log('p95', log.p95);
  await p.reload();
  await button('Continue').click();
  await world.waitFor();
  await shot('resumed');
  const restored = await save();
  assert.equal(restored.store.sales[0].eventId, 'retail:1');
  assert.equal(restored.header.saveId, paid.header.saveId);
  if (BigInt(restored.wallet.coins) >= 150n) {
    await button('Buy plot · 150 coins').click();
    await p.locator('.amount').filter({ hasText: '2 plots' }).waitFor();
    await fit();
    await shot('expansion');
  }
  for (const seed of [1, 2]) {
    const s = newGame('park' + seed, 'Honeybrook', Date.now(), [seed, 7, 13, 2026]);
    await importFixture(Buffer.from(exportSave(s, Date.now())));
    const tag = s.world.maps.farm_home.variant;
    await p.setViewportSize({ width: 1024, height: 768 });
    await shot(tag + '-compact');
    await fit();
    await shot(tag + '-compact-fit');
    await p.setViewportSize({ width: 1920, height: 1080 });
    await shot(tag + '-wide-fit');
    await move(13, 15);
    await shot(tag + '-wide');
  }
  const s = familySlice(Date.now(), 2);
  await importFixture(Buffer.from(exportSave(s, Date.now())));
  await p.setViewportSize({ width: 1366, height: 768 });
  await focus(32, 7);
  await shot('idle');
  await button('Reserve 3 apples').click();
  await button('Start Juicer').waitFor();
  await shot('reserved');
  await button('Start Juicer').click();
  await shot('running');
  await shot('running-next', 200);
  await set('Graphics · Medium');
  await p.waitForSelector('canvas[data-preset=High][data-world]');
  await shot('high');
  await p.reload();
  await button('Continue').click();
  await world.waitFor();
  await shot('running-resumed');
  await p.waitForFunction(
    () => JSON.parse(document.querySelector('canvas[data-world]').dataset.world).machine === 'ready',
    undefined,
    { timeout: 47000 },
  );
  await shot('juice');
  const done = await save();
  assert.equal(done.inventory.stacks.find((x) => x.sku === 'apple_juice').qty, '1');
  for (const option of ['--starved', '--blocked']) {
    await importFixture(
      execFileSync(process.execPath, ['--import', 'tsx', 'tests/fixtures/pressReplay.ts', option]),
    );
    await focus(32, 7);
    await shot(option.slice(2));
  }
  // Same seeded willow and camera as the first inspection, without seeded rewards.
  const original = newGame(
    'comparison',
    'Honeybrook',
    Date.now(),
    [2838755566, 3169547071, 3662700922, 735446141],
  );
  await importFixture(Buffer.from(exportSave(original, Date.now())));
  await set('Graphics · High');
  await p.waitForSelector('canvas[data-preset=Ultra][data-world]');
  await set('Graphics · Ultra');
  await p.waitForSelector('canvas[data-preset=Low][data-world]');
  await set('Graphics · Low');
  await p.waitForSelector('canvas[data-preset=Medium][data-world]');
  await shot('comparison');
  await focus(13, 20);
  await world.focus();
  await p.keyboard.press('e');
  await button('Harvest').waitFor({ timeout: 28000 });
  await shot('comparison-ready');
  await set('Light · Day');
  await p.waitForSelector('canvas[data-sky=Dusk][data-world]');
  await set('Light · Dusk');
  await p.waitForSelector('canvas[data-sky=Night][data-world]');
  await shot('night-play');
  assert.deepEqual(errors, []);
} finally {
  writeFileSync(dir + 'play.json', JSON.stringify(log));
  await browser.close();
  await server.close();
}
