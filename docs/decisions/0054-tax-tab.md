# 0054. Tax tab

**Status:** Accepted, 15 November 2026

## Decision

The Portfolio page's Tax tab: lots in AUD, first in first out, from 1 Jul 2026, with the 12-month CGT countdown.

Each buy order (keyed by pair and order id) since the cost start date is a lot at the day's ECB rate, before fees; anything held beyond those buys (older, moved in, the TAO wallet) is one lot of unknown age. It shows this financial year's realised gains and losses, the next lot to qualify, holdings under water before 30 June (with a wash-sale caution, no suggestion to sell) and, on the sell form, a warning when a sale uses a lot under 12 months. Estimates for records, not tax advice; today's rule, not the proposed 2027 change.

## Rationale

The competitor research's biggest lever for an Australian holder (CoinTracker, Syla, Koinly).

## Alternatives

- Full history and hand-entered lots, which the owner turned down for now.
