// Start at the compact size to distinguish the initial camera from a resized viewport.
import { preview } from 'vite';
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';
import { newGame } from '../../src/sim/newGame.ts';
import { exportSave } from '../../src/platform/saveTransfer.ts';
import assert from 'node:assert/strict';

const { buildId } = JSON.parse(readFileSync('dist/build-meta.json'));
const dir = 'docs/evidence/P16/' + buildId + '/';
const server = await preview({ preview: { port: 4189, host: '127.0.0.1', strictPort: true } });
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--use-angle=d3d11', '--force_high_performance_gpu'],
});
const log = { buildId, frames: [] };
try {
  for (const seed of [1, 2]) {
    const p = await browser.newPage({ viewport: { width: 1024, height: 768 } });
    const s = newGame('compact' + seed, 'Honeybrook', Date.now(), [seed, 7, 13, 2026]);
    const variant = s.world.maps.farm_home.variant;
    const world = p.locator('canvas[data-world]');
    await p.goto('http://127.0.0.1:4189/My-Farm-Market/preview/');
    assert.equal(await p.getByTestId('build-id').innerText(), buildId);
    await p
      .locator('input[type=file]')
      .setInputFiles({
        name: 'farm.json',
        mimeType: 'application/json',
        buffer: Buffer.from(exportSave(s, Date.now())),
      });
    await p.getByRole('button', { name: 'Confirm import' }).click();
    await world.waitFor();
    for (const scale of [2, 1, 3]) {
      const v = await world.evaluate((c) => JSON.parse(c.dataset.world));
      const last = v.z;
      await p.mouse.move(v.x + last * v.foot.x, v.y + last * v.foot.y);
      if (last !== scale) await p.mouse.wheel(0, Math.log(last / scale) / 0.0015);
      await p.waitForFunction(
        (z) => Math.abs(JSON.parse(document.querySelector('canvas[data-world]').dataset.world).z - z) < 0.01,
        scale,
        { timeout: 5000 },
      );
      await p.waitForTimeout(150);
      const name = variant + '-' + scale + 'x';
      log.frames.push({
        name,
        variant,
        seed: s.rng.seed,
        viewport: p.viewportSize(),
        view: await world.evaluate((c) => JSON.parse(c.dataset.world)),
      });
      await p.screenshot({ path: dir + name + '.png' });
    }
    await p.close();
  }
  writeFileSync(dir + 'zoom.json', JSON.stringify(log));
} finally {
  await browser.close();
  await server.close();
}
