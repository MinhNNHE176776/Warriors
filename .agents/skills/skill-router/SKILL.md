---
name: skill-router
description: Route requests to installed skills before implementation, announce the selected skills, and record actual usage. Codex workspace adapter for duckop102/skill-router.
---

# Skill Router — Codex adapter

Upstream: https://github.com/duckop102/skill-router
Original scripts and setup: `../../../tools/skill-router-upstream/` relative to this directory.
This adapter does not register Claude Code hooks or claim a Codex status line integration.

1. Before work, match the full request and current project state against available skills/MCP tools. Read `skill-routes.md` and the selected upstream SKILL.md before applying it.
2. Prefer the skill for the actual task, rather than matching only keywords. For an existing game diagnose or adopt it; do not start a new prototype without need.
3. Announce actual usage using `🔧 Dùng: <skill names> — <purpose>`. Do not claim skills merely installed as used.
4. Read only applicable references. Resolve engine/code root and workflow tier from project.yaml.
5. If an essential decision is missing, ask concisely and continue independent work. Existing user decisions and higher-priority host instructions remain authoritative.
6. Record actual application and its concrete output in `production/skill-usage.md`. When a better installed skill was missed, identify it honestly.
7. Never treat missing execution or screenshots as a pass. Native hooks and status line only work inside Claude Code; in Codex this routing is instruction-driven via the repository AGENTS.md.
