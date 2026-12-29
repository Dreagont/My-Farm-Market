# Giới hạn và việc cần xác minh · V3

Không có lựa chọn kỹ thuật nhỏ nào đang chờ người dùng chốt để bắt đầu triển khai. Các tham số, layout và gates đã có default. Game và balance vẫn cần được triển khai, đo và kiểm chứng. [Revision Report](V3_REVISION_REPORT.md) cùng [progress](progress.md) ghi trạng thái thực; xem tiến độ từng task trong sổ.

| ID | Phát hiện / giới hạn | Tác động và việc tiếp theo | Nơi thực hiện |
|---|---|---|---|
| P03-ART | Customers reuse tinted character poses. SwiftShader p95 exceeded budget in the recorded walkthrough | Measure on target hardware and review the visual slice independently before any root cutover | P16 |
| V3-RUNTIME | `index.html` vẫn là demo Canvas cũ, preview có nền simulation và lưu hồ sơ riêng | Không dùng demo làm bằng chứng cho multi-map, save, retail hoặc visual slice | P00–P03/P15–P19 và các phase chức năng |
| V3-BALANCE-EARLY | Model cơ sở mở market khoảng 40:59–47:59, nhưng chiến lược Store Level sớm hợp lệ đạt 13:07 | 45–90 phút là novice target chưa hiệu chỉnh, không minimum. Mở rộng model về field level, crop mix và action latency, rồi playtest thật; không sửa giá/gate ngầm | P08/P09/P14 |
| V3-BALANCE-LATE | Great Ranch 8–16 giờ, T9 và Galaxy chưa được mô hình toàn chuỗi xác minh | Thử portfolios 12/36/72, route milestones, level ROI, headcount và idle/active. Bảng supply-side chưa phải realized income | P09/P11/P14 |
| V3-MODEL-SCOPE | Controller bước 1 giây chưa phải exact event engine; manual actions tức thì, chưa mô phỏng đầy đủ NPC, employee, IDB hoặc RNG | Không dùng model để chứng minh offline parity, benchmark hoặc thời gian chơi trung vị. Report đã ghi bias và omissions | tools/economy, P01/P10 |
| V3-ASSET | 22 original sheets approved by self-review for P15. 226 required entries remain planned | Keep the release gate closed until real source, exports and reviews exist for the remaining assets | P16/P13/P14 |
| V3-VISUAL | The technical river study has wide, resized and moving captures | The Family scene has a P02 self-review. Independent slice acceptance and final assets are still due before mass production | P16 |
| V3-ENGLISH | Preview conversion complete at P15.10, including browser and live smoke selectors | Keep en-US formatting and test each new surface with both language preferences. The legacy root retains its historical copy until cutover | P02/P03/P16/P13/P14 |
| V3-PERFORMANCE | [P15 traces](evidence/P15_FOUNDATION.md) show Medium p95 rAF intervals of 16.8 ms at 1366 and 50 ms at 1920 on headless SwiftShader. [P02 full-map traces](evidence/P02_WORLD.md) span 416.1–3170.4 ms with software rendering and shared CPU load. The 16.7 ms target remains open | Recheck hardware composition at 1920 for the slice. Measure gameplay maps, cold network, long sessions and all presets as available | P16/P17/P18/P19/P13/P14 |
| V3-SAVE | Preview schema 1 đã kiểm abort, quota giả lập và hai tab. Content 3.0.0 import checked on schema 1. Chưa kiểm schema khác, mất điện thật hoặc migration mở rộng | Chứng minh pre/post atomicity, stable IDs và conservation cho pending, locked items, 36 pens bằng fault injection và browser thật | P01/P17/P18/P10 |
| V3-SKILL-DISCOVERY | 12 file `SKILL.md` nằm tại project; official structure đã được kiểm, web auto-discovery chưa thử | Đọc thủ công theo AGENTS nếu skill không xuất hiện trong danh sách. Chưa tuyên bố cài đặt hoặc kích hoạt toàn cục | docs/PROJECT_SKILLS |
| V3-VALIDATOR-LIMIT | Tools kiểm structure, canonical invariants và negative fixtures; chưa chứng minh được tính trung thực của báo cáo | Reviewer phải đọc artifacts thật, mở ảnh và kiểm causal implementation. Negative tests pass không chứng nhận game đã đạt chất lượng | Mọi task/phase gate |

SPEC-02/03 đã chốt và được giữ trong [decisions](decisions.md), [catalog](economy/CONTENT_CATALOG.md), [VIP](gameplay/CUSTOMERS.md) và [timeline](testing/INTEGRATION_TESTS.md#vip-off-01). Chuyển sang V3 không mở lại các quyết định này thành câu hỏi.

Khi có lỗi runtime mới, ghi severity, task/build, setup, steps, expected/actual, log/capture, save/economy impact, retry và status. BLOCKED phải có lý do cụ thể; các tasks độc lập đã đủ dependency vẫn tiếp tục. Những giới hạn do chưa có runtime không chặn hoàn tất revision tài liệu được giao, nhưng chặn tuyên bố game đã triển khai hoặc đạt chất lượng.

V3.1.1 still needs production chest transactions, recovery after receipt compaction and accessible reveals. [P02](evidence/P02_WORLD.md) covers loaded Family navigation and isolated expanded-map projections. Retest culling, graphics, zoom and migrations with committed expanded saves in P17–P19. See [amendment scope](evidence/OWNER_311.md).
