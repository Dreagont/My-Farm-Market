# P14 · Review trước khi chuyển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đọc lại [nguồn gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3188-L3215), diff và artifact. Theo [quy trình review](../../rules/REVIEW_WORKFLOW.md). Ghi kết quả vào biên bản, giữ checklist này làm mẫu.

- [ ] Kiểm tra lịch sử schema, artifact và phạm vi 1.0. Candidate → ma trận → sửa → chạy lại → HTTPS/buildId → diễn tập phục hồi.
- [ ] Chạy từng schema đã phát hành, tương lai và hỏng. Rollback chỉ khi tương thích, nếu không thử hotfix.
- [ ] Chạy các nhánh người mới và endgame trên ma trận. Ghi tách emulation, người thật, môi trường chưa có.
- [ ] Đo p95 desktop 16,7 ms, mobile 33,3 ms, rò 30 phút, cold load và catch-up. Không suy FPS từ build.

## Tìm một kết quả giống đúng nhưng sai cơ chế

- [ ] [P14.01](TASKS.md#task-p14-01) · Bỏ một ca chặn release khỏi biên bản → không thể kết luận sẵn sàng.
- [ ] [P14.02](TASKS.md#task-p14-02) · Bỏ xe và giữ Mega trong đường không may → đo tới Research bằng UI và ghi chỗ kẹt.
- [ ] [P14.03](TASKS.md#task-p14-03) · Đổi chiến lược đầu tư ở cùng seed → ghi dòng tiền và ETA cho từng mốc, phân biệt người và bot.
- [ ] [P14.04](TASKS.md#task-p14-04) · Mua Max rồi hoàn/hủy luân phiên → không tạo lợi nhuận rỗng hoặc tăng Rank.
- [ ] [P14.05](TASKS.md#task-p14-05) · Cùng save và viewport trên ba engine → ghi sai khác, tách thiết bị thật.
- [ ] [P14.06](TASKS.md#task-p14-06) · So cảnh nhẹ và nặng trên cùng preset → lưu mẫu p95 và diễn biến bộ nhớ 30 phút.
- [ ] [P14.07](TASKS.md#task-p14-07) · Thêm Rush và mưa vào farm kín → đo lại chi phí, không gỡ nội dung.
- [ ] [P14.08](TASKS.md#task-p14-08) · Thử từng schema đã phát hành và schema tương lai → không reset hay ghi đè save lạ.
- [ ] [P14.09](TASKS.md#task-p14-09) · Ngắt giữa commit khi mất writer → không nhân tiền, có lối phục hồi.
- [ ] [P14.10](TASKS.md#task-p14-10) · Xóa nguồn mở SKU trong bản thử → chặn dù vẫn đủ số ID.
- [ ] [P14.11](TASKS.md#task-p14-11) · Từ chối xuất dữ liệu rồi xem request mạng → không có save hoặc telemetry tự gửi.
- [ ] [P14.12](TASKS.md#task-p14-12) · Đổi build sau báo cáo → không dùng chứng cứ cũ cho candidate mới khi chưa đối chiếu.
- [ ] [P14.13](TASKS.md#task-p14-13) · Mở URL HTTPS từ cache cũ rồi refresh → build ID và base đúng, save còn nguyên.
- [ ] [P14.14](TASKS.md#task-p14-14) · Dùng artifact trước không đọc schema mới trong môi trường thử → ngăn ghi, thử hotfix tương thích.
- [ ] [P14.15](TASKS.md#task-p14-15) · Còn một blocker trong danh sách → không đóng P14 hay đẩy hạng mục bắt buộc qua roadmap.

## Đóng cổng

- [ ] Rà lại mọi mục [nghiệm thu](ACCEPTANCE.md) với kết quả và bằng chứng gắn build.
- [ ] Đã sửa và chạy lại từng lỗi chặn, xem ảnh mới khi có thay đổi nhìn thấy.
- [ ] Đối chiếu [sổ tiến độ](../../progress.md), scope, giới hạn, việc kế và trạng thái live theo [§11.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488).
