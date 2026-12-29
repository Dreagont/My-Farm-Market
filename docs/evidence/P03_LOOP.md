# P03 · First retail loop

One-writer self-review. WEB_BALANCE_V3 3.1.1 orchard-1, schema 1, Family layout v2. Baseline 0d8c2ab, P02 tag peeled to dea3218. No root cutover.

## P03.01 · Starter contract

Build 0.1.0-5bfd00745693, npm test 74 passed, production build including prebuild content validation passed. The strict catalog uses starting.starterChest and starting.storeTier. CF-P03.01 identified carrot/cycleSeconds at zero, a raw name for wood_crate and nonzero sowing cost. The crop and book both resolve to Carrot. CHEST-01 foundation tests replayed seed [1,2,3,4], retained zero coins across replant and kept the old paid cycle at 150000000 work quanta.

## P03.02–05 · Field and save invariants

The F00_NEW seed [1,2,3,4] starts at UTC 0. Tests in tests/sim/loop.test.ts passed alongside the foundation, import and ownership regressions (78 tests). Confirmation targets a live cycle. Cancelling at 5500 ms leaves the stream, book, inventory, XP and money alone. A stale confirmation cannot remove the next planting. Test duplicate increments simulate future unlock inputs only. A level 2 cycle keeps 14.4 s through reload, then level 6 uses 12 s. Mastery changes only on Harvest. The previous book shape infers the current level on read, previous paid cycles infer level 1.

The unmodified clock produced one ripe boundary at 15000 ms at all three frame partitions. A full 400-unit warehouse fixture refused collection until ten slots were freed by stocking. Retrying the harvest with a second command ID against that cycle did not advance the stream or XP. Pending output survived reload and repeated collection preserved conservation. This tests the shared command boundary. The actual Harvester remains due at P07.
