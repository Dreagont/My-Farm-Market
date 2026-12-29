# Bắt đầu và phục hồi một phiên

## Chọn đúng phạm vi

Đọc [AGENTS](../../AGENTS.md), [progress](../progress.md), [phase status](../PHASE_STATUS.md), [decisions](../decisions.md), [issues](../KNOWN_ISSUES.md). Đọc hướng dẫn cục bộ của module sắp sửa. Nếu mới bắt đầu cả dự án, nắm hợp đồng §0–4, P00–P03 và §12 theo [§0.1](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-0.1). Sau đó dùng [index](../DOCUMENT_INDEX.md) theo từng task. Khi mất context không dựa vào ký ức chat.

~~~sh
git branch --show-current
git rev-parse HEAD
git status --short --branch
git diff
git diff --cached
node tools/validation/run.mjs check
node tools/validation/run.mjs status
node tools/validation/run.mjs context P07.06
~~~

Thay ID bằng task đủ điều kiện hiện tại. Lệnh context in thẻ, mục nguồn chính và ca thử, không thay các đoạn nguồn liên quan trong guide. Dùng `trace M:42` để tra dòng 42 của Master Plan hiện tại; số dòng thay đổi theo revision. Đọc OVERVIEW, TASKS, ACCEPTANCE, TEST_PLAN và REVIEW_CHECKLIST của phase. Khi thay đổi giao thức chung hoặc thấy xung đột, mở rộng theo source contract của task, caller và Master Plan §11.

## Đối chiếu trước khi sửa

- HEAD khác checkpoint có thể do chính commit ghi checkpoint. Dùng log, diff và bằng chứng xác định phần thay đổi. Không reset thay đổi người dùng. So schema, content pack, lockfile và build đang chạy với biên bản.
- Nếu code đã có nhưng tiến độ còn PLANNED, kiểm code và chạy lại phần cần thiết trước khi nâng trạng thái. Nếu ghi VERIFIED mà bằng chứng mất, dừng dùng kết quả đó, hạ trạng thái liên quan và mở lại các cổng phụ thuộc bị ảnh hưởng cùng lần cập nhật.
- Khi bị compact hoặc ngắt giữa lần ghi, đối chiếu file sổ với diff và artifact trước khi sync. Giữ bản chỉnh tay còn cần thiết ở đúng nguồn. Một checkpoint có thể trỏ tới task vừa hoàn thành. Nếu không còn dang dở, chọn bước từ status sau khi rà soát.
- Nếu bản sinh lệch, xem nguyên nhân. Nếu mất tài liệu gốc, khôi phục đúng phiên bản trước khi dựa vào mapping. Không sửa hash chỉ để check xanh.

## Hai lần vào việc mẫu

**P00.01** · Xem HEAD mới, root, demo, nguồn Pages, workflow, thay đổi chưa commit. Ghi trạng thái quan sát được vào docs/baseline.md. Không lấy SHA lịch sử ở §0.4 làm HEAD mới.

**Giữa P07** · Ví dụ P00–P06 có biên bản và P07.01–05 đã đạt, P07.06 đang làm. Kiểm snapshot input, reservation và mẻ đã trừ táo. Tái hiện kho đầy, reload, giải phóng một chỗ. Đầu ra phải chỉ nhận được một lần. Nếu thiếu bằng chứng P07.05, giải quyết dependency trước. Đừng tự phát ba quả táo rồi nhận là chơi từ đầu thành công.

## Ghi trước khi đổi phiên

Cập nhật [progress.json](../progress.json) theo [định dạng](../../tools/validation/README.md). Ghi task hiện tại, phạm vi còn lại, file thay đổi, quyết định, lỗi, test, phiên bản, tài liệu và một hành động cụ thể có input và kết quả mong muốn. Giữ log có giá trị lâu dài trong evidence. Chạy sync, check và xem diff. Khi phiên kết thúc dùng [prompt tiếp tục](../../RESUME_PROMPT.md).


## Resume at V3 boundaries

- Before expansion: inspect the quote revision, requirements, candidate placement, writer lease and pending command ID. A preview is not a committed stage. Resume P17.03 or P18.03 only after their dependencies are verified.
- After a crash during expansion: load the authoritative current/backup result first. Replaying presentation or a command with the same ID cannot charge again. Restore camera/selection only after the recovered map registry is known.
- After switching maps: inspect activeMapId, requested generation token, asset leases and listeners. Presentation lifecycle must not restart production or discard an in-flight authoritative command.
- Missing visual evidence: reopen the affected visual task, preserve honest earlier results and collect current-build captures. Never create a fake image to satisfy the path validator.
- Use [V2→V3 mapping](../V2_TO_V3_MAPPING.md) for old IDs. P15–P19 are inserted by dependencies, so numeric phase order is not execution order.

`tools/validation/v3-model.json` owns the task graph. `progress.json` owns status/evidence. Editing generated phase pages is not a durable fix; edit the corresponding source, inspect the generated diff and run sync/check.
