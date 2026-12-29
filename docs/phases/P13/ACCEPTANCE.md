# P13 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.
- Kiểm tra manifest, layer, pool và accessibility. State/receipt → atlas, pose, feedback, audio → trả actor về pool.
- Setting âm, reduced motion và lựa chọn quan trọng tồn tại qua reload. So state trước và sau tắt shader/FX.
- Chụp mới, giữa, cuối, mưa, đêm và Rush. So menu khi resize, chữ tiếng Anh, focus bàn phím, chuột, nhận biết khi mute.
- Đo sau 100 lượt và 30 phút. Tối ưu atlas/culling theo profile, không xóa nội dung hoặc làm sai feedback.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P13.01](TASKS.md#task-p13-01) | Không thiếu sprite hoặc còn đường dẫn dành riêng cho máy phát triển |
| [P13.02](TASKS.md#task-p13-02) | Mép ghép không hở; bảng màu nhất quán |
| [P13.03](TASKS.md#task-p13-03) | Nhận biết cây chín, đang lớn và hiếm mà không cần mở panel Inspect rare reveal and ordered result text. Skip, mute, turn on reduced motion and compare receipt identity. |
| [P13.04](TASKS.md#task-p13-04) | Silhouette và trạng thái phân biệt được; pixel density thống nhất và license đầy đủ. |
| [P13.05](TASKS.md#task-p13-05) | Không rò object sau 100 lượt Rush/giao hàng |
| [P13.06](TASKS.md#task-p13-06) | Không truyền trạng thái chỉ bằng màu |
| [P13.07](TASKS.md#task-p13-07) | Tắt shader không đổi gameplay; cảnh vẫn đọc được |
| [P13.08](TASKS.md#task-p13-08) | Âm thanh bật sau tương tác, tắt khi ẩn; thông tin có hình/chữ thay thế |
| [P13.09](TASKS.md#task-p13-09) | Mỗi file âm thanh có nguồn và quyền sử dụng rõ |
| [P13.10](TASKS.md#task-p13-10) | Tại 1024×768, 1366×768 và 1920×1080, menu tiếng Anh đọc rõ, CTA và lỗi truy cập được bằng chuột và bàn phím. Visible actions, scrolling and focus survive resize. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets. |
| [P13.11](TASKS.md#task-p13-11) | Hoàn thành vòng chơi cốt lõi không cần âm thanh hoặc chỉ phân biệt màu. No missing, mixed or clipped game text in either browser locale. Inspect rare reveal and ordered result text. Skip, mute, turn on reduced motion and compare receipt identity. |
| [P13.12](TASKS.md#task-p13-12) | Rush, harvest và VIP đồng thời không làm tràn màn hình Inspect rare reveal and ordered result text. Skip, mute, turn on reduced motion and compare receipt identity. |
| [P13.13](TASKS.md#task-p13-13) | Mỗi ảnh gắn build/camera/viewport, đã mở và nhận xét; không lấy concept làm screenshot gameplay. |
| [P13.14](TASKS.md#task-p13-14) | Bundle release không có đường UI sinh tiền |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
