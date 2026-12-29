import {master,expect,uniq} from './model.mjs'
export function audit(m,db) {
 const rows=[]
 for(const section of m.groups) {
  const plan=section.file===master,lines=plan?m.mp:m.gd
  const matched=[...m.tasks.values()].filter(t=>plan&&t.sourceKey&&(t.sourceKey===section.key||t.sourceKey.startsWith(section.key+'.')))
  const owners=matched.length?uniq(matched.map(t=>t.phase)):[...m.phases.keys()]
  let fence=false
  for(let at=section.start;at<=section.end;at++) {
   const line=lines[at-1],marker=/^(~~~|```)/.test(line)
   const kind=fence||marker?'code':/^#/.test(line)?'heading':/^\|/.test(line)?'table':line.trim()?'text':'spacing'
   if(marker)fence=!fence
   rows.push({ref:(plan?'M':'G')+':L'+at,key:section.key,section:section.title,kind,target:section.file+'#L'+at,owners:owners.join(','),checks:uniq(matched.flatMap(t=>t.tests)).join(',')||'V3 requirement review',method:'Read current source; compare task contract and actual evidence',status:uniq(owners.map(id=>db.phases[id].status)).join(','),source:line})
  }
 }
 expect(rows.length===m.mp.length+m.gd.length&&new Set(rows.map(x=>x.ref)).size===rows.length,'Source coverage has a gap or duplicate')
 return rows
}
export function tsv(rows) {
 const escape=value=>String(value).replaceAll('\t','\\t')
 return [Object.keys(rows[0]).join('\t'),...rows.map(row=>Object.values(row).map(escape).join('\t'))].join('\n')
}
