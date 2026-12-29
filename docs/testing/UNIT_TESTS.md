# Kiểm quy tắc độc lập

Ở P01, cung cấp clock và RNG qua interface, chạy core/sim không cần DOM. Cố định seed, version, lệnh, mốc bắt đầu và kết thúc. Kỳ vọng lấy từ hàng gốc hoặc phép tính tay độc lập, không tính lại bằng hàm đang thử. [Danh mục fixture](FIXTURES.md) cho biết lúc nào cần mở rộng sang save, worker hoặc trình duyệt.

| Ca gốc | Phép đối chiếu |
|---|---|
| [SIM-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3278) · [SIM-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3279) · [SIM-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3280) | Cùng timestamp dù phân frame hoặc chunk khác. Với các mốc trùng nhau, ghi trace thứ tự, remainders và cursor. So tiếp bằng replay có renderer |
| [CMD-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3281) · [CMD-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3282) | Gửi cùng ID hai lần, tiếp đến hai ID khác cùng cạnh tranh một số dư chỉ đủ một lần. So state, receipt và lỗi riêng |
| [NUM-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3283) · [NUM-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3284) · [NUM-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3285) | Dùng BigInt, thử số dư thiếu đúng 1, vừa đủ và dư 1 tại các biên mua. So Max với tổng mua từng cấp trên miền nhỏ và kiểm mốc neo ở cấp lớn |
| [FARM-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292) · [FARM-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3293) · [FARM-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3294) · [LUCK-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3295) · [LUCK-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3296) | Cố định draw ở đầu và cuối từng khoảng nửa mở, kiểm tổng 10.000, một roll trên cycle. Thử đổi vị trí, reload, tắt FX. Tách integration khi cần lưu hoặc auto |
| [PROG-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3307) · [PROG-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3306) | Đếm mastery theo vụ riêng và rank theo doanh thu thật. Dùng lại cùng hàng, chi ví rồi nhận grant để bắt lỗi đếm theo số dư |
| [EXP-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3313) · [ALLOC-BLOCK-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3314) · [EXP-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3315) · [EXP-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3316) | Kiểm bảo toàn lượng và số dư phân theo SKU+đơn khi chia lô, đổi tỷ lệ, kẹt kho và nhận pending dần |
| [RES-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3329) · [RES-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3330) · [RES-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3331) | Kiểm giá node đầu, hiệu ứng thực và nhánh sau trần. Quyền Dispatch cơ bản đã đủ chuyến không phụ thuộc mua node |

Các ID qua nhiều tầng phải chạy thêm [integration](INTEGRATION_TESTS.md) hoặc [E2E](E2E_TESTS.md) tương ứng. Dùng seed ép nhánh trong fixture, không sửa bảng odds của build. Nếu kiểm thống kê thì chốt seed, mẫu và biên chấp nhận trước, giữ ca biên xác định theo [P06](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2965-L2969).
