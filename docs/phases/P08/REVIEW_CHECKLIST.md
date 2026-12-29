# P08 · Review trước khi chuyển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đọc lại [nguồn gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3006-L3038), diff và artifact. Theo [quy trình review](../../rules/REVIEW_WORKFLOW.md). Ghi kết quả vào biên bản, giữ checklist này làm mẫu.

- [ ] Kiểm tra ba SKU đã bán và tier. Nguồn sau reserve → escrow → dispatch → receipt/RP → Research. Đối chiếu tutorial theo action.
- [ ] Snapshot khi Accept, giữ remainder và terminal outcome. Thử cancel khi đầy, crash trước hoạt cảnh.
- [ ] Thấy quota, ETA, lý do rate 0, hướng phục hồi và thay đổi sau mua node. Chơi lại bỏ xe/giữ Mega.
- [ ] Đo mốc first30 với thao tác thật. Không đổi giá để đạt giờ, không dùng grant ngoài thiết kế hoặc Lucky thuận lợi.

## Tìm một kết quả giống đúng nhưng sai cơ chế

- [ ] [P08.01](TASKS.md#task-p08-01) · Có tier 4 và ba SKU chỉ chuyển kho → bến chưa mở cho tới khi đủ SKU thực bán.
- [ ] [P08.02](TASKS.md#task-p08-02) · Đổi năng lực nguồn trước khi tạo thẻ → chuyến đầu theo snapshot riêng, không áp 1.000 cứng.
- [ ] [P08.03](TASKS.md#task-p08-03) · Nâng năng suất ngay sau Accept → quota, tuyến và thưởng vẫn cố định.
- [ ] [P08.04](TASKS.md#task-p08-04) · Hủy và giao tại cùng Ready → chỉ một trạng thái cuối.
- [ ] [P08.05](TASKS.md#task-p08-05) · Chia lô 4 thành 1+1+1+1 ở 25% → cùng xuất 1 với remainder đúng.
- [ ] [P08.06](TASKS.md#task-p08-06) · Giải phóng dần kho sau khi chia 100 → escrow vẫn 25, không chia lại 75.
- [ ] [P08.07](TASKS.md#task-p08-07) · Đặt reserve sau preview → deposit từ chối lượng đã bị giữ.
- [ ] [P08.08](TASKS.md#task-p08-08) · Ngắt sau commit trước hiệu ứng rồi Dispatch lại → không thêm RP hoặc tiền.
- [ ] [P08.09](TASKS.md#task-p08-09) · Hủy khi kho đầy → nhận dần đủ lượng cũ, không RP.
- [ ] [P08.10](TASKS.md#task-p08-10) · Tắt nguồn SKU cuối → không còn ETA hữu hạn, có lý do.
- [ ] [P08.11](TASKS.md#task-p08-11) · Bấm mua hai lần với đúng 10 RP → một hiệu ứng đo được, ví RP về 0.
- [ ] [P08.12](TASKS.md#task-p08-12) · Một món ở kho và một trên kệ → giữ quyền, chưa tính giờ. Đủ 2 cùng SKU tại một nguồn thì phát 90 giây khi hết bận. Khóa hàng sau preview không được bán hoặc tự đổi nguồn.
- [ ] [P08.13](TASKS.md#task-p08-13) · Đã có mưa tự nhiên trước mốc → không buộc đợi hoặc tặng trùng mưa hướng dẫn.
- [ ] [P08.14](TASKS.md#task-p08-14) · Bỏ hint và hoàn thành sớm một nhánh → quyền mở theo hành động, không softlock.
- [ ] [P08.15](TASKS.md#task-p08-15) · Không có bonus ngoài lượt bắt buộc → ghi giờ thật và cashflow đến Research, giữ quà tutorial, cấm dev grant.
- [ ] [P08.16](TASKS.md#task-p08-16) · Lỡ xe, bán táo và trưng bày Mega → vẫn mở đường tới Research khi tải lại.

## Đóng cổng

- [ ] Rà lại mọi mục [nghiệm thu](ACCEPTANCE.md) với kết quả và bằng chứng gắn build.
- [ ] Đã sửa và chạy lại từng lỗi chặn, xem ảnh mới khi có thay đổi nhìn thấy.
- [ ] Đối chiếu [sổ tiến độ](../../progress.md), scope, giới hạn, việc kế và trạng thái live theo [§11.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488).
