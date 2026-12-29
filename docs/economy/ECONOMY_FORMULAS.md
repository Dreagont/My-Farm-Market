# Kiểm tra phép tính qua ví dụ đối chứng

Dùng [số nguyên và codec](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.4). Tiền, lượng, XP, RP và quota dùng `bigint`, JSON là chuỗi thập phân. Đổi giây sang ms nguyên tại biên content. Tỷ lệ 10.000 bps tương ứng 100%. Những ví dụ sau phục vụ review. Giá trị áp dụng lấy từ nguồn được dẫn trong từng dòng.

| Phép tính | So sánh cần thực hiện |
|---|---|
| [Work và tốc độ](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.3) | `deltaWorkQ = dtMs × effBps`. Nhân tốc độ nguồn, cộng dư cũ rồi chia 10.000, giữ phần dư mới. `OFF-01` đối chiếu 8 giờ 70% với 5 giờ 36 phút chuẩn khi không có biến cố thay đổi. |
| [Kho](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.6) và [Tech Storage](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.11) | Kho nền `400 × 2^n`. Áp nghiên cứu trước tổng hệ số kho phụ, floor cuối. Hai kho phụ cấp 1 ở nền 400 không research cho 800, không phải 900. |
| [Giá bán mẫu](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.3) và [mutation premium](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.11) | Nhân hệ số hợp lệ trên từng đơn vị rồi floor một lần. Nhân số lượng sau khi đã có đơn giá nguyên. Cân không nhân giá. Tách lô cùng key trong cùng kỳ phải giữ tổng tiền. |
| [Chia hàng](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.7) | Từ `q × r + d`, dùng thương nguyên khi chia 10.000, chặn tại quota, giữ số dư theo cặp SKU và đơn. Bốn lô một món ở 25% gửi lần lượt 0, 0, 0, 1. |
| [Giao hàng](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.5) | Tiền thường bằng `floor(sum(quota × acceptedBasePrice) × 8 / 10)`. Tính một lần trên tổng. RP tuyến thường bằng `10 × số tuyến × hệ số loại`. Xem ngoại lệ [tutorial và Galaxy](../gameplay/EXPORT.md). |
| [Cấp và giá](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.8) | Dùng nghiệm nguyên nhỏ nhất thỏa bất đẳng thức §7.8. Ở level 10, F = 25, batch = 6. Ở 1.100, F = 20.000.000 và giá lên cấp kế 2.050.000.000.000. `NUM-03` thử các khoảng giữa neo. |
| [Mua hàng loạt](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.8) | Báo tổng của từng cấp, không nhân giá đầu. `NUM-02` thử Max với ví đủ đúng n cấp rồi giảm 1 tiền. Dùng tổng tiền tố ở khoảng 1–1.000, tìm kiếm tăng gấp đôi và nhị phân ở khoảng lớn. |
| [XP và Rank](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.10) | `xp = 10 + min(100, floor(log2(1+qty)))` dùng độ dài bit. Lô 4 cho 12 XP một lần. Ngưỡng tích lũy cấp m là `50 × m × (m+1)`. Chi tiền không giảm doanh thu hợp lệ. |

## Đối chiếu sổ theo từng SKU

Theo [§3.11](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.11), tồn đầu + tạo + mua + quà bằng tồn cuối + bán + giao + mọi tiêu dùng có lý do. Kết chuyển nội bộ chỉ thay location. Khi ép nước, ghi trừ táo và tạo juice ở hai mốc riêng. Với ví, tiền đầu + bán + giao + quà + hoàn bằng tiền cuối + chi. Kiểm tra `INV-01` của §11.3 và `SAVE-09` qua một lần export/import. Giá đã rút gọn chỉ dùng để đọc trên HUD.

Seed level is one plus the number of reached cumulative thresholds after first ownership. Snapshot work at planting or regrowth per [Seed Chests](../gameplay/SEED_CHESTS.md). A repeat ordinary base carrot cycle contributes 160 only when all four units sell. Track each optional batch debit separately. Compare actual incremental paid throughput, including a zero-payback case when checkout is saturated.
