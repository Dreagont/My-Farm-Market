import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {PNG} from 'pngjs';

export function fingerprint(asset,root=process.cwd()){
  const record={...asset};
  delete record.review;
  return createHash('sha256').update(JSON.stringify(record))
    .update(fs.readFileSync(path.join(root,asset.sourcePath)))
    .update(fs.readFileSync(path.join(root,asset.exportPath))).digest('hex');
}

import path from 'node:path';
import { fileURLToPath } from 'node:url';

const statuses = new Set(['planned', 'draft', 'in_review', 'approved', 'rejected']);
const shadows = new Set(['none', 'contact', 'cast', 'canopy', 'emissive']);
const categories = new Set(['terrain', 'environment', 'building', 'fixture', 'crop', 'animal', 'character', 'machine', 'vehicle', 'ui', 'fx']);
const palettes = new Set(['animal', 'barn_roof', 'character', 'crop_leaves', 'emerald', 'gold', 'metal', 'mutation', 'navy', 'warm_timber', 'water']);
const positivePair = value => Array.isArray(value) && value.length === 2 && value.every(n => Number.isInteger(n) && n > 0);
const finiteTuple = (value, count) => Array.isArray(value) && value.length === count && value.every(Number.isFinite);
const safePath = value => typeof value === 'string' && value.length > 0 && !path.isAbsolute(value) && !/^[a-zA-Z]:/.test(value) && !value.includes('\\') && !value.includes('\0') && !value.split('/').includes('..');

/** Validate production metadata; planned entries are deliberately not runtime-ready. */
export function validateManifest(manifest, root = process.cwd(), { release = false } = {}) {
  const errors = [];
  const fail = (id, message) => errors.push(`${id}: ${message}`);
  if (manifest?.schemaVersion !== 3) fail('manifest', 'schemaVersion must be 3');
  if (!Array.isArray(manifest?.assets) || !manifest.assets.length) {
    fail('manifest', 'assets must be a nonempty array');
    return errors;
  }
  if (!Array.isArray(manifest.paletteIds) || manifest.paletteIds.length !== palettes.size || new Set(manifest.paletteIds).size !== palettes.size || manifest.paletteIds.some(id => !palettes.has(id))) fail('manifest', 'paletteIds must match the V3 approved palette registry');
  if (!Array.isArray(manifest.requiredAssetIds) || !manifest.requiredAssetIds.length || new Set(manifest.requiredAssetIds).size !== manifest.requiredAssetIds.length) fail('manifest', 'requiredAssetIds must be a nonempty unique release requirement list');
  const requirements = Array.isArray(manifest.requiredAssetIds) ? manifest.requiredAssetIds : [];
  const seen = new Set();
  for (const asset of manifest.assets) {
    if (!asset || typeof asset !== 'object' || Array.isArray(asset)) { fail('manifest', 'asset entry must be an object'); continue; }
    const id = asset?.assetId ?? '<missing id>';
    if (typeof id !== 'string' || !/^[a-z][a-z0-9._-]+$/.test(id)) fail(id, 'invalid assetId');
    if (seen.has(id)) fail(id, 'duplicate assetId');
    seen.add(id);
    for (const field of ['category', 'palette', 'atlasGroup']) {
      if (typeof asset[field] !== 'string' || !asset[field].trim()) fail(id, `missing ${field}`);
    }
    if (!categories.has(asset.category)) fail(id, 'unknown category');
    if (!palettes.has(asset.palette)) fail(id, 'unknown palette');
    for (const field of ['sourcePath', 'exportPath']) {
      if (!safePath(asset[field])) fail(id, `${field} must be a safe repo-relative path`);
    }
    const sheetValid = positivePair(asset.nativeResolution);
    const frameValid = positivePair(asset.frameDimensions);
    if (!sheetValid) fail(id, 'nativeResolution must be positive integer dimensions');
    if (!frameValid) fail(id, 'frameDimensions must be positive integer dimensions');
    let frameSlots = 0;
    if (sheetValid && frameValid) {
      const [sw, sh] = asset.nativeResolution, [fw, fh] = asset.frameDimensions;
      if (sw % fw || sh % fh) fail(id, 'sheet dimensions are not multiples of frame dimensions');
      frameSlots = (sw / fw) * (sh / fh);
      for (const field of ['pivot', 'sortingAnchor']) {
        const value = asset[field];
        if (!finiteTuple(value, 2) || !value.every(Number.isInteger) || value[0] < 0 || value[1] < 0 || value[0] > fw || value[1] > fh) {
          fail(id, `${field} must be integer coordinates inside frame`);
        }
      }
      const b = asset.visualBounds;
      if (!finiteTuple(b, 4) || b[0] < 0 || b[1] < 0 || b[2] <= 0 || b[3] <= 0 || b[0] + b[2] > fw || b[1] + b[3] > fh) fail(id, 'visualBounds outside frame');
    }
    if (!finiteTuple(asset.collisionFootprint, 4) || asset.collisionFootprint.some(n => n < 0)) fail(id, 'invalid collisionFootprint');
    if (!Array.isArray(asset.animationStates) || !asset.animationStates.length) fail(id, 'missing animation states');
    else {
      const names = new Set();
      for (const state of asset.animationStates) {
        if (!state || typeof state !== 'object') { fail(id, 'animation state must be an object'); continue; }
        if (typeof state.name !== 'string' || !state.name || names.has(state.name)) fail(id, 'missing or duplicate animation state name');
        names.add(state.name);
        if (!Array.isArray(state.frames) || !state.frames.length || state.frames.some(n => !Number.isInteger(n) || n < 0 || n >= frameSlots)) fail(id, `state ${state.name}: invalid frame indices`);
        if (!Number.isFinite(state.fps) || state.fps <= 0 || typeof state.loop !== 'boolean') fail(id, `state ${state.name}: invalid fps/loop`);
      }
      const tag = typeof id === 'string' ? id : '';
      const expectedStates = tag === 'character.avatar'
        ? ['down','left','right','up'].flatMap(direction => ['idle','walk','plant','water','harvest','carry'].map(state => `${state}_${direction}`))
        : tag.startsWith('character.') ? ['down','left','right','up'].flatMap(direction => ['idle','walk','work','carry'].map(state => `${state}_${direction}`))
        : tag.startsWith('machine.') && tag.endsWith('.body') ? ['idle','running','starved','blocked','ready']
        : tag.startsWith('animal.') && tag.endsWith('.body') ? ['idle','walk','feed','rest','output_ready']
        : tag.startsWith('crop.') && tag.endsWith('.growth') ? ['seed','sprout','growing','mature','ready'] : [];
      for (const expected of expectedStates) if (!names.has(expected)) fail(id, `missing required animation state ${expected}`);
    }
    if (!shadows.has(asset.shadowBehavior)) fail(id, 'invalid shadowBehavior');
    if (!Array.isArray(asset.usageLocations) || !asset.usageLocations.length || asset.usageLocations.some(s => typeof s !== 'string' || !s)) fail(id, 'missing usageLocations');
    if (!statuses.has(asset.approvalStatus)) fail(id, 'invalid approvalStatus');
    if (typeof asset.requiredForRelease !== 'boolean') fail(id, 'requiredForRelease must be boolean');
    for (const field of ['type', 'owner', 'license']) if (!asset.licenseOrigin?.[field]) fail(id, `licenseOrigin missing ${field}`);
    if (release && asset.requiredForRelease && asset.approvalStatus !== 'approved') fail(id, 'release requires approved asset');
    if (asset.approvalStatus === 'approved') {
      const size = asset.category==='terrain' ? [16,16] : asset.category==='ui' ? [24,24]
        : ['character.avatar','crop.carrot.growth'].includes(id) ? [16,24] : undefined;
      if(size && size.join()!==asset.frameDimensions?.join?.())fail(id,'incorrect native density');
      if(!asset.sourcePath?.startsWith?.('art/source/') || !asset.exportPath?.startsWith?.('art/export/')
        || /placeholder|debug|backdrop/i.test([id,asset.sourcePath,asset.exportPath].join()))fail(id,'unapproved runtime source or placeholder');
      if(safePath(asset.sourcePath)&&safePath(asset.exportPath)&&sheetValid&&frameValid){
        try{
          const png=PNG.sync.read(fs.readFileSync(path.join(root,asset.exportPath)));
          if(png.width===asset.nativeResolution[0]&&png.height===asset.nativeResolution[1]){
            const [fw,fh]=asset.frameDimensions;
            for(let y=0;y<png.height;y+=fh)for(let x=0;x<png.width;x+=fw){
              const colors=new Set();
              for(let j=y;j<y+fh;j++)for(let k=x;k<x+fw;k++){
                const offset=(j*png.width+k)*4;
                if(png.data[offset+3])colors.add(png.data.readUInt32BE(offset));
              }
              if(!colors.size || (asset.category!=='fx'&&colors.size<2&&id!=='terrain.grass_base'))fail(id,'blank or flat frame');
            }
          }
          if(asset.review?.digest!==fingerprint(asset,root))fail(id,'stale review digest');
        }catch{fail(id,'unreadable source or PNG')}
      }
      for (const field of ['reviewer', 'date', 'artifact', 'evidence']) if (!asset.review?.[field]) fail(id, `approved asset missing review.${field}`);
      for (const field of ['artifact', 'evidence']) {
        const value = asset.review?.[field];
        if (!safePath(value) || !fs.existsSync(path.join(root, value))) fail(id, `review.${field} must be an existing repo file`);
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(asset.review?.date ?? '') || Number.isNaN(Date.parse(asset.review?.date))) fail(id, 'review.date must be an ISO calendar date');
      if (asset.licenseOrigin?.type === 'original_to_produce' || !asset.licenseOrigin?.evidence) fail(id, 'approved asset needs actual provenance');
      const evidence = asset.licenseOrigin?.evidence;
      if (evidence && !(/^https:\/\/[^\s]+$/.test(evidence) || (safePath(evidence) && fs.existsSync(path.join(root, evidence))))) fail(id, 'provenance evidence must be an HTTPS source or existing repo file');
      for (const field of ['sourcePath', 'exportPath']) if (safePath(asset[field]) && !fs.existsSync(path.join(root, asset[field]))) fail(id, `approved ${field} missing file`);
    }
    if (asset.approvalStatus !== 'planned' && asset.approvalStatus !== 'rejected' && safePath(asset.exportPath)) {
      if (safePath(asset.sourcePath) && !fs.existsSync(path.join(root, asset.sourcePath))) fail(id, 'produced source missing');
      const file = path.join(root, asset.exportPath);
      if (!fs.existsSync(file)) fail(id, 'produced export missing');
      else {
        const bytes = fs.readFileSync(file);
        if (bytes.length < 45 || bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' || bytes.subarray(12,16).toString() !== 'IHDR' || bytes.readUInt32BE(8) !== 13 || bytes.subarray(-8,-4).toString() !== 'IEND') fail(id, 'export must have a complete PNG structure');
        else if (sheetValid && (bytes.readUInt32BE(16) !== asset.nativeResolution[0] || bytes.readUInt32BE(20) !== asset.nativeResolution[1])) fail(id, 'PNG dimensions differ from nativeResolution');
      }
    }
  }
  for (const id of requirements) {
    if (!seen.has(id)) fail(id, 'required asset is missing from the manifest');
    else if (manifest.assets.find(asset => asset?.assetId === id)?.requiredForRelease !== true) fail(id, 'required asset cannot disable requiredForRelease');
  }
  for (const asset of manifest.assets) if (asset?.requiredForRelease && !requirements.includes(asset.assetId)) fail(asset.assetId, 'required release asset absent from requiredAssetIds');
  return errors;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), fileFlag = args.indexOf('--manifest');
  const manifestPath = fileFlag >= 0 ? args[fileFlag + 1] : 'references/assets/manifest.v3.json';
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    const errors = validateManifest(manifest, process.cwd(), { release: args.includes('--release') });
    if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
    else console.log(`Asset metadata valid: ${manifest.assets.length} entries; ${manifest.assets.filter(a => a.approvalStatus === 'approved').length} approved. Runtime visual quality is not verified.`);
  } catch (error) { console.error(`Asset validation failed: ${error.message}`); process.exitCode = 1; }
}
