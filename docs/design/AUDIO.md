# Audio Direction and Lifecycle V3

## Original production and rights

No audio is generated or approved by this specification. Produce original music, ambience and effects through the Sound plugin (`audiogen:generate-audio`) by default when production is requested. Use descriptions of mood, instrumentation, tempo and duration without reconstructing a protected melody, hook or instrumental passage. Do not download commercial music. User-provided audio may be edited within its supplied content and documented rights. Record original output, edit history, license/provenance, creator, final export and review evidence for each release file.

The tone is light and tactile: soft wood, paper bags, small metal tools, water, birds and restrained warm instrumental loops. The sonic scale should match the tiny characters. Avoid loud casino reward sequences, repeated speech and oversized cinematic impacts. Original background music is optional until approved; silence remains a complete playable mode.

## Buses and behavior

Use Master, Music, Ambience, Interface and World SFX buses with persistent volume/mute preferences. Proposed initial levels are Master 70%, Music 25%, Ambience 35%, Interface 55%, World SFX 50%, subject to actual listening review. Do not automatically raise a muted bus during a celebration. Start playback only after a browser-permitted user interaction; a blocked audio context is a visible but nonblocking sound setting, not a game failure.

Only the active map owns world ambience and positional effects. Family/Crop uses birds, leaf movement and river; Market uses quiet footsteps, bags and limited checkout/vehicle sounds; Ranch uses sparse species calls and grass. Crossfade ambient beds over 350–600 ms on map change and immediately release the outgoing loop's ownership afterward. Inactive maps continue simulation silently. Backgrounding pauses or ducks presentation according to the setting; resume does not replay missed sales or animal products.

Music crossfades between approved day/night/rush variations over 1–2 seconds, with at most two music voices during a transition. A map change must not restart the same global music track from its beginning unnecessarily. Rush intensity is a visual/audio arrangement choice; it never creates the underlying retail modifier.

## Production briefs and concurrency

| Audio ID / use | Duration target / character | Trigger and limits |
|---|---|---|
| `sfx.ui_hover`, `sfx.ui_press`, `sfx.ui_error` | 30–100 ms soft tick; error is a gentle double note made originally. | Hover optional, press one voice, error at most once per rejected action; text explains the error. |
| `sfx.plant`, `sfx.water`, `sfx.harvest` | 100–350 ms soil, small pour and leaf release. | Confirmed action or harmless local tool preview; harvest reward cue only after receipt; at most 3 action voices. |
| `sfx.collect`, `sfx.restock` | 120–250 ms soft basket/paper/wood tap. | Merge per destination over 250 ms; 2 voices. |
| `sfx.sale`, `sfx.checkout` | 80–220 ms light coin/cash-register texture without a recognizable tune. | Group rapid sales into one cue per 250 ms, maximum 2 voices; avoid doubling coin-pop and coin-travel sounds. |
| `sfx.shelf_low` | 150 ms subdued notification. | First actionable low-stock episode, debounce 5 s/store; mute without losing stock warning. |
| `sfx.machine_loop`, `sfx.machine_done` | 1–3 s seamless mechanical loop, 180–300 ms completion. | Visible/near-camera running machines only; maximum 3 loops, 2 completion cues; stop immediately when state changes. |
| `sfx.mutation`, `sfx.upgrade` | 300–650 ms brief original shimmer/wood chime. | One foreground cue, aggregate repeated upgrades; no tune copied from another game. |
| `sfx.crane`, `sfx.mega` | 0.5–2 s segment textures, 600–900 ms release accent. | One skippable Mega sequence; Skip stops its segment sounds. |
| `sfx.animal_ready` | 120–300 ms species-appropriate soft call/ready tick. | Visible ready transition only, at most 2 calls in 3 s; no sound for each unit of product. |
| `sfx.build`, `sfx.store_tier` | 250–600 ms wood/stone settle, 500–900 ms opening accent. | One major foreground cue; large tier changes remain restrained. |
| `sfx.expansion` | 800–1400 ms original opening flourish. | One committed expansion receipt; can be skipped/muted, no second playback on reload. |
| `sfx.export` | 250–600 ms crate latch and gentle vehicle start. | Two representative vehicles maximum; actual logistics receipt controls reward. |
| `sfx.research`, `sfx.achievement` | 250–650 ms original bell/glass accent. | One priority cue; queued achievements merge instead of creating a long sound backlog. |
| `sfx.offline_summary` | 250–500 ms calm summary accent. | One explicit collection/summary action, never a replay of every offline transaction. |
| `ambience.river`, `ambience.farm`, `ambience.market`, `ambience.ranch`, `ambience.rain` | 20–60 s seamless original beds, normalized without audible loop seams. | Active view only; at most 2 ambience beds plus 1 weather layer. |
| `music.day`, `music.night`, `music.rush` | Original 60–120 s loops, restrained instrumentation and variation. | Global music owner; one voice normally and two only during a bounded crossfade. |

Global SFX ceiling is 12 concurrent voices, with foreground input/result sounds taking priority over ambience details. Use a limiter and measured headroom; do not assume normalized individual clips cannot clip when mixed. Positional world volume uses camera distance with a gentle falloff and never removes a critical error cue. No audio file is loaded per coin or per crop instance.

## Export, review and tests

Keep editable source or original generated output plus lossless master; ship approved browser-supported compressed exports with an explicit fallback where needed. Verify decode support in the pinned browser matrix. Audio metadata records ID, bus, duration, loop points, intended loudness, license, source/export paths, reviewer and approval date. Visual asset atlas metadata does not substitute for this audio record.

Listen on available desktop speakers, headphones and a real phone, recording the actual devices. Verify loop seams, harsh peaks, masking, mute persistence, browser autoplay block, rapid sales, rain plus machines, map switching and context pause/resume. A file inspection is not listening evidence. Replay identical commands with sound enabled, disabled and skipped: wallet, RP, items, clocks, RNG and tutorial flags must be identical.
