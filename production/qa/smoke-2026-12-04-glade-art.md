# Lush forest art — PC smoke check

Date: 2026-12-04. Scope: supplied Lamp Keeper screenshot as style reference; new original woodland art in the existing Warriors game. Skills: skill-router, asset-spec solo, smoke-check quick --platform pc. Checklist source: `production/qa/smoke-tests.md`. No sprint/story coverage scan or independent specialist review.

## Change and visual checks

New generated oak, birch, tall oat grass, flowering shrub, fern and medicinal flowers; clean transparent atlas, measured source crops and base contacts. Cool moss / gray-khaki materials replace orange soil. Irregular feathered clearings, layered meadow, wind, nearby-actor transparency, soft gold sunlight, cool shade, faint mist and fireflies. Sprites are culled and small grass sprites cached in browser Canvas. The previous water crop repeated as visible rectangles; a continuous water fill removes those seams. Character rig, den geometry, world size, movement/collision and save schema retain their tested behavior.

The first generation retained a pale background; imagegen removed it before integration. Empty atlas corners verified alpha 0; composited gray-background inspection showed clean plant edges. No reference game's assets downloaded or imported. Runtime sources and generated originals retained in `assets/environment-sources/glade-*`.

Native renderer images: `evidence/glade-artwork/` (camp, medicine arrival and overview). They are artwork exports, not browser UI screenshots. Real Chromium screenshots: `evidence/glade-browser-pc/` from run [47334336604](https://github.com/MinhNNHE176776/Warriors/actions/runs/47334336604), runtime commit `d2bfa4657588bb29b3866c3cda3ee753bd81a477`. Later `658c043` changes only test instrumentation, so these screenshots represent the final runtime. Author inspected camp, medicine exterior/interior, Highrock summit and 1280 × 720 PC framing. Full ridge/workshop/map screenshots and structured results retained in the same evidence directory. No user-confirmed manual playthrough is claimed.

## Environment

Web / buildless Canvas, Node and pinned development dependencies. Project coherence: 0 DIFFERS, 3 NOT CHECKED (Web engine reference, Vite bundler, Godot-specific project checks); those are observations, not agreement. Cloud preview relay/sign-in limitations from the previous release remain; real browser verification runs through the existing repository GitHub Actions Chromium job. No browser installation or alternate preview server on the Cloud host.

## Automated results

- `npm run check`: PASS.
- `timeout 900 npm test`: PASS — 417 story/action/save/camp/elevation assertions; 360 actual character pixel poses, 8 intact exterior masks, 8 proximity-invariance cases, 28 projected structure-pair checks.
- Final CI [47334682518](https://github.com/MinhNNHE176776/Warriors/actions/runs/47334682518), head `658c0434ed7ed64ca73fab91e70b4649fd1cf819`: game and browser jobs PASS. All 5 Chromium PC cases passed, no skips/flaky/unexpected results. Exact committed runtime and test instrumentation verified together.
- PC cases: boot/art/Bluestar quest; real W/S through all seven doors and E services; both summit routes plus jump/save/reload; six cast/four ages/eight animations workshop; Shift/mouse/map and 1280 × 720 resize. Existing assertions reject JS exceptions and missing local assets.

## Superseded result

Run 47334101394 failed a doorway test at elders: total distance 289.9225 exceeded a 280-px bound. That bound depended on how long polling held W, rather than checking discontinuity. The replacement samples actual position every animation frame while traversing each door and requires every displacement <=7.01 px (175 px/s walking × .04-s simulation cap), with >3 observed samples. It preserves real keyboard/controller traversal and detects a teleport directly. Final CI passes this stronger continuity check. No product teleport was inferred merely from the earlier distance assertion.

## Verdict

PASS (quick — coverage scan and full performance Batch 3 not checked). Automated PC critical paths and author visual review passed. No browser FPS guarantee or user-confirmed manual QA is implied. Native CPU samples were exploratory, not browser FPS measurements. Mobile optimization/testing is outside this release's scope per user direction.
