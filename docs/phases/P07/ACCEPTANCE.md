# P07 · Nghiệm thu

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đối chiếu từng điều kiện ở [thẻ task](TASKS.md) và toàn bộ đoạn sau từ [§10/P07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2975-L3005). Giữ số gốc, ghi sai lệch và nguyên nhân. Trường hợp đòi hệ thống về sau phải ghi rõ phase kiểm tiếp.

**Chuỗi kiểm tra bắt buộc:** apple orchard → available apple → giữ 3 cho juicer → start trừ 3 → hoàn 1 juice → restock → sale → wallet. Sau đó lần lượt tạo thiếu hạt, thiếu feed, thiếu apple, kho đầy, kệ đầy và pause auto.

**Cửa đóng phase:** một farm có carrot, apple, chicken, juicer và store hoạt động trong 5 ô; tools mở theo gameplay; nguyên nhân dừng và cách sửa nhìn thấy trong game.
