# 0046. AI plan

**Status:** Accepted, 15 November 2026

## Decision

The AI panel is a plan for the owner's own position: numbers from code, choices and words from the model.

The panel shows: a position strip (amount, value, average cost, PnL, share of the portfolio, or the cash available when not held); an action (Buy, Add, Hold, Trim, Sell or Wait) with its confidence and last run's, and one for the short term, the swing and the long term; a plan (a buy or add zone, don't chase above, an invalidation on a daily close with the next level, a trim zone), each zone with Prefill, which opens the smart trade form at that price and sends nothing; a what-if of adding (new average, the rise to break even before and after, the share of the portfolio, cash left), its amount editable and starting at the per-trade budget; why (one for, one against, what would change its mind); context only when it matters (over the cap a coin; a sale that would realise a loss, with a neutral note that the Australian financial year ends 30 June, never tax advice); up to three triggers to watch, each with Set alert; and when it ran, what changed, and its record (each signal a day later: Buy or Add right if the price rose, Sell or Trim if it fell, Hold or Wait if it moved under 3%). Everything numeric is worked out in code (`api/plan.py`, `api/advisor.py`, and `desk/src/plan.ts` for the editable what-if): support and resistance are daily and weekly swing lows and highs, 0.5% or more from the price and 1.5% or more apart, as S1 to S3 and R1 to R3; indicators on 4h, 1D and 1W (RSI, 20, 50 and 200 averages, trend); volume against the month; funding and open interest from Binance's public futures data where there is a perpetual; Fear & Greed; the last signal. The model gets these and the owner's position (amount, average cost, invested, value, PnL, share, cash, open orders' side, price and amount) and nothing else private: no keys, account ids or order ids. It returns JSON against a schema built for the call, naming levels only by this call's ids; code maps ids to prices, swaps any id in its text for the price, and holds the plan to the owner's risk rules (max 25% a coin, A$500 a trade, max loss 20% a position by default, editable): no Buy or Add over the cap, nothing sold that isn't held. An answer out of shape is refused and the last good plan stays. Price alerts are kept in SQLite and checked by the watcher every 30 seconds. Level chips over the chart read their distance in words, without colour.

## Rationale

The owner's brief.

## Alternatives

- The model working out numbers, or a plan that ignores the position.

## Implications

This replaces decision 16's rule that the signal never sees balances.
