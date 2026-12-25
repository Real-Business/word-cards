// guard.mjs: a PreToolUse hook. Claude Code runs it before every Bash command.
// It reads the planned command (JSON on stdin). Exit code 2 = block, and the
// message on stderr goes back to the agent. Exit code 0 = allow.
// This is code, not a prompt: the model cannot talk its way past it.
import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8"));
const cmd = String(input?.tool_input?.command ?? "");

const rules = [
  [/git\s+push\b.*(--force|\s-f\b|--force-with-lease)/, "force-push rewrites shared history"],
  [/git\s+push\b.*\b(main|master)\b/, "never push straight to main: open a pull request"],
  [/git\s+reset\s+--hard/, "reset --hard destroys uncommitted work"],
  [/git\s+(clean\s+-[a-z]*f|branch\s+-D|checkout\s+\.|restore\s+\.)/, "this deletes work without a way back"],
  [/\brm\s+-[a-z]*r[a-z]*f|\brm\s+-[a-z]*f[a-z]*r/, "recursive delete is blocked; ask the human"],
  [/(curl|wget|iwr|Invoke-WebRequest)[^|]*\|\s*(sh|bash|zsh|pwsh|powershell|iex)/i, "never run a script straight from the internet"],
  [/(^|[\s;&|])(cat|type|more|less|head|tail|grep|rg|sed|awk|cp|mv|base64|xxd)\b[^\n]*\.env\b/, ".env files hold secrets: never read or copy them"],
  [/(^|[\s;&|])(printenv|env|set)\s*($|[;&|])/, "printing environment variables can leak secrets"],
  [/\bgh\s+(secret|auth\s+token|repo\s+delete)\b/, "secrets, tokens and repo deletion are for the human only"],
  [/\bnpm\s+publish\b/, "publishing packages is for the human only"],
  [/--no-verify\b/, "skipping git checks is not allowed"],
];

for (const [pattern, why] of rules) {
  if (pattern.test(cmd)) {
    console.error(`BLOCKED by guard.mjs: ${why}. Command: ${cmd}`);
    process.exit(2);
  }
}
process.exit(0);
