// node --import tsx tools/qa/finds-smoke.mjs <built base URL>
// Real wall time and native CSS. UI import uses an eligible, unharvested crop.
// Exercise the counter irrespective of visit phase. The timed shop gets its
// own deterministic Playwright case, including both sides of the deadline.
import { chromium, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { readyFarm } from '../../tests/fixtures/p06.ts';
import { exportSave, importSave } from '../../src/platform/saveTransfer.ts';
import { disk } from '../../tests/e2e/online.ts';

const { buildId } = JSON.parse(readFileSync('dist/build-meta.json', 'utf8'));
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
});
try {
  const p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const button = (name) => p.getByRole('button', { name, exact: typeof name === 'string' });
  const panel = p.getByRole('dialog');
  const committed = async (type) => {
    await expect.poll(async () => (await disk(p)).receipts.at(-1).events[0].type).toBe(type);
    await expect(p.locator('.panel-body[aria-busy=true]')).toHaveCount(0);
  };
  await p.goto(new URL('?finds=' + buildId, process.argv[2]).href);
  await expect(button('New Farm')).toBeEnabled({ timeout: 30000 });
  await expect(p.getByTestId('build-id')).toHaveText(buildId);
  const time = Date.now();
  const buffer = Buffer.from(exportSave(readyFarm(time), time));
  await p
    .locator('input[type=file]')
    .setInputFiles({ name: 'family.json', mimeType: 'application/json', buffer });
  await button('Confirm import').click();
  await p.locator('canvas[data-world]').waitFor();
  const frames = await p.evaluateHandle(() => {
    const gaps = [];
    let last;
    const tick = (now) => {
      if (last !== undefined) gaps.push(now - last);
      last = now;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    return gaps;
  });
  await button('Harvest').press('Enter');
  await committed('Harvest');
  await button(/^Collection/).click();
  await button('Protected').click();
  await p.locator('[data-sample="cycle:1"]').click();
  await expect(panel).toContainText('Golden Carrot');
  await expect(panel).toContainText('95 g');
  await button('Display in showcase').click();
  await committed('ShowcaseSpecimen');
  await expect(panel).toContainText('Showcase · Locked');
  await button('Close').click();
  await p.setViewportSize({ width: 1024, height: 768 });
  await button('Seed chests').click();
  await button('Claim Apple pack · Free').click();
  await committed('ClaimApple');
  await expect(panel).toContainText('3 apples reserved');
  await button('Close').click();
  await button(/^Mystery Truck/).click();
  await expect(panel).toContainText('Tourist Bus');
  await expect(panel).toContainText('Export vehicle');
  const before = await disk(p);
  const timings = await frames.evaluate((gaps) => {
    const sorted = [...gaps].sort((a, b) => a - b);
    return {
      count: sorted.length,
      p95FrameMs: sorted[Math.ceil(0.95 * sorted.length) - 1],
      maxFrameMs: sorted.at(-1),
    };
  });
  await p.reload();
  await button('Continue').click();
  await button(/^Collection/).click();
  await button('Showcase').click();
  await expect(panel).toContainText('95 g');
  const save = await disk(p);
  for (const key of ['inventory', 'collection', 'seedBook', 'wallet', 'fields'])
    expect(save[key]).toEqual(before[key]);
  expect(save.inventory.stacks.filter((i) => i.place === 'collection.showcase')).toHaveLength(1);
  expect(save.inventory.stacks.find((i) => i.owner === 'tut.juice_1')?.qty).toBe('3');
  expect(save.family.appleGrant.id).toBe('grant.tut.apple_gift');
  expect(save.collection.latest[0].cursor).toBe(save.fields[0].rng.draws);
  expect(save.stats.harvested).toBe(String(importSave(buffer.toString()).stats.harvested + 4n));
  expect(errors).toEqual([]);
  console.log(
    'P06 live walkthrough',
    JSON.stringify({
      buildId,
      browser: browser.version(),
      timings,
      grant: save.family.appleGrant,
      harvest: save.collection.latest[0],
      owned: save.inventory.stacks.filter((i) => i.sample),
      errors,
    }),
  );
} finally {
  await browser.close();
}
