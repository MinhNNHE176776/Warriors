# ThunderClan forest camp — level and rig brief

Latest user request: add story-based camp structures, rigs for structures/characters/map, and painterly map art matching the fur-painted cast.

Reference for original forest camp: https://warriorcats.com/content/article/the-forest-map-thunderclan . The source describes Highrock/leader cave, fern medicine tunnel, nursery bramble bush, apprentice ferns beside a stump, warrior bush and gorse entrance. This game uses an original traversable layout inspired by those landmarks, not an exact reproduction of an official illustration. The elder shelter and fresh-kill placement are game staging choices.

Ground: soft hand-painted sandy ravine clearing, moss, fern glades and western stream. All tall props remain separate layers with collision footprints; no buildings baked into the ground texture.

Eight physical props / nine usable places: Highrock plus the leader's den at its base; medicine den; nursery; warriors' den; apprentices' den; elders' shelter; fresh-kill pile; gorse entrance. Keep the camp's center unobstructed and entrances accessible on foot.

Rig: static rock/log body, independently swaying foliage/canopy layers, hanging lichen and herb details, persistent ground shadows, approach/interaction anchors, depth sorting and occluder fading. World time pauses in menus. River highlights, pollen and leaf motion share that world time. Character rig inspection displays actual sampled joint locations; rig view also shows map/prop collision footprints and anchors.

Actions: heal/donate herbs at medicine den, recover stamina at apprentice nest, training with limited guard charges at warrior den, one-time nursery/elder care, deposit/eat fresh-kill, gather clan at Highrock and route toward the hunt from the gorse entrance. Save camp stocks, visits and reward guards in localStorage without losing the existing story.

Navigation: bounded collision-safe path finding to structure approaches; visible walking route, never a teleport. Map markers/list for each place; player retains keyboard/touch control. No new campaign or large interior level is claimed.
