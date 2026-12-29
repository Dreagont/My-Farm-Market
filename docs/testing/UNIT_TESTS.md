# Kiểm quy tắc độc lập

Ở P01, cung cấp clock và RNG qua interface, chạy core/sim không cần DOM. Cố định seed, version, lệnh, mốc bắt đầu và kết thúc. Kỳ vọng lấy từ hàng gốc hoặc phép tính tay độc lập, không tính lại bằng hàm đang thử. [Danh mục fixture](FIXTURES.md) cho biết lúc nào cần mở rộng sang save, worker hoặc trình duyệt.

| Ca gốc | Phép đối chiếu |
|---|---|
| [SIM-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [SIM-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [SIM-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) | Cùng timestamp dù phân frame hoặc chunk khác. Với các mốc trùng nhau, ghi trace thứ tự, remainders và cursor. So tiếp bằng replay có renderer |
| [CMD-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [CMD-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) | Gửi cùng ID hai lần, tiếp đến hai ID khác cùng cạnh tranh một số dư chỉ đủ một lần. So state, receipt và lỗi riêng |
| [NUM-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [NUM-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [NUM-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) | Dùng BigInt, thử số dư thiếu đúng 1, vừa đủ và dư 1 tại các biên mua. So Max với tổng mua từng cấp trên miền nhỏ và kiểm mốc neo ở cấp lớn |
| [FARM-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [FARM-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [FARM-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [LUCK-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [LUCK-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) | Cố định draw ở đầu và cuối từng khoảng nửa mở, kiểm tổng 10.000, một roll trên cycle. Thử đổi vị trí, reload, tắt FX. Tách integration khi cần lưu hoặc auto |
| [PROG-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [PROG-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) | Đếm mastery theo vụ riêng và rank theo doanh thu thật. Dùng lại cùng hàng, chi ví rồi nhận grant để bắt lỗi đếm theo số dư |
| [EXP-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [ALLOC-BLOCK-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [EXP-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [EXP-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) | Kiểm bảo toàn lượng và số dư phân theo SKU+đơn khi chia lô, đổi tỷ lệ, kẹt kho và nhận pending dần |
| [RES-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [RES-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [RES-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) | Kiểm giá node đầu, hiệu ứng thực và nhánh sau trần. Quyền Dispatch cơ bản đã đủ chuyến không phụ thuộc mua node |

Các ID qua nhiều tầng phải chạy thêm [integration](INTEGRATION_TESTS.md) hoặc [E2E](E2E_TESTS.md) tương ứng. Dùng seed ép nhánh trong fixture, không sửa bảng odds của build. Nếu kiểm thống kê thì chốt seed, mẫu và biên chấp nhận trước, giữ ca biên xác định theo [P06](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-10).

## V3 · State, transforms và sự độc lập renderer

- Kiểm stage→tập map và loại placement: Stage 1 chỉ 12 eligible home, Stage 2 home 36 shared, Stage 3 home 36 crop+ranch 36 pen. Store/machines/warehouses ở service bays không cộng vào 72. Import ID/map/type sai phải fail rõ.
- Hàm tạo migration plan thuần trên cùng snapshot/quote luôn trả cùng mapping. Sort entity ID ordinal; row-major r trước c; N=0/1/6/7/34/36 cho ranch owned = max(6, N). Không lấy RNG/clock hoặc locale sort.
- Kiểm preservation manifest theo economic key, production snapshots, pending allocation marker, animal variant/habitat data và terminal grants. Đảo input entity array mà giữ IDs phải ra cùng placement plan.
- Test đủ envelope `commandId, expansionId, quoteId, expectedRevision, expectedLayoutRevision, expectedBalanceVersion`. Lấy revision tổng mới nhất khi confirm; một sale tự động trước hoặc sau lần đọc đó không đổi layoutRevision/quote và không gây vòng STALE_STATE. Dời máy, mua đất hoặc đổi balance version phải refresh quote; fee/placement thay đổi cần xác nhận lại. Persistence vẫn kiểm CAS với baseCommittedRevision/epoch riêng.
- Grand Opening chỉ tạo durable grant.grand_opening_rush một lần, không start/end hay Announced/Running. Ca stockless và Rush xung đột giữ grant; một command dùng grant riêng mới revalidate stock/conflict và tạo lịch; double-click/reload/skip không dùng hoặc cấp grant thêm. Tutorial grant không bị ghi đè.
- SIM-MAP-01..03/06..09 replay headless với view/preset/asset inputs giả thay đổi. Engine không được đọc các inputs đó; ledger/cursor/remainders phải bằng tuyệt đối.

Unit transform chưa chứng minh IDB atomicity; MIG-06..09/17 vẫn cần integration/browser fault tests. Oracle dùng số nhỏ tính tay và tập IDs trước/sau, không gọi chính transformer để tính expected.
