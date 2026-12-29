import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const validRect = r => Array.isArray(r) && r.length === 4 && r.every(Number.isInteger) && r[2] > 0 && r[3] > 0;
const contains = (outer, inner) => validRect(outer) && validRect(inner) && inner[0] >= outer[0] && inner[1] >= outer[1] && inner[0] + inner[2] <= outer[0] + outer[2] && inner[1] + inner[3] <= outer[1] + outer[3];
const overlap = (a, b) => a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];

// Flood the fully occupied specification, with a two-tile-wide walker.
// Coordinates can vary by save. Only the explicit graph grants land access.
export function district(layout, kind, variant) {
  const p=layout.parcels
  if(kind==='ranch')return p.ranch
  const v=p.variants[variant]
  return {origins:{...p.home.origins,...v.replace},links:[...p.familyLinks,...p.home.links,v.extraLink]}
}
function validateFarm(layout, kind, variant, family, fail){
  const p=layout.parcels, ranch=kind==='ranch'
  const area=ranch?layout.ranch:layout.farmHome
  const [w,h]=family?[64,56]:[96,80]
  const {origins,links}=district(layout,kind,variant)
  const ids=Array.from({length:36},(_,i)=>Math.floor(i/6)+':'+i%6)
  const keys=family?ids.filter(id=>+id[0]<3&&+id[2]<4):ids
  if(Object.keys(origins).length!==36||ids.some(k=>!Array.isArray(origins[k])||origins[k].length!==2)){
    fail('Missing or extra stable plot ID');return
  }
  const edges=family?p.familyLinks:links
  const seen=new Set(['0:0']),unique=new Set()
  for(const [a,b] of edges){
    const key=[a,b].sort().join('/')
    if(!keys.includes(a)||!keys.includes(b)||a===b||unique.has(key))fail('Invalid unlock edge '+key)
    unique.add(key)
  }
  for(const id of seen)for(const [a,b] of edges){
    if(a===id)seen.add(b)
    if(b===id)seen.add(a)
  }
  if(keys.some(id=>!seen.has(id)))fail('Disconnected unlock graph')
  if(ranch)for(const [i,id] of ids.entries()){
    const prior=ids.slice(0,i)
    if(i&&!edges.some(([a,b])=>a===id&&prior.includes(b)||b===id&&prior.includes(a)))fail('Disconnected ranch grant prefix')
  }
  const plots=keys.map(k=>[...origins[k],...p.footprint])
  const services=ranch?[area.animalShop,area.feedSilo,area.remoteDepot,area.research,area.pond]:
    [area.storeServiceLot,area.processingArea,area.warehouse,area.mega,area.crane,...Object.values(family?area.shops:area.expandedShops)]
  const blocks=[...plots,...services]
  const glades=ranch?p.ranchGlades:p.homeGlades
  const blocked=new Set()
  for(let i=0;i<blocks.length;i++){
    const rect=blocks[i]
    if(!contains([0,0,w,h],rect)){fail('Farm footprint outside stage bounds');return}
    if(overlap(rect,area.river)||overlap(rect,area.bridge)||glades.some(g=>overlap(rect,g)))fail('Footprint overlaps river, bridge or scenic reserve '+rect)
    for(const previous of blocks.slice(0,i))if(overlap(previous,rect))fail('Farm footprint overlap '+rect)
    const [x,y,r,t]=rect
    for(let j=x;j<x+r;j++)for(let k=y;k<y+t;k++)blocked.add(j+w*k)
  }
  for(let y=0;y<h;y++)for(let x=area.river[0];x<area.river[0]+area.river[2];x++){
    if(!contains(area.bridge,[x,y,1,1]))blocked.add(x+w*y)
  }
  const free=(x,y)=>x>=0&&y>=0&&x+2<=w&&y+2<=h&&[0,1,w,w+1].every(i=>!blocked.has(x+w*y+i))
  const todo=[],reached=new Set()
  const visit=(x,y)=>{
    const id=x+w*y
    if(!reached.has(id)&&free(x,y)){reached.add(id);todo.push([x,y])}
  }
  visit(...area.spawn)
  for(const [x,y] of todo){visit(x+1,y);visit(x-1,y);visit(x,y+1);visit(x,y-1)}
  const targets=plots.map(([x,y])=>[x+2,y+6])
  if(!ranch)targets.push(area.gate,[6,45],[6,24],[6,32],[15,12],[30,12])
  for(const [x,y,r,t] of (ranch?services:services.slice(5)))targets.push([x+Math.floor(r/2),y+t])
  targets.push([area.bridge[0]+area.bridge[2]-2,area.bridge[1]])
  for(const [x,y] of targets)if(!reached.has(x+w*y))fail(kind+' '+variant+' unreachable two-tile endpoint '+[x,y])
}

/** Static specification checks, not a replacement for runtime collision/path tests. */
export function validateLayout(layout) {
  const errors = [];
  const fail = message => errors.push(message);
  if (layout?.schemaVersion !== 3 || layout?.tileSize !== 16) fail('V3 layout requires schema3 and tile16');
  const p=layout?.parcels
  if(!p||p.version!==2||JSON.stringify(p.footprint)!=='[6,6]'||layout.plotGrid||Object.keys(p.variants).join()!=='willow,orchard'){
    fail('Expected authored parcels v2 and both variants');return errors
  }
  for(const name of Object.keys(p.variants)){
    const v=p.variants[name]
    if(Object.keys(v.replace).some(id=>+id[0]<3&&+id[2]<4))fail('Cannot move a Family ID')
    validateFarm(layout,'home',name,true,fail)
    validateFarm(layout,'home',name,false,fail)
  }
  if(!Object.keys(p.variants.orchard.replace).length)fail('Missing authored variation')
  validateFarm(layout,'ranch','fixed',false,fail)
  const stages = layout.stages ?? [];
  for (let i = 0; i < 3; i++) {
    const stage = stages[i];
    if (!stage || stage.id !== i + 1 || stage.productionCapacity !== [12, 36, 72][i]) fail(`Stage${i + 1}: wrong production capacity`);
  }
  if (stages[2]?.cropCapacity !== 36 || stages[2]?.animalCapacity !== 36) fail('Stage3 must have separate36crop and36animal capacities');
  const eligible = stages[0];
  if (!eligible || JSON.stringify(eligible.eligibleRows) !== '[0,1,2]' || JSON.stringify(eligible.eligibleColumns) !== '[0,1,2,3]') fail('Stage1 must expose the first4columns by first3rows');
  for (const stage of stages) {
    const expectedIds = stage.id === 1 ? ['farm_home'] : stage.id === 2 ? ['farm_home', 'market'] : ['farm_home', 'market', 'ranch'];
    if (JSON.stringify(stage.maps?.map(m => m.id)) !== JSON.stringify(expectedIds)) fail(`Stage${stage.id}: invalid map dependency/order`);
    for (const map of stage.maps ?? []) {
      const expectedSize = map.id === 'market' ? [128,112] : map.id === 'farm_home' && stage.id === 1 ? [64,56] : [96,80];
      if (JSON.stringify(map.size) !== JSON.stringify(expectedSize)) fail(`${map.id}: invalid stage${stage.id} dimensions`);
    }
  }
  const regions = [
    ['home processors', layout.farmHome?.processingArea, layout.farmHome?.processorBays, 12],
    ['home warehouses', layout.farmHome?.warehouse, layout.farmHome?.auxiliaryWarehouseBays, 2],
    ['market processors', layout.market?.processing, layout.market?.processorBays, 36],
    ['market warehouses', layout.market?.warehouse, layout.market?.auxiliaryWarehouseBays, 36]
  ];
  const bayIds = new Set();
  for (const [name, region, bays, count] of regions) {
    if (bays?.length !== count) { fail(`${name}: expected${count} bays`); continue; }
    for (let i = 0; i < bays.length; i++) {
      const b = bays[i];
      if (!contains(region,b.rect)) fail(`${b.id}: bay outside parent area`);
      if (bayIds.has(b.id)) fail(`${b.id}: duplicate bay ID`);
      bayIds.add(b.id);
      for (let j = 0; j < i; j++) if (overlap(b.rect,bays[j].rect)) fail(`${b.id}: bay overlaps${bays[j].id}`);
    }
  }
  for (const [key, rect] of Object.entries(layout.farmHome ?? {})) if (['storeServiceLot','processingArea','warehouse','mega','crane','bridge'].includes(key) && !contains([0,0,64,56],rect)) fail(`home.${key}: outside Family bounds`);
  for (const [key, rect] of Object.entries(layout.market ?? {})) if (['warehouse','processing','export','parking','road'].includes(key) && !contains([0,0,128,112],rect)) fail(`market.${key}: outside bounds`);
  const expectedShelves = [1,2,4,8,12,20,32,48,72], expectedLanes = [1,1,1,2,3,4,6,8,12], expectedCaps = [10,30,100,600,2000,8000,30000,100000,300000];
  if (layout.tiers?.length !== 9) fail('Nine store tiers required');
  for (const t of layout.tiers ?? []) {
    const index = t.tier - 1;
    if (index < 0 || index > 8 || layout.tiers.filter(other => other.tier === t.tier).length !== 1) { fail('Store tier IDs must be unique1..9'); continue; }
    if (t.shelfCount !== expectedShelves[index] || t.checkoutLanes !== expectedLanes[index] || t.shelfTotalCapacity !== expectedCaps[index]) fail(`Tier${t.tier}: capacity mismatch`);
    if (t.tier < 4) {
      const expectedSize = [[4,3],[8,5],[14,8]][index];
      if (JSON.stringify(t.outerSize) !== JSON.stringify(expectedSize)) fail(`Tier${t.tier}: invalid family footprint`);
      const [w,h] = expectedSize;
      if (t.floorMode !== 'open_front_stall' || JSON.stringify(t.homeOrigin) !== '[8,4]') fail(`Tier${t.tier}: invalid family store placement`);
      if (t.shelfFixtures?.length !== t.shelfCount || t.checkoutFixtures?.length !== 1) { fail(`Tier${t.tier}: missing family fixtures`); continue; }
      const fixtures = [...t.shelfFixtures,...t.checkoutFixtures];
      const blocked = new Set();
      for (let i=0;i<fixtures.length;i++) {
        const f=fixtures[i];
        if(!contains([0,0,w,h],f.localRect)) fail(`${f.id}: family fixture outside footprint`);
        for(let j=0;j<i;j++) if(overlap(f.localRect,fixtures[j].localRect)) fail(`${f.id}: family fixture overlap`);
        const [x,y,fw,fh]=f.localRect;
        for(let cy=y;cy<y+fh;cy++) for(let cx=x;cx<x+fw;cx++) blocked.add(`${cx},${cy}`);
      }
      const queue=t.checkoutFixtures[0].externalQueueRect;
      if(!contains([8,12,14,4],queue) || JSON.stringify(queue.slice(2))!=='[2,4]') fail(`Tier${t.tier}: family queue must fit reserved public forecourt`);
      const start=t.entranceLocal, todo=[start], reached=new Set([start.join(',')]);
      if(blocked.has(start.join(','))) fail(`Tier${t.tier}: blocked family entrance`);
      for(let k=0;k<todo.length;k++) {
        const [x,y]=todo[k];
        for(const [nx,ny] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]) {
          const key=`${nx},${ny}`;
          if(nx<0||nx>=w||ny<0||ny>=h||blocked.has(key)||reached.has(key)) continue;
          reached.add(key);todo.push([nx,ny]);
        }
      }
      for(const shelf of t.shelfFixtures) if(!reached.has(`${shelf.localRect[0]},${shelf.localRect[1]+shelf.localRect[3]}`)) fail(`${shelf.id}: inaccessible family shelf`);
      const counter=t.checkoutFixtures[0].localRect;
      if(!reached.has(`${counter[0]},${counter[1]+counter[3]}`)) fail(`Tier${t.tier}: inaccessible family counter`);
      if(!contains(layout.farmHome.storeServiceLot,[...t.homeOrigin,w,h])) fail(`Tier${t.tier}: exceeds family service lot`);
      continue;
    }
    const [w,h] = t.outerSize ?? [];
    if (!Number.isInteger(w) || !Number.isInteger(h)) { fail(`Tier${t.tier}: invalid dimensions`); continue; }
    if (JSON.stringify(t.retailInteriorSize) !== JSON.stringify([w-4,h-6])) fail(`Tier${t.tier}: invalid interior dimensions`);
    if (JSON.stringify(t.outerSize) !== JSON.stringify([[18,16],[26,20],[34,26],[46,32],[62,40],[78,48]][t.tier-4])) fail(`Tier${t.tier}: wrong canonical outer footprint`);
    if (t.shelfFixtures?.length !== t.shelfCount || t.checkoutFixtures?.length !== t.checkoutLanes) { fail(`Tier${t.tier}: missing fixture templates`); continue; }
    const fixtures = [...t.shelfFixtures,...t.checkoutFixtures];
    for (let i = 0; i < fixtures.length; i++) {
      const f = fixtures[i];
      if (!contains([2,2,w-4,h-2],f.localRect)) fail(`${f.id}: fixture outside floor`);
      for (let j = 0; j < i; j++) if (overlap(f.localRect,fixtures[j].localRect)) fail(`${f.id}: fixture overlap`);
    }
    for (const shelf of t.shelfFixtures) for (const lane of t.checkoutFixtures) if (overlap(shelf.localRect,lane.queueRect)) fail(`${shelf.id}: blocks reserved checkout queue`);
    for (let i=0;i<t.checkoutFixtures.length;i++) {
      const lane=t.checkoutFixtures[i];
      if (!contains([2,2,w-4,h-2],lane.queueRect) || JSON.stringify(lane.queueRect.slice(2)) !== '[2,4]') fail(`${lane.id}: invalid queue region`);
      for(let j=0;j<i;j++) if(overlap(lane.queueRect,t.checkoutFixtures[j].queueRect)) fail(`${lane.id}: overlapping queue regions`);
    }
    const blocked = new Set();
    for (const f of fixtures) { const [x,y,fw,fh] = f.localRect; for(let cy=y;cy<y+fh;cy++) for(let cx=x;cx<x+fw;cx++) blocked.add(`${cx},${cy}`); }
    const start = [Math.floor(w/2),h-1], todo=[start], reached=new Set([start.join(',')]);
    for (let k=0;k<todo.length;k++) {
      const [x,y]=todo[k];
      for (const [nx,ny] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]) {
        const id=`${nx},${ny}`;
        if(nx<2||nx>=w-2||ny<2||ny>=h||blocked.has(id)||reached.has(id)) continue;
        reached.add(id);todo.push([nx,ny]);
      }
    }
    for (const shelf of t.shelfFixtures) if(!reached.has(`${shelf.localRect[0]},${shelf.localRect[1]+1}`)) fail(`${shelf.id}: no entrance-to-shelf route`);
    for (const lane of t.checkoutFixtures) if(!reached.has(`${lane.localRect[0]},${lane.localRect[1]-1}`)) fail(`${lane.id}: no entrance-to-queue route`);
    // Erode free floor by a 2x2 walker to prove a continuous two-tile aisle.
    const wideFree = (x,y) => x>=2 && x+2<=w-2 && y>=2 && y+2<=h && !blocked.has(`${x},${y}`) && !blocked.has(`${x+1},${y}`) && !blocked.has(`${x},${y+1}`) && !blocked.has(`${x+1},${y+1}`);
    const wideStart=[Math.min(w-4,Math.floor(w/2)),h-2], wideTodo=[wideStart], wideReached=new Set([wideStart.join(',')]);
    if(!wideFree(...wideStart)) fail(`Tier${t.tier}: blocked two-tile entrance`);
    for(let k=0;k<wideTodo.length;k++) {
      const [x,y]=wideTodo[k];
      for(const [nx,ny] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]) {
        const key=`${nx},${ny}`;
        if(!wideFree(nx,ny)||wideReached.has(key)) continue;
        wideReached.add(key);wideTodo.push([nx,ny]);
      }
    }
    for(const shelf of t.shelfFixtures) if(!wideReached.has(`${shelf.localRect[0]},${shelf.localRect[1]+1}`)) fail(`${shelf.id}: lacks a two-tile shelf access route`);
    for(const lane of t.checkoutFixtures) if(!wideReached.has(`${lane.localRect[0]},${lane.localRect[1]-2}`)) fail(`${lane.id}: lacks a two-tile queue access route`);
    const storeRect=[8,16,w,h];
    for (const key of ['warehouse','processing','export','parking','road']) if(overlap(storeRect,layout.market[key])) fail(`Tier${t.tier}: store overlaps${key}`);
  }
  return errors;
}

if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  try {
    const file=process.argv[2]??'docs/design/world-layout.v3.json';
    const errors=validateLayout(JSON.parse(fs.readFileSync(file,'utf8')));
    if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
    else console.log('V3 layout valid: stage capacities, bounds, service bays, retail fixture/queue separation and template reachability. Runtime navigation not yet verified.');
  }catch(error){console.error(`Layout validation failed: ${error.message}`);process.exitCode=1;}
}
