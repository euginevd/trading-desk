# 0041. New trade

**Status:** Accepted, 14 November 2026

## Decision

A smart trade is a one-off DCA deal, made by a four-step New trade; key levels keep only what an entry needs.

New trade walks Entry (a suggested price: the AI buy level, the nearest support within 3%, or today's price), DCA orders (optional, from the coin's 30-day preset), Take profit (a toggle; % over the average, moved as each buy fills) and Stop loss (a toggle; a price, 3% under the last DCA order to start). Each field says why. It runs on the DCA engine (decision 37) with an entry price instead of a signal: the deal opens at once, its entry waits for its price without expiring, and when the deal ends the trade is finished (reference TR-n). Under the stop loss, the watcher cancels the deal's orders and sells what's held at market, as does the owner's Close; both need the desk running, as a moving take profit already does. The chart beside it shows the entry, each DCA order and both exits, with the reward, risk and reward to risk if all fill. A plain limit Sell stays. The single-buy form, the ladder (decision 39, now DCA orders) and the separate limits panel are gone; the limits are one line with Edit. The levels strip over the chart shows at most the nearest ceiling and floor (from resistance, support and yesterday's and last week's highs and lows) and the week and day opens, within 10%, in plain words.

## Rationale

The owner's request.

## Alternatives

- One buy or a ladder with fixed exits, or every level the candles give.
