import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateManifest } from './validate-manifest.mjs';
import { district, validateLayout } from './validate-layout.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'references/assets/manifest.v3.json'), 'utf8'));
const layout = JSON.parse(fs.readFileSync(path.join(root, 'docs/design/world-layout.v3.json'), 'utf8'));
const clone = value => structuredClone(value);

function rejectsManifest(name, mutate, pattern) {
  test(name, () => {
    const changed = clone(manifest);
    mutate(changed);
    assert.ok(validateManifest(changed, root).some(message => pattern.test(message)), 'mutation must be detected by its intended validation rule');
  });
}
function rejectsLayout(name, mutate, pattern) {
  test(name, () => {
    const changed = clone(layout);
    mutate(changed);
    assert.ok(validateLayout(changed).some(message => pattern.test(message)), 'mutation must be detected by its intended geometry rule');
  });
}

test('planned metadata is structurally valid without pretending assets are produced', () => {
  assert.deepEqual(validateManifest(manifest, root), []);
  // Pin the P06 set as well as the P07 additions. A swapped approval must
  // be caught even when it leaves the total unchanged.
  const prior = [
    'building.family_animal',
    'building.family_crane',
    'building.family_equipment',
    'building.family_mega',
    'building.family_seed',
    'building.family_warehouse',
    'building.store_t1.front',
    'building.store_t2.front',
    'building.store_t3.front',
    'character.avatar',
    'character.customer_hat',
    'character.customer_jacket',
    'crop.apple.growth',
    'crop.carrot.growth',
    'crop.corn.growth',
    'crop.potato.growth',
    'crop.tomato.growth',
    'environment.bush',
    'environment.fence_straight',
    'environment.flowers_pink',
    'environment.flowers_white',
    'environment.lantern',
    'environment.tree_oak',
    'fixture.warehouse_module',
    'fx.contact_shadow',
    'fx.glint',
    'fx.light_radial',
    'fx.ripple',
    'machine.juicer.body',
    'product.apple.icon',
    'product.apple_juice.icon',
    'product.carrot.icon',
    'product.corn.icon',
    'product.potato.icon',
    'product.tomato.icon',
    'terrain.bridge_deck',
    'terrain.bridge_rail',
    'terrain.dirt_edge',
    'terrain.dirt_path',
    'terrain.grass_base',
    'terrain.pasture_grass',
    'terrain.retail_floor',
    'terrain.riverbank_e',
    'terrain.riverbank_w',
    'terrain.soil_dry',
    'terrain.soil_wet',
    'terrain.stone_path',
    'terrain.water_deep',
    'terrain.water_shallow',
    'ui.coin',
    'ui.lock',
  ];
  const production = [
    'animal.chicken.body',
    'crop.strawberry.growth',
    'crop.wheat.growth',
    'pen.chicken.building',
    'product.bread.icon',
    'product.cheese.icon',
    'product.egg.icon',
    'product.honey.icon',
    'product.milk.icon',
    'product.strawberry.icon',
    'product.wheat.icon',
  ];
  assert.equal(prior.length, 51);
  assert.equal(production.length, 11);
  const approved = manifest.assets.filter(asset => asset.approvalStatus === 'approved');
  assert.deepEqual(approved.map(asset => asset.assetId).sort(), [...prior,...production].sort());
  assert.deepEqual(approved.filter(asset => asset.sourcePath === 'art/source/p07.mjs').map(asset => asset.assetId).sort(), production);
  assert.equal(manifest.assets.filter(asset => asset.approvalStatus === 'planned').length, 203 - production.length);
});
test('release mode rejects required assets still planned', () => {
  const errors = validateManifest(manifest, root, { release: true });
  assert.ok(errors.some(message => message.includes('release requires approved asset')));
});
rejectsManifest('duplicate asset ID', m => m.assets.push(clone(m.assets[0])), /duplicate assetId/);
rejectsManifest('missing asset ID', m => delete m.assets[0].assetId, /invalid assetId/);
rejectsManifest('missing required asset entry', m => m.assets.shift(), /required asset is missing/);
rejectsManifest('required asset cannot bypass release by disabling its flag', m => m.assets[0].requiredForRelease = false, /cannot disable requiredForRelease/);
rejectsManifest('missing mandatory crop state', m => { const a=m.assets.find(asset=>asset.assetId==='crop.carrot.growth'); a.animationStates=a.animationStates.filter(state=>state.name!=='ready'); }, /missing required animation state ready/);
rejectsManifest('null asset entry', m => m.assets[0] = null, /asset entry must be an object/);
rejectsManifest('unknown palette', m => m.assets[0].palette = 'unreviewed_neon', /unknown palette/);
rejectsManifest('incomplete palette registry', m => m.paletteIds.pop(), /paletteIds/);
rejectsManifest('source path traversal', m => m.assets[0].sourcePath = '../outside.aseprite', /safe repo-relative path/);
rejectsManifest('Windows absolute source path', m => m.assets[0].sourcePath = 'C:/outside.aseprite', /safe repo-relative path/);
rejectsManifest('invalid frame index', m => m.assets[0].animationStates[0].frames = [999999], /invalid frame indices/);
rejectsManifest('nondivisible sheet size', m => m.assets[0].nativeResolution[0] += 1, /not multiples/);
rejectsManifest('pivot outside frame', m => m.assets[0].pivot = [999,999], /pivot.*inside frame/);
rejectsManifest('visual bounds outside frame', m => m.assets[0].visualBounds[2] = 999, /visualBounds outside frame/);
rejectsManifest('missing produced source and export', m => m.assets[1].approvalStatus = 'draft', /produced (source|export) missing/);
rejectsManifest('approval without real review evidence', m => m.assets[1].approvalStatus = 'approved', /approved asset missing review|review.*existing repo file/);

test('real PNG fixture validates dimensions and fails corrupted dimensions/format', () => {
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'mfm-asset-fixture-'));
  try {
    // Real 1x1 PNG, created only in temporary test space; never a shipped or approved game asset.
    const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jO1kAAAAASUVORK5CYII=', 'base64');
    fs.writeFileSync(path.join(scratch, 'source.txt'), 'Synthetic validator fixture source; not game art.');
    fs.writeFileSync(path.join(scratch, 'pixel.png'), png);
    const sample = clone(manifest);
    sample.assets = [{ ...clone(manifest.assets[0]), sourcePath: 'source.txt', exportPath: 'pixel.png', nativeResolution: [1,1], frameDimensions: [1,1], pivot: [0,0], sortingAnchor: [0,0], visualBounds: [0,0,1,1], collisionFootprint: [0,0,0,0], animationStates: [{name:'idle',frames:[0],fps:1,loop:true}], approvalStatus:'draft' }];
    sample.requiredAssetIds=[sample.assets[0].assetId];
    assert.deepEqual(validateManifest(sample, scratch), []);
    sample.assets[0].nativeResolution = [2,1];
    assert.ok(validateManifest(sample, scratch).some(message => message.includes('PNG dimensions differ')));
    sample.assets[0].nativeResolution = [1,1];
    fs.writeFileSync(path.join(scratch, 'pixel.png'), 'not a PNG');
    assert.ok(validateManifest(sample, scratch).some(message => message.includes('complete PNG structure')));
  } finally { fs.rmSync(scratch, { recursive: true, force: true }); }
});

test('canonical layout passes all stage and nine-tier fixture checks', () => assert.deepEqual(validateLayout(layout), []));
rejectsLayout('wrong final production capacity', d => d.stages[2].productionCapacity = 36, /wrong production capacity/);
rejectsLayout('wrong first-stage eligibility origin', d => d.stages[0].eligibleColumns = [1,2,3,4], /first4columns/);
rejectsLayout('wrong expanded map dimensions', d => d.stages[1].maps[0].size = [64,56], /invalid stage2 dimensions|outside stage bounds/);
rejectsLayout('service bay outside parent facility', d => d.farmHome.processorBays[0].rect[0] = 100, /outside parent area/);
rejectsLayout('overlapping processor bays', d => d.market.processorBays[1].rect = clone(d.market.processorBays[0].rect), /bay overlaps/);
rejectsLayout('duplicate service bay identity', d => d.market.processorBays[1].id = d.market.processorBays[0].id, /duplicate bay ID/);
rejectsLayout('missing auxiliary warehouse bay', d => d.market.auxiliaryWarehouseBays.pop(), /expected36 bays/);
rejectsLayout('wrong retail stock capacity', d => d.tiers[8].shelfTotalCapacity = 100000, /capacity mismatch/);
rejectsLayout('family shelf outside tiny stall', d => d.tiers[0].shelfFixtures[0].localRect[0] = 3, /family fixture outside footprint/);
rejectsLayout('family counter blocks access', d => d.tiers[0].checkoutFixtures[0].localRect = [2,0,2,3], /inaccessible family counter/);
rejectsLayout('invalid family forecourt queue', d => d.tiers[0].checkoutFixtures[0].externalQueueRect = [18,12,2,6], /family queue must fit/);
rejectsLayout('shelf blocks reserved queue', d => { const t=d.tiers[3]; t.shelfFixtures[0].localRect=[...t.checkoutFixtures[0].queueRect.slice(0,2),2,1]; }, /blocks reserved checkout queue/);
rejectsLayout('fixture overlap', d => d.tiers[8].shelfFixtures[1].localRect=clone(d.tiers[8].shelfFixtures[0].localRect), /fixture overlap/);
rejectsLayout('narrow choke point cannot pass as two-tile aisle', d => { const t=d.tiers[3]; t.shelfFixtures[0].localRect=[2,t.outerSize[1]-3,t.outerSize[0]-5,1]; }, /lacks a two-tile|no entrance-to/);
rejectsLayout('canonical floor growth cannot exceed reserved lot', d => { d.tiers[8].outerSize=[100,90]; d.tiers[8].retailInteriorSize=[96,84]; }, /wrong canonical outer footprint|store overlaps/);

rejectsManifest('CF-P15.02 doubled avatar density', m => {
  const actor=m.assets.find(a=>a.assetId==='character.avatar');
  actor.frameDimensions=[32,48];
}, /character.avatar: incorrect native density/);
rejectsManifest('CF-P15.04 reject concept backdrop',m=> {
  m.assets[0].sourcePath='references/approved/ART_STYLE_MASTER.png';
},/unapproved runtime source/);
rejectsManifest('frame change invalidates native review',m=>{
  m.assets.find(a=>a.assetId==='crop.carrot.growth').animationStates[4].frames=[0];
},/stale review digest/);

test('CF-P15.01 reference provenance remains independent of layout and missing inputs stop review',async()=>{
  const {createHash}=await import('node:crypto');
  const dir=path.join(root,'references/approved');
  const {references}=JSON.parse(fs.readFileSync(path.join(dir,'provenance.json')));
  const verify=(read)=>references.map(ref=>{
    const bytes=read(path.join(dir,ref.file));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),ref.sha256);
    return ref.file;
  });
  assert.deepEqual(verify(fs.readFileSync),['ART_STYLE_MASTER.png','FARM_ENDGAME_REFERENCE.png']);
  assert.throws(()=>verify(file=>fs.readFileSync(file+'.absent')),/ENOENT.*ART_STYLE_MASTER/);
});

rejectsLayout('missing stable ID', d=>delete d.parcels.home.origins['0:0'], /stable plot ID/);
rejectsLayout('beds collide', d=>d.parcels.home.origins['2:0']=[11,26], /footprint overlap/);
rejectsLayout('river invasion', d=>d.parcels.home.origins['2:0']=[55,33], /river/);
rejectsLayout('service lot invasion', d=>d.parcels.home.origins['0:0']=[9,5], /footprint overlap/);
rejectsLayout('broken crossing', d=>d.farmHome.bridge=[56,26,8,1], /unreachable/);
rejectsLayout('disconnected ownership', d=>d.parcels.home.links=d.parcels.home.links.filter(e=>!e.includes('5:4')), /Disconnected/);
rejectsLayout('variant moves owned bed', d=>d.parcels.variants.orchard.replace['0:0']=[10,18], /Cannot move/);
rejectsLayout('blocked spawn', d=>d.ranch.spawn=[10,5], /unreachable/);

test('stable Family footprints, load/expand identity, distinct choices and fit-to-detail hit oracle',()=>{
  const a=district(layout,'home','willow'),b=district(layout,'home','orchard');
  assert.notDeepEqual(a,b);
  const family=new Set(layout.parcels.familyLinks.flat());
  assert.equal(family.size,12);
  for(const id of family)assert.deepEqual(a.origins[id],b.origins[id]);
  assert.deepEqual(layout.parcels.familyLinks.filter(e=>e.includes('0:0')),[['0:0','0:1'],['0:0','1:0']]);
  for(const map of [a,b,district(layout,'ranch')]){
    const loaded=JSON.parse(JSON.stringify(map));
    for(const [id,[x,y]] of Object.entries(map.origins)){
      for(const dpr of [1,1.25,1.5,2])for(const z of [Math.min(800/1536,560/1280),0.5,1,2,4]){
        const tx=400-(x+3)*16*z,ty=280-(y+3)*16*z;
        const inverse=(offset,pixel)=>(pixel/dpr-offset)/(16*z);
        const px=inverse(tx,400*dpr),py=inverse(ty,280*dpr);
        const hits=Object.entries(loaded.origins).filter(([, [u,v]])=>px>=u&&px<u+6&&py>=v&&py<v+6);
        assert.deepEqual(hits.map(([k])=>k),[id]);
      }
    }
  }
});
