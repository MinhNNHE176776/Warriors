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

## Superseding asset-integrity repair and expanded world

The preceding mesh-box/roof-hole revision caused visible regressions and is superseded. Keep ASSET IDs stable; the user explicitly requested fixing broken art and widening the map.

- ASSET-016/018: every exterior is now one intact native-aspect atlas crop. No silhouette holes, no split bush layers, no Highrock upper-image truncation, no contact-triggered fade. Opaque content contact rows remain calibrated. Traversing a doorway selects a full interior view while retaining continuous world coordinates and control; it is not a modal or teleport. Interior camera stays anchored to the room so walking is visible. Side/back walls remain real collision.
- ASSET-013/019: cleaned runtime atlases remove disconnected neighboring-cell bleed without repainting or changing the original source. A single continuous skinned triangle mesh replaces independently clipped capsules, preventing discarded torso pixels and floating limb pieces. Shared vertices and full source sampling avoid visible grid seams. Ground support and displayed rig use the same skin mapping. Original atlases are retained. This remains 2D painted skin deformation, not a new frame-by-frame animation set.
- ASSET-020: world dimensions 6400 × 5200 (8.16× the former 2400 × 1700 area). Props, NPC homes, hunting/border/herb areas, routes and bounds are restaged. Projected exterior rectangles do not overlap. A* uses a binary heap and samples walls, tree roots and cliff edges; root collision is spatially indexed. Layout revision migrates old saves to camp while retaining chapter/inventory/stocks. Runtime URL version tags prevent mixed cached scripts/atlases.
- ASSET-021: existing six interior textures reused as whole backgrounds. No narrow stretched doorway texture patches.
- ASSET-022: old textured boxes are removed. Highrock remains its original intact painted sprite, with a walkable path annotated on actual stair pixels. Each UV/height knot maps to world coordinates using the same projection. The new original forest outcrop is also intact with a matching annotated path. Summit heights: 300 / 185. No unrelated atlas fragments stretched over cliff faces.
- ASSET-023: `forest-outcrop.png` source 1448 × 1086 RGBA, contact crop [13,106]..[1436,903], runtime WebP. One softly painted mossy terraced stone outcrop, no cave, broad visible diagonal approach and upper terrace. Generated with existing camp art as style reference.
- ASSET-024: `ground-materials.png`, 1774 × 887 two-swatch source; runtime `ground-moss.webp` / `ground-earth.webp`, each 512 × 512. Ground grain keeps a fixed world scale; paths, clearings and river are shared by world and map rendering. `ground-water.webp` is a material crop from the original painted stream. Original full-ground illustration remains as historical source, not the magnified world background.

Generation prompts are preserved in the chat; deterministic extraction/cleanup is in `tools/prepare-environment.cjs` and `tools/prepare-character-atlases.cjs`. Rebuild via `npm run optimize:world` and `npm run prepare:characters`. Art direction remains the brief's soft-painted woodland/fur label. No art-director/technical-artist review or new art-bible budget is claimed.

Visual QA now includes real pixel checks and a Chromium CI suite, not only logic and artwork exports. See production/qa/smoke-2026-12-04-map-repair.md and the linked CI run for final results.


## Lamp Keeper screenshot direction — 2026-12-04 (solo)

> Art direction: design/game-brief.md (Label) — no art bible. User's supplied forest screenshot extends the painted-character direction. Palette and dimensions below are session proposals, not an independently reviewed art bible.
> art-director and technical-artist skipped — solo; no independent technical review.

ASSET-017 revised: original generated `glade-flora.png`, 1536 × 1024 RGBA, 3 × 2 grid. Oak, birch, oat grass, flowering shrub, fern meadow and medicinal marigold. Fine painted leaf clusters, emerald/teal shadows, sage highlights; bottom contacts measured per tile. Background removed using imagegen, verified alpha zero in empty corners. Runtime `forest-flora.webp` preserves alpha. Existing tree root/collision positions retained.

ASSET-024 revised: original `glade-ground-materials.png`, 1774 × 887, two square materials exported to 512 × 512 WebP. Cool moss meadow and muted khaki/gray earth replace orange paths. Clearings use irregular feathered outlines; shared terrain/map topology stays intact.

### ASSET-025 — Layered meadow and woodland atmosphere

| Field | Value |
| --- | --- |
| Category | Environment / VFX |
| Format | Canvas sprites, gradients and deterministic placement |
| Runtime | world-art.js; no extra network dependency |
| Ground scale | grass 45–88 world px high, shrub 42–82; visibility culling |
| Brief anchor | Painted fur and natural forest; reference adds lush grass, deep green shade, soft gold light |

Visual: grass/fern/shrub cards sort by world ground Y with actors and trees. Wind shear and proximity transparency preserve readability; doors, rivers and climb surfaces excluded. Soft radial elongated sunlight replaces hard beam polygons. Cool vignette, faint low mist and world-anchored fireflies provide depth. No solid grass collision; no change to save format or physics.

Generation prompt: original 3 × 2 isolated woodland sprite atlas, fine painterly pixel-brush leaves, emerald/sage, mossy teal shadows, yellow-green upper-left highlights; oak, birch, oat grass, flowering shrub, fern meadow, medicinal flowers. Transparent alpha, no frames, text, buildings or character. Ground: two seamless top-down square swatches, fine emerald moss and muted gray/khaki woodland soil, uniform lighting, no orange sand, no large objects.

Status: integrated; PC browser regression and visual evidence recorded separately in the release QA report. This is new generated art inspired by the supplied screenshot; no Lamp Keeper game files were imported.
