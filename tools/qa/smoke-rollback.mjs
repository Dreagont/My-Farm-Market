import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';

// Serve a previously downloaded artifact in isolation. Never touches Git/Pages/save data.
const [artifactDirectory, expectedBuildId, port = '4175'] = process.argv.slice(2);
assert.ok(artifactDirectory && expectedBuildId, 'Usage: node tools/qa/smoke-rollback.mjs <site directory containing My-Farm-Market> <expected build ID> [port]');
assert.match(port, /^\d{4,5}$/);
const base = `http://127.0.0.1:${port}/My-Farm-Market/`;
const output = 'docs/evidence/p00-rollback';
await mkdir(output, { recursive: true });
const server = spawn('python3', ['-m', 'http.server', port, '--bind', '127.0.0.1', '--directory', path.resolve(artifactDirectory)], { stdio: 'ignore' });
let browser;
try {
  let available = false;
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(`${base}build-meta.json`, { signal: AbortSignal.timeout(500) });
      if (response.ok) { available = true; break; }
    } catch { /* The owned local server may still be starting. */ }
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  assert.ok(available, 'The isolated artifact server did not become available.');
  const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  browser = await chromium.launch({
    ...(executablePath ? { executablePath } : {}), headless: true,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const pageErrors = [];
  const failedResponses = [];
  const steps = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) failedResponses.push({ url: response.url(), status: response.status() });
  });
  const metadataResponse = await page.request.get(`${base}build-meta.json`);
  assert.equal(metadataResponse.status(), 200);
  const metadata = await metadataResponse.json();
  assert.equal(metadata.buildId, expectedBuildId);
  steps.push({ action: 'Read earlier artifact build-meta.json', status: 200, buildId: metadata.buildId });

  await page.goto(base, { timeout: 45_000 });
  await page.locator('#game').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#cash').innerText(), '1,250');
  steps.push({ action: 'Open earlier root', title: await page.title(), demoCash: await page.locator('#cash').innerText() });
  await page.reload({ timeout: 45_000 });
  await page.locator('#game').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#cash').innerText(), '1,250');
  await page.screenshot({ path: `${output}/root-after-refresh.png`, fullPage: true });
  steps.push({ action: 'Refresh earlier root', canvasCount: await page.locator('#game').count(), demoCash: await page.locator('#cash').innerText() });

  const ready = async () => {
    await page.waitForFunction(() => document.querySelector('[data-testid="boot-status"]')?.getAttribute('data-state') === 'ready', {}, { timeout: 30_000 });
    const buildId = (await page.getByTestId('build-id').innerText()).trim();
    assert.equal(buildId, expectedBuildId);
    assert.equal(await page.getByTestId('preview-canvas').count(), 1);
    return buildId;
  };
  await page.goto(`${base}preview/`, { timeout: 45_000 });
  steps.push({ action: 'Open earlier preview', buildId: await ready(), canvasCount: 1 });
  await page.reload({ timeout: 45_000 });
  steps.push({ action: 'Refresh earlier preview', buildId: await ready(), canvasCount: 1 });
  await page.screenshot({ path: `${output}/preview-after-refresh.png`, fullPage: true });
  assert.deepEqual(pageErrors, []);
  assert.deepEqual(failedResponses, []);

  const captures = [];
  for (const name of ['root-after-refresh.png', 'preview-after-refresh.png']) {
    const file = `${output}/${name}`;
    captures.push({ path: file, sha256: createHash('sha256').update(await readFile(file)).digest('hex') });
  }
  const report = {
    utc: new Date().toISOString(), reviewer: 'C · QA', case: 'CF-P00.12', verdict: 'PASS',
    scope: 'Actual earlier artifact served on an isolated local server. No production deployment or source rollback.',
    artifact: { expectedBuildId, observedMetadata: metadata, sourceDirectory: path.resolve(artifactDirectory) },
    environment: { browser: browser.version(), viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, rendering: 'SwiftShader software WebGL', url: base },
    steps, pageErrors, failedResponses, captures,
    visual: { status: 'pending inspection' },
    limitations: ['P00 has no production save; this does not certify future schema rollback compatibility.', 'Local smoke only; no Pages publication changed by QA.'],
  };
  await writeFile('docs/evidence/p00-rollback.json', `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify({ verdict: report.verdict, buildId: metadata.buildId, steps, captures }, null, 2));
} finally {
  if (browser) await browser.close();
  if (server.exitCode === null) server.kill('SIGTERM');
}
