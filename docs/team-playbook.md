## Team playbook (how the agents work together)

### The flow for one ticket
1. product-lead picks the next ticket that has no open blockers and writes a brief.
2. developer builds it test-first and reports.
3. qa checks it against the acceptance criteria. FAIL: back to developer with the bug report.
4. reviewer reads the change. CHANGES NEEDED: back to developer, then reviewer again.
5. devops commits (message: `ticket NN: <title>`), starts the app, and says how to see the result.
6. product-lead updates `.scratch/BOARD.md` and shows the human the result.
7. The human says OK. Only then the next ticket starts.

### Limits
- Max 2 rounds developer -> qa and 2 rounds developer -> reviewer per ticket. After that, stop and ask the human.
- One ticket at a time, unless the human asks for parallel work AND the tickets do not block each other AND they change different files.
- Every hand-off is written: a brief in, a report out. If it is not in a file or a report, it did not happen.

### Brief format (product-lead -> agent)
- Ticket: path to the ticket file
- Goal: one sentence
- Acceptance criteria: copied from the ticket
- Files that matter: paths
- Done means: what the report must show (tests green, PASS for every criterion, APPROVE, commit hash)

### Report format (agent -> product-lead)
- Result: DONE / PASS / FAIL / APPROVE / CHANGES NEEDED / BLOCKED
- Evidence: commands run and their output, or what was checked
- Changed files
- Open questions for the human

### Board
`.scratch/BOARD.md` has one line per ticket: `NN | title | todo / in progress / done | blocked by | last report`.
