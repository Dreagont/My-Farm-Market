# Animation System V3

## State ownership and playback

Animation is a projection of simulation state and committed receipts. A character arriving at a destination never completes a sale, advances a crop cycle or grants animal output. The interaction layer may walk the local avatar before submitting a command, but it revalidates the stable target entity and cycle when it submits; sprite position is not an economic precondition. Remote tools use the same command contracts.

A single scheduler belongs to the active map view. It advances bounded presentation time, selects frames and updates dirty transforms. Static sprites have no ticker. Inactive maps retain their simulation and save data while owning no animation scheduler, actor pathfinding or audible loops. On tab return, resynchronize the pose from state instead of replaying every missed frame.

## Native frame and state plan

All dimensions are native pixels, independent of device DPR. Export frames at a fixed canvas size and foot pivot for each sheet. The asset manifest is authoritative for each produced file; values here are the required starting templates.

| Family | Native frame | Required states / initial frame plan | Cadence and transition |
|---|---|---|---|
| Player | 16×24 | Four directions: idle 2, walk 4, plant 4, water 6, harvest 6, carry 4. | Walk 8 fps, work 8–10 fps; idle 2 fps optional; stop on a planted foot frame. |
| Customer | 16×24 | Four-direction idle 2/walk 4, browse 3, checkout 3, carry 4. | Walk 6–8 fps; browse 4 fps; checkout gesture only after a sale projection. |
| Cashier / restocker | 16×24 | Idle 2, walk 4, work 4, carry 4; role-specific apron/hat silhouette. | Work 6–8 fps; blocked/idle static readable frames. |
| Farmer / rancher / processor / driver / researcher | 16×24 | Same locomotion family, original role accessories and 4-frame work pose. | 6–8 fps; shared timing system, individual original sheets. |
| Chicken / duck / bee | 24×24 canvas, roughly 16×16 body | Idle 2, walk/fly 4, eat 3, ready 2; Golden Hen retains chicken structure with distinct approved motif. | 4–8 fps by species; bee flight never implies the actual production count. |
| Cow / sheep / goat / pig | 32×24 | Idle 2, walk 4, eat 3, ready 2; rest pose optional. | 4–6 fps; movement stays inside pen navigation bounds. |
| Crop | Per crop in manifest | 5 authored growth stages, dry/watered treatment, ripe silhouette; perennial post-harvest state as required. | Stage selected by authoritative progress; visual sway 8–12 Hz, no timer per crop blade. |
| Machine | 64×64 canvas, roughly 48×48 body | Idle, running 4, starved, output blocked, ready; recipes share machine identity. | Running 6–8 fps; status switches immediately on new projection. |
| Water / shore | 16×16 tiles | Low four-frame surface and 2–4 frame foam; higher presets use the water shader. | Low 8 fps; regional scheduler, not a ticker per tile. |
| Building construction | Modular bounds | Foundation, structure, finished roof plus optional dust. | 0.8–1.4 s, skippable; final collider is validated before placement commit. |
| Crane / Mega | Bounded west service strip | Hook, tension, lift, carry, parked; crop uses its committed result representation. | 4–7 s complete sequence; Skip and reload reach the same pending decision. |
| Vehicles | 48×32 to 96×48 | Parked, departing, driving; wheels 2–4 frames. | 6–8 fps wheels with linear travel; remove off-screen, never advance logistics on arrival. |
| UI icons / notices | DOM or original icon frames | Hover, pressed, pending, success, error, selected. | 100–180 ms transitions; layout and focus remain stable. |

## Direction, sorting and movement

Use four directions; resolve equal diagonal components by the previous direction to avoid flicker. Presentation navigation uses four-neighbor paths and world collision projections. Actors do not obstruct authoritative throughput. Position interpolation is smooth in world space, then render coordinates follow the camera pixel policy. Sprite foot anchors remain fixed across frames; a hat or tool extension changes visual bounds without moving the foot.

Sort bodies by ground-foot Y, layer bias and stable entity ID. Split tall canopies and roofs where required. Carry items use the actor's hand attachment point, with ordering authored per direction. Do not change collision from the opaque pixels of the current frame. Culling uses the union of all animation bounds plus attached effects; a swinging tool must not disappear at the viewport edge.

## Interrupt and recovery matrix

| Transition | Interruption | Required result |
|---|---|---|
| Walk toward an action | New target, WASD, Escape, panel, map change or lost target | Cancel the old view intent; no delayed command for the previous target. |
| Plant/water/harvest feedback | Skip, reduced motion, reload or map unload | Committed state remains exactly once; reconstruct current field state without replaying the reward. |
| Customer checkout | Pool pressure, path reroute, hidden market or actor removal | Retail ledger remains identical; next visible actor reflects current queue/sale projection. |
| Machine loop | Recipe change, starvation, output blockage or batch completion | Read the active batch and status; a new recipe does not replace inputs already committed to the current batch. |
| Mega sequence | Skip at any segment or reload before resolving choice | Same outcome ID and pending choice; camera returns to a valid position. |
| Expansion reveal | Repeated click, view change, reload or failed save | Transaction/receipt determines stage; no double transfer and no second grant. |
| Vehicle departure | Reload after receipt or hide active market | Cargo/reward state remains as committed; no duplicate arrival callback. |

## Reduced motion and verification

Reduced motion selects static readiness poses, short opacity transitions and explicit labels. It disables sway, drifting particles, camera movement, travel arcs and shake while keeping essential state indicators. A complete off switch for decorative animation is permitted; timers and output stay correct.

P15 verifies sheet metadata, pivot, frame bounds and lifecycle. P16 demonstrates original player movement and the crop-to-sale loop. Later phases add their actor families; P19 validates the combined motion stack. Watch timestamped recordings for foot sliding, pose popping, wrong direction, delayed acknowledgment and culling flicker. Test the same command log with animation on, off, skipped and absent. A still screenshot alone cannot verify animation quality.
