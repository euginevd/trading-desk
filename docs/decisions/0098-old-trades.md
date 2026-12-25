# 0098. Old trades

**Status:** Accepted, 21 November 2026

## Decision

The old smart trades are deleted.

An audit found the first Trade page's smart trades (decision 12), limit orders (decision 18) and ladders (decision 39) still wired in the api long after the page left the desk (the Trade tab shows the Trading account since decision 75): `POST /trades`, `/orders`, `/orders/ladder`, `/trades/{id}/cancel` and `/close`, `GET /trade`, and a watcher every 30 seconds. They had flaws the Trading account fixed in its own code: a buy left in "placing" forever when its answer and the lookup both failed, exits and the market close sent with no client id so a timeout could send them twice, and a close that sold the full amount after a part-filled target. The owner chose to delete rather than repair them: the api code, routes and watcher, the unmounted page (Trade, SmartTrade, OrderSheet, Coins, TradeAgent, TradeContext) and their tests. Kept: the limits and kill switch, and changing or cancelling an open order from the open-orders list (decision 43). The `trades` table stays, read only, so any past trade still counts and is still named in the ledger; neither local database had a row. Features only that page used (Analyse, alerts, watchlists, ranking, bot smart trades) are TODO 32.

## Rationale

The owner's answer of 21 Nov 2026.

## Alternatives

- Repairing a second copy of what the Trading account does.
