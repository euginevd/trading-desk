# 0018. Trade page

**Status:** Superseded by [0060](../0060-trading-agent.md) and [0075](../0075-trading-account.md). Decided 14 November 2026

## Decision

Trade page, first version: a watchlist of up to 10 coins on the left, the chart and AI signal in the middle, a limit buy or limit sell form on the right.

The watchlist lives in the SQLite file (decision 13). The form prefills the limit price from the signal's suggested buy level, or from resistance for a sell; every order goes through the confirm step, the limits and the kill switch. A limit buy can still carry the smart trade's take-profit and stop-loss (decision 12), shown as an option under the form.

## Rationale

The owner's brief and mockup.

## Alternatives

- The smart trade ticket as the only way to trade, or market orders on this page.
