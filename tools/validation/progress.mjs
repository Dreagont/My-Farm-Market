import { existsSync, statSync, readFileSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import { root, expect, read } from './model.mjs'

export const approved = s => ['VERIFIED','DEPLOYED'].includes(s)
const states = ['PLANNED','IN_PROGRESS','IMPLEMENTED','IN_REVIEW','VERIFIED','BLOCKED','DEPLOYED']
const active = s => !approved(s) && !['BLOCKED','PLANNED'].includes(s)
const filled = x => typeof x==='string' && x.trim().length>0 && !/^(todo|tbd|n\/a|pass|[-.]+)$/i.test(x.trim())
function fields(id, record, names) {
  for (const name of names.split(' ')) expect(filled(record?.[name]),id+' thiếu '+name)
}
function files(id,list) {
  expect(Array.isArray(list) && list.length,id+' thiếu file evidence')
  for (const f of list) {
    const abs=resolve(root,f)
    expect(abs.startsWith(resolve(root)+sep) && existsSync(abs) && statSync(abs).isFile() && statSync(abs).size>0,id+' không tìm thấy file '+f)
  }
}

// Only the shape, references and gating can be checked here. A human/agent must inspect the artifacts.
function proof(id,entry,model) {
  const e=entry.evidence
  expect(e && typeof e==='object',id+' thiếu evidence')
  fields(id,e,'build utc review result')
  expect(/Z$/.test(e.utc) && Number.isFinite(Date.parse(e.utc)),id+' UTC không hợp lệ')
  expect(['self-review','independent'].includes(e.review),id+' sai loại review')
  const contract=model.tasks.get(id)??model.phases.get(id)
  if(contract.requiresIndependentReview) expect(e.review==='independent',id+' requires independent review')
  if(e.review==='independent') {
    fields(id,e,'reviewer reviewScope reviewedBuild')
    expect(e.reviewedBuild===e.build,id+' independent review build mismatch')
  }
  if(contract.publicationEvidenceScope) expect(e.publicationScope===contract.publicationEvidenceScope,id+' publication scope must be '+contract.publicationEvidenceScope)

  expect(e.verdict==='PASS' && !/\b(fail(ed|ure)?|blocked|not[ _-]?run)\b|chưa đạt/i.test([e.result,e.checks,e.regression,e.automated,e.counterfactual].join(' ')),id+' evidence chưa đạt')
  files(id,e.files)
  expect(e.files.some(path=>path.startsWith('docs/evidence/')),id+' thiếu biên bản trong docs/evidence/')
  if (model.tasks.has(id)) {
    fields(id,e,'intent counterfactual regression save visual checks')
    expect(e.checks.split(/\s+/).includes('CF-'+id),id+' thiếu kết quả CF-'+id)
    expect(e.visual==='inspected' || /^na: .+/.test(e.visual),id+' visual cần inspected hoặc na kèm lý do')
    if (e.visual==='inspected' || model.tasks.get(id).requiresVisual) {
      expect(e.visual==='inspected' && e.files.some(f=>/\.(png|jpe?g|webp)$/i.test(f)),id+' thiếu ảnh đã xem')
      fields(id,e,'observations')
      const images=e.files.filter(f=>/\.(png|jpe?g|webp)$/i.test(f))
      for(const image of images) {
        const bytes=readFileSync(resolve(root,image))
        const png=bytes.length>=24&&bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))
        const jpeg=bytes.length>=4&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255
        const webp=bytes.length>=16&&bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP'
        expect(png||jpeg||webp,id+' invalid image evidence '+image)
      }
    }
  } else {
    fields(id,e,'scope automated manual save balance gaps next')
    expect(Array.isArray(e.smoke) && e.smoke.length>=3 && e.smoke.length<=8 && e.smoke.every(filled),id+' cần 3–8 bước smoke')
  }
  if (entry.status==='DEPLOYED' || ['P00','P03','P03.13','P16.12','P14','P14.13'].includes(id)) {
    fields(id,e,'url workflow liveBuild')
    expect(/^https:\/\/\S+$/.test(e.url) && e.liveBuild===e.build,id+' chưa khớp live build')
  }
}

export function progress() {
  const raw=read('docs/progress.json')
  const keys=Array.from(raw.matchAll(/"(P\d\d(?:\.\d\d)?)"\s*:/g),m=>m[1])
  const db=JSON.parse(raw)
  // IDs used as keys in this file define records. Text and cross-references are values.
  expect(new Set(keys).size===keys.length,'Trùng định nghĩa ID trong progress.json')
  return db
}

export function checkDocs(db) { files('checkpoint',db.checkpoint.docs) }

export function inspect(model,db) {
  const c=db.checkpoint
  const phaseReady=p=>p.deps.every(d=>approved(db.phases[d].status))
  const taskReady=t=>phaseReady(model.phases.get(t.phase)) && t.deps.every(d=>approved(db.tasks[d].status))
  for (const kind of ['phases','tasks']) {
    const data=db[kind]
    for (const key of Object.keys(data)) expect(model[kind].has(key),'ID ngoài nguồn '+key)
    for (const id of model[kind].keys()) {
      const item=data[id]
      expect(item && states.includes(item.status),'Thiếu hoặc sai trạng thái '+id)
      if (item.status==='BLOCKED') fields(id,item,'reason retry')
    }
  }
  for (const p of model.phases.values()) {
    const rec=db.phases[p.id]
    const closed=approved(rec.status)
    expect(!closed || p.rows.every(t=>approved(db.tasks[t.id].status)),p.id+' đã đóng khi còn task chưa đạt')
    expect(rec.status==='PLANNED' || rec.status==='BLOCKED' || phaseReady(p),p.id+' chưa đủ phase phụ thuộc')
    if (closed) proof(p.id,rec,model)
    for (const t of p.rows) {
      const item=db.tasks[t.id]
      if (approved(item.status)) proof(t.id,item,model)
      if (active(item.status) || approved(item.status)) {
        expect(taskReady(t),t.id+' chưa đủ dependency')
        expect(rec.status!=='PLANNED',p.id+' vẫn PLANNED khi đã bắt đầu '+t.id)
      }
    }
  }
  fields('checkpoint',c,'phase task identity build content schema remaining next')
  expect(model.tasks.get(c.task)?.phase===c.phase,'Checkpoint task và phase không khớp')
  for (const key of ['changed','decisions','results','defects','docs']) {
    expect(Array.isArray(c[key]) && c[key].every(filled),'Checkpoint thiếu danh sách '+key)
  }
  expect(c.results.length>0,'Checkpoint thiếu kết quả')
  expect(c.docs.length && phaseReady(model.phases.get(c.phase)), 'Checkpoint thiếu tài liệu hoặc vượt cổng phase')
  const todo=[],blocked=[]
  for (const p of model.phases.values()) {
    const state=db.phases[p.id].status
    if (state==='BLOCKED') blocked.push(p.id)
    for (const t of p.rows) if (db.tasks[t.id].status==='BLOCKED') blocked.push(t.id)
    if (state==='BLOCKED') expect(!p.rows.some(t=>['PLANNED','IN_PROGRESS','IMPLEMENTED','IN_REVIEW'].includes(db.tasks[t.id].status) && taskReady(t)), p.id+' còn việc độc lập, chỉ chặn task liên quan')
    if (approved(state) || state==='BLOCKED' || !phaseReady(p)) continue
    if (p.rows.every(t=>approved(db.tasks[t.id].status))) todo.push(p.id)
    else for (const t of p.rows) {
      const s=db.tasks[t.id].status
      if (!approved(s) && s!=='BLOCKED' && taskReady(t)) todo.push(t.id)
    }
  }
  const weight=id=>id===c.task && active(db.tasks[id]?.status) ? 0 : active(db.tasks[id]?.status) ? 1 : 2
  todo.sort((a,b)=>weight(a)-weight(b))
  const ids=Object.keys(db.tasks)
  const verified=ids.filter(id=>approved(db.tasks[id].status))
  const done=Object.values(db.phases).every(p=>approved(p.status))
  return {todo,blocked,verified,done,summary:verified.length+'/'+model.tasks.size+' VERIFIED hoặc DEPLOYED. '+(todo.length?'Tiếp theo '+todo[0]+(model.phases.has(todo[0])?' (review và đóng phase)':''):done?'Đã qua mọi cổng.':'Chưa có việc đủ điều kiện. Xem blocker.')+
    (blocked.length?' Bị chặn '+blocked.join(', '):'')}
}
