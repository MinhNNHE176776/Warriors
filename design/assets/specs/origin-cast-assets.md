# Asset Specs — character: Origin cast and rigid arms

> Art direction: design/game-brief.md (Label) — no art bible. Anchored to the brief's one-line art direction; colour, shape and asset-standard rules here are proposals, not formal art-bible constraints.
> Source: user-requested anthropomorphic painted cats and design/gdd/origin-campaign.md.
> Review: solo; art-director and technical-artist skipped. No independent specialist validation claimed.

Soft painted fur, feline paws and muzzle, natural markings, no costume. Existing hero/cast art is retained; six original generated full-body cats add distinct silhouettes. Original alpha source retained at assets/character-sources/origin-cast-source.png. No reference-game asset copied.

| Asset ID | Character / personality | Runtime atlas column | Centre / planted feet (source px) |
| --- | --- | --- | --- |
| ASSET-026 | Smudge — black/white, red collar, friendly homebody | 0 | 264 / 207,321 |
| ASSET-027 | Lionheart — broad golden ruff, protective mentor | 1 | 263 / 198,328 |
| ASSET-028 | Longtail — narrow tabby, long tail, wary posture | 2 | 312 / 249,375 |
| ASSET-029 | Ravenpaw — small black cat, white chest, nervous | 3 | 257 / 201,313 |
| ASSET-030 | Dustpaw — sturdy brown tabby, competitive | 4 | 269 / 201,337 |
| ASSET-031 | Spottedleaf — warm tortoiseshell, composed healer | 5 | 257 / 202,312 |

All six: RGBA PNG, dist/assets/origin-cast-clean.png, 3072×768 horizontal strip, 512×768 cell. Preserve aspect ratio, true transparent background, native fur detail; foot baseline y712, shared neck217/shoulder270/hip482/knee588 before per-character overrides. Tool prepare-origin-cast.cjs retains extraction metadata; runtime anatomical calibration takes precedence over an alpha-centroid estimate (tails bias the centroid).

ASSET-013/019 revised in place: separate rigid upper arm and forearm source-texel masks with rotation/translation hierarchy, shoulder and elbow overlaps; no animated arm scaling and no arm weights on chest/head/tail/legs. Yellowfang, Smudge, Ravenpaw and Spottedleaf require authored silhouette contours because alpha runs merge into torso. Longtail needs occluded tail-root underpainting from its own visible fur at 1:1 size and coherent tail motion independent of the leg mesh. Runtime model-specific anchors are in painted-art.js and exposed by the rig inspector.

Required states: idle, walk, run, jump, stalk, pounce, attack, hurt. Attacks alternate two hands, with anticipation/contact/recovery; run accelerates and pitches the body forward. Gameplay raster LOD remains bounded and the large workshop renders live. Native pixel/geometry checks and actual Chromium UI evidence are separate, recorded in the QA report; generated atlas quality alone is not animation acceptance.
