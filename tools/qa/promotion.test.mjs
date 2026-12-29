import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { requireReview } from './promotion.mjs';

test('CF-P16.12: incomplete or unreviewed evidence cannot promote the root', () => {
  assert.equal(requireReview(), '0.1.0-e41d0595c09c');
  for (const change of [
    { reviewedBuild: undefined },
    { build: 'wrong' },
    { review: 'self-review' },
    { verdict: 'REVISE' },
  ]) {
    const db = JSON.parse(readFileSync('docs/progress.json'));
    Object.assign(db.tasks['P16.11'].evidence, change);
    assert.throws(
      () => requireReview((f) => (f === 'docs/progress.json' ? JSON.stringify(db) : readFileSync(f))),
      assert.AssertionError,
    );
  }
  assert.throws(
    () => requireReview((f) => (f.endsWith('willow-compact-fit.png') ? Buffer.alloc(0) : readFileSync(f))),
    /Review artifact changed/,
  );
  assert.throws(
    () =>
      requireReview((f) => {
        if (f.endsWith('orchard-compact.png')) throw Error('missing capture');
        return readFileSync(f);
      }),
    /missing capture/,
  );
});
