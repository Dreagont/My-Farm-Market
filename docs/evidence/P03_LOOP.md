# P03 · First retail loop

One-writer self-review. WEB_BALANCE_V3 3.1.1 orchard-1, schema 1, Family layout v2. Baseline 0d8c2ab, P02 tag peeled to dea3218. No root cutover.

## P03.01 · Starter contract

Build 0.1.0-5bfd00745693, npm test 74 passed, production build including prebuild content validation passed. The strict catalog uses starting.starterChest and starting.storeTier. CF-P03.01 identified carrot/cycleSeconds at zero, a raw name for wood_crate and nonzero sowing cost. The crop and book both resolve to Carrot. CHEST-01 foundation tests replayed seed [1,2,3,4], retained zero coins across replant and kept the old paid cycle at 150000000 work quanta.

## P03.02–05 · Field and save invariants

The F00_NEW seed [1,2,3,4] starts at UTC 0. Tests in tests/sim/loop.test.ts passed alongside the foundation, import and ownership regressions (78 tests). Confirmation targets a live cycle. Cancelling at 5500 ms leaves the stream, book, inventory, XP and money alone. A stale confirmation cannot remove the next planting. Test duplicate increments simulate future unlock inputs only. A level 2 cycle keeps 14.4 s through reload, then level 6 uses 12 s. Mastery changes only on Harvest. The previous book shape infers the current level on read, previous paid cycles infer level 1.

The unmodified clock produced one ripe boundary at 15000 ms at all three frame partitions. A full 400-unit warehouse fixture refused collection until ten slots were freed by stocking. Retrying the harvest with a second command ID against that cycle did not advance the stream or XP. Pending output survived reload and repeated collection preserved conservation. This tests the shared command boundary. The actual Harvester remains due at P07.

## P03.06 · Inventory

At build 0.1.0-57690a943f34 the production preview recorded an unmodified F00 run with seed [1290550231,3592377784,2465063653,814590350]. Mouse creation, Enter to plant, Escape to keep growing, mouse harvest and quantity 3 by keyboard. At 21.102 s (1366×768) and 21.872 s (1024×768), the Inventory panel showed 4/400, 12 mastery XP, level 1 and zero coins. Quantity 11 disabled transfer. Both captures inspected at DPR 1, Medium, orchard, vi-VN. The cyan focus border was entirely visible. Stock at 22.739 s left one available. A first payment appeared at 27.024 s. The starting camera clipped the stall roof, so the sale projection needs a dedicated way to watch the stall. Runtime suite 79 passed, including CF-P03.06 and conservation with reserved, locked and escrow stacks.

## P03.07 · Base service

0.1.0-3b341dd7f968. Production build and 81 runtime tests passed. The online fixture at UTC 0 had four free, zero on shelf and no production. At 300 s all four were still free. StockShelf moved four, remainder zero. At 304999 ms, 49990000 Q carried over a reload. The first 40 came at 305000 ms. The next three receipts paid at 310000, 315000 and 320000 ms even in one advance. All 160 reconciled. SHOP-02 repeated with three stocked, two remaining. F41 aborted a successful put before transaction completion, compared all current and backup records, then changed writer, committed once, refreshed and repeated the identical timestamp. No extra unit or coin.

The base catalog has a single owner-run service rate. Demand and checkout coincide. The scheduler integrates by lot and reconstructs only the last 16 paid unit receipts from exact crossing times. The starter has one sellable SKU, so the sold counter is also the lifetime Carrot count. Older profiles retain their totals without fabricating historical receipts. Later throughput, SKU rotation, demand periods and checkout upgrades belong to the corresponding content phases.
