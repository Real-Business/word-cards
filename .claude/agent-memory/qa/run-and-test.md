---
name: run-and-test
description: How to run, test and check the word-cards app, and local pitfalls (port 5173, Node 26)
metadata:
  type: project
---

`npm test`, `npm run typecheck`, `npm run build`, `npm run dev` (see RUNNING.md).

**Why:** on this machine port 5173 was held by a server from another folder (seen 2026-12-25), so Vite moved to 5174.
**How to apply:** use the address our server prints, confirm the PID's command line points to this folder, and stop only that PID (`taskkill //PID n //T //F`).

To reproduce test behaviour without the project config: `npx vitest run --root <project> --config <scratch>/empty.mjs` (file with `export default {}`). On Node 26 the App tests failed that way before the execArgv fix in vite.config.ts.

Vite refuses a second `npm run dev` for this folder and prints the running server's address and PID; use that server.

Real browser check works without packages (2026-12-25): Chrome is installed; run it with `--headless=new --remote-debugging-port=<n> --user-data-dir=<scratch>` and drive it from a Node script (global WebSocket, DevTools Protocol). End the script with `process.exit()`, otherwise it hangs. For Python helpers use `python -I -X utf8` (Armenian text crashes cp1252 output).

No WSL, Docker or second Node version was available, so Linux and older Node could not be run locally.
