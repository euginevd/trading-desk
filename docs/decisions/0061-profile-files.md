# 0061. Profile files

**Status:** Accepted, 15 November 2026

Partly superseded by [0070](0070-my-agents.md) (trade.md).

## Decision

`local/profile.md` and `local/trade.md` are the source of truth, changed only through Claude Code; the desk reads them and shows them read-only.

On each request the desk compares each file with what it last read or wrote; a change that parses in the fixed shape becomes a new version (reason "Edited in the file"), so rule checks, history and Out of date marks follow the file, and one that doesn't parse leaves the last good version in force while the page names the problem. A missing file is written back from the version in force. The Profile page drops its editors, command bar, import, restore and tools: it shows Show Profile, a full-page reader rendering the file (a small renderer in the desk, no package: headings, labelled fields, lists, quotes, tables; React elements, never HTML), and the strip until the owner designs its dashboard. The Trading agent tab does the same for trade.md (renamed from agent.md at the owner's request). The API keeps its save routes for now; nothing on the desk calls them.

## Rationale

The owner's direction of 15 Nov 2026, "read only .md file", changed by prompting Claude Code.

## Alternatives

- Editing on the desk (decisions 58 and 60), which wrote the file from the database.
