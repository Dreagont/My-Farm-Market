# P06 · Public acceptance

The [release](https://dreagont.github.io/My-Farm-Market/) served build **0.1.0-f77878d7e92c** from main commit `d1074c752097f86b61acb3e935a9b30515d4c725`. Both entries used the verified web artifact. The review commit kept the phase in review so that the regular acceptance job can create the annotated tag once the deployment is recorded.

- [Full CI](https://github.com/Dreagont/My-Farm-Market/actions/runs/52626845996) passed checks, 49 Chromium cases and phase history. Eight existing annotated tags were preserved.
- [Pages](https://github.com/Dreagont/My-Farm-Market/actions/runs/52628935730) passed route, publish and profile-smoke on the same SHA. The [job evidence](f77878d7e92c/live.json) includes the workflow steps, artifact identity and tag references.
- Web artifact `18189892126`, digest `sha256:fd8a2a90b7bcac9ea285486c8b9a58ca6224c18e551a42aac682733b64e81cdc`.
- Receipt `live-9acd7b7a1cd7ff9384bca4fd36467d84bf954effd42d68426267a151fc9c3939`. The hosted verifier compared all 41 files at the public URLs. The Cloud checkout independently matched the receipt using the artifact identity, local build manifest and remote tags. Direct requests to the public site from this checkout were restricted.

The [hosted Chromium run](f77878d7e92c/hosted.json) used real time, imported a ripe two-plot farm through the release UI, harvested with Enter, inspected a 95 g Golden Carrot, displayed the single specimen, resized to 1024×768 and claimed the free Apple pack through Seed Chests. It checked the truck guide, reloaded and compared the inventory, journal, seed book, wallet and field state. Cursor 17 matched the field. The three apples were reserved for juice. The browser recorded no page or HTTP errors. The time-controlled [desktop review](REVIEW.md) covers the in-window purchase and competing claims.

The hosted headless browser sampled 34 frame intervals across the interactions and resize. Its p95 was 783.3 ms and peak 1283.2 ms. As with the Cloud trace, software rendering was slow. These measurements do not certify device performance.

This is the first verified public acceptance of this build. The ledger change requires full CI and another Pages publication of the same build. The handoff carries those final run IDs and the immutable tag verification.
