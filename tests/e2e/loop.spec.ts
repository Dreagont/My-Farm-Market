import { test, expect } from '@playwright/test';
test('P03.12 CHEST-01, WEB-02 and SHOP-02 reload around each durable transition and skip all effects', async ({
  page: p,
}) => {
  test.setTimeout(180000);
  await p.setViewportSize({ width: 1024, height: 768 });
  await p.emulateMedia({ reducedMotion: 'reduce' });
  const button = (name: string) => p.getByRole('button', { name, exact: true });
  const save = () =>
    p.evaluate(async () => {
      const db = await new Promise<IDBDatabase>((resolve) => {
        const r = indexedDB.open('my-farm-market-preview');
        r.onsuccess = () => resolve(r.result);
      });
      const r = db.transaction('profiles').objectStore('profiles').get('main');
      const raw = await new Promise<string>((resolve) => {
        r.onsuccess = () => resolve(r.result);
      });
      db.close();
      return JSON.parse(raw).save;
    });
  const resume = async () => {
    await p.reload();
    await expect(button('New Farm')).toBeEnabled({ timeout: 24000 });
    await button('Continue').click();
    await expect(p.locator('canvas[data-world]')).toBeVisible({ timeout: 24000 });
    return save();
  };
  await p.goto('preview/');
  await button('New Farm').click();
  await button('Confirm').click();
  await button('Settings').click();
  await button('Skip tutorial').click();
  const initial = await resume();
  expect(initial.seedBook.starter).toBe('carrot');
  await button('Plant carrots · Free').click();
  await button('Cancel crop').click();
  await button('Discard crop').click();
  await button('Plant carrots · Free').click();
  await button('Cancel crop').waitFor();
  const planted = await resume();
  expect(planted.fields[0].crop.cycleId).toBe('cycle:2');
  expect(planted.wallet.coins).toBe('0');
  await button('Harvest').click({ timeout: 30000 });
  await p.locator('[data-action=stock]').waitFor();
  const picked = await resume();
  expect(picked.wallet.coins).toBe('0');
  expect(picked.stats.masteryXp).toBe('12');
  await button('Plant carrots · Free').click();
  await button('Cancel crop').waitFor();
  await button('Settings').click();
  await button('Effects · On').click();
  await button('Settings').click();
  await button('Customers · 16').click();
  await button('Settings').click();
  await button('Customers · 8').click();
  await button('Inventory').click();
  await p.getByRole('spinbutton').fill('3');
  // Leave time for the pre-payment reload. Wait in real time for the next service window.
  const active = await save();
  const elapsed = (await p.evaluate(() => Date.now())) - active.header.simulatedThroughUtc;
  const fraction = (Number(active.store.serviceQ) / 10000 + elapsed) % 5000;
  if (fraction > 2000) await p.waitForTimeout(5100 - fraction);
  await p.keyboard.press('Enter');
  await expect(p.getByRole('dialog')).toHaveCount(0);
  await expect(p.locator('.farm-panel')).toContainText(/On shelf: 3/);
  const stocked = await save();
  expect(stocked.receipts.at(-1).events[0].qty).toBe('3');
  expect(stocked.wallet.coins).toBe('0');
  expect(stocked.fields[0].crop.cycleId).toBe('cycle:3');
  await p.reload();
  // Inspect the pre-catch-up snapshot even if the writer lease takes 15 s to expire.
  await expect(button('New Farm')).toBeEnabled({ timeout: 24000 });
  const restored = await save();
  expect(restored.inventory).toEqual(stocked.inventory);
  expect(restored.wallet).toEqual(stocked.wallet);
  expect(restored.seedBook).toEqual(picked.seedBook);
  await button('Continue').click();
  await expect(p.locator('.paid')).toContainText('Receipt #', { timeout: 12000 });
  const paid = await save();
  const reconcile = (snapshot: typeof paid) => {
    const work =
      BigInt(snapshot.header.workQ) - BigInt(stocked.header.workQ) + BigInt(stocked.store.serviceQ);
    const units = Math.min(3, Number(work / 50000000n));
    expect(units).toBeGreaterThanOrEqual(1);
    expect(snapshot.stats.sold).toBe(String(units));
    expect(snapshot.store.serviceQ).toBe(String(work % 50000000n));
    expect(snapshot.store.sales.map((r: { eventId: string }) => r.eventId)).toEqual(
      ['retail:1', 'retail:2', 'retail:3'].slice(0, units),
    );
    expect(snapshot.store.sales.reduce((n: bigint, r: { total: string }) => n + BigInt(r.total), 0n)).toBe(
      BigInt(snapshot.wallet.coins),
    );
    expect(
      snapshot.inventory.stacks
        .filter((x: { place: string }) => x.place === 'store.shelf')
        .reduce((n: number, x: { qty: string }) => n + Number(x.qty), 0),
    ).toBe(3 - units);
  };
  reconcile(paid);
  const after = await resume();
  reconcile(after);
  expect(after.store.sales[0]).toEqual(paid.store.sales[0]);
  expect(after.seedBook).toEqual(paid.seedBook);
  expect(after.stats.harvested).toBe(picked.stats.harvested);
  expect(after.header.saveId).toBe(initial.header.saveId);
  expect(after.receipts).toEqual(paid.receipts);
  await button('Settings').click();
  await button('Show tutorial').click();
  await expect(p.locator('.farm-header')).toContainText('Plot 2');
});
