# Business Expansion V3.0

An expansion is a paid, atomic change of business topology. Its celebration illustrates an already committed result. [World Progression](WORLD_PROGRESSION.md) defines gates; [Map Migration](../architecture/MAP_MIGRATION.md) defines the persistence contract; [WEB_BALANCE_V3](../economy/WEB_BALANCE_V3.md) defines prices.

## Commands and preview

`PreviewExpansion(expansionId)` is a pure query. It returns stage, current/unlocked map IDs, each requirement's current/target/pass values, cost breakdown, projected wallet, purchased land before/after, newly eligible land, all entity placements, destination capacity, preserved assets, affected policies, and blocking reasons. It includes `quoteId`, `layoutRevision`, `balanceVersion` and a deterministic placement-plan token. It never reserves money or moves an entity.

`ExpandBusiness { commandId, expansionId, quoteId, expectedRevision, expectedLayoutRevision, expectedBalanceVersion }` runs after the authoritative simulation has advanced to the confirmation time. Validate economic requirements again against current state, compute the same deterministic placement rules, and commit once. Read the latest overall revision at confirmation for expectedRevision. A race at commit retries against the latest snapshot without consuming the command twice. A changed normal sale revision does not invalidate a still-valid layout preview; a changed footprint/layout or price does. The command cannot take prices, grants, output quantities or map capacity from the UI.

| UI state | Contents | Allowed actions |
|---|---|---|
| Locked | Long-term benefit, unmet objective, next useful action | Pin objective; close |
| Preview | Before/after maps, requirement progress, cost breakdown, preserved assets, relocation diagram | Inspect each moved entity; confirm if valid; cancel |
| Revalidating | Current-state check and save indicator | No duplicate confirm; no economic input against uncommitted state |
| Saving | Transaction pending | Keep page responsive; do not play success animation |
| Failed | Specific money/gate/capacity/lease/storage error and unchanged committed stage | Retry with refreshed preview; export save if storage blocked |
| Committed | Receipt, exact counts/money delta and resulting stage | Celebrate or skip; inspect migration report |
| Celebration complete | New map navigation and next meaningful goal | Continue; reopen report from business history |

Confirmation explicitly states the single cost and the ownership grant. No second payment is collected by a cinematic, loading screen or new-map entrance. Canceling the preview does nothing. Reloading after commit reconstructs the new topology and offers a short optional recap, without repurchasing anything.

## Grand Opening: family → growing

| Component | Included amount | Meaning |
|---|---:|---|
| Commercial land and service connection | 9,000 | Unlock `market` with retail, warehouse, processing and loading areas |
| Tier 4 store construction and operating fixtures | 8,000 | Upgrade the same store entity, preserve shelves/items/levels/policies, install the Tier 4 default layout and baseline crew |
| Relocation and commissioning | 3,000 | Move all deployed processors/support safely and activate navigation; no separate per-entity charge |
| **One total debit** | **20,000** | No additional 8,000 tier purchase |

The preview shows 10–12 already owned home plots staying owned, up to 36 becoming eligible, and the exact relocated store/processors/support. The former store lot becomes a homestead plaza/service area. Existing crops and pens remain at their home coordinates. All global stock and active production keep their IDs.

After commit: 0–0.6 s fade/pan; 0.6–1.6 s packing/truck montage; 1.6–2.8 s market reveal; 2.8–3.8 s ribbon/confetti and first real customer wave. The player can skip at every step. Reduced motion uses a static before/after card. Sound/particles do not acknowledge the purchase.

Grant one durable `grant.grand_opening_rush` entitlement. If no Rush is already announced/running and saleable stock exists, offer a one-click opening Rush using the normal 30 s warning/60 s Running rules. Otherwise keep the entitlement until the player chooses to use it. Do not stack ×10 again, start a stockless income event, extend an old Rush, or overwrite the original tutorial Rush entitlement. Opening sales consume actual shelf stock and use ordinary receipts.

## The Great Ranch: growing → empire

| Component | Included amount | Meaning |
|---|---:|---|
| Ranch land and guaranteed relocation capacity | 1,400,000 | Six owned ranch plots minimum, or all plots required by deployed pens if larger, maximum 36 |
| Barns, lanes, water and service infrastructure | 400,000 | Ranch foundations and basic access; no new animal entities are gifted |
| Animal transfer and commissioning | 200,000 | Safe transfer of existing pens, animals, feed policy, batches and pending products |
| **One total debit** | **2,000,000** | Store remains Tier 6; Tier 7 is a separate upgrade |

Sort deployed pens by stable entity ID, assign available ranch plots in row-major order, and record every source/destination. Each V3 pen has one production-plot footprint. Keep saved footprint metadata for future version migration and reject a corrupt oversized layout before payment. Keep the entire home ownership set; vacated pen plots become empty owned crop plots. Crop plots already occupied by crops keep their levels/entities; vacant ground has no invented field level.

Examples: 0 deployed pens → 6 empty owned ranch plots, no animal creation. 9 pens → 9 owned ranch plots and those same nine pens. 36 pens → all 36 ranch plots owned; all 36 home plots remain owned and free. Packed pens stay in the depot and do not inflate the grant. A player's paid land is never swapped away in return for ranch land.

Celebrate with an animal transport montage, ranch reveal and an explicit “home plots freed” report. Skip/reload behavior is identical to the first expansion. Ranch-specific feed/habitat management and advanced automation become available according to their own gates; no output is created by animals walking off a truck.

## Failure and recovery experience

Money short: display the exact remaining amount, leave the wallet unchanged. Requirement short: show all blockers together, with links to useful actions. Stale layout: regenerate a preview, never silently accept a different placement. Quota or storage failure: retain the old committed state and backup; present retry/export options. Lost write lease: switch the tab to read-only and reload the latest committed state. Asset download failure after commit: keep the new stage saved and show the loading retry screen; do not undo the economic transaction or charge again.

The durable migration report contains expansion ID, before/after revisions/stages, paid amount, newly eligible versus newly owned plots, entities moved, locations freed, preserved active cycles/batches/contracts, and receipt ID. UI may summarize counts, but the detailed report is reopenable. Global inventory must reconcile by SKU/location, not merely total item count.

## Cases that must be proved

- Insufficient money/requirements; full ordinary inventory; protected/locked products; reserved material; active contracts; rare animals; pending output; running machines and crops.
- Two clicks, replay after the recent-receipt ring has rolled over, two tabs, save quota failure, reload/close before transaction completion and after completion before celebration.
- A 36-pen layout, zero-pen layout, and mixed layout with processors on all service bays. Failed capacity validation charges nothing.
- The original template task gates and all migration cases in [V3 test matrix](../testing/V3_TEST_MATRIX.md). Evidence includes pre/post save snapshots, exact ledger deltas, injected fault point, command outcome, reload outcome and viewed screenshots when visible.
