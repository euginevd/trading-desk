# 0026. Dashboard table

**Status:** Accepted, 14 November 2026

## Decision

The Dashboard filters by source and keeps its table sleek.

All, Binance or Wallet sets the total (in AUD and USD, with its 24h change), allocation, coins held, profit and the balances table; the 30-day line stays the whole account. The table rounds values and profit to whole dollars, prices and amounts by size (design-system 18); average cost uses the price's rounding, so cheap coins no longer show $0.00; how much of a holding the trades cover shows as a share, with the exact amounts on hover.

## Rationale

The owner's requests.

## Alternatives

- 2 places everywhere, or a filter on the table alone.
