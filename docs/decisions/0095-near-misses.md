# 0095. Near misses

**Status:** Accepted, 20 November 2026

## Decision

trading-agent judges the near misses too, watch only.

A scan asked trading-agent only when the screener found a setup, so a style with none read "No setup to judge" and its card showed the screener's closest coin under a "Near" tag, which read as the coin NEAR. Now, when a style is allowed and has no setup, trading-agent gets the screener's three closest coins and what each is missing, and says Wait or Pass on each with what would turn it into a setup ("watch for", a price or level where it can). It can't say Take: a trade still needs the rules to pass, so the backtested rules stay the gate. The card's tag is the agent's word (Take, Wait, Pass), Closest when only the screener saw it (the agent unreachable), and No setup when nothing is near; never "Near". The agent being unreachable costs nothing: the screener's reasons stand. Cost: up to three more calls a Scan now (about $0.21 a press) and one more on a daily scan with no swing setup (about $2 a month), inside the AI cap.

## Rationale

The owner's request of 20 Nov 2026, choosing watch only.

## Alternatives

- Letting the agent propose trades the rules didn't find, or a trade tagged outside the rules at half risk.
