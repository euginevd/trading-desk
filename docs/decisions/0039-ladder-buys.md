# 0039. Ladder buys

**Status:** Accepted, 14 November 2026

## Decision

Ladder buys on the smart trade, and a switch to hide the TradingView chart.

The order form's limit buy has One buy or Ladder. A ladder places 2 to 20 limit buys evenly spaced from a top to a bottom price, the total split equally or weighted 1, 2, 3... towards the lower prices, each amount rounded down to the pair's step. Each rung is its own smart trade (decision 12) with the same optional take-profit and stop-loss, which go to Binance as one OCO order once that rung fills. The api works the rungs out again and checks the whole ladder before sending anything: Binance's minimum, the per-order limit for each rung and the daily limit for the total, so a ladder is placed whole or not at all. One confirm states every rung, the total and the average price if all fill. Each rung's Binance id ends with its number, so a double submit places nothing new. The Trade page's Hide chart button folds the TradingView chart away, remembered per browser.

## Rationale

The owner's request; splitting a buy across levels to improve the average entry is how 3Commas' SmartTrade users ladder.

## Alternatives

- One combined take-profit on the average (that's the DCA bot, decision 37), or split take-profit targets, which can come next.
