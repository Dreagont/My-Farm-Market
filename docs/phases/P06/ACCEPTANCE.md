# P06 · Nghiệm thu

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đối chiếu từng điều kiện ở [thẻ task](TASKS.md) và toàn bộ đoạn sau từ [§10/P06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2946-L2974). Giữ số gốc, ghi sai lệch và nguyên nhân. Trường hợp đòi hệ thống về sau phải ghi rõ phase kiểm tiếp.

**Các test quan trọng:** RNG ép bảy kết quả Lucky; size/weight biên; mẫu 1 món; harvest khi kho gần đầy; mutation bị khóa; sample display rồi auto stock; mở shop đúng lúc kỳ thay; nhận gift ở hai cửa sổ.

**Không chứng minh xác suất bằng một lần playtest:** kiểm tra intervals và tổng trọng số trước; kiểm tra thống kê dùng seed cố định với ngưỡng sai lệch được định nghĩa, tránh test flaky.

**Cửa đóng phase:** collection có nguồn và hành động thực; người chơi chủ động quyết định với đồ hiếm; mystery không là lootbox trả tiền và không tạo quà vô hạn.
