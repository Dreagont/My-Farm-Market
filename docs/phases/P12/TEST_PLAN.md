# P12 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

Kiểm tra UTC, ưu tiên sự kiện và entitlement. Epoch → snapshot → hành động → deadline/claim → lịch sử.

Lưu grantId, quyền đã earned và watermark. Thử hai phía nửa đêm, qua tuần, lùi đồng hồ và bỏ sự kiện.

Dùng [F20_FULL_FARM](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2776) · [F32_CALENDAR_BOUNDARY](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2781) · [F56_SEED_BOOK](../../testing/V3_TEST_CASES.md#L106); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [OFF-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2869) |  Clock lùi rồi tiến lại  /  Không giảm watermark, không nhận lại grant/kỳ  /  P10/P12  | P10 · P12 |
| [LUCK-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2811) |  Đổi chế độ full/reduced-quality  /  Distribution và state kinh tế không đổi  /  P06/P13  | P06 · P13 |
| [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2795) |  Buff hết, vụ chín, đơn đủ cùng timestamp  /  Thứ tự sự kiện đúng chương 3; kết quả ổn định  /  P05/P08/P10  | P05 · P08 · P10 |
| [VIP-OFF-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2852) |  Hai lần thử độc lập với VIP thường. A ẩn 60 phút giữa Rush. B ẩn ngắn rồi quay lại trước khi Rush kết thúc, đi qua mốc phút UTC khi đã active  /  A Rush cũ kết thúc, không bù 60 lượt. B chờ tối đa một lượt mới, xét một lần khi hết Rush hoặc bỏ nếu ẩn lại. Offer có đủ 90 giây thực từ lúc phát  /  P12  | P12 |
| [EVENT-CAP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2849) |  Black Friday trùng Rush  /  Checkout event multiplier ×10, không ×20; giá không bị BF nhân  /  P12  | P12 |
| [NIGHT-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2850) |  Offer snapshot mẫu đã khóa; đổi nguồn rồi bấm nhận  /  Yêu cầu xác nhận đúng mẫu; nguồn không còn hợp lệ thì fail, không thay mẫu/reroll  /  P12  | P12 |
| [FEST-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2851) |  Cargo chưa đủ tại deadline hoặc hoàn thành trước deadline  /  Chưa đủ hoàn cargo; hoàn thành giữ entitlement grant 110% base +2 phân, không RP/Rank  /  P12  | P12 |
| [EXP-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2838) |  Đơn thường qua 24 h; event hết hạn ở biên  /  Thường vẫn Active; event hoàn hàng theo luật đúng timestamp  /  P09/P12  | P09 · P12 |
| [QUEST-ROLL-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2853) |  Complete chưa claim rồi rollover ngày/tuần  /  Reward snapshot còn; fallback không đổi giữa kỳ và chưa Export không cấp RP  /  P12  | P12 |
| [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2796) |  Gửi lặp cùng commandId sau receipt  /  Không thay state lần hai; trả kết quả đã áp dụng  /  P01  | P01 |
| [CHEST-03](../../testing/V3_TEST_CASES.md#L113) |  Exhaust each interval, empty pool, gated Galaxy, missed Truck, expiration, Lucky, event, Planter at zero  /  One genuine copy per valid opening, no reroll or direct sale, feed budget intact, no mastery windfall  /  P04/P06/P07/P08/P09/P11/P12  | P04 · P06 · P07 · P08 · P09 · P11 · P12 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P12.01](TASKS.md#task-p12-01) | Cùng UTC khác timezone → cùng epoch và entitlement. |
| [P12.02](TASKS.md#task-p12-02) | So phút 9 và phút 12 với FX tắt → đổi weather đúng biên thật. |
| [P12.03](TASKS.md#task-p12-03) | Vụ đi qua biên mưa rồi reload → đúng timeline và chỉ một kết quả mẫu. |
| [P12.04](TASKS.md#task-p12-04) | A vắng 60 phút → Rush hết, không bù lượt. B trở lại trước khi Rush hết, đi qua mốc phút khi đang chơi → xét một lượt chờ lúc hết bận, phát thì có đủ 90 giây. Ẩn lại trước khi xét phải bỏ lượt. Xem hai nhánh trong INTEGRATION_TESTS. |
| [P12.05](TASKS.md#task-p12-05) | Ghép Black Friday với Rush → checkout event tối đa ×10 và giá không nhân. |
| [P12.06](TASKS.md#task-p12-06) | Khóa hoặc chuyển mẫu sau snapshot → không bán mẫu thay thế, cần đúng xác nhận. |
| [P12.07](TASKS.md#task-p12-07) | Đổi lượng góp từ thiếu 1 sang đủ trước hạn → hoàn hoặc grant, không cả hai. |
| [P12.08](TASKS.md#task-p12-08) | Hai bản sao cùng state, thử riêng ngay trước và đúng deadline → hết hạn thắng khi trùng, đơn thường vẫn mở. |
| [P12.09](TASKS.md#task-p12-09) | Đủ mục tiêu trước 00:00 UTC 1 ms, claim sau → giữ quyền cũ, chưa mở Export không nhận RP. |
| [P12.10](TASKS.md#task-p12-10) | Sang tuần sau kỷ lục → chỉ reset bảng tuần, không mất lifetime. |
| [P12.11](TASKS.md#task-p12-11) | Lùi giờ rồi claim cùng kỳ từ tab khác → không nhân quà. |
| [P12.12](TASKS.md#task-p12-12) | Tăng lịch sử qua nhiều kỳ → gộp log không xóa earned entitlement. |
| [P12.13](TASKS.md#task-p12-13) | Vắng 7 ngày, bỏ qua xe → nhận táo ở shop đúng một lần, giữ quyền trồng. |

## Regression and recording

Khi Rush, VIP và xe trùng, không giật camera. Đọc hạn, giá, đóng góp và kết quả hoàn trước xác nhận.

Đo số bản ghi sau nhiều kỳ. Không replay từng thông báo, không xóa quyền chưa claim để giảm bộ nhớ.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
