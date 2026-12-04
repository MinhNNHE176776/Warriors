# Warriors smoke scope

Source: user regressions reported 2026-12-04 (broken exteriors/rigs, crowded map) and existing playable Chapter I. Minimal workflow has no sprint/story files. This is a concrete game checklist, not a generated plan for zero stories.

1. Start game and load every runtime image with no local 404/JS exception. Chapter I dialogue advances through Bluestar.
2. Exterior silhouettes of all eight camp props stay intact when an actor approaches. Contact does not punch holes in roofs or fade whole buildings.
3. Walk through all seven doors using W, use E for camp services, close card, walk back out using S. Coordinates stay continuous, control is not paused on entry. Gorse also passes through the back.
4. Character body/arms/tail stay connected across nine painted models/hero ages, eight motion states and sampled phases. Grounded states contact the floor.
5. All 28 projected pairs of camp props remain separate. Terrain uses fixed-size textures, not a stretched world illustration.
6. Actual map buttons navigate to both painted summits. Jump lands on the supporting elevation. Save/reload resumes there. Cliffs and shelter walls block invalid movement.
7. Workshop selects all six cast members, four hero ages and all eight states without JS errors.
8. Emulated phone: start/dialogue, on-screen movement pointer, touch jump, camp map within viewport. This is not a physical-device performance test.
9. Existing chapter progression, combat/hunting timing, inventory/stocks/reward guards, old-save migration remain covered by the Node VM regression suite.

Commands: `npm run check`, `npm test`, `npm run test:browser` (Chromium on CI). `tests/visual/render-integrity.cjs` executes the actual Canvas renderer; `tests/browser/game.spec.cjs` controls Chromium and saves real browser screenshots. Static artwork exports are separately labeled.
