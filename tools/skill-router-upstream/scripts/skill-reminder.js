// UserPromptSubmit hook: reset this turn's skill list, record a typed /skill, and inject the
// routing rules (plus the user's own routes from <config>/skill-routes.md, if present).
const fs = require("fs"), path = require("path");
const { CONFIG, record, reset } = require("./skill-tracker.js");

const RULES = [
  "Skill routing: before working, match this request against the available skills and MCP tools and invoke the best fit.",
  "- First line, only when a skill/MCP is used: **🔧 Dùng: `<skill/MCP>`** — <việc gì>, then a blank line. Write nothing when none is used.",
  "- Last line, only when a better skill existed for this request but was not invoked: **💡 Lần sau: gõ `/<skill>`** — <lý do ngắn>. Omit it otherwise.",
  "- Vague or large request → interview first (e.g. `grilling`) before building. Unsure which flow → suggest the closest skill by name."
].join("\n");

let raw = "";
process.stdin.on("data", d => (raw += d)).on("end", () => {
  try {
    const e = JSON.parse(raw);
    reset(e.session_id);
    record(e);
  } catch {}
  let routes = "";
  try { routes = fs.readFileSync(path.join(CONFIG, "skill-routes.md"), "utf8").trim(); } catch {}
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "UserPromptSubmit",
      additionalContext: routes ? `${RULES}\nUser routes:\n${routes}` : RULES
    }
  }));
});
