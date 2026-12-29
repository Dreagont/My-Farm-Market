# Cổng phát hành và phục hồi

Áp dụng [P00](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2749-L2779), [P03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2869-L2884) và [P14](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3188-L3214) đúng từng mốc. Danh sách dưới đây là việc phải chứng minh. Trạng thái thật theo hồ sơ tiến độ của repo.

## Trước khi thay bản đang phục vụ

- [ ] P00 ghi HEAD, diff, nguồn Pages, quyền và cách xem lại demo. Build sạch theo lockfile, kiểm root demo và preview dưới `/My-Farm-Market/`, một cơ chế deploy. Không ghi đè demo trước khi walkthrough P03 đạt.
- [ ] P03 chạy WEB-01..04 theo chức năng đã có. Bản mới lên root khi đã bán, reload và tiếp tục. Demo còn đường tham khảo. DB release riêng, chuyển save preview chỉ qua export/import có xác nhận.
- [ ] P14 lập ma trận [§11](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3238-L3499) theo từng ID, build, môi trường và kết quả. Đính kèm [báo cáo chơi](GAMEPLAY_QA.md), [QA ảnh](VISUAL_QA.md), [số đo](PERFORMANCE.md) và thiết bị chưa thử. Ghi rõ người thật, automation và mô phỏng.
- [ ] Đối chiếu content đang bật với [phạm vi 1.0](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L79-L95). Thử đường mở từ số 0 tới Research, farm giữa kỳ và farm kín còn nâng cấp. Rà asset, âm gốc, license, settings, reduced motion, mute, base path, loại debug, lỗi trắng màn và quyền xuất dữ liệu cục bộ. Không gửi save/telemetry ra ngoài.
- [ ] Kiểm schema đã phát hành, bản hỏng, bản mới hơn, rollback, quota, ownership, WebGL, asset lỗi, đóng giữa commit và 1/7/30 ngày vắng. Lưu kết quả từng nhánh. Không phát hành khi có thể mất save, âm hoặc nhân hàng/tiền/RP, tiêu đồ khóa, kẹt tiến độ, thiếu nội dung chính hoặc crash trong phạm vi hỗ trợ. Áp dụng đủ [§11.13](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3489-L3499).

## Xác minh và diễn tập

1. Chốt RC, version code/content/schema, commit, changelog, lỗi còn lại, phạm vi thiết bị và cách sao lưu. Xác định artifact ổn định trước và schema nó đọc được. Thử restore trên bản sao, không đụng save người chơi.
2. Khi được giao phát hành, kiểm CI, workflow, artifact, HTTPS, đúng build ID trên URL thật, refresh, tài nguyên, save và tiếp tục sau reload. Chỉ ghi DEPLOYED cho bản đã xác minh live. Nếu chưa kiểm, ghi rõ ràng trong hồ sơ [bằng chứng phase](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3487).
3. Thử app cũ với save mới. Nếu đọc được an toàn, diễn tập phục hồi bằng artifact đã xác định và lặp lại smoke. Nếu không, chặn ghi, giữ bản sao và thử hotfix đọc đúng schema. Không âm thầm hạ schema. Với khoảng vắng kéo dài qua một lần cập nhật, dùng pack tương thích theo [§12.5](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3657-L3674).
4. P14 ghi kết quả thực vào `docs/release-qa.md`, `docs/release.md` và tiến độ. Vấn đề nhỏ công bố trong release notes kèm mức độ và cách tái hiện. Tính năng bắt buộc chưa đạt vẫn giữ mở.
