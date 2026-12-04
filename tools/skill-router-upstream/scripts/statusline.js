// Statusline: prints "🔧 Skill <names>" for skills/MCP used this turn (hidden when none).
// Self-contained so it can be copied out of the plugin cache.
// Usage: node statusline.js ["<existing statusline command>"]
//   With an argument, that command runs on the same stdin and its output follows our line.
const fs = require("fs"), path = require("path"), os = require("os");
const { execSync } = require("child_process");

const CONFIG = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), ".claude");
const rgb = (r, g, b) => `\x1b[38;2;${r};${g};${b}m`;
const RESET = "\x1b[0m";

let raw = "";
process.stdin.on("data", d => (raw += d)).on("end", () => {
  let sessionId = "";
  try { sessionId = JSON.parse(raw).session_id || ""; } catch {}
  let used = [];
  try {
    used = fs.readFileSync(path.join(CONFIG, "state", `skills-${sessionId}.txt`), "utf8").split("\n").filter(Boolean);
  } catch {}
  if (used.length) process.stdout.write(`🔧 ${rgb(250, 179, 135)}Skill${RESET} ${rgb(249, 226, 175)}${used.join(" · ")}${RESET}\n`);

  const inner = process.argv[2];
  if (inner) {
    try { process.stdout.write(execSync(inner, { input: raw, encoding: "utf8", stdio: ["pipe", "pipe", "ignore"] })); } catch {}
  }
});
