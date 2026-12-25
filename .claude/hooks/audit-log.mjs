// audit-log.mjs: a PostToolUse hook. After each Bash, Edit, Write or WebFetch call
// it appends one line to .claude/audit.log: time, agent, tool, and what was done.
// This is tracing: later you can see exactly what every agent did.
import { readFileSync, appendFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const input = JSON.parse(readFileSync(0, "utf8"));
const dir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const t = input.tool_input || {};
const what = t.command || t.file_path || t.url || "";
const agent = input.agent_type || input.agent_name || "main";
const line = `${new Date().toISOString()}\t${agent}\t${input.tool_name}\t${String(what).replace(/\s+/g, " ").slice(0, 300)}\n`;
mkdirSync(join(dir, ".claude"), { recursive: true });
appendFileSync(join(dir, ".claude", "audit.log"), line);
process.exit(0);
