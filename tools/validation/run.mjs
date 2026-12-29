import { audit, tsv } from './audit.mjs'
import { load, expect, master } from './model.mjs'
import { progress, inspect } from './progress.mjs'
import { render } from './render.mjs'
import { sync, verify } from './check.mjs'

function main([action='check',arg]) {
  const m=load(), db=progress(), report=inspect(m,db)
  const {phases,tasks,tests,fixtures,groups,mp,gd}=m
  if(action==='audit') return console.log(tsv(audit(m,db)))
  if (action==='trace') {
    const hit=/^([MG]):L?(\d+)$/.exec(arg)
    expect(hit,'Dùng trace M:1580 hoặc trace G:68')
    const n=Number(hit[2]), plan=hit[1]==='M'
    const s=groups.find(x=>(x.file===master)===plan && x.start<=n && x.end>=n)
    expect(s,'Dòng ngoài tài liệu')
    const row=audit(m,db).find(x=>x.ref===hit[1]+':L'+n)
    console.log(s.file+'#L'+n,s.title,'→',s.guide?.file??'docs/phases/'+s.key+'/OVERVIEW.md')
    console.log((plan?mp:gd)[n-1])
    console.log(row.key,row.target,row.owners,row.status,row.checks,row.method)
    if(tasks.has(row.key)) console.log(tasks.get(row.key).probe)
    return
  }
  if(action==='context') {
    const t=tasks.get(arg)
    expect(t,'Dùng context với một Task ID gốc, ví dụ P07.06')
    const p=phases.get(t.phase), s=m.sections.get(t.key)
    console.log(p.title,db.tasks[t.id].status,report.todo.includes(t.id)?'· đủ điều kiện làm':'· chỉ tra cứu, kiểm tra cổng trước khi làm')
    console.log('Đọc docs/phases/'+p.id+'/{OVERVIEW,TASKS,ACCEPTANCE,TEST_PLAN,REVIEW_CHECKLIST}.md và',s.guide.file)
    console.log('Phụ thuộc',p.deps.concat(t.deps).map(id=>id+' '+(db.phases[id]??db.tasks[id]).status).join(', ')||'không')
    console.log(p.flow,p.save,p.ui,p.perf)
    console.log(t.line,'\nCF-'+t.id,t.probe)
    console.log('Nguồn',master+'#L'+s.start+'-L'+s.end,'\n'+mp.slice(s.start-1,s.end).join('\n'))
    for(const id of t.checks) console.log(tests.get(id)?.line??'Xem §'+id+' tại L'+m.sections.get(id).start)
    return
  }
  if (action==='status') {
    console.log(report.summary)
    console.log('Checkpoint',db.checkpoint.task,db.checkpoint.identity,'\n'+db.checkpoint.next)
    console.log('Có thể làm',report.todo.join(', ')||'—')
    for(const id of report.blocked) console.log(id,(db.phases[id]??db.tasks[id]).reason)
    return
  }
  expect(['check','sync'].includes(action),'Lệnh hỗ trợ: check, sync, status, trace, context, audit')
  const pages=render(m,db,report)
  if(action==='sync') sync(pages)
  const counts=verify(m,db,pages)
  const rows=audit(m,db)
  console.log('Truy vết',rows.length,'dòng riêng biệt gồm',rows.filter(x=>x.kind==='table').length,'dòng bảng và',rows.filter(x=>x.kind==='code').length,'dòng khối mã.')
  console.log('OK',phases.size,'phase,',tasks.size,'task,',tests.size,'Test ID,',fixtures.size,'Fixture ID,',groups.length,'mục.')
  console.log('Nguồn',mp.length,'dòng Master Plan +',gd.length,'dòng GDD. Kiểm',counts.files,'Markdown và',counts.links,'liên kết nội bộ.')
  console.log(report.summary,'Chỉ kiểm tài liệu và tiến độ.')
}

try { main(process.argv.slice(2)) }
catch (err) { console.error('LỖI:',err.message); process.exitCode=1 }
