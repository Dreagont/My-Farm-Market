// Generate in an isolated, ignored directory. No edits to dist or Pages.
import { cp, readFile, writeFile, mkdir, mkdtemp } from 'node:fs/promises';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

export async function stage() {
  await mkdir('.vite', { recursive: true });
  const directory = await mkdtemp(resolve('.vite/promotion-'));
  const target = directory + '/My-Farm-Market';
  await cp('dist', target, { recursive: true });
  const demo = await readFile('dist/index.html', 'utf8');
  const preview = await readFile('dist/preview/index.html', 'utf8');
  assert.match(demo, /id="game"/);
  assert.match(preview, /<html lang="en">/);
  await writeFile(target + '/demo.html', demo);
  await writeFile(
    target + '/index.html',
    preview
      .replace('<html lang="en">', '<html lang="en" data-profile="release">')
      .replace('Preview V3', 'V3')
      .replace('development preview', 'release candidate'),
  );
  return directory;
}
import { pathToFileURL } from 'node:url';
if (import.meta.url === pathToFileURL(process.argv[1]).href) console.log(await stage());
