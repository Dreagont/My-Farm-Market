import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

/** Called only after CI acceptance. Existing tags are immutable. */
export function tagCompletedPhases({ cwd = process.cwd(), sha = process.env.GITHUB_SHA, ref = process.env.GITHUB_REF } = {}) {
  if (ref !== 'refs/heads/main' || !/^[a-f0-9]{40}$/.test(sha ?? '')) throw new Error('Phase tags require an exact main commit.');
  const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  if (git('rev-parse', 'HEAD') !== sha) throw new Error('Checkout does not match the accepted commit.');
  const remoteHead = git('ls-remote', 'origin', 'refs/heads/main').split(/\s/)[0];
  if (remoteHead !== sha) throw new Error('Main moved before phase tagging; inspect the newer commit.');
  const progress = JSON.parse(readFileSync(resolve(cwd, 'docs/progress.json'), 'utf8'));
  const approved = status => ['VERIFIED', 'DEPLOYED'].includes(status);
  const created = [];
  for (const [id, phase] of Object.entries(progress.phases)) {
    if (!approved(phase.status)) continue;
    if (!/^P\d{2}$/.test(id) || phase.evidence?.verdict !== 'PASS' || !phase.evidence.build) throw new Error(`Missing phase proof: ${id}`);
    const tasks = Object.entries(progress.tasks).filter(([task]) => task.startsWith(`${id}.`));
    if (!tasks.length || tasks.some(([, task]) => !approved(task.status))) throw new Error(`Incomplete phase: ${id}`);
    const tag = `v3-${id.toLowerCase()}`;
    const present = spawnSync('git', ['show-ref', '--verify', '--quiet', `refs/tags/${tag}`], { cwd });
    if (present.status === 0) {
      git('merge-base', '--is-ancestor', `${tag}^{commit}`, sha);
      continue;
    }
    if (present.status !== 1) throw new Error(`Cannot inspect tag ${tag}.`);
    git('-c', 'user.name=My Farm Market CI', '-c', 'user.email=41898282+github-actions[bot]@users.noreply.github.com', 'tag', '-a', tag, sha, '-m', `${id} acceptance complete\nBuild: ${phase.evidence.build}`);
    git('push', 'origin', `refs/tags/${tag}`);
    created.push(tag);
  }
  return created;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  console.log(JSON.stringify({ created: tagCompletedPhases() }));
}
