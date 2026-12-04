> SUPERSEDED RENDERING NOTE: the latest soft-fur evolution reference replaces the vector/costume descriptions below. Current asset specs are `painted-evolution-assets.md`. Retain this file as the initial interpretation history; do not implement its clothing/vector rules in new artwork.

# Asset Specs — Character: Anthropomorphic cast

> Art direction: design/game-brief.md (Label) — no art bible
> Source: user's attached chart and direct rebuild instruction
> Mode: solo. art-director and technical-artist skipped; no independent technical/art sign-off.
> Color/shape/asset standards below implement the provided direction for this build; they are not approved Art Bible constraints.

## Shared production standard — ASSET-001
Procedural vector cutout rig, local height approximately 190 units, scalable to 2x device pixels. Canvas2D paths; no raster texture, external image dependency or emoji character art. Dark ink outlines ~2.5 local units, cel shadow panels, eye highlights, whiskers and angular tufts. Modular hips, knees, shoulders, elbows, head, hair, ears, scarf and tail. Foot contact shadow stays on the ground while the body jumps. A large face inset and an animation workshop expose details.

## Character models — ASSET-002 to ASSET-007
| ID | Character | Silhouette / face / personality |
| --- | --- | --- |
| 002 | Firepaw | orange flame fringe, green open eyes, cream muzzle, olive short scarf/tunic; slim eager stance and springy gait |
| 003 | Graypaw | stockier shoulders, charcoal sweeping fringe, yellow eyes, dark cheek stripes, burgundy neckerchief; relaxed grin and heavy bounce |
| 004 | Bluestar | tall pointed ears, asymmetric blue hair, cyan eyes, blue cloak, small star clasp; upright composure, slower breath and restrained motion |
| 005 | Yellowfang | shaggy olive gray hair, nicked ear, yellow eyes, healer shawl and herb satchel; stooped posture and skeptical expression |
| 006 | Sandstorm | pale golden fur, swept forelock, bright green eyes, red scarf, cheek flecks; narrow determined eyes and athletic pose |
| 007 | Tigerclaw | broad build, dark brown hair crest, amber eyes, forehead/cheek slashes, torn dark cape; forward lean, angular scowl and forceful attack |

## Animation contract — ASSET-008
| State | Pose/timing | Gameplay trigger |
| --- | --- | --- |
| idle | breathing chest/head, blinking, ear flick, tail sway; personality-specific tempo | no movement/action |
| walk | opposite arm/leg swing, visible knee bend, planted contacts, scarf follow | WASD/target walking |
| run | deeper forward lean, longer stride, airborne beat, scarf/tail trail | Shift or touch run toggle |
| jump | anticipatory compression → lift → tucked feet → descent → landing squash | Space / touch jump; 0.8s arc |
| stalk | bent knees, lower hips, head/arms forward, slow quiet steps | hold C / touch stalk toggle |
| pounce | crouched anticipation → horizontal stretch and leap → recovery | F near prey in hunt quest |
| attack | torso wind-up → alternate arm claw swipe → follow-through/recover | F / attack touch button |
| hurt | recoil, asymmetric arms, brief tint; interrupts locomotion | enemy hit |

Action clips do not simply change playback speed. One-shot clips lock new action inputs until recovery; a pounce rewards at contact time. No attack while paused or airborne. Workshop has play/pause and phase scrub. All six characters share a tested rig contract but retain model-specific proportions and animation amplitudes.

## ASSET-009 — Action VFX
Ink claw arcs, warm impact spokes, trailing dash marks and contact dust. Particle count bounded and lifetime explicit. Mark danger using shape/motion as well as color.

## ASSET-010 — Workshop UI
Large live full-body view, face portrait, cast selector, eight named animation controls, progress scrub, facing toggle and personality notes. No story-protagonist change when previewing another character.

## Generation prompt (if a later raster production pass is requested)
Full-body anthropomorphic feline forest adventurer, expressive angular feline muzzle and large eyes, distinct asymmetric hair tufts and long tail, strong charcoal ink outlines, limited warm cel palette, two flat shadow values, clean readable silhouette, uncluttered presentation; preserve the character traits in the table. Avoid human skin, generic human face, photorealism and blurred painterly facial features.
