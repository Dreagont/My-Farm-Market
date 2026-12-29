# P00 · Nghiệm thu

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đối chiếu từng điều kiện ở [thẻ task](TASKS.md) và toàn bộ đoạn sau từ [§10/P00](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2749-L2784). Giữ số gốc, ghi sai lệch và nguyên nhân. Trường hợp đòi hệ thống về sau phải ghi rõ phase kiểm tiếp.

**Chi tiết deploy phải chốt trong phase này**

- Chọn Node LTS tương thích với phiên bản Vite thực tế tại lúc code; ghi phiên bản vào repo và CI. Không để môi trường local và CI trôi độc lập.
- Giữ root là demo đến P03. Bản mới ở `/My-Farm-Market/preview/`; không tuyên bố có preview riêng từng PR nếu pipeline chưa tạo nó.
- Nếu Pages đang phục vụ từ branch, chỉ chuyển sang Actions sau khi build artifact đã sẵn và kiểm tra quyền. Thiếu quyền Settings/workflow thì hoàn thành phần code có thể làm, ghi rõ bước bị chặn.
- Asset import qua bundler hoặc base URL; kiểm tra font, atlas JSON/PNG, worker và audio cùng dưới đường dẫn con.
- Không dùng `vite preview` làm máy chủ production. Pages phục vụ artifact tĩnh; không có tiến trình Node cần chạy 24/7.
- Không thêm service worker ở P00. Cache phiên bản sai dễ làm khó chẩn đoán trong giai đoạn đang đổi schema.

**Walkthrough nghiệm thu:** checkout sạch → npm ci → build → preview dưới base repo → mở root → mở preview → thay một dòng chữ có build ID → CI → deploy → kiểm tra build ID tại URL thật.

**Cửa đóng phase:** demo gốc còn truy cập được; preview không 404; không nhầm “push thành công” với “deploy thành công”; P01 có project và hệ test dùng được.
