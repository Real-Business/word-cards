---
name: windows-setup-notes
description: Setup problems on the Windows 11 machine - npm test fails on Node 26, port 5173 may be taken by another folder, git identity unset
metadata:
  type: project
---

Observed 2026-12-25 on the Windows 11 computer (Node 26.15.1, npm 11.21.3, git 2.56.1).

- `npm test` fails 3 tests in `src/App.test.tsx` (`localStorage` undefined): Node's built-in web storage hides jsdom's. In Git Bash, `NODE_OPTIONS=--no-experimental-webstorage npm test` passes 7/7.
  **Why:** environment problem, not an app bug. **How to apply:** a permanent fix in test config is a code change, so it needs product-lead's go-ahead.
- Port 5173 was held by a Vite server from another folder. Check the owner of the port before reporting an address; HTTP 200 there may be the other app.
- To leave the dev server running after the agent ends (worked 2026-12-25): PowerShell `Start-Process cmd.exe -ArgumentList '/c','npm run dev' -WorkingDirectory <project> -WindowStyle Hidden` with `-PassThru` for the PID and output redirected to the scratchpad. This project then got port 5174. Stop with `taskkill /PID <that pid> /T /F`.
- git `user.name` / `user.email` were not configured, so the first commit was not made.
