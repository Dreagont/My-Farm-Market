# Âm thanh của farm, quầy và bến

P13.08–P13.09 theo [§9.7](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2525-L2547). Dùng nguyên bảng Audio ID, thời lượng và giới hạn voice tại nguồn. P14 đối chiếu quyền, mute và hành vi chuyển tab. Chưa có tệp âm thanh nào được nghiệm thu bằng tài liệu này.

1. Tạo âm gốc bằng Sound plugin `audiogen:generate-audio` theo mặc định. Mô tả cảm xúc, nhịp, nhạc cụ và độ dài. Không dựng lại giai điệu, hook hoặc tải nhạc thương mại. Lưu nguồn, quyền và chỉnh sửa cho từng file kể cả nguồn người dùng đưa.
2. Gắn bus music, SFX và ambience dưới master, giữ preference. Mặc định khởi điểm theo §9.7. Chỉ mở audio sau tương tác được trình duyệt chấp nhận. Chuyển farm ngày/đêm sang Rush bằng crossfade có kiểm soát. Ưu tiên nghe tín hiệu cần thao tác.
3. Với sale nhanh, gộp một âm trong 250 ms. Máy chỉ phát gần camera, tối đa ba voice. Tách tiếng xe hàng, Rush và giao đơn. Chỉ phát thưởng đã xác nhận. Tắt âm vẫn có chữ, icon, lỗi và kỷ lục.
4. Chạy AUDIO-01 cùng UI-07. Thử mở mới khi chưa chạm, Play, mute từng bus, mở Rush lúc mưa và máy chạy, ẩn tab, hiện lại sau nhiều chuyến. Không dồn âm, không lệch setting, không tự phát thưởng. Thử loa điện thoại và tai nghe khi có, ghi rõ thiết bị.
5. So hai lần replay cùng seed khi bật/tắt toàn bộ âm. Ví, item, RP, clock và cờ tutorial phải trùng. Ghi kết quả nghe thực tế cùng build, thiết bị, volume, sự kiện và thời điểm nếu có méo, ngắt loop hoặc che tín hiệu.

[Hồ sơ asset](../../references/assets/README.md) và [E2E](../testing/E2E_TESTS.md) hướng dẫn cách đối chiếu.
