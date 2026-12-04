---
name: setup
description: Finish installing skill-router on this account - add the "🔧 Skill …" line to the status line and create the personal routes file. Use when the user runs /skill-router:setup or asks to set up the skill-router status line or routes.
disable-model-invocation: true
---

# skill-router setup

The plugin's hooks already work once it is enabled. This skill does the two
parts a plugin cannot do by itself. Confirm each change with the user before
writing.

Config dir = `$CLAUDE_CONFIG_DIR` if set, else `~/.claude`.

## 1. Status line

1. Copy `${CLAUDE_PLUGIN_ROOT}/scripts/statusline.js` to
   `<config>/skill-router-statusline.js` (a stable path; the plugin cache path
   changes on every update).
2. Read `<config>/settings.json`.
   - **No `statusLine`**: set
     `{"type": "command", "command": "node \"<config>/skill-router-statusline.js\""}`.
   - **Existing `statusLine.command`** (and it does not already mention
     `skill-router-statusline`): wrap it so both show, our line first:
     `node "<config>/skill-router-statusline.js" "<old command>"`. Escape the
     old command's inner double quotes as `\"` inside the argument, and the
     JSON escaping on top of that.
3. Validate: `settings.json` still parses, and
   `echo '{"session_id":"x"}' | <new command>` prints the old status line with
   no error.

## 2. Personal routes (optional)

If `<config>/skill-routes.md` does not exist, show the user
`${CLAUDE_PLUGIN_ROOT}/skill-routes.example.md`, ask which lines fit this
account's skills, and write only those. Keep it short: it is injected on every
prompt.

## Report

What changed, the validation output, and: "Mở phiên mới để hook có hiệu lực."
