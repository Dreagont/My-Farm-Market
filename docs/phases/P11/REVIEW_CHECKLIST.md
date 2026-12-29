# P11 · Review trước khi chuyển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đọc lại [nguồn gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3103-L3132), diff và artifact. Theo [quy trình review](../../rules/REVIEW_WORKFLOW.md). Ghi kết quả vào biên bản, giữ checklist này làm mẫu.

- [ ] Khai báo ID tuyến và nguồn cùng graph trước, rà mở khóa tích hợp khi đủ tuyến. Kiểm tra registry nguồn, đất kín, unlock và tuyến. Content → source graph → chuỗi máy → route milestone → Galaxy.
- [ ] Giữ ID cũ, preset, đơn, mẫu và mẻ P10. Thử migration có ID lạ và preset cũ sau mở tuyến.
- [ ] Đi hết farm 36 ô. Phân biệt ba chiến lược, tooltip số chính xác và lối quay tuyến cũ.
- [ ] So số sprite 1.000 và 10²¹, profile Buy Max và offline. Không bỏ loài, công thức hoặc đường mở để đạt FPS.

## Tìm một kết quả giống đúng nhưng sai cơ chế

- [ ] [P11.01](TASKS.md#task-p11-01) · Lấp 36 ô rồi đổi bố trí → vẫn tương tác được mọi công trình.
- [ ] [P11.02](TASKS.md#task-p11-02) · Nâng tuần tự 6→7→8→9 khi đất kín → quầy không lấn ô, còn hàng và chính sách.
- [ ] [P11.03](TASKS.md#task-p11-03) · Không trúng hạt hiếm → vẫn mở được hai giống cuối bằng điều kiện chuẩn. So thêm hạn mức §5.4 cho cả 17 giống, từng giống Legendary, Mythic, Secret được chọn có 1 gói.
- [ ] [P11.04](TASKS.md#task-p11-04) · Ép ba kết quả muộn tại biên nguồn thích hợp → đúng protection và Collection.
- [ ] [P11.05](TASKS.md#task-p11-05) · Đổi trái cây sẵn có giữa mẻ kem → output không đổi theo kho mới.
- [ ] [P11.06](TASKS.md#task-p11-06) · Chỉ có sữa dê với recipe yêu cầu sữa bò → không tự thay SKU.
- [ ] [P11.07](TASKS.md#task-p11-07) · Áp preset cũ khi có đơn mới và mẫu khóa → revalidate, không tiêu khóa hoặc đổi quota.
- [ ] [P11.08](TASKS.md#task-p11-08) · Đủ 5 chuyến nhưng chưa xong đơn mốc → không mở tắt tuyến kế.
- [ ] [P11.09](TASKS.md#task-p11-09) · Tăng bậc Galaxy nhiều lần rồi về tuyến cũ → vẫn chơi được, quota cũ giữ.
- [ ] [P11.10](TASKS.md#task-p11-10) · Mở skin ở ngưỡng mastery → không ép roll hiếm cho vụ sau.
- [ ] [P11.11](TASKS.md#task-p11-11) · So 10²⁴−1 với 10²⁴ và ×1000 → đúng ranh giới bậc.
- [ ] [P11.12](TASKS.md#task-p11-12) · Hai ví rút gọn giống nhau lệch 1 → tooltip và giao dịch vẫn phân biệt.
- [ ] [P11.13](TASKS.md#task-p11-13) · Đổi giữa ba preset với cùng input → thấy đánh đổi rate và nơi nghẽn.
- [ ] [P11.14](TASKS.md#task-p11-14) · Gặp ID lạ trong save P10 → giữ bản gốc, không xóa đơn hoặc mẻ.
- [ ] [P11.15](TASKS.md#task-p11-15) · Tăng qty 1.000→10²¹ cùng bố cục → số sprite không tăng theo qty.

## Đóng cổng

- [ ] Rà lại mọi mục [nghiệm thu](ACCEPTANCE.md) với kết quả và bằng chứng gắn build.
- [ ] Đã sửa và chạy lại từng lỗi chặn, xem ảnh mới khi có thay đổi nhìn thấy.
- [ ] Đối chiếu [sổ tiến độ](../../progress.md), scope, giới hạn, việc kế và trạng thái live theo [§11.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488).
