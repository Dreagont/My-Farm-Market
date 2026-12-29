# P07 · Review trước khi chuyển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đọc lại [nguồn gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2975-L3005), diff và artifact. Theo [quy trình review](../../rules/REVIEW_WORKFLOW.md). Ghi kết quả vào biên bản, giữ checklist này làm mẫu.

- [ ] Dựng chuỗi 5 ô §10/P07, chạy lại F10 ở P09. Kiểm tra reserve, pending, order tutorial. Apple → giữ 3 → start trừ 3 → 1 juice → kệ → sale. Tranh nguồn với máy thứ hai.
- [ ] Lưu recipe snapshot, feed, ngân sách và output chờ. Ngắt lúc kho đầy, dời máy và reload hai lần.
- [ ] Phân biệt máy thiếu input, bị chặn và tắt. Từ cảnh báo phải tới được nơi sửa. Chơi chuỗi 5 ô.
- [ ] Đo throughput thực và tiềm năng tách biệt. Không polling từng món, không cấp đầu vào dự phòng giả.

## Tìm một kết quả giống đúng nhưng sai cơ chế

- [ ] [P07.01](TASKS.md#task-p07-01) · Giao 7 rồi đủ 8 carrot trước khi có Export → chỉ đủ 8 mới nhận kit một lần.
- [ ] [P07.02](TASKS.md#task-p07-02) · Cắt feed giữa hai chu kỳ rồi thêm lại → không chết hoặc sản xuất miễn phí.
- [ ] [P07.03](TASKS.md#task-p07-03) · Dùng hết starter feed → còn đường mua lại, không tự cấp bộ mới.
- [ ] [P07.04](TASKS.md#task-p07-04) · Đổi recipe giữa mẻ và dời máy → 3 táo đã trừ chỉ ra 1 juice.
- [ ] [P07.05](TASKS.md#task-p07-05) · Hai máy cùng đòi 3 táo cuối → chỉ một máy nhận đủ nguyên liệu.
- [ ] [P07.06](TASKS.md#task-p07-06) · Kho đầy lúc máy xong, reload rồi giải phóng 1 chỗ → nhận đúng một juice.
- [ ] [P07.07](TASKS.md#task-p07-07) · Tắt giữa vụ rồi bật lại → không hồi tố hoặc tạo duration 0.
- [ ] [P07.08](TASKS.md#task-p07-08) · Thiếu hạt và còn tiền đúng bằng reserve → không mua hoặc đổi giống ngầm.
- [ ] [P07.09](TASKS.md#task-p07-09) · Thu tay trùng deadline auto → một cycleId chỉ ra một lần hàng.
- [ ] [P07.10](TASKS.md#task-p07-10) · Chỉ còn 3 táo giữ cho máy và mẫu khóa → kệ trống, máy vẫn có quyền dùng phần giữ.
- [ ] [P07.11](TASKS.md#task-p07-11) · Hai chuồng tranh feed sát mức giữ → đúng ưu tiên, không ăn vào dự trữ.
- [ ] [P07.12](TASKS.md#task-p07-12) · Chọn ô chín và chưa chín → chỉ ô hợp lệ thay đổi, có kết quả riêng.
- [ ] [P07.13](TASKS.md#task-p07-13) · Tắt công cụ rồi làm đầy kho → UI phân biệt Off và Blocked, mở đúng nơi sửa.
- [ ] [P07.14](TASKS.md#task-p07-14) · Bán táo trước hướng dẫn rồi reload → còn đường trồng lại, không nhận grant lặp.
- [ ] [P07.15](TASKS.md#task-p07-15) · Khóa toàn bộ input → actual giảm dù capacity lý thuyết giữ nguyên.
- [ ] [P07.16](TASKS.md#task-p07-16) · Cùng output nhưng kệ là nút thắt → gợi ý đổi theo bottleneck, không spam tăng yield.

## Đóng cổng

- [ ] Rà lại mọi mục [nghiệm thu](ACCEPTANCE.md) với kết quả và bằng chứng gắn build.
- [ ] Đã sửa và chạy lại từng lỗi chặn, xem ảnh mới khi có thay đổi nhìn thấy.
- [ ] Đối chiếu [sổ tiến độ](../../progress.md), scope, giới hạn, việc kế và trạng thái live theo [§11.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488).
