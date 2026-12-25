# 0082. Odds check

**Status:** Accepted, 17 November 2026

## Decision

The odds check on each pick, a warning not a gate.

The owner asked to borrow the Time Machine from github.com/Jakeschincariol/day-trader-skill (MIT, US stocks): before a trade, how often its target comes before its stop. `api/odds.py` does it in code, no model, with our own implementation rather than its script. Two parts: the style's own setup rule re-run on the coin's past candles (1,000 5-minute or 15-minute candles for scalp and day, fetched for the shortlist only; 400 daily for swing; 120 weekly for position), each signal walked forward one trade at a time; and 2,000 seeded paths from the last close, each candle a past move of the same coin drawn from the same time of day (UTC, two slots of jitter) for intraday. A candle touching both levels counts as the stop; the candle that fills can't also take the target. Each is judged against break-even, 1 / (1 + R) after 0.1% fees each side: within 5 points a coin flip, 15 or more strong. The rule's record decides once it has 8 decided signals, the simulation otherwise. Its 1R targets and the stock market's opening range were not taken. The simulation draws from recent moves, so it carries their drift: in a falling month every long reads 'leans no'; that is the warning working, not a fault. It shows on the pick card and in the review and trading-agent reads it, but it doesn't block a trade; making it a gate waits for a few weeks of results.
