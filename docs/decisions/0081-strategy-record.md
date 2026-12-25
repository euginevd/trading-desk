# 0081. Strategy record

**Status:** Accepted, 17 November 2026

## Decision

trading-agent.md is the one record of the strategy, versioned.

The owner asked for one file recording exactly what is built for each style, editable and versioned. local/agents/trading-agent.md now holds the shared rules and a section per style, each split into Built (what the code does, with its numbers) and Not built yet; the styles guide was folded in and deleted. trading-agent reads it as its system prompt, and the judge step names the style's section, so there is no second copy to drift. Agent files were versioned by a counter only and local/ is not in git, so the desk now saves each new version's text to local/agents/history/<slug>.v<n>.md. The daily 11:15am scan moved from the old single method on seven coins to the screener: swing every day and position on Mondays; a take the desk can place becomes a proposal, and a Telegram tap places it at its style and expiry. Scalp and day trade stay on New trade, as they need someone watching.
