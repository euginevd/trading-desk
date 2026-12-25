# 0059. Agent team

**Status:** Superseded by [0070](../0070-my-agents.md). Decided 15 November 2026

## Decision

The desk's agents are a team of five, each a person with a name, a job title and a remit: Morgan, Desk Coordinator, and four specialists who report to Morgan (Riley, Risk Officer; Quinn, Market Researcher; Kai, Technical Analyst; Ellis, Tax Specialist (AU)).

The Coordinator is the first stop: general questions, routing to the specialists and combining their views. The shape follows multi-agent trading research (an analyst team and a risk team under a manager, as in the TradingAgents framework) and the supervisor pattern for agent teams. Riley also writes the allocation review against the Profile. Replies stay placeholders until the agents are wired to Claude; the thread ids of the Coordinator, Risk Officer, Technical Analyst and Tax roles are kept.

## Rationale

The owner's request of 15 Nov 2026 for agents that read like a real desk.

## Alternatives

- Seven peer personas (decision 52).
