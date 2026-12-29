import { readdirSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve, relative, sep } from 'node:path'
import { master, gdd, root, read, expect } from './model.mjs'
import { checkDocs } from './progress.mjs'

const local = rel=>join(root,rel)
function markdown(dir='') {
  const result=[]
  for (const f of readdirSync(local(dir),{withFileTypes:true})) {
    const name=dir?dir+'/'+f.name:f.name
    if (f.isDirectory() && !['.git','node_modules','dist','coverage','vendor','.cache','playwright-report','test-results'].includes(f.name)) result.push(...markdown(name))
    else if(f.isFile() && /\.md$/i.test(name)) result.push(name)
  }
  return result
}

function prose(text) {
  let fence
  return text.split('\n').map(line=>{
    const tag=line.match(/^\s*(~{3,}|\x60{3,})/)?.[1]
    if (tag && (!fence || tag===fence)) fence=fence?null:tag
    return tag || fence ? '' : line.replace(/\x60[^\x60]*\x60/g,'')
  }).join('\n')
}

export function links(files) {
  let count=0
  const cache=new Map()
  for(const [file,body] of files) {
    const visible=prose(body)
    const re=/(?:\]\(\s*<?([^\s)>]+)>?(?:\s+["'][^)]*["'])?\s*\)|^\s{0,3}\[[^\]]+\]:\s*<?([^\s>]+)>?|\b(?:href|src)=["']([^"']+)["'])/gm
    for (const match of visible.matchAll(re)) {
      const href=match[1]||match[2]||match[3]
      if (/^(?:[a-z][\w+.-]*:|\/\/)/i.test(href)) continue
      const [route,hash]=href.split('#')
      const path=decodeURIComponent(route.split('?')[0])
      const abs=path?resolve(root,path.startsWith('/')?'':dirname(file),path.replace(/^\/+/,'')):local(file)
      const key=relative(root,abs).split(sep).join('/')
      const fail=()=>file+':'+visible.slice(0,match.index).split('\n').length+' liên kết hỏng '+href
      expect(!key.startsWith('..') && (files.has(key)||existsSync(abs)),fail())
      count++
      if (!hash) continue
      if (!cache.has(key)) {
        const content=files.get(key)??read(key)
        const anchors=new Set()
        for(const a of prose(content).matchAll(/\b(?:id|name)=["']([^"']+)["']|^#+ (.+)$/gm)) {
          if(a[1]) anchors.add(a[1])
          else anchors.add(a[2].toLowerCase().replace(/[^\p{L}\p{N}_\s-]/gu,'').trim().replace(/\s/g,'-'))
        }
        cache.set(key,{length:content.replace(/\n$/,'').split('\n').length,anchors})
      }
      const {length,anchors}=cache.get(key)
      const range=hash.match(/^L(\d+)(?:-L?(\d+))?$/)
      if (range) expect(+range[1]>0 && +range[1]<=+(range[2]||range[1]) && +(range[2]||range[1])<=length,fail())
      else expect(anchors.has(decodeURIComponent(hash)),fail())
    }
  }
  return count
}

export function coverage(m,files) {
  const seen=new Set()
  for (const [file,text] of files) {
    if (!/^docs\/phases\/P\d\d\/TASKS\.md$/.test(file)) continue
    for (const hit of text.matchAll(/^### (P\d\d\.\d\d)\b/gm)) {
      const id=hit[1]
      expect(!seen.has(id),'Trùng định nghĩa task '+id)
      expect(m.tasks.has(id) && file.includes('/'+id.slice(0,3)+'/'),'Sai ID hoặc phase '+id)
      seen.add(id)
    }
  }
  for (const t of m.tasks.values()) {
    expect(seen.has(t.id),'Thiếu task '+t.id)
    const file=files.get('docs/phases/'+t.phase+'/TASKS.md')
    const card=file.split('### '+t.id+' · ')[1]?.split('<a id=')[0]
    for(const field of [t.action,t.module,t.accept,t.probe]) expect(card?.includes(field),'Sai nội dung hoặc evidence '+t.id)
  }
  const trace=files.get('docs/REQUIREMENTS_TRACEABILITY.md')
  for (const [file,lines] of [[master,m.mp],[gdd,m.gd]]) {
    let cursor=1
    for (const s of m.groups.filter(s=>s.file===file)) {
      expect(s.start===cursor && s.end>=s.start && trace?.includes(file+'#L'+s.start+(s.start===s.end?'':'-L'+s.end)+')'),'Khoảng nguồn thiếu '+file+' '+cursor)
      cursor=s.end+1
    }
    expect(cursor===lines.length+1,'Chưa phủ hết '+file)
  }
  for (const x of [...m.tests.values(),...m.fixtures.values()]) {
    const ref='['+x.id+']('
    const source=master+'#L'+x.at+')'
    expect(trace.includes(ref+'../'+source),'Thiếu ID trong trace '+x.id)
    expect([...files].some(([f,v])=>f.startsWith('docs/testing/') && v.includes(ref+'../../'+source)),'Thiếu ID trong testing '+x.id)
  }
  for(const p of m.phases.values()) {
    for(const t of p.rows) expect(m.sections.get(t.key).guide.owners.includes(p.id),t.id+' thiếu phase trong guide')
    const end=m.mp.slice(p.rows.at(-1).at,p.end).join('\n').split('\n---')[0].trim()
    expect(files.get('docs/phases/'+p.id+'/ACCEPTANCE.md')?.includes(end),p.id+' sai nghiệm thu nguồn')
  }
}

export function verify(m,db,pages) {
  const all=new Map(markdown().map(f=>[f,read(f)]))
  checkDocs(db)
  for (const name of [...pages.keys(),...m.guides.map(g=>g.file),'AGENTS.md','MASTER_EXECUTION_PROMPT.md','RESUME_PROMPT.md','START_HERE.md','docs/decisions.md','docs/KNOWN_ISSUES.md']) {
    expect(all.get(name)?.trim().length>80,'Thiếu tài liệu hoặc file rỗng '+name)
  }
  coverage(m,all)
  const n=links(all)
  for(const [f,expected] of pages) expect(all.get(f)===expected,f+' lệch nguồn. Xem diff trước khi chạy sync.')
  return {links:n,files:all.size}
}

export function sync(pages) {
  for(const [file,value] of pages) {
    const path=local(file)
    if (existsSync(path)) {
      const previous=read(file)
      if (previous===value) continue
      expect(previous.includes('<!-- Sinh từ nguồn và tools/validation.'),'Bảo vệ file không phải bản sinh '+file)
    }
    mkdirSync(dirname(path),{recursive:true})
    writeFileSync(path,value)
  }
}
