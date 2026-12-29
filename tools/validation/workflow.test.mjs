import {test,before,after} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,mkdtempSync,mkdirSync,rmSync,cpSync,readdirSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {spawnSync} from 'node:child_process'
import {root,master,gdd,modelFile,economyFile,load,validateData,validateEconomyStages} from './model.mjs'
import {links,obsoleteAssumptions} from './check.mjs'
import {progress,inspect} from './progress.mjs'

const model=load(),temp=mkdtempSync(join(tmpdir(),'farm-v3-validation-'))
const ledger='docs/progress.json',beforeRun=readFileSync(join(root,ledger))
const path=file=>join(temp,file),read=file=>readFileSync(path(file),'utf8'),write=(file,value)=>writeFileSync(path(file),value)
const run=(...args)=>spawnSync(process.execPath,['tools/validation/run.mjs',...args],{cwd:temp,encoding:'utf8'})
const ok=(...args)=>{const result=run(...args);assert.equal(result.status,0,result.stderr);return result.stdout}
function rejectChange(file,change,pattern) {
 const original=read(file)
 try {
  const altered=change(original);assert.notEqual(altered,original,'Mutation was ineffective: '+file)
  write(file,altered);const result=run('docs-check')
  assert.equal(result.status,1,result.stdout);assert.match(result.stderr,pattern)
 } finally {write(file,original)}
}
const mutateModel=(change,pattern)=>rejectChange(modelFile,raw=>{const value=JSON.parse(raw);change(value);return JSON.stringify(value)},pattern)
const mutateProgress=(change,pattern)=>rejectChange(ledger,raw=>{const value=JSON.parse(raw);change(value);return JSON.stringify(value)},pattern)
const cloneData=()=>structuredClone(model.data)
const assertBadModel=(change,pattern)=>{const value=cloneData();change(value);assert.throws(()=>validateData(value),pattern)}
before(()=>{
 for(const entry of readdirSync(root,{withFileTypes:true})) {
  if(entry.isFile()&&/\.(md|html|json)$/.test(entry.name)||entry.isDirectory()&&['docs','references','tools','.agents'].includes(entry.name)) cpSync(join(root,entry.name),path(entry.name),{recursive:true})
 }
 for(const file of ['art/source/river.mjs','src/content/palettes.ts','art/source/README.md','art/export/README.md','tests/fixtures/README.md','tests/e2e/profile.spec.ts']) cpSync(join(root,file),path(file))
 mkdirSync(path('docs/evidence'),{recursive:true})
 write('docs/evidence/test.txt','Synthetic isolated validator fixture. This is not gameplay, visual approval or a live result.\n')
 writeFileSync(path('docs/evidence/test.png'),Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aG1sAAAAASUVORK5CYII=','base64'))
 ok('sync')
})
after(()=>{
 rmSync(temp,{recursive:true,force:true})
 assert.deepEqual(readFileSync(join(root,ledger)),beforeRun,'The real progress ledger must remain unchanged')
})
function blank() {
 const db=progress()
 for(const records of [db.phases,db.tasks]) for(const id of Object.keys(records)) records[id]={status:'PLANNED'}
 Object.assign(db.checkpoint,{phase:'P00',task:'P00.01',docs:['AGENTS.md'],next:'Inspect the actual checkout baseline for P00.01.'})
 return db
}
const evidenceRecord=id=>({status:'VERIFIED',evidence:{
 build:'isolated-structural-fixture',liveBuild:'isolated-structural-fixture',workflow:'synthetic fixture, no deployment',url:'https://example.invalid/',utc:'2026-12-29T00:00:00Z',review:'self-review',verdict:'PASS',files:['docs/evidence/test.txt','docs/evidence/test.png'],result:'Synthetic evidence-shape gate reached',
 publicationScope:['P03','P03.13'].includes(id)?'preview':'root',
 ...(model.tasks.get(id)?.requiresIndependentReview?{review:'independent',reviewer:'Synthetic isolated reviewer fixture',reviewScope:'Validator metadata only; no actual visual approval',reviewedBuild:'isolated-structural-fixture'}:{}),
 ...(id.includes('.')?{intent:'Synthetic contract check',checks:'CF-'+id+' passed',counterfactual:'Isolated mutation produced the required rejection',regression:'Structural fixture repeated',save:'No runtime save used',visual:'inspected',observations:'One-pixel structural fixture only; not a visual quality review'}:{scope:'Synthetic phase gate',smoke:['Load isolated fixture','Validate evidence fields','Read status output'],automated:'Structural checks executed',manual:'Synthetic metadata only',save:'No runtime save used',balance:'No balance change',gaps:'Not gameplay or live evidence',next:'Continue isolated workflow test'})
}})
function prepare(db,id) {
 const completed=new Set()
 function phase(phaseId) {
  if(completed.has(phaseId)) return
  const p=model.phases.get(phaseId)
  for(const dep of p.deps) phase(dep)
  db.phases[phaseId]={status:'IN_PROGRESS'}
  for(const t of p.rows) task(t.id)
  db.phases[phaseId]=evidenceRecord(phaseId);completed.add(phaseId)
 }
 function task(taskId) {
  if(['VERIFIED','DEPLOYED'].includes(db.tasks[taskId].status)) return
  const t=model.tasks.get(taskId)
  for(const dep of model.phases.get(t.phase).deps) phase(dep)
  for(const dep of t.deps) task(dep)
  if(db.phases[t.phase].status==='PLANNED') db.phases[t.phase]={status:'IN_PROGRESS'}
  db.tasks[taskId]=evidenceRecord(taskId)
 }
 const target=model.tasks.get(id)
 for(const dep of model.phases.get(target.phase).deps) phase(dep)
 db.phases[target.phase]={status:'IN_PROGRESS'}
 for(const dep of target.deps) task(dep)
 db.tasks[id]={status:'IN_PROGRESS'}
 Object.assign(db.checkpoint,{phase:target.phase,task:id,next:'Continue '+id+' from the recorded authoritative boundary.'})
}
function withLedger(db,fn) {
 const original=read(ledger)
 try {write(ledger,JSON.stringify(db));ok('sync');fn()} finally {write(ledger,original);ok('sync')}
}

test('clean start, complete legacy mapping and dependency-inserted milestones',()=>{
 ok('docs-check')
 assert.equal(model.phases.size,20);assert.equal(model.tasks.size,268)
 assert.equal(model.data.legacyIds.length,208)
 for(const id of model.data.legacyIds) assert.ok(model.tasks.has(id),id)
 assert.equal(model.data.legacyTestIds.length,89);assert.equal(model.data.legacyFixtureIds.length,29)
 assert.equal(inspect(model,blank()).todo[0],'P00.01')
 assert.match(ok('context','P17.03'),/atomic|commit|transaction/i)
 assert.equal(run('context','P99.99').status,1)
 assert.equal(run('trace','M:999999').status,1)
 for(const [early,later] of [['P15','P02'],['P16','P04'],['P17','P08'],['P18','P10'],['P19','P13']]) assert.ok(model.phases.get(later).deps.includes(early))
})
test('resume a real task ID mid-phase and expose independent work when blocked',()=>{
 const db=blank();prepare(db,'P07.06')
 withLedger(db,()=>{
  assert.match(ok('status'),/Tiếp theo P07\.06/)
  assert.match(ok('context','P07.06'),/P07\.05 VERIFIED/)
  db.tasks['P07.06']={status:'BLOCKED',reason:'Missing adapter in isolated scenario',retry:'Restore the fixture adapter'}
  write(ledger,JSON.stringify(db));assert.match(ok('status'),/P07\.07/)
 })
})
test('resume before and after expansion and after map switching keeps explicit context',()=>{
 for(const id of ['P17.03','P17.06','P18.03','P18.09']) {
  const db=blank();prepare(db,id)
  withLedger(db,()=>{
   assert.match(ok('status'),new RegExp('Tiếp theo '+id.replace('.','\\.')))
   const context=ok('context',id)
   assert.match(context,/migration|map|stage|expansion|Map|state/i)
   assert.match(context,/Evidence/)
  })
 }
})
test('reject obsolete single-map and obsolete balance assumptions',()=>{
 assert.throws(()=>obsoleteAssumptions('docs/test.md','một farm 6 × 6, mở từ 2 đến 36 ô'),/Outdated/)
 assert.throws(()=>obsoleteAssumptions('docs/test.md','all three maps are rendered simultaneously'),/Outdated/)
 for(const statement of ['Plot có ID `plot:r:c` với r,c từ 0 đến 5.','Một worker mô phỏng đủ 36 ô.','Stage 2 capacity=12','Stage 3 totalCapacity=36']) assert.throws(()=>obsoleteAssumptions('docs/test.md',statement),/Outdated namespace\/worker\/stage/)
 assert.doesNotThrow(()=>obsoleteAssumptions('docs/test.md','Legacy V2 migration: Plot có ID `plot:r:c` is mapped to a map-qualified key.'))
 assert.doesNotThrow(()=>obsoleteAssumptions('docs/history/V2.md','Một worker mô phỏng đủ 36 ô.'))

 rejectChange('AGENTS.md',text=>text+'\nThe game uses one fixed farm for the entire progression.\n',/Outdated single-map/)
})
test('reject conflicting capacities, missing stages and invalid map dependencies',()=>{
 assertBadModel(d=>d.stages[0].sharedPlots=36,/Conflicting plot capacities/)
 assertBadModel(d=>d.stages[2].cropPlots=72,/Conflicting plot capacities/)
 assertBadModel(d=>d.stages.splice(1,1),/Missing business stages/)
 assertBadModel(d=>d.stages[0].maps.push('ranch'),/Invalid map dependencies/)
 assertBadModel(d=>d.maps.find(m=>m.id==='market').production=true,/separate footprint/)
 assertBadModel(d=>d.maps.find(m=>m.id==='ranch').availableFrom=1,/Invalid map dependency registry/)
 assertBadModel(d=>d.stages[0].storeTiers=[7,8,9],/Invalid business stage tier/)
 assertBadModel(d=>d.stages[0].stateId='stage1',/Invalid persistent business stage ID/)
 assertBadModel(d=>d.legacyTestIds.pop(),/Legacy 89 test/)
 assertBadModel(d=>d.requirements[26].id='V3-01',/Missing or duplicate V3 request IDs/)
 const balance=JSON.parse(read(economyFile))
 assert.doesNotThrow(()=>validateEconomyStages(model.data,balance))
 const altered=structuredClone(balance);altered.stages[1].homeCapacity=12
 assert.throws(()=>validateEconomyStages(model.data,altered),/Conflicting economy\/model plot capacities/)
 mutateModel(d=>d.stages[2].storeTiers=[7,8,9],/Invalid business stage tier/)

})
test('reject every omitted migration field and invalid ranch ownership grant',()=>{
 for(const key of model.data.migration.required) assertBadModel(d=>d.migration.required=d.migration.required.filter(x=>x!==key),new RegExp('Missing migration requirement '+key))
 for(const key of model.data.migration.preserve) assertBadModel(d=>d.migration.preserve=d.migration.preserve.filter(x=>x!==key),new RegExp('Missing migration preservation '+key))
 assertBadModel(d=>d.migration.landPolicy.ranchGrant='6',/Migration land ownership invalid/)
 assertBadModel(d=>d.migration.landPolicy.homeOwnership='reset',/Migration land ownership invalid/)
})
test('reject missing visual requirements and missing early visual dependencies',()=>{
 assertBadModel(d=>d.visual.presets.pop(),/Missing visual graphics preset/)
 assertBadModel(d=>d.visual.tilePixels=32,/Missing visual pixel/)
 assertBadModel(d=>d.visual.references.pop(),/Missing visual approved references/)
 assertBadModel(d=>d.phases.find(p=>p.id==='P04').deps=['P03'],/Missing milestone dependency/)
 for(const id of ['P15','P16','P17','P18','P19']) assertBadModel(d=>d.phases.find(p=>p.id===id).deps=[],/Missing milestone prerequisite/)
 assertBadModel(d=>d.tasks.find(t=>t.id==='P16.12').requiresIndependentReview=false,/Missing independent visual-slice gate/)
 assertBadModel(d=>d.tasks.find(t=>t.id==='P03.13').publicationEvidenceScope='root',/Missing preview\/root publication scope/)
})
test('reject duplicate, missing and dangling task definitions',()=>{
 assertBadModel(d=>d.tasks.push(structuredClone(d.tasks[0])),/Trùng định nghĩa task/)
 assertBadModel(d=>d.tasks=d.tasks.filter(t=>t.id!=='P00.01'),/Thiếu task V2/)
 assertBadModel(d=>d.requirements[0].tasks.push('P99.99'),/Missing task reference/)
 assertBadModel(d=>d.v3FixtureIds.pop(),/Missing or duplicate V3 fixture manifest/)
 assertBadModel(d=>d.phases[0].codes.push('F99_UNKNOWN'),/Unknown phase fixture/)
 rejectChange('docs/testing/V3_TEST_CASES.md',text=>text.replace(/\| `F55_MAP_SWITCH_RACE` \|[^\n]*\n/,''),/Missing V3 fixture F55_MAP_SWITCH_RACE/)
 rejectChange('docs/phases/P03/TASKS.md',text=>text+'\n### P03.07 · duplicate\n',/Trùng định nghĩa task/)
 rejectChange('docs/phases/P03/TASKS.md',text=>text.replace('### P03.07','### absent'),/Thiếu task/)
})
test('reject dependency cycles and invalid phase ordering without weakening gates',()=>{
 assertBadModel(d=>d.tasks.find(t=>t.id==='P00.01').deps=['P00.01'],/Cycle/)
 assertBadModel(d=>d.phases.find(p=>p.id==='P15').deps=['P02'],/dependency order|Cycle/)
 assertBadModel(d=>d.tasks.find(t=>t.id==='P00.01').deps=['P18.12'],/Cycle/)
 assertBadModel(d=>d.tasks.find(t=>t.id==='P00.01').deps=['P99.99'],/Dependency không tồn tại/)
})
test('reject missing acceptance, counterfactuals, constraints and evidence fields',()=>{
 for(const field of ['designIntent','expectedExperience','implementation','acceptance','counterfactual']) assertBadModel(d=>delete d.tasks[0][field],new RegExp('thiếu '+field))
 for(const field of ['constraints','forbidden','regression','evidence']) assertBadModel(d=>d.tasks[0][field]=[],new RegExp('thiếu '+field))
 rejectChange('docs/phases/P03/TASKS.md',text=>text.replace('**Acceptance criteria:**','**Removed field:**'),/missing acceptance\/quality field/)
})
test('reject unsupported VERIFIED and missing, negative or fake-image evidence',()=>{
 mutateProgress(db=>{Object.assign(db,blank());db.phases.P00.status='IN_PROGRESS';db.tasks['P00.01']={status:'VERIFIED'}},/thiếu evidence/)
 const db=blank();prepare(db,'P15.12');db.tasks['P15.12']=evidenceRecord('P15.12');db.tasks['P15.12'].evidence.files=['docs/evidence/test.txt'];db.tasks['P15.12'].evidence.visual='na: not inspected'
 mutateProgress(value=>Object.assign(value,db),/thiếu ảnh/)
 db.tasks['P15.12'].evidence.visual='inspected';db.tasks['P15.12'].evidence.files.push('docs/evidence/absent.png')
 mutateProgress(value=>Object.assign(value,db),/không tìm thấy file/)
 write('docs/evidence/fake.png','not an image');db.tasks['P15.12'].evidence.files=['docs/evidence/test.txt','docs/evidence/fake.png']
 mutateProgress(value=>Object.assign(value,db),/invalid image evidence/)
 db.tasks['P15.12']=evidenceRecord('P15.12');db.tasks['P15.12'].evidence.result='FAIL'
 mutateProgress(value=>Object.assign(value,db),/chưa đạt/)
 const reviewDb=blank();prepare(reviewDb,'P16.12');reviewDb.tasks['P16.12']=evidenceRecord('P16.12')
 reviewDb.tasks['P16.12'].evidence.review='self-review'
 mutateProgress(value=>Object.assign(value,reviewDb),/requires independent review/)
 reviewDb.tasks['P16.12']=evidenceRecord('P16.12');reviewDb.tasks['P16.12'].evidence.reviewedBuild='other-build'
 mutateProgress(value=>Object.assign(value,reviewDb),/independent review build mismatch/)
 reviewDb.tasks['P16.12']=evidenceRecord('P16.12');delete reviewDb.tasks['P16.12'].evidence.reviewer
 mutateProgress(value=>Object.assign(value,reviewDb),/thiếu reviewer/)
 const previewDb=blank();prepare(previewDb,'P03.13');previewDb.tasks['P03.13']=evidenceRecord('P03.13');previewDb.tasks['P03.13'].evidence.publicationScope='root'
 mutateProgress(value=>Object.assign(value,previewDb),/publication scope must be preview/)

})
test('reject premature phase closure, checkpoint and hiding independent work',()=>{
 for(const [change,pattern] of [
  [db=>db.phases.P00.status='VERIFIED',/còn task/],
  [db=>Object.assign(db.checkpoint,{phase:'P18',task:'P18.03'}),/vượt cổng/],
  [db=>db.phases.P00={status:'BLOCKED',reason:'Fixture blocker',retry:'Restore fixture'},/việc độc lập/],
  [db=>{db.phases.P00.status='IN_PROGRESS';db.tasks['P00.02'].status='IN_PROGRESS'},/dependency/]
 ]) mutateProgress(db=>{Object.assign(db,blank());change(db)},pattern)
})
test('reject broken links, anchors and current-source ranges',()=>{
 for(const target of ['docs/absent-file.md','AGENTS.md#absent-anchor',master+'#L1-L999999']) rejectChange('AGENTS.md',text=>text+'\n[invalid]('+target+')\n',/liên kết hỏng/)
 assert.equal(links(new Map([['A.md','```md\n[example](absent.md)\n```\n']])),0)
})
test('reject stale generated files and same-line source edits; generation is idempotent',()=>{
 rejectChange('docs/progress.md',text=>text+'drift\n',/lệch nguồn/)
 rejectChange('docs/phases/P03/TASKS.md',text=>text.replace('Counterfactual tests','Counterfeit tests'),/missing acceptance\/quality field/)
 rejectChange(gdd,text=>text.replace('My Farm Market','My Farm Market altered'),/lệch nguồn/)
 const first=read('docs/REQUIREMENTS_TRACEABILITY.md');ok('sync');assert.equal(read('docs/REQUIREMENTS_TRACEABILITY.md'),first)
})
test('critical skill forward checks follow migration and visual-review methods on adverse fixtures',()=>{
 const migration=read('.agents/skills/save-and-migration-validation/SKILL.md')
 assert.match(migration,/before, during and after/);assert.match(migration,/max\(6, occupiedPenCells\)/)
 assertBadModel(d=>d.migration.required=d.migration.required.filter(x=>x!=='atomicCommit'),/Missing migration requirement atomicCommit/)
 assertBadModel(d=>d.migration.landPolicy.ranchGrant='6',/Migration land ownership invalid/)
 const visual=read('.agents/skills/visual-quality-review/SKILL.md');assert.match(visual,/Open the actual evidence/)
 rejectChange('.agents/skills/gameplay-design-review/SKILL.md',text=>text.replace('## Workflow','## Removed method'),/Incomplete skill/)
 rejectChange('.agents/skills/economy-simulation/SKILL.md',text=>text.replace('name: economy-simulation','name: unrelated'),/Invalid skill frontmatter/)
})
test('counterfactual review rejects a money timer despite a correct first sale',()=>{
 // Fixed observations exercise a review predicate, not the unimplemented game.
 const conserved=(start,rows)=>rows.every(row=>row.coins===40*row.sold&&row.sold+row.left===start&&row.left>=0)
 assert.equal(conserved(1,[{coins:40,sold:1,left:0},{coins:40,sold:1,left:0}]),true)
 assert.equal(conserved(1,[{coins:40,sold:1,left:0},{coins:80,sold:1,left:0}]),false)
 assert.equal(conserved(0,[{coins:40,sold:0,left:0}]),false)
})

test('WEB 3.1 keeps desktop and English scope in remaining tasks and test sources',()=>{
 assertBadModel(d=>d.webScope.locale='vi-VN',/Invalid WEB/)
 assertBadModel(d=>d.webScope.input.push('touch'),/Invalid WEB/)
 assertBadModel(d=>d.tasks.find(t=>t.id==='P02.07').evidence.push('Require mobile capture'),/Retired WEB requirement P02.07/)
 assertBadModel(d=>d.phases.find(p=>p.id==='P14').perf='Require phone benchmarks',/Retired WEB requirement P14/)
 assertBadModel(d=>d.tasks.find(t=>t.id==='P15.10').tests.pop(),/Missing English acceptance/)
 rejectChange('docs/testing/VISUAL_QA.md',s=>s.replace('Resize 1920×1080','Require tablet and resize 1920×1080'),/Retired WEB requirement VIS-V3-12/)
 assert.match(ok('context','P15.01'),/English only.*Desktop PC browser only/)
})

test('amendment rejects lost gates, retired direct purchases and coordinate shortcuts',()=>{
 for(const [owner,mutate,pattern] of [
  ['P04.07',t=>t.regression=t.regression.filter(id=>id!=='CHEST-02'),/Missing amendment gate/],
  ['P02.08',t=>t.tests=t.tests.filter(id=>id!=='MAP-ZOOM-01'),/Missing amendment gate/],
  ['P03.03',t=>t.implementation+=' through BuySeed',/Retired acquisition/],
  ['P02.01',t=>t.implementation+=' on pitch8',/Retired acquisition/]
 ]){
  const copy=structuredClone(model.data)
  mutate(copy.tasks.find(t=>t.id===owner))
  assert.throws(()=>validateData(copy),pattern)
 }
})
