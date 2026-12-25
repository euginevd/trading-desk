# 0033. Stablecoin cost

**Status:** Accepted, 14 November 2026

## Decision

A stablecoin can carry an average cost the owner enters, and percentages show 1 decimal place.

USDC was left without a cost; its cost is now entered like the TAO wallet's (decision 27), estimated from the year's deposits as the AUD paid converted to US dollars at each deposit day's rate, divided by the USDC that arrived. The desk's PnL stays in US dollars, so it shows USDC near break-even; the Australian-dollar gain from a weaker dollar isn't counted as PnL. Percentages everywhere round to 1 place. The average cost editor closes when focus leaves it.

## Rationale

The owner's requests.

## Alternatives

- No cost for stablecoins, or 2-place percentages.
