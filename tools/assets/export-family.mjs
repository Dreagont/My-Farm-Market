import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import { sheets, brush, states } from '../../art/source/family.mjs';
const file = 'references/assets/manifest.v3.json';
const manifest = JSON.parse(fs.readFileSync(file));
const dest = 'docs/evidence/P16';
fs.mkdirSync(dest, { recursive: true });
const review = new PNG({ width: 780, height: 1500 });
review.data.fill(0);
let x = 0,
  y = 0,
  row = 0;
for (const id of brush) {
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
  if (entry.frameDimensions.join() !== [width, height].join()) throw Error(id);
  const animationStates =
    states.get(id) ??
    (id === 'environment.tree_oak'
      ? ['trunk', 'crown'].map((name, k) => ({ name, frames: [k, k + 2, k + 4], loop: false, fps: 1 }))
      : id === 'crop.carrot.growth'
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
    sourcePath: 'art/source/family.mjs',
    nativeResolution: [sheet.width, sheet.height],
    atlasGroup: group,
    animationStates,
    licenseOrigin: {
      type: 'original',
      owner: 'My Farm Market project',
      license: 'Original project artwork for My Farm Market',
      evidence: 'art/source/README.md',
    },
    approvalStatus: 'in_review',
  });
  delete entry.review;
  fs.mkdirSync(path.dirname(entry.exportPath), { recursive: true });
  fs.writeFileSync(entry.exportPath, PNG.sync.write(sheet));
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
fs.writeFileSync(file, JSON.stringify(manifest, null, 2) + '\n');
