# World Progression V3.0

**Authority:** product specification, 2026-12-29. Parameters are design defaults; times are targets, not playtest results. Read [Business Expansion](BUSINESS_EXPANSION.md), [balance](../economy/WEB_BALANCE_V3.md), [layout](../design/WORLD_DESIGN.md), and [migration](../architecture/MAP_MIGRATION.md).

## The business grows into its world

Start with one vegetable stand and one productive plot. Keep the original farm recognizable as retail moves into a commercial district, then animals move into a dedicated ranch. The map count is a consequence of a completed business purchase. A timer never creates a map or a building.

| Business stage | Active map choices | Production land | Store range | Main decision |
|---|---|---|---|---|
| `family` / Family Farm | `farm_home`, kind `family` | 12 eligible shared crop/animal plots; 1 owned at start | Tier 1–3 | Reinvest in land, variety, a first machine, or basic automation |
| `growing` / Growing Business | `farm_home`, kind `mixed`; `market` | 36 eligible shared crop/animal plots; purchased ownership carries forward | Tier 4–6 | Divide mixed land between crop inputs and animal products; service a separate supermarket |
| `empire` / Agricultural Empire | `farm_home`, kind `crop`; `market`; `ranch` | 36 crop plots + 36 animal plots = 72 eligible production plots | Tier 7–9, with Tier 6 retained until independently upgraded | Specialize two farms, balance retail/processing/export, and grow vertical levels indefinitely |

Eligible capacity is not free ownership. Expansion 1 raises the home eligibility limit from 12 to 36 without buying the remaining plots. Expansion 2 preserves all purchased home plots and grants enough ranch plots to relocate every deployed pen, with a six-plot minimum. Further ranch plots use their own purchase counter. No purchased home land or production levels are reset.

## Spatial units and service areas

Terrain tiles are 16×16 native pixels. A production plot occupies 6×6 tiles inside an 8×8 pitch, leaving two-tile public lanes. Each full farm has a 6×6 grid, top-left anchors `(8 + 8c, 16 + 8r)`. Stage 1 permits `r=0..2,c=0..3`; plot `(0,0)` is the initial owned plot. Stable plot IDs include the map ID; entity IDs do not encode their location.

| Location | Tile dimensions | Native world pixels | Persistent geography and role |
|---|---:|---:|---|
| Family Farm | 64×56 | 1,024×896 | First 12 land locations, starter stand, river/bridge, service pads, Mega landmark |
| Mixed Farm / Crop Farm | 96×80 | 1,536×1,280 | Same home origin, river, bridge and existing plots; world expands east/south |
| Supermarket | 128×112 | 2,048×1,792 | Separate growing retail building, warehouse, processing wing, parking and export center |
| Animal Farm | 96×80 | 1,536×1,280 | Six-by-six pen grid, barns, pastures, ponds, feeding and collection landmarks |

Only crop fields and animal pens consume production plots. The store, processing machines, warehouse support, shops, Mega bed, roads and decorative setbacks have explicit service footprints outside those plots. Family Farm has 12 processor service bays; the supermarket has 36. These are finite placement limits, independent of unlimited vertical production levels. Auxiliary warehouse service capacity is specified in the world layout, not taken from crop land.

At the first expansion, relocate the existing store, processor entities and warehouse service entities to prevalidated commercial bays without recreating them. The former retail site becomes an editable homestead/garden service area; it does not add hidden production plots. At the second expansion, relocate deployed pens to the ranch and free their original home plots. Previously packed pens stay packed.

## Unlock rules and pacing

| Expansion | All required predicates | Price | Direct result | Target window |
|---|---|---:|---|---|
| `grand_opening` | Stage family; store tier 3; ≥10 owned home plots; ≥250 paid retail units lifetime; ≥3 distinct retail SKU IDs; ≥40,000 recognized lifetime sales revenue | 20,000 | Stage growing, market unlocked, store becomes tier 4, home becomes mixed | 45–90 minutes novice target; optimized legal play may be earlier |
| `great_ranch` | Stage growing; store tier 6; ≥30 owned home plots; ≥6 distinct retail SKU IDs; export route 3 unlocked; ≥5,000,000 recognized lifetime sales revenue | 2,000,000 | Stage empire, ranch unlocked; home becomes crop; tier 6 remains | 8–16 hours of mixed active/automated play |

All counts are persistent achievements, not current stock or current layout. Retail units include paid normal/Rush/VIP sales; internal moves, exports, grants and refunds do not count as retail units. Recognized revenue follows the existing sales ledger and includes actual retail/VIP/Mega/export sales, excluding grants/refunds. A SKU is a product ID, not a mutation/size variant. Requirements do not require occupied plots, a particular crop, a pen, a paid employee, or an empty warehouse. Historical diversity remains valid if a player later specializes completely.

The Stage 2 gate does not require export, which unlocks there. The Stage 3 gate does not require Tier 7, route 4 or a ranch-only species. These ordering rules prevent circular progression. Unlocks remain permanent through research respec and map switching. A player may continue playing the previous stage indefinitely.

## Content and development stages are different

`introducedPhase` decides whether a feature exists in a development build; `unlockRule` decides whether a player may use it. Shipping 1.0 includes all three business stages. Family Farm never receives disabled endgame buttons merely because an agent has not implemented the next phase.

Retain 17 crops, six sizes, nine mutations, all six processors, seven automation tools plus Tractor, ten export routes and repeatable Galaxy ranks. Keep chicken, cow, bee, sheep, duck, goat and Golden Hen from the old web specification. Add pig producing truffle because the V3 request explicitly includes pigs; this makes seven species plus one chicken variant. Breeding and procedural trait genetics are deferred, with no inert UI pretending they exist.

## Navigation and remote control

Stage 1 uses a single Family Farm badge; locked maps appear only inside the expansion preview. Stage 2 tabs are Supermarket / Mixed Farm. Stage 3 tabs are Supermarket / Crop Farm / Animal Farm. Number keys 1–3 select visible tabs when no text input/dialog captures them. Desktop tabs support mouse clicks, ≥44 CSS-pixel hit targets and visible keyboard focus after resize.

`SwitchMap` is presentation state: preserve camera, discrete zoom, selected entity and panel context per map. Focus a cross-map notification by stable entity ID, then resolve its current map; migration must not leave stale coordinates. If the entity has been packed, open its depot entry instead. Changing map never changes the simulation clock, crop activity, retail, export or automation policy.

Warm transitions target 200–400 ms. Cold loading has an honest progress/retry state while the single simulation continues. Global warehouse, store policy, feed policy, production overview, research and export management are available remotely after their own unlocks. Clicking a notification to see a rare crop is optional; it must not be required to keep all routine production working.

Notifications show actionable conditions: shelf shortage, rare mutation, missing feed, ready contract, blocked machine, liftable Mega. Deduplicate by condition/entity; resolve when the underlying condition clears. Informational visual events do not generate a command automatically.

## Required acceptance

1. Fresh save exposes one owned plot, one stand, no hired staff and no advanced automation. Buying a plot does not automatically populate it.
2. Preview both expansions from eligible and ineligible states, including a farm with no currently deployed pens or no currently deployed crops.
3. Stage 3 never counts a processor, supermarket tile or decorative pasture as a production plot. Validate 36+36 numerically and geometrically.
4. Keep the same economic replay while watching each available map, no map, and each graphics preset; only presentation state may differ.
5. Preserve the original farm ID and every still-existing plot/entity through both expansions. Test a fully animal-occupied home grid without selling or harvesting first.
6. Verify the first 30-minute goals and both expansion targets through the declared balance model first, then real gameplay sessions. Neither document completion nor arithmetic proves retention or fun.
