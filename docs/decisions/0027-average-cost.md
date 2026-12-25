# 0027. Average cost

**Status:** Accepted, 14 November 2026

## Decision

The owner can enter an average cost for a holding with no trades here.

The TAO wallet's coins, or coins deposited to Binance, have no trade history to cost. The Dashboard's Average cost cell offers "Add cost"; `PUT /cost` saves it (a positive number, a known source and ticker) in the `costs` table, each change goes in the audit log, and the entered cost stands for the whole holding, overriding any trades. Clearing it (empty) removes it. The PnL card is a summary per account (Binance, Wallet) in AUD, USD and percent; per-coin PnL stays in the table. The 30-day account value box is off the Dashboard for now; the api still records each day's value.

## Rationale

The owner bought TAO off Binance and wants its PnL.

## Alternatives

- Importing wallet history from Taostats, which knows transfers but not prices paid.
