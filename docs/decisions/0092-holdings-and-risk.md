# 0092. Holdings and risk

**Status:** Accepted, 20 November 2026

## Decision

Keep as a holding, and the account's risk raised.

The owner chose to hold the NEAR trade for the long term with no stop, rather than tighten its stop to what Binance takes. A trade with no stop has no risk figure, so it can't stay in the Trading account: Keep as a holding (the trade panel, with a confirm; `POST /pot/trades/keep`) takes its exits off Binance, sells nothing, closes the trade in the book at the price now (exit kind `kept`, its result after fees counted like any closed trade) and takes the same amount out of the account as `POT-OUT-n`, so cash, money put in and open risk stay true and the desk stops watching a stop for it. It can't be undone; the coins are then an ordinary holding. The same day the owner raised risk to 2% of the account a trade, at most 20 USDC (the setting, and trading-agent.md), and open risk to 6%, three such trades (`MAX_OPEN_RISK_PCT`); the month's 6% loss limit and the 20% stop-out are unchanged, so three full losses now end the month.

## Rationale

The owner's requests of 20 Nov 2026.

## Alternatives

- A trade with no stop inside the account, or selling and buying back outside it (two fees and a taxable sale).
