# Khi nào được xác minh

| Trạng thái | Bằng chứng hoặc bước kế |
|---|---|
| PLANNED | Chưa bắt đầu hoặc chưa đối chiếu được code |
| IN_PROGRESS | Có việc đang thực hiện, chỉ rõ file và bước tiếp |
| IMPLEMENTED | Đã có thay đổi thật, cần xác minh |
| IN_REVIEW | Đang thử phản chứng, kiểm bằng chứng và hồi quy |
| VERIFIED | Qua toàn bộ yêu cầu áp dụng dưới đây |
| BLOCKED | Lý do cụ thể, cách gỡ hoặc điều kiện thử lại, tiếp tục việc độc lập |
| DEPLOYED | Đủ VERIFIED và có workflow thành công, URL thật, build ID khớp và smoke trên bản live |

Khi đủ thông tin, chuyển theo thứ tự từ PLANNED tới VERIFIED. Từ mọi bước có thể về IN_PROGRESS để sửa hoặc BLOCKED nếu không tiến được. Gỡ blocker bằng cách kiểm lại phần thiếu và quay về trạng thái đúng. Ghi riêng tình trạng deploy của phase. Theo walkthrough P00, preview P03, đổi root P16.12 và phát hành P14, phải có bằng chứng live khi đóng các phase đó và khi xác minh P03.13, P16.12, P14.13.

## Cổng từng task

Từ P15, áp dụng [WEB 3.1.0](../design/UI_DESIGN_SYSTEM.md#english) cho mọi thay đổi có nội dung hoặc tương tác với người chơi. Giữ bằng chứng P00/P01 theo đúng thời điểm đã kiểm.

- [ ] Kiểm tiếng Anh trên màn thực và nhãn trợ năng, cả trạng thái lỗi, loading và phục hồi. Chạy COPY-EN-01/02 theo phần đã mở, lưu bằng chứng và danh sách phần chưa tới phase.
- [ ] Kiểm chuột, điều hướng bàn phím, focus, resize và menu trên desktop PC. Chụp và xem các kích thước bị ảnh hưởng. Dùng ngân sách desktop, giữ parity và ràng buộc save.

- [ ] Thay đổi có thật trong code hoặc deliverable đúng loại được thẻ task canonical yêu cầu. Module, input/output, trường thay đổi, contract và quyền quyết định khớp nguồn.
- [ ] Đúng trải nghiệm và cơ chế, giữ ràng buộc, không còn mock trái phép. Kiểm thay đổi ngoài ý muốn trong diff, thử ca CF và điều kiện lỗi.
- [ ] Test tự động phù hợp đã chạy và đạt. Khi có gameplay, phải đi qua UI thật. Kiểm reload, save, migration, recovery và ownership nếu có tác động.
- [ ] Mọi thay đổi nhìn thấy đã chụp, đọc, xử lý lỗi và xem lại. Chỉ ghi không áp dụng kèm lý do khi thật sự không đổi hình.
- [ ] Rà riêng theo [review](REVIEW_WORKFLOW.md), hồi quy đạt, không còn lỗi chặn. Chưa xác minh điều kiện bắt buộc thì giữ IN_REVIEW hoặc BLOCKED.
- [ ] Có artifact cụ thể, kết quả thực và phiên bản. Cập nhật sổ và chạy check theo [hướng dẫn](../../tools/validation/README.md). Mã thoát 0 chỉ xác nhận cấu trúc và tham chiếu.

## Cổng phase

Đủ task VERIFIED hoặc DEPLOYED, hoàn tất [nghiệm thu theo phase](../phases/PHASE_INDEX.md), walkthrough, ca §11 đến hạn, đánh giá rủi ro hồi quy và biên bản [§11.12](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.12). Trước khi đóng, đọc lại các yêu cầu trong bảng nguồn liên quan kể cả những dòng không có Test ID. Không coi test tính năng tương lai đã pass. Đặt lịch chạy lại đúng phase và ghi giới hạn.

Nếu phase chỉ còn review, status trả ID phase. Xem lại evidence, ghi biên bản vào bản ghi phase rồi mới chọn phase kế. P14 đối chiếu [release](../testing/RELEASE_CHECKLIST.md) và [§11.13](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.13). Không tự giảm scope 1.0 để đóng cổng.


## V3 evidence rules

The canonical task's `requiresVisual` flag determines the minimum visual gate. A task with visual effects needs `visual: inspected`, real image paths and concrete observations on the current build. Other tasks may use `na: <specific reason>` only when the actual diff has no visible effect. Tool validation checks structure and references; it cannot establish that a person honestly inspected an image or that a live URL serves the claimed build.

Do not mark any of the268 implementation tasks VERIFIED merely because this V3 documentation revision is complete. Record documentation/tool evidence separately. Each phase gate still requires its real gameplay, save, visual and performance evidence when implementation reaches that phase. Source updates never automatically change runtime task status.
