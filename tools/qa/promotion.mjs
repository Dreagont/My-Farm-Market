// Publication is gated by the signed-off slice. Subsequent game builds have their own IDs.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const reviewed = '0.1.0-e41d0595c09c';
const dir = 'docs/evidence/P16/' + reviewed + '/';
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
export function requireReview(read = readFileSync) {
  const task = JSON.parse(read('docs/progress.json')).tasks['P16.11'];
  const e = task.evidence;
  assert.equal(task.status, 'VERIFIED');
  assert.equal(e.review, 'independent');
  assert.equal(e.verdict, 'PASS');
  assert(e.reviewer && e.reviewScope && e.observations);
  assert.equal(e.reviewedCommit, '5978067dc5d6d9760effc52ce0f71cb70d4955c4');
  assert.equal(e.build, reviewed);
  assert.equal(e.reviewedBuild, reviewed);
  const record = read('docs/evidence/P16/ACCEPTED.md').toString();
  assert(record.includes(e.reviewedCommit) && record.includes(reviewed));
  const raw = read(dir + 'manifest.json');
  assert.equal(hash(raw), 'c71de94f2a70b6235f4897a64c399ab576a568a39f1c789f38904828a0613189');
  const m = JSON.parse(raw);
  assert.equal(m.buildId, reviewed);
  for (const f of m.files) {
    assert.equal(hash(read(dir + f.path)), f.sha256, 'Review artifact changed: ' + f.path);
  }
  const log = JSON.parse(read(dir + 'play.json'));
  assert.equal(log.identity, reviewed);
  for (const variant of ['willow', 'orchard'])
    for (const [size, width, height] of [
      ['compact', 1024, 768],
      ['wide', 1920, 1080],
    ])
      for (const suffix of ['', '-fit']) {
        const name = variant + '-' + size + suffix;
        const frame = log.frames.find((f) => f.name === name);
        assert.equal(frame.variant, variant);
        assert.deepEqual(frame.viewport, { width, height });
        const png = read(dir + name + '.png');
        assert.equal(png.readUInt32BE(16), width);
        assert.equal(png.readUInt32BE(20), height);
      }
  assert.equal(hash(read('demo.html')), '03de0552ba28d1c3c19d4fc300bcc685db6a93364119da54c54d39b31a1b7c60');
  assert.match(read('index.html').toString(), /<html lang="en" data-profile="release">/);
  assert.match(read('preview/index.html').toString(), /<html lang="en">/);
  return reviewed;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  console.log('Accepted P16 slice:', requireReview());
