# 0062. Profile page

**Status:** Accepted, 16 November 2026

## Decision

profile.md v2 is the Profile, word for word, and the Profile page is a motivation page of four widgets; the command bar changes the file through a diff and Accept.

The owner's own Markdown (a header, numbered sections such as "## 2. Goals" and "### 5.2 Weekly DCA", numbered items, an appendix) is stored with each version under `markdown` and given to agents unchanged except the date of birth, which becomes an age. The desk reads its figures from the file's own lines (the emergency fund's "~A$30K of A$50K", the floor after "of", the weekly amounts, the split, the BTC target, the rules) and derives from them the typed Profile that decision 58's checks read, so the pre-trade check, Analyse and the coach keep working; a line it can't read leaves that figure empty and that widget says so; a file without numbered sections, sections 2, 4 or 6, or a goal is refused and the last good version stays. The page: the version, History (each version's diff, and Restore as a new version), View profile.md (decision 61's reader, with the app's one US$/A$ rate), the line "Your plan. Every agent follows it.", the command bar, then the summary card, Road to US$1M, Stack to 1 BTC and Cash floor, worked out in code. The goal total is the TAO wallet, Binance and the emergency fund, never parked tax or super; On track compares it with a straight path from section 8's dated total through the milestones on section 2's Milestones line (kept in the file, so agents read them too) to the goal; Bought this week reads Binance's BTC fills since the latest DCA day; projections use today's price and section 5's amounts, and say so. The command bar asks Claude for exact edits to the file (each piece found once only), reads the edited file back, and queues it with a line diff and code's own summary; Accept saves a version, stamps the file's Version line and writes the file; Claude Code's edits to the file still become versions. The form route behind the old cards and Quotes (profile, coach, agents, Telegram) go; the planner refuses on a v2 profile, since it proposes typed sections.

## Rationale

The owner's prompt of 16 Nov 2026 (`local/updates/claude-code-prompt-profile-v2.md`).

## Alternatives

- Decision 61's read-only page with a placeholder strip, and decision 58's typed sections as the source.
