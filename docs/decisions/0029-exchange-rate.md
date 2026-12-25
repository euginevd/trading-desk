# 0029. Exchange rate

**Status:** Accepted, 14 November 2026

## Decision

Australian dollars use a live USDT rate, with the ECB's daily rate as fallback.

The portfolio's AUD figures convert at CoinGecko's USDT→AUD price (6 places; a reply outside 0.8 to 3 is ignored), and at the ECB's daily USD→AUD rate when CoinGecko can't be had.

## Rationale

The ECB rate is the previous working day's, so the Binance figure in AUD ran about 0.5% under Binance's own, which converts live. Small gaps remain: Binance uses its own rate and prices a few coins the desk can't (no USDT pair).

## Alternatives

- The ECB rate alone, or Binance's AUD/USDT pair, which is thinly traded and was 7% off.
