/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// @types/node is not installed, so only the part of `process` used here is declared.
declare const process: { allowedNodeEnvironmentFlags: ReadonlySet<string> }

// Newer Node has its own `localStorage` global, which hides the jsdom one in tests.
// Turn it off in the test workers. Older Node does not know the flag, so check first.
const noNodeWebStorage = '--no-experimental-webstorage'

// base './' makes the built app work on localhost AND on GitHub Pages
// (https://<user>.github.io/<repo>/) without changes.
export default defineConfig({
  plugins: [react()],
  base: './',
  test: {
    execArgv: process.allowedNodeEnvironmentFlags.has(noNodeWebStorage)
      ? [noNodeWebStorage]
      : [],
  },
})
