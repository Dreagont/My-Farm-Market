# P05 · Nghiệm thu

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đối chiếu từng điều kiện ở [thẻ task](TASKS.md) và toàn bộ đoạn sau từ [§10/P05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2917-L2945). Giữ số gốc, ghi sai lệch và nguyên nhân. Trường hợp đòi hệ thống về sau phải ghi rõ phase kiểm tiếp.

**Phạm vi mutation:** P05 phải có trường lưu kết quả Mega và đường kết thúc đầy đủ. Những mutation mở sau nối qua content/RNG P06/P11; không để cây đang chơi mất thuộc tính khi cập nhật.

**Walkthrough:** tích hàng → Warning → bán 60 s → đọc tổng kết → gieo Mega → chăm bằng số hàng xem trước → đủ ngưỡng → nhổ → reload ở PendingChoice → trưng bày hoặc bán → gieo vụ 2.

**Cửa đóng phase:** Rush hấp dẫn bằng kệ vơi và sale thật; Mega có lý do chăm tiếp hoặc nhổ ngay; hai hệ thống không phụ thuộc animation để hoàn thành.
