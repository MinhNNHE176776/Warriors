# Warriors — active context

User asked to install and apply https://github.com/donchitos/claude-code-game-studios and https://github.com/duckop102/skill-router after the first game had been built without them.

Both repos are preserved at `/workspace/skill-sources/`. Studio support files are installed in this project's `.claude/` and 78 upstream skill entrypoints exposed in `.agents/skills/`, plus the Codex router adapter and original router setup (80 total). `/workspace/AGENTS.md` routes future workspace work. Claude-specific hooks/statusline do not run automatically in Codex.

Applied: router rules and project-stage-detect. See `production/skill-usage.md` and `production/project-stage-report.md`. Original router scripts passed an isolated behavioral test; every skill entrypoint resolves. Node story-flow test passed. No browser playthrough claimed, no subagents spawned, no gameplay changes or redeployment in the installation turn.

Current game: `dist/`, static Canvas; original owner-private Site ID remains in `.openai/hosting.json`. Project workflow is minimal; automation is not changed from collaborative default. Follow higher-priority host instructions and existing user authorization.

## Latest: anthropomorphic rebuild
User requested full rebuild based on attached angular, cel-shaded feline expression chart, anthropomorphic bodies and clear idle/walk/run/jump/hunt/attack. Applied router + asset-spec solo using minimal brief anchor. Implemented 6 models/8 states in dist/characters.js, new gameplay action state machine and workshop in game.js, redesigned UI. Story flow kept, border encounter now Tigerclaw sparring. Keys: WASD, Shift, Space jump, C stalk, F attack/pounce, E interact, V workshop. Node story/action tests pass, actual Canvas art exports retained. Browser preview failed; file:// explicitly denied; do not circumvent. See production/qa/rebuild-2026-12-04.md. Publish current source to the original owner-private Site, using memory-only credentials.

## Latest steering supersedes vector style
User sent a four-age soft painted orange-tabby reference. Generated runtime PNG atlases (four hero ages and five supporting characters) with image_gen and integrated via `dist/painted-art.js`. Fully furred, no clothing. `characters.js` retains sampler/fallback; the loaded runtime uses the painted art. Workshop has Rusty/Firepaw/Fireheart/Firestar selectors. Story remains Firepaw. Latest specs: `design/assets/specs/painted-evolution-assets.md`. Tests/render exports rerun, browser QA limits unchanged. Must publish this newer painted revision after the earlier vector deployment.

## Latest: physical camp and painted world
User requested story structures and rigs for structures/characters/map plus coherent map art. Integrated world-art.js, 3 runtime WebP environment assets (PNGs retained under assets/environment-sources), 8 physical props/9 named places, organic canopy/lichen wind and water glints. New map with structure list and actual A* walking routes; E opens real camp stock/recovery/training/care actions, all saved. R toggles world rig; workshop can display real sampled character bones; structure preview can play/pause/scrub wind and show pivot/footprint anchors. Existing story/action suite expanded and passes; actual Canvas camp exports retained. Browser UI not verified because prior managed preview relay remains unresolved; no local-file browser bypass attempted. Next: push/publish this source to original owner-private Site, preserving ID/audience; final link plus brief controls and test limit.

## GitHub development checkout
This is the GitHub-ready copy of the full existing game. Root instructions and skill routing are now repository-relative; older /workspace references above describe the original Cloud machine. The user requested importing all completed work into MinhNNHE176776's GitHub for future development and confirmed continuation after connecting GitHub. Default chosen visibility is private. See docs/GITHUB_IMPORT.md and docs/DEVELOPMENT.md. The original Sites checkout is separate; this task does not replace its remotes or change the live game's audience.

## Confirmed GitHub destination
User created and explicitly supplied https://github.com/MinhNNHE176776/Warriors . It is empty and public, with confirmed push/admin permission. Import there without changing visibility. Prepared source commit 4055871 preserves all earlier game history; original Sites checkout remains separate.

## Latest — walkable shelters and elevated terrain (2026-12-04)
Primary development checkout `/workspace/github-export/warriors-forest`, origin MinhNNHE176776/Warriors. Enlarged physical rooms/door corridors, no whole-prop opacity, six new den interior textures, calibrated opaque atlas ground contact, grounded support feet, tree root/crown rig, real ten-step Highrock summit (280) and ridge/south ramp (165). Height is shared by actors, shadows, camera, click picking, cliff checks and A*. M has summit route buttons; WASD enters/exits without a modal; E uses services inside. Old blocked saves migrate safely. Regression suite and renderer evidence expanded; managed preview relay still fails after fixing dev server argument handling. Browser playtest unverified. Skills: router, asset-spec solo, Cloud runtime, Sites; image_gen is a tool. No subagents or Claude hooks. See latest QA/spec/usage notes.
