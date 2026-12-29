# Lucky Harvest trong giao dịch thu

P06.01–P06.05, P06.12, P10.06. Đọc [stream và thứ tự draw](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.9), [bảng Lucky và quyền hướng dẫn](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.2), [ca bảo toàn chuẩn](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.12) và [thuộc tính mẫu](MUTATIONS.md).

## Một vụ chỉ có một cơ hội

`Harvest` kiểm tra `cycleId` và trạng thái trước khi dùng RNG. Dùng stream của ruộng với thứ tự Lucky, size, mutation, weight và seed bonus, kể cả khi một thuộc tính sẽ bị ghi đè. Ghi kết quả, cursor, quyền đã dùng và lô trong cùng giao dịch. Nếu đang chờ chỗ trong kho, chỉ tiếp tục chuyển lô cũ.

Sau mua ô sản xuất thứ hai (quest legacy `tut.buy_plot_3`), lần thu **carrot hợp lệ tiếp theo** tiêu quyền Golden thay nhánh Lucky thông thường. Thu giống khác trước hoặc chạm ruộng chưa chín không được tiêu quyền. Hiệu ứng chỉ xuất hiện sau khi chốt. Cùng kết quả dù dùng tay, Tractor, Harvester hay tính bù.

## Bộ phép thử cho sampler

Dùng `LUCK-01` với đầu và cuối từng khoảng nửa mở của bảng §6.2, gồm giá trị 0 và 9.999. Xác nhận tổng 10.000 bps, đúng một nhánh. Ép đầu vào trong fixture, giữ nguyên bảng ship. Kiểm tra song song giá trị cursor từ vector §3.9.

- Base 4, Golden bảo đảm phải cho 3 thường + 1 Golden. Với Extra và mẫu Large, nhận 4 thường + 1 Large. Candidate Normal không biến thể và không cờ giá vẫn ở bulk kể cả phá kỷ lục cân.
- Double Money theo một mẫu đến lúc bán lẻ. Chuyển lên xuống kệ không nhân cờ. Lucky Seed hoặc Secret Seed cập nhật seed book theo cycle ID. Có hạt Galaxy sớm vẫn phải mở quyền trồng.
- `FARM-02`, `FARM-03`, `LUCK-02`. Tách gộp, reload trước và sau khi nhận, đổi chất lượng hình. So nguồn mẫu, quyền đã tiêu, tổng qty, stream và XP theo vụ. Tắt FX không được đổi kết quả. Lưu riêng xác suất nhánh và phân phối size quan sát, tránh cộng thẳng hai xác suất Giant.
