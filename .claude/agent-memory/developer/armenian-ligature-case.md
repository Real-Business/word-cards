---
name: armenian-ligature-case
description: Upper/lower-casing Armenian words with the ligature և does not round-trip, so case-insensitive comparison can miss duplicates
metadata:
  type: project
---

In JavaScript `'և'.toUpperCase()` gives `ԵՒ`, which lowercases to `եւ`, not `և`. All-caps `ԲԱՐԵՎ` lowercases to `բարեվ`. So comparing with `toLowerCase()` does not match an all-caps spelling to `բարև`.

**Why:** found while building ticket 1 (issue #1, 2026-12-25). Left unchanged there and reported to product-lead as an open question.

**How to apply:** do not use `և` words in upper-case test data by accident. For any search or duplicate-check ticket, ask whether these spellings should match.
