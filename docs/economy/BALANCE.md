# WEB_BALANCE_V3 và cách đánh giá thay đổi

[web-balance-v3.json](web-balance-v3.json) là nguồn số V3; [WEB_BALANCE_V3.md](WEB_BALANCE_V3.md) là bảng sinh. [Master §3–7](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3), §9.14 giữ công thức/schedule không bị thay thế. [GDD](../../MY_FARM_MARKET_GDD.md) và [World Progression](../gameplay/WORLD_PROGRESSION.md) sở hữu ý đồ/gate. Dữ liệu DEFAULT_V3 là cấu hình triển khai, TARGET cần đo.

## Đọc và chạy

[CONTENT_CATALOG](CONTENT_CATALOG.md) theo dõi content/gate, [ECONOMY_FORMULAS](ECONOMY_FORMULAS.md) kiểm phép tính, [FIRST_30_MINUTES](FIRST_30_MINUTES.md) tách tính toán khỏi trải nghiệm. Chạy `node tools/economy/run.mjs sync`, `check` và `node --test tools/economy/economy.test.mjs`. [ECONOMY_MODEL_REPORT](ECONOMY_MODEL_REPORT.md) ghi controller, giả định, kết quả và thiếu sót; không phải production sim hoặc playtest.

Cụm12/36/72 trong báo cáo là portfolio đúng stage: Family12shared, Mixed36shared, Empire36crop+36animal. Retail/máy/kho là service space độc lập. Giữ crop/input catalog cũ khi chưa có bằng chứng phải đổi; không nhân mọi chi phí theo mức tăng đất. Store footprint/capacity, đất, expansion và crew V3 được cân bằng riêng.

## Phân tích có ích

Ghi commit/build/schema/content/balance, fixture/seed/clock/commands và trạng thái đầu. Tách gross receipts, chi phí, net cash, recognized revenue và RP. Tách công suất nguồn khi đủ input khỏi sản lượng đã nhận, hàng bán thực và thời gian bị blocked. Tách ETA đầy đơn khỏi cooldown xe, chờ tương tác và thời gian người chơi đọc UI.

Tính ROI bằng chi phí đầu tư chia phần thu nhập **thực tăng** trong một portfolio có bottleneck đã nêu. Crop yield tăng nhưng checkout nghẽn có thể không tăng cash/min. Processor phải trừ cơ hội bán nguyên liệu. Nhân viên phải chuyển/checkout thật; animation không chứng minh năng suất. Premium feed có floor làm batch nhỏ không thêm output; phải báo exact next-batch trước mua.

Đo nhiều chiến lược, gồm nâng flow/checkout sớm theo giá công khai. Mốc Grand Opening45–90phút chỉ là mục tiêu người mới: mô hình có đường tối ưu nhanh hơn. Chưa kiểm đủ ranch/T9/Galaxy hoặc giá trị retention; giữ known issue và phase kiểm tiếp thay vì gọi mô hình đã cân bằng toàn game.

## Khi mục tiêu lệch

Nếu Rush ít tiền, kiểm tồn, emptyShelfMs, restock, demand và checkout trước. Nếu nâng cấp không tăng income, tìm bottleneck thật. Nếu Export chưa mở, kiểm stage/T4/SKU, không hạ gate ngầm. Bỏ qua hoạt động tùy chọn vẫn phải có đường sản phẩm thường tới progression chính.

Khi được giao thay balance, đổi một nhóm tham số có lý do và version, ghi before/after, ảnh hưởng state đang chạy và fixture, rồi chạy lại cùng controller cùng input. Không định giá theo ví hoặc sửa odds để đạt thời gian mong muốn. Giữ snapshot của vụ/mẻ/đơn đã nhận và quyền/grant đã dùng; dùng pack cũ tương thích để tính kỳ vắng trước khi chuyển pack. Thiếu pack/migration phải hiện RecoveryRequired, không áp giá mới hồi tố hoặc reset save.
