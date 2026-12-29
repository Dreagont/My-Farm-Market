# P00 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

## Phase outcomes

- Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.
- Đối chiếu git status, log, branch, tree và Pages thực. HTML demo + entry preview → Vite base → dist → CI → URL và buildId.
- Chưa có save thật. Ghi hiện trạng, khả năng rollback và đường tách DB trước P03. Không nhập 1.250.
- Mở hai URL dưới base. Cố tình lỗi một asset, đọc Loading, Retry và nhận diện build.
- Đo cold load riêng với thời gian sẵn điều khiển. Không thêm service worker, không dùng script exit 0 rỗng.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P00.01](TASKS.md#task-p00-01) | Ghi commit gốc, file có sẵn, hành vi demo, trạng thái build/deploy đã biết |
| [P00.02](TASKS.md#task-p00-02) | Có cách xem lại đúng mã gốc; không ghi đè thay đổi ngoài phạm vi |
| [P00.03](TASKS.md#task-p00-03) | Cài bằng npm ci trên checkout sạch, build được |
| [P00.04](TASKS.md#task-p00-04) | Module mẫu import một chiều; không có gameplay trong renderer |
| [P00.05](TASKS.md#task-p00-05) | Mỗi script chạy đúng việc, lỗi trả exit code khác 0 |
| [P00.06](TASKS.md#task-p00-06) | Cả hai URL hoạt động dưới đường dẫn repo, không giả định origin root |
| [P00.07](TASKS.md#task-p00-07) | Thấy build ID, lỗi tải có Retry, không trắng màn hình |
| [P00.08](TASKS.md#task-p00-08) | Fixture content sai làm test thất bại với ID gây lỗi |
| [P00.09](TASKS.md#task-p00-09) | Một lỗi cố ý trên nhánh thử chặn check; bỏ lỗi sau khi kiểm chứng |
| [P00.10](TASKS.md#task-p00-10) | Workflow phát hành có artifact và URL; không lộ khóa hoặc file tạm |
| [P00.11](TASKS.md#task-p00-11) | Không tạo file ảnh giả hoặc coi concept là sprite runtime; mọi asset có origin và approval. |
| [P00.12](TASKS.md#task-p00-12) | Người khác làm lại được từ checkout sạch |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
