// Records skills/MCP servers used this turn, for the statusline.
// PostToolUse: Skill tool, Read of a SKILL.md, mcp__* tools. UserPromptSubmit: a typed /skill.
const fs = require("fs"), path = require("path"), os = require("os");
const CONFIG = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), ".claude");
const STATE = path.join(CONFIG, "state");

const stateFile = sessionId => path.join(STATE, `skills-${sessionId}.txt`);

function nameFor(e) {
  if (e.tool_name === "Skill") return (e.tool_input && e.tool_input.skill) || "";
  if (e.tool_name === "Read") {
    const p = String((e.tool_input && e.tool_input.file_path) || "").split(path.sep).join("/").replace(/\\/g, "/");
    const m = p.match(/skills\/([^/]+)\/SKILL\.md$/i);
    return m ? m[1] : "";
  }
  if (e.tool_name && e.tool_name.startsWith("mcp__"))
    return e.tool_name.split("__")[1].replace(/^claude_ai_/, "").replace(/_/g, " ") + " (MCP)";
  if (e.hook_event_name === "UserPromptSubmit") {
    const m = String(e.prompt || "").match(/^\s*\/([\w:-]+)/);
    if (m && (m[1].includes(":") || fs.existsSync(path.join(CONFIG, "skills", m[1])))) return m[1];
  }
  return "";
}

function record(e) {
  const name = nameFor(e);
  if (!name || !e.session_id) return;
  fs.mkdirSync(STATE, { recursive: true });
  const file = stateFile(e.session_id);
  const used = fs.existsSync(file) ? fs.readFileSync(file, "utf8").split("\n").filter(Boolean) : [];
  if (!used.includes(name)) fs.writeFileSync(file, [...used, name].join("\n"));
}

function reset(sessionId) {
  if (!sessionId) return;
  fs.mkdirSync(STATE, { recursive: true });
  fs.writeFileSync(stateFile(sessionId), "");
}

function used(sessionId) {
  const file = sessionId && stateFile(sessionId);
  return file && fs.existsSync(file) ? fs.readFileSync(file, "utf8").split("\n").filter(Boolean) : [];
}

module.exports = { CONFIG, record, reset, used };

if (require.main === module) {
  let raw = "";
  process.stdin.on("data", d => (raw += d)).on("end", () => { try { record(JSON.parse(raw)); } catch {} });
}
