// Use a fresh, isolated browser context. Only the synthetic test farm crosses the deployment.
import { chromium } from '@playwright/test';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const base = 'https://dreagont.github.io/My-Farm-Market/';
const build = JSON.parse(readFileSync('dist/build-meta.json')).buildId;
const before = process.argv[2] === 'before';
assert(before || process.argv[2] === 'after');
const state = '.p16-continuity.local';
if (before) assert(!existsSync(state), 'Refusing to replace an existing cutover fixture');
const expected = before ? '0.1.0-199fe0742c63' : build;
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
try {
  const ctx = await browser.newContext({
    storageState: before ? undefined : state,
    viewport: { width: 1024, height: 768 },
    locale: 'en-US',
  });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const visit = async (path) => {
    await p.goto(base + path + '?continuity=' + Date.now());
    assert.equal(await p.getByTestId('build-id').innerText(), expected);
    assert.equal(await p.locator('html').getAttribute('lang'), 'en');
  };
  const b = (name) => p.getByRole('button', { name, exact: true });
  const read = async (dbName) =>
    p.evaluate(async (name) => {
      const db = await new Promise((resolve, reject) => {
        const r = indexedDB.open(name);
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      });
      const raw = await new Promise((resolve, reject) => {
        const r = db.transaction('profiles').objectStore('profiles').get('main');
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      });
      db.close();
      return raw;
    }, dbName);
  const preview = 'my-farm-market-preview',
    release = 'my-farm-market';
  const summary = (raw) => {
    const s = JSON.parse(raw).save;
    return {
      id: s.header.saveId,
      seed: s.rng.seed,
      starter: s.seedBook.starter,
      coins: s.wallet.coins,
      cycle: s.fields[0].crop.cycleId,
      events: s.receipts.map((r) => r.events[0].type),
    };
  };
  if (before) {
    await visit('preview/');
    await b('New Farm').click();
    await p.getByLabel('Farm name').fill('Cutover Test');
    await b('Confirm').click();
    await b('Plant carrots · Free').click();
    await b('Cancel crop').waitFor();
    const initial = summary(await read(preview));
    assert.deepEqual(initial.events, ['Plant']);
    assert.equal(initial.coins, '0');
    await ctx.storageState({ path: state, indexedDB: true });
    console.log('Preview before publication', expected, initial);
  } else {
    await visit('');
    await b('New Farm').waitFor();
    assert.equal(await b('Continue').count(), 0);
    assert.equal(await read(release), undefined);
    const old = summary(await read(preview));
    await visit('preview/');
    await b('Continue').click();
    await b('Harvest').waitFor();
    const resumed = summary(await read(preview));
    assert.deepEqual(resumed, old);
    assert.deepEqual(resumed.events, ['Plant']);
    const download = p.waitForEvent('download');
    await b('Export save').click();
    const file = readFileSync(await (await download).path());
    await visit('');
    await b('New Farm').waitFor();
    const independent = await read(preview);
    await p
      .locator('input[type=file]')
      .setInputFiles({ name: 'cutover.json', mimeType: 'application/json', buffer: file });
    await b('Confirm import').waitFor();
    assert.equal(await read(release), undefined);
    await b('Confirm import').click();
    await b('Harvest').click();
    await p.locator('[data-action=stock]').waitFor();
    const current = summary(await read(release));
    assert.equal(current.id, old.id);
    assert.equal(current.coins, '0');
    assert.deepEqual(current.events, ['Plant', 'Harvest']);
    assert.equal(await read(preview), independent);
    console.log('Preview retained, release isolated, explicit import and harvest', expected, {
      old,
      resumed,
      current,
    });
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
