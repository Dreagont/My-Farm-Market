# Performance Budget V3

**Tất cả là mục tiêu**, chưa đo trên game V3. Mục tiêu desktop phổ thông 60 FPS, mobile phù hợp 30–60 FPS. Duy trì simulation chính xác khi render thấp hơn mục tiêu. Không giảm fidelity kinh tế, xóa map simulation, cắt offline hoặc bỏ visual feature để làm số đẹp.

## Ngân sách theo khu vực

| Metric | Mục tiêu desktop | Mục tiêu mobile | Định nghĩa đo |
|---|---:|---:|---|
| Frame time p95, 60s representative play | ≤16.7 ms | ≤33.3 ms; 16.7 ms nếu chọn 60 FPS | Wall frame intervals, ghi raw trace và cảnh |
| Main-thread long task | Không >50 ms do logic thường | Cùng mục tiêu | Ghi Long Task entries khi browser hỗ trợ |
| Input receipt visual acknowledgement | ≤100 ms local command thường | ≤150 ms | Pointer-up→pending/result indicator; storage latency ghi riêng |
| Warm map switch | 200–400 ms | 200–400 ms nếu assets ready | Click→interactive view mới; network cold time tách riêng |
| Cold map load | Progress sau 150 ms, cancel/retry | Cùng hành vi | Không hứa số giây khi chưa đo network |
| Idle active-map view | Một view, một input listener bridge | Một view | Inactive maps không sprite/ticker/audio/pathfinding |
| GPU resources | Theo preset 64/96/160/256 MiB | Chọn preset thích hợp | Ước lượng texture/RT bytes; ghi thiếu GPU memory API |
| Draw submissions | Target≤150 High | Target≤90 Medium | Đo trên renderer trace, không đo count entity gameplay |
| Render targets | ≤6 live offscreen targets High/Ultra | ≤4 Medium | Shared pools có byte cap, không sinh target mỗi frame |
| Initial shipped payload | Target≤8 MiB compressed shell+Family | Cùng artifact | Asset content còn lại lazy load, không tính source/reference PNG |
| Repeated switching memory | Plateau sau warm-up | Plateau | Switch 100 lần, compare sauGC/quiescence nếu đo được |

## Texture accounting

RGBA8 texture bytes = width×height× 4; atlas 1024²≈4 MiB, atlas 2048²≈16 MiB, chưa gồm browser-decoded image và mipmap. Không dùng file PNG byte size để ước lượng GPU memory. Mỗi render target cũng tính format×resolution; light/reflection/bloom ROI nhỏ hơn viewport khi có thể. Allocation ledger ghi owner,mapId,leasecount,width,height,format,estimatedbytes và lifecycle; debug chỉ dùng trong build phát triển.

Shared atlas + active map content là GPU working set. Một map đã unload có thể còn CPU image cache trong budget nhưng không giữ toàn bộ GPU sources. Không unload source chung nếu còn sprite dùng. Offscreen target pool theo bucket kích thước, tối đa hai target mỗi bucket cần thiết; trim sau map/preset đổi và khi vượt byte cap.

## CPU và scene strategy

Terrain chunk 16×16 tile, chỉ mount chunk visible+margin một chunk. Sprite batching theo atlas/layer; Y-sort dirty rows hoặc actors thay vị trí, không sort toàn catalog mỗi frame. Static décor không có ticker riêng. Animated sprites dùng centralized active-map scheduler; cập nhật xa ở8–10 Hz nếu vẫn đọc được. Pathfinding chỉ phục vụ active cosmetic actors, có max expansions/frame và reuse routes. Economy worker không biết viewport, vẫn xử lý tất cả business maps.

UI lists virtualize khi >100 rows, DOM có giới hạn theo viewport; text số lớn format từ exact values, không convert BigInt sang Number để tăng tốc. Aggregate quantities không tạo hàng triệu sprites/object. Event queue gộp receipt summaries; không phát lại mọi sale offline. Asset upload chia frame theo budget; không chuẩn bị cả ba map trên GPU chỉ để rút latency.

## Đo, quyết định và báo cáo

Mỗi benchmark lưu build commit, browser/version, OS, CPU/GPU nếu có, device thật/emulation, viewport/DPR/preset, fixture version, command log, duration, raw frame intervals, p50/p95/p99, peak/settled heap, estimatedGPUbytes, listeners/actors/targets và giới hạn công cụ. Devtools emulation không là benchmark điện thoại thật. Chỉ báo kết quả của hardware đã chạy.

Khi vượt budget: phân tách simulation/render/DOM/upload/GC, chọn thay đổi cụ thể, chạy lại cùng kịch bản và so hình/state. Đổi batching/culling/ROI/pooling được; giảm nội dung, đổi giá hoặc bỏ feature không được. Mọi waiver ghi lý do/thiết bị/impact, không tự sửa target để “pass”.

[PERF-V3-01..11](../testing/PERFORMANCE.md) là ma trận bắt buộc. Long session 30 phút và100switches không đủ chứng minh mọi leak, nhưng phải cho thấy plateau và ownership counters đúng. GPU context recovery là test chức năng riêng, không suy từ map reload.
