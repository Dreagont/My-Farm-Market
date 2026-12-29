// Isolated dry run. The publish job never consumes this directory.
import { stage } from './promotion.mjs';
import { chromium } from '@playwright/test';
import { readFile, copyFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';

const dir = await stage();
const base = 'http://127.0.0.1:4183/My-Farm-Market/';
const server = spawn('python3', ['-m', 'http.server', '4183', '--bind', '127.0.0.1', '--directory', dir], {
  stdio: 'ignore',
});
let browser;
try {
  for (let i = 0; i < 50; i++) {
    await delay(100);
    assert.equal(server.exitCode, null);
    if (
      await fetch(base)
        .then((r) => r.ok)
        .catch(() => false)
    )
      break;
  }
  browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
  });
  const p = await browser.newPage({ locale: 'vi-VN', viewport: { width: 1366, height: 768 } });
  const errors = [];
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  p.on('pageerror', (error) => errors.push(error.message));
  const b = (name) => p.getByRole('button', { name, exact: true });
  const create = async (name) => {
    await b('New Farm').click();
    await p.getByLabel('Farm name').fill(name);
    await b('Confirm').click();
    await b('Plant carrots · Free').waitFor();
  };
  const read = (name, store = 'profiles', key = 'main') =>
    p.evaluate(
      ([name, store, key]) =>
        new Promise((resolve, reject) => {
          const req = indexedDB.open(name);
          req.onerror = () => reject(req.error);
          req.onsuccess = () => {
            const db = req.result;
            const record = db.transaction(store).objectStore(store).get(key);
            record.onerror = () => reject(record.error);
            record.onsuccess = () => {
              db.close();
              resolve(record.result);
            };
          };
        }),
      [name, store, key],
    );
  const release = 'my-farm-market',
    preview = release + '-preview';
  const id = (raw) => JSON.parse(raw).save.header.saveId;
  await p.goto(base + 'preview/?profile=release');
  await create('Đồi xanh');
  const downloaded = p.waitForEvent('download');
  await b('Export save').click();
  const source = await readFile(await (await downloaded).path(), 'utf8');
  assert(!(await p.evaluate(async () => (await indexedDB.databases()).map((d) => d.name))).includes(release));
  await p.goto(base + '?profile=preview');
  await b('New Farm').waitFor();
  assert.equal(await b('Continue').count(), 0);
  assert.equal(await read(release), undefined);
  const original = await read(preview);
  assert.equal(id(original), id(source));
  if (process.env.P03_CAPTURE) await p.screenshot({ path: process.env.P03_CAPTURE + '/candidate.png' });
  await create('Candidate');
  await b('Back to title').click();
  await b('Continue').waitFor();
  const prior = await read(release);
  assert.notEqual(id(prior), id(source));
  const upload = async () => {
    await p
      .locator('input[type=file]')
      .setInputFiles({ name: 'transfer.json', mimeType: 'application/json', buffer: Buffer.from(source) });
    await b('Confirm import').waitFor();
    assert.equal(await read(release), prior);
  };
  await upload();
  if (process.env.P03_CAPTURE) await p.screenshot({ path: process.env.P03_CAPTURE + '/confirm.png' });
  await b('Back').click();
  await b('Continue').waitFor();
  assert.equal(await read(release), prior);
  await upload();
  await b('Confirm import').click();
  await b('Plant carrots · Free').waitFor();
  assert.equal(id(await read(release)), id(source));
  assert.equal(await read(release, 'backups', 'before_import'), prior);
  assert.equal(await read(preview), original);
  await b('Back to title').click();
  await p.locator('.demo-link').click();
  await p.locator('#game').waitFor();
  assert.equal(p.url(), base + 'demo.html');
  assert.equal((await p.locator('#cash').innerText()).trim(), '1,250');
  await copyFile('dist/index.html', dir + '/My-Farm-Market/index.html');
  await p.goto(base + '?rollback');
  await p.locator('#game').waitFor();
  assert.equal((await p.locator('#cash').innerText()).trim(), '1,250');
  assert.equal(await read(preview), original);
  assert.equal(id(await read(release)), id(source));
  assert.deepEqual(errors, []);
  console.log(
    'CF-P03.13 PASS',
    JSON.parse(await readFile('dist/build-meta.json', 'utf8')).buildId,
    JSON.parse(source).save.rng.seed,
    'separate profiles, cancel, import, backup, demo, rollback',
  );
} finally {
  server.kill();
  await browser?.close();
}
