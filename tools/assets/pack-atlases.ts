import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { PNG } from 'pngjs';
import { validateManifest } from './validate-manifest.mjs';
import { sheets } from '../../art/source/family.mjs';
import source from '../../references/assets/manifest.v3.json';

const check = process.argv.includes('--check');
const failures = validateManifest(source);
if (failures.length) throw Error(failures.join('\n'));
const groups = new Map<string, typeof source.assets>();
for (const [id, art] of sheets) {
  const asset = source.assets.find((a) => a.assetId === id);
  if (!asset || asset.approvalStatus !== 'approved' || asset.atlasGroup !== art.group)
    throw Error('Missing reviewed asset or bundle mismatch: ' + id);
  const raw = PNG.sync.read(fs.readFileSync(asset.exportPath));
  if (!art.sheet.data.equals(raw.data)) throw Error('Export drift: ' + id);
  const group = groups.get(asset.atlasGroup) ?? [];
  group.push(asset);
  groups.set(asset.atlasGroup, group);
}
function emit(path: string, data: Buffer | string) {
  if (process.argv.includes('--test-repack')) return;
  const file = 'public/assets/' + path;
  if (check) {
    if (!fs.readFileSync(file).equals(Buffer.from(data))) throw Error('Stale packed asset: ' + file);
  } else fs.writeFileSync(file, data);
}
if (!check) for (const dir of ['sprites', 'atlases']) fs.mkdirSync('public/assets/' + dir, { recursive: true });
const reverse = process.argv.includes('--test-repack');
const bundles: Record<string, string> = {};
const aliases: Record<string, unknown> = {};
for (const [group, assets] of groups) {
  const page = new PNG({ width: 1024, height: 1024 });
  page.data.fill(0);
  const frames: Record<string, unknown> = {},
    animations: Record<string, string[]> = {};
  let x = 3,
    y = 3,
    row = 0;
  for (const a of assets.sort((a, b) => (a.assetId < b.assetId ? -1 : 1) * (reverse ? -1 : 1))) {
    const id = a.assetId,
      raw = fs.readFileSync(a.exportPath),
      src = PNG.sync.read(raw);
    if (a.category === 'ui') emit('sprites/' + id + '.png', raw);
    const [w, h] = a.frameDimensions as [number, number];
    const keys: string[] = [];
    for (let j = 0; j < src.height; j += h)
      for (let k = 0; k < src.width; k += w) {
        if (x + w + 3 > page.width) {
          x = 3;
          y += row + 6;
          row = 0;
        }
        if (y + h + 3 > page.height || x + w + 3 > page.width) throw Error('Page overflow: ' + id);
        for (let v = -2; v < h + 2; v++)
          for (let u = -2; u < w + 2; u++) {
            const offset =
              ((j + Math.max(0, Math.min(h - 1, v))) * src.width + k + Math.max(0, Math.min(w - 1, u))) * 4;
            page.data.writeUInt32BE(src.data.readUInt32BE(offset), ((y + v) * page.width + x + u) * 4);
          }
        const key = id + '#' + keys.length;
        frames[key] = {
          frame: { x, y, w, h },
          rotated: false,
          trimmed: false,
          sourceSize: { w, h },
          spriteSourceSize: { x: 0, y: 0, w, h },
        };
        keys.push(key);
        x += w + 6;
        row = Math.max(row, h);
      }
    for (const state of a.animationStates)
      animations[id + '.' + state.name] = state.frames.map((j) => keys[j]!);
    aliases[id] = { group, keys, pivot: a.pivot, anchor: a.sortingAnchor, states: a.animationStates };
  }
  if (reverse) {
    const original = JSON.parse(fs.readFileSync('public/assets/manifest.json', 'utf8'));
    const prior = JSON.parse(fs.readFileSync('public/assets/' + original.bundles[group], 'utf8'));
    let moved = false;
    for (const a of assets) {
      const id = a.assetId,
        raw = PNG.sync.read(fs.readFileSync(a.exportPath));
      if (JSON.stringify(original.aliases[id]) !== JSON.stringify(aliases[id]))
        throw Error('Changed alias ' + id);
      for (const [index, key] of original.aliases[id].keys.entries()) {
        const {
          frame: { x, y, w, h },
        } = frames[key] as { frame: { x: number; y: number; w: number; h: number } };
        if (x !== prior.frames[key].frame.x || y !== prior.frames[key].frame.y) moved = true;
        for (let u = -2; u < w + 2; u++)
          for (let v = -2; v < h + 2; v++) {
            const sx = ((index * w) % raw.width) + Math.min(w - 1, Math.max(0, u));
            const sy = Math.floor((index * w) / raw.width) * h + Math.min(h - 1, Math.max(0, v));
            if (
              raw.data.readUInt32BE((sy * raw.width + sx) * 4) !==
              page.data.readUInt32BE(((y + v) * page.width + x + u) * 4)
            )
              throw Error('UV edge mismatch ' + key);
          }
      }
    }
    if (assets.length > 1 && !moved) throw Error('UV test did not move any frames');
    continue;
  }
  const data = PNG.sync.write(page);
  const hash = createHash('sha256')
    .update(data)
    .update(JSON.stringify({ frames, animations }))
    .digest('hex')
    .slice(0, 16);
  const name = group + '.' + hash;
  bundles[group] = 'atlases/' + name + '.json';
  emit('atlases/' + name + '.png', data);
  emit(
    bundles[group]!,
    JSON.stringify({
      frames,
      animations,
      meta: { image: name + '.png', scale: '1', size: { w: 1024, h: 1024 } },
    }),
  );
}
emit(
  'manifest.json',
  JSON.stringify({ bundles, aliases, sampling: 'nearest', mipmaps: false }, null, 2) + '\n',
);
console.log('Reviewed frames checked:', sheets.size, 'assets in', groups.size, 'bundles');
