# Asset and World Specification Validators

These Node tools validate the V3 production metadata and canonical map/store geometry. They do not implement gameplay, load Pixi, render artwork, generate assets or run a browser benchmark. Run them from the repository root using the project's supported Node version. They use only Node built-in modules.

## Ownership and source files

| Source | Owner / role |
|---|---|
| `references/assets/manifest.v3.json` | Art/asset production metadata: stable IDs, planned source/export files, sheet/frame dimensions, pivots, bounds, states, palette, rights, usage and approval. |
| `docs/design/world-layout.v3.json` | World geometry: map stages/sizes, production grid, service bays, all nine store tiers, shelf/checkout templates and queue regions. |
| `docs/design/ASSET_MANIFEST.md` | Schema, state contracts, coverage and approval meaning. |
| `docs/design/ASSET_PIPELINE.md` | Source/export/atlas/review/release workflow. |
| `docs/design/WORLD_DESIGN.md` | Human-readable geometry, routes, migration placements and camera rules. |

When a canonical geometry or asset requirement changes, update its source, explanatory guide and relevant tests together. Do not change expected values merely to accept a broken layout. Production content identifiers stay stable across sprite repacking and map migrations.

## Commands

```sh
node tools/assets/validate-manifest.mjs
node tools/assets/validate-layout.mjs
node --test tools/assets/asset-validation.test.mjs
node tools/assets/validate-manifest.mjs --release
```

A custom manifest can be passed with `--manifest path/to/manifest.json`; a custom layout is the first positional argument to `validate-layout.mjs`. Paths are interpreted from the working directory. Both CLI validators exit zero for valid input and nonzero for errors or unreadable/malformed input.

`--release` is **expected to fail now** because the backlog contains 248 planned visual assets and zero approved runtime assets. Its failure protects the future build from shipping missing/unreviewed art. Do not disable the flag or relabel planned work to obtain a green release result. The normal metadata check deliberately permits nonexistent future files only for planned/rejected entries.

## Manifest validation

The validator checks schema version, nonempty asset list, unique IDs, permitted category/palette, palette registry, safe repository-relative paths, integer sheet/frame dimensions, exact frame divisibility, frame-index ranges, animation names/cadence, pivot/sorting anchors, visual and collision bounds, usage, shadow behavior and required fields. Mandatory crop/animal/machine/character state names are checked separately from the presence of any arbitrary animation.

`requiredAssetIds` preserves explicit coverage: deleting a required entry fails, and a required entry cannot bypass the release gate by changing `requiredForRelease` to false. The list is design authority, not runtime inventory. Intentional scope changes require an explicit specification revision and matching task/review updates.

Produced draft/in-review/approved entries require real source/export files. PNG header/structure and dimensions are checked against metadata. This is not a full image decoder, pixel-style inspection, license verification or animation review. Approved entries additionally require a reviewer/date and existing review artifact/evidence files; provenance evidence must be an existing repository file or an HTTPS source. An approved status cannot retain `original_to_produce` as its provenance type.

Release mode requires every required entry to be approved. A document, reference concept, empty evidence file or claimed reviewer name is not sufficient human review even if a structural field is present. The production process must open actual native/runtime images and preserve the findings.

## Geometry validation

The layout validator checks tile size 16, map IDs/stage dimensions, the production grid origin/pitch/cell size, stage capacities 12/36/72 with final 36 crop plus 36 animal slots, and bounds of eligible production cells. It checks the 12 home processor bays, two home warehouse modules, 36 market processor bays and 36 market warehouse modules for identity, count, containment and overlap.

All nine tiers are checked against the canonical shelf/lane/capacity table. Family tiers 1–3 use open-front stalls: fixture bounds/collisions, entrance-to-shelf/counter reachability and the separate 2×4 forecourt queue are checked. T1 has its planned compact 2×1 checkout counter. T4–T9 use the growing market footprint, exact interior dimensions, internal 2×4 queue regions and fixture templates. Checks reject fixture/queue overlap, facilities encroaching on the store and out-of-floor placement.

The market route check includes ordinary tile reachability and a two-by-two walker over free floor, proving a continuous two-tile aisle to each template shelf/queue. Queue reservations are navigable space, not solid walls. Runtime editing must still validate actual saved placements, entity eligibility, wall/door rules, dynamic navigation and camera/input behavior. Passing this source validator is not proof of browser pathfinding or visual quality.

## Programmatic API

```js
import { validateManifest } from './tools/assets/validate-manifest.mjs';
import { validateLayout } from './tools/assets/validate-layout.mjs';

const assetErrors = validateManifest(manifest, repositoryRoot, { release: false });
const geometryErrors = validateLayout(layout);
```

Both exported functions return arrays of readable error strings for supported parsed input. An empty array means the structural checks passed. Callers should catch unexpected malformed-input or file-system failures and present them as validation failures; the CLIs already do so. Neither function writes source files.

## Negative suite and observed status

The suite contains 35 tests: valid metadata/layout cases plus deliberate corruptions. It covers deleted/duplicate/missing IDs, disabled required flags, missing required states, null entries, unknown palettes, path traversal/Windows absolute paths, invalid frames and pivots, missing produced files, missing review evidence, malformed PNG/dimension mismatch, wrong stage/map capacities, bay conflicts, missing auxiliary slots, retail capacity mismatch, family access, queues, overlaps, narrow choke points and floor encroachment.

A real one-pixel PNG exists only inside a temporary test directory for file-structure/dimension validation. It is labeled synthetic and removed after the test. It is never inserted into the game manifest or presented as an approved gameplay sprite. Test results establish validator behavior only. Runtime visual cases remain specified in `docs/testing/VISUAL_QA.md`; real performance cases remain specified in `docs/testing/PERFORMANCE.md`.
