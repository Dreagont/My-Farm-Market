# P08 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.
- Kiểm Stage 2, supermarket T4 và ba SKU đã bán. Shared available → escrow → dispatch → receipt/RP → Research. Giữ tutorial ID, chuyển milestone khỏi first 30.
- Snapshot khi Accept, giữ remainder và terminal outcome. Thử cancel khi đầy, crash trước hoạt cảnh.
- Thấy quota, ETA, lý do rate 0, hướng phục hồi và thay đổi sau mua node. Chơi lại bỏ xe/giữ Mega.
- Đo hành trình sau Grand Opening theo WEB_BALANCE_V3; first 30 kết thúc Family Farm tự động và expansion preview.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P08.01](TASKS.md#task-p08-01) | Chuyển hàng không tính là sale; preview mở rộng không tự mở export. |
| [P08.02](TASKS.md#task-p08-02) | Không áp mốc 1000 món tuyến mẫu lên chuyến hướng dẫn |
| [P08.03](TASKS.md#task-p08-03) | Level tăng sau accept không tăng số phải giao |
| [P08.04](TASKS.md#task-p08-04) | Mỗi order có một terminal outcome |
| [P08.05](TASKS.md#task-p08-05) | Bốn lô 1 món 25% tổng xuất 1 món |
| [P08.06](TASKS.md#task-p08-06) | Ví dụ 120−20 reserve→xuất 10→còn 90 đúng tổng |
| [P08.07](TASKS.md#task-p08-07) | Không chuyển nhầm recipe input hoặc đồ khóa |
| [P08.08](TASKS.md#task-p08-08) | Spam/reload nhận đúng một lần |
| [P08.09](TASKS.md#task-p08-09) | Không mất hàng nếu kho đầy; không RP |
| [P08.10](TASKS.md#task-p08-10) | Hiện cần trồng/mở máy/mở quyền trồng thay “0 phút” Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate. |
| [P08.11](TASKS.md#task-p08-11) | Chuyến đầu đủ mua; chỉ số hiển thị thay đổi thật |
| [P08.12](TASKS.md#task-p08-12) | Từ chối không mất hàng; accept dùng availability mới |
| [P08.13](TASKS.md#task-p08-13) | Không bị chờ lịch 15 phút mới tiến |
| [P08.14](TASKS.md#task-p08-14) | Skip hint không skip quyền mở và quà còn hợp lệ. Each active step has English guidance and a usable recovery path. |
| [P08.15](TASKS.md#task-p08-15) | Ghi thời gian, cashflow và điều kiện; không yêu cầu Research ở phút 30, không bỏ tutorial IDs cũ. |
| [P08.16](TASKS.md#task-p08-16) | Không khóa tiến độ; có chỉ dẫn khôi phục |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
