# Kiểm tài liệu và tiến độ

Chạy từ root với Node 24.24.0 hoặc bản tương thích, không có dependency npm. Mỗi lệnh trả 0 nếu hoàn thành và khác 0 khi dữ liệu hoặc tham số sai. Theo dõi lỗi trên stderr. Dùng check để xác nhận toàn bộ, status chỉ đọc mô hình và tiến độ.

~~~sh
node tools/validation/run.mjs check
node tools/validation/run.mjs status
node tools/validation/run.mjs context P07.06
node tools/validation/run.mjs trace M:2986
node tools/validation/run.mjs trace G:68
node tools/validation/run.mjs audit
node --test tools/validation/workflow.test.mjs
~~~

audit xuất TSV ra stdout với mỗi dòng nguồn một ID, kể cả dòng trắng. ref là địa chỉ gốc, key ghi ID chuyên biệt khi có. status là trạng thái task nếu có, còn lại tổng hợp từ các phase dùng mục đó. Đối chiếu ca kiểm trong checks bằng hợp đồng gốc trước khi dùng. Để lưu bảng cục bộ ngoài repo, chuyển stdout đến một file .tsv. trace in một dòng và nơi xử lý.

## Cập nhật sau mỗi nhóm nhỏ

1. Đọc kết quả status cùng git status, HEAD, diff, commit và bằng chứng. status ưu tiên phần đang dở đủ điều kiện rồi đến task theo thứ tự nguồn. Khi chỉ thiếu cổng phase, nó trả ID phase. Nếu chỉ còn blocker, xem reason và retry.
2. Ghi log hoặc biên bản thực tế trong `docs/evidence/`, kèm đường dẫn ảnh và artifact liên quan. Tạo thư mục lúc có biên bản đầu tiên. Không đưa save cá nhân, cookie hay token vào repo. Cập nhật [progress.json](../../docs/progress.json) và [lỗi](../../docs/KNOWN_ISSUES.md), [quyết định](../../docs/decisions.md) khi cần.
3. Ghi status cho phase và task theo [DoD](../../docs/rules/DEFINITION_OF_DONE.md). Khi bắt đầu P00.01, đặt cả P00 và P00.01 là IN_PROGRESS. Khi chặn task, ghi reason và retry ngay trong bản ghi task. BLOCKED toàn phase chỉ khi không còn nhánh độc lập. Nếu đã có bằng chứng cũ, giữ biên bản và ghi lý do mở lại.
4. Ghi checkpoint.phase, task, identity (SHA đã kiểm hoặc base + diff), build, content, schema, changed, decisions, results, defects, remaining, next và docs. Các trường danh sách giữ dạng mảng. Dùng next cho một hành động có file, đầu vào và kết quả mong đợi. Danh sách đã xong, đã kiểm và bị chặn lấy trực tiếp từ các bản ghi. Không sửa bản sinh bằng tay.
5. Xem diff của trang sinh trước khi ghi lại. Nếu có chỉnh sửa chưa lưu vào nguồn, bảo toàn và chuyển về nguồn phù hợp. Chạy các lệnh sau rồi xem git diff lần cuối.

~~~sh
node tools/validation/run.mjs sync
node tools/validation/run.mjs check
node tools/validation/run.mjs status
~~~

## Định dạng bằng chứng

Khi chuyển VERIFIED hoặc DEPLOYED, thêm object evidence bên cạnh status. Dùng đường dẫn file tính từ root, file thực, không rỗng. Trường verdict chỉ ghi PASS sau khi đã xem xét nội dung. Ghi lỗi cũ và ca chưa chạy vào defects hoặc gaps, tách khỏi kết quả đạt cuối cùng.

| Trường | Cách ghi |
|---|---|
| build, utc, review, verdict, result | SHA hoặc build cụ thể, thời gian ISO UTC kết thúc bằng Z, self-review hoặc independent, PASS và kết quả đã quan sát. Với independent ghi tên/vai trò và phạm vi người kiểm trong biên bản. |
| files | Mảng có ít nhất một biên bản trong docs/evidence/ cùng bằng chứng cụ thể. Không dùng mỗi tên file code làm biên bản. |
| Task · intent, checks, counterfactual | Quan hệ nhân quả, lệnh thực đã chạy và kết quả. Trong checks để mã như `CF-P07.06` đứng riêng giữa các khoảng trắng. Ghi thay đổi đầu vào và số liệu quan sát trong counterfactual. |
| Task · regression, save, visual | Ghi ca chạy lại và kết quả, tác động lưu và cách xác minh. Với visual dùng `inspected` cùng ảnh png/jpg/webp trong files và trường observations có viewport, nhận xét và lần kiểm lại. Nếu không thay đổi nhìn thấy, dùng `na: lý do cụ thể`. |
| Phase · scope, smoke, automated, manual, save, balance, gaps, next | smoke là mảng 3–8 thao tác, các trường còn lại là chuỗi theo [§11.12](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488). Kèm test ID, kết quả trên thiết bị, migration, giá trước/sau nếu có và giới hạn thực tế. |
| Live · url, workflow, liveBuild | Bắt buộc cho DEPLOYED và các cổng thực sự yêu cầu bản live ở P00, P03, P03.13, P14.13 và P14. Ghi URL HTTPS, lần chạy workflow thành công và build đọc trên live khớp build đã kiểm. |

## Nguồn và trang sinh

- [model.mjs](model.mjs) đọc hai nguồn khóa phiên bản, tách heading ngoài fence, đối chiếu ID và đồ thị. [phases.txt](phases.txt) khai báo luồng và cổng theo phase, [tasks.txt](tasks.txt) theo đúng thứ tự dòng §10 trong từng phase. Số trước mục hợp đồng là các task phụ thuộc trong cùng phase. Dấu gạch ngang đứng riêng là không có. [routes.txt](routes.txt) gán mỗi mục một guide chính. §10/Pxx có đích riêng.
- [render.mjs](render.mjs) sinh 75 trang phase, PHASE_INDEX, DOCUMENT_INDEX, REQUIREMENTS_TRACEABILITY, progress và PHASE_STATUS. sync ghi lại các trang này rồi kiểm. Giữ nguyên các guide viết tay.
- [progress.mjs](progress.mjs) kiểm điều kiện tiến độ. [check.mjs](check.mjs) kiểm nội dung, đường dẫn Markdown nội bộ, anchor, số dòng và bản sinh trôi khỏi nguồn. Không dò URL ngoài, đường dẫn mục tiêu nằm trong code span hoặc ngữ nghĩa hình ảnh. Trước khi nâng baseline phải đối chiếu lại hai bản, ID, mapping, fixture và bộ test, ghi quyết định. Không nới hash để che mất yêu cầu.
- [Bộ test](workflow.test.mjs) phá dữ liệu trong bộ nhớ hoặc thư mục tạm tách biệt. Không ghi đè sổ thật. Các ca CF mô tả phép thử tương lai. Mô phỏng lỗi ý đồ dùng trace tổng hợp để kiểm cách phân biệt, không chạy game. Các validator gameplay phải xây theo [chiến lược](../../docs/testing/TEST_STRATEGY.md).

Công cụ xác nhận liên kết, bản sinh và dữ liệu bắt buộc. Nó không chứng minh nội dung log, ảnh, chữ ký reviewer, trạng thái workflow hoặc URL live là thật. Người review phải mở bằng chứng và đối chiếu với build.
