import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test.setTimeout(150000);
const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true });
const canvas = (p: Page) => p.locator('canvas[data-world]');
const state = (p: Page) => canvas(p).evaluate((c) => JSON.parse(c.getAttribute('data-world')!));
async function screen(p: Page, name: string) {
  if (process.env.P02_CAPTURE) await p.screenshot({ path: 'docs/evidence/p02/' + name + '.png' });
}
async function start(p: Page) {
  const errors: string[] = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => {
    if (m.type() === 'error' || /INVALID_OPERATION|PixiJS Error|shader.*error/i.test(m.text()))
      errors.push(m.text());
  });
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  await p.goto('preview/');
  await button(p, 'New Farm').click();
  const name = p.getByLabel('Farm name');
  await name.fill('Đồi xanh · WE');
  await button(p, 'Confirm').click();
  await expect(canvas(p)).toHaveCount(1, { timeout: 30000 });
  await expect(button(p, 'Family Farm')).toBeVisible();
  await expect(p.getByRole('button', { name: /Animal Farm|Mixed Farm|Supermarket/ })).toHaveCount(0);
  await expect(p.locator('html')).toHaveAttribute('lang', 'en');
  return errors;
}
async function clickTile(p: Page, x: number, y: number) {
  const s = await state(p);
  const box = (await canvas(p).boundingBox())!;
  const cx = s.x + x * 16 * s.z,
    cy = s.y + y * 16 * s.z;
  expect(cx).toBeGreaterThan(0);
  expect(cy).toBeGreaterThan(0);
  expect(cx).toBeLessThan(box.width);
  expect(cy).toBeLessThan(box.height);
  await p.mouse.click(box.x + cx, box.y + cy);
}
async function saved(p: Page) {
  const download = p.waitForEvent('download');
  await button(p, 'Export save').click();
  return JSON.parse(await readFile(await (await download).path(), 'utf8')).save;
}
for (const deviceScaleFactor of [1, 1.25, 1.5, 2]) {
  test.describe('DPR ' + deviceScaleFactor, () => {
    test.use({
      deviceScaleFactor,
      locale: deviceScaleFactor === 1 ? 'vi-VN' : 'en-US',
      reducedMotion: deviceScaleFactor === 1 ? 'no-preference' : 'reduce',
      viewport: { width: 1366, height: 768 },
    });
    test('MAP-ZOOM-01 · CSS inverse, Fit, pointer, resize and fresh press', async ({ page: p }) => {
      const errors = await start(p);
      const c = canvas(p);
      if (deviceScaleFactor === 1) await screen(p, 'start');
      const initial = await state(p);
      expect(initial.z).toBe(2);
      await button(p, 'Fit Map').click();
      await expect.poll(async () => (await state(p)).fit).toBe(true);
      const s = await state(p),
        box = (await c.boundingBox())!;
      expect(s.z).toBeCloseTo(Math.min((box.width - 32) / 1024, (box.height - 32) / 896), 5);
      if (deviceScaleFactor === 1) await screen(p, 'family');
      await clickTile(p, 13, 20);
      const field = 'plot:farm_home:0:0';
      await expect.poll(async () => (await state(p)).selection).toBe(field);
      expect((await state(p)).z).toBe(2);
      const zoom = async (delta: number, z: number) => {
        const a = await state(p);
        const pointer = { x: Math.round(a.x + a.z * 208), y: Math.round(a.y + a.z * 320) };
        const old = { x: (pointer.x - a.x) / a.z, y: (pointer.y - a.y) / a.z };
        await p.mouse.move(pointer.x + box.x, pointer.y + box.y);
        // Chromium CDP injects physical wheel deltas. Verify what the DOM
        // actually receives before testing the CSS-pixel transfer function.
        await c.evaluate((el) =>
          el.addEventListener(
            'wheel',
            (event) => el.setAttribute('data-observed-wheel', String((event as WheelEvent).deltaY)),
            { once: true },
          ),
        );
        await p.mouse.wheel(0, delta * deviceScaleFactor);
        await expect
          .poll(async () => Number(await c.getAttribute('data-observed-wheel')))
          .toBeCloseTo(delta, 2);
        await expect.poll(async () => (await state(p)).z, { timeout: 12000 }).toBeCloseTo(z, 3);
        const b = await state(p);
        if (z >= 3) {
          expect(Math.abs(b.x + old.x * z - pointer.x)).toBeLessThanOrEqual(0.51);
          expect(Math.abs(b.y + old.y * z - pointer.y)).toBeLessThanOrEqual(0.51);
        }
        await p.keyboard.press('Escape');
        await expect.poll(async () => (await state(p)).selection).toBe('');
        await clickTile(p, 13, 20);
        await expect.poll(async () => (await state(p)).selection).toBe(field);
      };
      await zoom(-3000, 4);
      await zoom(Math.log(4) / 0.0015, 1);
      await zoom(3000, 0.5);
      await button(p, 'Fit Map').click();
      await button(p, 'Detail').click();
      await expect.poll(async () => (await state(p)).z).toBeCloseTo(1, 2);
      await p.keyboard.press('Escape');
      await p.mouse.move(250, 320);
      await p.mouse.down({ button: 'middle' });
      await p.mouse.move(140, 240);
      await p.setViewportSize({ width: 1024, height: 768 });
      await p.mouse.up({ button: 'middle' });
      await button(p, 'Fit Map').click();
      await expect.poll(async () => (await state(p)).fit).toBe(true);
      await clickTile(p, 13, 20);
      await expect.poll(async () => (await state(p)).selection).toBe(field);
      await p.setViewportSize({ width: 1920, height: 1080 });
      await button(p, 'Fit Map').click();
      await expect.poll(async () => (await state(p)).fit).toBe(true);
      await clickTile(p, 13, 20);
      await expect.poll(async () => (await state(p)).fit).toBe(false);
      expect((await state(p)).selection).toBe(field);
      expect((await saved(p)).receipts).toEqual([]);
      expect(errors).toEqual([]);
    });
  });
}
test('CF-P02.02/04/05/06/07/09/10/11/12 · focus, motion, cancellation, single intent and graphics recovery', async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 1024, height: 768 });
  const errors = await start(p);
  const c = canvas(p);
  await screen(p, 'compact');
  const before = await state(p);
  const open = button(p, 'Build & land');
  await open.focus();
  await p.keyboard.press('Enter');
  const panel = p.locator('.panel-body');
  await panel.hover();
  await p.mouse.wheel(0, 720);
  await expect.poll(() => panel.evaluate((e) => e.scrollTop)).toBeGreaterThan(0);
  await p.keyboard.press('w');
  await p.keyboard.press('e');
  await screen(p, 'modal');
  expect(await state(p)).toEqual(before);
  await p.keyboard.press('Escape');
  await expect(open).toBeFocused();
  await c.focus();
  await p.keyboard.press('2');
  await expect(p.locator('.farm-prompt')).toContainText('locked');
  await p.mouse.move(350, 340);
  await p.mouse.down();
  await p.mouse.move(450, 330);
  await p.mouse.move(350, 340);
  await p.mouse.up();
  await p.mouse.down();
  await p.evaluate(() => window.dispatchEvent(new Event('blur')));
  await p.mouse.up();
  await p.mouse.down();
  await c.evaluate((e) => e.releasePointerCapture(1));
  await p.mouse.move(351, 340);
  await p.mouse.up();
  expect((await state(p)).selection).toBe('');
  await button(p, 'Fit Map').click();
  await expect.poll(async () => (await state(p)).fit).toBe(true);
  await clickTile(p, 13, 20);
  await expect.poll(async () => (await state(p)).fit).toBe(false);
  await p.keyboard.press('e');
  await expect.poll(async () => (await state(p)).walking).toBe(true);
  await screen(p, 'walk');
  await expect(p.locator('.farm-panel')).toContainText('Carrots ready', { timeout: 15000 });
  const planted = await saved(p);
  expect(planted.receipts.map((r: { events: { type: string }[] }) => r.events[0]!.type)).toEqual(['Plant']);
  expect(planted.wallet.coins).toBe('0');
  await c.focus();
  await p.keyboard.down('a');
  await expect.poll(async () => (await state(p)).foot.x).toBeLessThan(195);
  await p.keyboard.up('a');
  await p.keyboard.press('Escape');
  await open.click();
  await p.getByRole('button', { name: /^Farm stall/ }).click();
  await expect.poll(async () => (await state(p)).selection).toBe('store');
  await p.mouse.move(300, 240);
  await p.mouse.down({ button: 'middle' });
  await p.mouse.move(187, 158);
  await expect.poll(async () => (await state(p)).x).toBeLessThan(-70);
  const view = await state(p);
  const ext = await c.evaluateHandle((e: HTMLCanvasElement) =>
    e.getContext('webgl2')!.getExtension('WEBGL_lose_context')!,
  );
  await ext.evaluate((e) => e.loseContext());
  await expect(p.locator('.scene-note')).toContainText('Graphics paused');
  await p.mouse.up({ button: 'middle' });
  await ext.evaluate((e) => e.restoreContext());
  await expect(p.locator('.scene-note')).toBeEmpty({ timeout: 30000 });
  await expect(c).toHaveCount(1);
  await expect.poll(async () => (await state(p)).selection).toBe('store');
  const restored = await state(p);
  expect([restored.x, restored.y, restored.z]).toEqual([view.x, view.y, view.z]);
  const after = await saved(p);
  expect(after.header.saveId).toBe(planted.header.saveId);
  expect(after.receipts).toEqual(planted.receipts);
  expect(errors).toEqual([]);
});

test('CF-P02.02/11 move from behind oak to front, keep stall hit and cross at the bridge', async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 1024, height: 768 });
  const errors = await start(p);
  const c = canvas(p);
  const focus = async (x: number, y: number) => {
    await button(p, 'Fit Map').click();
    await expect.poll(async () => (await state(p)).fit).toBe(true);
    await clickTile(p, x, y);
    await expect.poll(async () => (await state(p)).fit).toBe(false);
  };
  const walk = async (x: number, y: number) => {
    await clickTile(p, x + 0.5, y + 0.5);
    await expect
      .poll(async () => (await state(p)).foot, { timeout: 22000 })
      .toEqual({ x: x * 16 + 8, y: y * 16 + 8 });
  };
  await focus(3, 9);
  await walk(3, 8);
  const back = await state(p);
  expect(back.opacity).toBeGreaterThan(0);
  expect(back.order).toBeLessThan(1720000);
  await screen(p, 'oak-back');
  await walk(3, 11);
  const front = await state(p);
  expect(front.opacity).toBe(0);
  expect(front.order).toBeGreaterThan(1720000);
  await screen(p, 'oak-front');
  await focus(9, 3);
  await walk(9, 3);
  await screen(p, 'awning');
  expect((await state(p)).opacity).toBeGreaterThan(0);
  await clickTile(p, 9, 4.15);
  await expect.poll(async () => (await state(p)).selection).toBe('store');
  await screen(p, 'stall');
  await p.keyboard.press('Escape');
  await focus(58, 27);
  await clickTile(p, 63.5, 27.5);
  // Redirect before crossing. Only the second endpoint may be reached.
  await clickTile(p, 62.5, 28.5);
  await expect.poll(async () => (await state(p)).foot, { timeout: 35000 }).toEqual({ x: 1000, y: 456 });
  await screen(p, 'bridge');
  expect((await saved(p)).receipts).toEqual([]);
  await c.focus();
  await p.keyboard.press('1');
  expect(errors).toEqual([]);
});

test('COPY-EN-02 · legacy layout, huge wallet, second opening choice, permanent Carrot', async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 1024, height: 768 });
  const errors = await start(p);
  const wait = p.waitForEvent('download');
  await button(p, 'Export save').click();
  const prior = JSON.parse(await readFile(await (await wait).path(), 'utf8'));
  const raw = prior.save;
  raw.header.farmName = 'Đồi xanh • Watercress and wildflower gardens in the valley';
  const huge = 10n ** 21n;
  raw.wallet.coins = raw.wallet.lifetimeGiftCoins = String(huge);
  raw.world.maps.farm_home.layoutVersion = 1;
  delete raw.world.maps.farm_home.variant;
  await button(p, 'Back to title').click();
  await p.locator('input[type=file]').setInputFiles({
    name: 'legacy.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(prior)),
  });
  await button(p, 'Confirm import').click();
  await expect(p.getByRole('heading', { name: raw.header.farmName })).toBeVisible();
  await expect(canvas(p)).toHaveCount(1);
  await button(p, 'Build & land').click();
  await p.getByRole('button', { name: /^Garden 5 · From Garden 1/ }).click();
  await expect(p.locator('.parcel-target')).toHaveText('Purchase Garden 5');
  await screen(p, 'legacy');
  await button(p, 'Buy plot · 150 coins').click();
  await expect(p.locator('.farm-panel')).toContainText('2 plots');
  const bound = await saved(p);
  expect(bound.world.maps.farm_home.ownedPlotIds).toEqual(['plot:farm_home:0:0', 'plot:farm_home:1:0']);
  expect(bound.world.maps.farm_home.layoutVersion).toBe(2);
  expect(BigInt(bound.wallet.coins)).toBe(huge - 150n);
  await button(p, 'Plant carrots · Free').click();
  await button(p, 'Harvest').click({ timeout: 30000 });
  await button(p, 'Plant carrots · Free').click();
  await expect(p.locator('.farm-panel')).toContainText('Carrots ready');
  const again = await saved(p);
  expect(again.wallet).toEqual(bound.wallet);
  expect(again.fields[0].crop.cycleId).toBe('cycle:2');
  expect(again.seedBook.starter).toBe('carrot');
  expect(again.world.maps.farm_home.variant).toBe(bound.world.maps.farm_home.variant);
  expect(errors).toEqual([]);
});

test('UI-03 · focused text and number fields own repeated keys in the active world', async ({ page: p }) => {
  const errors = await start(p);
  const c = canvas(p);
  const before = await state(p);
  await button(p, 'Inventory').click();
  // The starter inventory has no quantity editor. Inject only the two native controls
  // into its real modal to test keyboard isolation before later quantity UI exists.
  for (const type of ['text', 'number']) {
    await p.locator('.panel-body').evaluate((node, t) => {
      const input = document.createElement('input');
      input.type = t;
      node.append(input);
      input.focus();
    }, type);
    for (const key of ['w', 'e', 'Space']) {
      await p.keyboard.down(key);
      await p.keyboard.down(key);
      await p.keyboard.up(key);
    }
    if (type === 'text') await expect(p.locator('.panel-body input[type=text]')).toHaveValue('wwee  ');
    await expect(c).not.toBeFocused();
    expect(await state(p)).toEqual(before);
  }
  await p.keyboard.press('Escape');
  await expect(button(p, 'Inventory')).toBeFocused();
  expect((await saved(p)).receipts).toEqual([]);
  expect(errors).toEqual([]);
});
