# 0097. Soft warnings

**Status:** Accepted, 21 November 2026

## Decision

The owner's trades warn rather than refuse; ladders; the scan's context.

The owner wants to add position trades by hand, bought in rungs like the DCA book's ladders, without the account's gates in the way. So: on the owner's own trade (by hand, or a ladder) the regime and each style's gate, the month's loss limit, the 20% stop-out, open risk, the alt count and one trade a coin are shown as warnings the owner places past ("Place anyway"); trading-agent's proposals and New trade by style keep every rule. Binance's limits (the smallest order, the stop's band), free USDC, Trading on and the per-order and daily limits in Settings still refuse; a ladder's rungs each count as one order against the per-order limit and together against the daily one. The Trading account has no cap for now: a trade spends what's free on Binance, and the ring-fence warning on DCA buys is off (RING_FENCE). A ladder is a set of trades named "Position - Ladder <first ref>, i of k"; with no stop each rung is held from the fill (nothing sells it), a stop with no target goes on Binance alone, and a target needs a stop. The scan now reads, as context only, never a rule: Fear & Greed, BTC dominance and its 7-day change, US high-impact releases (Forex Factory's feed for this week, one small model call a day with a search for the next three; shared with dca-agent), open interest's 7-day change beside funding, and asks the AI for the week's news tone and, for BTC and ETH swing and position trades, ETF flows; it records each style's funnel, the AI's searches and what it was given, for the page.
