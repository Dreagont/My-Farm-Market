// Exercise unmodified release and preview in one disposable browser origin.
import { chromium } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const base = new URL(process.argv[2]).href;
const { buildId } = JSON.parse(await readFile('dist/build-meta.json', 'utf8'));
const capture = process.env.P16_CAPTURE;
let browser;
try {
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
  const visit = async (entry, scope) => {
    await p.goto(
      base + entry + '?build=' + buildId + '&profile=' + (scope === 'release' ? 'preview' : 'release'),
    );
    await b('New Farm').waitFor();
    assert.equal(await p.getByTestId('build-id').innerText(), buildId);
    assert.equal(await p.locator('html').getAttribute('lang'), 'en');
    assert.equal(await p.locator('html').getAttribute('data-profile'), scope);
    assert.equal(await p.locator('.demo-link').getAttribute('href'), new URL(base).pathname + 'demo.html');
  };
  await visit('preview/', null);
  await create('Đồi xanh');
  const downloaded = p.waitForEvent('download');
  await b('Export save').click();
  const source = await readFile(await (await downloaded).path(), 'utf8');
  assert(!(await p.evaluate(async () => (await indexedDB.databases()).map((d) => d.name))).includes(release));
  await visit('', 'release');
  await b('New Farm').waitFor();
  assert.equal(await b('Continue').count(), 0);
  assert.equal(await read(release), undefined);
  const original = await read(preview);
  assert.equal(id(original), id(source));
  if (capture) await p.screenshot({ path: capture + '/candidate.png' });
  await create('Release Farm');
  await p.locator('canvas[data-world]').waitFor();
  if (capture) await p.screenshot({ path: capture + '/root.png' });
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
  if (capture) await p.screenshot({ path: capture + '/confirm.png' });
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
  if (new URL(base).hostname === '127.0.0.1') {
    // Simulate the previous entry in this one disposable tab only.
    await p.route(base + '?rollback', (r) => r.fulfill({ path: 'dist/demo.html', contentType: 'text/html' }));
    await p.goto(base + '?rollback');
    await p.locator('#game').waitFor();
    assert.equal((await p.locator('#cash').innerText()).trim(), '1,250');
    assert.equal(await read(preview), original);
    assert.equal(id(await read(release)), id(source));
  }
  await visit('', 'release');
  await b('Continue').click();
  await p.getByRole('heading', { name: 'Đồi xanh' }).waitFor();
  await b('Plant carrots · Free').click();
  await b('Water · +10%').waitFor();
  assert.equal(JSON.parse(await read(release)).save.receipts.at(-1).events[0].type, 'Plant');
  assert.equal(await read(preview), original);
  await visit('preview/', null);
  await b('Continue').click();
  await b('Plant carrots · Free').waitFor();
  assert.equal(id(await read(preview)), id(source));
  assert.equal(JSON.parse(await read(preview)).save.receipts.length, 0);
  assert.equal(await read(release, 'backups', 'before_import'), prior);
  assert.deepEqual(errors, []);
  console.log(
    'P16.12 transfer PASS',
    base,
    JSON.parse(await readFile('dist/build-meta.json', 'utf8')).buildId,
    JSON.parse(source).save.rng.seed,
    'separate databases, cancel, confirmed transfer, backup, reload, independent writes, preserved demo',
    new URL(base).hostname === '127.0.0.1' ? 'local rollback exercised' : 'live entries',
  );
} finally {
  await browser?.close();
}
