# P10 · Review trước khi chuyển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đọc lại [nguồn gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3070-L3102), diff và artifact. Theo [quy trình review](../../rules/REVIEW_WORKFLOW.md). Ghi kết quả vào biên bản, giữ checklist này làm mẫu.

- [ ] Kiểm tra schedule, owner và reducer online. Wall interval → phân đoạn → workQ → events → durable chunk → report.
- [ ] Commit state, watermark và reportId cùng nhau. Kiểm bản config cũ, crash worker, lùi giờ và resume khi writer đổi.
- [ ] Progress nếu lâu, chi phí thật, nguyên nhân dừng, mẫu nổi bật và lựa chọn chờ. Nút đóng chỉ đánh dấu đã xem.
- [ ] Đo 1/7/30 ngày, CPU, bộ nhớ và đoạn chặn UI. So engine chuẩn. Không cap hoặc thay RNG bằng kỳ vọng.

## Tìm một kết quả giống đúng nhưng sai cơ chế

- [ ] [P10.01](TASKS.md#task-p10-01) · Phát hide hai lần trước resume → chỉ tính một đoạn vắng.
- [ ] [P10.02](TASKS.md#task-p10-02) · So F30 ở 70% và 90% trong 8 giờ → đúng 5h36 và 7h12 work.
- [ ] [P10.03](TASKS.md#task-p10-03) · Buff hết giữa khoảng vắng → sau deadline dùng tốc độ mới, không kéo dài buff.
- [ ] [P10.04](TASKS.md#task-p10-04) · Chia 24 giờ thành 24 đoạn offline cùng lịch/seed, giữ remainder → cùng state kinh tế.
- [ ] [P10.05](TASKS.md#task-p10-05) · So batch với engine tham chiếu trước và sau ngưỡng đầy kho → ledger và cursor trùng.
- [ ] [P10.06](TASKS.md#task-p10-06) · Đổi kích thước chunk → cùng record, protected qty và trạng thái RNG.
- [ ] [P10.07](TASKS.md#task-p10-07) · Có Harvester nhưng tắt so với chưa mua → cùng dừng ở một vụ chín.
- [ ] [P10.08](TASKS.md#task-p10-08) · Đầy kho, Auto Stocker bật và kệ đang bán → consumer giải phóng chỗ, nguồn chạy lại, không chia lặp.
- [ ] [P10.09](TASKS.md#task-p10-09) · Tắt worker sau READY trước COMMITTED → resume từ mốc durable gần nhất.
- [ ] [P10.10](TASKS.md#task-p10-10) · Lùi đồng hồ một ngày rồi trả lại → không giảm watermark hoặc cấp lại quà.
- [ ] [P10.11](TASKS.md#task-p10-11) · Thêm chi phí feed trong khoảng vắng → báo net khớp ví, không nhầm gross.
- [ ] [P10.12](TASKS.md#task-p10-12) · Tắt FX sau 30 ngày → còn lựa chọn chờ và record thật, không phát từng chuyến.
- [ ] [P10.13](TASKS.md#task-p10-13) · Abort commit report → không có watermark mới với state cũ hoặc nhân thưởng.
- [ ] [P10.14](TASKS.md#task-p10-14) · So 30 ngày với 1+7+22 cùng mode → cùng kinh tế, ghi cả thời gian và bộ nhớ.
- [ ] [P10.15](TASKS.md#task-p10-15) · Tách chunk trước/sau biên giờ → chỉ reset theo kỳ, không theo số lần mở lại.
- [ ] [P10.16](TASKS.md#task-p10-16) · Mở browser khác với profile trống → thấy đường backup/import và giải thích save cục bộ.

## Đóng cổng

- [ ] Rà lại mọi mục [nghiệm thu](ACCEPTANCE.md) với kết quả và bằng chứng gắn build.
- [ ] Đã sửa và chạy lại từng lỗi chặn, xem ảnh mới khi có thay đổi nhìn thấy.
- [ ] Đối chiếu [sổ tiến độ](../../progress.md), scope, giới hạn, việc kế và trạng thái live theo [§11.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488).
