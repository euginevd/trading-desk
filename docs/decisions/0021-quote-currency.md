# 0021. Quote currency

**Status:** Accepted, 14 November 2026

## Decision

The Trade page trades in one stablecoin, set by `DESK_QUOTE`: USDC for the owner.

The watchlist, chart, signals, orders and limits all use it; the portfolio still values everything in US dollars through USDT prices. SPX isn't listed on Binance spot (it trades on Binance Alpha, which has no order API), so it can't be watched or traded here.

## Rationale

The owner trades only USDC pairs.

## Alternatives

- USDT, the template's default, which stays the default when the setting is missing.
