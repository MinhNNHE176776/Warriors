# Development

## Local work
Use Node.js 22+ / npm. `npm ci` installs exact locked devDependencies, then `npm run dev` serves only dist/ on port 3000. No build is needed to play. Runtime has no npm dependency or game server; save data is browser-local localStorage.

`npm run check` checks JavaScript parseability. `npm test` executes the story/action/camp VM regression suite. It does not verify browser layout, touch behavior or frame rate.

Before merging gameplay changes, play the modified actions in a real browser, check desktop/mobile controls when relevant, and record honest evidence in production/qa/. Never label generated Canvas artwork as a browser screenshot.

## Artwork
Runtime character atlases are in dist/assets. Painted articulation is in painted-art.js; environment layers, colliders, interaction anchors, rigs and route finding are in world-art.js; game state/UI/actions are in game.js.

`npm run export:camp`, `export:characters`, `export:evolution`, `export:scene` export actual renderer artwork. Optional system font registration is used where available. `export:motion` also requires ffmpeg installed by your normal package manager. `npm run optimize:world` rebuilds runtime WebP from preserved PNG source.

## Workflow
Create a feature branch for each change, run checks, playtest and review the diff before merging. Keep scope manageable; use skill-routes.md to select Game Studios skills. All skill source commits are pinned in skill-installation.lock.json.

The original Site remains separate from GitHub. The retained .openai/hosting.json identifies its existing owner-private deployment. Pushing to GitHub does not automatically update Sites, enable Pages or make the game public. Use the Sites publishing workflow when a deployment is wanted; never put write credentials in a file or Git remote URL.

## Scope and rights
This is a noncommercial Warriors fan project, not an official game. Do not assume upstream MIT tooling licenses also license the Warriors IP or all artwork. Read THIRD_PARTY_NOTICES.md before public release.

## GitHub clone
After repository publication, clone `MinhNNHE176776/Warriors`, run `npm ci`, then `npm run dev`. The main branch is the imported baseline; use feature branches/pull requests for later iterations. No branch protection, collaborator invitation, paid service or public publishing is enabled by this import.

### Visual and browser regression gates

`npm test` runs both the game VM assertions and real Canvas pixel integrity checks. `npm run test:visual` only runs the pixel gate; it is not browser testing. `npm run test:browser` launches Chromium via Playwright, exercises PC keyboard/mouse UI and window resize and saves screenshots/reports under test-results. The GitHub Actions browser job installs Chromium on the CI runner and publishes a seven-day browser-qa artifact. Physical-device performance and human game-feel testing are separate.

On the managed Cloud host use the documented Sites preview workflow; do not improvise a browser/server route when its relay fails. The CI browser job is a normal repository test runner, independent of that Cloud preview. The local dev server honors --host/--port for the test runner.

Art sources stay unchanged. `npm run prepare:characters` deterministically strips disconnected atlas-cell bleed into clean runtime PNGs. `npm run optimize:world` prepares WebP environment assets and fixed-scale material crops. Runtime character deformation uses a shared skin mesh, not independently clipped sprite pieces. The ground/map share a world layout and fixed-scale textures; don't enlarge an overview illustration to enlarge the playable world.
