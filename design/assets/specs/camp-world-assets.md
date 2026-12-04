# Asset spec — level: ThunderClan camp (solo)
Art anchor: game-brief Label and existing painted-fur character atlases. No independent art-director/technical-artist review. User explicitly requested these structures, rigs and matching map art; setup/implementation proceeds within that scope.

- ASSET-015: forest-ground.png, RGB painted ground texture. Top-down diffuse ground plane, mapped to the world's 2.5D projection.
- ASSET-016: camp-structures.png, RGBA 4 × 2 atlas. Highrock/leader cave, medicine den, nursery, warrior shelter, apprentice shelter, elder hollow log, fresh-kill pile, gorse tunnel.
- ASSET-017: forest-flora.png, RGBA 3 × 2 atlas. Oak, birch, fern, hanging branch/lichen, reeds and yellow flowers.
- ASSET-018: world-art.js. Per-prop base, canopy/botanical layer, ground footprint, entrance point, interaction radius and motion pivots. Draw depth independently of screen position; stationary stone/logs do not bob.
- ASSET-019: rig inspector. Sampled character joints in the workshop; world footprints, ground contact and prop motion pivots; toggleable without changing game rules.
- ASSET-020: map/route overlay and camp cards. Same painted terrain, numbered location markers, structure list and collision-safe routes; no teleports. Interactions affect actual inventory/stocks/recovery.

Assets generated with image_gen from the existing runtime artwork as style anchor and copied to dist/assets. Original generation files retained. Runtime animation uses source clipping, transforms and procedural water/leaf details rather than modifying the original PNGs.

## Walk-in camp and elevation revision — 2026-12-04

Source: user's explicit request to enlarge all shelters, enter physically, plant all assets and climb stone assets; `design/levels/thunderclan-camp.md`.
Art direction: `design/game-brief.md` Label — no art bible. Soft painted woodland/fur is the brief anchor; no new palette or texture budget is claimed as an established art-bible constraint.
**art-director and technical-artist skipped — Solo mode:** specs derived in this session; technical constraints not independently validated. Reuse ASSET-015–020 and existing atlases, not duplicate IDs.

- **ASSET-016 / 018 update:** shelters 500–620 world units wide, 440–560 high (fresh-kill remains a pile); door clear width 135–167 versus roughly 70–90 for the character silhouette. Every shelter has a shared room ellipse, padded wall shell and doorway corridor. Gorse has two open ends. Coordinates stay continuous outdoors/indoors; no teleport and no modal on contact. A local roof section opens for an occupant or where a foreground canopy covers the player; the whole structure never fades away.
- **ASSET-017 / 018 update:** atlas crops use measured opaque bounds and substantial bottom rows (alpha >90). Camp contact rows: 420, 410, 402, 403, 393, 397, 379, 395 within atlas cells. Tree roots stay opaque and planted; only crowns reduce opacity when they obscure actors. Debug roots and crown pivots are visible with R.
- **ASSET-013 / 019 update:** character feet use visible atlas baselines (hero 683, cast 712); articulated support-foot correction grounds the lower foot in idle/walk/run/stalk/attack/hurt. Jump/pounce lift stays separate from floor height. Ground root and skeleton use the same correction.
- **ASSET-020 update:** map displays climbable footprints and has routes to both summits. A* samples every edge for walls and height differences, rather than treating elevated assets as flat obstacles. Old saves stranded in enlarged walls migrate to nearby safe ground.

### ASSET-021 — Painted den interiors

| Field | Value |
| --- | --- |
| Category | Environment texture atlas |
| Dimensions | 1536 × 1024, 3 columns × 2 rows, 512 × 512 cells |
| Format | Original RGB PNG retained; runtime WebP |
| Naming | den-interiors.png / den-interiors.webp, follows existing project names |
| Status | Generated and integrated; browser QA unverified |

Six original empty natural interiors: leader cave, medicine cave, bramble nursery, warrior den, fern/stump apprentice den and elder log. Warm sandy floors, moss nests along side walls, open central aisle, herbs in medicine den, no costumes or human furniture. Tile is clipped to the doorway/roof section and rendered below actors; exterior walls render above actors. The entrance reuses the branch-den tile.

Generation prompt: six equal tiles in a 3 × 2 atlas, softly painted gouache forest, elevated three-quarter camera, back wall upper 45%, floor lower 55%, roof/front removed, clear central aisle, moss beds on sides, herbs/lichen/bark details, warm dappled light, no people/animals/text. Existing camp atlas supplied as style reference. No further image edits.

### ASSET-022 — Climbable stone surfaces

| Field | Value |
| --- | --- |
| Category | Environment / collision / Canvas surface mesh |
| Dimensions | Highrock: ten 26 × 130 steps, rise 28 each; 245 × 150 summit at z=280. Ridge: 245 × 420, summit z=165, south ramp 260 long |
| Format | Runtime projected polygons, reusing the painted Highrock atlas as stone texture |
| Naming | highrock-step-0…9 / highrock-summit / forest-ridge |
| Status | Integrated; movement regression tests pass; browser QA unverified |

Top faces and side cliffs share geometry with height sampling. Stone texture and moss preserve the painted style. The original Highrock upper decorative stairs are cropped out; only the grounded cave base is retained, with visible upper steps supplied by the walkable mesh. Ground support, shadow, body root, camera, click picking and route edges use the same elevation. Discontinuities above 29 block walking, including drops off a summit. Only stairs and continuous ramp are traversable; jumping adds a visual/action arc above the current support rather than bypassing cliff walls.

Validation: actual runtime Canvas exports inspected for camp, medicine interior, summit and ridge; these are artwork exports, not browser screenshots. Logic tests cover physical entrance/exit, walls, both tunnel ends, real step-driven ascent/descent, elevated jump/save/resume and old saves. See `production/qa/walkable-camp-2026-12-04.md` for limitations.
