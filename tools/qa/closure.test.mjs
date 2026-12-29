import assert from 'node:assert/strict';
import { test } from 'node:test';
import { classify, publicationLine, publicationRoute, seal, verifyLedger, verifyLive,
  verifyMain, verifyRuns, verifyTags } from './closure.mjs';

const source = 'a'.repeat(40), head = 'b'.repeat(40);
const repo = 'Dreagont/My-Farm-Market';
const build = '0.1.0-0123456789ab';
const event = { before: source, after: head, ref: 'refs/heads/main', forced: false, created: false };
const docs = ['docs/progress.json', 'docs/progress.md', 'docs/PHASE_STATUS.md', 'docs/REQUIREMENTS_TRACEABILITY.md'];
const nul = paths => paths.join('\0') + '\0';

function history({ extra, parent = source, current = head, mode = '100644', hidden } = {}) {
  return (command, ...args) => {
    if (command === 'rev-parse') return current;
    if (command === 'show') return parent;
    if (command === 'ls-tree') return nul([...docs, 'src/main.ts', ...(extra ? [extra] : [])].map(path => {
      const changed = args.at(-1) === head && (path === docs[0] || path === extra);
      return (changed ? mode : '100644') + ' blob ' + (changed ? head : source) + '\t' + path;
    }));
    assert.equal(command, 'diff-tree');
    assert.deepEqual(args.slice(-2), [source, head]);
    return nul([docs[0], ...(hidden ? [hidden] : [])]);
  };
}

test('only a single direct main push can reuse the full parent', () => {
  assert.match(classify(event, head, history()), /^[a-f0-9]{64}$/);
  for (const change of [{ forced: true }, { created: true }, { ref: 'refs/heads/dev' }, { after: source }])
    assert.equal(classify({ ...event, ...change }, head, history()), false);
  for (const options of [{ current: source }, { parent: 'c'.repeat(40) }, { parent: source + ' ' + head },
    { mode: '120000' }, { mode: '100755' }, { hidden: 'src/main.ts' }])
    assert.equal(classify(event, head, history(options)), false);
  verifyMain(head, () => head + '\trefs/heads/main');
  assert.throws(() => verifyMain(head, () => source + '\trefs/heads/main'));
});

test('complete tree defeats truncated changes, path tricks, and runtime-affecting docs', () => {
  for (const extra of ['src/main.ts', 'public/a.png', 'unknown', 'docs/progress.json\n', 'Docs/progress.json',
    'docs/progress.md\tfoo', 'docs/economy/web-balance-v3.json', 'docs/design/world-layout.v3.json',
    'tests/foo.ts', 'vite.config.ts', 'package-lock.json', 'tools/validation/progress.mjs', 'docs/rules/DEFINITION_OF_DONE.md',
    '.github/workflows/ci.yml', 'docs/evidence/note.md'])
    assert.equal(classify(event, head, history({ extra })), false, extra);
});

const files = [['index.html', 'f'.repeat(64)]], refs = ['tag-object', 'target'];
const proof = { source, ci: 1, pages: 2, artifact: 3, digest: 'sha256:' + 'd'.repeat(64), build };
const then = '2025-01-01T00:00:00Z';
const checks = ['Install locked dependencies', 'Types and module boundaries', 'Unit and content checks',
  'Specification and validator regression', 'Build both entries', 'Verify publication eligibility',
  'Browser acceptance under repository base', 'Upload verified web artifact'];
function fixture() {
  const run = (id, path, event) => ({ id, path: '.github/workflows/' + path + '.yml', event,
    head_sha: source, head_branch: 'main', head_repository: { full_name: repo }, status: 'completed',
    conclusion: 'success', run_attempt: 1, created_at: then, updated_at: then });
  const job = (run_id, name, steps) => ({ run_id, name, run_attempt: 1, head_sha: source, conclusion: 'success',
    steps: steps.map(name => ({ name, conclusion: 'success' })) });
  const artifact = (id, name, runId) => ({ id, name, expired: false, expires_at: '2100-01-01T00:00:00Z',
    size_in_bytes: 10, digest: proof.digest, workflow_run: { id: runId, repository_id: 7,
      head_repository_id: 7, head_branch: 'main', head_sha: source } });
  const ci = run(1, 'ci', 'push'), pages = run(2, 'deploy', 'workflow_run');
  const web = artifact(3, 'web-' + source, 1), live = artifact(4, seal(proof, files, refs), 2);
  const gate = job(1, 'checks', checks);
  gate.steps.push({ name: 'Confirm evidence-only closure', conclusion: 'skipped' });
  const smoke = job(2, 'profile-smoke', ['Verify live build, demo and local preview save in a fresh browser',
    'Verify live fresh farm through checkout, receipt and reload', 'Seal live acceptance', 'Store publication receipt']);
  const data = {
    'workflows/ci.yml/runs': { total_count: 1, workflow_runs: [ci] },
    'workflows/deploy.yml/runs': { total_count: 1, workflow_runs: [pages] },
    'runs/1/jobs': { total_count: 2, jobs: [gate, job(1, 'phase-tags', ['Tag newly verified phases without moving existing tags'])] },
    'runs/2/jobs': { total_count: 2, jobs: [job(2, 'publish', ['Verify the approved commit is still main', 'Publish the verified artifact']), smoke] },
    'runs/1/artifacts': { total_count: 1, artifacts: [web] },
    'runs/2/artifacts': { total_count: 1, artifacts: [live] },
  };
  return { ci, pages, web, live, gate, smoke, data, read: async path => data[path.split('?')[0]] };
}

test('publish only from explicit, mutually exclusive full and closure results', () => {
  const { gate } = fixture();
  assert.equal(publicationRoute(gate, source), 'full');
  gate.steps.at(-1).conclusion = 'success';
  assert.throws(() => publicationRoute(gate, source));
  for (const step of gate.steps.slice(-3, -1)) step.conclusion = 'skipped';
  assert.equal(publicationRoute(gate, source), 'closure');
  gate.steps[3].conclusion = 'failure';
  assert.throws(() => publicationRoute(gate, source));
});

test('parent successful full run, unique immutable artifact and exact smoke seal are all necessary', async () => {
  const check = f => verifyRuns(source, build, files, refs, f.read);
  assert.deepEqual((await check(fixture())).proof, proof);
  for (const mutate of [
    f => f.ci.conclusion = 'failure', f => f.pages.conclusion = 'failure', f => f.ci.head_sha = head,
    f => f.pages.run_attempt++, f => f.ci.event = 'pull_request', f => f.web.workflow_run.id++,
    f => f.web.expired = true, f => f.web.id++, f => f.web.digest = 'sha256:' + '0'.repeat(64),
    f => f.web.name += '-wrong', f => f.live.name += '-wrong', f => f.live.workflow_run.head_sha = head,
    f => f.data['runs/1/artifacts'].artifacts.pop(), f => f.data['runs/2/artifacts'].artifacts.pop(),
    f => f.data['workflows/ci.yml/runs'].total_count++, f => f.smoke.steps.shift(),
    f => f.gate.steps[6].conclusion = 'skipped', f => f.smoke.conclusion = 'cancelled',
  ]) {
    const f = fixture();
    mutate(f);
    await assert.rejects(check(f), undefined, String(mutate));
  }
  await assert.rejects(verifyRuns(source, build, [], refs, fixture().read));
  await assert.rejects(verifyRuns(source, build, files, [], fixture().read));
  await assert.rejects(verifyLive(files, async () => new Response('wrong')));
});

test('pending phase has no premature tag, closure freezes staged CF and review, prior tags cannot drift', () => {
  const pending = { status: 'IN_REVIEW', evidence: { build, verdict: 'PENDING_LIVE', files: ['docs/evidence/a.md'], review: 'self-review' } };
  const before = { checkpoint: { phase: 'P03', task: 'P03.13', build, results: ['reviewed'] },
    phases: { P03: pending }, tasks: { 'P03.13': pending } };
  const after = structuredClone(before);
  after.checkpoint.results.push(publicationLine(proof));
  const accepted = after.phases.P03;
  accepted.status = 'DEPLOYED';
  Object.assign(accepted.evidence, { verdict: 'PASS', liveBuild: build, publicationScope: 'preview', utc: then,
    workflow: 'https://github.com/' + repo + '/actions/runs/2', url: 'https://dreagont.github.io/My-Farm-Market/preview/' });
  verifyTags(before, source, []);
  assert.throws(() => verifyTags(before, source, refs));
  verifyLedger(before, after, proof, then);
  const run = (cmd, arg) => ({ 'rev-parse': arg.endsWith('}') ? head : source, 'cat-file': 'tag', show: JSON.stringify(after) })[cmd];
  const tags = [source + '\trefs/tags/v3-p03', head + '\trefs/tags/v3-p03^{}'];
  verifyTags(after, head, tags, run);
  assert.throws(() => verifyTags(after, head, tags.slice(1), run));
  assert.throws(() => verifyTags(after, head, [head + '\trefs/tags/v3-p03', tags[1]], run));
  for (const mutate of [a => a.phases.P03.evidence.review = 'independent', a => a.phases.P03.evidence.workflow += '0',
    a => a.tasks.foo = pending, a => a.checkpoint.results[0] = 'edited', a => a.checkpoint.results.pop()]) {
    const changed = structuredClone(after);
    mutate(changed);
    assert.throws(() => verifyLedger(before, changed, proof, then));
  }
});

test('recording another real publication of the same build grants no credit', () => {
  const before = { checkpoint: { phase: 'P03', task: 'P03.13', build, results: ['reviewed'] },
    phases: { P03: { status: 'DEPLOYED', evidence: { build } } }, tasks: { 'P03.13': { status: 'DEPLOYED' } } };
  const after = structuredClone(before);
  after.checkpoint.results.push(publicationLine(proof));
  verifyLedger(before, after, proof, then);
  assert.throws(() => verifyLedger(before, after, { ...proof, artifact: 8 }, then));
  assert.throws(() => verifyLedger(after, after, proof, then));
});
