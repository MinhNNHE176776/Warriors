# Painted Character & Evolution Asset Specs

Art direction: `design/game-brief.md` Label; latest user reference supersedes the earlier vector/costume direction.
Mode: Game Studios asset-spec, solo; no independent art-director/technical-artist sign-off.

## ASSET-011 — Hero evolution atlas
- File: `dist/assets/fire-evolution.png`, RGBA PNG, 2172 × 724, four columns.
- New artwork generated with image_gen from the user's latest reference, followed by transparent-background cleanup. Source originals retained in `/workspace/generated_images/`.
- Four forms: Rusty (small, young, short ruff), Firepaw (lean adolescent), Fireheart (athletic adult) and Firestar (broad mature mane/ruff and thick tail). Orange tabby stripes, cream fur and green eyes remain consistent.
- No collar, costume, weapon, human skin or human face.
- The current story follows Firepaw. The four forms are art/animation previews, not a claim that the current chapter implements four campaigns or automatic aging.

## ASSET-012 — Supporting cast atlas
- File: `dist/assets/forest-cast.png`, RGBA PNG, 2172 × 724, five columns.
- Graypaw/Graystripe design: stocky gray tabby, dark crest, pale ruff, yellow eyes and friendly expression.
- Bluestar: blue-gray, long elegant ruff, cyan eyes, composed expression.
- Yellowfang: shaggy old gray/brown, yellow eyes, gruff face and stoop.
- Sandstorm: slender sandy tabby, green eyes, alert confident expression.
- Tigerclaw: massive brown/black tabby, amber eyes, heavy mane and imposing brow.
- Newly generated in the same soft painted-fur style. All characters fully furred without clothing.

## ASSET-013 — Painted cutout rig
- File: `dist/painted-art.js`.
- Retain source atlases unchanged. Canvas runtime clips head/neck, chest/pelvis, segmented arms/legs and tail using per-model source landmarks and bounds, then rotates them with the existing motion state sampler.
- Clip cell edges to exclude fragments from adjacent atlas figures. Overlapping segment roots are covered by chest/ruff layers. Idle uses the intact full silhouette with gentle breathing motion, preserving fine fur detail.
- Jump height and shadow are separate; action contact timing remains game logic. Walk, run, stalk, jump, pounce, attack and hurt use different joint poses.
- Cutout deformation is a prototype; extreme poses can show seams or stretch. It is not a frame-by-frame hand-drawn animation set.

## ASSET-014 — Life-stage workshop controls
- Four labeled buttons when Firepaw is selected; preview changes artwork, scale and portrait.
- All four forms can use all eight motion clips; playback, phase scrub and direction toggle remain.
- The story protagonist and saved story state do not change when previewing another life stage.
- Wait for both runtime atlases to load before enabling the initial start/workshop controls; refresh portraits when loading finishes.

## Verification
Retain `fire-evolution-board.png`, `anthro-character-board.png`, `anthro-motions.gif` and scene exports under `production/qa/evidence/`. These are actual artwork/rig exports, not browser screenshots. Browser UI/playthrough remains NOT ASSESSED due to the previously documented environment restrictions.
