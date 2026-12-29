# Game Feel and Feedback V3

## Contract

The interface acknowledges input immediately, shows a pending state while a command is unresolved, and celebrates only a committed result. View effects consume receipts and read-only projections. They never create inventory, sale revenue, Research Points, work credits or unlocks. Skipping, muting, changing maps, reloading or choosing reduced motion produces the same state.

A receipt carries an event ID, source entity ID, optional cycle ID, quantity/value summary, current map location and priority. The presentation router deduplicates event IDs, resolves the current location and chooses an in-world effect only if that location is visible. Otherwise it updates the global HUD and a map badge or journal entry. Loading a save does not replay the whole historical journal.

Use original sprite effects and sounds recorded in the asset pipeline. The sound IDs below are production briefs, not proof that audio files exist. Curve names mean: `outCubic(t)=1−(1−t)^3`, `inCubic(t)=t^3`, and `inOutSine(t)=(1−cos(πt))/2`. Animation time is presentation time and must not delay committed UI data.

## Nineteen required events

Durations are proposed art targets for P16/P19 review. Particle counts are per event before the preset-wide cap. The next table specifies concurrency and reduced motion for every row.

| ID / trigger | Animation, duration and easing | Particles | Sound | Screen feedback |
|---|---|---|---|---|
| GF01 Harvest burst — successful harvest receipt | Crop compresses 1 px, releases a 4–6 frame leaf burst, then shows the actual post-harvest field; 180–300 ms, outCubic. | 4–8 leaf/soil pixels, downward gravity, no full-screen flash. | `sfx.harvest` | Selected crop briefly outlines; quantity identifies warehouse/pending destination. Harvest alone does not pop coins. |
| GF02 Crop collection — inventory transfer receipt | One to three representative produce sprites travel from source to the warehouse badge, 350–550 ms, outCubic arc. | At most 3 tiny trail dots per representative. | `sfx.collect` | Inventory badge pulses once; exact quantity is already updated from state. |
| GF03 Coin pop — sale receipt | A small denomination-free coin and formatted delta rise 8–14 px, 350–500 ms, outCubic. | 2–4 gold pixels on the checkout position. | `sfx.sale` | Money total changes immediately; full exact delta is available in detail. |
| GF04 Coin travel — grouped sales | One representative coin follows a shallow arc toward the wallet, 400–650 ms, inOutSine. | 0–3 trail pixels; never one coin per sold unit. | Reuses grouped `sfx.sale`, no second mandatory voice. | Wallet uses a 1 px pulse; no numeric count-up that hides the actual balance. |
| GF05 Customer checkout — confirmed retail sale | Customer faces lane, cashier gives a 2–3 frame hand movement, bag appears, customer leaves; 500–900 ms, linear locomotion. | Optional 2 sparkle pixels at payment. | `sfx.checkout` | Lane status and remaining stock update; actor is representative and does not execute the sale. |
| GF06 Shelf depletion — authoritative fill band changes | Product cluster changes among empty/low/medium/full authored frames; 100–180 ms crossfade or direct step. | None. | `sfx.shelf_low` only when an actionable low-stock alert first starts. | Empty/low icon with text; clear route to StockShelf. |
| GF07 Restocking — StockShelf or automation transfer receipt | Worker places one crate; shelf fill becomes the actual new band; 250–450 ms, outCubic. | 2–4 paper/wood specks, optional. | `sfx.restock` | A concise quantity/destination label; reservation and capacity errors remain visible without animation. |
| GF08 Machine production — state projection or batch completion | Running machine loops 4 frames at 6–8 fps; completion uses a 250–400 ms valve/light pulse; blocked/idle have separate poses. | Running steam 0–2 puffs/s within local cap; completion 4 pixels. | `sfx.machine_loop`, `sfx.machine_done` | Progress and input/output status use authoritative values; no “done” cue while output is still blocked. |
| GF09 Rare mutation reveal — committed mutation result | A shaped rim or accessory builds around the crop, 450–750 ms, outCubic; rare card opens only when requested. | 6–12 motif particles specific to mutation, never color alone. | `sfx.mutation` | Name, rarity and actual stored outcome; camera remains under player control. |
| GF10 Mega Crop harvest — committed pending Mega outcome | Hook → lift → carry → result composition, 4–7 s maximum; segments 0.8/1.4/1.4/1.0 s with optional holds, inOutSine. | 8–16 soil/leaf pieces localized at the root. | `sfx.crane`, `sfx.mega` | Persistent Skip; same pending choice after skip/reload; final sell/display decision dispatches its own command. |
| GF11 Animal production — ready or collection receipt | Species-specific idle-to-ready pose and product icon; collection hops one representative product 4 px, 250–400 ms, outCubic. | 2–5 straw/feather/honey motifs appropriate to species. | `sfx.animal_ready`, `sfx.collect` | Feed, ready, blocked and premium feed indicators are distinct; no reward from the animal sprite. |
| GF12 Upgrade celebration — upgrade receipt | Target outline expands 1–2 px and a level badge settles, 450–650 ms, outCubic. | 4–8 small stars. | `sfx.upgrade` | Shows actual level and before/after effect; very large levels use exact detail. |
| GF13 Building construction — placement receipt | Foundation → wall → roof authored stages, 800–1400 ms, inOutSine. | 6–10 bounded dust pixels; no dust over the confirm control. | `sfx.build` | Placement is already committed; ghost becomes solid and the panel can close or skip. |
| GF14 Store tier upgrade — store upgrade receipt | Store silhouette widens into the new footprint, roof and signage settle, 1.2–2.0 s, outCubic. | 10–18 confetti pixels at the entrance. | `sfx.store_tier` | New tier, shelf/lane capacities and floor changes shown; keeps only valid camera positions. |
| GF15 Map expansion — BusinessExpanded receipt | Optional overview pullback, new map card reveal and Grand Opening/Great Ranch banner, 2.0–3.5 s, inOutSine. | 12–24 confetti pixels in a small header region. | `sfx.expansion` | Durable migration summary, map button and next goal; Skip reaches the same report, including the preserved owned entities. |
| GF16 Export completion — dispatched or delivered state receipt as defined by logistics | Sealed crate, vehicle departure and route badge; 600–1000 ms representative motion, outCubic start then linear. | 4–8 dust pixels near vehicle wheels. | `sfx.export` | Reward and vehicle availability follow the logistics receipt; arrival animation cannot credit a second reward. |
| GF17 Research completion — BuyResearch receipt | Node ring fills, branch link lights and level glyph settles, 400–650 ms, outCubic. | 4–6 cyan pixels confined to the node. | `sfx.research` | RP and effect change immediately; prerequisites and next cost refresh from the query. |
| GF18 Achievement unlock — persisted unlock receipt | Compact banner slides 8 px and settles, 300 ms in + 2.5 s readable hold + 200 ms out, outCubic. | 6–10 stars confined to banner. | `sfx.achievement` | Title and optional claim action remain in achievement list after banner closes; unlocked and claimed remain separate states. |
| GF19 Offline reward collection — explicit pending transfer/claim receipt where applicable | One representative crate summary and concise checkmark, 500–800 ms, outCubic. | 4–8 pixels, independent of elapsed days. | `sfx.offline_summary` | Shows earned, stored, pending and blocked quantities separately; report open/close does not credit again or replay every historical sale. |

## Stacking, concurrency, accessibility and budgets

The feedback pool has 24/48/80/120 particles in Low/Medium/High/Ultra, separate from weather. At most three ordinary floating-number groups are visible. Coalesce receipts from the same source and result type over 250 ms; merging changes presentation only. Priority order is persistent error or required choice, directly requested action, rare/record event, background production. Do not queue obsolete routine animations for later playback.

| Event | Stacking / maximum concurrent effects | Reduced motion alternative | Per-event cost ceiling |
|---|---|---|---|
| GF01 | Merge by crop cell over 250 ms; 4 bursts, oldest ordinary burst returns to pool. | Static crop flash outline for 150 ms plus quantity. | 1 animated sprite + 8 particles; no filter. |
| GF02 | Merge by destination; 3 traveling groups. | Quantity badge changes with 150 ms opacity transition. | 3 item sprites + 9 dots. |
| GF03 | Merge sales for 250 ms; 3 number groups. | Static delta beside wallet for 800 ms. | 1 text label + 4 pixels per group. |
| GF04 | Shares GF03 grouping; 2 flight arcs. | Wallet badge pulse by opacity only. | 2 coin sprites total; no path allocation per frame. |
| GF05 | Limited by active checkout actors and preset customer cap; 4 visible gestures. | Direct bag/state frame swap. | Existing actor frames + at most 2 pixels. |
| GF06 | One indicator per visible shelf; low-stock sound debounced 5 s per store. | Direct fill-band update. | Existing shelf frame; no extra per-frame ticker. |
| GF07 | Merge by shelf; 3 placement effects. | Immediate fill band plus destination text. | 1 representative crate + 4 pixels. |
| GF08 | Running loops use central scheduler; 3 audible machines and 4 completion pulses. | Static running/ready/blocked indicators. | 1 animation per visible machine; steam 4 particles per machine, preset pool still applies. |
| GF09 | 1 prominent reveal and 2 quiet local rims; other results enter journal. | Static motif badge, name and optional detail panel. | 1 rim sprite + 12 particles; shared emission pass only. |
| GF10 | 1 sequence; another requested outcome opens a stable choice list. | Instant result card with a still crane illustration. | 4 pooled actor/rope pieces + 16 particles, no scene duplication. |
| GF11 | Merge by pen; 4 product hops, all readiness icons still update. | Static ready icon and quantity. | 1 product sprite + 5 particles. |
| GF12 | Merge repeated levels on the same entity; 2 celebrations. | Static level/effect highlight. | 1 outline + 1 label + 8 pixels. |
| GF13 | 2 local build sequences; more placements show final art immediately. | Final building and checkmark. | 1 existing building frame set + 10 pixels. |
| GF14 | 1 tier sequence; subsequent committed tier uses latest valid art. | Immediate new building plus tier report. | Existing modular building; 18 particles, no duplicate full-scene target. |
| GF15 | 1 expansion reveal; current view navigation cancels remaining motion. | Static before/after report and unlocked map button. | 1 HTML banner + 24 pixels; no simultaneous full-map scenes. |
| GF16 | 2 representative vehicles; deliveries merge into route summaries. | Route status updates and static vehicle icon. | 1 vehicle sprite + 8 pixels each. |
| GF17 | 2 node highlights; aggregate bulk levels. | Static updated node and effect text. | 1 ring + 6 pixels each. |
| GF18 | 1 banner, queue at most 3 banners then aggregate into achievement inbox. | Stationary banner; no particles or slide. | 1 DOM banner + 10 pixels maximum. |
| GF19 | 1 summary effect; no queue proportional to offline duration. | Static report with changed totals highlighted. | 1 crate + 8 pixels. |

Camera shake is off by default. If added as an optional setting, only a manual Mega lift may use a ≤1 CSS px, ≤100 ms impulse, and reduced motion disables it. No effect flashes the full screen, hides the focused control or creates a mandatory wait. Critical messages remain until resolved and are never lost because a particle pool is full.

The central scheduler reuses objects and immutable frame references. Active-map effects are disposed on view unload. Receipt summaries update before presentation; late asset loads skip obsolete effects. A burst on an inactive map becomes a badge/journal entry, not a hidden running particle system.

## Verification

P16 verifies GF01–08 through the real loop; P17/P18 add expansions, animals and retail scale; P19 verifies the full visual stack. `VIS-V3-10/11/14/15` and `PERF-V3-05/07/10` cover density, accessibility and lifecycle. Replay identical commands with all effects on, off, skipped and renderer absent; authoritative state, quantities, wallet, RNG outcomes and migration reports must match. Inspect motion recordings as well as still screenshots.

## Seed reveal

Use the [ordered reveal score](../gameplay/SEED_CHESTS.md) at P04.07 and polish at P13. Prioritize one crest over overlapping effects, keep the full list visible and test Skip, muted and reduced motion against the same receipt.
