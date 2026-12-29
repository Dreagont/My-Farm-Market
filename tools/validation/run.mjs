import {spawnSync} from 'node:child_process'
import {existsSync} from 'node:fs'
import {join} from 'node:path'
import {audit,tsv} from './audit.mjs'
import {load,expect,master,root} from './model.mjs'
import {progress,inspect} from './progress.mjs'
import {render} from './render.mjs'
import {sync,verify} from './check.mjs'
function external(args) {
 const result=spawnSync(process.execPath,args,{cwd:root,encoding:'utf8'})
 expect(result.status===0,'Integration validator failed: node '+args.join(' ')+'\n'+result.stdout+result.stderr)
 process.stdout.write(result.stdout)
}
function main([action='check',arg,...extra]) {
 expect(!extra.length,'Unexpected arguments')
 const m=load(),db=progress(),report=inspect(m,db)
 if(action==='audit') return console.log(tsv(audit(m,db)))
 if(action==='trace') {
  const hit=/^([MG]):L?(\d+)$/.exec(arg??'');expect(hit,'Dùng trace M:42 hoặc G:68')
  const n=Number(hit[2]),file=hit[1]==='M'?master:'MY_FARM_MARKET_GDD.md'
  const section=m.groups.find(s=>s.file===file&&s.start<=n&&s.end>=n);expect(section,'Dòng ngoài tài liệu')
  const row=audit(m,db).find(x=>x.ref===hit[1]+':L'+n)
  console.log(row.target,section.title,'\n'+row.source,'\nOwners:',row.owners,'\nChecks:',row.checks)
  return
 }
 if(action==='context') {
  const t=m.tasks.get(arg);expect(t,'Dùng context với Task ID như P17.03')
  const p=m.phases.get(t.phase)
  console.log(p.title,'·',db.tasks[t.id].status,report.todo.includes(t.id)?'· eligible':'· check prerequisites')
  console.log('Read docs/phases/'+p.id+'/{OVERVIEW,TASKS,ACCEPTANCE,TEST_PLAN,REVIEW_CHECKLIST}.md and '+t.source)
  if(!['P00','P01'].includes(p.id)) console.log('WEB',m.data.version,m.data.webScope.gate,m.data.webScope.contract)
  console.log('Phase gates:',p.deps.map(id=>id+' '+db.phases[id].status).join(', ')||'none')
  console.log('Task dependencies:',t.deps.map(id=>id+' '+db.tasks[id].status).join(', ')||'none')
  for(const [title,value] of [['Intent',t.designIntent],['Experience',t.expectedExperience],['Implementation',t.implementation],['Hard constraints',t.constraints.join('\n')],['Forbidden shortcuts',t.forbidden.join('\n')],['Acceptance',t.acceptance],['CF-'+t.id,t.counterfactual],['Regression',t.regression.join(', ')],['Evidence',t.evidence.join('\n')]]) console.log('\n'+title+':\n'+value)
  return
 }
 if(action==='status') {
  console.log(report.summary,'\nCheckpoint:',db.checkpoint.task,db.checkpoint.identity,'\nNext:',db.checkpoint.next)
  console.log('Eligible:',report.todo.join(', ')||'none')
  for(const id of report.blocked) console.log(id,(db.tasks[id]??db.phases[id]).reason)
  return
 }
 expect(['check','docs-check','sync'].includes(action),'Supported: check, docs-check, sync, status, context, trace, audit')
 const pages=render(m,db,report)
 if(action==='sync') sync(pages)
 const counts=verify(m,db,pages),rows=audit(m,db)
 console.log('OK',m.phases.size,'phases,',m.tasks.size,'tasks,',m.tests.size,'Test IDs,',m.fixtures.size,'Fixture IDs,',m.data.requirements.length,'V3 requirements.')
 console.log('Checked',counts.files,'Markdown files,',counts.links,'internal links,',rows.length,'current source lines and',pages.size,'generated pages.')
 console.log(report.summary,'Documentation/tool verification only; not runtime gameplay, visual QA or performance.')
 if(action==='check') {
  for(const file of ['tools/economy/run.mjs','tools/assets/validate-manifest.mjs','tools/assets/validate-layout.mjs']) expect(existsSync(join(root,file)),'Missing integrated validator '+file)
  external(['tools/economy/run.mjs','check'])
  external(['tools/assets/validate-manifest.mjs'])
  external(['tools/assets/validate-layout.mjs'])
 }
}
try {main(process.argv.slice(2))} catch(error) {console.error('LỖI:',error.message);process.exitCode=1}
