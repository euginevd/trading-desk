# 0088. Scan styles

**Status:** Accepted, 20 November 2026

## Decision

Scan now runs every style; the daily scan doesn't.

The owner asked for Scan now to cover all four new-trade styles and say which is worth entering or close. Scan now judges scalp, day, swing and position in turn (four AI calls, against one or two) and leaves a card per style: its take to review, else the closest coin and what it is missing (trading-agent's wait, a take the rules refused, then the screener's near miss), else its own line; a style that is off names no coin. The 11:15am scan keeps swing, plus position on Mondays: scalp and day setups go stale within the hour, and four calls a day would add cost for little. Takes still show for styles whose backtests lose, each with its backtest result beside it (the owner's choice), added once the Backtest page merges. A style that fails leaves the others standing.
