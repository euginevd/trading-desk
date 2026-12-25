# 0070. My agents

**Status:** Accepted, 16 November 2026

## Decision

My agents.

Agents are named by purpose, not as people, and each is one Markdown file in `local/agents/<name>.md` (git-ignored), after Claude Code's subagent files: a title, a line on what it does, header bullets (Purpose, Model with effort, Autonomy, Reads, Sends, Cost, Coins), then sections for its schedule, method, Always, Never and output. The desk only reads the files, as with profile.md (decision 61), and counts a new version whenever a file's contents change. The Profile's Trading agent tab becomes My agents: a sentence (how many agents, how many switched on, the next job), a week rota with one row per agent, a dot at each time it wakes and a now line through every row, so ten agents still read at a glance; opening a row shows its facts, its week in words and a button to read the file. The first agent is `dca-agent`, which runs the Weekly DCA (TODO 10): Opus 5.5 at high effort, proposing only; US High-impact events come from Forex Factory's weekly feed, fetched by the desk, and the fill odds of each limit are worked out by the desk from price history, never by the model. No agent runs on its own yet; each row says "Not running yet". The trading agent (trade.md) still runs Analyse on Trade but leaves the Profile.

## Rationale

The owner's request of 16 Nov 2026, "complete rewrite of my trading agent page under profile to show only dca agent… I'll keep adding agents here, at least 10".

## Alternatives

- Decision 60's single trading agent and decision 59's named personas.
