# P00 baseline · 29 December 2026

The implementation began from `main` / `origin/main` at `38de079c239d77ca6a99d6cd7b1501335bbf201a`, a clean isolated clone of `https://github.com/Dreagont/My-Farm-Market.git`. Fetch and push URLs identify the same repository. No pre-existing user changes were present in this checkout. The original V3 design commit and all prior history remain intact.

## Existing application and publication

The root `index.html` was a 19,492-byte Canvas demonstration, with a 512 × 328 internal canvas, an initial displayed wallet of 1,250 and direct harvest income. It had no TypeScript app, npm lockfile, production simulation or durable V3 save system. Its visual output and economy are reference/demo behavior only.

The public URL `https://dreagont.github.io/My-Farm-Market/` returned HTTP 200 and the same 19,492 bytes as the original demo during the initial audit. The repository had one active generated GitHub Actions workflow: `pages-build-deployment`, ID `472456801`, path `dynamic/pages/pages-build-deployment`. No repository-authored CI or deploy YAML existed. This establishes an existing Pages publication; its exact settings could not be read through the available GitHub connector. An unauthenticated Pages-settings API read returned 404, which does not prove Pages is disabled.

Root demo bytes are preserved during P00. The TypeScript app has a separate `preview/index.html` entry and Vite base `/My-Farm-Market/`. No production-save migration or legacy wallet import occurs. Existing Pages settings are not changed by this work.

## Source and tooling

The checked V3 sources define 20 phases and 268 implementation tasks. The starting ledger contained zero verified gameplay tasks. Baseline `node tools/validation/run.mjs check` passed, including document links, task dependencies, economy-model consistency and asset/layout metadata. These results do not establish a playable V3 game.

The implementation runtime is Node 24.24.0 and npm 11.21.3. Runtime/compiler/dependency versions are pinned in package files and `.nvmrc`; actual resolved dependencies are captured by `package-lock.json`. TypeScript 6.0.3 was selected because the current TypeScript ESLint release requires TypeScript below 6.1. No peer-dependency checks were bypassed.

## Repeatable inventory and rollback

Run `node tools/record-baseline.mjs` from the checkout to record the current branch, HEAD, staged/unstaged state, tracked paths, source digests and runtime. Its output is an observation at execution time, not a hardcoded baseline assertion. QA must change HEAD and introduce a diff in an isolated repository to prove it detects both.

The original demo and both design documents can be read at the initial commit above. Compare them with `git show 38de079:path` in a disposable directory; do not reset or clean a working checkout. A baseline Git tag is created locally once that byte comparison is verified. Completed-phase tags are created only after their gates are actually satisfied.

## Access constraints found before publication

HTTPS reads require the supplied proxy CA bundle. Ordinary Git fetch works when configured with that CA. A Git CLI push dry run reaches GitHub but has no username/credential in this environment. The connected GitHub application reports repository write permission and is the available alternate Git API route; this does not establish permission to author workflow files until an actual write succeeds. Never print credentials or weaken TLS verification to resolve access.

The local `/usr/bin/chromium` was a wrapper with no backing executable. Standard Playwright browser downloads returned HTTP 403. Browser verification must use a functioning supported runtime or CI runner; test definitions alone are not browser evidence.
