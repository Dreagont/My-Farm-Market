// Index the full-size captures. Extract unchanged 1:1 motion strips for comparison.
import { PNG } from 'pngjs';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const { buildId } = JSON.parse(readFileSync('dist/build-meta.json'));
const dir = 'docs/evidence/P16/' + buildId + '/';
const log = JSON.parse(readFileSync(dir + 'play.json'));
function requireCaptures(report) {
  assert.equal(report.identity, buildId);
  for (const variant of ['willow', 'orchard']) {
    for (const [screen, width, height] of [
      ['compact', 1024, 768],
      ['wide', 1920, 1080],
    ]) {
      for (const suffix of ['', '-fit']) {
        const name = variant + '-' + screen + suffix;
        const frame = report.frames.find((f) => f.name === name);
        assert(frame, 'Missing ' + name);
        assert.equal(frame.variant, variant);
        const png = PNG.sync.read(readFileSync(dir + name + '.png'));
        assert.equal(png.width, width);
        assert.equal(png.height, height);
      }
    }
  }
}
// CF-P16.12 checks evidence completeness only. Publication still requires independent review.
assert.throws(() => requireCaptures({ ...log, identity: '' }), assert.AssertionError);
assert.throws(
  () => requireCaptures({ ...log, frames: log.frames.filter((f) => f.name !== 'willow-compact') }),
  /Missing willow-compact/,
);
requireCaptures(log);
// Region origins in 2× world pixels, independent of the available HUD width.
const strips = [
  ['field-cycle', 'seed watering sprout leaves mature ready harvest carry', 4, 262, 288, 272, 490],
  ['market-motion', 'queue browse till checkout leave', 5, 244, 435, 210, 0],
  ['press-motion', 'idle reserved running running-next juice starved blocked', 7, 166, 206, 926, 18],
  ['bridge-motion', 'river crossing crossing-next east', 4, 300, 402, 1744, 650],
  ['steps', 'starter walk stride approach seed watering harvest carry', 8, 112, 92, 0, 0],
];
for (const [key, sequence, columns, width, height, x, y] of strips) {
  const names = sequence.split(' ');
  const strip = new PNG({ width: columns * width, height: height * Math.ceil(names.length / columns) });
  for (const [k, name] of names.entries()) {
    const { view: v } = log.frames.find((f) => f.name === name);
    if (key !== 'steps') assert.equal(v.z, 2, name);
    const ax = key === 'steps' ? Math.round(v.x + v.z * v.foot.x) - 56 : v.x + x;
    const ay = key === 'steps' ? Math.round(v.y + v.z * v.foot.y) - 65 : v.y + y;
    const image = PNG.sync.read(readFileSync(dir + name + '.png'));
    PNG.bitblt(image, strip, ax, ay, width, height, (k % columns) * width, Math.floor(k / columns) * height);
  }
  writeFileSync(dir + key + '.png', PNG.sync.write(strip));
}
const files = readdirSync(dir, { recursive: true })
  .filter((n) => /\.(png|json|txt)$/.test(n) && n !== 'manifest.json')
  .sort()
  .map((n) => {
    const data = readFileSync(dir + n);
    return {
      path: n.replaceAll('\\', '/'),
      bytes: data.length,
      sha256: createHash('sha256').update(data).digest('hex'),
    };
  });
writeFileSync(
  dir + 'manifest.json',
  JSON.stringify({ buildId, started: log.started, adapter: log.adapter, strips, files }, null, 2) + '\n',
);
console.log(buildId, files.length);
