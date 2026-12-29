# My Farm Market · V3 implementation

My Farm Market targets desktop PC browsers only. It is an English-only single-player farming and supermarket game. The approved design grows one Family Farm into three persistent areas: Crop Farm, Animal Farm and Supermarket. See [START_HERE](START_HERE.md) for the task graph and [progress](docs/progress.md) for verified implementation status.

[Play Family Farm](https://dreagont.github.io/My-Farm-Market/). The [preview](https://dreagont.github.io/My-Farm-Market/preview/) has a separate local save. To bring a farm across, use **Export save** in Preview, choose **Import save** in the main game and check the replacement details before confirming. The [original Canvas demo](https://dreagont.github.io/My-Farm-Market/demo.html) remains available. Paid chests and later districts follow the [3.1.1 plan](docs/decisions.md#scope-311).

## Make the first sale

Choose New Farm, confirm a name and plant free carrots. Let the crop grow for 15 seconds and click Harvest. Open Inventory and enter a quantity or fill the shelf. Use Watch stall to see the queue and checkout. One ordinary carrot pays 40 coins. Your next garden costs 150. Replanting stays free, even with an empty wallet.

## Run locally

Use Node 24.24.0 from `.nvmrc` and npm 11.21.3, then run:

```sh
npm ci
npm run dev
```

Open `http://localhost:5173/My-Farm-Market/` or append `preview/` or `demo.html`. Each game entry shows the artifact's build ID, loading state and recoverable boot errors.

## Verify a build

```sh
npm run typecheck
npm run lint
npm test
npm run test:content
npm run docs:check
npm run test:docs
npm run build
npx playwright install chromium
npm run test:e2e
```

`npm run test:negative` injects type, import, module-boundary and content faults into disposable copies and requires the checks to reject them. It never modifies the working game to create failures.

The browser tests use a real Chromium renderer and serve the built artifact under the repository base. If the environment supplies its own Chromium executable, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to that binary. Check keyboard and mouse input, focus and window resizing. Existing narrow-screen regression tests confer no platform support. Do not declare visual acceptance from a build log or uninspected screenshot.

To inspect the production artifact:

```sh
npm run build
npm run preview
```

Open `http://127.0.0.1:4173/My-Farm-Market/`. `dist/build-meta.json` and both game footers must report the same build ID. The ID is a digest of application source, assets and build configuration, so the same inputs identify the same artifact even when it was built before a commit.

## CI and publication

See [build, publication and recovery](docs/release.md) for the current Pages prerequisite and exact artifact/rollback procedure.

`CI` runs locked installation, types, lint, unit/content/document checks, production build and browser acceptance for pushes to `main`, work branches under `codex/`, and pull requests. A failed check prevents the verified web artifact from being uploaded. Failure diagnostics are separate from release artifacts.

The publication workflow accepts only a successful CI run triggered by a `main` push. It downloads that run's exact artifact, verifies the approved commit is still `main`, and publishes it through GitHub Pages. It does not enable Pages or change its configured source. Existing repository Pages settings must support the artifact workflow; if they do not, report that blocker instead of silently changing settings or adding another publishing mechanism.

The intended URLs are `https://dreagont.github.io/My-Farm-Market/` and its `preview/` entry. These are not a claim that a new build is live: verify the Actions run, `build-meta.json`, footer build ID, asset requests and reload behavior after every publication.

## Preserve and recover work

The unchanged original demo is retained in Git at `38de079c239d77ca6a99d6cd7b1501335bbf201a`. Do not reset or clean a user checkout to inspect it. Use a separate worktree or a downloaded successful CI artifact. Serve that artifact under `/My-Farm-Market/` in an isolated local directory and verify its build metadata before considering it for rollback.

For source rollback on `main`, create a normal revert commit, run the same gates and push without force. Do not move `main` backwards. Once production saves exist, confirm the previous artifact supports the current schema before publication; never overwrite a save to make an older build load.

## Assets and evidence

The two files in `references/approved/` approve visual style only. Runtime assets follow [ASSET_PIPELINE](docs/design/ASSET_PIPELINE.md), [ASSET_MANIFEST](docs/design/ASSET_MANIFEST.md) and `references/assets/manifest.v3.json`. Planned assets are not completed sprites. `node tools/assets/validate-manifest.mjs --release` intentionally rejects missing or unapproved production assets.

Runtime fixtures belong under `tests/fixtures/` when the save schema is implemented. Private saves and credentials must never enter source control. `docs/progress.json` is the implementation ledger; update it truthfully, run `npm run docs:sync`, and inspect the resulting evidence and generated views.
