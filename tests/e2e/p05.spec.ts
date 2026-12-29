import { expect, test, type Page } from '@playwright/test';
import { advance, disk, pauseOnline, submitOnline } from './online';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const button = (p: Page, name: string | RegExp) =>
  p.getByRole('button', { name, exact: typeof name === 'string' });
const modal = (p: Page) => p.getByRole('dialog');
const world = (p: Page) => p.locator('canvas[data-world]');
async function open(p: Page, scenario: 'ready' | 'lift' | 'pending' | 'overlap') {
  await p.goto('./');
  const buffer = execFileSync(process.execPath, [
    '--import',
    'tsx',
    '--input-type=module',
    '-e',
    "import {eventSave} from './tests/fixtures/p05.ts';process.stdout.write(eventSave('" + scenario + "'))",
  ]);
  await p
    .locator('input[type=file]')
    .setInputFiles({ name: 'events.json', mimeType: 'application/json', buffer });
  await button(p, 'Confirm import').click();
  await world(p).waitFor();
}
async function shot(p: Page, name: string) {
  const root = process.env.P05_EVIDENCE;
  if (!root) return;
  mkdirSync(root, { recursive: true });
  await p
    .locator('dialog[open] img,.event-dock img')
    .evaluateAll((images) => Promise.all(images.map((i) => (i as HTMLImageElement).decode())));
  const info = await world(p).evaluate((el) => ({
    build: document.querySelector('[data-testid=build-id]')?.textContent,
    size: [innerWidth, innerHeight, devicePixelRatio],
    preset: el.getAttribute('data-preset'),
    world: JSON.parse(el.getAttribute('data-world')!),
    focus: document.activeElement?.textContent?.slice(0, 90),
    timings: document.body.dataset.crane,
  }));
  writeFileSync(root + '/' + name + '.json', JSON.stringify(info, null, 2) + '\n');
  await p.screenshot({ path: root + '/' + name + '.png' });
}
test.describe.configure({ timeout: 90000 });

test('CF-P05.04/05 · late real restock, distinct demand, no report bonus', async ({ page: p }) => {
  await p.clock.install();
  await p.setViewportSize({ width: 1920, height: 1080 });
  await open(p, 'ready');
  // A slow software-rendered pan or resize must not count as offline time.
  // Step the online clock through the actual saves and panel transitions.
  const until = async (ready: () => Promise<boolean>) => {
    while (!(await ready())) {
      await p.clock.fastForward(250);
      await disk(p);
    }
  };
  await pauseOnline(p);
  await button(p, 'Watch stall').click();
  await button(p, /^Shopping Rush/).click();
  const call = button(p, 'Call bus · Use ticket');
  await expect(call).toBeEnabled();
  await expect(call).toBeFocused();
  await call.press('Enter');
  await until(
    async () => (await disk(p)).rush?.phase === 'Warning' && (await modal(p).innerText()).includes('Bus in'),
  );
  await expect(modal(p)).toContainText('Bus in');
  await shot(p, 'warning');
  await button(p, 'Close').click();
  await advance(p, 8);
  await until(
    async () =>
      (await disk(p)).rush.phase === 'Active' &&
      (await button(p, /^Shopping Rush/).innerText()).includes('Restock!'),
  );
  await expect(button(p, /^Shopping Rush/)).toContainText('Restock!');
  await shot(p, 'arrivals');
  await p.setViewportSize({ width: 1024, height: 768 });
  await advance(p, 8);
  await button(p, /^Shopping Rush/).click();
  await expect(modal(p)).toContainText('0 sold');
  await expect(modal(p)).toContainText('potential sales');
  await expect(button(p, /^Restock [0-9]/)).toBeEnabled();
  await shot(p, 'restock');
  await button(p, /^Restock [0-9]/).click();
  await until(
    async () => BigInt((await disk(p)).rush.units) > 0n && /[1-9]\d* sold/.test(await modal(p).innerText()),
  );
  await expect(modal(p)).toContainText(/[1-9]\d* sold/);
  await button(p, 'Close').click();
  await button(p, 'Watch stall').click();
  await expect
    .poll(() => world(p).evaluate((el) => JSON.parse(el.getAttribute('data-world')!).retail.group))
    .toBeGreaterThan(0);
  await shot(p, 'checkout');
  await advance(p, 8);
  await until(async () => (await disk(p)).rush.phase === 'Summary' && button(p, 'Done').isVisible());
  await p.clock.resume();
  await expect(button(p, 'Done')).toBeFocused();
  const before = await disk(p);
  expect(BigInt(before.rush.potential)).toBeGreaterThan(BigInt(before.rush.units));
  expect(before.rush.emptyMs).toBeGreaterThan(30000);
  await shot(p, 'report');
  await button(p, 'Done').click();
  await expect(modal(p)).toHaveCount(0);
  await button(p, /^Shopping Rush/).click();
  await button(p, 'Done').click();
  const after = await disk(p);
  expect(after.wallet).toEqual(before.wallet);
  expect(after.rush).toEqual({ ...before.rush, phase: 'Idle' });
});

test('MEGA-01/02 · crane completion, two skips, reload and display retain one specimen', async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 1920, height: 1080 });
  await open(p, 'lift');
  await button(p, /^Mega Crop/).click();
  await button(p, 'Find pedestal').click();
  await expect
    .poll(() => world(p).evaluate((el) => JSON.parse(el.getAttribute('data-world')!).selection))
    .toBe('mega');
  await shot(p, 'giant');
  await button(p, /^Mega Crop/).click();
  await shot(p, 'liftable');
  await p.evaluate(() => {
    for (const name of ['animationstart', 'animationend'])
      document.addEventListener(name, (e) => {
        const a = e as AnimationEvent;
        if (a.animationName === 'crane-carry')
          document.body.dataset.crane = JSON.stringify([name, a.elapsedTime]);
      });
  });
  await button(p, 'Call crane').click();
  // The harvest command saves its choice before replacing the crop panel.
  await p.getByRole('dialog', { name: 'Mega harvest' }).waitFor();
  await expect(button(p, 'Skip')).toBeFocused();
  const before = await disk(p);
  expect(before.mega.cycle.pending).toBeDefined();
  await expect(p.locator('body')).toHaveAttribute('data-crane', /animationstart/);
  await shot(p, 'hook');
  await expect(p.locator('body')).toHaveAttribute('data-crane', '["animationend",4.6]', { timeout: 15000 });
  await expect(button(p, 'Skip')).toHaveCount(0);
  await expect(button(p, 'Close')).toBeFocused();
  await expect(p.locator('.crane-strip i')).toHaveCount(0);
  await shot(p, 'choice');
  await button(p, 'Replay lift').click();
  await expect(button(p, 'Skip')).toBeFocused();
  await p.reload();
  await expect(button(p, 'New Farm')).toBeEnabled({ timeout: 30000 });
  // Restore the wide-screen harvest on a narrower desktop after reload.
  await p.setViewportSize({ width: 1024, height: 768 });
  await button(p, 'Continue').click();
  await expect(button(p, 'Display')).toBeEnabled({ timeout: 30000 });
  expect((await disk(p)).mega).toEqual(before.mega);
  await button(p, 'Replay lift').click();
  await button(p, 'Skip').click();
  await expect(button(p, 'Close')).toBeFocused();
  await button(p, 'Replay lift').press('Enter');
  await expect(button(p, 'Skip')).toBeFocused();
  await p.keyboard.press('Enter');
  await expect(button(p, 'Close')).toBeFocused();
  await button(p, 'Display').click();
  await expect(modal(p)).toHaveCount(0);
  const after = await disk(p);
  expect(after.wallet).toEqual(before.wallet);
  expect(after.inventory.megaShowcase).toEqual([before.mega.cycle.pending]);
  await button(p, /^Mega Crop/).press('Enter');
  await button(p, 'Showcase · 1').press('Enter');
  await expect(modal(p)).toContainText(before.mega.cycle.pending.megaCycleId);
  await shot(p, 'display');
});

test('UI-07 · still result takes priority over the Rush summary and sells once', async ({ page: p }) => {
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.setViewportSize({ width: 1024, height: 768 });
  await open(p, 'pending');
  await expect(button(p, 'Display')).toBeEnabled();
  await expect(button(p, 'Skip')).toHaveCount(0);
  await expect(modal(p)).toContainText('100.000 kg');
  await shot(p, 'still');
  await p.keyboard.press('Escape');
  await expect(button(p, /^Shopping Rush/)).toBeDisabled();
  await button(p, /^Mega Crop/).click();
  const before = await disk(p);
  await button(p, /^Sell · /).click();
  await expect(modal(p)).toContainText('Rush report');
  const after = await disk(p);
  expect(BigInt(after.wallet.coins) - BigInt(before.wallet.coins)).toBe(
    BigInt(before.mega.cycle.pending.price),
  );
  expect(after.mega.cycle).toBeUndefined();
});

test('CF-P05.08 · sow, water, enter exact feed quantity and preview the cost', async ({ page: p }) => {
  await p.clock.install();
  await p.setViewportSize({ width: 1024, height: 768 });
  await open(p, 'ready');
  await pauseOnline(p);
  const start = await disk(p);
  await button(p, /^Mega Crop/).click();
  await submitOnline(p, button(p, 'Sow Mega carrot · Free'));
  await submitOnline(p, button(p, 'Water · +15 seconds'));
  await expect(button(p, /^Water in/)).toBeDisabled();
  await button(p, 'Feed crop').click();
  await button(p, /^Carrot · 400 available/).click();
  const input = p.getByLabel('Carrot · Quantity');
  await input.fill('401');
  await expect(button(p, 'Confirm feed')).toBeDisabled();
  await input.fill('4');
  await expect(modal(p)).toContainText('Use 4 · Gain 0.800 kg');
  await expect(modal(p)).toContainText('Retail value given up');
  await shot(p, 'feed');
  const before = await disk(p);
  await submitOnline(p, button(p, 'Confirm feed'));
  await expect(modal(p)).toContainText('Fed · 4 Carrot');
  const after = await disk(p);
  expect(after.mega.cycle.waterCount).toBe(1);
  expect(after.mega.cycle.feedsBySku.carrot).toBe('4');
  expect(BigInt(after.mega.cycle.weightGram) - BigInt(before.mega.cycle.weightGram)).toBeGreaterThanOrEqual(
    800n,
  );
  expect(after.wallet).toEqual(start.wallet);
  await advance(p, 16);
  await p.clock.resume();
  await expect(button(p, 'Water · +15 seconds')).toBeEnabled();
  await shot(p, 'care');
});

test('CF-P05.12 · deferred report yields to pending harvest while restocking', async ({ page: p }) => {
  await p.clock.install();
  await open(p, 'overlap');
  await expect(button(p, 'Display')).toBeEnabled({ timeout: 30000 });
  // Keep the pending choice online while the renderer switches panels.
  await pauseOnline(p);
  const before = await disk(p);
  expect(before.rush.phase).toBe('Active');
  const camera = () =>
    world(p).evaluate((el) => {
      const { x, y, z, selection } = JSON.parse(el.getAttribute('data-world')!);
      return { x, y, z, selection };
    });
  const original = await camera();
  await button(p, 'Close').click();
  await button(p, /^Shopping Rush/).click();
  await expect(modal(p)).toContainText('potential sales');
  await advance(p, 16);
  await expect(button(p, 'Display')).toBeEnabled({ timeout: 15000 });
  await expect(modal(p)).toContainText('Mega harvest');
  const after = await disk(p);
  expect(after.rush.phase).toBe('Summary');
  expect(after.mega).toEqual(before.mega);
  expect(after.wallet).toEqual(before.wallet);
  expect(await camera()).toEqual(original);
  await shot(p, 'priority');
  await button(p, 'Display').click();
  await p.clock.resume();
  await p.getByRole('dialog', { name: 'Rush report' }).waitFor();
  await expect(button(p, 'Done')).toBeFocused();
  expect((await disk(p)).inventory.megaShowcase).toEqual([before.mega.cycle.pending]);
});
