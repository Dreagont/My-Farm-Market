import { expect, test, type Page } from '@playwright/test';
import { advance, disk, pauseOnline, submitOnline } from './online';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const button = (p: Page, name: string | RegExp) =>
  p.getByRole('button', { name, exact: typeof name === 'string' });
const root = 'docs/evidence/p04/' + (process.env.FAMILY_EVIDENCE || 'review') + '/';
async function shot(p: Page, name: string) {
  if (!process.env.FAMILY_EVIDENCE) return;
  const path = root + name;
  const world = p.locator('canvas[data-world]');
  if (name === 'overview')
    await expect.poll(() => world.evaluate((el) => JSON.parse(el.getAttribute('data-world')!).fit)).toBe(true);
  if (!['raising', 'stagger'].includes(name)) {
    await p.locator('dialog[open] img').evaluateAll((icons) =>
      Promise.all(icons.map((icon) => (icon as HTMLImageElement).decode())),
    );
    await p.evaluate(() => new Promise<void>((done) =>
      requestAnimationFrame(() => requestAnimationFrame(() => done())),
    ));
  }
  const meta = await world.evaluate((el) => {
    const state = JSON.parse(el.getAttribute('data-world')!);
    return {
      build: document.querySelector('[data-testid=build-id]')?.textContent,
      size: [innerWidth, innerHeight, devicePixelRatio],
      preset: el.getAttribute('data-preset'),
      camera: [state.x, state.y, state.z],
      fit: state.fit,
      ms: performance.now(),
      visibleRows: [...document.querySelectorAll('.rewards li')].filter((li) => Number(getComputedStyle(li).opacity) > 0).length,
      map: state.id,
      selection: state.selection,
    };
  });
  console.log(name, JSON.stringify(meta));
  writeFileSync(path + '.json', JSON.stringify(meta, null, 2) + '\n');
  await p.screenshot({ path: path + '.png' });
}
async function observeReveal(p: Page) {
  await p.evaluate(() => {
    for (const event of ['animationstart', 'animationend'])
      document.addEventListener(event, (e) => {
        const a = e as AnimationEvent;
        const node = a.target as HTMLElement;
        if (node.closest('.chest-reveal')) {
          const log = JSON.parse(document.body.dataset.timings ?? '[]');
          log.push([a.animationName, event, Math.round(performance.now()), a.elapsedTime]);
          document.body.dataset.timings = JSON.stringify(log);
        }
      });
  });
}
// Slow software rendering can delay the first painted frame. Observe the CSS
// event itself, then independently assert that the game settled the reveal.
async function settledReveal(p: Page, name: 'arrive' | 'crest', seconds: number) {
  await p.waitForFunction((animation) =>
    (JSON.parse(document.body.dataset.timings ?? '[]') as [string, string, number, number][]).some(
      ([effect, event]) => effect === animation && event === 'animationend',
    ), name);
  const events: [string, string, number, number][] = JSON.parse(
    (await p.locator('body').getAttribute('data-timings')) ?? '[]',
  );
  const ends = events.filter(([effect, event]) => effect === name && event === 'animationend');
  expect(ends).toHaveLength(1);
  expect(ends[0]?.[3]).toBeCloseTo(seconds, 3);
  await expect(p.locator('.animated')).toHaveCount(0);
  await expect(button(p, 'Skip')).toHaveCount(0);
  await expect(button(p, 'Close')).toBeFocused();
}
async function profileFullDistrict(p: Page) {
  const canvas = p.locator('canvas[data-world]');
  await button(p, 'Detail').click();
  const before = await disk(p);
  expect(Object.keys(before.world.maps.farm_home.placements)).toHaveLength(12);
  const trace = await p.evaluateHandle(() => {
    const t = {
      last: 0,
      raw: [] as number[],
      long: [] as number[],
      id: 0,
      observer: null as PerformanceObserver | null,
    };
    if (PerformanceObserver.supportedEntryTypes.includes('longtask')) {
      t.observer = new PerformanceObserver((list) =>
        t.long.push(...list.getEntries().map((e) => e.duration)),
      );
      t.observer.observe({ type: 'longtask' });
    }
    const frame = (stamp: number) => {
      if (t.last) t.raw.push(Math.round((stamp - t.last) * 1000) / 1000);
      t.last = stamp;
      t.id = requestAnimationFrame(frame);
    };
    t.id = requestAnimationFrame(frame);
    return t;
  });
  const start = JSON.parse((await canvas.getAttribute('data-world'))!);
  for (let i = 0; i < 4; i++) {
    const a = i % 2 ? 200 : 940,
      b = i % 2 ? 155 : 580;
    await p.mouse.move(a, b);
    await p.mouse.down({ button: 'middle' });
    await p.mouse.move(1140 - a, 735 - b, { steps: 20 });
    await p.mouse.up({ button: 'middle' });
  }
  for (let i = 0; i < 3; i++) {
    await button(p, 'Build & land').click();
    await button(p, /^Garden 1 · Field/).click();
    await button(p, 'Move building').click();
    await button(p, /^Garden 2 · Field/).click();
    await expect(button(p, 'Confirm move')).toBeDisabled();
    await expect(p.getByRole('dialog')).toContainText('Already occupied');
    await button(p, 'Cancel').click();
  }
  const data = await trace.evaluate((t) => {
    cancelAnimationFrame(t.id);
    t.observer?.disconnect();
    const ordered = t.raw.slice().sort((a, b) => a - b);
    const pct = (f: number) => ordered[Math.ceil(ordered.length * f) - 1];
    return {
      browser: navigator.userAgent,
      cores: navigator.hardwareConcurrency,
      viewport: [innerWidth, innerHeight, devicePixelRatio],
      build: document.querySelector('[data-testid=build-id]')?.textContent,
      p50: pct(0.5),
      p95: pct(0.95),
      p99: pct(0.99),
      max: ordered.at(-1),
      elapsedMs: t.raw.reduce((n, v) => n + v, 0),
      frameIntervalsMs: t.raw,
      longTasksMs: t.long,
    };
  });
  await trace.dispose();
  const end = JSON.parse((await canvas.getAttribute('data-world'))!);
  const after = await disk(p);
  expect(after.wallet).toEqual(before.wallet);
  expect(after.world.maps.farm_home.placements).toEqual(before.world.maps.farm_home.placements);
  expect(after.receipts).toEqual(before.receipts);
  writeFileSync(root + 'drag.json', JSON.stringify({ ...data, start, end }, null, 2) + '\n');
  await button(p, 'Fit Map').click();
}
test('Family Farm · guaranteed first duplicate, seven paid units and the same crop after moving', async ({
  page: p,
}) => {
  test.setTimeout(120000);
  const errors: string[] = [];
  p.on('pageerror', (e) => errors.push(e.message));
  // Control only the initial seed. Growth, draws and settlement all use production code.
  await p.addInitScript(() => {
    const original = crypto.getRandomValues.bind(crypto);
    Object.defineProperty(crypto, 'getRandomValues', {
      value: (array: Uint32Array<ArrayBuffer>) => {
        if (array instanceof Uint32Array && array.length === 4) {
          array.set([8, 2, 3, 4]);
          return array;
        }
        return original(array);
      },
    });
  });
  await p.clock.install();
  await p.setViewportSize({ width: 1024, height: 768 });
  await p.goto('./');
  const click = async (name: string | RegExp) => button(p, name).click();
  await click('New Farm');
  await click('Confirm');
  await p.locator('canvas[data-world]').waitFor();
  await pauseOnline(p);
  await click('Plant carrots · Free');
  const harvest = async () => {
    await expect(button(p, 'Cancel crop')).toBeVisible();
    await advance(p, 4);
    await click('Harvest');
    await expect(button(p, 'Plant carrots · Free')).toBeVisible();
  };
  const stock = async (n: number) => {
    await click('Inventory');
    await p.getByRole('spinbutton').fill(String(n));
    await submitOnline(p, button(p, 'Move to shelf'));
    await expect(p.getByRole('dialog')).toHaveCount(0);
    await expect(p.locator('.farm-panel')).toContainText('Moved ' + n + ' carrot');
  };
  const sales = async (n: number) => {
    await advance(p, n, 5000);
  };
  await harvest();
  await stock(3);
  await sales(3);
  await expect(p.locator('.farm-panel .amount')).toContainText('120 coins');
  const land = button(p, 'Buy plot · 150 coins');
  await expect(land).toBeDisabled();
  await p.clock.resume();
  await click('Seed chests');
  await expect(p.locator('.odds')).toContainText('100 / 100 · 100%');
  await expect(p.getByRole('dialog')).toContainText('no immediate speed gain');
  await expect(p.getByRole('dialog')).toContainText('for plot 2');
  await shot(p, 'first-choice');
  await expect(button(p, 'Open 10 · 1,080 coins')).toBeDisabled();
  await click('Open 1 · 120 coins');
  await shot(p, 'fresh-quote');
  await observeReveal(p);
  await click('Confirm 1 · 120 coins');
  await expect(p.locator('.rewards')).toContainText('1 / 2 fragments');
  const first = await disk(p);
  expect(first.wallet.coins).toBe('0');
  expect(first.seedBook.carrotDuplicates).toBe('1');
  expect(first.family.chest.unread).toBeTruthy();
  await settledReveal(p, 'arrive', 0.18);
  await shot(p, 'duplicate');
  // Closing the dialog queues AcknowledgeChest on its native close event.
  // A disk commit may precede the HUD update. Let the panel consume the
  // acknowledgement before Plant replaces it as the latest action.
  await pauseOnline(p);
  await submitOnline(p, button(p, 'Close'));
  let acknowledged = await disk(p);
  const panel = p.locator('.farm-dialog .panel-body');
  while (
    !acknowledged.family.chest.archive[0].acknowledgement ||
    (await panel.getAttribute('aria-busy')) === 'true'
  ) {
    await p.clock.fastForward(250);
    acknowledged = await disk(p);
  }
  await expect(panel).toHaveJSProperty('inert', false);
  const order = acknowledged.family.chest.archive[0];
  expect(order.receipt.commandId).toBe(first.family.chest.unread);
  expect(order.acknowledgement.events[0].type).toBe('AcknowledgeChest');
  expect(acknowledged.family.chest.unread).toBeUndefined();
  await expect(button(p, 'Seed chests')).toBeFocused();
  await click('Plant carrots · Free');
  await expect(p.locator('.farm-panel')).toContainText('Seed level 1');
  await harvest();
  await stock(1);
  await sales(1);
  await expect(p.locator('.paid')).toContainText('Receipt #4');
  await expect(land).toBeDisabled();
  await stock(3);
  await sales(3);
  await expect(p.locator('.paid')).toContainText('Receipt #7');
  await expect(land).toBeEnabled();
  await submitOnline(p, land);
  // Garden 2 rebuilds the district. Wait for the new scene's first projection.
  await p.getByRole('button', { name: /^Mega Crop.*Free seed/ }).waitFor();
  expect((await disk(p)).receipts.at(-1).events[0].type).toBe('PurchasePlot');
  await expect(p.locator('.amount')).toContainText('2 plots');
  await click('Plant carrots · Free');
  await expect(button(p, 'Cancel crop')).toBeVisible();
  await p.clock.resume();
  const before = (await disk(p)).fields[0];
  const move = async () => {
    await click('Build & land');
    await click(/^Garden 1 · Field/);
    await expect(button(p, 'Pack building')).toBeDisabled();
    await click('Move building');
    await click(/^Garden \d+ · Open for building/);
  };
  await move();
  await shot(p, 'placement');
  await click('Cancel');
  expect((await disk(p)).world.maps.farm_home.placements['plot:farm_home:0:0']).toBe(before.id);
  await move();
  await click('Confirm move');
  await expect(p.getByRole('dialog')).toHaveCount(0);
  const after = await disk(p);
  expect(after.fields[0].crop.cycleId).toBe(before.crop.cycleId);
  expect(after.world.maps.farm_home.placements['plot:farm_home:0:0']).toBeUndefined();
  expect(after.wallet.coins).toBe('10');
  await click('Build & land');
  await click(/^Garden 1 · Open/);
  await click('Build orchard · Free');
  await click('Confirm build');
  await expect(p.getByRole('dialog')).toHaveCount(0);
  expect((await disk(p)).fields[1].building).toBe('orchard');
  await click('Inventory');
  await click('Store · Tier 1');
  await shot(p, 'store');
  await expect(button(p, 'Upgrade to Tier 2')).toBeDisabled();
  expect(errors).toEqual([]);
});

test('CHEST-04 · durable paid ten, Rare row ten, motion, reload, skip and reduced motion', async ({
  page: p,
}) => {
  test.setTimeout(120000);
  const errors: string[] = [];
  p.on('pageerror', (e) => errors.push(e.message));
  const click = async (name: string | RegExp) => button(p, name).click();
  await p.setViewportSize({ width: 1920, height: 1080 });
  await p.goto('./');
  const buffer = execFileSync(process.execPath, [
    '--import',
    'tsx',
    '--input-type=module',
    '-e',
    "import {fullFarm} from './tests/fixtures/p04.ts';import {exportSave} from './src/platform/saveTransfer.ts';process.stdout.write(exportSave(fullFarm(),Date.now()))",
  ]);
  await p
    .locator('input[type=file]')
    .setInputFiles({ name: 'family.json', mimeType: 'application/json', buffer });
  await click('Confirm import');
  await p.locator('canvas[data-world]').waitFor();
  await click('Watch stall');
  await shot(p, 'tier3');
  await click('Fit Map');
  await shot(p, 'overview');
  await p.setViewportSize({ width: 1366, height: 768 });
  if (process.env.FAMILY_EVIDENCE) await profileFullDistrict(p);
  await click('Build & land');
  await click(/^Garden 1 · Field/);
  await click('Move building');
  await click(/^Garden 2 · Field/);
  await expect(button(p, 'Confirm move')).toBeDisabled();
  await expect(p.getByRole('dialog')).toContainText('Already occupied');
  await shot(p, 'blocked');
  await click('Cancel');
  await click('Inventory');
  await click('Store · Tier 3');
  await shot(p, 'market');
  await expect(p.getByRole('dialog')).toContainText('Grand Opening');
  const lastPin = button(p, 'Pin Apple Juice');
  await lastPin.focus();
  await expect(lastPin).toBeInViewport();
  await shot(p, 'last-product');
  await p.keyboard.press('Escape');
  const key = async (name: string) => {
    // IndexedDB can reflect the acknowledgement before the HUD has settled the
    // command. Wait for the panel to accept keyboard input before pressing Enter.
    await expect(p.locator('.panel-body[aria-busy="true"]')).toHaveCount(0);
    const action = button(p, name);
    await expect(action).toBeEnabled();
    await action.focus();
    await expect(action).toBeFocused();
    await action.press('Enter');
  };
  const acknowledge = async (sequence: number) => {
    // Escape schedules a native close event before the acknowledgement starts.
    await p.keyboard.press('Escape');
    await expect(p.getByRole('dialog')).toHaveCount(0);
    await expect.poll(async () => (await disk(p)).family.chest.unread).toBeUndefined();
    const chest = (await disk(p)).family.chest;
    expect(chest.archive[sequence - 1].acknowledgement.events[0].type).toBe('AcknowledgeChest');
    return chest.archive;
  };
  const results = async (sequence: number) => {
    // The review dialog stays open until the order commits. Its rows are
    // created only when the next rendered frame projects that saved order.
    await p.getByRole('dialog', { name: 'Seed chest results' }).waitFor();
    await expect(p.locator('.rewards li')).toHaveCount(10);
    const saved = await disk(p);
    const chest = saved.family.chest;
    expect(chest.archive).toHaveLength(sequence);
    const order = chest.archive[sequence - 1];
    expect(order.receipt.events[0].type).toBe('OpenSeedChest');
    expect(order.receipt.commandId).toBe(chest.unread);
    expect(order.price).toBe('1080');
    expect(order.rows).toHaveLength(10);
    return saved;
  };
  const open = async (sequence: number) => {
    await key('Seed chests');
    await key('Open 10 · 1,080 coins');
    await expect(p.getByRole('dialog', { name: 'Review your order' })).toBeVisible();
    await key('Confirm 10 · 1,080 coins');
    return results(sequence);
  };
  await observeReveal(p);
  await key('Settings');
  await key('Sound · Off');
  const initial = await disk(p);
  const paid = await open(1);
  const rows = paid.family.chest.archive[0].rows;
  expect(rows[9].rarity).toBe('Rare');
  expect(paid.wallet.coins).toBe(String(BigInt(initial.wallet.coins) - 1080n));
  await expect(p.locator('.rewards li').last()).toContainText('10. Apple · Rare');
  if (process.env.FAMILY_EVIDENCE) {
    await shot(p, 'raising');
    await p.waitForFunction(
      () =>
        document.querySelector('.rewards li:nth-child(4)') &&
        Number(getComputedStyle(document.querySelector('.rewards li:nth-child(4)')!).opacity) > 0,
    );
    await shot(p, 'stagger');
  }
  await settledReveal(p, 'crest', 0.36);
  await shot(p, 'rare');
  if (process.env.FAMILY_EVIDENCE) {
    await p.setViewportSize({ width: 1024, height: 768 });
    await shot(p, 'rare-compact');
    await p.setViewportSize({ width: 1366, height: 768 });
  }
  const timing = await p.locator('body').getAttribute('data-timings');
  expect(timing).toContain('crest');
  if (process.env.FAMILY_EVIDENCE) writeFileSync(root + 'timing.json', timing!);
  await p.reload();
  await expect(button(p, 'New Farm')).toBeEnabled({ timeout: 30000 });
  await click('Continue');
  expect((await results(1)).family.chest).toEqual(paid.family.chest);
  await expect(button(p, 'Skip')).toHaveCount(0);
  expect((await acknowledge(1))[0].key).toBe(paid.family.chest.archive[0].key);
  await key('Settings');
  await key('Sound · On');
  await open(2);
  await p.keyboard.press('Escape');
  await expect(p.locator('.rewards li')).toHaveCount(10);
  await expect(button(p, 'Close')).toBeFocused();
  const skipped = await disk(p);
  const acknowledged = await acknowledge(2);
  expect(acknowledged[1].rows).toEqual(skipped.family.chest.archive[1].rows);
  expect(acknowledged[1].key).toBe(skipped.family.chest.archive[1].key);
  expect(acknowledged[1].acknowledgement).toBeTruthy();
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await open(3);
  await expect(button(p, 'Skip')).toHaveCount(0);
  expect((await disk(p)).family.chest.archive).toHaveLength(3);
  await shot(p, 'reduced');
  expect(errors).toEqual([]);
});
