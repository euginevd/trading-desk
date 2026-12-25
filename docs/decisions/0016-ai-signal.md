# 0016. AI signal

**Status:** Accepted, 14 November 2026

## Decision

AI signal: Claude Opus 5.5 (`claude-opus-5-5`) through the Anthropic API, advisory only.

For each watchlist coin it reads the price, indicators worked out in code from Binance candles (RSI 14, 20 and 50 period averages, support and resistance), and news found with Claude's web search, and returns Buy now, Wait or Avoid, a confidence from 0 to 100%, a one-line summary and three reasons, as a fixed JSON shape checked in code. It runs when a coin is added and on Re-run, and each answer is kept until it's re-run or 4 hours old. It never sees balances, keys or orders and can't place an order: the owner places every order from the order form, inside the limits and kill switch (spec 10). A monthly cap on Anthropic spend, $20 until the owner changes it, is checked in code.

## Rationale

The owner chose Claude for the signal.

## Alternatives

- A rules-only signal with no model, or an agent that trades.
