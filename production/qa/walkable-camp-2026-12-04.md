# Walkable camp / grounded rigs / elevation — 2026-12-04

User-requested fixes, implemented in the GitHub development checkout.

Root causes: prop-wide opacity was 0.28 whenever actors stood behind a landmark; collision consisted of flat ellipses; atlas-cell padding placed substantial building pixels 20–64 pixels above ground; no shared terrain height existed. Character baselines also ended below the actual visible feet.

Changes: enlarged shelters, physical room/corridor/wall geometry with no touch-triggered teleport or modal; roof/canopy section view retains structure sides; six painted den textures; gorse open both ends; alpha-measured ground crops; planted character support feet; roots/crown pivots; ten Highrock steps/summit and painted forest ridge/ramp; shared height for actors/shadows/camera/picking/navigation; cliff guards; map climb routes; safe old-save migration. Camp actions work from inside rooms.

## Verified
- `npm run check` and `npm test`: complete chapter progression, camp services/stocks/rewards, save/resume, timed combat/hunting and motion; added real step-based entry/exit for seven shelters, two-ended gorse, wall blocking, stair/ramp ascent/descent, elevated jump/landing/save/resume, cliff edges, all nine painted model/age support rigs over six grounded states/five phases, safe blocked-save migration.
- Actual Canvas runtime exports, inspected locally: camp overview, medicine interior, Highrock summit, ridge, structure board and map rig. Files in `production/qa/evidence/`. They are renderer artwork, not browser screenshots or DOM evidence.
- Alpha measurement of all 8 camp, 6 flora, 4 hero and 5 cast atlas cells. Contact rows and crop metadata are in world-art.js; foot calibration is in painted-art.js.

## Browser verification limit
Managed preview first failed because the developer server ignored supplied `--host`/`--port` options. Repaired the server to respect them, stopped preview, retried once. The concrete remaining failure is `relay could not open browser port 4173: timed out waiting for relay readiness`. Browser playtest is **UNVERIFIED**, not passed. No replacement browser/server path used. No smoke-check skill pass claimed.

The runtime is a 2.5D Canvas cutout/height-surface game. Cliff edges intentionally block walking/dropping, including during jump; it is not a general 3D rigid-body engine. Interiors are walkable local rooms, not separate campaign maps. Original art atlases retained alongside new interior source; generated images are original game assets based on the established style direction.
