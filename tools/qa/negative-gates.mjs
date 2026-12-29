import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// Fault injection runs only in a disposable copy. The user's checkout is read-only.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const temporary = await mkdtemp(path.join(tmpdir(), 'my-farm-market-negative-gates-'));
const excluded = new Set(['.git', 'node_modules', 'dist', 'test-results', 'playwright-report']);
const records = [];

function run(script, expectedSuccess) {
  // Reuse the invoking npm CLI directly, including Windows where npm.cmd is a shell shim.
  const npm = process.env.npm_execpath;
  const result = spawnSync(npm ? process.execPath : 'npm', [...(npm ? [npm] : []), 'run', script], {
    cwd: temporary,
    encoding: 'utf8',
    timeout: 120_000,
    env: { ...process.env, NO_COLOR: '1' },
  });
  const output = `${result.stdout ?? ''}${result.stderr ?? ''}`;
  if (result.error) throw result.error;
  assert.equal(result.signal, null, `${script} terminated instead of finishing`);
  assert.equal(result.status === 0, expectedSuccess, output);
  records.push({ script, expected: expectedSuccess ? 'PASS' : 'REJECT', exitCode: result.status, output: output.trim() });
  return output;
}

try {
  await cp(root, temporary, {
    recursive: true,
    filter: (source) => !path.relative(root, source).split(path.sep).some((name) => excluded.has(name)),
  });
  await symlink(path.join(root, 'node_modules'), path.join(temporary, 'node_modules'), process.platform === 'win32' ? 'junction' : 'dir');

  run('typecheck', true);
  run('build', true);

  const typeFailurePath = path.join(temporary, 'src', 'qa-type-failure.ts');
  await writeFile(typeFailurePath, 'export const invalid: string = 123;\n');
  assert.match(run('typecheck', false), /qa-type-failure\.ts/);
  await rm(typeFailurePath);
  run('typecheck', true);

  const bootstrapPath = path.join(temporary, 'src', 'app', 'bootstrap.ts');
  const originalBootstrap = await readFile(bootstrapPath, 'utf8');
  await writeFile(bootstrapPath, `import './qa-deliberately-missing-module';\n${originalBootstrap}`);
  assert.match(run('build', false), /qa-deliberately-missing-module/);
  await writeFile(bootstrapPath, originalBootstrap);
  run('build', true);

  run('lint', true);
  const platformFixture = path.join(temporary, 'src', 'platform', 'qa-platform.ts');
  const simFixture = path.join(temporary, 'src', 'sim', 'qa-invalid-boundary.ts');
  const contentFixture = path.join(temporary, 'src', 'content', 'qa-invalid-boundary.ts');
  await mkdir(path.dirname(platformFixture), { recursive: true });
  await writeFile(platformFixture, 'export const storageFixture = 1;\n');
  await writeFile(simFixture, "import { storageFixture } from '../platform/qa-platform';\nexport const forbidden = storageFixture;\n");
  assert.match(run('lint', false), /sim cannot import.*platform/);
  await rm(simFixture);
  await writeFile(contentFixture, "import { getSimulationContentIdentity } from '../sim/index';\nexport const forbidden = getSimulationContentIdentity;\n");
  assert.match(run('lint', false), /content cannot import.*sim/);
  await rm(contentFixture);
  await rm(platformFixture);
  run('lint', true);

  run('test:content', true);
  const balancePath = path.join(temporary, 'docs', 'economy', 'web-balance-v3.json');
  const originalBalance = await readFile(balancePath, 'utf8');
  const badBalance = JSON.parse(originalBalance);
  badBalance.crops[0].baseYield = -1;
  await writeFile(balancePath, JSON.stringify(badBalance));
  assert.match(run('test:content', false), /carrot.*baseYield/);
  await writeFile(balancePath, originalBalance);

  const catalogPath = path.join(temporary, 'src', 'content', 'catalog.ts');
  const originalCatalog = await readFile(catalogPath, 'utf8');
  const badCatalog = originalCatalog.replace('`crop.${crop.id}.growth`', '`crop.${crop.id}.missing`');
  assert.notEqual(badCatalog, originalCatalog, 'The asset fault injection must alter the real catalog.');
  await writeFile(catalogPath, badCatalog);
  assert.match(run('test:content', false), /catalog\.ts\/carrot\/assets\.growth.*unknown asset key/);
  await writeFile(catalogPath, originalCatalog);
  run('test:content', true);

  process.stdout.write(`${JSON.stringify({
    scope: 'Local disposable-copy checks only; does not certify GitHub Actions or a live deployment.',
    utc: new Date().toISOString(),
    node: process.version,
    cases: ['CF-P00.04-boundaries', 'CF-P00.05', 'CF-P00.08', 'CF-P00.09-local'],
    verdict: 'PASS',
    records,
  }, null, 2)}\n`);
} finally {
  await rm(temporary, { recursive: true, force: true });
}
