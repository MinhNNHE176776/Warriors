# ThunderClan forest camp — level and rig brief

Latest user request: add story-based camp structures, rigs for structures/characters/map, and painterly map art matching the fur-painted cast.

Reference for original forest camp: https://warriorcats.com/content/article/the-forest-map-thunderclan . The source describes Highrock/leader cave, fern medicine tunnel, nursery bramble bush, apprentice ferns beside a stump, warrior bush and gorse entrance. This game uses an original traversable layout inspired by those landmarks, not an exact reproduction of an official illustration. The elder shelter and fresh-kill placement are game staging choices.

Ground: soft hand-painted sandy ravine clearing, moss, fern glades and western stream. All tall props remain separate layers with collision footprints; no buildings baked into the ground texture.

Eight physical props / nine usable places: Highrock plus the leader's den at its base; medicine den; nursery; warriors' den; apprentices' den; elders' shelter; fresh-kill pile; gorse entrance. Keep the camp's center unobstructed and entrances accessible on foot.

Rig: static rock/log body, independently swaying foliage/canopy layers, hanging lichen and herb details, persistent ground shadows, approach/interaction anchors, depth sorting and occluder fading. World time pauses in menus. River highlights, pollen and leaf motion share that world time. Character rig inspection displays actual sampled joint locations; rig view also shows map/prop collision footprints and anchors.

Actions: heal/donate herbs at medicine den, recover stamina at apprentice nest, training with limited guard charges at warrior den, one-time nursery/elder care, deposit/eat fresh-kill, gather clan at Highrock and route toward the hunt from the gorse entrance. Save camp stocks, visits and reward guards in localStorage without losing the existing story.

Navigation: bounded collision-safe path finding to structure approaches; visible walking route, never a teleport. Map markers/list for each place; player retains keyboard/touch control. No new campaign or large interior level is claimed.

## Superseding walk-in revision
Shelters now have traversable floors in the same world, enlarged doorways and side/back walls. Moving through the doorway exposes the roof section; E is optional for service actions and never required to enter. Gorse is open at both ends. Whole-prop fading is removed; foreground foliage uses a local visibility section, trees keep their trunk/root layer.

Highrock has a western ten-step approach to a z=280 summit, and a northeastern ridge has a south ramp to z=165. Rendered stone surfaces, actor support, collision and route checks share the same geometry. Map buttons route to each summit. Existing campaign and save data are preserved; saves inside newly enlarged walls move to the nearest safe ground. This replaces the earlier flat-landmark-only scope above.

## Superseding spacious layout / asset repair
World: 6400 × 5200. Highrock (2700,2000), medicine (1200,2600), nursery (4100,2150), warriors (4200,3400), apprentices (2900,4400), elders (1300,4150), prey (2800,3200), gorse (4700,4600). Exterior image rectangles are spaced in the rendered 2.5D projection, including height, rather than only separating ground footprints. Trees leave approach/camera space around doors.

Exteriors render intact at native aspect; no arbitrary roof cuts or box-texture faces. Door crossing switches to a full room scene at the same coordinates, with fixed room camera, exit marker, real walls and optional E services. Climb paths follow the intact Highrock/new outcrop artwork; map shares their actual positions and routes. Fixed-scale material ground and shared paths replace stretching the original overview image. See latest asset spec and QA evidence.
