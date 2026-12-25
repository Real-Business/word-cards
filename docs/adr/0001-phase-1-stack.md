# 0001. Phase 1 stack

Status: accepted (same for the whole class)

## Decision
- Phase 1 is a web app: Vite + React + TypeScript.
- Tests: Vitest.
- Data is kept in the browser (localStorage). No server, no database.
- The app runs only on the owner's computer (localhost).

## Why
- Easy to start with one command, easy to test.
- Nothing is open to the internet, so there is nothing to attack from outside.
- Easy to publish in lesson 3.

## Cost
- Data lives only in this browser on this computer. A shared database is phase 2.
