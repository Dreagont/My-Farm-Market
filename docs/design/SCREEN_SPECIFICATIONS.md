# Screen Specifications V3

Mỗi màn kế thừa đầy đủ Loading/Empty/Ready/Pending/Disabled/Error/Success/ReadOnly, focus và responsive contract trong [UI Design System](UI_DESIGN_SYSTEM.md). Mọi acceptance phải được kiểm trên desktop rộng và thu gọn, với reduced motion và cùng DTO ở các map; ảnh phải được mở xem trước VERIFIED. Bảng dưới bổ sung trạng thái riêng; không được bỏ common states khi nối API. Tên command mới là contract dự kiến cần đăng ký discriminated union, payload, quyền, idempotency và test trước khi nối nút. Nếu code đặt tên khác, ghi mapping tường minh trong COMMAND_SYSTEM, không mở API sửa state tổng quát.

## UI-V3-01 · HUD

- **Layout:** `HUD`. Money/RP bên trái, một objective giữa, save và event bên phải; bottom chức năng gọn.
- **Interaction flow:** Nhìn mục tiêu → chọn nguồn → action hợp lệ → DTO mới.
- **Data source:** WalletSummary, TutorialGoal, StorageWarning, SaveStatus; không cộng lại delta animation.
- **Command:** Mở panel/view intent; action nhúng vẫn qua command tương ứng.
- **States / recovery:** Kho/objective trống có hướng gieo; loading không hiện số 0 giả; save lỗi ghim; feature khóa không chiếm HUD.
- **Responsive / accessibility:** `HUD` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Sau thu kho tăng, tiền chỉ tăng khi sale; save lỗi còn thấy sau toast; không che luống đầu.


## UI-V3-02 · Map Switcher

- **Layout:** `HUD`. Stage 1 Family; Stage 2 Supermarket/Mixed; Stage 3 Supermarket/Crop/Animal.
- **Interaction flow:** Chọn map → tải có progress → swap → restore camera/zoom/selection; click mới hủy mount cũ.
- **Data source:** UnlockedMaps, MapViewStatus, per-map device preferences.
- **Command:** View intent switchTo; không có command kinh tế.
- **States / recovery:** Map locked hiện gate ở overview; loading giữ map cũ; lỗi Retry/Return; read-only vẫn chuyển xem.
- **Responsive / accessibility:** `HUD` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** 100 switches không duplicate listener, không reset sim; shortcut 1/2/3 và click hoạt động.


## UI-V3-03 · Business Overview

- **Layout:** `Manager`. Tóm tắt revenue/production/bottleneck chung; ba map cards, không nhân đôi wallet.
- **Interaction flow:** Chọn cảnh báo → mở remote panel hoặc focus entity hiện tại.
- **Data source:** GlobalRates, ledger window, SourceStatus, capacity/ETA assumptions.
- **Command:** SetAutomation/SetReservePolicy qua dispatcher; switchTo chỉ view.
- **States / recovery:** Không nguồn hiển thị cách tạo; thiếu history ghi chưa đủ dữ liệu; stale refresh, không dự báo thu chắc chắn.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Cùng số ở mọi map; diagnosis tách production/restock/checkout/export thay vì gợi nâng vô nghĩa.


## UI-V3-04 · Warehouse

- **Layout:** `Manager`. Capacity bar, free/reserved/locked/pending breakdown, upgrades/service modules.
- **Interaction flow:** Chọn nơi nghẽn → giải phóng hoặc nâng → xem nguồn chạy tiếp.
- **Data source:** StorageSummary, ReservationOwners, PendingSources.
- **Command:** UpgradeBuilding; ReceivePending hoặc chuyển location theo command chuẩn.
- **States / recovery:** Trống dẫn harvest; full nêu exact thiếu; reserved không bán; load lỗi giữ selection; cap nhỏ hơn output cảnh báo.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Không cộng reserved hai lần, nhận partial đúng, kho shared dù mở ở ranch.


## UI-V3-05 · Inventory

- **Layout:** `Manager`. Sáu tab: hàng thường/mẫu/nguyên liệu/Seed Book-tools/depot/chờ nhận; search/virtual list.
- **Interaction flow:** Chọn stack → exact detail → preview destination → confirm nếu cần.
- **Data source:** InventoryLocations, available/reserved/protected partitions, records.
- **Command:** StockShelf, DepositOrder, SetItemLock, PlaceStoredBuilding, ReceivePending.
- **States / recovery:** Filter rỗng có Clear; protected bulk disabled; không đủ chỗ giữ item tại nguồn; load/pending theo common contract.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Một item có một location; bán tất cả thường không chọn mẫu hiếm/locked; giữ scroll sau drilldown.


## UI-V3-06 · Seed Chests

- **Layout:** Manager with Open 1 / Open 10, cost, balance after, odds per type, Seed Book levels, discovery and ordered history.
- **Interaction flow:** Review eligibility and chance, confirm one quote, wait for durable result, reveal or Skip, return focus to the selected card.
- **Data source:** Versioned catalog, eligible pool, book, progress, writer lease and committed receipt.
- **Command:** OpenSeedChest or claim a specific earned entitlement. Never send Plant or supply purchase from a reveal.
- **States / recovery:** Empty pool, disabled shortfall, read-only, stale quote, abort, unread batch, reload and retry by ID. No stock refill path.
- **Responsive / accessibility:** 44 CSS px controls, English focus labels, scrollable list, keyboard skip, muted and reduced-motion outcomes.
- **Acceptance:** [Reveal timing and persistence](../gameplay/SEED_CHESTS.md) including rare, duplicate, multi-level and exact ten rows.

## UI-V3-07 · Animal Shop

- **Layout:** `Manager`. Bảy families + golden_hen variant; product/feed/cycle/habitat preview.
- **Interaction flow:** Chọn species → pen preview hoặc buy feed → chọn nguồn.
- **Data source:** AnimalCatalog, PenSlots, FeedInventory, species unlock/variant conditions.
- **Command:** BuyAnimal/PlaceBuilding, BuyFeed, UpgradeAnimalVariant.
- **States / recovery:** Không pen trống dẫn land; insufficient feed/money rõ; locked species có gate; lỗi giữ lựa chọn.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Goat giữ nguyên, pig/truffle thêm rõ; variant không tạo family hoặc inventory copy.


## UI-V3-08 · Equipment Shop

- **Layout:** `Manager`. Tools theo công việc, điều kiện, giá và setup target.
- **Interaction flow:** Mua → mở cấu hình → bật chủ động với reserve/budget preview.
- **Data source:** ToolCatalog, ownership, compatible entity IDs.
- **Command:** BuyEquipment, SetAutomation; purchase không tự bật auto-buy.
- **States / recovery:** Chưa có target chỉ xem; thiếu tiền/gate disabled; save failure không hiện owned; empty hướng dẫn nguồn.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Một tool mua có tác dụng thật; sprite tractor không được coi là automation verified.


## UI-V3-09 · Building Placement

- **Layout:** `Inspector`. Ghost footprint, door, aisle/queue/collision markers, price and confirm.
- **Interaction flow:** Chọn type/entity → destination → geometry validation → confirm → committed placement.
- **Data source:** PlacementQuote, map kind, owned plots/service bays, reachability.
- **Command:** PlaceBuilding, MoveBuilding, PackBuilding, PlaceStoredBuilding.
- **States / recovery:** Không slot dẫn buy land; invalid highlight lý do; active cycle không pack thường; stale rebuild preview.
- **Responsive / accessibility:** `Inspector` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Không đè entity hoặc chặn route; expansion migration không bắt PackBuilding trước.


## UI-V3-10 · Store Management

- **Layout:** `Manager`. Tier/throughput/revenue header; tabs floor/shelves/employees/automation/analysis.
- **Interaction flow:** Chọn bottleneck → preview upgrade/layout → confirm → compare actual result.
- **Data source:** StoreStats, ShelfLedger, checkout/restock/demand capacities.
- **Command:** UpgradeBuilding, ApplyStoreLayout, SetStorePolicy.
- **States / recovery:** Chưa mở market vẫn quản sạp; kệ rỗng dẫn kho; insufficient fee/gate; loading giữ tier cũ.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** T4..T9 floor khác thật; nâng production không hứa revenue tăng nếu checkout nghẽn.


## UI-V3-11 · Employee Management

- **Layout:** `Manager`. Role cards, current assignment, capacity/work credits and training.
- **Interaction flow:** Chọn role → hire/assign/train → workload before/after.
- **Data source:** EmployeeRoster, role capacity, workload and budget DTO.
- **Command:** HireEmployee, AssignEmployee, UpgradeEmployee.
- **States / recovery:** Không nhân viên giải thích thuê; slot full/locked disabled; người idle nêu thiếu work; lỗi không tạo employee.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Cashier/restocker capacity thật; inactive market vẫn có kết quả; animation không là nguồn work.


## UI-V3-12 · Shelf Management

- **Layout:** `Inspector`. SKU assignment, category, free/held stock, fill%, capacity, priority.
- **Interaction flow:** Chọn sản phẩm → preview lượng → StockShelf; thiết lập auto-restock nếu mở.
- **Data source:** ShelfById, eligible freeInventory, reservation policy.
- **Command:** StockShelf, SetShelfProduct, SetRestockPolicy.
- **States / recovery:** Trống/không hàng/đang reserved phân biệt; category mismatch nêu; full chỉ up_to rõ; pending khóa nút.
- **Responsive / accessibility:** `Inspector` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Trừ kho cộng kệ cùng receipt, protected không bị rút, đổi assignment giữ/chuyển hàng an toàn.


## UI-V3-13 · Cashier Management

- **Layout:** `Inspector`. Lane state, workers, queue/demand/checkout rates và bottleneck.
- **Interaction flow:** Chọn lane → assign cashier/upgrade → capacity preview.
- **Data source:** CheckoutLaneDTO, QueueSummary, EmployeeRoster.
- **Command:** AssignEmployee, UpgradeCheckoutLane.
- **States / recovery:** Chưa mở lane ghi tier; thiếu worker hướng hire; queue empty không bịa sales; failure giữ assignment.
- **Responsive / accessibility:** `Inspector` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Thêm lane có giới hạn tier, không dùng NPC count làm doanh thu; queues hợp geometry.


## UI-V3-14 · Processing

- **Layout:** `Inspector`. Current batch và next recipe tách; input consumed/reserved, progress/output pending.
- **Interaction flow:** Chọn next recipe → reserve/start → inspect running → receive pending khi chỗ đủ.
- **Data source:** MachineDTO, RecipeCatalog, available ingredients, pending location.
- **Command:** SetMachineRecipe, StartMachineBatch, SetAutomation, ReceivePending.
- **States / recovery:** No recipe/input/blocked phân biệt; thiếu materials không claim; output full có link warehouse; loading/pending chung.
- **Responsive / accessibility:** `Inspector` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Đổi recipe không hủy batch cũ; map switch/reload không trừ input hai lần.


## UI-V3-15 · Animal/Pen Management

- **Layout:** `Inspector`. Species, feed mode/quality, welfare/habitat, productivity, cycle and collection.
- **Interaction flow:** Chọn feed/habitat → xem cost-benefit → apply cho next cycle hoặc upgrade đúng luật.
- **Data source:** PenDTO, FeedPolicy, HabitatEffects, output history.
- **Command:** FeedAnimal, SetPenFeedPolicy, BuyHabitatUpgrade, SetAutomation, ReceivePending.
- **States / recovery:** Hết feed chỉ dừng, không death; full output giữ pending; locked habitat nêu gate; error không mất feed.
- **Responsive / accessibility:** `Inspector` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Loại feed/habitat tạo lựa chọn thật; preview phân biệt cycle snapshot và thay đổi tương lai.


## UI-V3-16 · Automation

- **Layout:** `Manager`. Sources grouped theo map, ownership, on/off, reserve, budget và blocked reason.
- **Interaction flow:** Chọn source hoặc nhóm tương thích → preview thay đổi → confirm.
- **Data source:** AutomationPolicies, tool ownership, resource budget.
- **Command:** SetAutomation, SetReservePolicy, SetAutoBuyBudget.
- **States / recovery:** No tool dẫn equipment; nguồn không tương thích disabled; thiếu tiền nguyên liệu là trạng thái, không tự chi.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Remote automation không yêu cầu xem map, không lấy item locked; off giữ batch đã chạy.


## UI-V3-17 · Export

- **Layout:** `Manager`. Offers/active/routes/auto-dispatch tabs, per-SKU quota and vehicle.
- **Interaction flow:** Preview → accept → allocation 0/25/50/75/100 → ready → dispatch → report.
- **Data source:** ContractSnapshots, reservations, route milestones, transport availability.
- **Command:** AcceptOrder, SetExportAllocation, DepositOrder, CancelOrder, DispatchOrder.
- **States / recovery:** No source ETA blocked; offer expired refresh; vehicle busy giữ Ready; cancel full trả pending; empty offers có explanation.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Quota không tăng sau accept; receipt trước xe; auto-dispatch không nhận lại cùng reward.


## UI-V3-18 · Research

- **Layout:** `Manager`. Ba nhánh trên wide, tab compact; level/current→next effect, RP, prerequisites.
- **Interaction flow:** Chọn node → compare → BuyResearch → unlock result.
- **Data source:** ResearchCatalog, current levels, RP, unmet dependencies.
- **Command:** BuyResearch.
- **States / recovery:** No RP dẫn export; capped node không thu RP; missing gate cụ thể; stale quote refresh.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Production effect không viết sai là thu nhập; layout không tràn số lớn.


## UI-V3-19 · Collection

- **Layout:** `Manager`. Crop/size/mutation/record/showcase tabs, virtual cards, protected filters.
- **Interaction flow:** Inspect sample → lock/unlock/showcase/sell với exact preview.
- **Data source:** CollectionIndex, exact representatives, protected stacks, historical records.
- **Command:** SetItemLock, SetShowcaseItem, SellSample sau confirmation.
- **States / recovery:** Unseen silhouette; no filtered items Clear; locked sale disabled; không slot/cap giữ nguồn; pending theo common contract.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Bán mẫu không xóa historical record; không reroll weight khi mở stack; trophy không giả còn sở hữu.


## UI-V3-20 · Upgrade

- **Layout:** `Manager`. Field/animal/factory/store levels, 1/10/100/Max, cost and throughput effects.
- **Interaction flow:** Chọn target → quantity → quote → confirm → exact levels.
- **Data source:** UpgradeQuote, exact balance, diminishing/throughput terms.
- **Command:** UpgradeBuilding hoặc chuyên biệt theo target, cùng quote validation.
- **States / recovery:** No affordable levels disabled exact thiếu; target removed mở depot; stale quote không tự mua.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Max dùng tổng giá thật, không Number overflow; không cap tiền hoặc level tùy ý.


## UI-V3-21 · Expansion Preview

- **Layout:** `Confirm`. Requirements progress, fee/breakdown, before/after maps, entity move table, benefits.
- **Interaction flow:** Open PreviewExpansion → inspect plots/assets → explicit ExpandBusiness → durable report.
- **Data source:** ExpansionPreviewDTO with quote/layoutRevision, gates, placements, capacity.
- **Command:** Query PreviewExpansion; command ExpandBusiness.
- **States / recovery:** Missing gate/cost/capacity cụ thể; load error Retry; in progress hiện transaction state; stale quote yêu cầu confirm mới.
- **Responsive / accessibility:** `Confirm` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Không yêu cầu harvest/sell animals; cả 36 pen có preview đúng; full inventory không mất pending.


## UI-V3-22 · Expansion Celebration

- **Layout:** `Report`. Grand Opening hoặc Animal Ranch reveal, Skip, result summary and next objective.
- **Interaction flow:** Committed receipt → optional camera/vehicles/confetti → report; Skip đến cùng report.
- **Data source:** BusinessExpanded receipt, migration report, granted Rush state.
- **Command:** View acknowledgement only; không grant/reward hoặc stage mutation.
- **States / recovery:** Absent receipt không chạy; reload lấy report bền; reduced motion thẻ tĩnh; failed transaction không celebrate.
- **Responsive / accessibility:** `Report` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Skip/reload/double click không nhân Rush/vốn/animal, camera ở map hợp lệ.


## UI-V3-23 · Achievement

- **Layout:** `Manager`. Categories, current/target, reward, claimed state and personal records.
- **Interaction flow:** Xem tiến độ → claim earned grant → receipt.
- **Data source:** AchievementCounters, grant ledger, historical records.
- **Command:** ClaimGrant.
- **States / recovery:** No earned có mục tiêu kế; claimed disabled; save error giữ pending/error; không có leaderboard giả.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Grant một lần, map change không claim lại, text phân biệt earned/claimed.


## UI-V3-24 · Daily and Weekly Quest

- **Layout:** `Manager`. Daily/weekly tabs, deadline hiển thị theo múi giờ, progress/reward, period status.
- **Interaction flow:** Chọn quest → source deeplink → claim khi đạt.
- **Data source:** QuestPeriodIDs, eligible catalog, counters, grant receipts.
- **Command:** ClaimGrant; contribution quest dùng explicit contribution command.
- **States / recovery:** Không task khả thi không sinh; expired hiện tổng kết/quyền claim cũ theo luật; load/error/disabled theo common contract.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Timezone đổi không reset period; event visual không là bằng chứng quest.


## UI-V3-25 · Offline Report

- **Layout:** `Report`. Absence interval, progress while catch-up; net/gross/cost/RP/output/blocked time sau commit.
- **Interaction flow:** Resume checkpoints → finish → read report → sửa bottleneck/continue.
- **Data source:** CatchupProgress, committed OfflineSummary, source blocked diagnostics.
- **Command:** Pause/resume catchup tại checkpoint; close report chỉ view.
- **States / recovery:** No production giải thích automation/input; storage failure recovery; gameplay actions disabled trong catch-up.
- **Responsive / accessibility:** `Report` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Không cap ngày, không claim lại khi mở report, gross không nhầm với net.


## UI-V3-26 · Settings

- **Layout:** `Manager`. Graphics/audio/accessibility/input/numbers tabs. English is fixed across browser locales. Preview changes safely.
- **Interaction flow:** Change preference → apply view transaction → retain previous if failure.
- **Data source:** DeviceSettings, capabilities, current backend/preset.
- **Command:** Preference update; không economic command.
- **States / recovery:** Unsupported preset có reason; failed shader giữ preset cũ; reset settings confirmation; loading theo common contract.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Low/Ultra/reduced motion/mute không đổi economy, chữ tiếng Anh không lỗi.


## UI-V3-27 · Save Management

- **Layout:** `Manager`. Save status, backup/import/export, read-only ownership and last successful write.
- **Interaction flow:** Export; import preview → validate → explicit confirm → atomic replacement/backup.
- **Data source:** SaveMetadata, validation result, recovery snapshots, writer ownership.
- **Command:** ImportSave/RestoreBackup/ResetGame theo save protocol; export read-only.
- **States / recovery:** No valid save có newgame/recover; parse/quota/write error giữ bản cũ; read-only disable mutations.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Không merge hai ví; export không upload; reset không ẩn trong nút đơn.


## UI-V3-28 · Mega Crop

- **Layout:** `Inspector`. Weight/record/threshold, nutrition cost, Harvest or Continue, pending decision.
- **Interaction flow:** Feed/water → HarvestMega → skip animation nếu muốn → ResolveMega sell/showcase.
- **Data source:** MegaCycleDTO, exact weight, historical record, locked output snapshot.
- **Command:** FeedMega, WaterMega, HarvestMega, ResolveMega.
- **States / recovery:** Empty needs seed; không đủ dinh dưỡng thì chỉ cho chọn lượng đang có; pending resolution ghim sau reload; archive full nếu có giới hạn liên quan.
- **Responsive / accessibility:** `Inspector` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** Không plant cây hai khi pending; weight tăng vượt visual cap, không đổi giá theo frame cuối.


## UI-V3-29 · Calendar and Events

- **Layout:** `Manager`. Now/next disclosed schedule, Rush/Mystery/VIP/Festival separate cards.
- **Interaction flow:** Inspect conditions → prepare → explicit call/accept/contribute.
- **Data source:** EventSchedulerDTO, offers, tickets, market demand.
- **Command:** CallRush, BuyTruckOffer, ChooseVIPOffer, ContributeEvent theo loại.
- **States / recovery:** Unavailable gates rõ; không lộ kết quả RNG tương lai; expired refresh; race-savefail không tiêu vé/stock hai lần.
- **Responsive / accessibility:** `Manager` theo breakpoint; nút chính 44 px, chuột, focus bàn phím và nhãn tiếng Anh thay màu/âm. Virtualize list dài, giữ CTA và lỗi khi resize.
- **Acceptance:** VIP kho hoặc một kệ đủ 2 cùng SKU; bỏ VIP không block export; Rush 30 s/60 s giữ đúng thời gian thực.


## Ma trận trạng thái cụ thể theo màn

Ma trận này bổ sung các bullet trên và common contract; không được bỏ loading/empty/error/disabled chỉ vì một màn thường có dữ liệu. Pending khóa hành động trùng nhưng giữ lựa chọn; ReadOnly giữ các chức năng xem/xuất dữ liệu và giải thích vì sao không ghi được. Không dùng số 0 giả trong lúc tải.

| Màn | Loading | Empty | Disabled | Error / recovery |
|---|---|---|---|---|
| HUD | Skeleton đúng chiều rộng; save status riêng. | Objective đầu chỉ cách gieo. | Action chưa mở có lý do, không giăng nút trống. | Save error ghim và có recovery link. |
| Map Switcher | Giữ view cũ và progress/cancel. | Stage 1 chỉ hiện Family hợp lệ. | Map chưa mở dẫn tới requirements. | Retry hoặc Return, không mount view lỗi. |
| Business Overview | Giữ summary cuối với stale label. | Hướng dẫn tạo nguồn sản xuất. | Policy cần tool/unlock có lý do. | Refresh summary, không thay số bằng 0. |
| Warehouse | Skeleton capacity và nhóm hàng. | Hướng thu hoạch/lấy output. | Reserved/locked không bán hoặc tiêu. | Nêu thiếu chỗ, giữ hàng tại nguồn. |
| Inventory | Giữ tab/filter/scroll. | Clear filter hoặc hướng tới nguồn hàng. | Action không hợp item/location có lý do. | Giữ selection, hiển thị exact shortfall. |
| Seed Chests | Lock pending order | Explain missing pool | Show exact shortfall | Recover committed rows before another order |
| Animal Shop | Tải catalogue/slot trước preview. | Chỉ cách mở pen hoặc mua đất. | Species/golden variant thiếu gate hiện điều kiện. | Revalidate slot/feed và giữ species đã chọn. |
| Equipment Shop | Catalogue skeleton, không giả owned. | Chỉ tool đầu phù hợp nguồn hiện có. | Gate/giá hoặc target thiếu được giải thích. | Purchase lỗi giữ wallet/ownership theo receipt. |
| Building Placement | Ghost chưa hợp lệ cho tới geometry quote. | Chỉ cách tạo slot hoặc dùng depot. | Collision/route/map kind sai không Confirm. | Quote cũ dựng lại preview, không đặt lệch ô. |
| Store Management | Giữ tier thật và tab đã chọn. | Kệ trống dẫn tới Warehouse/StockShelf. | Nâng tier/layout thiếu gate/đường đi có lý do. | Giữ floor cũ và chỉ fixture gây lỗi. |
| Employee Management | Giữ roster cuối ở trạng thái stale. | Giải thích vai trò và cách thuê đầu tiên. | Role slot hoặc training gate chưa đạt. | Không tạo employee sau failed receipt; retry rõ. |
| Shelf Management | Chờ SKU/location query trước chọn lượng. | Kệ rỗng khác kho không có hàng phù hợp. | Hàng protected/reserved/category mismatch. | Lượng chuyển bị giới hạn phải hiện exact result. |
| Cashier Management | Chờ lane/workforce projections. | Không khách là trạng thái hợp lệ. | Lane chưa mở hoặc worker đã được gán. | Giữ assignment cũ, query lại capacity. |
| Processing | Tải batch snapshot và recipe catalog. | No recipe khác thiếu input. | Batch active không thay input đã commit. | Output full giữ pending và link kho. |
| Animal/Pen Management | Tải pen/cycle/feed projections. | Pen trống hướng tới Animal Shop. | Không feed/khóa habitat nêu điều kiện. | Không mất feed khi command bị từ chối. |
| Automation | Tải policy, tool và ngân sách chung. | Không tool dẫn tới Equipment. | Nguồn không tương thích không được bulk apply. | Chỉ policy thất bại, giữ batch đã chạy. |
| Export | Tải offer/contract/vehicle riêng. | No offers nêu nguyên nhân; thiếu nguồn nêu ETA blocked. | Vehicle busy hoặc thiếu quota chặn Dispatch. | Cancel kho đầy trả đúng pending location. |
| Research | Tải level/RP/prerequisites. | No RP dẫn tới nguồn kiếm RP. | Thiếu điều kiện/giá hoặc node đã đạt giới hạn quy định. | Quote cũ refresh, không trừ RP rồi thất bại. |
| Collection | Giữ filters và selected sample. | Unseen silhouette; filter rỗng có Clear. | Locked sample không Sell. | Showcase không đủ chỗ giữ mẫu tại nguồn. |
| Upgrade | Quote có pending indicator, balance vẫn thật. | Chưa có target dẫn tới mua/đặt building. | Không đủ một level hiện exact missing cost. | Target di chuyển mở location mới; quote cũ không tự mua. |
| Expansion Preview | Progress cho tính placement/requirements. | Chưa có expansion tiếp theo hiển thị stage hoàn tất. | Thiếu gate/fee/capacity hoặc placement xung đột. | Rebuild preview và yêu cầu Confirm lại khi revision đổi. |
| Expansion Celebration | Chờ committed report, không giữ animation làm khóa. | Không receipt thì trở lại view. | Skip luôn dùng được khi có animation. | Failed transaction không phát celebration. |
| Achievement | Tải persisted counters/grants. | Mục tiêu đầu khả thi được giải thích. | Chưa earned hoặc đã claimed không Claim. | Claim lỗi giữ quyền claim, không cấp lại khi retry. |
| Daily/Weekly Quest | Tải period và persisted offers. | Không nhiệm vụ khả thi phải giải thích. | Chưa đạt/đã claim/hết hạn theo quy định. | Refresh period không reset tiến độ cũ. |
| Offline Report | Progress và checkpoint của catch-up. | Không output nêu lý do nguồn bị nghẽn. | Economic actions khóa trong catch-up chưa commit. | Recovery checkpoint; không tính lại cùng thời gian hai lần. |
| Settings | Capability probe có trạng thái rõ. | Không device preference dùng defaults đã công bố. | Preset/backend không hỗ trợ có lý do. | Apply shader lỗi phục hồi preset trước. |
| Save Management | Tải metadata, không phá bản save hiện tại. | New Game/Recover khi chưa có save hợp lệ. | ReadOnly không Import/Reset. | Parse/quota/write lỗi giữ backup và bản gốc. |
| Mega Crop | Tải cycle/weight/pending outcome. | Hướng Plant khi không có cycle hoặc pending choice. | Thiếu dinh dưỡng/gate; đang pending không trồng vụ khác. | Reload vẫn cùng outcome/choice; không reroll. |
| Calendar/Events | Tải scheduled/visible offers. | Không event hiện lịch đã được phép công bố. | Gate/ticket/offer expiry có lý do. | Revalidate offer trước command; không tiêu ticket hai lần. |
