# P03 · Nghiệm thu

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đối chiếu từng điều kiện ở [thẻ task](TASKS.md) và toàn bộ đoạn sau từ [§10/P03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2851-L2889). Giữ số gốc, ghi sai lệch và nguyên nhân. Trường hợp đòi hệ thống về sau phải ghi rõ phase kiểm tiếp.

**Walkthrough sạch, không dev menu**

1. Farm mới, nhấn gieo; thấy tiến độ 15 s.
2. Thu 4 cà rốt; wallet vẫn 0, kho có 4.
3. Đưa 4 lên quầy; kho 0, kệ 4.
4. Lần thanh toán đầu tăng 40; bán hết tăng tổng 160.
5. Gieo lần 2 tiêu 10; thu/bán tiếp; tiền trước chi khác là 310.
6. Thấy giá 250 cho ô thứ 3 và số dư sau mua 60 trong phase kế tiếp.

**Ngưỡng trải nghiệm:** lần bán đầu mục tiêu khoảng 30 s, không quá 60 s trong đường đi hướng dẫn thuận lợi. Phải đo có cả bước di chuyển và chạm, không chỉ cộng 15 s + 5 s trong lý thuyết.

**Cửa đóng phase:** user có thể chơi, reload và tiếp tục; không còn thu trực tiếp thành tiền; game mới được đưa lên main URL chỉ khi vòng này đạt.

**Chuyển từ preview sang release:** bản release không nhập số dư 1.250 của demo. Người thử đã có farm ở preview được export/import theo lựa chọn qua validator schema; không âm thầm ghi đè hồ sơ production hoặc báo mất save chỉ vì hai bản dùng database khác nhau.
