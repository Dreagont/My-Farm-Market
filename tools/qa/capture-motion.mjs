import { chromium } from '@playwright/test';
import { PNG } from 'pngjs';
import fs from 'node:fs';

const b = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
});
const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
try {
  await p.goto('http://127.0.0.1:4173/My-Farm-Market/preview/');
  await p.waitForSelector('canvas');
  const report = { build: await p.getByTestId('build-id').textContent(), browser: b.version() };
  await p.locator('[data-action=new]').focus();
  report.colors = await p.evaluate(() => {
    const props = ['.farm-panel p', '.farm-panel button:not(.primary)', '.farm-panel .primary'];
    function lum(css) {
      return css
        .match(/[\d.]+/g)
        .slice(0, 3)
        .map((k) => k / 255)
        .map((k) => (k <= 0.04045 ? k / 12.92 : ((k + 0.055) / 1.055) ** 2.4))
        .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
    }
    function contrast(x, y) {
      const a = lum(x) + 0.05,
        b = lum(y) + 0.05;
      return Math.round(Math.max(a / b, b / a) * 100) / 100;
    }
    return props.map((selector) => {
      const style = getComputedStyle(document.querySelector(selector));
      const bg =
        selector === '.farm-panel p'
          ? getComputedStyle(document.querySelector('.boot-card')).backgroundColor
          : style.backgroundColor;
      const ink = style.color;
      return {
        selector,
        bg,
        ink,
        text: contrast(ink, bg),
        controlAgainstPanel: contrast(style.borderColor, 'rgb(26,37,53)'),
        focus: document.activeElement.matches(selector) ? contrast(style.outlineColor, 'rgb(26,37,53)') : null,
      };
    });
  });
  await p.locator('summary').click();
  await p.selectOption('#pose', 'Walk');
  await p.waitForFunction(() => document.querySelector('.scene-note').textContent === '');
  const fixtureSize = await p.addStyleTag({
    content: '.boot-canvas-host{width:640px!important;height:384px!important}',
  });
  report.frames = [];
  const sheet = new PNG({ width: 1280, height: 1152 });
  for (let j = 0; j < 6; j++) {
    const start = await p.evaluate(() => performance.now());
    const img = PNG.sync.read(await p.locator('canvas').screenshot());
    const end = await p.evaluate(() => performance.now());
    report.frames.push([Math.round(start), Math.round(end)]);
    PNG.bitblt(img, sheet, 0, 0, 640, 384, (j % 2) * 640, Math.floor(j / 2) * 384);
    await p.waitForTimeout(126);
  }
  const dir = 'docs/evidence/p15/';
  fs.writeFileSync(dir + 'walk.png', PNG.sync.write(sheet));
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.selectOption('#pose', 'Idle');
  for (const light of ['Day', 'Dusk']) {
    await p.selectOption('#sky', light);
    await p.waitForFunction(() => document.querySelector('.scene-note').textContent === '');
    await p.locator('canvas').screenshot({ path: dir + 'sun-' + light + '.png' });
  }
  await fixtureSize.evaluate((style) => style.remove());
  await p.getByRole('button', { name: 'New Farm' }).click();
  const field = p.getByLabel('Farm name');
  await field.fill('');
  for (const key of ['w', 'e', 'Space']) {
    await p.keyboard.down(key);
    await p.keyboard.down(key);
    await p.keyboard.up(key);
  }
  report.repeat = await field.inputValue();
  await field.fill('Spring Garden '.repeat(4));
  for (const width of [1024, 1366, 1920]) {
    await p.setViewportSize({ width, height: width === 1920 ? 1080 : 768 });
    if (
      !(await field.evaluate(
        (el) => el === document.activeElement && document.documentElement.scrollWidth <= innerWidth,
      ))
    )
      throw Error('Lost dialog layout');
  }
  await p.keyboard.press('Escape');
  fs.writeFileSync(dir + 'sampling.json', JSON.stringify(report, null, 2) + '\n');
  console.log(report);
} finally {
  await b.close();
}
