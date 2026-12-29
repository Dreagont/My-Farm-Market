import { expect, test, type Page } from '@playwright/test';

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
] as const;

function observeFailures(page: Page) {
  const pageErrors: string[] = [];
  const failedResponses: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) {
      failedResponses.push(`${response.status()} ${new URL(response.url()).pathname}`);
    }
  });
  return { pageErrors, failedResponses };
}

async function expectReady(page: Page) {
  // P00 verifies recoverable loading, not a five-second cold-start budget.
  // Software-rendered CI startup is measured separately from functional readiness.
  await expect(page.getByTestId('boot-status')).toHaveAttribute('data-state', 'ready', { timeout: 30_000 });
  await expect(page.getByTestId('preview-canvas')).toHaveCount(1);
  await expect(page.getByTestId('preview-canvas')).toBeVisible();
  const buildId = (await page.getByTestId('build-id').innerText()).trim();
  expect(buildId.length).toBeGreaterThan(0);
  expect(buildId).not.toMatch(/undefined|unknown|__BUILD_ID__/i);
  return buildId;
}

for (const viewport of VIEWPORTS) {
  test(`WEB-01 preserved legacy demo reloads under the repository base (${viewport.name})`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    const failures = observeFailures(page);

    await page.goto('demo.html');
    await expect(page).toHaveTitle(/My Farm Market/);
    await expect(page.locator('#game')).toBeVisible();
    await expect(page.locator('#cash')).toHaveText('1,250');
    await page.reload();
    await expect(page.locator('#game')).toBeVisible();
    expect(failures.pageErrors).toEqual([]);
    expect(failures.failedResponses).toEqual([]);
  });

  test(`WEB-01 preview assets and reload use the repository base (${viewport.name})`, async ({ page }, testInfo) => {
    test.setTimeout(40_000);
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    const failures = observeFailures(page);
    const initialStart = performance.now();
    await page.goto('preview/');
    const buildId = await expectReady(page);
    const initialReadyMs = performance.now() - initialStart;
    const width = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
    }));
    expect(width.document).toBeLessThanOrEqual(width.viewport);

    const previewAssetPaths = await page.evaluate(() => performance.getEntriesByType('resource').map((entry) => new URL(entry.name).pathname));
    expect(previewAssetPaths.some((path) => path.endsWith('/boot/manifest.json'))).toBe(true);
    expect(previewAssetPaths.filter((path) => !path.startsWith('/My-Farm-Market/'))).toEqual([]);

    await page.screenshot({ path: testInfo.outputPath(`${viewport.name}-ready.png`), fullPage: true });
    const reloadStart = performance.now();
    await page.reload();
    expect(await expectReady(page)).toBe(buildId);
    const reloadReadyMs = performance.now() - reloadStart;
    await testInfo.attach('readiness-timing', {
      body: JSON.stringify({
        buildId, viewport, deviceScaleFactor: await page.evaluate(() => devicePixelRatio),
        browser: page.context().browser()?.version(),
        initialReadyMs, reloadReadyMs,
        measurement: 'Navigation to observed Ready in a fresh context; browser process may already be warm. No gameplay/FPS performance approval.',
      }, null, 2),
      contentType: 'application/json',
    });
    expect(failures.pageErrors).toEqual([]);
    expect(failures.failedResponses).toEqual([]);
  });

  test(`CF-P00.07 failed manifest can Retry without duplicate canvas (${viewport.name})`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    let requests = 0;
    await page.route('**/boot/manifest.json', async (route) => {
      requests += 1;
      if (requests === 1) await route.abort('failed');
      else await route.continue();
    });
    await page.goto('preview/');
    await expect(page.getByTestId('boot-status')).toHaveAttribute('data-state', 'error');
    await expect(page.getByTestId('boot-retry')).toBeVisible();
    await expect(page.getByTestId('preview-canvas')).toHaveCount(0);
    const failedBuildId = (await page.getByTestId('build-id').innerText()).trim();
    await page.screenshot({ path: testInfo.outputPath(`${viewport.name}-error.png`), fullPage: true });

    await page.getByTestId('boot-retry').focus();
    await expect(page.getByTestId('boot-retry')).toBeFocused();
    await page.keyboard.press('Enter');
    expect(await expectReady(page)).toBe(failedBuildId);
    expect(requests).toBe(2);
    expect(errors).toEqual([]);
    await page.screenshot({ path: testInfo.outputPath(`${viewport.name}-recovered.png`), fullPage: true });
  });

  test(`P00.07 loading state remains visible until the actual manifest arrives (${viewport.name})`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    let releaseManifest: () => void = () => { throw new Error('Manifest gate was not initialized.'); };
    const gate = new Promise<void>((resolve) => { releaseManifest = resolve; });
    await page.route('**/boot/manifest.json', async (route) => {
      await gate;
      await route.continue();
    });
    await page.goto('preview/', { waitUntil: 'domcontentloaded' });
    try {
      await expect(page.getByTestId('boot-status')).toHaveAttribute('data-state', 'loading');
      await expect(page.getByTestId('boot-retry')).toBeHidden();
      await expect(page.getByTestId('preview-canvas')).toHaveCount(0);
      await page.screenshot({ path: testInfo.outputPath(`${viewport.name}-loading.png`), fullPage: true });
      const firstTransform = await page.locator('.boot-progress span').evaluate((element) => getComputedStyle(element).transform);
      await page.waitForFunction((previous: string) => {
        const element = document.querySelector('.boot-progress span');
        return element !== null && getComputedStyle(element).transform !== previous;
      }, firstTransform);
      await page.screenshot({ path: testInfo.outputPath(`${viewport.name}-loading-frame2.png`), fullPage: true });
    } finally {
      releaseManifest();
    }
    await expectReady(page);
  });
}

test('CF-P00.07 malformed manifest fails clearly and a rapid repeated Retry still creates one view', async ({ page }) => {
  let valid = false;
  let requests = 0;
  await page.route('**/boot/manifest.json', async (route) => {
    requests += 1;
    if (!valid) await route.fulfill({ contentType: 'application/json', body: '{}' });
    else await route.continue();
  });
  await page.goto('preview/');
  await expect(page.getByTestId('boot-status')).toHaveAttribute('data-state', 'error');
  valid = true;
  await page.getByTestId('boot-retry').evaluate((button: HTMLButtonElement) => {
    button.click();
    button.click();
  });
  await expectReady(page);
  expect(requests).toBe(2);
});
