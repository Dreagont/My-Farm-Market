import { test, expect, type Page } from '@playwright/test';
import { PNG } from 'pngjs';
import { writeFileSync } from 'node:fs';

test.setTimeout(150000);
const shots = 'docs/evidence/p15/';
async function capture(p: Page, name: string) {
  const bytes = await p.screenshot({ fullPage: true });
  if (process.env.P15_CAPTURE) writeFileSync(shots + name + '.png', bytes);
}
async function open(p: Page, entry = 'preview/') {
  const errors: string[] = [];
  p.on('pageerror', (err) => errors.push(err.message));
  p.on('console', (m) => {
    if (/INVALID_OPERATION|PixiJS Error|shader.*error/i.test(m.text())) errors.push(m.text());
  });
  await p.goto(entry);
  await expect(p.locator('.farm-panel')).toBeVisible({ timeout: 30000 });
  await expect(p.locator('canvas')).toHaveCount(1);
  return errors;
}
async function setting(p: Page, id: string, value: string) {
  await p.locator('#' + id).selectOption(value);
  await expect(p.locator('.scene-note')).not.toHaveText('Loading scene…');
}
async function ready(p: Page) {
  await p.locator('summary').click();
  await expect(p.locator('canvas')).toHaveAttribute('data-preset', 'Medium');
}
async function save(p: Page, database = 'my-farm-market-preview') {
  return p.evaluate(
    (dbName) =>
      new Promise<string>((resolve, reject) => {
        const req = indexedDB.open(dbName, 1);
        req.onerror = () => reject(req.error);
        req.onsuccess = () => {
          const db = req.result;
          const r = db.transaction('profiles').objectStore('profiles').get('main');
          r.onsuccess = () => {
            db.close();
            resolve(r.result);
          };
        };
      }),
    database,
  );
}
for (const [entry, database] of [
  ['./', 'my-farm-market'],
  ['preview/', 'my-farm-market-preview'],
] as const)
  for (const locale of ['en-US', 'vi-VN']) {
    test.describe(entry + ' ' + locale, () => {
      test.use({ locale, reducedMotion: 'reduce' });
      test('COPY-EN-01 CF-P15.10 English, keyboard, Unicode, recovery and resize', async ({ page: p }) => {
        await p.setViewportSize({ width: 1920, height: 1080 });
        const errors = await open(p, entry);
        expect(await p.evaluate(() => navigator.language)).toBe(locale);
        await expect(p.locator('html')).toHaveAttribute('lang', 'en');
        const button = (name: string) => p.getByRole('button', { name, exact: true });
        await expect(p.locator('.farm-panel')).toHaveText(
          'Saves stay in this browser. Export a copy to play on another computer.New FarmImport save',
        );
        await capture(p, 'wide');
        await button('New Farm').focus();
        await p.keyboard.press('Enter');
        const input = p.getByLabel('Farm name');
        await expect(input).toBeFocused();
        await p.keyboard.press('Shift+Tab');
        await expect(button('Back')).toBeFocused();
        await p.keyboard.press('Tab');
        await expect(input).toBeFocused();
        const before = await p.locator('canvas').screenshot();
        await input.fill('');
        await p.keyboard.type('WE');
        await expect(input).toHaveValue('WE');
        expect((await p.locator('canvas').screenshot()).equals(before)).toBe(true);
        await p.keyboard.press('Escape');
        await expect(button('New Farm')).toBeFocused();
        await button('New Farm').click();
        await input.fill('Đồi xanh');
        for (const width of [1366, 1024, 1366]) {
          await p.setViewportSize({ width, height: 768 });
          await expect(input).toBeFocused();
          await expect(input).toHaveValue('Đồi xanh');
          expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
          for (const b of await p.locator('button:visible,input:visible,summary').all()) {
            const rect = (await b.boundingBox())!;
            expect(Math.min(rect.width, rect.height)).toBeGreaterThanOrEqual(44);
          }
          if (width === 1024) await capture(p, 'compact');
        }
        await button('Confirm').click();
        await expect(button('Plant carrots · Free')).toBeVisible();
        const data = await save(p, database);
        expect(JSON.parse(data).schemaVersion).toBe(2);
        await p.reload();
        await expect(button('Continue')).toBeVisible({ timeout: 30000 });
        await expect(p.locator('.amount')).toContainText(
          /Đồi xanh · 0 coins · Rank 1 · \d+\/\d+\/\d{4}, .*(AM|PM)/,
        );
        await expect(button('New Farm')).toBeEnabled({ timeout: 30000 });
        const sample = JSON.parse(data);
        Object.assign(sample.save.wallet, { coins: '12345', lifetimeGiftCoins: '12345' });
        await p.locator('input[type=file]').setInputFiles({
          name: 'grouped.json',
          mimeType: 'application/json',
          buffer: Buffer.from(JSON.stringify(sample)),
        });
        await expect(p.locator('.amount')).toContainText('12,345 coins');
        await button('Back').click();
        await expect(button('New Farm')).toBeVisible();
        await p.locator('input[type=file]').setInputFiles({
          name: 'bad.json',
          mimeType: 'application/json',
          buffer: Buffer.from('{"schemaVersion":3}'),
        });
        await expect(p.getByRole('alert')).toHaveText(
          'This save requires a newer version. Keep the original file.',
        );
        await button('Continue').click();
        await expect(p.getByRole('heading', { name: 'Đồi xanh' })).toBeVisible();
        await button('Back to title').click();
        await expect(button('New Farm')).toBeEnabled();
        await p.evaluate(
          (dbName) =>
            new Promise<void>((resolve) => {
              const r = indexedDB.open(dbName);
              r.onsuccess = () => {
                const tx = r.result.transaction('profiles', 'readwrite');
                tx.objectStore('profiles').put('broken', 'main');
                tx.oncomplete = () => {
                  r.result.close();
                  resolve();
                };
              };
            }),
          database,
        );
        await p.reload();
        await expect(p.getByRole('heading', { name: 'Recover farm' })).toBeVisible({ timeout: 30000 });
        await expect(button('Export damaged data')).toBeVisible();
        await p.setViewportSize({ width: 1024, height: 768 });
        await capture(p, 'recovery');
        expect(await save(p, database)).toBe('broken');
        expect(errors).toEqual([]);
      });
    });
  }

test('CF-P15.06 missing fragment precision selects visible Low fallback', async ({ page: p }) => {
  await p.addInitScript(() => {
    const proto = WebGL2RenderingContext.prototype;
    const original = proto.getShaderPrecisionFormat;
    proto.getShaderPrecisionFormat = function (type, precision) {
      return type === this.FRAGMENT_SHADER && precision === this.HIGH_FLOAT
        ? { precision: 0, rangeMin: 0, rangeMax: 0 }
        : original.call(this, type, precision);
    };
  });
  await open(p);
  await expect(p.locator('canvas')).toHaveAttribute('data-preset', 'Low');
  await expect(p.locator('.scene-note')).toContainText('Low graphics active');
});

test('CF-P15.07/08/09 light, bridge, post and saved projection', async ({ page: p }) => {
  await p.emulateMedia({ reducedMotion: 'reduce' });
  const errors = await open(p);
  await ready(p);
  const canvas = p.locator('canvas');
  await p.addStyleTag({ content: '.boot-canvas-host{width:640px!important;height:384px!important}' });
  const ui = () =>
    p.locator('.boot-intro').evaluate((el) => [el.textContent, el.getBoundingClientRect().toJSON()]);
  const before = await ui(),
    day = await canvas.screenshot();
  await setting(p, 'bloom', 'Off');
  expect(await ui()).toEqual(before);
  const after = await canvas.screenshot();
  expect(after.equals(day)).toBe(false);
  const a = PNG.sync.read(day),
    b = PNG.sync.read(after);
  for (let y = 0; y < 170; y++)
    expect(
      a.data
        .subarray(y * a.width * 4, (y + 1) * a.width * 4)
        .equals(b.data.subarray(y * b.width * 4, (y + 1) * b.width * 4)),
    ).toBe(true);
  await setting(p, 'bloom', 'On');
  await setting(p, 'sky', 'Night');
  await capture(p, 'night');
  await setting(p, 'sky', 'Rain');
  await capture(p, 'rain');
  await setting(p, 'sky', 'Day');
  await setting(p, 'quality', 'Low');
  await capture(p, 'low');
  for (const zoom of ['0.5', '1', '2', '3', '4']) {
    await setting(p, 'zoom', zoom);
    await expect(canvas).toHaveAttribute('data-crops', zoom === '0.5' ? '1' : '9');
    await setting(p, 'view', 'Bridge');
    await expect(canvas).toBeVisible();
    if (zoom === '2') await capture(p, 'bridge');
  }
  await setting(p, 'zoom', '1');
  await p.getByRole('button', { name: 'New Farm' }).click();
  await p.getByRole('button', { name: 'Confirm' }).click();
  await expect(p.locator('[data-action=plant]')).toBeVisible();
  await p.locator('[data-action=back]').click();
  await expect(p.locator('[data-action=continue]')).toBeVisible();
  const saved = await save(p),
    bounds = await ui();
  await setting(p, 'sky', 'Dusk');
  await capture(p, 'dusk');
  expect(await ui()).toEqual(bounds);
  expect(await save(p)).toEqual(saved);
  expect(errors).toEqual([]);
});

test('CF-P15.11 stale bundle, rejected download, retry and context restore', async ({ page: p }) => {
  const errors = await open(p);
  await ready(p);
  const canvas = p.locator('canvas');
  let unblock!: () => void;
  const wait = new Promise<void>((r) => {
    unblock = r;
  });
  await p.route(
    '**/map.market.*.json',
    async (route) => {
      await wait;
      await route.continue();
    },
    { times: 1 },
  );
  const request = p.waitForRequest('**/map.market.*.json');
  await p.locator('#surface').selectOption('map.market');
  await request;
  await setting(p, 'surface', 'map.ranch');
  const late = p.waitForResponse('**/map.market.*.png');
  unblock();
  await late;
  await expect(canvas).toHaveAttribute('data-resources', /map.ranch/);
  await p.route('**/map.home.*.json', (route) => route.abort(), { times: 1 });
  await setting(p, 'surface', 'map.home');
  await expect(p.locator('.scene-note')).toContainText('previous scene');
  await expect(canvas).toHaveAttribute('data-resources', /map.ranch/);
  await p.locator('#retry-graphics').click();
  await expect(canvas).toHaveAttribute('data-resources', /map.home/);
  await p.getByRole('button', { name: 'New Farm' }).click();
  await p.getByRole('button', { name: 'Confirm' }).click();
  await p.locator('[data-action=plant]').click();
  await expect(p.locator('.farm-panel')).toContainText('Carrots ready');
  await p.locator('[data-action=back]').click();
  await expect(p.locator('[data-action=continue]')).toBeVisible();
  const stored = await save(p);
  const extension = await canvas.evaluateHandle((c: HTMLCanvasElement) =>
    c.getContext('webgl2')!.getExtension('WEBGL_lose_context')!,
  );
  await extension.evaluate((e) => e.loseContext());
  await expect(p.locator('.scene-note')).toContainText('Graphics paused');
  await expect(p.locator('[data-action=export]')).toBeEnabled();
  await extension.evaluate((e) => e.restoreContext());
  await expect(p.locator('.scene-note')).toBeEmpty({ timeout: 20000 });
  await expect(canvas).toHaveCount(1);
  expect(await save(p)).toEqual(stored);
  await p.locator('[data-action=continue]').click();
  await expect(p.locator('.farm-panel')).toContainText(/Carrots ready|Harvest/);
  expect(errors).toEqual([]);
});

test('CF-P15.12 linear sampling violates native pixel blocks', async ({ browser, baseURL }) => {
  async function inspect(linear: boolean) {
    const p = await browser.newPage({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce' });
    if (linear)
      await p.addInitScript(() => {
        const proto = WebGL2RenderingContext.prototype;
        const sample = proto.texParameteri;
        proto.texParameteri = function (target, param, value) {
          sample.call(
            this,
            target,
            param,
            param === this.TEXTURE_MAG_FILTER && value === this.NEAREST ? this.LINEAR : value,
          );
        };
      });
    await p.goto(new URL('preview/', baseURL).href);
    await expect(p.locator('canvas')).toHaveCount(1, { timeout: 30000 });
    await ready(p);
    await setting(p, 'zoom', '4');
    await p.addStyleTag({ content: '.boot-canvas-host{width:640px!important;height:384px!important}' });
    const buffer = await p.locator('canvas').screenshot();
    if (process.env.P15_CAPTURE)
      writeFileSync(shots + (linear ? 'linear-reject' : 'nearest') + '.png', buffer);
    const img = PNG.sync.read(buffer);
    let mixed = 0;
    for (let y = 4; y < img.height - 8; y += 8)
      for (let x = 4; x < img.width - 8; x += 8) {
        const i = (y * img.width + x) * 4;
        if (img.data.readUInt32BE(i) !== img.data.readUInt32BE(i + 8)) mixed++;
      }
    await p.close();
    return mixed;
  }
  expect(await inspect(false)).toBe(0);
  expect(await inspect(true)).toBeGreaterThan(40);
});

for (const dpr of [1, 1.25, 1.5, 2]) {
  test.describe('DPR ' + dpr, () => {
    test.use({ deviceScaleFactor: dpr, viewport: { width: 1366, height: 768 } });
    test('VIS-V3-16 walk, fine pan, integer zoom and overview', async ({ page: p }) => {
      const errors = await open(p);
      await ready(p);
      expect(await p.evaluate(() => devicePixelRatio)).toBe(dpr);
      await setting(p, 'pose', 'Walk');
      await p.addStyleTag({ content: '.boot-canvas-host{width:640px!important;height:384px!important}' });
      const frames: Buffer[] = [];
      for (const z of ['0.5', '1', '2', '3', '4']) {
        await setting(p, 'zoom', z);
        await expect(p.locator('canvas')).toHaveAttribute('data-crops', z === '0.5' ? '4' : '16');
        if (z === '2') {
          await p.locator('#pan').focus();
          for (let i = 0; i < 8; i++) await p.keyboard.press('ArrowRight');
          await expect(p.locator('#pan')).toHaveValue('8');
        }
        await setting(p, 'view', z === '3' || z === '4' ? 'Bridge' : 'Center');
        const bytes = await p.locator('canvas').screenshot();
        expect(PNG.sync.read(bytes).width).toBeGreaterThanOrEqual(640 * dpr);
        if (process.env.P15_CAPTURE) writeFileSync(shots + 'dpr-' + dpr + '-' + z + '.png', bytes);
        frames.push(bytes);
      }
      await setting(p, 'zoom', '1');
      expect((await p.locator('canvas').screenshot()).equals(frames[1]!)).toBe(false);
      expect(errors).toEqual([]);
    });
  });
}

test('graphics boot failure keeps save controls and recovers once', async ({ page: p }) => {
  await p.route('**/shared.core.*.json', (r) => r.abort(), { times: 1 });
  await p.goto('preview/');
  await expect(p.locator('#retry-graphics')).toBeVisible({ timeout: 30000 });
  await expect(p.locator('canvas')).toHaveCount(0);
  await p.locator('[data-action=new]').click();
  await p.locator('[data-action=create]').click();
  await expect(p.locator('[data-action=export]')).toBeEnabled();
  const data = await save(p);
  await p.locator('#retry-graphics').click();
  await expect(p.locator('canvas')).toHaveCount(1, { timeout: 20000 });
  expect(await save(p)).toBe(data);
});

test('CF-P15.07 the canopy fades at the turnaround with or without bloom', async ({ page: p }) => {
  // Keep real timers and the GPU, pin only the presentation clock at the north end of the walk.
  await p.addInitScript(() => {
    const frame = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (callback) => frame(() => callback(3375));
  });
  const errors = await open(p);
  await ready(p);
  await p.addStyleTag({ content: '.boot-canvas-host{width:640px!important;height:384px!important}' });
  await p.evaluate(() => {
    performance.now = () => 3375;
  });
  const read = async (name: string) => {
    const data = await p.locator('canvas').screenshot();
    if (process.env.P15_CAPTURE) writeFileSync(shots + name + '.png', data);
    const png = PNG.sync.read(data);
    const patch = Buffer.alloc(60 * 48 * 4);
    for (let y = 0; y < 48; y++) {
      const offset = (y * png.width + 286) * 4;
      png.data.copy(patch, y * 60 * 4, offset, offset + 60 * 4);
    }
    return patch;
  };
  const clear = await read('canopy-clear');
  await setting(p, 'pose', 'Walk');
  const covered = await read('canopy-on');
  // The leftmost ten columns belong to the crown and never touch the avatar.
  expect(covered.subarray(0, 10 * 4).equals(clear.subarray(0, 10 * 4))).toBe(false);
  await setting(p, 'bloom', 'Off');
  expect((await read('canopy-off')).equals(covered)).toBe(true);
  expect(errors).toEqual([]);
});
