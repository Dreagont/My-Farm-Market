# P10 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

Kiểm tra schedule, owner và reducer online. Wall interval → phân đoạn → workQ → events → durable chunk → report.

Commit state, watermark và reportId cùng nhau. Kiểm bản config cũ, crash worker, lùi giờ và resume khi writer đổi.

Dùng [F30_OFFLINE_CONTINUOUS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2779) · [F31_OFFLINE_BLOCKED](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2780) · [F32_CALENDAR_BOUNDARY](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2781) · [F41_SAVE_FAULTS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2783) · [F56_SEED_BOOK](../../testing/V3_TEST_CASES.md#L106) · [F50_STAGE1_READY](../../testing/V3_TEST_CASES.md#L15) · [F51_STAGE2_MIXED](../../testing/V3_TEST_CASES.md#L16) · [F52_STAGE2_ALL_ANIMALS](../../testing/V3_TEST_CASES.md#L17) · [F53_STAGE3_EMPIRE](../../testing/V3_TEST_CASES.md#L18) · [F54_MIGRATION_FAULTS](../../testing/V3_TEST_CASES.md#L19) · [F55_MAP_SWITCH_RACE](../../testing/V3_TEST_CASES.md#L20); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [OFF-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2861) |  F30, 8 giờ offline 70%, không RNG/buff  /  Bằng 5 giờ 36 phút sản xuất chuẩn 100%; không nhân 70% từng máy  /  P10  | P10 |
| [OFF-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2862) | 8 giờ, buff chỉ sống 2 giờ thực  /  Buff không kéo dài thành 2/0.7 giờ; không áp hồi tố cả đêm  /  P10  | P10 |
| [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2795) |  Buff hết, vụ chín, đơn đủ cùng timestamp  /  Thứ tự sự kiện đúng chương 3; kết quả ổn định  /  P05/P08/P10  | P05 · P08 · P10 |
| [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2794) |  Advance một lần vs nhiều chunk đến cùng timestamp  /  State kinh tế giống nhau; không trả thưởng lại ở biên  /  P01/P10  | P01 · P10 |
| [OFF-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2870) |  Mutation pile lớn sau nhiều ngày  /  Tất cả qty được bảo vệ; record exact không bịa cân từng món  /  P10/P11  | P10 · P11 |
| [OFF-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2863) |  Không Harvester, vắng 1 ngày  /  Ruộng chín rồi dừng; không tự có nhiều vụ  /  P10  | P10 |
| [OFF-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2864) |  Máy thiếu input rồi được nguồn khác cung cấp  /  Chạy tiếp đúng thời điểm có input/chỗ; không đợi cả kỳ offline kết thúc  /  P10  | P10 |
| [ALLOC-BLOCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2831) |  100 món, xuất25%, kho/kệ đầy; nhận dần75pending qua nhiều tick  /  Xe luôn25, phần thường75; không chia lại pending hoặc toàn kho free  /  P08/P10  | P08 · P10 |
| [OFF-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2868) |  Đóng tab giữa worker/chunk/commit  /  Khôi phục từ checkpoint hợp lệ, không tính trùng khoảng  /  P10  | P10 |
| [OFF-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2869) |  Clock lùi rồi tiến lại  /  Không giảm watermark, không nhận lại grant/kỳ  /  P10/P12  | P10 · P12 |
| [OFF-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2867) |  Reload liên tiếp sau báo cáo  /  Không cộng tiền/RP/sản lượng thêm  /  P10  | P10 |
| [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2955) |  Tắt âm/giảm chuyển động rồi Rush/Mega/kỷ lục  /  Mọi thông tin và phần thưởng vẫn đủ; hình không nháy mạnh  | — |
| [OFF-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2866) |  Full chain+lặp đơn, 1/7/30 ngày  /  Không cắt thời gian im lặng; báo blocked times và hàng còn hợp lệ  /  P10/P14  | P10 · P14 |
| [OFF-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2865) |  Feed auto-buy có budget, vắng 7 ngày  /  Chi không vượt ngân sách đã đặt; dừng đúng khi không đủ  /  P10  | P10 |
| [WEB-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2947) |  Xuất save → chơi thêm → import bản trước có preview  /  Dữ liệu thay sau xác nhận; backup bản mới còn theo policy  | — |
| [CHEST-02](../../testing/V3_TEST_CASES.md#L112) |  F56, ten mixed and ten identical results, abort before complete, lost acknowledgement, stale epoch, conflicting ID, reload, two tabs, replay after 512 other commands  /  Either full old state or one debit and ten ordered results, including all levels and exact cursor. No reveal before commit  /  P04/P10/P17/P18  | P04 · P10 · P17 · P18 |
| [SIM-MAP-04](../../testing/V3_TEST_CASES.md#L69) |  Visible 0–60 s, hidden 60–600 s, visible 600–660 s  /  Một browser hidden thật, một headless replay; đổi map trước/sau hide  /  Cùng global work efficiency/economy; inactive view không áp 70% riêng; không bỏ hoặc đếm hai lần đoạn visibility  /  P10 P18  | P10 · P18 |
| [SIM-MAP-05](../../testing/V3_TEST_CASES.md#L70) |  F53 feed exhausted and discovery threshold crossed mid-interval, quota/budget, UTC rollover; vắng 1/7/30/365 ngày  /  Reference exact so batched; ngắt/resume checkpoint cùng target  /  Cùng ledger/RNG/pending/budgets/terminal; không cap ngày; report không claim coin lại; ghi CPU/memory thực  /  P10 P14  | P10 · P14 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P10.01](TASKS.md#task-p10-01) | Phát hide hai lần trước resume → chỉ tính một đoạn vắng. |
| [P10.02](TASKS.md#task-p10-02) | So F30 ở 70% và 90% trong 8 giờ → đúng 5h36 và 7h12 work. |
| [P10.03](TASKS.md#task-p10-03) | Buff hết giữa khoảng vắng → sau deadline dùng tốc độ mới, không kéo dài buff. |
| [P10.04](TASKS.md#task-p10-04) | Chia 24 giờ thành 24 đoạn offline cùng lịch/seed, giữ remainder → cùng state kinh tế. |
| [P10.05](TASKS.md#task-p10-05) | So batch với engine tham chiếu trước và sau ngưỡng đầy kho → ledger và cursor trùng. |
| [P10.06](TASKS.md#task-p10-06) | Đổi kích thước chunk → cùng record, protected qty và trạng thái RNG. |
| [P10.07](TASKS.md#task-p10-07) | Có Harvester nhưng tắt so với chưa mua → cùng dừng ở một vụ chín. |
| [P10.08](TASKS.md#task-p10-08) | Đầy kho, Auto Stocker bật và kệ đang bán → consumer giải phóng chỗ, nguồn chạy lại, không chia lặp. |
| [P10.09](TASKS.md#task-p10-09) | Tắt worker sau READY trước COMMITTED → resume từ mốc durable gần nhất. |
| [P10.10](TASKS.md#task-p10-10) | Lùi đồng hồ một ngày rồi trả lại → không giảm watermark hoặc cấp lại quà. |
| [P10.11](TASKS.md#task-p10-11) | Thêm chi phí feed trong khoảng vắng → báo net khớp ví, không nhầm gross. |
| [P10.12](TASKS.md#task-p10-12) | Tắt FX sau 30 ngày → còn lựa chọn chờ và record thật, không phát từng chuyến. |
| [P10.13](TASKS.md#task-p10-13) | Abort commit report → không có watermark mới với state cũ hoặc nhân thưởng. |
| [P10.14](TASKS.md#task-p10-14) | So 30 ngày với 1+7+22 cùng mode → cùng kinh tế, ghi cả thời gian và bộ nhớ. |
| [P10.15](TASKS.md#task-p10-15) | Tách chunk trước/sau biên giờ → chỉ reset theo kỳ, không theo số lần mở lại. |
| [P10.16](TASKS.md#task-p10-16) | Mở browser khác với profile trống → thấy đường backup/import và giải thích save cục bộ. |

## Regression and recording

Progress nếu lâu, chi phí thật, nguyên nhân dừng, mẫu nổi bật và lựa chọn chờ. Nút đóng chỉ đánh dấu đã xem.

Đo 1/7/30 ngày, CPU, bộ nhớ và đoạn chặn UI. So engine chuẩn. Không cap hoặc thay RNG bằng kỳ vọng.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
