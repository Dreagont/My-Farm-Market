# P01 · Nghiệm thu

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đối chiếu từng điều kiện ở [thẻ task](TASKS.md) và toàn bộ đoạn sau từ [§10/P01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2785-L2821). Giữ số gốc, ghi sai lệch và nguyên nhân. Trường hợp đòi hệ thống về sau phải ghi rõ phase kiểm tiếp.

**Không bỏ qua:** số 0 là version hợp lệ; tên farm là text, không HTML; không tải hoặc thực thi mã từ JSON import; trạng thái simulation đang giữ trong bộ nhớ và bản durable phải phân biệt rõ.

**Kịch bản nghiệm thu**

1. Tạo farm mới → lưu → reload: đúng 2 ô, 0 tiền, một lượt gieo miễn phí.
2. Dùng fixture ví 10²⁴ → tiêu 1 → xuất → nhập: đúng 10²⁴−1.
3. Import số âm, ID lạ, file quá lớn, schema tương lai: xem lỗi rõ; farm cũ còn nguyên.
4. Mở tab B khi A đang ghi: B không tạo thêm thưởng; chuyển quyền thì tải revision mới.
5. Mô phỏng lỗi lưu trong giao dịch: UI không xác nhận giao dịch đã bền nếu chưa commit.

**Cửa đóng phase:** P03 có thể dùng chung contract cho thu và bán; các phase sau không cần tự sáng tạo cơ chế save.
