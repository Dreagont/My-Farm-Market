import { expect, test } from '@playwright/test';
import { disk as releaseSave, pauseOnline, submitOnline } from './online';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

test('P04 root · depot, orchard, T2–3 retail, supply watermark, warehouse and durable policy', async ({
  page: p,
}) => {
  test.setTimeout(150000);
  const errors: string[] = [];
  p.on('pageerror', (e) => errors.push(e.message));
  const b = (name: string | RegExp) => p.getByRole('button', { name, exact: typeof name === 'string' });
  const click = (name: string | RegExp) => b(name).click();
  const disk = () => releaseSave(p);
  const dialog = p.getByRole('dialog');
  const world = p.locator('canvas[data-world]');
  const captures: unknown[] = [];
  const root = 'docs/evidence/p04/' + (process.env.FAMILY_EVIDENCE || 'review') + '/';
  async function shot(name: string) {
    if (!process.env.FAMILY_EVIDENCE) return;
    const s = await disk(),
      w = JSON.parse((await world.getAttribute('data-world'))!);
    captures.push({
      name,
      build: await p.getByTestId('build-id').textContent(),
      size: p.viewportSize(),
      dpr: await p.evaluate(() => devicePixelRatio),
      map: w.id,
      preset: await world.getAttribute('data-preset'),
      camera: [w.x, w.y, w.z],
      tier: s.store.tier,
      utc: s.header.simulatedThroughUtc,
      coins: s.wallet.coins,
      revision: s.header.revision,
      placements: s.world.maps.farm_home.placements,
      action: s.receipts.at(-1)?.events[0].type,
    });
    await p.screenshot({ path: root + name + '.png' });
  }
  const now = 1800000000000;
  await p.clock.install({ time: new Date(now) });
  await p.setViewportSize({ width: 1024, height: 768 });
  await p.goto('./');
  const buffer = execFileSync(process.execPath, [
    '--import',
    'tsx',
    '--input-type=module',
    '-e',
    "import {earlyStore} from './tests/fixtures/p04.ts';import {exportSave} from './src/platform/saveTransfer.ts';process.stdout.write(exportSave(earlyStore(1800000000000),1800000000000))",
  ]);
  await p
    .locator('input[type=file]')
    .setInputFiles({ name: 'early.json', mimeType: 'application/json', buffer });
  await click('Confirm import');
  await world.waitFor();
  await pauseOnline(p);
  await click('Inventory');
  await click('Manage warehouse');
  await expect(dialog).toContainText('400 / 400');
  await shot('full-storage');
  await submitOnline(p, b('Upgrade warehouse'));
  await expect(dialog).toContainText('400 / 800');
  await click('Close');
  await submitOnline(p, b('Buy plot · 150 coins'));
  // Garden 2 rebuilds the district. Wait for the new scene's first projection.
  await p.getByRole('button', { name: /^Mega Crop.*Free seed/ }).waitFor();
  expect((await disk()).receipts.at(-1).events[0].type).toBe('PurchasePlot');
  await expect(p.locator('.amount')).toContainText('2 plots');
  const land = () => b('Build & land').press('Enter');
  await land();
  await click(/^Garden 1 · Field/);
  await submitOnline(p, b('Pack building'));
  await expect(dialog).toHaveCount(0);
  await expect.poll(async () => Object.keys((await disk()).world.maps.farm_home.placements)).toHaveLength(0);
  await land();
  await click(/^Garden 1 · Open/);
  await click(/^Place stored Field/);
  await submitOnline(p, b('Confirm place stored'));
  await expect(dialog).toHaveCount(0);
  expect((await disk()).world.maps.farm_home.placements).toEqual({ 'plot:farm_home:0:0': 'entity:1' });
  await land();
  await click(/Open for building/);
  await click('Build orchard · Free');
  await shot('orchard-preview');
  await submitOnline(p, b('Confirm build'));
  await expect(dialog).toHaveCount(0);
  const store = async (tier: number) => {
    await b('Inventory').press('Enter');
    await b('Store · Tier ' + tier).press('Enter');
  };
  const upgrade = async (tier: 2 | 3, name: string) => {
    await b('Upgrade to Tier ' + tier).press('Enter');
    await submitOnline(p, b('Confirm upgrade'));
    // The tier changes the district footprint. Observe the new projection
    // before checking its committed upgrade, as for the second plot above.
    const shelf = p.locator('.shelf');
    await shelf.filter({ hasText: name }).waitFor();
    const saved = await disk();
    expect(saved.store.tier).toBe(tier);
    expect(saved.receipts.at(-1).events[0].type).toBe('UpgradeStore');
    await expect(shelf).toContainText(name);
  };
  await store(1);
  await upgrade(2, 'Wooden Market Stall');
  await click('Watch stall');
  await expect(p.locator('.shelf')).toContainText('Wooden Market Stall');
  await shot('tier-two');
  await click('Seed chests');
  await submitOnline(p, b('Claim Apple pack · Free'));
  await expect(dialog).toContainText('3 apples reserved');
  await click('Continue');
  await expect(dialog).toContainText('Apple pack claimed');
  await click('Release reservation');
  await submitOnline(p, b('Release 3 apples'));
  await expect(dialog).toContainText('Grow more apples');
  expect((await disk()).receipts.at(-1).events[0].type).toBe('ReleaseApples');
  await click('Close');
  await land();
  await click(/Orchard · Level 1 · Empty/);
  await submitOnline(p, b(/^Plant Apple/));
  await expect(dialog).toHaveCount(0);
  await p.setViewportSize({ width: 1366, height: 768 });
  await store(2);
  await submitOnline(p, b('Pin Apple'));
  await expect(b('Pin Apple')).toHaveAttribute('aria-pressed', 'true');
  await click('Supply shop');
  const offer = b(/^Buy 1 /).first();
  await submitOnline(p, offer);
  await expect(offer).toBeDisabled();
  await shot('supply');
  await click('Back to store');
  await upgrade(3, 'Small Grocery Store');
  await click('Inventory');
  await p.getByLabel('Product', { exact: true }).selectOption('apple');
  await p.setViewportSize({ width: 1024, height: 768 });
  await p.getByRole('spinbutton', { name: 'Quantity to display' }).fill('3');
  await shot('restock');
  await submitOnline(p, b('Move to shelf'));
  await expect(dialog).toHaveCount(0);
  await expect.poll(async () => (await disk()).inventory.stacks.some((item: { place: string }) => item.place === 'store.shelf')).toBeTruthy();
  await shot('stocked');
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.clock.fastForward(4000);
  await p.clock.resume();
  await expect(p.locator('.paid')).toContainText('Apple');
  await store(3);
  await expect(dialog).toContainText('Last sale · Apple');
  await shot('apple-sale');
  const saved = await disk();
  expect(saved.fields[1].crop.cropId).toBe('apple');
  expect(saved.family.sold.apple).toBeDefined();
  expect(saved.family.policy).toBe('pinned');
  await p.reload();
  await click('Continue');
  await world.waitFor();
  const resumed = await disk();
  expect(resumed.store.tier).toBe(3);
  expect(resumed.family.purchased).toEqual(saved.family.purchased);
  expect(resumed.family.supplies).toEqual(saved.family.supplies);
  expect(resumed.fields[1].crop.cycleId).toBe(saved.fields[1].crop.cycleId);
  expect(resumed.inventory.capacity).toBe('800');
  expect(errors).toEqual([]);
  if (process.env.FAMILY_EVIDENCE)
    writeFileSync(root + 'commerce.json', JSON.stringify(captures, null, 2) + '\n');
});
