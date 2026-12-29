# Cổng phát hành và phục hồi

Áp dụng [P00](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-10), [P03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-10) và [P14](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-10) đúng từng mốc. Danh sách dưới đây là việc phải chứng minh. Trạng thái thật theo hồ sơ tiến độ của repo.

## Trước khi thay bản đang phục vụ

- [ ] P14 xác minh [COPY-EN-01/02](V3_TEST_CASES.md), lang=en và nội dung tiếng Anh trên tất cả luồng, kể cả lỗi. Đính kèm ảnh đã xem, thao tác chuột, bàn phím, resize và số đo desktop PC. Kiểm lại reload với tên Unicode, import và recovery.

- [ ] P00 ghi HEAD, diff, nguồn Pages, quyền và cách xem lại demo. Build sạch theo lockfile, kiểm root demo và preview dưới `/My-Farm-Market/`, một cơ chế deploy. Không ghi đè demo trước gate P16.12.
- [ ] P03 chạy WEB-01..04 theo chức năng đã có. P03.13 chỉ chuẩn bị artifact preview sau khi đã bán, reload và tiếp tục. Chỉ đổi root tại P16.12 sau Visual Vertical Slice và kiểm tiếng Anh. Demo còn đường tham khảo. DB release riêng, chuyển save preview chỉ qua export/import có xác nhận.
- [ ] P14 lập ma trận [§11](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11) theo từng ID, build, môi trường và kết quả. Đính kèm [báo cáo chơi](GAMEPLAY_QA.md), [QA ảnh](VISUAL_QA.md), [số đo](PERFORMANCE.md) và thiết bị chưa thử. Ghi rõ người thật, automation và mô phỏng.
- [ ] Đối chiếu content đang bật với [phạm vi 1.0](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-0.5). Thử đường mở từ số 0 tới Research, farm giữa kỳ và farm kín còn nâng cấp. Rà asset, âm gốc, license, settings, reduced motion, mute, base path, loại debug, lỗi trắng màn và quyền xuất dữ liệu cục bộ. Không gửi save/telemetry ra ngoài.
- [ ] Kiểm schema đã phát hành, bản hỏng, bản mới hơn, rollback, quota, ownership, WebGL, asset lỗi, đóng giữa commit và 1/7/30 ngày vắng. Lưu kết quả từng nhánh. Không phát hành khi có thể mất save, âm hoặc nhân hàng/tiền/RP, tiêu đồ khóa, kẹt tiến độ, thiếu nội dung chính hoặc crash trong phạm vi hỗ trợ. Áp dụng đủ [§11.13](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.13).

## Xác minh và diễn tập

1. Chốt RC, version code/content/schema, commit, changelog, lỗi còn lại, phạm vi thiết bị và cách sao lưu. Xác định artifact ổn định trước và schema nó đọc được. Thử restore trên bản sao, không đụng save người chơi.
2. Khi được giao phát hành, kiểm CI, workflow, artifact, HTTPS, đúng build ID trên URL thật, refresh, tài nguyên, save và tiếp tục sau reload. Chỉ ghi DEPLOYED cho bản đã xác minh live. Nếu chưa kiểm, ghi rõ ràng trong hồ sơ [bằng chứng phase](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.12).
3. Thử app cũ với save mới. Nếu đọc được an toàn, diễn tập phục hồi bằng artifact đã xác định và lặp lại smoke. Nếu không, chặn ghi, giữ bản sao và thử hotfix đọc đúng schema. Không âm thầm hạ schema. Với khoảng vắng kéo dài qua một lần cập nhật, dùng pack tương thích theo [§12.5](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-12.5).
4. P14 ghi kết quả thực vào `docs/release-qa.md`, `docs/release.md` và tiến độ. Vấn đề nhỏ công bố trong release notes kèm mức độ và cách tái hiện. Tính năng bắt buộc chưa đạt vẫn giữ mở.

## V3 · Cổng release nhiều map

- [ ] Có Visual Vertical Slice được xem và duyệt trước bulk assets; toàn bộ map và tier không dùng concept screenshot làm background tương tác hoặc hình khối thay final sprites.
- [ ] Scope đạt 1→2→3 maps, 12 shared→36 shared→36 crop+36 animal; supermarket footprint riêng, 17 crops và các animal/variant được giữ, 9 tiers, 10 routes, progression không rebirth.
- [ ] MIG-01..18 chạy trên IDB/runtime thực; 36 pen, inventory đầy, pending, locked/rare, contracts, quota, multi-tab và crash không làm mất/nhân tài sản.
- [ ] MAP-01..10 và SIM-MAP-01..09 đạt trên miền hỗ trợ; 100 switches, asset unload, memory ổn định và context recovery có số đo/trace.
- [ ] Offline không giới hạn số ngày, 1/7/30/365 ngày có exact/batch/checkpoint evidence và limitations; map chưa render vẫn mô phỏng đúng.
- [ ] VIS-V3/PERF-V3 có ảnh/báo cáo thiết bị/preset; không tự giảm effect bắt buộc để gọi đạt FPS.
- [ ] Save compatibility giữ các version đã phát hành thực tế; no fictional migration; backup/export đọc lại được; DB preview/release tách rõ.

Đợt thiết kế V3 chỉ được commit/push tài liệu và tools; checklist này không ủy quyền deploy trong phiên chỉnh thiết kế. Khi triển khai sau, release vẫn đi qua gate, quyền và live verification thực.
