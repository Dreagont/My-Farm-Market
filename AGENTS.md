# My Farm Market · Điều phối triển khai V3.1.1

**WEB V3.1.1 sau P15** áp dụng [hợp đồng giao diện](docs/design/UI_DESIGN_SYSTEM.md#english) cho mọi task còn lại. Game chỉ dùng tiếng Anh (en-US), kể cả hướng dẫn, nhãn cây/vật phẩm, hội thoại, trợ năng và lỗi. Chỉ hỗ trợ trình duyệt desktop PC, bàn phím và chuột. Kiểm resize, menu, focus, save và hiệu năng desktop. Tài liệu có thể dùng tiếng Việt. P00/P01/P15 deployed at the amendment baseline, 38/268. Recheck status. Read [3.1.1 decisions](docs/decisions.md#scope-311), [Seed Chests](docs/gameplay/SEED_CHESTS.md) and [World Design](docs/design/WORLD_DESIGN.md) before P02.

Dự án là game web 2D single-player hoàn chỉnh: một ô ruộng và sạp rau → Family Farm 12 ô → Mixed Farm 36 ô + supermarket → Crop Farm 36 ô + Animal Farm 36 ô + Mega Market. Có chín tier, mười tuyến và progression vô hạn, không rebirth. [GDD](MY_FARM_MARKET_GDD.md) giải thích sản phẩm; [Master Plan](MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md) và các hợp đồng chuyên trách quy định cách triển khai.

## Quyền quyết định và phạm vi

Ưu tiên yêu cầu mới rõ ràng của chủ dự án, sau đó product invariants V3, hợp đồng chuyên trách được phân quyền ở [Master §0.2](MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-0.2), số liệu [WEB_BALANCE_V3](docs/economy/WEB_BALANCE_V3.md) và các luật cũ được giữ rõ ràng. Dùng code thật để xác định hiện trạng, không dùng demo để bác bỏ yêu cầu. Ghi quyết định và xung đột vào [decisions](docs/decisions.md); bảo vệ mọi diff của người khác.

Giữ TypeScript strict, Vite, PixiJS v8, HTML/CSS, IndexedDB và GitHub Pages; không backend bắt buộc. Có một wallet, inventory và clock cho mọi map. Chỉ active map render, mọi map vẫn được simulation xử lý. Tiền/hàng/XP/quota dùng số nguyên chính xác. Không cộng tiền từ view, reroll khi reload, dùng đồ khóa, tăng quota đã nhận, cắt ngày offline hoặc tự đổi giá/xác suất để đạt test. Xem [Hard Constraints](docs/rules/HARD_CONSTRAINTS.md).

**V3.1.1 updates the plan, validators and starter preview only. Keep CI/Pages automatic. No phase credit for models.** Khi nhận một lệnh triển khai toàn game sau đó, làm theo phạm vi của lệnh mới và các gate. Quyền commit/push không tự có nghĩa đã được deploy. Không force push hoặc xóa lịch sử.

## Trình tự mỗi phiên

1. Kiểm tra branch, HEAD, status, staged/unstaged diff, untracked và hướng dẫn thư mục. Đọc [progress](docs/progress.md), [phase status](docs/PHASE_STATUS.md), decisions và [known issues](docs/KNOWN_ISSUES.md). Chạy `node tools/validation/run.mjs check` và `node tools/validation/run.mjs status`.
2. Chọn task đủ dependency, chạy `node tools/validation/run.mjs context TASK_ID`. Đọc source contract, task card, acceptance, counterfactual, regression và evidence. Dùng [Document Index](docs/DOCUMENT_INDEX.md), không đọc cả repo lại mỗi phiên nhưng phải mở đúng nguồn khi kết luận.
3. Đọc skill phù hợp bên dưới. Trước code, nêu design intent, causal path, dữ liệu/command, yêu cầu giữ nguyên và phép thử làm lộ shortcut theo [Design Intent](docs/rules/DESIGN_INTENT.md), [No Shortcuts](docs/rules/NO_SHORTCUTS.md).
4. Đi đủ [Autonomous Execution](docs/rules/AUTONOMOUS_EXECUTION.md). Khi có subagent, chia file rõ ràng và dùng reviewer độc lập cho thay đổi lớn; reviewer phải đọc yêu cầu gốc và implementation thật. Làm một mình thì ghi self-review, không giả reviewer độc lập.
5. Chạy kiểm tra đúng rủi ro, counterfactual và hồi quy. Thay đổi nhìn thấy phải chạy build, chụp, **mở và xem ảnh**, sửa rồi kiểm lại. Ghi viewport, preset, nhận xét quan sát; có ảnh chưa xem không phải visual approval. Phân biệt fixture/model, thực thi runtime, playtest và thiết bị thật.
6. Cập nhật [progress.json](docs/progress.json) sau task/nhóm nhỏ. Sửa canonical source trước, rồi `node tools/validation/run.mjs sync` và `check`. Chỉ chuyển VERIFIED theo [Definition of Done](docs/rules/DEFINITION_OF_DONE.md). DEPLOYED đòi live evidence thực, không chỉ workflow xanh.
7. Nếu bị chặn, ghi reason/retry và làm việc độc lập đủ điều kiện. Khi bị ngắt, đối chiếu checkpoint với HEAD/diff/state thực, kiểm lại evidence nghi ngờ và tiếp tục từ chỗ thiếu. Tự qua phase đủ cổng trong phạm vi được giao; không hỏi lại sau mỗi task.

## Thứ tự phase là dependency, không phải số tăng dần

P00 → P01 → **P15** → P02 → P03 → **P16** → P04 → P05 → P06 → P07 → **P17** → P08 → P09 → **P18** → P10 → P11 → P12 → **P19** → P13 → P14.

P15 tạo asset/render foundation. P16 xác minh Visual Vertical Slice trước làm hàng loạt asset và trước root cutover P16.12; P03.13 chỉ chuẩn bị artifact. P17 làm Grand Opening và market; P18 làm Great Ranch nhưng giữ T6, còn T7–9 đòi route unlock thật ở P11. P19 hoàn thiện advanced graphics trước polish. Dùng graph từ [v3-model.json](tools/validation/v3-model.json), không sửa dependency trong output sinh sẵn.

## Project-local skills

Đọc toàn bộ `SKILL.md` được chọn trước khi áp dụng. Skill chứa phương pháp, project docs chứa yêu cầu và số liệu. Trong Codex hỗ trợ discovery, dùng `$skill-name`; nếu môi trường chưa tự nhận, mở file trực tiếp theo bảng. Không tuyên bố skill đã tự kích hoạt chỉ vì file tồn tại. [PROJECT_SKILLS.md](docs/PROJECT_SKILLS.md) ghi cấu trúc và giới hạn đã xác minh.

| Khi công việc liên quan | Skill phải đọc |
|---|---|
| Chốt phong cách, palette, hierarchy, bản sắc map/tier | [game-art-director](.agents/skills/game-art-director/SKILL.md) |
| Tạo tile/sprite/frame/export/atlas | [pixel-art-production](.agents/skills/pixel-art-production/SKILL.md) |
| Scene, camera, asset bundle, chuyển map, context loss | [pixijs-rendering](.agents/skills/pixijs-rendering/SKILL.md) |
| Light, shadow, water, post-process và backend compatibility | [pixijs-shader-engineering](.agents/skills/pixijs-shader-engineering/SKILL.md) |
| HUD, panel, interaction, responsive/accessibility | [game-ui-designer](.agents/skills/game-ui-designer/SKILL.md) |
| Tọa độ map, footprint, collision, đường đi | [environment-design](.agents/skills/environment-design/SKILL.md) |
| Feedback/animation/sound/reduced motion | [game-feel](.agents/skills/game-feel/SKILL.md) |
| Duyệt ảnh/video, so reference, chống tự chấm dễ | [visual-quality-review](.agents/skills/visual-quality-review/SKILL.md) |
| Luật gameplay, gate, causal behavior, chống shortcut | [gameplay-design-review](.agents/skills/gameplay-design-review/SKILL.md) |
| Balance, flow, ROI, progression, mô hình tham chiếu | [economy-simulation](.agents/skills/economy-simulation/SKILL.md) |
| Đo tải/render/memory, tối ưu và kiểm parity | [performance-optimization](.agents/skills/performance-optimization/SKILL.md) |
| Save, expansion, ID, ownership, crash/recovery | [save-and-migration-validation](.agents/skills/save-and-migration-validation/SKILL.md) |

## Chống báo hoàn thành sai

Không thay final asset bằng emoji/rectangle hoặc một screenshot làm toàn game. Không làm nhân viên/tractor chỉ diễn animation. Không tắt inactive simulation hay xóa shader bắt buộc để đạt FPS. Không chỉnh acceptance cho vừa kết quả. Một file spec, một test fixture, metadata asset planned hoặc báo cáo model không chứng minh gameplay đã chạy. Hai ảnh approved chỉ duyệt style, không duyệt sprite runtime chưa được tạo.

Bằng chứng phải gắn build/commit, input/timeline, kết quả, counterfactual, hồi quy và save impact. Cập nhật [KNOWN_ISSUES](docs/KNOWN_ISSUES.md) cho giới hạn thật. [START_HERE.md](START_HERE.md), [MASTER_EXECUTION_PROMPT.md](MASTER_EXECUTION_PROMPT.md), [RESUME_PROMPT.md](RESUME_PROMPT.md) là ba điểm vào, không phải cơ chế tự khởi động agent sau khi phiên đã kết thúc.

For a published build, follow [evidence-only closure](docs/release.md#evidence-only-publication-closure). Keep all real QA and review evidence in the full parent. Only a verified publication receipt and exact generated ledger projections can reuse its browser and Pages result. Check the actual CI route, live build and tags before continuing.
