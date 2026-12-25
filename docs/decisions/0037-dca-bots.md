# 0037. DCA bots

**Status:** Accepted, 14 November 2026

## Decision

DCA bots: a Bollinger Band entry, a ladder of limit buys and a limit take profit, switched on by the owner.

A bot watches one pair in the trading stablecoin. When a closed 15m, 1h or 4h candle closes below the lower Bollinger Band (20, 2 by default), it places a base order and up to 20 DCA orders at once, as resting limit buys: each a deviation % below the last (the steps grow by the deviation multiplier, the sizes by the DCA size multiplier). Each time one fills, the desk replaces the limit sell for everything held at take profit % over the average price. When that sells, the deal closes, its open buys are cancelled and the bot waits for the next signal, or switches off, as set. A base order that doesn't fill within one candle is cancelled. There is no stop loss in this version. Bots are created switched off; switching one on is the owner's confirm for every order it may place, stated in words with its total. That replaces the per-order confirm for bots only (spec 10). Every order stays within the per-order limit, bot buys count towards the daily limit, and the kill switch turns every bot off and cancels their open buys, leaving take-profit sells in place. A Binance error pauses the bot. The wizard shows the ladder at today's price, the limit checks and a backtest on up to 1,000 past candles (fees 0.1% a side; take profit checked before a candle's fills, so it errs cautious), with presets for steady, balanced and deep-dip ladders.

## Rationale

The owner's request, after 3Commas', Binance's and Bybit's DCA bots; the backtest and presets follow 3Commas and Gainium.

## Alternatives

- Market orders, an AI-driven entry, several pairs per bot, max active DCA orders, or a stop loss.
