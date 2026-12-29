# Crop Farm Design V3.0

The original home parcel becomes a specialized crop operation after Great Ranch. Its map ID stays `farm_home`; purchased plots, field entities, levels, planted crops, maturity profiles, RNG cursors and pending batches survive. [World progression](WORLD_PROGRESSION.md) owns stages and [world design](../design/WORLD_DESIGN.md) owns all tile coordinates/collision/layers.

## Land, access and visual identity

Family64×56 expands to Mixed/Crop96×80 tiles, at16 native pixels/tile. Full land uses6 rows×6 columns of6×6 production footprints on8-tile pitch, origin(8,16). Two-tile permanent lanes, river/bridge, home landmark and Mega bed remain recognizable. At Empire all36 eligible home plots accept crop fields/perennial orchards only. Existing owned pen plots become empty crop-eligible land; field level is created at1 only when a new field is actually placed, never copied from the relocated pen.

Processors moved into commercial service bays at Grand Opening. Warehouse access on the farm is a remote view of global stock. Decoration edges, irrigation channels, tractor lane and tree canopies do not take invisible crop capacity. Sprinklers/irrigation may overlap a field's art layer as upgrades, but collision and access use the declared logical geometry.

## Production loop and exact snapshots

`Empty → Growing → Ready → OutputBlocked → Empty` for single harvest; a perennial starts its next fruit cycle only when prior output has left the source. `WaitingSeed` explains why an enabled planter cannot restart. A seed is consumed at Plant; crop, level, yield modifiers and required work snapshot there. Upgrade changes the next cycle. Weather changes work rate only during its actual interval. At maturity, snapshot the weather profile used later by Lucky/mutation, so postponing harvest cannot reroll favorable weather.

One field grows one of the17 catalog crops. Their prices/yield/times remain [WEB_BALANCE_V3 §3](../economy/WEB_BALANCE_V3.md). Single-harvest crops consume one seed per cycle; perennials pay at planting and survive ordinary harvest. Replacing a growing/ready crop requires explicit cancellation, loses the original seed/plant investment and creates no output/XP. Moving the field preserves its crop/cycle rather than replanting.

Hand watering adds10% of required work once per cycle. Sprinkler uses that same entitlement at cycle start, never a second bonus after hand watering. Rain adds20% speed during the real rain interval. Auto Planter/Harvester/Tractor/Drone invoke the same command handlers with stable cycle IDs. A tool animation without a successful command cannot clear the field, fill inventory or advance mastery.

## Variety, mastery and specialization

Carrot/potato/tomato provide frequent active decisions; wheat and strawberries feed processors; apples/grapes/mango and late perennials trade up-front planting cost for fewer resowing interactions. Late high-value crops reduce checkout load, while older crops remain useful in recipes and fixed export templates. The seed panel compares current attainable yield, cycle, gross value, seed cost, raw net/minute and the active downstream bottleneck, with no claim that raw supply equals realized revenue.

Field levels use exact F(L) and Cfield(L) in Master Plan §7.8. Crop Mastery is global per crop across every home field. A valid harvested cycle earns10+min(100,floor(log2(1+createdQty))) XP exactly once. Mastery thresholds/rewards and post5,000 specialization remain preserved; choose yield/value/weight for meaningful tradeoffs and apply changes at the next cycle. Field conversion changes crop identity but retains field level; mastery of the previous crop remains.

Agriculture research affects defined yield/weight/mutation-premium quantities. No “advanced irrigation” bonus is invented from its sprite: its technical implementation is the same purchased Sprinkler entitlement plus the declared Agriculture upgrades. Advanced Tractor visuals correspond to purchased tractor/harvesting capabilities and level milestones; animation speed cannot increase yield. Expansion2 opens relevant advanced technology tabs, not free research levels.

## Lucky, mutation, Mega and records

Keep six sizes and nine mutually exclusive mutation profiles, the existing Lucky outcome weights, a maximum one specimen candidate per completed crop cycle, and the total10,000 bps tables. A rare specimen replaces one ordinary unit; Extra Harvest is the separately declared quantity bonus. Collection/protected archive conserve ownership. Disabled build content moves its weight to None rather than redistributing it among available rares.

One Mega bed remains outside the production grid at its home landmark. It uses a separate crop cycle, grows without a weight cap, and stops visual expansion at its safe footprint. Its normal7-minute work threshold, watering cooldown, feed opportunity cost, harvest snapshot and sell/showcase choice remain intact. Stage changes never create a second Mega or restart its growth. A skip/reload during crane animation reopens the same pending choice.

## Daily decisions and remote controls

The global production panel groups sources by crop/status/map and shows active versus offline sustainable rate, seed budget, output destination and ETA to blocked storage. Batch actions target an explicit selection of stable IDs, with preview for destructive crop replacement and no implicit sale of protected items. Map notifications highlight a rare crop or ready Mega without requiring a visit to continue ordinary automation.

An empty seed budget stops only relevant sources; blocked fields keep pending output; retail/other sources may free storage. All owned/built home production continues when viewing Supermarket or Animal Farm. Crop field appearance, shader quality, zoom or unrendered state cannot alter work, RNG, allocation or harvest quantity.

## Acceptance and test evidence

- Crop/mutation/catalog tables cover17 distinct IDs, all5 growth states and all quality variants with final assets or an explicit unimplemented build gate.
- Migration preserves seeded perennials, fields in each state, a full pending harvest, protected specimens and an active Mega; vacated pen land adds no crop without a placement command.
- Compare identical timelines at30/60/120 FPS, each active map, renderer disabled, hidden/offline efficiency schedules and all presets. Compare exact economic projections, not camera data.
- At36 crop plots and very high levels, records scale by source and stack, not one object per item. Test storage/seed bottlenecks and context recovery; future benchmark results must identify build/device/preset.
- Visual evidence covers near/far zoom, day/night/rain,36 active plots, mutation readability and tractor activity, compared to approved style references. A document or unviewed screenshot is not visual approval.
