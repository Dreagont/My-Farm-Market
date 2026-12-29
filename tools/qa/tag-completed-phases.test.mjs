import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { tagCompletedPhases } from '../tag-completed-phases.mjs';

test('phase tags publish once, keep old history and reject incomplete or stale input', () => {
  const root = mkdtempSync(join(tmpdir(), 'mfm-tag-gate-'));
  const cwd = join(root, 'checkout');
  const remote = join(root, 'remote.git');
  const run = (dir, ...args) => execFileSync('git', args, { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  try {
    mkdirSync(cwd);
    run(root, 'init', '--bare', remote);
    run(cwd, 'init', '--initial-branch=main');
    run(cwd, 'config', 'user.name', 'Tag Acceptance Fixture');
    run(cwd, 'config', 'user.email', 'fixture@example.invalid');
    run(cwd, 'remote', 'add', 'origin', remote);
    mkdirSync(join(cwd, 'docs'));
    const data = { phases: { P00: { status: 'VERIFIED', evidence: { verdict: 'PASS', build: 'synthetic-tag-fixture' } }, P01: { status: 'PLANNED' } }, tasks: { 'P00.01': { status: 'VERIFIED' } } };
    const save = () => writeFileSync(join(cwd, 'docs/progress.json'), JSON.stringify(data));
    save();
    run(cwd, 'add', 'docs/progress.json');
    run(cwd, 'commit', '-m', 'synthetic accepted phase');
    run(cwd, 'push', 'origin', 'main');
    let sha = run(cwd, 'rev-parse', 'HEAD');
    assert.throws(() => tagCompletedPhases({ cwd, sha, ref: 'refs/heads/other' }), /main commit/);
    assert.deepEqual(tagCompletedPhases({ cwd, sha, ref: 'refs/heads/main' }), ['v3-p00']);
    const tag = run(cwd, 'rev-parse', 'refs/tags/v3-p00');
    assert.equal(run(root, '--git-dir', remote, 'rev-parse', 'refs/tags/v3-p00'), tag);
    assert.deepEqual(tagCompletedPhases({ cwd, sha, ref: 'refs/heads/main' }), []);
    data.tasks['P00.01'].status = 'IN_REVIEW';
    save();
    assert.throws(() => tagCompletedPhases({ cwd, sha, ref: 'refs/heads/main' }), /Incomplete phase/);
    data.tasks['P00.01'].status = 'VERIFIED';
    save();
    writeFileSync(join(cwd, 'next.txt'), 'A normal descendant commit.');
    run(cwd, 'add', 'next.txt');
    run(cwd, 'commit', '-m', 'synthetic next phase');
    sha = run(cwd, 'rev-parse', 'HEAD');
    assert.throws(() => tagCompletedPhases({ cwd, sha, ref: 'refs/heads/main' }), /Main moved/);
    run(cwd, 'push', 'origin', 'main');
    assert.deepEqual(tagCompletedPhases({ cwd, sha, ref: 'refs/heads/main' }), []);
    assert.equal(run(cwd, 'rev-parse', 'refs/tags/v3-p00'), tag);
    assert.equal(run(root, '--git-dir', remote, 'rev-parse', 'refs/tags/v3-p00'), tag);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
