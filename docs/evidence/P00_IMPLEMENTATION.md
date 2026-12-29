# P00 integrated implementation evidence

## Scope

This report records foundation work, not a completed farming game. The preserved root demo, TypeScript/Pixi boot preview, strict content/module validation, build pipeline, CI and publication safeguards belong to P00. Gameplay, save schema, world rendering, production artwork and later phases remain separate gates.

Current application build: `0.1.0-e61820297646`; content `3.0.0` / `WEB_BALANCE_V3`; production save schema not yet implemented. Source began at `38de079c239d77ca6a99d6cd7b1501335bbf201a`. The isolated working branch is `codex/p00-foundation`; main has not yet been advanced by this implementation at this checkpoint.

## Completed observations

| Gate | Actual evidence |
|---|---|
| CF-P00.01 | [Baseline counterfactual](p00-baseline-counterfactual.json): the recorder detects a changed HEAD, unstaged modification and untracked file in a disposable Git repository |
| CF-P00.02 | Same report compares the demo and both design documents byte-for-byte with the preserved V3 baseline; local tag `v3-baseline-38de079` points to that original commit |
| CF-P00.03 | CI runs `52480294149` and `52480649048` perform clean `npm ci`, build and native Chromium checks; final current-source clean-checkout evidence is being assembled |
| CF-P00.04 | [Gameplay report](P00_GAMEPLAY.md), [tooling review](P00_TOOLING_REVIEW.md): headless import succeeds; forbidden layer/builtin/computed/ambient imports are rejected |
| CF-P00.05 | [Negative gates](p00/negative-gates.json): real compiler, bundler, boundary and content errors return nonzero; restoration succeeds |
| CF-P00.06 | [QA report](P00_QA.md): original demo and preview load/refresh under `/My-Farm-Market/`, resource requests retain the base |
| CF-P00.07 | QA report and [visual review](P00_VISUAL_REVIEW.md): delayed/missing/invalid manifest, keyboard Retry and double Retry exercise real loading/error/recovery with one canvas; current desktop/mobile captures were opened |
| CF-P00.08 | Gameplay report and negative gates: real catalog faults identify entity/file/field; exact values remain canonical |
| CF-P00.09 | Actual draft PR #1 on the isolated fault branch rejected a missing import with TS2307/exit 2 in run `52481056998`, produced no artifacts, then passed after the normal corrective commit in run `52481219734`; the draft was closed without merge |
| CF-P00.11 | [Asset rights counterfactual](p00-asset-rights.json): deleting origin/license metadata is rejected; the release gate rejects all 248 planned assets |

The initial full native CI suite had 7 tests. Current source splits the root and preview cases into 9 tests and records separate navigation-to-ready timing. The local serverless Chromium combined run had 8/9 passing, with the remaining failure during browser-context creation before navigation; the unchanged missing case passed in a fresh process. This is not represented as a green combined local run. The current native CI suite must pass before main acceptance.

## Publication authorization and implementation

The initial actual Pages read in CI returned `build_type: legacy`, `status: built`, and the existing URL. The user explicitly approved changing Source to GitHub Actions. Main made that change through the signed-in settings UI and observed both “GitHub Pages source saved” and “Source GitHub Actions”. The public URL and HTTPS setting were preserved.

CI and publication remain separate: failed code checks cannot upload `web-*`; diagnostics are stored independently. The publisher consumes the exact successful main-run artifact, checks current main and workflow mode, and does not modify Pages settings. Live preview/metadata validation will be added after the first successful main publication.

Phase tagging is implemented with an exact-main check, complete-phase/task checks, immutable existing tags and normal non-force pushes. Its real disposable-local-remote test passed; no real phase tag is claimed before the ledger's phase acceptance.

## Reviews and remaining gates

Three actual subagents were used and reused: A Gameplay, B Visual/UI, C QA. Main alone made Git changes. A independently reviewed Main's boundary/build/publication tooling; B explicitly self-reviewed its UI; C independently reviewed and exercised the integrated runtime. All observed source defects were repaired and the relevant cases rerun.

Before P00 closes, finish the current-source clean install/native CI, artifact recovery rehearsal, exact main publication and public build-ID smoke. Main will update the ledger only from those observations. Do not use this foundation evidence to mark P01 or gameplay tasks complete.


## Acceptance update · 2026-12-29T08:40:31.615456Z

This closes the pending checks listed above for 7f95bda (build 0.1.0-e61820297646). The isolated validator fixture initially omitted the three P00.11 README files. After including them, clean install, lint, 18 unit tests, content, 60 documentation tests, tag test and build succeeded. Branch CI 52483017755 and main CI 52483270101 passed including nine browser cases. Pages run 52483500531 published the verified main artifact. Later ledger edits have no runtime inputs.

CF-P00.10 uses the rejected faulty PR described above as the negative control. The publisher only takes successful main push artifacts. Public Chromium smoke on the published build follows. Each row gives URL, action, visible value or metadata, and canvas count.

```json
{
  "steps": [
    [
      "https://dreagont.github.io/My-Farm-Market/build-meta.json?release=7f95bda",
      "open",
      "{\"buildId\":\"0.1.0-e61820297646\",\"schema\":0,\"content\":\"WEB_BALANCE_V3\",\"stage\":\"foundation\"}",
      0
    ],
    [
      "https://dreagont.github.io/My-Farm-Market/?release=7f95bda",
      "open",
      "1,250",
      1
    ],
    [
      "https://dreagont.github.io/My-Farm-Market/?release=7f95bda",
      "reload",
      "1,250",
      1
    ],
    [
      "https://dreagont.github.io/My-Farm-Market/preview/?release=7f95bda",
      "open",
      "0.1.0-e61820297646",
      1
    ],
    [
      "https://dreagont.github.io/My-Farm-Market/preview/?release=7f95bda",
      "reload",
      "0.1.0-e61820297646",
      1
    ]
  ],
  "errors": []
}
```

CF-P00.12 reproduced the app in an isolated directory and verified recovery of the previous artifact as recorded in P00_QA.md. P00 ends here by owner request.
