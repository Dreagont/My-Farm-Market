import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Main runs this helper: Git writes are confined to a newly created fixture repo.
// It never checks out, commits, or mutates files in the real project repository.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const baseline = '38de079c239d77ca6a99d6cd7b1501335bbf201a';
const files = ['index.html', 'MY_FARM_MARKET_GDD.md', 'MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md'];
const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
const temp = await mkdtemp(path.join(tmpdir(), 'mfm-baseline-counterfactual-'));
const source = {};
try {
  for (const file of files) {
    const original = execFileSync('git', ['show', `${baseline}:${file}`], { cwd: root });
    const current = await readFile(path.join(root, file));
    assert.deepEqual(current, original, `CF-P00.02: ${file} differs from the preserved baseline.`);
    await writeFile(path.join(temp, file), original);
    source[file] = { bytes: current.byteLength, sha256: createHash('sha256').update(current).digest('hex') };
  }

  git(temp, 'init', '--initial-branch=main');
  git(temp, 'remote', 'add', 'origin', 'https://github.com/Dreagont/My-Farm-Market.git');
  git(temp, 'add', ...files);
  const commit = (message) => git(temp, '-c', 'user.name=My Farm Market QA Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '--no-gpg-sign', '-m', message);
  commit('fixture: preserved baseline');
  const record = () => JSON.parse(execFileSync(process.execPath, [path.join(root, 'tools/record-baseline.mjs')], { cwd: temp, encoding: 'utf8' }));
  const before = record();
  assert.equal(before.status, '');

  await writeFile(path.join(temp, 'fixture-change.txt'), 'A second synthetic commit.\n');
  git(temp, 'add', 'fixture-change.txt');
  commit('fixture: advance HEAD');
  await writeFile(path.join(temp, 'index.html'), `${await readFile(path.join(temp, 'index.html'), 'utf8')}\n<!-- Fixture-only dirty change. -->\n`);
  await writeFile(path.join(temp, 'qa-untracked.txt'), 'Fixture-only untracked content.\n');
  const after = record();
  assert.notEqual(before.head, after.head);
  assert.match(after.status, /M index\.html/);
  assert.match(after.status, /\?\? qa-untracked\.txt/);
  assert.match(after.unstaged, /index\.html/);
  assert.notEqual(before.source['index.html'], after.source['index.html']);
  for (const file of files.slice(1)) assert.equal(before.source[file], after.source[file]);
  process.stdout.write(`${JSON.stringify({
    utc: new Date().toISOString(),
    verdict: 'PASS',
    cases: ['CF-P00.01', 'CF-P00.02'],
    sourceBaseline: baseline,
    preservedSource: source,
    fixture: { beforeHead: before.head, afterHead: after.head, statusDetected: after.status },
    scope: 'Synthetic temporary Git repository only; original project source bytes remained unchanged.',
  }, null, 2)}\n`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
