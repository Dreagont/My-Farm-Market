import { posix as path } from 'node:path'
import { master, gdd, uniq, expect } from './model.mjs'
const rel=(from,file)=>path.relative(path.dirname(from),file)
const link=(from,file,name=path.basename(file,'.md'))=>'['+name+']('+rel(from,file)+')'
const src=(f,s,label)=>link(f,(s.file??master)+'#L'+(s.start??s.at)+(s.end>s.start?'-L'+s.end:''),label)
const table=(cols,rows)=>['| '+cols.join(' | ')+' |','|'+cols.map(()=>'---').join('|')+'|',...rows.map(r=>'| '+r.join(' | ')+' |')].join('\n')
const notice='<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->'
const folder=id=>'docs/phases/'+id+'/'
const fmt=xs=>xs.join(' · ') || '—'
const ls=xs=>xs.length?xs.map(x=>'- '+x).join('\n'):'Chưa có.'
const taskLink=(f,id)=>link(f,folder(id.slice(0,3))+'TASKS.md#task-'+id.replace('.','-').toLowerCase(),id)
function checks(m,f,refs) {
  return refs.map(id=>src(f,m.tests.get(id)??m.sections.get(id),m.tests.has(id)?id:'§'+id)).join(' · ')
}

export function render(m,db,report) {
  const pages=new Map()
  const add=(name,parts)=>pages.set(name,[parts[0],notice,...parts.slice(1).filter(Boolean)].join('\n\n').trimEnd()+'\n')
  const phaseList=[...m.phases.values()]
  for (const p of phaseList) {
    const base=folder(p.id), over=base+'OVERVIEW.md', tasks=base+'TASKS.md', tests=base+'TEST_PLAN.md', accept=base+'ACCEPTANCE.md'
    const nav='[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)'
    const end=m.mp.slice(p.rows.at(-1).at,p.end).join('\n').replace(/\n---\s*<a id="phase-p\d+"><\/a>\s*$/,'').trim()
    expect(end.includes('Cửa đóng phase'),p.id+' thiếu cổng')
    add(over,['# '+p.title,nav,p.spec,
      '## Dữ liệu cần mở',
      'Đọc '+src(over,p,'nguyên mục '+p.id)+' và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). '+(p.deps.length?'Kiểm biên bản '+fmt(p.deps.map(d=>link(over,folder(d)+'ACCEPTANCE.md',d)))+' và đối chiếu implementation trước khi nối.':'Kiểm tra checkout thật và ghi nhận quyền Pages đang có.'),
      'Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm '+fmt(p.guides.map(g=>link(over,g)))+'.',
      '## Luồng cần bảo vệ',p.flow,
      'Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.',
      '## Save và rủi ro hồi quy',p.save,'## Thao tác và hình ảnh',p.ui,'## Ngân sách và giới hạn',p.perf,
      '## Chuyển phase',end.split('\n').find(x=>x.includes('Cửa đóng phase')),
      'Chỉ đóng khi toàn bộ '+p.rows.length+' task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).'])
    const cards=p.rows.map(t=>{
      const s=m.sections.get(t.key)
      return ['<a id="task-'+t.id.toLowerCase().replace('.','-')+'"></a>','### '+t.id+' · '+t.module,
        t.action,
        '**Đạt khi** '+t.accept,
        '**Đầu vào** '+(t.deps.length?t.deps.join(', '):'cổng đầu phase')+' · '+src(tasks,s,'§'+s.key)+' · '+link(tasks,s.guide.file)+' · '+src(tasks,t,'dòng gốc'),
        '**CF-'+t.id+'** '+t.probe,
        '**Đối chiếu** '+checks(m,tasks,t.checks)].join('\n\n')
    })
    add(tasks,['# '+p.id+' · Công việc theo §10',nav,
      'Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).',
      'Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).',
      ...cards])
    add(accept,['# '+p.id+' · Nghiệm thu',nav,'Đối chiếu từng điều kiện ở [thẻ task](TASKS.md) và toàn bộ đoạn sau từ '+src(accept,p,'§10/'+p.id)+'. Giữ số gốc, ghi sai lệch và nguyên nhân. Trường hợp đòi hệ thống về sau phải ghi rõ phase kiểm tiếp.',end])
    const testsHere=p.checks.map(id=>m.tests.get(id)).filter(Boolean)
    const fx=[...m.fixtures.values()].filter(f=>p.codes.includes(f.id)||techPhases[f.id]?.includes(p.id))
    add(tests,['# '+p.id+' · Kiểm thử',nav,
      'Chạy ca tương ứng với diff, thử lại từ dữ liệu sạch và kiểm cổng gốc trước khi đóng. Mã §11 chỉ phép kiểm trong bảng gốc. Khi thiếu hệ thống ở phase sau, ghi rõ phần chưa chạy và phase phải chạy lại. P14 đối chiếu toàn ma trận.',
      '## Thiết lập',p.flow,p.save,fx.length?'Dựng theo '+fmt(fx.map(x=>src(tests,x,x.id)))+'. Với fixture giai đoạn sau chỉ dùng tiền điều kiện có thể tạo hợp lệ. Tra [fixture kỹ thuật và trạng thái](../../testing/FIXTURES.md).':'Dùng checkout sạch, bản demo đã lưu, base /My-Farm-Market/ và artifact thử. Chưa dùng save game.',
      '## Ma trận nguồn',table(['ID','Thao tác','Kết quả yêu cầu','Cổng gốc'],testsHere.map(x=>[src(tests,x,x.id),...x.line.split('|').slice(2,-1).map(z=>z.trim()),...(x.section==='11.9'?['web']:[])])),
      '## Thử phản chứng',table(['Task','Thay điều kiện và kiểm kết quả'],p.rows.map(t=>[taskLink(tests,t.id),t.probe])),
      '## Walkthrough và hồi quy',p.ui,p.perf,
      'Theo [Visual QA](../../testing/VISUAL_QA.md) khi có hình ảnh. Chạy [hồi quy](../../testing/REGRESSION_TESTS.md), ghi build, setup, seed, lệnh, kết quả thực, ảnh đã đọc và giới hạn. Rà [nghiệm thu](ACCEPTANCE.md) trước khi đóng.'])
    add(base+'REVIEW_CHECKLIST.md',['# '+p.id+' · Review trước khi chuyển',nav,
      'Đọc lại '+src(over,p,'nguồn gốc')+', diff và artifact. Theo [quy trình review](../../rules/REVIEW_WORKFLOW.md). Ghi kết quả vào biên bản, giữ checklist này làm mẫu.',
      ls([p.flow,p.save,p.ui,p.perf].map(x=>'[ ] '+x)),
      '## Tìm một kết quả giống đúng nhưng sai cơ chế',
      ls(p.rows.map(t=>'[ ] '+taskLink(tasks,t.id)+' · '+t.probe)),
      '## Đóng cổng',ls(['[ ] Rà lại mọi mục [nghiệm thu](ACCEPTANCE.md) với kết quả và bằng chứng gắn build.','[ ] Đã sửa và chạy lại từng lỗi chặn, xem ảnh mới khi có thay đổi nhìn thấy.','[ ] Đối chiếu [sổ tiến độ](../../progress.md), scope, giới hạn, việc kế và trạng thái live theo [§11.12](../../../'+master+'#L3470-L3488).'])])
  }
  indexes(m,db,report,add,phaseList)
  return pages
}

function indexes(m,db,r,add,ps) {
  const c=db.checkpoint
  const index='docs/phases/PHASE_INDEX.md'
  add(index,['# Lộ trình web 2D', 'Mở tổng quan trước, chọn task theo [tiến độ](../progress.md). Cột phụ thuộc giữ nguyên §10. Asset P13 có thể chuẩn bị sớm theo §12.7, kiểm cổng sau P12.',
    table(['Phase','Phụ thuộc','Task','Luồng cần kiểm'],ps.map(p=>[link(index,folder(p.id)+'OVERVIEW.md',p.title),fmt(p.deps),link(index,folder(p.id)+'TASKS.md',String(p.rows.length)),p.flow]))])
  const doc='docs/DOCUMENT_INDEX.md'
  add(doc,['# Tra cứu theo công việc',
    'Đầu phiên đọc [AGENTS](../AGENTS.md), [checkpoint](progress.md), [phase](PHASE_STATUS.md), [quyết định](decisions.md) và [lỗi](KNOWN_ISSUES.md). Lấy task tiếp theo bằng node tools/validation/run.mjs status, sau đó dùng context P07.06 với ID thực tế. [Bảng theo task](REQUIREMENTS_TRACEABILITY.md) dẫn tới từng thẻ, hợp đồng và test. [Mục nguồn](../'+master+') là bản chuẩn web. [GDD](../'+gdd+') giải thích ý đồ theo §0.2.',
    '## Đường đọc',
    'Mỗi [phase](phases/PHASE_INDEX.md) có OVERVIEW cho phạm vi và rủi ro, TASKS cho module và phép thử, ACCEPTANCE cho walkthrough gốc, TEST_PLAN cho fixture và ID, REVIEW_CHECKLIST cho lần rà riêng. Sau khi chọn thẻ, đọc guide trực tiếp và theo liên kết tới mục nguồn. Nếu đổi state, đọc thêm data, command, save và bất biến §3.11. Đổi UI đọc selector, màn hình, input, art và Visual QA. Đổi lịch đọc simulation, offline và §9.14. Đổi giá đọc balance, công thức, first30 và §12.5. Dải phase là nơi thường dùng, không buộc mở mọi trang có cùng số.',
    table(['Guide','Tra khi cần','Mục nguồn chính','Phase thường dùng'],m.guides.map(g=>[link(doc,g.file),g.keys.map(k=>m.sections.get(k)).filter(s=>s.file===master).map(s=>s.title.replace(/^[0-9.]+\s+/, '')).slice(0,3).join(' · ')||'Chọn hồi quy theo rủi ro',fmt(g.keys.filter(k=>!k.startsWith('G'))),g.range])),
    '## Tài liệu vận hành',
    '[Bắt đầu](../START_HERE.md) · [Prompt triển khai](../MASTER_EXECUTION_PROMPT.md) · [Khôi phục](../RESUME_PROMPT.md) · [CLI và định dạng bằng chứng](../tools/validation/README.md).',
    'Mốc hình ảnh có [môi trường](../references/environment/README.md), [UI](../references/ui/README.md), [nhân vật](../references/characters/README.md) và [asset](../references/assets/README.md).'])
  const progress='docs/progress.md'
  const by=states=>fmt(Object.keys(db.tasks).filter(k=>states.includes(db.tasks[k].status)))
  add(progress,['# My Farm Market · Checkpoint','[Dữ liệu cập nhật](progress.json) · [Lệnh cập nhật](../tools/validation/README.md) · [Cổng phase](PHASE_STATUS.md)',
    '**'+r.summary+'**',
    'Checkpoint '+c.phase+' / '+taskLink(progress,c.task)+' · '+c.identity,
    ls(['Build — '+c.build,'Content — '+c.content,'Schema — '+c.schema,'Đang làm — '+by(['IN_PROGRESS']),'Đã code, chưa xác minh — '+by(['IMPLEMENTED','IN_REVIEW']),'Đã kiểm — '+fmt(r.verified),'Đã lên live — '+by(['DEPLOYED']),'Bị chặn — '+fmt(r.blocked)]),
    '## Bước cụ thể',c.next,'Còn lại — '+c.remaining,fmt(c.docs.map(f=>link(progress,f))),
    '## Tệp đã thay đổi',ls(c.changed),'## Quyết định',fmt(c.decisions)+' · [Sổ quyết định](decisions.md)',
    '## Kết quả gần nhất',ls(c.results),'## Lỗi và giới hạn',ls(c.defects),'[Tra lỗi](KNOWN_ISSUES.md)',
    '## Việc bị chặn',ls(r.blocked.map(k=>{const a=db.tasks[k]??db.phases[k];return k+' — '+a.reason+' → '+a.retry})),
    '## Bằng chứng task',ls(Object.entries(db.tasks).filter(([,t])=>approvedStatus(t.status)).map(([k,t])=>taskLink(progress,k)+' · '+t.evidence.build+' · '+t.evidence.result+' · '+fmt(t.evidence.files.map(f=>link(progress,f)))))])
  const status='docs/PHASE_STATUS.md'
  add(status,['# Trạng thái và biên bản phase',r.summary,
    table(['Phase','Trạng thái','Đạt','Cổng','Bản live'],ps.map(p=>[link(status,folder(p.id)+'OVERVIEW.md',p.id),db.phases[p.id].status,p.rows.filter(t=>r.verified.includes(t.id)).length+'/'+p.rows.length,link(status,folder(p.id)+'ACCEPTANCE.md','Đối chiếu'),db.phases[p.id].status==='DEPLOYED'?db.phases[p.id].evidence.url:'Chưa ghi DEPLOYED'])),
    'Bằng chứng theo [§11.12](../'+master+'#L3470-L3488) lấy từ [sổ dữ liệu](progress.json).',
    ...ps.filter(p=>approvedStatus(db.phases[p.id].status)).flatMap(p=>['## '+p.id,ls(Object.entries(db.phases[p.id].evidence).map(([k,v])=>k+' — '+(Array.isArray(v)?fmt(v):v)))])])
  const trace='docs/REQUIREMENTS_TRACEABILITY.md'
  const sectionRows=m.groups.map(s=>{
    const p=m.phases.get(s.key), g=s.guide
    const states=uniq((p?[p.id]:g.owners).map(k=>db.phases[k].status))
    const phase=p?p.id:g.range
    const target=p?folder(p.id)+'OVERVIEW.md':g.file
    return [src(trace,s,(s.file===gdd?'':'M·')+s.key+' · L'+s.start+'–'+s.end),s.title,link(trace,target),phase,p?link(trace,folder(p.id)+'TEST_PLAN.md','Test plan'):fmt(g.checks),s.key==='G350'?'Sau 1.0':fmt(states)]
  })
  add(trace,['# Truy vết yêu cầu web 2D',
    'ID M = mục Master Plan, G = dòng đầu mục GDD. Mỗi dòng trong khoảng có ID ổn định M:L123 hoặc G:L68 trên baseline này, kể cả từng hàng bảng, công thức, checklist, ví dụ và trường hợp biên. Dùng node tools/validation/run.mjs trace M:1580 hoặc trace G:68 để đọc lại. Các khoảng liên tiếp bao gồm cả dòng trắng và marker. Không tính heading trong khối mã mẫu. Chạy `node tools/validation/run.mjs audit` để xuất bảng TSV từng dòng, trong đó mã bất biến có tiền tố riêng và mã kiểm thử trỏ đến dòng chuẩn.',
    'Các mục tham chiếu trạng thái của phase liên quan, không chứng nhận từng dòng đã chạy. GDD là ý đồ, chỉ áp dụng sau chuyển thể §1.2, loại yếu tố Roblox và monetization. Xác minh bằng cách đối chiếu từng dòng với guide, thực thi ca nguồn và đọc bằng chứng theo [DoD](rules/DEFINITION_OF_DONE.md). INV ở §3.11 là bất biến riêng, Test ID nằm trong §11.3. Mỗi thẻ task có phép thử CF bổ sung.',
    '## Mục và khoảng nguồn',
    table(['ID gốc','Phạm vi','Đích','Phase','Phép kiểm','Trạng thái phase'],sectionRows),
    '## Task và phép kiểm',table(['§10','Task','Đọc thêm','Kiểm tra gốc và đối chứng','Trạng thái'],[...m.tasks.values()].map(t=>[src(trace,t,'L'+t.at),taskLink(trace,t.id),link(trace,m.sections.get(t.key).guide.file),fmt(t.checks)+' · CF-'+t.id,db.tasks[t.id].status])),
    '## Test và fixture', 'Đọc thiết lập và kết quả chuẩn bằng liên kết từng ID. Cột dưới cho biết nơi đối chiếu, kể cả test liên quan ở phase khác. P14 rà toàn bộ. Đọc [cách tạo fixture](testing/FIXTURES.md) trước khi chạy.',
    table(['ID','Mục','Phase đối chiếu','Phương pháp'],[...m.tests.values(),...m.fixtures.values()].map(x=>[src(trace,x,x.id),x.section,fmt(ps.filter(p=>p.checks.includes(x.id)||p.codes.includes(x.id)||techPhases[x.id]?.includes(p.id)).map(p=>p.id)),m.tests.has(x.id)?'So kết quả bắt buộc với thực đo':'Dựng lại, so bất biến và dấu vết']))])
}
const approvedStatus=s=>s==='VERIFIED'||s==='DEPLOYED'
export const techPhases={NUM_BIGINT_01:'P01 P09',TIME_OFFLINE_01:'P10',TIME_OFFLINE_02:'P10',TIME_BUFF_01:'P10',RNG_REPLAY_01:'P01 P06 P10',ALLOC_01:'P08',ALLOC_02:'P08',MACHINE_01:'P07',ORDER_01:'P08',ORDER_COOLDOWN_01:'P09 P10',SAVE_EPOCH_01:'P01 P14',SAVE_IMPORT_01:'P01 P14',OFF_LONG_01:'P10',OFF_COMPARE_01:'P10',CLOCK_01:'P10 P12'}
