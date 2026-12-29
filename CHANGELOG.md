# Changelog

## 3.1.1 · P03 · First retail loop · 2026-12-29

- Plant free carrots, watch them mature, confirm a discarded crop and collect pending output after freeing warehouse space.
- Stock a chosen quantity and watch a customer pay. Review the receipt and progress toward the second plot. Hide hints, reduce effects or hide shoppers without changing earnings.
- Preserve earlier paid cycles and the original demo. [Review and replay](docs/evidence/P03_LOOP.md) covers save recovery, elapsed service, visuals and the isolated promotion rehearsal.

## 3.1.1 · P02 · Family Farm · 2026-12-29

- Play the saved Family Farm in the desktop preview. Walk with WASD or click a destination. Select a garden or the stall and press E to walk there and interact.
- Use Fit Map, Detail, Follow, wheel zoom and middle drag. Inspect prices, access paths and locks in Build & land. Camera preferences stay on the device.
- Preserve existing profiles and growing crops when binding authored parcels. The 12 Family plots share the same IDs through future expansion. Only unlocked districts appear.
- [P02 evidence](docs/evidence/P02_WORLD.md) covers pathfinding, English menus, focus, save recovery and browser tests. Hardware performance and later district gameplay remain open.

## 3.1.1 · Before P02

[Owner amendment](docs/decisions.md#scope-311) introduces permanent crop rights, chest economy and authored districts. The preview now imports earlier saves and replants free. No new phase credit.

## V3.1.0 · 2026-12-29 · Plan only

[Post-P01 scope](docs/decisions.md#scope-310) sets English-only gameplay and desktop PC browsers with keyboard and mouse. Existing progress, runtime, balance, art and release pipeline are unchanged. P15 precedes P02.

## V3.0.0 — 2026-12-29

Design, architecture and autonomous workflow revision. Baseline: `e9fab5b`. No gameplay implementation or deployment in this revision.

- Replaced the lifetime single-farm topology with Family (12 shared plots) → Mixed (36 shared plots) + market → Crop (36 plots) + Animal (36 plots) + market. New games start with one production plot. Retail, processing and warehouse entities use service space.
- Added concrete map geometry, 9 retail tiers, staff/shelf/layout management, two expansion gates and fees, deterministic atomic migration, land ownership, a shared ledger and an active-map view lifecycle.
- Retained 17 crops, 6 recipes, all six prior animal species, Golden Hen and long-term systems. Added pig/truffle, feed choice, habitat and animal mastery.
- Introduced WEB_BALANCE_V3 JSON and generated tables, a six-scenario reference economy model, exact ledger checks, early Store Level sensitivity and adversarial catalog validation. Reported the 14:01 optimized path without manipulating prices to enforce a target.
- Stored the two real approved style PNGs and their provenance. Added pixel art, palette and camera guidance; rendering, light, shadow, water and post-processing contracts; four presets; UI; 19 feedback events; asset metadata; layouts; 20 concept prompts; and an early Visual Vertical Slice. The runtime manifest contains 248 planned assets and 0 approved assets; the asset validator has 35 test cases.
- Added 12 project skills, a 20-phase/268-task workflow, explicit V2 mapping, expanded tests/fixtures and a source-owned generator/evidence workflow. Retained all 208 old task IDs, 89 old test IDs and 29 old fixtures.
- Updated entry points, start/resume prompts, affected guides, trace/index/progress and negative validators. Gameplay status remains PLANNED; runtime, art and performance claims require future evidence.
- See the [revision report](docs/V3_REVISION_REPORT.md) and [decisions](docs/decisions.md) for audit corrections, executed validation and limitations.

## V2.0.1 — 2026-12-29

Preserved in Git history. SPEC-01 Legendary discount stock, SPEC-02 VIP tutorial eligibility and SPEC-03 active-minute/offline scheduling were clarified. The 15-phase/208-task playbook and its validator were the audited baseline for V3. Unrelated simulation, economy and save requirements remain mapped.
