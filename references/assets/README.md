# Asset Production Metadata V3

[manifest.v3.json](manifest.v3.json) is a machine-readable backlog of 248 planned original visual assets. It records IDs,categories,source/export paths,native sheet/frame sizes,pivots,states,collision/visual bounds,sorting,palette,shadows,atlas groups,provenance,usage and approval. None is marked approved or shipped by this specification. Missing future source/export files are intentional for planned work; no placeholder PNGs are created.

Run `node tools/assets/validate-manifest.mjs` from the repository root for structural validation. Run with `--release` to enforce required approvals; it is expected to fail until production and real review are complete. Schema details are in [ASSET_MANIFEST](../../docs/design/ASSET_MANIFEST.md), workflow in [ASSET_PIPELINE](../../docs/design/ASSET_PIPELINE.md). Do not edit a packed atlas while leaving its source stale.

For every produced image, retain editable source,export,dimensions,palette,license/origin,reviewer and actual image-review evidence. Approved entries require real source/export and evidence files. Concepts and final gameplay sprites have separate approval scopes. Audio uses the separate production briefs and metadata defined in [AUDIO](../../docs/design/AUDIO.md), including source/rights,bus,duration,loop points and actual listening review.

A copied commercial-game asset is not acceptable because it resembles the target style. Unknown rights or missing review evidence block release. Exact source images in `references/approved/` are style references only; they are not part of the runtime asset inventory.
