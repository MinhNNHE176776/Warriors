# Warriors — asset/map repair smoke check

Date: 2026-12-04. Scope: PC only per the user's latest steering; existing Chapter I and reported asset/map regressions. Skill: Game Studios smoke-check, quick. Checklist source: `production/qa/smoke-tests.md`. Minimal workflow has no sprint/story plan; no plan for zero stories or full story-coverage claim is made.

## Initial finding: FAIL

The released predecessor passed logic tests while rendering broken art. Retained baseline evidence: `evidence/before-map-repair/`. Confirmed defects: arbitrary roof-hole cutouts; entire props changing silhouette near an actor; stretched transparent atlas pieces on rectangular stone faces; crowded projected building bounds; disconnected or discarded body/limb pixels in capsule cutouts; scaling the original ground overview magnified roots/leaves and put buildings over painted water.

Fixes: intact native-aspect exteriors; continuous coordinates with full interior scene and fixed room camera; 6400 × 5200 staged world; fixed-scale material ground/shared paths and river; original Highrock/new intact outcrop with annotated climb paths; connected skin mesh and cleaned atlas-cell bleed; clear approach space, spatial root collision and heap routes; revisioned save migration and cache tags.

## Environment / execution

- Web / buildless Canvas; Node 24; pinned @napi-rs/canvas 0.1.100 and Playwright 1.65.2.
- Project-coherence: 0 DIFFERS, 3 NOT CHECKED (no Web pinned engine reference, no Vite bundler in this buildless project, no Godot-style project file). These observations do not establish configuration completeness.
- `npm run check`: PASS.
- `bash .claude/scripts/test-run.sh web`: exit 0 / runner `other`. The helper cannot infer test count for this custom runner; counts below come from actual suite output.
- Native Cloud preview: relay readiness for port 4173 timed out. Existing private Site in Cloud Browser reached a sign-in wall. No credential entry, gate bypass, replacement preview server or browser installation on the Cloud host.
- Real UI testing runs in the repository's normal GitHub Actions Ubuntu job, launching local Chromium with the committed Playwright config and developer server. This is separate from the unavailable Cloud preview.

## Automated results

| Check | Result / evidence |
| --- | --- |
| Chapter, inventory, actions, camp, save migration | PASS — 417 VM assertions |
| Actual painted character pixels | PASS — 360 sampled model/state/phase renders; connected-body and visible support-foot assertions |
| Whole exterior art | PASS — 8 masks compared to intact source crops; 8 proximity invariance cases |
| Spacious projected layout | PASS — all 28 building pairs have zero projected rectangle overlap |
| Real Chromium PC | Final PC run recorded below; screenshots and structured results are browser evidence, not native artwork |

Pixel report snapshot: `evidence/render-integrity.json`; actual tests write ephemeral files under test-results, keeping source clean. Worst connected fraction 0.9848 includes the detached attack swipe effect; tolerance is 0.975. This checks substantial detached fragments, not subjective animation quality.

## Browser critical paths

1. Start game, load art, interact with Bluestar and advance the quest on PC; reject JS exceptions/local asset HTTP errors.
2. Real W/S input traverses all seven entrances/exits without a teleport/modal on contact. E opens services from inside; medicine's explicit conversation button preserves Yellowfang dialogue.
3. Actual map UI routes to both summits, then Space jump lands on the support. Save/page reload/continue preserves position and elevation.
4. Workshop UI selects six cast members, four hero ages and eight motion states.
5. PC keyboard running/energy/jump, mouse click-to-move, map navigation and 1280 × 720 window resizing, alongside the main 1440 × 900 viewport. Earlier phone-emulation checks are historical; phone optimization stopped at user request.

The first CI run exposed a test-harness error: the HUD parent has zero geometry because its children are fixed-position; the assertion now targets the visible portrait. The next run passed five cases and found E in medicine selected Yellowfang instead of room services. The product now prioritizes services inside and offers conversation explicitly. Screenshot review also found overlapping phone HUD/toast lanes; those are separated and stale messages cleared when a menu opens. Extending checks to start from camp exposed an isolated Highrock entry apron: zero paths from camp despite a passing near-base climb. Ground-level painted approach knots now connect both routes to open ground, with full movement assertions from camp to each summit. Failed and superseded runs are not reported as final passes.

## Visual inspection

Native runtime artwork reviewed separately: exterior/room contact sheet for all seven doors, original eight-prop board, map/rig, both paths and summits, 24 phase board and phone canvas framing. Key files: `evidence/interior-arrival-review.png`, `evidence/character-motion-phases.png`, `evidence/highrock-summit-artwork.png`, `evidence/ridge-artwork.png`. These are actual renderer exports, not browser screenshots. Real browser screenshots are identified in the final CI evidence section below.

## Limits

Quick run skips a full story-coverage scan and long-duration performance batch. A native CPU Canvas sample averaged 19.35 ms over 40 frames; this is not browser FPS or physical device performance. No human playtest/game-feel assessment, phone support, console/gamepad test, or long soak is claimed. The game remains painted 2.5D with annotated support surfaces, not a general 3D physics engine.

## Final CI evidence

**PASS — quick automated smoke scope.**

- Verified runtime commit: `0f467bdc87a3c07db71a713a558f8fd51712149c`.
- Successful GitHub Actions run: https://github.com/MinhNNHE176776/Warriors/actions/runs/47329407125 . Both game and browser jobs succeeded.
- Final PC browser result: **5 passed, 0 skipped, 0 unexpected failures, 0 flaky cases**. Chromium UI suite completed in 69.56 seconds.
- Browser evidence retained permanently at `evidence/browser-pc/`: startup, medicine exterior/interior, both summits, workshop, PC controls/map, 1280 × 720 screenshot and structured result JSON. These are real browser screenshots, separate from artwork exports.
- Reviewed PC 1440 × 900 and 1280 × 720 screenshots; controls and panels remain visible, exteriors intact, no stale notification over the map. Browser rejects local asset HTTP errors and uncaught JS exceptions.
- 417 VM assertions plus the pixel gate also passed in the same CI run.

The final release/evidence commit adds documentation and captured outputs only after this tested runtime. No human playtest or full performance/coverage verdict is substituted for this bounded automated result. Current focus is PC, as requested.
