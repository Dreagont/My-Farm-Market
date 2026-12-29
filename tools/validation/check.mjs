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

export function obsoleteAssumptions(file,text) {
  if (/^(docs\/(evidence|history)\/)|V2_TO_V3_MAPPING\.md$/.test(file)) return
  const patterns=[
    /một farm 6\s*[×x]\s*6, mở từ 2 đến 36 ô/i,
    /map một farm có tọa độ[^\n]*toàn bộ 36 ô/i,
    /Tier 7–9[^\n]*giữ một ô chức năng/i,
    /Giữ (?:nguyên )?`?WEB_BALANCE_V2`?\./i,
    /one fixed farm for the entire progression/i,
    /all three maps are rendered simultaneously/i,
    /Stage\s*1[^\n]*capacity\s*[:=]\s*36/i
  ]
  for(const pattern of patterns) expect(!pattern.test(text),'Outdated single-map/balance assumption '+file+' '+pattern)
  const declarations=[
    /Plot có ID\s+`?plot:r:c`?/i,
    /Một worker mô phỏng đủ\s*36\s*ô/i,
    /Stage\s*2[^\n]*\b(?:capacity|totalPlots|totalCapacity)\s*[:=]\s*(?:12|72)\b/i,
    /Stage\s*3[^\n]*\b(?:totalPlots|totalCapacity)\s*[:=]\s*(?:12|36)\b/i
  ]
  for(const line of text.split('\n')) {
    // Explicit historical/migration examples are not declarations of the current contract.
    if(/\b(?:V2|legacy|historical)\b|lịch sử|save cũ|old schema/i.test(line)) continue
    for(const pattern of declarations) expect(!pattern.test(line),'Outdated namespace/worker/stage assumption '+file+' '+pattern)
  }

}

export function coverage(m,files) {
  const seen=new Set()
  for(const [file,text] of files) {
    if(!/^docs\/phases\/P\d\d\/TASKS\.md$/.test(file)) continue
    for(const hit of text.matchAll(/^### (P\d\d\.\d\d)\b/gm)) {
      const id=hit[1]
      expect(!seen.has(id),'Trùng định nghĩa task '+id)
      expect(m.tasks.has(id)&&file.includes('/'+id.slice(0,3)+'/'),'Sai ID hoặc phase '+id)
      seen.add(id)
    }
  }
  for(const t of m.tasks.values()) {
    expect(seen.has(t.id),'Thiếu task '+t.id)
    const card=files.get('docs/phases/'+t.phase+'/TASKS.md')?.split('### '+t.id+' · ')[1]?.split('<a id=')[0]
    for(const field of [t.implementation,t.module,t.acceptance,t.counterfactual,t.designIntent,t.expectedExperience]) expect(card?.includes(field),'Sai nội dung hoặc evidence '+t.id)
    for(const field of ['Design intent','Expected experience','Required implementation','Hard constraints','Forbidden shortcuts','Acceptance criteria','Counterfactual tests','Regression tests','Evidence requirements']) expect(card?.includes(field),t.id+' missing acceptance/quality field '+field)
  }
  const trace=files.get('docs/REQUIREMENTS_TRACEABILITY.md')
  for(const [file,lines] of [[master,m.mp],[gdd,m.gd]]) {
    let cursor=1
    for(const section of m.groups.filter(s=>s.file===file)) {
      expect(section.start===cursor && section.end>=section.start && trace?.includes(file+'#L'+section.start+(section.start===section.end?'':'-L'+section.end)+')'),'Khoảng nguồn thiếu '+file+' '+cursor)
      cursor=section.end+1
    }
    expect(cursor===lines.length+1,'Chưa phủ hết '+file)
  }
  for(const requirement of m.data.requirements) {
    expect(trace.includes(requirement.id),'Missing requirement trace '+requirement.id)
    for(const file of requirement.documents) expect(files.get(file)?.trim().length>80,'Missing requirement document '+requirement.id+' '+file)
  }
  for(const row of [...m.tests.values(),...m.fixtures.values()]) expect(trace.includes(row.id)&&trace.includes(relative('docs',row.file).split(sep).join('/')+'#L'+row.at+')'),'Thiếu test/fixture trace '+row.id)
}

export function verifySkills(m,files) {
  const required=['Purpose','When to use','Required inputs','Professional method','Workflow','Common mistakes','Quality and verification','Outputs','Project references','Forward checks']
  for(const name of m.data.skills) {
    const file='.agents/skills/'+name+'/SKILL.md',text=files.get(file)
    expect(text,'Missing project skill '+name)
    expect(text.startsWith('---\n')&&text.includes('\nname: '+name+'\n')&&/\ndescription: .{25,}\n/.test(text),'Invalid skill frontmatter '+name)
    for(const title of required) expect(text.includes('## '+title),'Incomplete skill '+name+' '+title)
    expect(text.length>1800,'Generic or empty skill '+name)
    expect(text.includes('USE')&&text.includes('SKIP'),'Missing skill forward checks '+name)
  }
}

export function verify(m,db,pages) {
  const all=new Map(markdown().map(f=>[f,read(f)]))
  checkDocs(db)
  for(const name of [...pages.keys(),...m.guides.map(g=>g.file),'AGENTS.md','MASTER_EXECUTION_PROMPT.md','RESUME_PROMPT.md','START_HERE.md','docs/decisions.md','docs/KNOWN_ISSUES.md']) expect(all.get(name)?.trim().length>80,'Thiếu tài liệu hoặc file rỗng '+name)
  coverage(m,all)
  verifySkills(m,all)
  for(const [file,text] of all) obsoleteAssumptions(file,text)
  const count=links(all)
  for(const [file,expected] of pages) expect(all.get(file)===expected,file+' lệch nguồn. Xem diff trước khi chạy sync.')
  return {links:count,files:all.size}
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
