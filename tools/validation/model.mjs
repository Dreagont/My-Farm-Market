import { readFileSync, existsSync } from 'node:fs'
import {createHash} from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

export const root = fileURLToPath(new URL('../../', import.meta.url))
export const master = 'MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md'
export const gdd = 'MY_FARM_MARKET_GDD.md'
export const modelFile = 'tools/validation/v3-model.json'
export const economyFile = 'docs/economy/web-balance-v3.json'
export const read = path => readFileSync(join(root,path),'utf8').replaceAll('\r\n','\n')
export const expect = (ok,message) => { if (!ok) throw Error(message) }
export const uniq = list => [...new Set(list)]
const filled = value => typeof value === 'string' && value.trim().length > 8 && !/^(TODO|TBD|placeholder)$/i.test(value.trim())

export function graph(nodes) {
  const seen=new Set(), visiting=new Set()
  function visit(id) {
    expect(nodes.has(id),'Dependency không tồn tại '+id)
    expect(!visiting.has(id),'Cycle '+[...visiting,id].join(' → '))
    if(seen.has(id)) return
    visiting.add(id)
    for(const dep of nodes.get(id).deps) visit(dep)
    visiting.delete(id);seen.add(id)
  }
  for(const id of nodes.keys()) visit(id)
}

function sections(lines,file) {
  const out=[];let fence=null
  lines.forEach((line,index)=>{
    const marker=line.match(/^\s*(~~~|```)/)?.[1]
    if(marker && (!fence || marker===fence)) { fence=fence?null:marker;return }
    if(fence || !/^#+ /.test(line)) return
    const title=line.replace(/^#+ /,'')
    const numeric=title.match(/^(\d+(?:\.\d+)*)\. /)?.[1]
    const key=file===master?(numeric??'M:L'+(index+1)):'G:L'+(index+1)
    if(out.length) out.at(-1).end=index
    out.push({key,title,start:index+1,end:lines.length,file})
  })
  expect(!fence && out[0]?.start===1,'Mục hoặc code fence không hợp lệ '+file)
  return out
}

function tableCases(file,accept) {
  if(!existsSync(join(root,file))) return []
  return read(file).trimEnd().split('\n').flatMap((line,index)=>{
    const id=line.match(/^\|\s*`([A-Z][A-Z0-9_-]+)`\s*\|/)?.[1]
    if(!id || !accept(id)) return []
    return [{id,line,at:index+1,file,source:file,gate:uniq(line.match(/P\d\d/g)??[])}]
  })
}

// Historical P00/P01 evidence is outside the remaining WEB contract.
function checkWebScope(id,text) {
  const retired=/\b(mobile|touch|touchscreen|joystick|pinch|swipe|tablet|phone|iphone|android|tap|vietnamese)\b|điện thoại|cảm ứng|di động|một tay|ngón tay|tiếng Việt|360\s*[×x]\s*800|390\s*[×x]\s*844/iu
  expect(!retired.test(text),'Retired WEB requirement '+id)
}

export function validateData(data) {
  expect(data.version==='3.1.1','V3 model version không hợp lệ')
  const unique=(list,kind)=>{
    const map=new Map()
    for(const item of list) { expect(!map.has(item.id),'Trùng định nghĩa '+kind+' '+item.id);map.set(item.id,item) }
    return map
  }
  const phases=unique(data.phases,'phase'),tasks=unique(data.tasks,'task')
  expect(data.phaseOrder.length===phases.size && new Set(data.phaseOrder).size===phases.size,'Phase order thiếu hoặc trùng')
  for(const id of data.phaseOrder) expect(phases.has(id),'Phase order sai '+id)
  for(const id of data.legacyIds) expect(tasks.has(id),'Thiếu task V2 '+id)
  expect(data.legacyIds.length===208 && new Set(data.legacyIds).size===208,'Legacy 208 task mapping thiếu hoặc trùng')
  expect(data.legacyTestIds.length===89 && new Set(data.legacyTestIds).size===89,'Legacy 89 test mapping thiếu hoặc trùng')
  expect(data.legacyFixtureIds.length===29 && new Set(data.legacyFixtureIds).size===29,'Legacy 29 fixture mapping thiếu hoặc trùng')
  expect(data.v3TestIds?.length===77 && new Set(data.v3TestIds).size===77,'Missing or duplicate V3 test manifest')
  expect(data.v3FixtureIds?.length===8 && new Set(data.v3FixtureIds).size===8,'Missing or duplicate V3 fixture manifest')
  for(const p of phases.values()) {
    expect(/^P\d\d$/.test(p.id),'Phase ID không hợp lệ '+p.id)
    expect(Array.isArray(p.tasks)&&p.tasks.length,'Phase không có task '+p.id)
    for(const id of p.tasks) expect(tasks.get(id)?.phase===p.id,'Phase/task mapping sai '+id)
    for(const id of p.codes??[]) expect([...data.legacyFixtureIds,...data.v3FixtureIds].includes(id),'Unknown phase fixture '+p.id+' '+id)
    for(const dep of p.deps) expect(data.phaseOrder.indexOf(dep)<data.phaseOrder.indexOf(p.id),'Invalid map/phase dependency order '+p.id+' → '+dep)
    for(const field of ['intent','experience','flow','save','ui','perf']) expect(filled(p[field]),p.id+' thiếu '+field)
  }
  graph(phases)
  const combined=new Map()
  for(const p of phases.values()) combined.set('gate:'+p.id,{deps:p.tasks})
  for(const t of tasks.values()) {
    expect(/^P\d\d\.\d\d$/.test(t.id) && t.id.startsWith(t.phase+'.'),'Task ID/phase sai '+t.id)
    expect(phases.get(t.phase)?.tasks.includes(t.id),t.id+' không được phase sở hữu')
    for(const field of ['designIntent','expectedExperience','implementation','acceptance','counterfactual','source','mappingReason']) expect(filled(t[field]),t.id+' thiếu '+field)
    for(const field of ['constraints','forbidden','tests','regression','evidence']) expect(Array.isArray(t[field])&&t[field].length && t[field].every(x=>typeof x==='string' && x.trim()),t.id+' thiếu '+field)
    expect(typeof t.requiresVisual==='boolean',t.id+' thiếu requiresVisual')
    expect(typeof t.requiresIndependentReview==='boolean',t.id+' thiếu requiresIndependentReview')
    expect(['retained','updated','split','new'].includes(t.legacyStatus),t.id+' thiếu mapping V2→V3')
    for(const dep of t.deps) expect(tasks.has(dep),'Dependency không tồn tại '+dep)
    combined.set(t.id,{deps:[...t.deps,...phases.get(t.phase).deps.map(p=>'gate:'+p)]})
  }
  graph(combined)
  const expected=[{id:1,sharedPlots:12,cropPlots:0,animalPlots:0,totalPlots:12,maps:['farm_home']},{id:2,sharedPlots:36,cropPlots:0,animalPlots:0,totalPlots:36,maps:['farm_home','market']},{id:3,sharedPlots:0,cropPlots:36,animalPlots:36,totalPlots:72,maps:['farm_home','market','ranch']}]
  expect(data.stages?.length===3,'Missing business stages')
  for(const e of expected) {
    const s=data.stages.find(x=>x.id===e.id)
    expect(s,'Missing business stage '+e.id)
    expect(s.stateId===['family','growing','empire'][e.id-1],'Invalid persistent business stage ID '+e.id)
    for(const field of ['sharedPlots','cropPlots','animalPlots','totalPlots']) expect(s[field]===e[field],'Conflicting plot capacities stage'+e.id+' '+field)
    expect(s.maps.join()===e.maps.join(),'Invalid map dependencies stage'+e.id)
    expect(s.homeKind===['family','mixed','crop'][e.id-1] && s.storeTiers.join()===[[1,2,3],[4,5,6],[6,7,8,9]][e.id-1].join(),'Invalid business stage tier/kind '+e.id)
  }
  expect(data.maps?.length===3 && data.maps.some(x=>x.id==='market'&&x.production===false),'Supermarket must have separate footprint, not production plots')
  const mapIds=data.maps.map(x=>x.id)
  expect(new Set(mapIds).size===3 && ['farm_home','market','ranch'].every(id=>mapIds.includes(id)),'Invalid map registry IDs')
  for(const [id,from,production,kinds] of [['farm_home',1,true,['family','mixed','crop']],['market',2,false,['supermarket']],['ranch',3,true,['animal']]]) {
    const map=data.maps.find(x=>x.id===id)
    expect(map.availableFrom===from && map.production===production && map.kinds.join()===kinds.join(),'Invalid map dependency registry '+id)
  }
  const required=['stableEntityIds','stableProductionIds','preview','deterministicPlacement','capacityValidation','atomicCommit','idempotency','backup','recovery','saveRevision','crashProtection','reloadProtection','multiTabProtection']
  for(const key of required) expect(data.migration?.required.includes(key),'Missing migration requirement '+key)
  const preservation=['money','inventory','crops','animals','buildings','upgradeLevels','productionProgress','pendingOutputs','lockedItems','rareItems','mutationRecords','collection','employees','orders','exportContracts','research','automationSettings','buffs','quests','statistics','achievements']
  for(const key of preservation) expect(data.migration?.preserve.includes(key),'Missing migration preservation '+key)
  expect(data.migration.landPolicy.homeOwnership==='preserve' && data.migration.landPolicy.ranchGrant==='max(6,occupiedPenCells)' && data.migration.landPolicy.ranchMinimumOwned===6 && data.migration.landPolicy.ranchMaximum===36,'Migration land ownership invalid')
  expect(data.visual?.tilePixels===16 && data.visual.camera==='orthographic-top-down','Missing visual pixel/camera requirement')
  expect(data.visual.presets.join()==='Low,Medium,High,Ultra','Missing visual graphics preset')
  expect(data.visual.references?.join()==='references/approved/ART_STYLE_MASTER.png,references/approved/FARM_ENDGAME_REFERENCE.png','Missing visual approved references')
  for(const [id,after,before] of [['P15','P01','P02'],['P16','P03','P04'],['P17','P07','P08'],['P18','P09','P10'],['P19','P12','P13']]) {
    expect(phases.has(id)&&phases.get(before).deps.includes(id),'Missing milestone dependency '+id+' → '+before)
    expect(phases.get(id).deps.includes(after),'Missing milestone prerequisite '+id+' ← '+after)
  }
  expect(tasks.get('P16.12')?.requiresIndependentReview===true,'Missing independent visual-slice gate P16.12')
  expect(tasks.get('P03.13')?.publicationEvidenceScope==='preview'&&phases.get('P03')?.publicationEvidenceScope==='preview'&&tasks.get('P16.12')?.publicationEvidenceScope==='root','Missing preview/root publication scope')
  expect(data.skills?.length===12 && new Set(data.skills).size===12,'Missing project-local skills')
  expect(data.requirements?.length>=31,'Missing V3 request traceability requirements')
  const requirementIds=data.requirements.map(r=>r.id)
  expect(new Set(requirementIds).size===requirementIds.length && Array.from({length:31},(_,i)=>'V3-'+String(i+1).padStart(2,'0')).every(id=>requirementIds.includes(id)),'Missing or duplicate V3 request IDs')
  for(const r of data.requirements) {
    expect(r.tasks?.length && r.documents?.length && filled(r.acceptance),'Missing requirement mapping '+r.id)
    for(const id of r.tasks) expect(tasks.has(id),'Missing task reference '+r.id+' '+id)
  }
  const scope=data.webScope
  expect(scope?.platform==='desktop-pc-browser' && scope.input?.join()==='keyboard,mouse' &&
    scope.language==='en' && scope.locale==='en-US' && scope.contract==='docs/design/UI_DESIGN_SYSTEM.md' &&
    scope.gate?.includes('English only') && scope.gate.includes('Desktop PC browser only'), 'Invalid WEB 3.1 scope')
  for(const item of [...data.tasks,...data.phases,...data.requirements,scope]) {
    if(!['P00','P01'].includes(item.phase??item.id)) checkWebScope(item.id??'webScope',JSON.stringify(item))
  }
  for(const [id,owners] of [['COPY-EN-01',['P15.10','P16.12','P14.05']],['COPY-EN-02',['P02.10','P08.14','P13.11','P14.01']]]) {
    expect(data.v3TestIds.includes(id) && owners.every(owner=>tasks.get(owner)?.tests.includes(id) &&
      tasks.get(owner).regression.includes(id)), 'Missing English acceptance '+id)
  }
  for(const [id,owner,requirement] of [
    ['CHEST-01','P03.03','V3-30'],['CHEST-02','P04.07','V3-30'],['CHEST-03','P07.08','V3-30'],
    ['CHEST-04','P13.12','V3-30'],['CHEST-05','P18.01','V3-30'],
    ['MAP-BEDS-01','P02.01','V3-31'],['MAP-ZOOM-01','P02.08','V3-31']
  ]){
    const task=tasks.get(owner), r=data.requirements.find(x=>x.id===requirement)
    expect(data.v3TestIds.includes(id)&&task.tests.includes(id)&&task.regression.includes(id)&&r.tasks.includes(owner),'Missing amendment gate '+id)
  }
  for(const t of tasks.values())if(!['P00','P01','P15'].includes(t.phase)){
    expect(!/BuySeed|autoBuySeeds|seed inventory|seedPrice|gieo lại 10|first sow miễn phí|Rescue sow|pitch8|adjacency 4 cạnh/i.test(JSON.stringify(t)),'Retired acquisition or layout '+t.id)
  }
  return {phases,tasks}
}

export function validateEconomyStages(data,economy) {
  expect(economy.stages?.length===3,'Missing economy business stages')
  for(const stage of data.stages) {
    const balance=economy.stages.find(s=>s.id===stage.stateId)
    expect(balance,'Missing economy business stage '+stage.id)
    const expected={homeCapacity:stage.sharedPlots||stage.cropPlots,ranchCapacity:stage.animalPlots,totalCapacity:stage.totalPlots}
    for(const [field,value] of Object.entries(expected)) expect(balance[field]===value,'Conflicting economy/model plot capacities stage'+stage.id+' '+field)
    expect(balance.maps.join()===stage.maps.join(),'Conflicting economy/model map dependencies stage'+stage.id)
    expect(balance.storeTiers.join()===[Math.min(...stage.storeTiers),Math.max(...stage.storeTiers)].join(),'Conflicting economy/model store tiers stage'+stage.id)
  }
  expect(economy.starting?.ownedProductionPlots===1,'Conflicting new-game plot ownership')
  expect(economy.land?.ranchExpansionMinimumGrant===data.migration.landPolicy.ranchMinimumOwned,'Conflicting ranch minimum ownership grant')
}

export function load() {
  const data=JSON.parse(read(modelFile));const raw=validateData(data)
  validateEconomyStages(data,JSON.parse(read(economyFile)))
  const mp=read(master).trimEnd().split('\n'),gd=read(gdd).trimEnd().split('\n')
  const groups=[...sections(mp,master),...sections(gd,gdd)]
  const bySection=new Map(groups.map(s=>[s.key,s]))
  expect(bySection.size===groups.length,'Trùng section nguồn')
  const tests=new Map(),fixtures=new Map()
  const masterRows=tableCases(master,id=>data.legacyTestIds.includes(id)||data.legacyFixtureIds.includes(id))
  for(const row of masterRows) {
    const section=groups.find(s=>s.file===master && row.at>=s.start && row.at<=s.end)?.key
    const isFixture=data.legacyFixtureIds.includes(row.id)
    if(!(isFixture?['4.14','11.2']:['11.3','11.4','11.5','11.9']).includes(section)) continue
    row.section=section
    const target=isFixture?fixtures:tests
    expect(!target.has(row.id),'Trùng định nghĩa test/fixture '+row.id);target.set(row.id,row)
  }
  for(const id of data.legacyTestIds) expect(tests.has(id),'Missing original test '+id)
  for(const id of data.legacyFixtureIds) expect(fixtures.has(id),'Missing original fixture '+id)
  for(const file of data.testSources) {
    for(const row of tableCases(file,id=>/^(CHEST-|COPY-EN-|MAP-|MIG-|SIM-MAP-|LOG-|VIS-V3-|PERF-V3-|F5\d_)/.test(id))) {
      const target=/^F5\d_/.test(row.id)?fixtures:tests
      expect(!target.has(row.id),'Trùng định nghĩa test/fixture '+row.id);target.set(row.id,row)
    }
  }
  for(const row of [...tests.values(),...fixtures.values()]) checkWebScope(row.id,row.line)
  for(const id of data.v3TestIds) expect(tests.has(id),'Missing V3 test '+id)
  for(const id of data.v3FixtureIds) expect(fixtures.has(id),'Missing V3 fixture '+id)
  const phases=new Map(data.phaseOrder.map(id=>{
    const p=raw.phases.get(id)
    return [id,{...p,rows:[],start:1,end:1,file:modelFile,key:id}]
  }))
  const tasks=new Map()
  for(const t of data.tasks) {
    for(const ref of [...t.tests,...t.regression]) expect(tests.has(ref)||bySection.has(ref),'Missing test reference '+t.id+' '+ref)
    const row={...t,file:t.source,at:1,key:t.sourceKey,action:t.implementation,accept:t.acceptance,checks:t.tests,probe:t.counterfactual,line:t.implementation}
    tasks.set(t.id,row);phases.get(t.phase).rows.push(row)
  }
  for(const p of phases.values()) {
    p.rows.sort((a,b)=>a.id.localeCompare(b.id));p.guides=uniq([...(p.guides??[]),...p.rows.map(t=>t.source)])
    for(const id of p.checks??[]) expect(tests.has(id)||bySection.has(id),'Unknown phase test '+p.id+' '+id)
    p.checks=uniq([...(p.checks??[]),...p.rows.flatMap(t=>t.tests),...[...tests.values()].filter(t=>t.gate.includes(p.id)||p.id==='P14').map(t=>t.id)])
    for(const id of p.codes??[]) expect(fixtures.has(id),'Unknown phase fixture '+p.id+' '+id)
    p.codes=uniq((p.codes??[]).concat([...fixtures.keys()].filter(id=>/^F5[0-5]_/.test(id)&&['P02','P17','P18','P10','P14'].includes(p.id))))
  }
  for(const t of tests.values()) expect([...phases.values()].some(p=>p.id!=='P14'&&p.checks.includes(t.id))||t.gate.includes('P14'),'Test thiếu phase '+t.id)
  const guides=uniq([...data.guides.map(g=>g.file),...data.requirements.flatMap(r=>r.documents),...data.tasks.map(t=>t.source)]).map(file=>({file,owners:uniq(data.tasks.filter(t=>t.source===file).map(t=>t.phase)),keys:[],range:'V3'}))
  const fingerprints=Object.fromEntries([master,gdd,modelFile,economyFile,...data.testSources].map(file=>[file,createHash('sha256').update(read(file)).digest('hex')]))
  return {data,mp,gd,groups,sections:bySection,phases,tasks,tests,fixtures,guides,fingerprints}
}
