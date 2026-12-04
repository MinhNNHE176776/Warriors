# Asset Manifest

Source: design/assets/specs/anthro-cast-assets.md

| ID | Asset | Format | Status |
| --- | --- | --- | --- |
| ASSET-001 | Shared articulated anthro rig | Canvas paths | Implemented — visual browser QA pending |
| ASSET-002 | Firepaw | Rig model | Implemented — visual browser QA pending |
| ASSET-003 | Graypaw | Rig model | Implemented — visual browser QA pending |
| ASSET-004 | Bluestar | Rig model | Implemented — visual browser QA pending |
| ASSET-005 | Yellowfang | Rig model | Implemented — visual browser QA pending |
| ASSET-006 | Sandstorm | Rig model | Implemented — visual browser QA pending |
| ASSET-007 | Tigerclaw | Rig model | Implemented — visual browser QA pending |
| ASSET-008 | Eight animation states | Procedural clips | Implemented — visual browser QA pending |
| ASSET-009 | Action VFX | Canvas paths | Implemented — visual browser QA pending |
| ASSET-010 | Character workshop | HTML + Canvas | Implemented — visual browser QA pending |

## Latest painted-fur revision (supersedes ASSET-001–007's vector/costume rendering)
| ID | Asset | Format | Status |
| --- | --- | --- | --- |
| ASSET-011 | Rusty / Firepaw / Fireheart / Firestar atlas | RGBA PNG, 2172 × 724 | Integrated |
| ASSET-012 | Five supporting character atlas | RGBA PNG, 2172 × 724 | Integrated |
| ASSET-013 | Painted articulated renderer | Canvas2D image cutouts | Integrated — browser QA pending |
| ASSET-014 | Four-life-stage workshop selector | HTML / Canvas | Integrated — browser QA pending |

## ThunderClan camp and painterly world
| ID | Asset | Runtime format | Status |
| --- | --- | --- | --- |
| ASSET-015 | Painted ground/paths/stream | forest-ground.webp | Integrated |
| ASSET-016 | Eight nature-made camp structures | camp-structures.webp, 4 × 2 atlas | Integrated |
| ASSET-017 | Oak/birch/fern/lichen/reeds/flowers | forest-flora.webp, 3 × 2 atlas | Integrated |
| ASSET-018 | Structure/environment rig and collision registry | world-art.js | Integrated |
| ASSET-019 | Real sampled character joint inspector | painted-art.js + workshop | Integrated |
| ASSET-020 | Painted map, camp actions, A* routes | game.js + world-art.js | Integrated |

Original PNGs are retained at assets/environment-sources; runtime WebP versions preserve alpha and dimensions. Solo author inspection and automated checks completed; browser UI verification is separate and is not implied by these statuses.

## Walk-in camp and climbable terrain
| ID | Asset | Runtime format | Status |
| --- | --- | --- | --- |
| ASSET-021 | Six painted den interiors | den-interiors.webp, 1536 × 1024, 3 × 2 | Integrated; browser QA unverified |
| ASSET-022 | Highrock stairs/summit and forest ridge/ramp | Textured Canvas surfaces sharing collision geometry | Movement/render checks passed; browser QA unverified |

ASSET-013 and ASSET-016–020 updated in place for planted feet, calibrated atlas ground contact, enlarged physical interiors, canopy section views, elevation-aware rendering, map and routes. See camp-world-assets.md for dimensions and movement rules. No art bible budget or independent art/technical review is claimed.

## Superseding asset integrity / expanded layout
| ID | Asset | Format | Status |
| --- | --- | --- | --- |
| ASSET-023 | Intact mossy forest outcrop | RGBA original + runtime WebP | Integrated with path traced onto painted stairs |
| ASSET-024 | Fixed-scale moss/earth/water materials | Packed source PNG + 3 runtime WebP textures | Integrated with shared world/map paths |

ASSET-013, 016, 018–022 revised: full silhouettes, continuous skin mesh, whole-room interior view, 6400 × 5200 layout, native-scale materials and UV-aligned climb paths. Previous roof-hole/box-mesh statuses do not describe current rendering. All originals retained. QA evidence includes native renderer pixel checks plus browser CI, identified separately.


## Lush forest reference revision (2026-12-04)

ASSET-017 and ASSET-024 revised with new original glade atlas/materials (same runtime filenames, sources retained). No copied reference assets.

| ID | Asset | Format | Status |
| --- | --- | --- | --- |
| ASSET-025 | Layered meadow, soft sunlight, low mist and fireflies | Canvas, using ASSET-017 sprites | Integrated; see camp-world-assets.md and release QA |

## Origin cast — original painted atlas

| ID | Asset | Format | Status |
| --- | --- | --- | --- |
| ASSET-026 | Smudge | RGBA atlas col0 | Integrated; see origin QA |
| ASSET-027 | Lionheart | RGBA atlas col1 | Integrated; see origin QA |
| ASSET-028 | Longtail | RGBA atlas col2 | Integrated; see origin QA |
| ASSET-029 | Ravenpaw | RGBA atlas col3 | Integrated; see origin QA |
| ASSET-030 | Dustpaw | RGBA atlas col4 | Integrated; see origin QA |
| ASSET-031 | Spottedleaf | RGBA atlas col5 | Integrated; see origin QA |

Spec: design/assets/specs/origin-cast-assets.md. ASSET-013/019 updated in place for rigid arms and actual joint inspection. Highest assigned ID031; historical entries remain, no duplicates created.
