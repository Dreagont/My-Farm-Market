# P16.12 • Family Farm root candidate

Release build `0.1.0-d471dc9cbe47` • 29 December 2026 • schema 1 • layout 2 • WEB_BALANCE_V3 3.1.1. [Dot accepted the visual slice](ACCEPTED.md) on `0.1.0-e41d0595c09c` before promotion. This record is the writer’s cutover verification. The candidate has a distinct build ID because the entry documents, boot links and asset inputs changed. No change to the simulation, art, shaders, renderer or save format after the visual review. Use the earlier hardware figures for that reviewed identity only.

## Entry and visual checks

[English title](0.1.0-d471dc9cbe47/candidate.png) • [Import confirmation](0.1.0-d471dc9cbe47/confirm.png) • [Release gameplay](0.1.0-d471dc9cbe47/root.png) • [Wide](0.1.0-d471dc9cbe47/wide.png) • [Wide Fit](0.1.0-d471dc9cbe47/wide-fit.png) • [Compact Fit](0.1.0-d471dc9cbe47/compact-fit.png) • [Compact Follow](0.1.0-d471dc9cbe47/compact.png) • [Camera and seed](0.1.0-d471dc9cbe47/root-frames.json)

The root explicitly selects release storage. Both title screens link to demo.html and describe manual transfer. The demo source matches the previous index exactly. Its built copy retains Meadow Creek and 1,250 cash after reload. The links disappear during ordinary play. At 1920×1080 the warm roadside lights, bridge and staggered service bays remain distinct against the emerald perimeter. At 1024×768 Follow centers the farmer and keeps the gold planting action and empty bed visible. The top of the stall is outside this close view. Fit shows the whole district. The journal scrolls when stock, receipt and additional actions run long.

## Browser and save boundary

In a fresh Chromium context at 1366×768, locale vi-VN, query parameters deliberately requested the opposite profile. The preview opened only `my-farm-market-preview`. Opening root produced no Continue action and an empty `my-farm-market`. A second farm had a distinct save ID. Choosing Back at import preserved its exact bytes. Confirming installed the exported ID and retained the prior root bytes in backups/before_import. A local tab replay of demo.html at the old URL left both records intact. After reopening root and planting, preview still had zero receipts. Its exported farm was never silently migrated.

| Real browser loop | Evidence | Result |
| --- | --- | --- |
| Release | [Timeline](0.1.0-d471dc9cbe47/release/ledger.json) • [Checkout](0.1.0-d471dc9cbe47/release/checkout.png) | Orchard, seed 2009940943, 442450264, 2281405790, 344069241. Three stocked at zero coins, two left after retail:1 paid 40. A subsequent service interval brought the wallet to 80 by resume. |
| Preview | [Timeline](0.1.0-d471dc9cbe47/preview/ledger.json) • [Checkout](0.1.0-d471dc9cbe47/preview/checkout.png) | Separate Orchard seed 2429428129, 3570200095, 1552132755, 1351800271. Three stocked at zero, two left after the first 40. Continued with 40. |

The compact checkout shows a buyer, physical shelf produce, the same two highlighted slots and the 40-coin receipt. SwiftShader runs here cover functionality. No new hardware claim.

## Disproof and reproduction

CF-P16.12 passed against the actual prebuild function. Removing the Orchard compact capture, emptying the Willow compact Fit file, omitting the reviewed identity, changing the build, substituting self-review or changing the verdict to REVISE each rejected promotion. The accepted evidence remained untouched. Run `node --test tools/qa/*.test.mjs` and `npm run build`. Under the repository base, serve dist and run `node tools/qa/smoke-profile.mjs <base-url>` and `node tools/qa/loop-smoke.mjs <base-url>`. They operate on isolated profiles. The profile smoke includes release and preview inventory focus, map selection, one committed planting, camera restoration and reload.

The prior public build was 0.1.0-199fe0742c63, CI 52532668449, Pages 52533841341. Before publishing, `node tools/qa/continuity.mjs before` created a synthetic public Preview farm, planted cycle:1 and saved the isolated browser state outside Git. Use `node tools/qa/continuity.mjs after` on the new deployment to verify preview continuity, explicit import and harvest. The rollback procedure remains a normal reviewed revert with save compatibility checks. No player data, Pages settings or repository permissions were changed.

## Local gate

[39 browser cases](0.1.0-d471dc9cbe47/browser.txt) and [entry checks](0.1.0-d471dc9cbe47/transfer.txt) passed. COPY-EN-01 ran on both release and preview, each with en-US and vi-VN browser preferences at 1920×1080, 1366×768 and 1024×768. New Farm, Farm name, Confirm, Continue, validation, Unicode input, backup recovery and English headings remained accessible. The Vite build, typecheck, lint, module boundaries, 90 runtime tests, 79 documentation tests, eight publication and gate tests, content, atlas repack and disposable negative gates also passed. Publication requires the full CI and live path. The visual approval above does not establish the new root identity.
