# Warriors development instructions

This is an existing playable static Canvas game. The runtime source is `dist/`, configured by `project.yaml`. Preserve the user's established direction: Vietnamese, soft painted fully furred anthropomorphic characters, four hero art stages, animated camp structures and a matching 2.5D forest.

Before work, read `skill-routes.md` and `.agents/skills/skill-router/SKILL.md`. Select the applicable skill/tool and read its SKILL.md. Game Studios' original skills and references are in `.claude/skills/`. Announce actual skill usage and record concrete outputs in `production/skill-usage.md`. Do not apply every installed skill. Claude-specific hooks and status line are not automatically active in Codex. `.agents/skills` includes relative symlinks; `.claude/skills` is the canonical cross-platform copy.

Use current user authorization and host instructions. Do not ask again for already authorized routine work. No subagent pipeline unless explicitly requested or required by a selected skill.

Run `npm run check` and `npm test` after relevant changes. Node VM tests and Canvas artwork exports are not a browser playtest. Keep that distinction in reports. Review `production/session-state/active.md` on resume; old /workspace paths in historical notes refer to the original Cloud host, not this checkout.

Keep credentials out of source and Git config. `.openai/hosting.json` retains the original private Site identity; its presence does not configure a GitHub deployment. Do not change audience, auto-publish to GitHub Pages or replace remotes without task authorization.
