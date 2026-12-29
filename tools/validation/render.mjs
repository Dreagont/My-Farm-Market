import { posix as path } from 'node:path'
import { readdirSync } from 'node:fs'
import { root,master,gdd,modelFile,uniq } from './model.mjs'
const relative=(from,to)=>path.relative(path.dirname(from),to)
const link=(from,to,label=path.basename(to,'.md'))=>'['+label+']('+relative(from,to)+')'
const source=(from,item,label=item.id)=>link(from,(item.file??item.source??master)+'#L'+(item.at??item.start??1),label)
const table=(heads,rows)=>['| '+heads.join(' | ')+' |','|'+heads.map(()=>'---').join('|')+'|',...rows.map(row=>'| '+row.map(x=>String(x).replaceAll('|',' / ').replaceAll('\n',' ')).join(' | ')+' |')].join('\n')
const bullets=values=>values.map(v=>'- '+v).join('\n')
const fmt=values=>values.join(' · ')||'—'
const notice='<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->'
const folder=id=>'docs/phases/'+id+'/'
const taskLink=(from,id)=>link(from,folder(id.slice(0,3))+'TASKS.md#task-'+id.toLowerCase().replace('.','-'),id)
const testLink=(m,from,id)=>m.tests.has(id)?source(from,m.tests.get(id)):link(from,master+'#L'+m.sections.get(id).start,'§'+id)
const checks=(m,from,ids)=>fmt(ids.map(id=>testLink(m,from,id)))
const phaseLink=(from,id)=>link(from,folder(id)+'OVERVIEW.md',id)
const approved=status=>['VERIFIED','DEPLOYED'].includes(status)
function docFiles(dir='docs') {
  return readdirSync(path.join(root,dir),{withFileTypes:true}).flatMap(x=>x.isDirectory()?docFiles(dir+'/'+x.name):x.name.endsWith('.md')?[dir+'/'+x.name]:[])
}
export function render(m,db,report) {
  const pages=new Map()
  const add=(file,parts)=>pages.set(file,[parts[0],notice,...parts.slice(1).filter(Boolean)].join('\n\n').trimEnd()+'\n')
  for(const p of m.phases.values()) {
    const base=folder(p.id),over=base+'OVERVIEW.md',taskFile=base+'TASKS.md',testFile=base+'TEST_PLAN.md'
    const nav='[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)'+
      (['P00','P01'].includes(p.id)?'':'\n\n[WEB '+m.data.version+'](../../design/UI_DESIGN_SYSTEM.md#english) · '+m.data.webScope.gate)
    add(over,['# '+p.title,nav,
      '**Nguồn task:** '+link(over,modelFile)+' · **Phụ thuộc:** '+fmt(p.deps.map(id=>phaseLink(over,id)))+'. ID phase được giữ ổn định; thứ tự thực thi lấy từ dependency graph, không từ số ID.',
      '## Design intent',p.intent,'## Expected experience',p.experience,'## Scope and integration',p.spec,
      'Đọc '+fmt(p.guides.map(g=>link(over,g)))+'. Đọc thẻ task, nguồn và implementation thật trước khi sửa.',
      '## Authoritative flow',p.flow,'## Save and regression',p.save,'## Interaction and visual review',p.ui,'## Performance and constraints',p.perf,bullets(p.constraints),
      '## Gate', 'Tất cả '+p.rows.length+' task phải có bằng chứng theo [DoD](../../rules/DEFINITION_OF_DONE.md). Chạy walkthrough từ state hợp lệ, ghi giới hạn và review độc lập khi phù hợp. Tài liệu này mô tả yêu cầu, chưa chứng minh runtime đã chạy.',
      bullets(p.acceptance),
      '## Resume', 'Chạy `node tools/validation/run.mjs status`, chọn một task đủ điều kiện, rồi dùng `context TASK_ID`. Giữ ID/entity/revision và kiểm checkpoint/HEAD/diff. Khi phase chỉ còn review, status trả ID phase.'])
    const cards=p.rows.map(t=>[
      '<a id="task-'+t.id.toLowerCase().replace('.','-')+'"></a>',
      '### '+t.id+' · '+t.module,
      '**Dependencies:** '+fmt(t.deps.map(id=>taskLink(taskFile,id)))+'; cần các cổng phase '+fmt(p.deps.map(id=>phaseLink(taskFile,id)))+'.',
      '**Source:** '+link(taskFile,t.source)+' · **V2→V3:** '+t.legacyStatus+' — '+t.mappingReason,
      '**Design intent:** '+t.designIntent,
      '**Expected experience:** '+t.expectedExperience,
      '**Required implementation:** '+t.implementation,
      '**Hard constraints**\n\n'+bullets(t.constraints),
      '**Forbidden shortcuts**\n\n'+bullets(t.forbidden),
      '**Acceptance criteria:** '+t.acceptance,
      '**Counterfactual tests · CF-'+t.id+':** '+t.counterfactual,
      '**Regression tests:** '+checks(m,taskFile,t.regression),
      '**Evidence requirements**\n\n'+bullets(t.evidence),
      '**Visual gate:** '+(t.requiresVisual?'Bắt buộc ảnh thật đã mở, observations và build đúng.':'Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.'),
      '**Review gate:** '+(t.requiresIndependentReview?'Independent review is required; record reviewer, scope and reviewed build.':'Record self-review or actual independent review honestly.'),
      t.publicationEvidenceScope?'**Publication evidence scope:** '+t.publicationEvidenceScope+'; this is an implementation-phase gate, not authorization to deploy during this documentation revision.':''
    ].join('\n\n'))
    add(taskFile,['# '+p.id+' · Task contracts V3',nav,'Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là '+link(taskFile,modelFile)+'. Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.',...cards])
    add(base+'ACCEPTANCE.md',['# '+p.id+' · Acceptance',nav,'## Phase outcomes',bullets(p.acceptance),
      '## Task acceptance',table(['Task','Kết quả cần quan sát'],p.rows.map(t=>[taskLink(base+'ACCEPTANCE.md',t.id),t.acceptance])),
      '## Required evidence','Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.'])
    const cases=p.checks.filter(id=>m.tests.has(id)).map(id=>m.tests.get(id))
    add(testFile,['# '+p.id+' · Test plan',nav,'## Setup',p.flow,p.save,
      'Dùng '+fmt(p.codes.map(id=>source(testFile,m.fixtures.get(id),id)))+'; nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.',
      '## Required cases',table(['ID','Hợp đồng nguồn','Cổng nguồn'],cases.map(x=>[source(testFile,x),x.line.split('|').slice(2,-1).join(' / '),fmt(x.gate)])),
      '## Counterfactuals',table(['Task','Thay điều kiện và so kết quả'],p.rows.map(t=>[taskLink(testFile,t.id),t.counterfactual])),
      '## Regression and recording',p.ui,p.perf,'Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).'])
    add(base+'REVIEW_CHECKLIST.md',['# '+p.id+' · Independent review',nav,
      'Đọc yêu cầu gốc, source contract, diff và artifacts thật; không dựa riêng vào tóm tắt người viết. Theo [review workflow](../../rules/REVIEW_WORKFLOW.md).',
      '## Scope and evidence',bullets(['[ ] Dependency và trạng thái tiến độ khớp implementation.','[ ] Không bỏ features, không sửa giá/odds/expected để qua gate.','[ ] Save/ledger/production IDs được bảo vệ và có ca từ chối.','[ ] Ảnh bắt buộc đã mở, có viewport/build/observations; animation và performance được đo thật.','[ ] Người review được ghi đúng; độc lập chỉ khi người khác thực sự đọc bản cuối.']),
      '## Try to disprove',bullets(p.rows.map(t=>'[ ] '+taskLink(base+'REVIEW_CHECKLIST.md',t.id)+' — '+t.counterfactual)),
      '## Close','Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.'])
  }
  indexes(m,db,report,pages,add)
  return pages
}
function indexes(m,db,report,pages,add) {
  const ps=[...m.phases.values()],ts=[...m.tasks.values()]
  const index='docs/phases/PHASE_INDEX.md'
  add(index,['# Lộ trình V3 · '+m.phases.size+' phases / '+m.tasks.size+' tasks',
    'P00–P14 giữ ID lịch sử. P15–P19 được chèn theo dependency để art và visual slice xuất hiện sớm; thứ tự số không phải thứ tự chạy. Gameplay hiện vẫn theo trạng thái thật trong [progress](../progress.md).',
    table(['Thứ tự','Phase','Phụ thuộc','Tasks','Expected experience'],ps.map((p,i)=>[i+1,phaseLink(index,p.id)+' · '+p.title.slice(6),fmt(p.deps.map(id=>phaseLink(index,id))),link(index,folder(p.id)+'TASKS.md',String(p.rows.length)),p.experience]))])
  const map='docs/V2_TO_V3_MAPPING.md'
  add(map,['# Mapping V2 → V3',
    'Baseline audited: commit '+m.data.baseline.commit+', Master Plan 2.0.1/GDD 2.1, 15 phases, 208 tasks, 89 Test IDs và 29 Fixture IDs. Toàn bộ 208 task IDs vẫn tồn tại; không có task cũ bị xóa. Những bảng dưới phân biệt giữ cơ chế, cập nhật và tách một phần sớm. Các thông số lịch sử chỉ là provenance, không phải runtime V3.',
    'WEB '+m.data.version+' · '+m.data.webScope.gate,
    '## Phase changes',table(['Phase ID','V3 dependency','Ý nghĩa'],ps.map(p=>[phaseLink(map,p.id),fmt(p.deps),p.experience])),
    '## Every original task',table(['V2 ID','V3 destination','Disposition','Reason','Current contract'],ts.filter(t=>m.data.legacyIds.includes(t.id)).map(t=>[t.id,fmt((t.successors??[t.id]).map(id=>taskLink(map,id))),t.legacyStatus,t.mappingReason,link(map,t.source)])),
    '## New V3 tasks',table(['New ID','Outcome','Source'],ts.filter(t=>t.legacyStatus==='new').map(t=>[taskLink(map,t.id),t.acceptance,link(map,t.source)])),
    '## Explicit progression changes','Khởi đầu 1 plot; Family Farm 12 shared → Mixed Farm 36 shared → Crop 36 + Animal 36. First 30 kết thúc automation/expansion preview; Export và research chỉ sau Grand Opening mục tiêu 45–90 phút. Great Ranch giữ Tier 6; Tier 7 mua riêng theo route 4/cost. Goat được giữ, pig/truffle thêm thành 7 loài; Golden Hen là variant. Không thay thế nguồn bắt buộc bằng RNG.'])
  const trace='docs/REQUIREMENTS_TRACEABILITY.md'
  add(trace,['# Requirement traceability V3',
    'V3-01..31 bao gồm nền tảng và ngôn ngữ theo WEB '+m.data.version+'. Task IDs V2 được giữ; dòng M/G là địa chỉ của source hiện tại, không là ID bất biến qua phiên bản. Bảng chỉ xác nhận phạm vi đặc tả và nơi kiểm, không tự chứng nhận gameplay. `audit` xuất từng dòng hai tài liệu root; `trace M:42` đọc địa chỉ hiện tại.',
    '## Source fingerprints',table(['Source','SHA-256'],Object.entries(m.fingerprints)),
    '## V3 request coverage',table(['Requirement','Acceptance','Documents','Tasks','State'],m.data.requirements.map(r=>[r.id+' · '+r.title,r.acceptance,fmt(r.documents.map(f=>link(trace,f))),fmt(r.tasks.map(id=>taskLink(trace,id))),r.status])),
    '## Every task',table(['ID','Intent','Source','Tests and counterfactual','Status'],ts.map(t=>[taskLink(trace,t.id),t.designIntent,link(trace,t.source),fmt(t.tests)+' · CF-'+t.id,db.tasks[t.id].status])),
    '## Source sections',table(['Current address','Section','Scope'],m.groups.map(s=>[link(trace,s.file+'#L'+s.start+(s.end>s.start?'-L'+s.end:''),(s.file===master?'M':'G')+':L'+s.start+'–'+s.end),s.title,'Read the source contract and related task/requirement rows above'])),
    '## Test and fixture sources',table(['ID','Source','Phase coverage'],[...m.tests.values(),...m.fixtures.values()].map(x=>[x.id,source(trace,x,x.file+' @'+x.at),fmt(ps.filter(p=>p.checks.includes(x.id)||p.codes.includes(x.id)).map(p=>phaseLink(trace,p.id)))]))])
  const matrix='docs/testing/V3_TEST_MATRIX.md'
  add(matrix,['# Consolidated V3 test matrix',
    'Danh mục '+m.tests.size+' tests và '+m.fixtures.size+' fixtures gồm nguyên ID cũ và các ca V3. Đây là kế hoạch kiểm thử runtime, không phải báo cáo PASS. Source tables được đọc trực tiếp; sửa source rồi sync. [Tool tests](VALIDATOR_TESTS.md) là bộ kiểm công cụ tài liệu đã có thể chạy.',
    table(['ID','Source contract','Owner phases'],[...m.tests.values()].map(x=>[source(matrix,x),x.line.split('|').slice(2,-1).join(' / '),fmt(ps.filter(p=>p.checks.includes(x.id)).map(p=>phaseLink(matrix,p.id)))])),
    '## Fixtures',table(['ID','Source','Usage'],[...m.fixtures.values()].map(x=>[x.id,source(matrix,x),fmt(ps.filter(p=>p.codes.includes(x.id)).map(p=>p.id))||'Technical builder/replay; use at the affected task']))])
  const progress='docs/progress.md',c=db.checkpoint
  add(progress,['# My Farm Market · V3 checkpoint','[Editable data](progress.json) · [CLI](../tools/validation/README.md) · [Phase status](PHASE_STATUS.md)',
    '**'+report.summary+'**',
    'Checkpoint '+c.phase+' / '+taskLink(progress,c.task)+' · '+c.identity,
    bullets(['Build — '+c.build,'Content — '+c.content,'Schema — '+c.schema]),'## Next action',c.next,'Remaining — '+c.remaining,
    '## Changed',bullets(c.changed),'## Decisions',fmt(c.decisions)+' · [Decision log](decisions.md)','## Observed results',bullets(c.results),'## Defects and limits',bullets(c.defects),
    '## Context',fmt(c.docs.map(f=>link(progress,f))),
    '## Blocked',report.blocked.length?bullets(report.blocked.map(id=>id+' — '+(db.tasks[id]??db.phases[id]).reason+' → '+(db.tasks[id]??db.phases[id]).retry)):'Không có blocker được ghi; trạng thái PLANNED không có nghĩa runtime đã kiểm.',
    '## Verified task evidence',report.verified.length?bullets(report.verified.map(id=>taskLink(progress,id)+' — '+db.tasks[id].evidence.result+' · '+fmt(db.tasks[id].evidence.files.map(f=>link(progress,f))))):'Chưa có task gameplay VERIFIED. Hoàn thành revision tài liệu không hoàn thành các task implementation.'])
  const status='docs/PHASE_STATUS.md'
  add(status,['# V3 phase status',report.summary,table(['Phase','State','Verified tasks','Gate','Live'],ps.map(p=>[phaseLink(status,p.id),db.phases[p.id].status,p.rows.filter(t=>approved(db.tasks[t.id].status)).length+'/'+p.rows.length,link(status,folder(p.id)+'ACCEPTANCE.md'),db.phases[p.id].status==='DEPLOYED'?db.phases[p.id].evidence.url:'Not verified live'])),
    ...ps.filter(p=>approved(db.phases[p.id].status)).flatMap(p=>['## '+p.id,bullets(Object.entries(db.phases[p.id].evidence).map(([k,v])=>k+' — '+(Array.isArray(v)?fmt(v):v)))])])
  const doc='docs/DOCUMENT_INDEX.md'
  const all=uniq([...docFiles(),...pages.keys(),'docs/DOCUMENT_INDEX.md',...m.guides.map(g=>g.file)]).sort()
  add(doc,['# V3 document index','Đọc [AGENTS](../AGENTS.md), [START_HERE](../START_HERE.md), [progress](progress.md), [decisions](decisions.md) và [known issues](KNOWN_ISSUES.md). Dùng CLI status/context thay vì chọn task theo số phase.',
    '## Source ownership',bullets([link(doc,modelFile)+' owns all task/phase contracts, dependencies, mappings, required fields and V3 invariants.','Root GDD/Master Plan and hand-authored design guides own gameplay/design requirements. Their test tables retain original IDs.','V3_TEST_CASES, VISUAL_QA and PERFORMANCE own new test tables; generated phase pages and consolidated matrix read them directly.','progress.json owns runtime task status and evidence. The generator never marks an implementation done.']),
    '## Task routes',table(['Phase','Task source','Primary context'],ps.map(p=>[phaseLink(doc,p.id),link(doc,folder(p.id)+'TASKS.md'),fmt(p.guides.map(g=>link(doc,g)))])),
    '## Documents',table(['Path','Role'],all.map(file=>[link(doc,file,file),pages.has(file)?'Generated; edit its source and sync':'Hand-authored contract, evidence or operating guide'])),
    '## References and skills','[Approved art](../references/approved/ART_STYLE_MASTER.png) · [Endgame style](../references/approved/FARM_ENDGAME_REFERENCE.png) · [Project skills](PROJECT_SKILLS.md) · [Start prompt](../MASTER_EXECUTION_PROMPT.md) · [Resume prompt](../RESUME_PROMPT.md)'])
}
