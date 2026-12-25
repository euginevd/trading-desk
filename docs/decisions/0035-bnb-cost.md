# 0035. BNB cost

**Status:** Accepted, 14 November 2026

## Decision

BNB, the fee token, costs the average of the year's BNB buys, for all that's held.

Binance takes trading fees in BNB, so BNB leaves without a sale and the year's trades can't account for what's held (they net to nothing while 0.05 BNB remains). Its average cost is the year's buys' total paid over the BNB bought, applied to the whole holding; sales and fees don't change it, as with any average cost.

## Rationale

The owner wants BNB's PnL for FY 2026-27.

## Alternatives

- No PnL for BNB, or replaying every fee across every pair.
