# P10 · Kiểm thử

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Chạy ca tương ứng với diff, thử lại từ dữ liệu sạch và kiểm cổng gốc trước khi đóng. Mã §11 chỉ phép kiểm trong bảng gốc. Khi thiếu hệ thống ở phase sau, ghi rõ phần chưa chạy và phase phải chạy lại. P14 đối chiếu toàn ma trận.

## Thiết lập

Kiểm tra schedule, owner và reducer online. Wall interval → phân đoạn → workQ → events → durable chunk → report.

Commit state, watermark và reportId cùng nhau. Kiểm bản config cũ, crash worker, lùi giờ và resume khi writer đổi.

Dựng theo [TIME_OFFLINE_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L985) · [TIME_OFFLINE_02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L986) · [TIME_BUFF_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L987) · [RNG_REPLAY_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L988) · [ORDER_COOLDOWN_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L993) · [OFF_LONG_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L996) · [OFF_COMPARE_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L997) · [CLOCK_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L998) · [F30_OFFLINE_CONTINUOUS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3266) · [F31_OFFLINE_BLOCKED](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3267) · [F32_CALENDAR_BOUNDARY](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3268) · [F41_SAVE_FAULTS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3270). Với fixture giai đoạn sau chỉ dùng tiền điều kiện có thể tạo hợp lệ. Tra [fixture kỹ thuật và trạng thái](../../testing/FIXTURES.md).

## Ma trận nguồn

| ID | Thao tác | Kết quả yêu cầu | Cổng gốc |
|---|---|---|---|
| [OFF-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3342) | F30, 8 giờ offline 70%, không RNG/buff | Bằng 5 giờ 36 phút sản xuất chuẩn 100%; không nhân 70% từng máy | P10 |
| [OFF-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3343) | 8 giờ, buff chỉ sống 2 giờ thực | Buff không kéo dài thành 2/0.7 giờ; không áp hồi tố cả đêm | P10 |
| [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3280) | Buff hết, vụ chín, đơn đủ cùng timestamp | Thứ tự sự kiện đúng chương 3; kết quả ổn định | P05/P08/P10 |
| [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3279) | Advance một lần vs nhiều chunk đến cùng timestamp | State kinh tế giống nhau; không trả thưởng lại ở biên | P01/P10 |
| [OFF-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3351) | Mutation pile lớn sau nhiều ngày | Tất cả qty được bảo vệ; record exact không bịa cân từng món | P10/P11 |
| [OFF-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3344) | Không Harvester, vắng 1 ngày | Ruộng chín rồi dừng; không tự có nhiều vụ | P10 |
| [OFF-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3345) | Máy thiếu input rồi được nguồn khác cung cấp | Chạy tiếp đúng thời điểm có input/chỗ; không đợi cả kỳ offline kết thúc | P10 |
| [ALLOC-BLOCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3314) | 100 món, xuất25%, kho/kệ đầy; nhận dần75pending qua nhiều tick | Xe luôn25, phần thường75; không chia lại pending hoặc toàn kho free | P08/P10 |
| [OFF-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3349) | Đóng tab giữa worker/chunk/commit | Khôi phục từ checkpoint hợp lệ, không tính trùng khoảng | P10 |
| [OFF-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3350) | Clock lùi rồi tiến lại | Không giảm watermark, không nhận lại grant/kỳ | P10/P12 |
| [OFF-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3348) | Reload liên tiếp sau báo cáo | Không cộng tiền/RP/sản lượng thêm | P10 |
| [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3434) | Tắt âm/giảm chuyển động rồi Rush/Mega/kỷ lục | Mọi thông tin và phần thưởng vẫn đủ; hình không nháy mạnh | web |
| [OFF-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3347) | Full chain+lặp đơn, 1/7/30 ngày | Không cắt thời gian im lặng; báo blocked times và hàng còn hợp lệ | P10/P14 |
| [OFF-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3346) | Auto-buy có budget, vắng 7 ngày | Chi không vượt ngân sách đã đặt; dừng đúng khi không đủ | P10 |
| [WEB-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3426) | Xuất save → chơi thêm → import bản trước có preview | Dữ liệu thay sau xác nhận; backup bản mới còn theo policy | web |

## Thử phản chứng

| Task | Thay điều kiện và kiểm kết quả |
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

## Walkthrough và hồi quy

Progress nếu lâu, chi phí thật, nguyên nhân dừng, mẫu nổi bật và lựa chọn chờ. Nút đóng chỉ đánh dấu đã xem.

Đo 1/7/30 ngày, CPU, bộ nhớ và đoạn chặn UI. So engine chuẩn. Không cap hoặc thay RNG bằng kỳ vọng.

Theo [Visual QA](../../testing/VISUAL_QA.md) khi có hình ảnh. Chạy [hồi quy](../../testing/REGRESSION_TESTS.md), ghi build, setup, seed, lệnh, kết quả thực, ảnh đã đọc và giới hạn. Rà [nghiệm thu](ACCEPTANCE.md) trước khi đóng.
