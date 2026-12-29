import {master, expect, uniq} from './model.mjs'
import {techPhases} from './render.mjs'

const methods={
  '11.3':'So bất biến với trace state và ledger',
  '11.4':'Đối chiếu phân bổ, hợp đồng và quyền nhận',
  '11.5':'Replay qua reload và lỗi lưu',
  '11.9':'Thử trên trình duyệt với UI thật'
}

// An addressable row for every source line. Quoted prose is never reinterpreted as a task.
export function audit(m,db) {
  const byLine=new Map([...m.tasks.values(),...m.tests.values(),...m.fixtures.values()].map(x=>[x.at,x]))
  const rows=[]
  for(const s of m.groups) {
    const plan=s.file===master, content=plan?m.mp:m.gd
    let fence
    for(let at=s.start;at<=s.end;at++) {
      const line=content[at-1]
      const ref=(plan?'M':'G')+':L'+at
      const row=plan?byLine.get(at):null
      const marker=line.match(/^(~~~|\x60\x60\x60)/)?.[1]
      const kind=(fence||marker)?'code':/^#/.test(line)?'heading':/^\|/.test(line)?'table':
        /^(?:- \[|[0-9]+\. |- )/.test(line)?'list':line.trim()?'text':'spacing'
      if(marker) fence=fence?null:marker
      let target=s.guide?.file??'docs/phases/'+s.key+'/ACCEPTANCE.md'
      let owners=s.guide?.owners??[s.key]
      let checks=s.guide?.checks??m.phases.get(s.key).checks
      let method=kind==='spacing'?'Giữ vị trí nguồn':'Đọc nguồn và đối chiếu ca liên quan'
      const inv=s.key==='3.11' && line.match(/^\| \x60(INV-\d+)\x60/)?.[1]
      let key=inv?'invariant/'+inv:ref
      if (row?.phase) {
        key=row.id
        target='docs/phases/'+row.phase+'/TASKS.md#task-'+key.toLowerCase().replace('.','-')
        checks=[...row.checks,'CF-'+key]
        method='Điều kiện §10 và đối chứng trên thẻ'
      } else if (row) {
        key=(m.tests.has(row.id)?'test/':'fixture/')+row.id
        owners=[...m.phases.values()].filter(p=>p.checks.includes(row.id)||p.codes.includes(row.id)||techPhases[row.id]?.includes(p.id)).map(p=>p.id)
        checks=[row.id]
        method=methods[s.key]??'Dựng theo nguồn và so bất biến'
      } else if (m.phases.has(s.key) && at<m.phases.get(s.key).rows[0].at) {
        target='docs/phases/'+s.key+'/OVERVIEW.md'
      }
      const status=row?.phase?db.tasks[row.id].status:s.key==='G350'?'DEFERRED_AFTER_1_0':uniq(owners.map(p=>db.phases[p].status)).join(',')
      expect(status && target && checks.length && owners.length,ref+' chưa map được')
      rows.push({ref,key,section:s.key,kind,target,owners:owners.join(','),checks:checks.join(','),method,status,source:line})
    }
  }
  expect(rows.length===m.mp.length+m.gd.length && new Set(rows.map(x=>x.ref)).size===rows.length,'Khoảng nguồn trùng hoặc thiếu')
  return rows
}

export function tsv(rows) {
  const escape=value=>String(value).replaceAll('\t','\\t')
  return [Object.keys(rows[0]).join('\t'),...rows.map(row=>Object.values(row).map(escape).join('\t'))].join('\n')
}
