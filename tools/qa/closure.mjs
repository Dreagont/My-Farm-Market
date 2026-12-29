import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const repo = 'Dreagont/My-Farm-Market';
const site = 'https://dreagont.github.io/My-Farm-Market/';
const ledger = 'docs/progress.json';
const outputs = [ledger, 'docs/progress.md', 'docs/PHASE_STATUS.md', 'docs/REQUIREMENTS_TRACEABILITY.md'];
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 16 << 20 }).trimEnd();
const db = rev => JSON.parse(git('show', rev + ':' + ledger));
const canonical = data => JSON.stringify(data, null, 2) + '\n';
const approved = entry => ['VERIFIED', 'DEPLOYED'].includes(entry.status);

// No branch guesses or abbreviated diffs. A single-parent, single-commit push
// bounds both the complete history and the tree comparison, including reverts.
export function classify(event, head, run = git) {
  const base = event.before;
  if (event.ref !== 'refs/heads/main' || event.forced !== false || event.created !== false ||
      !/^[0-9a-f]{40}$/.test(base) || event.after !== head || !/^[0-9a-f]{40}$/.test(head) ||
      run('rev-parse', 'HEAD') !== head || run('show', '-s', '--format=%P', head) !== base) return false;
  const tree = rev => {
    const rows = run('ls-tree', '-rz', '--full-tree', rev).split('\0');
    assert.equal(rows.pop(), '');
    const fixed = [], editable = new Map();
    for (const row of rows) {
      const path = row.slice(row.indexOf('\t') + 1);
      if (!outputs.includes(path)) fixed.push(row);
      else if (!/^100644 blob [a-f0-9]{40}\t/.test(row)) return null;
      else editable.set(path, row);
    }
    return editable.size === outputs.length ? { hash: digest(JSON.stringify(fixed)), editable } : null;
  };
  const from = tree(base), to = tree(head);
  if (!from || !to || from.hash !== to.hash || from.editable.get(ledger) === to.editable.get(ledger)) return false;
  // Independently check raw path bytes, with no rename, textconv or external diff.
  const paths = run('diff-tree', '--no-commit-id', '--no-renames', '-r', '-z', '--name-only', base, head).split('\0');
  assert.equal(paths.pop(), '');
  return paths.includes(ledger) && paths.every(path => outputs.includes(path)) && to.hash;
}

export function publicationLine({ source, ci, pages, artifact, build }) {
  return `Published ${source} via CI ${ci}, web artifact ${artifact}, Pages ${pages}. Profile, world, checkout and reload passed on ${build}.`;
}

// Only a new receipt and optional publication of the already reviewed
// checkpoint are permitted. Prior task results and other phases stay frozen.
export function verifyLedger(before, after, proof, completedAt) {
  const expected = structuredClone(before);
  const c = expected.checkpoint;
  assert.equal(c.build, proof.build);
  c.results.push(publicationLine(proof));
  const phase = c.phase;
  for (const [kind, id] of [['phases', phase], ['tasks', c.task]]) {
    const from = before[kind][id], to = after[kind][id];
    if (JSON.stringify(from) === JSON.stringify(to)) continue;
    assert(['VERIFIED', 'IN_REVIEW'].includes(from.status));
    assert.equal(to.status, 'DEPLOYED');
    const e = to.evidence;
    assert.equal(e.build, proof.build);
    assert.equal(e.liveBuild, proof.build);
    assert.equal(e.workflow, `https://github.com/${repo}/actions/runs/${proof.pages}`);
    assert.equal(e.url, site + 'preview/');
    assert.equal(e.publicationScope, 'preview');
    assert.equal(e.verdict, 'PASS');
    assert(Date.parse(e.utc) >= Date.parse(completedAt) && Date.parse(e.utc) <= Date.now());
    assert(e.files.every(f => /^docs\/evidence\/[a-zA-Z0-9_./-]+$/.test(f) && !f.includes('..')));
    if (from.status === 'VERIFIED') {
      const { utc, url, workflow, liveBuild, publicationScope } = e;
      assert.deepEqual(e, { ...from.evidence, utc, url, workflow, liveBuild, publicationScope });
    }
    expected[kind][id] = to;
  }
  assert.equal(after.phases[phase].status, 'DEPLOYED');
  assert.deepEqual(after, expected);
}

// Phase tag objects (including annotation) and peeled targets are bound into
// the publisher's receipt. A moved, missing or extra tag breaks that binding.
function tags() {
  return git('ls-remote', 'origin', 'refs/tags/v3-p*').split('\n').sort();
}
export function verifyTags(progress, source, refs, run = git) {
  const expected = [];
  for (const [id, phase] of Object.entries(progress.phases)) {
    if (!approved(phase)) continue;
    const ref = 'refs/tags/v3-' + id.toLowerCase();
    const tag = run('rev-parse', ref);
    const target = run('rev-parse', ref + '^{commit}');
    run('merge-base', '--is-ancestor', target, source);
    assert.equal(run('cat-file', '-t', ref), 'tag');
    const original = JSON.parse(run('show', target + ':' + ledger)).phases[id];
    assert(approved(original) && original.evidence.build === phase.evidence.build);
    expected.push(tag + '\t' + ref, target + '\t' + ref + '^{}');
  }
  assert.deepEqual(refs, expected.sort());
}

export function manifest() {
  const files = {};
  for (const path of readdirSync('dist', { recursive: true, withFileTypes: true })) {
    if (path.isDirectory()) continue;
    assert(path.isFile());
    const name = path.parentPath.slice(4).replace(/^\//, '') + (path.parentPath === 'dist' ? '' : '/') + path.name;
    assert(/^[a-zA-Z0-9_.\/-]+$/.test(name));
    files[name] = digest(readFileSync('dist/' + name));
  }
  for (const file of ['index.html', 'preview/index.html', 'build-meta.json', '.nojekyll']) assert(files[file]);
  return Object.entries(files).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
}
const buildId = () => JSON.parse(readFileSync('dist/build-meta.json')).buildId;
export function seal(proof, files, refs) {
  return 'live-' + digest(JSON.stringify([proof, files, refs]));
}
async function get(url) {
  const res = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(15000), cache: 'no-store' });
  assert.equal(res.status, 200, `HTTP ${res.status} for ${url}`);
  return res;
}
export async function verifyLive(files, read = get) {
  const paths = files.filter(([path]) => path !== '.nojekyll');
  for (let i = 0; i < paths.length; i += 5) {
    await Promise.all(paths.slice(i, i + 5).map(async ([path, hash]) => {
      const response = await read(site + path.replace(/(^|\/)index\.html$/, '$1') + '?verify=' + Date.now());
      assert.equal(digest(Buffer.from(await response.arrayBuffer())), hash, 'Live mismatch ' + path);
    }));
  }
  console.log('Live files verified:', paths.length);
}

function one(list, test) {
  const matches = list.filter(test);
  assert.equal(matches.length, 1, 'Expected exactly one matching record');
  return matches[0];
}
function artifact(list, name, source) {
  const item = one(list, a => a.name === name);
  assert(item.expired === false && Number.isSafeInteger(item.id) && /^sha256:[a-f0-9]{64}$/.test(item.digest));
  assert.equal(item.workflow_run.head_sha, source);
  return item;
}
function makeProof(source, ci, pages, web, build) {
  return { source, ci, pages, artifact: web.id, digest: web.digest, build };
}
async function api(path) {
  return (await get('https://api.github.com/repos/' + repo + '/actions/' + path)).json();
}
export async function verifyRuns(source, build, files, refs, read = api) {
  async function run(workflow, event, required) {
    const list = await read(`workflows/${workflow}.yml/runs?head_sha=${source}&event=${event}&branch=main`);
    assert.equal(list.total_count, 1);
    const r = one(list.workflow_runs, x => x.head_sha === source && x.event === event && x.head_branch === 'main' &&
      x.path === '.github/workflows/' + workflow + '.yml' && x.head_repository.full_name === repo &&
      x.status === 'completed' && x.conclusion === 'success' && x.run_attempt === 1 && Number.isSafeInteger(x.id));
    const [jobs, artifacts] = await Promise.all([read('runs/' + r.id + '/jobs'), read('runs/' + r.id + '/artifacts')]);
    for (const [name, steps] of Object.entries(required)) {
      const job = one(jobs.jobs, j => j.name === name && j.conclusion === 'success' && j.head_sha === source);
      for (const step of steps) one(job.steps, s => s.name === step && s.conclusion === 'success');
    }
    return { ...r, artifacts: artifacts.artifacts };
  }
  const [ci, pages] = await Promise.all([
    run('ci', 'push', { checks: ['Types and module boundaries', 'Unit and content checks', 'Specification and validator regression',
      'Build both entries', 'Browser acceptance under repository base', 'Upload verified web artifact'], 'phase-tags': [] }),
    run('deploy', 'workflow_run', { publish: ['Publish the verified artifact'], 'profile-smoke': [
      'Verify live build, demo and local preview save in a fresh browser', 'Verify live fresh farm through checkout, receipt and reload',
      'Seal live acceptance'] }),
  ]);
  const web = artifact(ci.artifacts, 'web-' + source, source);
  const proof = makeProof(source, ci.id, pages.id, web, build);
  artifact(pages.artifacts, seal(proof, files, refs), source);
  return { proof, completedAt: pages.updated_at };
}

async function main(mode) {
  const env = process.env;
  const output = line => appendFileSync(env.GITHUB_OUTPUT, line + '\n');
  if (mode === 'seal') {
    const source = git('rev-parse', 'HEAD');
    const event = JSON.parse(readFileSync(env.GITHUB_EVENT_PATH));
    assert.equal(source, event.workflow_run.head_sha);
    assert.equal(source, env.GITHUB_SHA);
    const ci = event.workflow_run.id;
    const list = JSON.parse(execFileSync('gh', ['api', `repos/${repo}/actions/runs/${ci}/artifacts`]));
    const proof = makeProof(source, ci, Number(env.GITHUB_RUN_ID), artifact(list.artifacts, 'web-' + source, source), buildId());
    const files = manifest(), refs = tags();
    const receipt = seal(proof, files, refs);
    writeFileSync('publication.json', canonical({ proof, files, refs }));
    console.log(publicationLine(proof), receipt);
    output('receipt=' + receipt);
    return;
  }
  assert.equal(mode, 'check');
  const event = JSON.parse(readFileSync(env.GITHUB_EVENT_PATH));
  const head = env.GITHUB_SHA;
  const fingerprint = env.GITHUB_EVENT_NAME === 'push' && env.GITHUB_REPOSITORY === repo && classify(event, head);
  const full = () => output('route=full');
  if (!fingerprint) return full();
  const before = db(event.before), after = db(head);
  if (!after.checkpoint.results.at(-1)?.startsWith('Published ' + event.before + ' via CI ')) {
    // Normal progress and non-publication edits still need all checks.
    return full();
  }
  console.log('Unchanged tree excluding four generated/ledger files:', fingerprint);
  assert.equal(readFileSync(ledger, 'utf8'), canonical(after));
  const refs = tags();
  verifyTags(before, event.before, refs);
  const files = manifest();
  const { proof, completedAt } = await verifyRuns(event.before, buildId(), files, refs);
  verifyLedger(before, after, proof, completedAt);
  await verifyLive(files);
  assert.equal(git('ls-remote', 'origin', 'refs/heads/main').split('\t')[0], head);
  console.log(publicationLine(proof));
  output('route=closure');
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await main(process.argv[2]);
