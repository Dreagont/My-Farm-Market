import { test, expect } from '@playwright/test';
import { execFileSync } from 'node:child_process';
test('P16 settings preserve projection, keyboard focus and one-less purchase rejection', async ({
  page: p,
}) => {
  test.setTimeout(90000);
  const btn = (name: string) => p.getByRole('button', { name, exact: true });
  await p.goto('preview/');
  const s = execFileSync(process.execPath, ['--import', 'tsx', 'tests/fixtures/pressReplay.ts', '--starved']);
  await p.locator('input[type=file]').setInputFiles({
    name: 'starved.json',
    mimeType: 'application/json',
    buffer: s,
  });
  await btn('Confirm import').click();
  const world = p.locator('canvas[data-world]');
  await world.waitFor();
  await btn('Hide HUD').click();
  await expect(btn('Reserve 3 apples')).toBeHidden();
  await btn('Show HUD').click();
  await expect(btn('Buy plot · 150 coins')).toBeDisabled();
  await expect(btn('Reserve 3 apples')).toBeDisabled();
  for (const [from, to] of [
    ['Medium', 'High'],
    ['High', 'Ultra'],
    ['Ultra', 'Low'],
    ['Low', 'Medium'],
  ] as const) {
    await btn('Settings').click();
    await btn('Graphics · ' + from).click();
    await expect(world).toHaveAttribute('data-preset', to, { timeout: 15000 });
    await expect(p.locator('.amount')).toContainText('149 coins');
    await expect(p.locator('.farm-panel')).toContainText('starved');
  }
  await btn('Settings').click();
  await btn('Sound · Off').click();
  await btn('Settings').click();
  await expect(btn('Sound · On')).toBeVisible();
  await p.keyboard.press('Escape');
  await expect(btn('Settings')).toBeFocused();
  await p.reload();
  await btn('Continue').click();
  await world.waitFor();
  await btn('Settings').click();
  await expect(btn('Sound · On')).toBeVisible();
});
