import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import { sheets, poses } from '../../art/source/river.mjs';
const file = 'references/assets/manifest.v3.json';
const manifest = JSON.parse(fs.readFileSync(file));
const review = new PNG({ width: 640, height: 576 });
review.data.fill(0);
let row = 0;
for (const [id, { sheet, group, width, height, count }] of sheets) {
  const entry = manifest.assets.find((e) => e.assetId === id);
  if (!entry || entry.frameDimensions.join() !== [width, height].join()) throw Error(id);
  const bytes = PNG.sync.write(sheet);
  fs.mkdirSync(path.dirname(entry.exportPath), { recursive: true });
  fs.writeFileSync(entry.exportPath, bytes);
  PNG.bitblt(sheet, review, 0, 0, sheet.width, sheet.height, 0, row);
  row += sheet.height + 2;
  Object.assign(entry, {
    sourcePath: 'art/source/river.mjs',
    nativeResolution: [sheet.width, height],
    atlasGroup: group,
    licenseOrigin: {
      type: 'original',
      owner: 'My Farm Market project',
      license: 'Original project artwork for My Farm Market',
      evidence: 'art/source/README.md',
    },
    approvalStatus: 'in_review',
    animationStates:
      id === 'character.avatar'
        ? poses
        : id === 'crop.carrot.growth'
          ? entry.animationStates.map((s, j) => ({ ...s, frames: [j] }))
          : id === 'environment.tree_oak'
            ? ['trunk', 'crown'].map((name, j) => ({ name, frames: [j], fps: 1, loop: false }))
            : [
                {
                  name: entry.animationStates[0].name,
                  frames: Array.from({ length: count }, (_, j) => j),
                  fps: count === 4 ? 8 : 1,
                  loop: count === 4,
                },
              ],
  });
  if (id === 'environment.tree_oak') entry.collisionFootprint = [1, 3, 1, 1];
  if (id === 'character.avatar') entry.collisionFootprint = [0.125, 1, 0.75, 0.5];
  if (/bridge|retail_floor/.test(id)) entry.palette = 'warm_timber';
  if (id === 'environment.flowers_white') {
    entry.palette = 'crop_leaves';
    entry.shadowBehavior = 'none';
  }
  if (id === 'terrain.bridge_deck') entry.shadowBehavior = 'cast';
  if (id === 'ui.coin') entry.palette = 'gold';
  if (id === 'fx.glint') entry.palette = 'water';
  if (id === 'fx.light_radial') entry.shadowBehavior = 'emissive';
  if (id === 'fx.contact_shadow') entry.palette = 'emerald';
  if (id === 'terrain.soil_dry' || id === 'terrain.stone_path')
    entry.materialRamp = id.split('.')[1].split('_')[0];
  delete entry.review;
}
fs.writeFileSync(file, JSON.stringify(manifest, null, 2) + '\n');
fs.writeFileSync('docs/evidence/p15/native.png', PNG.sync.write(review));
