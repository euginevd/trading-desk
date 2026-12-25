# 0009. Portfolio page

**Status:** Accepted, 13 November 2026

## Decision

Portfolio page: spot wallet only, valued in US dollars with an Australian dollar total, profit or loss by average cost.

Prices are each coin's USDT pair, with USDT, USDC and FDUSD at $1. Average cost comes from the coin's trades against those three; coins deposited, or bought through another pair, show what the trades cover and say so. Fetched on opening the page and on Refresh, not stored; Binance calls run side by side, and each coin's trade history is kept in memory until its balance changes (2026-11-14: Refresh went from 15 s to under half a second).

## Rationale

The owner's answers to TODO 1; average cost is the simplest method that's still honest.

## Alternatives

- Funding and Earn wallets, first-in first-out cost, or stored snapshots.
