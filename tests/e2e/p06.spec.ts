import { expect, test, type Page } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { disk } from './online';

const now = Date.UTC(2026, 11, 29, 12, 0, 22);
const b = (p: Page, name: string | RegExp) =>
  p.getByRole('button', { name, exact: typeof name === 'string' });
const dialog = (p: Page) => p.getByRole('dialog');
async function load(p: Page) {
  const buffer = execFileSync(process.execPath, [
    '--import',
    'tsx',
    '--input-type=module',
    '-e',
    "import {readyFarm} from './tests/fixtures/p06.ts';import {exportSave} from './src/platform/saveTransfer.ts';process.stdout.write(exportSave(readyFarm(" +
      now +
      '),' +
      now +
      '))',
  ]);
  // Fix only the visit timestamp. CSS, animation frames and timers run natively.
  await p.clock.setFixedTime(new Date(now));
  await p.addInitScript(() => {
    const trace: string[] = [];
    const samples: unknown[] = [];
    for (const key of ['animationstart', 'animationend'])
      document.addEventListener(
        key,
        (e) => {
          const a = e as AnimationEvent;
          if (a.animationName) {
            if (key === 'animationstart' && ['find-rise', 'open-lid'].includes(a.animationName)) {
              const el = a.target as HTMLElement;
              const track = () => {
                const effect = el
                  .getAnimations()
                  .find((anim) => (anim as CSSAnimation).animationName === a.animationName);
                if (!effect || effect.playState !== 'running') return;
                samples.push([a.animationName, effect.currentTime, getComputedStyle(el).transform]);
                document.body.dataset.frames = JSON.stringify(samples);
                requestAnimationFrame(track);
              };
              track();
            }
            trace.push([key, a.animationName, a.elapsedTime].join(' '));
            document.body.dataset.motion = JSON.stringify(trace);
          }
        },
        true,
      );
  });
  await p.goto('./');
  await p
    .locator('input[type=file]')
    .setInputFiles({ name: 'farm.json', mimeType: 'application/json', buffer });
  await b(p, 'Confirm import').click();
  await p.locator('canvas[data-world]').waitFor();
  await expect(b(p, 'Harvest')).toBeEnabled();
}
async function shot(p: Page, name: string) {
  const root = process.env.P06_EVIDENCE;
  if (!root) return;
  mkdirSync(root, { recursive: true });
  const meta = await p.locator('canvas[data-world]').evaluate((el) => ({
    build: document.querySelector('[data-testid=build-id]')?.textContent,
    viewport: [innerWidth, innerHeight, devicePixelRatio],
    preset: el.getAttribute('data-preset'),
    world: JSON.parse(el.getAttribute('data-world')!),
    motion: document.body.dataset.motion,
    frames: JSON.parse(document.body.dataset.frames ?? '[]'),
    focus: document.activeElement?.textContent?.slice(0, 70),
  }));
  writeFileSync(root + '/' + name + '.json', JSON.stringify(meta, null, 2) + '\n');
  await p.screenshot({ path: root + '/' + name + '.png' });
}
async function settled(p: Page, type: string) {
  await expect.poll(async () => (await disk(p)).receipts.at(-1).events[0].type).toBe(type);
  await expect(p.locator('.panel-body[aria-busy=true]')).toHaveCount(0);
}
test.describe.configure({ timeout: 90000 });
test('CF-P06.06/07/09/10/11/12 · harvest, protect, sell, shop and resume', async ({ page: p }) => {
  await p.setViewportSize({ width: 1440, height: 900 });
  await load(p);
  await b(p, 'Harvest').press('Enter');
  await settled(p, 'Harvest');
  await expect(p.locator('.find-reveal')).toContainText('Golden');
  await expect(p.locator('body')).toHaveAttribute('data-motion', /animationend find-rise 0.6/);
  await expect(p.locator('body')).toHaveAttribute('data-motion', /animationend find-star 0.68/);
  await shot(p, 'reveal');
  const save = await disk(p);
  expect(save.collection.latest[0]).toMatchObject({
    tutorial: true,
    grams: 95,
    cursor: '17',
    mutation: 'golden',
  });
  await b(p, /^Collection/).click();
  await b(p, 'Protected').click();
  await p.locator('[data-sample="cycle:1"]').click();
  await expect(dialog(p)).toContainText('Personal record');
  await shot(p, 'inspect');
  await b(p, 'Display in showcase').press('Enter');
  await settled(p, 'ShowcaseSpecimen');
  await expect(dialog(p)).toContainText('Showcase · Locked');
  await expect(b(p, 'Review protected sale')).toHaveCount(0);
  await p.setViewportSize({ width: 1024, height: 768 });
  await b(p, 'Back to collection').click();
  await b(p, 'Showcase').click();
  await shot(p, 'showcase');
  await p.locator('[data-sample="cycle:1"]').click();
  await b(p, 'Remove from showcase').click();
  await settled(p, 'ShowcaseSpecimen');
  await b(p, 'Review protected sale').click();
  await expect(b(p, /^Confirm sale/)).toBeDisabled();
  await p.getByRole('checkbox').check();
  await shot(p, 'sale');
  await b(p, /^Confirm sale/).press('Enter');
  await settled(p, 'SellSpecimen');
  await b(p, 'Records').click();
  await expect(dialog(p)).toContainText('Historical record');
  await p.keyboard.press('Escape');
  await expect(dialog(p)).toHaveCount(0);
  await b(p, 'Watch stall').click();
  await expect(b(p, /^Mystery Truck/)).toContainText('Leaves in');
  await shot(p, 'parked');
  await b(p, /^Mystery Truck/).click();
  await expect(b(p, 'Close')).toBeFocused();
  await shot(p, 'truck');
  for (const icon of await p.locator('.road-guide img').all())
    expect(await icon.evaluate((el) => el.clientWidth / el.clientHeight)).toBeGreaterThan(1.5);
  await p.setViewportSize({ width: 1440, height: 900 });
  await shot(p, 'wide-truck');
  await b(p, 'Buy · 9 coins').press('Enter');
  await settled(p, 'BuyTruckOffer');
  await expect(dialog(p)).toContainText('Bought 1 · Owned 2');
  await b(p, 'Claim Apple pack · Free').click();
  await settled(p, 'TruckGift');
  await expect(dialog(p)).toContainText('3 apples reserved');
  await expect(p.locator('body')).toHaveAttribute('data-motion', /animationend open-lid/);
  await shot(p, 'apple');
  await p.keyboard.press('Escape');
  await b(p, 'Seed chests').click();
  await expect(dialog(p)).toContainText('Apple pack claimed');
  const after = await disk(p);
  await p.reload();
  await b(p, 'Continue').click();
  await b(p, /^Mystery Truck/).click();
  await expect(dialog(p)).toContainText('Bought 1 · Owned 2');
  const restored = await disk(p);
  for (const key of ['inventory', 'collection', 'truck', 'wallet', 'seedBook'])
    expect(restored[key]).toEqual(after[key]);
});
test('LUCK-02 · no effects, exact same Golden and durable journal', async ({ page: p }) => {
  await p.setViewportSize({ width: 1024, height: 768 });
  await load(p);
  await b(p, 'Settings').click();
  await b(p, 'Effects · On').click();
  await b(p, 'Harvest').click();
  await settled(p, 'Harvest');
  const s = await disk(p);
  await expect(p.locator('.find-reveal')).toContainText('Golden');
  expect(s.collection.latest[0]).toMatchObject({
    tutorial: true,
    grams: 95,
    cursor: '17',
    mutation: 'golden',
  });
  await expect(p.locator('.find-reveal')).not.toHaveClass(/celebrate/);
  await p.reload();
  await b(p, 'Continue').click();
  await b(p, /^Collection/).click();
  await b(p, 'Journal').click();
  await expect(dialog(p)).toContainText('Golden');
  await shot(p, 'journal');
  const a = await disk(p);
  for (const key of ['collection', 'inventory', 'fields', 'stats', 'seedBook'])
    expect(a[key]).toEqual(s[key]);
});
