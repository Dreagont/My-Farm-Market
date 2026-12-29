// Isolated Chromium context. Uses no account, cookies or profile from a player.
import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';

const base = new URL(process.argv[2]);
const { buildId } = JSON.parse(await readFile('dist/build-meta.json', 'utf8'));
const browser = await chromium.launch({
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
});
try {
  for (let attempt = 1; attempt <= 8; attempt++) {
    const page = await browser.newPage({ locale: 'vi-VN' });
    try {
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      const url = (path) => new URL(path + '?build=' + buildId, base).href;
      const meta = await page.request.get(url('build-meta.json'));
      assert.equal((await meta.json()).buildId, buildId);
      await page.goto(url('demo.html'));
      await page.locator('#game').waitFor();
      assert.equal((await page.locator('#cash').innerText()).trim(), '1,250');
      await page.goto(url('preview/'));
      const footer = page.getByTestId('build-id');
      assert.equal(await footer.innerText(), buildId);
      assert.equal(await page.locator('html').getAttribute('lang'), 'en');
      assert.equal(await page.locator('.demo-link').getAttribute('href'), base.pathname + 'demo.html');
      await page.getByRole('button', { name: 'New Farm' }).click();
      await page.getByLabel('Farm name').fill('Đồi xanh');
      await page.getByRole('button', { name: 'Confirm' }).click();
      await page.getByRole('button', { name: /Plant carrots/ }).waitFor();
      await page.getByText(/Free starter chest · Carrot unlocked/).waitFor();
      await page.reload();
      await page.getByRole('button', { name: 'Continue' }).waitFor();
      assert.equal(await footer.innerText(), buildId);
      await page
        .getByText(/Đồi xanh/)
        .first()
        .waitFor();
      await page.locator('canvas').waitFor();
      assert.deepEqual(errors, []);
      console.log(
        'Profile smoke PASS',
        base.href,
        buildId,
        'legacy cash, preview footer, new farm and reload',
      );
      break;
    } catch (error) {
      if (attempt === 8) throw error;
      console.warn('Waiting for matching Pages files', attempt, error.message);
      await delay(5000);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}

// Check the published map and a single real command in a separate clean context.
// The world smoke reads the same URL argument and the same approved artifact.
await import('./smoke-promotion.mjs');
await import('./world-smoke.mjs');
