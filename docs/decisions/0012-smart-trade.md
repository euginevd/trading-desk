# 0012. Smart trade

**Status:** Accepted, 14 November 2026

## Decision

Smart trade, first version: a market or limit buy with one take-profit and one stop-loss, on the live account.

The exits go to Binance as one OCO order once the buy fills, so they hold while the desk is off; a limit buy that fills while the desk is off gets its exits when the desk next runs, and the page says so. Tested live within the owner's per-order and daily limits, zero until the owner sets them.

## Rationale

The owner's answers to TODO 2.

## Alternatives

- Several targets, trailing or breakeven stops, or the testnet first.
