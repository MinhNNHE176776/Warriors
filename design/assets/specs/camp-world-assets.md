# Asset spec — level: ThunderClan camp (solo)
Art anchor: game-brief Label and existing painted-fur character atlases. No independent art-director/technical-artist review. User explicitly requested these structures, rigs and matching map art; setup/implementation proceeds within that scope.

- ASSET-015: forest-ground.png, RGB painted ground texture. Top-down diffuse ground plane, mapped to the world's 2.5D projection.
- ASSET-016: camp-structures.png, RGBA 4 × 2 atlas. Highrock/leader cave, medicine den, nursery, warrior shelter, apprentice shelter, elder hollow log, fresh-kill pile, gorse tunnel.
- ASSET-017: forest-flora.png, RGBA 3 × 2 atlas. Oak, birch, fern, hanging branch/lichen, reeds and yellow flowers.
- ASSET-018: world-art.js. Per-prop base, canopy/botanical layer, ground footprint, entrance point, interaction radius and motion pivots. Draw depth independently of screen position; stationary stone/logs do not bob.
- ASSET-019: rig inspector. Sampled character joints in the workshop; world footprints, ground contact and prop motion pivots; toggleable without changing game rules.
- ASSET-020: map/route overlay and camp cards. Same painted terrain, numbered location markers, structure list and collision-safe routes; no teleports. Interactions affect actual inventory/stocks/recovery.

Assets generated with image_gen from the existing runtime artwork as style anchor and copied to dist/assets. Original generation files retained. Runtime animation uses source clipping, transforms and procedural water/leaf details rather than modifying the original PNGs.
