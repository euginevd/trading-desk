# 0030. Display currency

**Status:** Accepted, 14 November 2026

## Decision

The Dashboard shows money in AUD, USD, INR or BTC, picked by a switch.

The api sends `total.rates`, units per US dollar: AUD and INR from CoinGecko's live USDT price (each falling back to the ECB's daily rate on its own), BTC from Binance's BTC/USDT price. A switch beside the source filter converts every money figure on the Dashboard (the total and its 24h change, the account values, stablecoins, PnL, and the table's prices, values, average costs and PnL); open orders and recent trades stay in their pair's quote, as Binance records them. The choice is kept per browser, AUD until picked; a currency with no rate is greyed out. INR uses Indian digit grouping.

## Rationale

The owner's request.

## Alternatives

- AUD with USD under it everywhere.
