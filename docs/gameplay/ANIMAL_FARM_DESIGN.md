# Animal Farm Design V3.0

Animal farming emphasizes recurring feed decisions, stable herds, habitat investment and product processing. It is not the crop loop with a different sprite: animals persist, consume feed for every productive batch, and never require resowing or die during absence. [Balance](../economy/WEB_BALANCE_V3.md) supplies exact numbers; [migration](../architecture/MAP_MIGRATION.md) preserves existing animals.

## 1. Species and map ownership

The ranch map is96×80 tiles. Its production grid matches the home6×6 layout:36 potential6×6 pen footprints, pitch8, origin(8,16). Barns, ponds, feeding landmarks, silo, windmill, Animal Shop and access lanes sit in service/decorative zones from [world geometry](../design/WORLD_DESIGN.md). Decor ponds are not extra productive plots.

| Species | Output | Gameplay identity | Habitat presentation |
|---|---|---|---|
| Chicken | egg | Frequent low-cost output; first feed lesson | Coop, nest, short fenced yard |
| Cow | milk | Milk supply supports cheese and ice cream; reserve competes with direct sale | Open pasture, shelter, trough |
| Bee | honey | Dedicated flower feed; no grass-feed substitution | Hives, flowering garden, bounded bee particles |
| Sheep | wool | Slower valuable batches, clear inventory/category difference | Grazing pen, fleece collection shelter |
| Duck | duck_egg | Faster animal product; separate SKU from egg | Pen with small embedded water motif; never requires building across public river |
| Goat | goat_milk | Retained V2 species; distinct milk SKU and retail/export niche | Rocky pasture and shelter |
| Pig | truffle | New V3 species, high value per checkout unit, optional premium-food/export specialization | Rooting pasture, shade and truffle basket |

Golden Hen is a chicken variant, not an eighth species or an extra egg SKU. There is no meat/slaughter system. Adding pig/truffle is the only species expansion required to preserve old content while satisfying the new request. Seven species plus this variant require corresponding catalog, reference, animation and test entries.

## 2. Pen state and material accounting

`Idle → Feeding/StartCycle → Producing → OutputPending → Idle`, with `WaitingFeed`, `Disabled` and `OutputBlocked` reasons. In one StartCycle command, choose the enabled policy, compute whole parallel batches, verify feed/seed-budget rules, consume the exact feed, and snapshot species/variant, feed quality, habitat/mastery/research modifiers, output and required work. Cycle completion creates one output lot through the shared router. Pending goods block the next cycle; a full warehouse never deletes the batch.

The standard species table specifies base yield, cycle, feed SKU/quantity and cost. Parallel batch count comes from Animal Level using the retained Factory formula; it is not the number of animal sprites. `allowPartialBatch=true` permits only the number of whole batches supported by all feed inputs. A stalled pen never borrows feed reserved by another owner or manufactures a negative inventory.

Auto Feeder manages new cycles and can optionally purchase real feed under a separate fixed-UTC-hour budget and minimum-wallet rule. Default auto-buy is off. Manual feeding is always available through the same command; a remote manager can feed without crossing maps. Food already consumed is not refunded by relocating or pausing. “Stop after this cycle” completes the current batch; canceling an in-progress cycle is explicit, warns about consumed feed, and creates no output.

## 3. Two feed policies with a real tradeoff

Standard feed is the default. Premium feed consumes2× listed feed and applies12500 bps yield before the single final floor. Both use the species's real feed SKU. A player chooses per pen or a previewed bulk selection; it applies only at the next cycle. This adds a resource decision without inventing a second feed economy or daily petting chores.

For chicken level1, standard uses1 feed costing5 for2 egg; premium uses2 feed costing10 forfloor(2×1.25)=2 egg, so the UI warns there is no whole-product gain. With six parallel batches, standard uses6 feed for12 egg; premium uses12 feed for15 egg, spending30 extra to create3 egg worth195 at base value. The preview must still account for shelf/export capacity and other bonuses. It must never show fractional eggs as attainable output.

Feed quality changes production quantity, not the item's SKU, mutation odds or price multiplier. Prepared food reservations may make the added milk more useful than direct-sale value. All such effects are visible in the next-batch projection; no secret “happiness multiplier” is added afterward.

## 4. Habitat, comfort and mastery selected for1.0

Each pen has Habitat Level0–3. From n to n+1, cost ceil(buildPrice×(n+1)^2/4). Each level contributes+500 bps yield; read the current variant's upgradePriceBasis so Golden Hen retains chicken pricing. Apply the bonus in the next cycle's snapshot, together with premium feed and mastery, then floor once.

Habitat is a lasting comfort investment: shade, dry resting area and feeding/water improvements. Comfort display is derived from Habitat Level and current feed availability. No random happiness decay while offline, no hidden death, no forced manual petting, and no yield penalty beyond a genuinely missing input. This keeps two meaningful decisions—feed spending versus infrastructure—without a maintenance tax on long absences.

Animal Mastery is global per species. Completion of a valid animal cycle grants10+min(100,floor(log2(1+outputQty))) XP once; split transfers and restocking do not award XP. Threshold50m(m+1) matches the established mastery curve. Milestones10:+5% species yield;25:+5% animal-product retail value;50:cosmetic habitat skin;100:+5% yield;250/500/1,000/2,500/5,000:distinct cosmetic/record badges. Every100 levels after5,000 adds one specialization choice:+1% yield or+0.5% retail value. No mastery reward changes already accepted export base-price snapshots.

Animal Level remains unbounded and increases parallel batches through F(L). Habitat/role caps do not cap progression. Breeding, random traits, genetics, pedigree trading and additional rare variants beyond Golden Hen are explicitly deferred after1.0. No nonfunctional breeding tab or fake “coming soon” button belongs in the shipping main flow.

## 5. Migration, variants and unusual layouts

Before Great Ranch, pens can occupy Family/Mixed production land within the relevant12/36 cap. At Great Ranch, deployed pen entities move to ranch row-major destinations sorted by entity ID. Their animals, variant, level, habitat, current cycle, feed already consumed, work remainder, next policy, pending output and local statistics survive. Preserve owner references in global reservations/collection/quests. Moving a pen never invokes the normal idle-only packing rule.

Ranch receives max(6,deployed pen footprints) owned plots. All purchased home plots stay owned; old pen locations become empty crop-eligible land. Zero pens means six empty ranch plots, with no invented chickens.36 pens means36 relocated pens,36 owned ranch plots and36 owned home plots free for crops. Packed pens remain depot objects and do not inflate the relocation grant. A mature Golden Hen remains the same variant and ID throughout.

Golden Hen conversion is a paid once-per-pen operation after its gate. If a cycle is active, record `nextVariant`; complete the old snapshot first and apply the new variant only when starting the next cycle. Repeated confirmation returns the prior result, not another debit. Keeping a pending output cannot cause repeated conversion rewards.

## 6. UI, animation and operations

Pen panel shows species/variant, Animal/Habitat/Mastery levels, feed policy, available versus reserved feed, next-batch exact input/output, current snapshotted batch, work ETA, pending quantity, allow-partial, auto-feed, budget and bottleneck. Empty, hungry, disabled, blocked, running and completed states each have text/icon support independent of color. Compact desktop windows keep feed and collect visible while advanced batch controls scroll inside the panel.

Global production overview can select pens by species/status and apply a previewed feed/policy change. Notifications deduplicate starvation/blockage by pen, link to the current map/entity, and resolve when fixed. An offline report sums actual output/feed spent and blocked duration. It does not credit theoretical maximum production.

Animal visuals roam only inside a cosmetic pen region; they do not run authoritative pathfinding to eat/produce. Show a small representative count by preset, with sleep/idle/eat/work/product/care animations reflecting real state. Feed sack and collection cart effects occur after actual consumption/transfer receipts. Their absence, frame rate or skipped animation cannot change production. Animal Shop/transport trucks have clear product and feed silhouettes distinct from crop/retail vehicles.

## 7. Required proofs

Test all seven species, feed SKUs, six-whole-batch premium example, small-batch floor warning, habitat purchase/replay, Golden Hen deferred conversion, blocked output, feed budget at UTC boundary, and exact replay while the ranch is unloaded. Test36 busy pens through the expansion with locked items/full inventory/active export and fault injection at every persistence boundary. Use the [V3 matrix](../testing/V3_TEST_MATRIX.md) and [detailed cases](../testing/V3_TEST_CASES.md).

Visual acceptance requires reviewed screenshots/short captures of feeding/collection, no-feed/blocked status, day/rain/night, maximum active ranch, zoomed-out species silhouettes and resized desktop panel readability. Performance acceptance identifies device/build/preset and shows stable memory through repeated map switching. Documentation alone verifies none of those runtime outcomes.
