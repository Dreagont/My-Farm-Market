import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, rmSync, cpSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { spawnSync } from 'node:child_process'
import { root, master, gdd, load } from './model.mjs'
import { links } from './check.mjs'
import { progress, inspect } from './progress.mjs'

const model=load()
const temp=mkdtempSync(join(tmpdir(),'farm-workflow-'))
const ledger='docs/progress.json'
const beforeRun=readFileSync(join(root,ledger))
const file=f=>join(temp,f)
const read=f=>readFileSync(file(f),'utf8')
const write=(f,v)=>writeFileSync(file(f),v)
const run=(...args)=>spawnSync(process.execPath,['tools/validation/run.mjs',...args],{cwd:temp,encoding:'utf8'})
function ok(...args) {
  const result=run(...args)
  assert.equal(result.status,0,result.stderr)
  return result.stdout
}
function rejectChange(f,change,pattern) {
  const original=read(f)
  try {
    const altered=change(original)
    assert.notEqual(altered,original,'Fixture mutation ineffective '+f)
    write(f,altered)
    const result=run('check')
    assert.equal(result.status,1)
    assert.match(result.stderr,pattern)
  } finally { write(f,original) }
}
const rejectProgress=(fn,pattern)=>rejectChange(ledger,raw=>{
  const db=JSON.parse(raw)
  fn(db)
  return JSON.stringify(db)
},pattern)

before(()=>{
  for (const path of [master,gdd,'index.html','docs','references','tools/validation','AGENTS.md','START_HERE.md','MASTER_EXECUTION_PROMPT.md','RESUME_PROMPT.md']) {
    cpSync(join(root,path),file(path),{recursive:true})
  }
  mkdirSync(file('docs/evidence'),{recursive:true})
  write('docs/evidence/test.txt','Synthetic structural test only, not a game result.')
  // Placeholder file for the path validator in the isolated fixture, never a visual review.
  write('docs/evidence/path-only.png','synthetic path fixture')
})
after(()=>{
  rmSync(temp,{recursive:true,force:true})
  assert.deepEqual(readFileSync(join(root,ledger)),beforeRun)
})

// Always start scenarios from a separate clean state even after real progress changes.
function blank() {
  const db=progress()
  for (const map of [db.phases,db.tasks]) for (const id of Object.keys(map)) map[id]={status:'PLANNED'}
  Object.assign(db.checkpoint,{phase:'P00',task:'P00.01',docs:['AGENTS.md'],next:'Đọc baseline từ checkout thử.'})
  return db
}
const record=id=>({status:'VERIFIED', evidence:{
  build:'isolated-fixture',liveBuild:'isolated-fixture',workflow:'test fixture',url:'https://example.invalid/',utc:'2026-12-29T00:00:00Z',review:'self-review',verdict:'PASS',
  files:['docs/evidence/test.txt','docs/evidence/path-only.png'],result:'Synthetic gate reached',
  ... (id.includes('.') ? {intent:'Synthetic action',checks:'CF-'+id+' passed',counterfactual:'Synthetic comparison',regression:'Fixture repeated',save:'No runtime',visual:'inspected',observations:'Structural test only'}
    : {scope:'Synthetic stage',smoke:['load fixture','validate fields','check status'],automated:'Checked structure',manual:'Fixture data',save:'No runtime',balance:'No change',gaps:'Simulation only',next:'Advance test'})
}})
test('baseline repo validates and a clean start selects P00.01',()=>{
  ok('check')
  const db=blank()
  assert.equal(inspect(model,db).todo[0],'P00.01')
  assert.match(ok('context','P00.01'),/docs\/baseline\.md/)
  assert.match(ok('trace','G:68'),/LUCKY_HARVEST/)
  assert.match(ok('trace','M:2986'),/P07\.06/)
  assert.equal(run('context','P99.99').status,1)
  assert.equal(run('trace','M:3740').status,1)
})
test('rebuild views and resume at P07.06 after five accepted P07 tasks',()=>{
  const original=read(ledger)
  try {
    const db=blank()
    for (const p of model.phases.values()) {
      if (p.id>'P07') break
      db.phases[p.id]=p.id==='P07'?{status:'IN_PROGRESS'}:record(p.id)
      for(const t of p.rows) if(t.id<'P07.06') db.tasks[t.id]=record(t.id)
    }
    db.tasks['P07.06']={status:'IN_PROGRESS'}
    Object.assign(db.checkpoint,{phase:'P07',task:'P07.06',next:'Thử kho đầy rồi nhận lại một juice.'})
    write(ledger,JSON.stringify(db))
    ok('sync')
    assert.match(ok('status'),/Tiếp theo P07\.06/)
    assert.match(ok('context','P07.06'),/P07\.05 VERIFIED/)
    assert.match(read('docs/progress.md'),/một juice/)
    assert.match(read('docs/PHASE_STATUS.md'),/5\/16/)
    db.tasks['P07.06']={status:'BLOCKED',reason:'Missing adapter',retry:'Restore adapter'}
    write(ledger,JSON.stringify(db))
    assert.match(ok('status'),/Tiếp theo P07\.07/)
    for (const t of model.phases.get('P07').rows) db.tasks[t.id]=record(t.id)
    write(ledger,JSON.stringify(db))
    assert.match(ok('status'),/Tiếp theo P07 \(review và đóng phase\)/)
  } finally {
    write(ledger,original)
    ok('sync')
  }
})
test('P03.07 review rejects a timer which matches the first 40 coins',()=>{
  // Supplied observations, no farming, sales code or environment simulated here.
  const good=[{t:5,coins:40,sold:1,left:0},{t:10,coins:40,sold:1,left:0}]
  const bad=[good[0],{t:10,coins:80,sold:1,left:0}]
  const audit=(start,log)=>log.every(x=>x.coins===40*x.sold && x.sold+x.left===start && x.left>=0)
  assert.equal(good[0].coins,bad[0].coins)
  assert.ok(audit(1,good))
  assert.equal(audit(1,bad),false)
  assert.equal(audit(0,[{t:5,coins:40,sold:0,left:0}]),false)
})
test('reject missing proof, negative outcome, missing screenshot and unverified live',()=>{
  const mutate=(item)=>db=>{Object.assign(db,blank());db.phases.P00.status='IN_PROGRESS';db.tasks['P00.01']=item}
  rejectProgress(mutate({status:'VERIFIED'}),/thiếu evidence/)
  const item=record('P00.01')
  item.evidence.result='FAIL'
  rejectProgress(mutate(item),/chưa đạt/)
  item.evidence.result='Fixture valid'
  item.evidence.files.pop()
  rejectProgress(mutate(item),/thiếu ảnh/)
  item.evidence.visual='na: no visual change'
  item.status='DEPLOYED'
  delete item.evidence.url
  rejectProgress(mutate(item),/thiếu url/)
  item.evidence.files=['docs/evidence/absent.txt']
  rejectProgress(mutate(item),/không tìm thấy file/)
})
test('reject unearned phase, premature checkpoint, hidden independent work and bad dependencies',()=>{
  for (const [change,re] of [
    [db=>db.phases.P00.status='VERIFIED',/còn task/],
    [db=>Object.assign(db.checkpoint,{phase:'P14',task:'P14.15'}),/vượt cổng/],
    [db=>db.phases.P00={status:'BLOCKED',reason:'No permission',retry:'Read scope'},/việc độc lập/],
    [db=>{ db.phases.P00.status='IN_PROGRESS';db.tasks['P00.02'].status='IN_PROGRESS' },/dependency/],
    [db=>delete db.tasks['P14.15'],/P14.15/],
    [db=>delete db.phases.P12,/P12/]
  ]) rejectProgress(db=>{Object.assign(db,blank());change(db)},re)
  const f='tools/validation/phases.txt'
  rejectChange(f,s=>s.replace('P02|P01|','P02|P99|'),/Dependency/)
  rejectChange(f,s=>s.replace('P02|P01|','P02|P03|'),/Cycle/)
  rejectChange(f,s=>s.replace('P03|P01,P02|','P03|P02|'),/dependency khác/)
  rejectChange('tools/validation/tasks.txt',s=>s.replace('- 0.4 12.2','2 0.4 12.2'),/Cycle/)
})
test('missing and duplicate Task IDs, changed evidence and stale output fail',()=>{
  const f='docs/phases/P03/TASKS.md'
  rejectChange(f,s=>s.replace('### P03.07','### absent'),/Thiếu task/)
  rejectChange(f,s=>s+'\n### P03.07 · duplicate',/Trùng định nghĩa/)
  rejectChange(f,s=>s.replace('4 món bán hết trả 160','4 món bán hết trả 999'),/Sai nội dung/)
  rejectChange('docs/progress.md',s=>s+'drift',/lệch nguồn/)
  rejectChange(ledger,s=>s.replace('"tasks":','"tasks":{"P00.01":{},"P00.01":{}}, "old":'),/Trùng định nghĩa/)
})
test('broken local target, anchor, range, missing coverage, drift of both sources',()=>{
  for(const target of ['docs/no-such.md','AGENTS.md#fake-anchor',master+'#L3700-L4000']) {
    rejectChange('AGENTS.md',s=>s+'\n[bad]('+target+')',/liên kết hỏng/)
  }
  assert.equal(links(new Map([['A.md','~~~md\n[demo](missing.md)\n~~~\n']])),0)
  rejectChange('docs/REQUIREMENTS_TRACEABILITY.md',s=>s.replace('#L1-L10)', '#L1-L9)'),/Khoảng nguồn thiếu/)
  rejectChange('tools/validation/routes.txt',s=>s.replace('6.3 6.4','6.3'),/Chưa map/)
  for(const source of [master,gdd]) rejectChange(source,s=>s.replace('My Farm Market','Altered source'),/khác mốc/)
})
