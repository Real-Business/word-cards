---
name: node-webstorage-in-tests
description: Why vite.config.ts passes --no-experimental-webstorage to test workers, and that @types/node is not installed
metadata:
  type: project
---

Node 26 has its own `localStorage` global (undefined without `--localstorage-file`). Vitest's jsdom environment does not overwrite it, so tests saw `undefined`. Fixed in `vite.config.ts` with `test.execArgv`, guarded by `process.allowedNodeEnvironmentFlags`.

**Why:** plain `npm test` must work on Windows and CI with no environment variable.

**How to apply:** keep the guard. `@types/node` is not installed (as of 2026-12-25), so Node globals in the config need a local `declare`, or product-lead's OK to add the package.
