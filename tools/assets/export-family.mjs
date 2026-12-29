import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import { sheets, brush, states } from '../../art/source/family.mjs';
import { additions } from '../../art/source/p04.mjs';
import { fingerprint } from './validate-manifest.mjs';
const file = 'references/assets/manifest.v3.json';
const manifest = JSON.parse(fs.readFileSync(file));
const dest = 'docs/evidence/P16';
fs.mkdirSync(dest, { recursive: true });
const review = new PNG({ width: 780, height: 1500 });
review.data.fill(0);
let x = 0,
  y = 0,
  row = 0;
for (const id of [...brush, ...additions]) {
  const familyGarden = additions.has(id);
  const { sheet, width, height, count, group } = sheets.get(id);
  let entry = manifest.assets.find((a) => a.assetId === id);
  if (!entry) {
    if (!id.startsWith('building.family_')) throw Error(id);
    entry = {
      ...manifest.assets.find((a) => a.assetId === 'building.store_t1.front'),
      assetId: id,
      exportPath: 'art/export/building/' + id.replaceAll('.', '_') + '.png',
      frameDimensions: [width, height],
      visualBounds: [0, 0, width, height],
      pivot: [width / 2, height - 1],
      sortingAnchor: [width / 2, height - 1],
      collisionFootprint: [0, 0, width / 16, height / 16],
      usageLocations: ['farm_home'],
      requiredForRelease: true,
    };
    manifest.assets.push(entry);
    manifest.requiredAssetIds.push(id);
  }
  const accepted = entry.approvalStatus === 'approved' && entry.review;
  if (familyGarden && entry.category === 'building') {
    entry.frameDimensions = [width, height];
    entry.pivot = entry.sortingAnchor = [width / 2, height - 1];
    entry.visualBounds = [0, 0, width, height];
  }
  if (entry.frameDimensions.join() !== [width, height].join()) throw Error(id);
  const animationStates =
    states.get(id) ??
    (id === 'environment.tree_oak'
      ? ['trunk', 'crown'].map((name, k) => ({ name, frames: [k, k + 2, k + 4], loop: false, fps: 1 }))
      : familyGarden || id === 'crop.carrot.growth'
        ? entry.animationStates
        : [
            {
              name: 'idle',
              frames: Array.from({ length: count }, (_, j) => j),
              fps: group === 'fx.river' ? 8 : 1,
              loop: group === 'fx.river',
            },
          ]);
  Object.assign(entry, {
    sourcePath: familyGarden ? 'art/source/p04.mjs' : 'art/source/family.mjs',
    nativeResolution: [sheet.width, sheet.height],
    atlasGroup: group,
    animationStates,
    licenseOrigin: {
      type: 'original',
      owner: 'My Farm Market project',
      license: 'Original project artwork for My Farm Market',
      evidence: familyGarden ? 'docs/evidence/p04/visual/art.md' : 'art/source/README.md',
    },
    approvalStatus: 'in_review',
  });
  delete entry.review;
  fs.mkdirSync(path.dirname(entry.exportPath), { recursive: true });
  fs.writeFileSync(entry.exportPath, PNG.sync.write(sheet));
  if (accepted) {
    entry.approvalStatus = 'approved';
    if (fingerprint(entry) === accepted.digest) entry.review = accepted;
    else entry.approvalStatus = 'in_review';
  }
  if (familyGarden) continue;
  for (let k = 0; k < count; k++) {
    if (x + width > review.width) {
      x = 0;
      y += row + 6;
      row = 0;
    }
    PNG.bitblt(sheet, review, k * width, 0, width, height, x, y);
    row = Math.max(row, height);
    x += width + 2;
  }
  x += 4;
}
const output = new PNG({ width: review.width, height: y + row });
PNG.bitblt(review, output, 0, 0, output.width, output.height, 0, 0);
fs.writeFileSync(dest + '/native.png', PNG.sync.write(output));
const proof = new PNG({ width: 390, height: 200 });
proof.data.fill(0);
let icon = 0,
  herb = 0;
for (const id of additions) {
  const { sheet } = sheets.get(id);
  const [dx, dy] = id.startsWith('product.')
    ? [icon++ * 28, 0]
    : id === 'crop.apple.growth'
      ? [0, 30]
      : id.startsWith('crop.')
        ? [266, herb++ * 30]
        : id.includes('t2')
          ? [0, 116]
          : [138, 100];
  PNG.bitblt(sheet, proof, 0, 0, sheet.width, sheet.height, dx, dy);
}
fs.mkdirSync('docs/evidence/p04/visual', { recursive: true });
fs.writeFileSync('docs/evidence/p04/visual/native.png', PNG.sync.write(proof));
fs.writeFileSync(file, JSON.stringify(manifest, null, 2) + '\n');
