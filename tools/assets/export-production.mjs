import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import {production,sheets} from '../../art/source/p07.mjs';
import {fingerprint} from './validate-manifest.mjs';
const file='references/assets/manifest.v3.json';
const manifest=JSON.parse(fs.readFileSync(file));
const proof='docs/evidence/p07/native.png';
const page=new PNG({width:480,height:168});
page.data.fill(0);
let icon=0;
for(const id of production){
 const a=manifest.assets.find(e=>e.assetId===id);
 const {sheet,group,width,height}=sheets.get(id);
 if([width,height].join()!==a.frameDimensions.join())throw Error(id);
 const prior=a.review;
 const evidence='docs/evidence/p07/art.md';
 Object.assign(a,{sourcePath:'art/source/p07.mjs',atlasGroup:group,nativeResolution:[sheet.width,sheet.height],licenseOrigin:{type:'original',owner:'My Farm Market project',license:'Original project artwork for My Farm Market',evidence}});
 fs.mkdirSync(path.dirname(a.exportPath),{recursive:true});
 fs.writeFileSync(a.exportPath,PNG.sync.write(sheet));
 if(!prior||prior.digest!==fingerprint(a)){delete a.review;a.approvalStatus='in_review';}
 const x=a.category==='ui'?24*icon++:id.includes('strawberry')?144:0;
 const y=a.category==='animal'?48:a.category==='building'?72:a.category==='ui'?0:24;
 PNG.bitblt(sheet,page,0,0,sheet.width,sheet.height,x,y);
}
fs.writeFileSync(proof,PNG.sync.write(page));
fs.writeFileSync(file,JSON.stringify(manifest,null,2)+'\n');
