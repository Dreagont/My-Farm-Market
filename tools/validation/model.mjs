import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

export const root = fileURLToPath(new URL('../../', import.meta.url))
export const master = 'MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md'
export const gdd = 'MY_FARM_MARKET_GDD.md'
export const read = path => readFileSync(join(root, path), 'utf8').replaceAll('\r\n', '\n')
export const expect = (ok, message) => { if (!ok) throw Error(message) }
export const uniq = list => [...new Set(list)]
const words = s => s === '-' ? [] : s.split(' ')
const pid = n => 'P' + String(n).padStart(2, '0')
const tid = (p, n) => p + '.' + String(n).padStart(2, '0')
const config = name => read('tools/validation/' + name + '.txt').split('\n').filter(l => l && !l.startsWith('#'))

function source(path, hash) {
  const content = read(path)
  expect(createHash('sha256').update(content).digest('hex') === hash, path + ' khác mốc đã duyệt (Master Plan 2.0.1, GDD 2.1). Đối chiếu bản nguồn và mapping trước khi nâng phiên bản.')
  return content.trimEnd().split('\n')
}

function sections(lines, isPlan) {
  const result = []
  let fence
  lines.forEach((line, i) => {
    const marker = line.match(/^(~~~|\x60\x60\x60)/)?.[1]
    if (marker && (!fence || marker === fence)) fence = fence ? null : marker
    if (fence || !/^#+ /.test(line)) return
    const title = line.replace(/^#+ /, '')
    const key = isPlan ? (title.match(/^(\d+(?:\.\d+)?)\. /)?.[1] ?? title.match(/^P\d\d /)?.[0].trim() ?? (i ? 'toc' : 'intro')) : 'G' + (i+1)
    if (result.length) result.at(-1).end = i
    result.push({ key, title, start:i+1, end:lines.length, file:isPlan ? master : gdd })
  })
  expect(!fence && result[0].start === 1, 'Mục hoặc code fence không hợp lệ')
  return result
}

export function graph(nodes) {
  const seen = new Set(), visiting = new Set()
  function walk(id) {
    expect(nodes.has(id), 'Dependency không tồn tại ' + id)
    expect(!visiting.has(id), 'Cycle ' + [...visiting,id].join(' → '))
    if (seen.has(id)) return
    visiting.add(id)
    for (const dep of nodes.get(id).deps) walk(dep)
    visiting.delete(id)
    seen.add(id)
  }
  for (const id of nodes.keys()) walk(id)
}

export function load() {
  const mp = source(master,'12ba600eb8c0dab3edaf3b785782e996dfd73d530f90ef7b751b435006961c76')
  const gd = source(gdd,'0012a07adb3a15a5995fbf57c631096234f1ebbad5d452e15e60991c1aae9a04')
  const groups = [...sections(mp,true),...sections(gd,false)]
  const sectionsByKey = new Map(groups.map(s => [s.key,s]))
  expect(groups.length === sectionsByKey.size, 'Trùng section nguồn')
  const phases = new Map(), tasks = new Map(), tests = new Map(), fixtures = new Map()
  const sourceRows = new Map()
  const insert = (map,key,value) => {
    expect(!map.has(key), 'Trùng định nghĩa ' + key)
    map.set(key,value)
  }
  for (const s of groups.filter(s=>s.file===master)) {
    for (let i=s.start;i<=s.end;i++) {
      const line=mp[i-1]
      const id=line.match(/^\| \[ \] (P\d\d\.\d\d) /)?.[1]
      if (id) {
        expect(id.slice(0,3)===s.key && line.split('|').length===6,'Task sai bảng ' + id)
        const [,,action,module,accept]=line.split('|').map(t=>t.trim())
        insert(sourceRows,id,{id,line,at:i,action,module,accept,phase:s.key})
      }
      const label=line.match(/^\| \x60([A-Z][A-Z0-9_-]+)\x60\s*\|/)?.[1]
      if (!label) continue
      const row={id:label,at:i,line,section:s.key,gate:[]}
      if (['4.14','11.2'].includes(s.key)) insert(fixtures,label,row)
      if (['11.3','11.4','11.5','11.9'].includes(s.key)) {
        row.gate=line.split('|').at(-2).match(/P\d\d/g) ?? []
        insert(tests,label,row)
      }
    }
  }
  expect(tests.size===89 && fixtures.size===29, 'Số test/fixture nguồn ' + tests.size + '/' + fixtures.size)
  for (const row of config('phases')) {
    const [id,d,fx,flow,save,ui,perf] = row.split('|')
    const s=sectionsByKey.get(id)
    expect(s && perf && id===pid(phases.size),'Phase thiếu, trùng hoặc sai thứ tự ' + id)
    const deps=d==='-' ? [] : d.split(',')
    const spec=mp[s.start+1]
    const codes=fx==='all' ? [...fixtures.keys()] : words(fx).map(n=>[...fixtures.keys()].find(f=>f.startsWith('F'+n+'_')))
    expect(codes.every(f=>fixtures.has(f)),id+' fixture sai')
    insert(phases,id,{...s,id,deps,flow,save,ui,perf,spec,codes,rows:[]})
  }
  expect(phases.size===15,'Thiếu P00–P14')
  graph(phases)
  for (const p of phases.values()) {
    const original=p.spec.split('**Đầu ra')[0].match(/P\d\d/g) ?? []
    expect(original.join()===p.deps.join(),p.id+' dependency khác §10')
  }

  let p
  for (const entry of config('tasks')) {
    if (entry.startsWith('[')) {
      p=phases.get(entry.slice(1,-1))
      expect(p && !p.loaded,'Phase task thiếu/trùng ' + entry)
      p.loaded=true
      continue
    }
    const [needs,key,refs,...rest]=entry.split(' ')
    const id=tid(p.id,p.rows.length+1), row=sourceRows.get(id)
    expect(row && sectionsByKey.has(key) && rest.join(' ').includes('→'),id+' thiếu task, hợp đồng hoặc phép thử')
    const deps=needs==='-' ? [] : needs.split(',').map(n=>tid(p.id,n))
    const checks=refs.split(',')
    for (const ref of checks) expect(tests.has(ref) || sectionsByKey.has(ref),id+' mã kiểm tra lạ '+ref)
    const task={...row,key,checks,probe:rest.join(' '),deps}
    insert(tasks,id,task)
    p.rows.push(task)
  }
  for (const id of sourceRows.keys()) expect(tasks.has(id),'Thiếu task '+id)
  expect(tasks.size===208,'Cần đủ 208 task')
  graph(tasks)
  const guides=[]
  for (const row of config('routes')) {
    const [file,range,keys,starts,checks]=row.split('|')
    const owners=words(range).flatMap(r=>{
      const [a,b=a]=r.split('-').map(Number)
      return Array.from({length:b-a+1},(_,i)=>pid(a+i))
    })
    const guide={file:'docs/'+file+'.md',owners,range,checks:words(checks),keys:[...words(keys),...words(starts).map(n=>'G'+n)]}
    guides.push(guide)
    for (const key of guide.keys) {
      const s=sectionsByKey.get(key)
      expect(s && !s.guide,'Mục thiếu hoặc có nhiều đích '+key)
      s.guide=guide
    }
    expect(owners.length && owners.every(k=>phases.has(k)),file+' phase không tồn tại')
    for (const ref of guide.checks) expect(tests.has(ref) || sectionsByKey.has(ref),file+' test lạ '+ref)
  }
  for (const s of groups) expect(s.guide || phases.has(s.key),'Chưa map '+s.key+' '+s.title)
  for (const p of phases.values()) {
    p.checks=uniq([...p.rows.flatMap(t=>t.checks),...[...tests.values()].filter(t=>t.gate.includes(p.id)||p.id==='P14').map(t=>t.id)])
    p.guides=uniq(p.rows.map(t=>sectionsByKey.get(t.key).guide.file))
  }
  for (const row of tests.values()) expect([...phases.values()].some(p=>p.id!=='P14' && p.checks.includes(row.id)) || row.gate.includes('P14'),'Test thiếu phase '+row.id)
  return {mp,gd,groups,sections:sectionsByKey,phases,tasks,tests,fixtures,guides}
}
