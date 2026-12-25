# 0036. Dashboard widgets

**Status:** Superseded by [0063](../0063-morning-check.md) and [0064](../0064-portfolio-holdings.md). Decided 14 November 2026

## Decision

The Dashboard's top is eight compact widgets, four a row, including the Crypto Fear & Greed Index.

Total value, Accounts (Binance, Wallet, TAO), PnL and Fear & Greed; then Allocation, Deposits, Top movers (the biggest 24-hour moves among what's held, one row a coin) and AI signals (the watchlist's Buy now, Wait and Avoid counts). The index comes from alternative.me's free API through the api (`GET /sentiment`, kept 10 minutes; nothing is sent but the request). The balances table gains an Invested column (the amount each cost covers, at that cost) and a totals row for invested, value and PnL; coin amounts are cut, not rounded, so the wallet's TAO reads the same everywhere.

## Rationale

The owner wants compact, useful widgets and the totals.

## Alternatives

- Three tall columns, or a market-data subscription.
