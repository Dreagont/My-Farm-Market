import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const root = git('rev-parse', '--show-toplevel');
const trackedFiles = git('ls-files').split('\n');
const sourceFiles = ['index.html', 'MY_FARM_MARKET_GDD.md', 'MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md'];
const record = {
  utc: new Date().toISOString(),
  branch: git('branch', '--show-current'),
  head: git('rev-parse', 'HEAD'),
  status: git('status', '--porcelain=v1'),
  staged: git('diff', '--cached', '--stat'),
  unstaged: git('diff', '--stat'),
  originFetch: git('remote', 'get-url', 'origin'),
  originPush: git('remote', 'get-url', '--push', 'origin'),
  node: process.version,
  source: Object.fromEntries(sourceFiles.map(file => [file, createHash('sha256').update(readFileSync(`${root}/${file}`)).digest('hex')])),
  trackedFiles,
};
console.log(JSON.stringify(record, null, 2));
