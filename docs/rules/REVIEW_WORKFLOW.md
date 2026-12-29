# Kiểm tra độc lập

Điểm kiểm đầu tiên nằm trước khi code. Planner đọc đúng thẻ trong canonical `tools/validation/v3-model.json`, tài liệu nguồn của task và các hợp đồng liên quan trong Master Plan §2–9, §11. Ghi quan hệ nguyên nhân → thay đổi state → biểu hiện, phương án sai có thể qua bài thử đơn giản và phép đối chứng. Nếu phương án biến mục tiêu first30 thành timer hoặc chuyển quyền trả thưởng vào UI, sửa kế hoạch trước.

## Chia việc khi có subagent

| Vai trò | Đầu vào và phạm vi | Bàn giao |
|---|---|---|
| Planner / Architect | Mục nguồn, code thật, graph module, save và version | Contract, invariant, file sở hữu, điểm tích hợp và cách kiểm |
| Implementer | Task đủ cổng, contract đã thống nhất | Diff đúng phạm vi, đường thử, log gốc và phần chưa chắc |
| Independent Reviewer | Bản nguồn, diff cuối, caller và bằng chứng. Không dựa riêng vào tóm tắt người viết | Phát hiện có vị trí và cách tái hiện, yêu cầu sửa cụ thể |
| QA Engineer | Fixture cô lập, command trace, build và seed | Ca thành công, thất bại, CF, hồi quy, môi trường và kết quả |
| Visual Reviewer | Game thật, ảnh trước/sau và reference ở cùng viewport | Ảnh đã mở, vùng lỗi, tác động lên hành động và lần kiểm lại |

Chỉ chia khi có lợi, tránh hai người sửa cùng một file tích hợp. Giao reviewer phần họ không viết. Người điều phối đọc kết quả, xử lý xung đột, kiểm diff cuối cùng. Nếu không có người độc lập, làm một lượt riêng từ yêu cầu gốc mà chưa dựa vào kết luận triển khai. Ghi self-review. Chỉ ghi independent nếu người khác đã thực sự kiểm bản được báo cáo. Riêng task có `requiresIndependentReview: true` (P16.12) không được đóng bằng self-review: giữ IN_REVIEW và tiếp tục công việc độc lập hợp lệ khi chưa có reviewer. Ghi reviewer, phạm vi và build thực sự đã được kiểm.

## Rà sau khi triển khai

1. Đọc lại thẻ và nguồn gốc, tìm yêu cầu thiếu hoặc edge case bị cắt. Từ UI lần xuống handler, state, save và nguồn dữ liệu. Tìm toast giả, kết quả hardcode, mock production và thay đổi giá, odds, timer hoặc tốc độ không liên quan.
2. Thử ngược điều kiện. Đếm đầu vào, hàng đang giữ, tiền, RP và terminal state qua hai lần reload. So migration, backup, writer, RNG, quà, tương tác với module dùng chung. Xác nhận dữ liệu không mất và không nhân đôi khi crash.
3. Chơi bằng UI, kiểm trải nghiệm, feedback, khả năng sửa lỗi, ảnh và chuyển động. Xem log hiệu năng, phân biệt mục tiêu với phép đo. Tìm khẳng định chưa có bằng chứng.
4. Ghi phát hiện vào biên bản, sửa, lặp ca lỗi và những luồng bị ảnh hưởng trên bản sửa. Không ký thay review của người khác. Tách phần chưa thử khỏi kết quả đã kiểm.

## Một phát hiện đủ để sửa

**BLOCKER · P07.06 · ví dụ giả định**. Ghi đường dẫn và dòng handler thật hoặc SHA + vị trí diff. Với mẻ đã trừ 3 apple và kho đầy, reload hai lần rồi mở một chỗ. Nếu nhận 2 juice, đính kèm trace batchId, ledger trước/sau và thao tác. Mong đợi 1 juice, không trừ lần hai. Kiểm lại MACH-01, INV-03 và đường dời máy sau sửa.

BLOCKER gồm lỗi khóa chơi, hỏng save, mất hoặc nhân hàng và tiền, tiêu đồ bảo vệ hoặc thiếu chức năng bắt buộc. MAJOR ảnh hưởng rõ hành vi hay khả năng sử dụng. MINOR là sai lệch nhỏ có thể mô tả, không che đường chơi. Phát hiện làm sai tiêu chí luôn chặn task tương ứng bất kể nhãn.


## Required independent review targets

Prioritize independent review of P16 visual slice, P17/P18 migration and shared accounting, P10 exact offline simulation, P19 graphics/memory, and P14 release. A reviewer reads the original requirement, final source/diff and actual artifacts. Record their identity and scope; do not sign their conclusion on their behalf.

For this design revision, independent review compares model/documents, source/generator output, task mapping, actual validator runs and controlled negative mutations. This is documentation/tool review, not certification of unimplemented gameplay or target FPS.
