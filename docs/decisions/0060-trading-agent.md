# 0060. Trading agent

**Status:** Accepted, 15 November 2026

## Decision

The owner's trading agent is a person with its own typed, versioned profile, and Analyse runs one coin as steps, each on its own model, ending in an order the owner uses, edits or dismisses; the Trade page is rebuilt around it.

The agent profile (name, style, focus, a brief in the owner's words, always and never lists, steps with their models, a confidence floor, autonomy) is saved as versions like the Profile's, with compare, restore and `local/trade.md`; it never repeats or loosens a Profile rule, and its free text (brief, always, never) goes in the message as the owner's words, never in the system prompt, under fixed rules kept in code. The steps: a brief in code; macro and events (Quinn, web search, at most 3); technicals (Kai); plan fit and tax (Ellis); bull against bear, off by default; risk (Riley, with the room under every set rule worked out in code); the decision (the agent, through the plan's schema and checks). Specialists default to Haiku 5.5, the decision to Opus 5.5. The desk drives the run one step per request, so each step shows as it lands and no thread outlives a request; one request holds a run at a time, so a step is never paid for twice; a run left over 10 minutes stops rather than spend on stale prices, and the desk only continues a paused run when the owner presses Continue; the cap is checked before each step and a stopped run says why. The ticket is sized in code (a buy: the per-trade size, else a tenth of the cash, clipped to the room; a sell: from the coin free on Binance) and only fills the order form, where the confirm and the pre-trade check still apply. Each run is stamped with the agent and Profile versions and shows Out of date once either moves on. Autonomy is Advise or Propose; Auto shows locked, since spec 10 says the AI never acts and spec 11 rules out an agent that runs strategies: it needs its own decision.

## Rationale

The owner's request of 15 Nov 2026 for an AI-first Trade page and an agent that works like a person, following the agent-version pattern of Anthropic's Managed Agents and the analyst, researcher, trader and risk stages of TradingAgents.

## Alternatives

- One signal call behind a chart, an order form and a plan panel (decisions 16, 46).
