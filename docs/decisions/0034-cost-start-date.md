# 0034. Cost start date

**Status:** Accepted, 14 November 2026

## Decision

Average cost counts only trades from the start of FY 2026-27.

Trades before `DESK_COST_FROM` (a date, Sydney time; 1 Jul 2026 by default) are left out of each coin's average cost and recent trades.

## Rationale

TAO bought on Binance and withdrawn to the wallet in earlier years still counted as held there, at an older, higher average; the owner wants the current year only.

## Alternatives

- Replaying Binance's withdrawal history, whose calls are costly against Binance's limits, or counting every trade ever made.
