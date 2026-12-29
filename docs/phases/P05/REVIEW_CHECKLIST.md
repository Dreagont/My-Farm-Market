# P05 · Review trước khi chuyển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đọc lại [nguồn gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2917-L2945), diff và artifact. Theo [quy trình review](../../rules/REVIEW_WORKFLOW.md). Ghi kết quả vào biên bản, giữ checklist này làm mẫu.

- [ ] Kiểm tra rate, vé và item free. Stock → Warning → Active → receipt → Summary. Bệ → chăm → latch → Resolve.
- [ ] Giữ vé và lựa chọn qua reload. So cẩu bị skip với hoạt cảnh đủ, thử bán và trưng bày cạnh tranh.
- [ ] Đối chiếu báo kệ trống và restock với receipt. Đặt camera khi xe và cẩu trùng nhau.
- [ ] Đo pool khách và FX khi Rush. Giới hạn scale, không cắt số giao dịch hay dùng combo làm tiền.

## Tìm một kết quả giống đúng nhưng sai cơ chế

- [ ] [P05.01](TASKS.md#task-p05-01) · Bán hết trước khi gọi Rush → vé chưa dùng không mất.
- [ ] [P05.02](TASKS.md#task-p05-02) · Chờ qua mốc khi chưa có sale → không khởi chạy bằng giờ đơn thuần.
- [ ] [P05.03](TASKS.md#task-p05-03) · Tăng NPC nhưng chỉ có một món → không trả tiền combo hoặc lượt dư.
- [ ] [P05.04](TASKS.md#task-p05-04) · Chỉ tiếp kệ nửa sau event → tách rõ nhu cầu hụt và lượng bán thật.
- [ ] [P05.05](TASKS.md#task-p05-05) · Đóng/mở summary hai lần → tổng receipt không đổi, không thưởng thêm.
- [ ] [P05.06](TASKS.md#task-p05-06) · Đặt bệ trên map có lưới 36 ô, thử lại F20 ở P11 → bệ vẫn riêng, không có chu kỳ thứ hai đồng thời.
- [ ] [P05.07](TASKS.md#task-p05-07) · Không chăm lượt đầu → đủ cẩu theo thời gian cơ bản 7 phút.
- [ ] [P05.08](TASKS.md#task-p05-08) · Feed khi chỉ có sample khóa hoặc hàng escrow → không tiêu.
- [ ] [P05.09](TASKS.md#task-p05-09) · Đổi cân nặng qua 10.000 kg → số thật tăng, bounds hiển thị chịu trần.
- [ ] [P05.10](TASKS.md#task-p05-10) · Reload giữa cẩu và Resolve → một PendingChoice, không tự bán.
- [ ] [P05.11](TASKS.md#task-p05-11) · Skip hai lần rồi trưng bày → không trả tiền hay reroll.
- [ ] [P05.12](TASKS.md#task-p05-12) · Ép xe ghé khi chọn Mega → không giật camera hoặc làm mất lựa chọn.

## Đóng cổng

- [ ] Rà lại mọi mục [nghiệm thu](ACCEPTANCE.md) với kết quả và bằng chứng gắn build.
- [ ] Đã sửa và chạy lại từng lỗi chặn, xem ảnh mới khi có thay đổi nhìn thấy.
- [ ] Đối chiếu [sổ tiến độ](../../progress.md), scope, giới hạn, việc kế và trạng thái live theo [§11.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488).
