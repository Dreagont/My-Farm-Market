# Visual Vertical Slice V3

## Milestone và điều kiện vào

**P16**, sau P01 foundation/save, P15 asset/render foundation, P02 world/input/UI và P03 loop đầu; trước P04/bulk content. Đây là gate chất lượng sớm bằng architecture thật, không prototype dùng một ảnh nền. Nhiệm vụ revision V3 hiện chỉ tạo spec/tool; không đánh dấu P16 đã triển khai.

Slice dùng vùng Family Farm thật trong world 64×56, crop r0c0, sạp T1 trên service lot, một processor service bay, sông/cầu và west Mega landmark chưa kích hoạt. Có thể giới hạn camera review ở vùng nhỏ nhưng không đổi coordinate/collision để giả map mới.

## Nội dung phải chạy

| Thành phần | Đầu ra thật | Bằng chứng cần có |
|---|---|---|
| Avatar | Sprite gốc 16×24, bốn hướng walk/idle, harvest/carry pose | Native sheet và video quay hướng/ngắt action |
| Crop | Carrot đủ năm giai đoạn, ready/harvest/pending | State log cùng screenshot từng giai đoạn |
| Store/customer | T1, shelf depletion, một NPC mua minh họa sale thật | Không có hàng thì không có sale; ledger đối chiếu |
| Machine | Một máy có idle/running/starved/blocked/ready | Fixture hợp lệ, input/output conservation |
| Environment | Tiles, đường, cây/hoa, sông, cầu, collision | Screenshot daytime và route đi qua cầu |
| UI | HUD navy/ivory/gold, inventory hoặc field panel, keyboard/mouse | Desktop resize, loading/error/disabled/focus |
| Feedback | Harvest burst, item collection, coin pop/travel | Receipt trước animation; muted/reduced-motion parity |
| Lighting/shadows | Directional warm light, cool shade, contact/cast masks | Debug base/light/shadow và final |
| Water | Depth, surface flow, ripple, glint, bridge shadow | Shader capability/compile log, mask debug và video |
| Bloom | Một emitter, selective emissive mask và composite | Mask/final pair; world sharp, UI unaffected |
| Camera | Pan/zoom/cull, pixel snap, fit, selection | Các zoom 1/2/3 và fit; pointer conversion đúng |
| Save/load | Crop progress, inventory/shelf, receipts và settings | Reload giữa harvest/checkout không mất/nhân hàng |
| Loop | Gieo → chờ/tưới → thu → bày → bán → đủ mở lựa chọn đầu | Playthrough từ save mới, không debug money |

## Acceptance có điều kiện rõ

- Reviewer mở hai approved references và runtime images; đánh giá palette, square pixels, density, silhouette, light/shadow/water và hierarchy. Ghi sai khác, không dùng số lượng asset làm tiêu chí.
- Mọi production asset trong slice có source/export/license/pivot/states và approval record; không emoji/rectangle/concept background thay sprite.
- Một người không đọc code phải thấy “thu được hàng, bán mới được tiền”. Nội bộ quan sát hoặc người chơi thật phải ghi nhãn chính xác; không gọi automation replay là playtest.
- Mở ảnh 1366×768 và 1920×1080, thu cửa sổ còn 1024×768 rồi khôi phục. Kiểm world, menu, CTA 44 px, focus và chữ tiếng Anh trong HUD, dialog, lỗi và hướng dẫn. Chạy COPY-EN-01/02 trên slice.
- Render off và reduced motion chạy cùng timeline/commands cho cùng state. Một local light/water target được unload/remount không đổi production.
- Frame-time/GPU trace trên máy đang có, tối thiểu 60s; so với budget. Chưa đo thì performance chưa verified. P16 không cần toàn map endgame để đóng gate nhưng phải có định nghĩa benchmark P19/P14.

## Quy trình review

1. Build đúng commit, tạo save mới và fixture lỗi có thể tái hiện.
2. Chạy loop, chụp scene và panel, quay animation; mở file ảnh/video thực tế.
3. Reviewer độc lập đọc spec, đối chiếu artifact và code. Nếu không có reviewer độc lập, ghi self-review và không giả lập chữ ký.
4. Fix theo thứ tự: state correctness → readability → pixel consistency → composition → lighting/water/feedback → performance.
5. Chụp lại cùng seed/camera, lưu trước/sau, đọc lại ảnh. Cần cả regression loop/save.
6. Chỉ khi gate đạt mới nhân rộng asset. Nếu visual không thể kiểm, P16 giữ blocked và tiếp tục task độc lập đã đủ dependency, không bỏ gate.

## Artifact package

`docs/evidence/P16/<build>/` gồm manifest các file thật, screenshot native/runtime, video hoặc frame sequence, command/state replay log, benchmark trace, review findings và issue resolution. Không tạo file evidence rỗng trước khi có dữ liệu. Kết quả source images hiện có chỉ đủ cho “reference inspected”; không đủ cho “visual slice verified”.
