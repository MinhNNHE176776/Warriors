# Warriors — active context

User asked to install and apply https://github.com/donchitos/claude-code-game-studios and https://github.com/duckop102/skill-router after the first game had been built without them.

Both repos are preserved at `/workspace/skill-sources/`. Studio support files are installed in this project's `.claude/` and 78 upstream skill entrypoints exposed in `.agents/skills/`, plus the Codex router adapter and original router setup (80 total). `/workspace/AGENTS.md` routes future workspace work. Claude-specific hooks/statusline do not run automatically in Codex.

Applied: router rules and project-stage-detect. See `production/skill-usage.md` and `production/project-stage-report.md`. Original router scripts passed an isolated behavioral test; every skill entrypoint resolves. Node story-flow test passed. No browser playthrough claimed, no subagents spawned, no gameplay changes or redeployment in the installation turn.

Current game: `dist/`, static Canvas; original owner-private Site ID remains in `.openai/hosting.json`. Project workflow is minimal; automation is not changed from collaborative default. Follow higher-priority host instructions and existing user authorization.

## Latest: anthropomorphic rebuild
User requested full rebuild based on attached angular, cel-shaded feline expression chart, anthropomorphic bodies and clear idle/walk/run/jump/hunt/attack. Applied router + asset-spec solo using minimal brief anchor. Implemented 6 models/8 states in dist/characters.js, new gameplay action state machine and workshop in game.js, redesigned UI. Story flow kept, border encounter now Tigerclaw sparring. Keys: WASD, Shift, Space jump, C stalk, F attack/pounce, E interact, V workshop. Node story/action tests pass, actual Canvas art exports retained. Browser preview failed; file:// explicitly denied; do not circumvent. See production/qa/rebuild-2026-12-04.md. Publish current source to the original owner-private Site, using memory-only credentials.

## Latest steering supersedes vector style
User sent a four-age soft painted orange-tabby reference. Generated runtime PNG atlases (four hero ages and five supporting characters) with image_gen and integrated via `dist/painted-art.js`. Fully furred, no clothing. `characters.js` retains sampler/fallback; the loaded runtime uses the painted art. Workshop has Rusty/Firepaw/Fireheart/Firestar selectors. Story remains Firepaw. Latest specs: `design/assets/specs/painted-evolution-assets.md`. Tests/render exports rerun, browser QA limits unchanged. Must publish this newer painted revision after the earlier vector deployment.
