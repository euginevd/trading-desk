# 0043. Open orders

**Status:** Accepted, 14 November 2026

## Decision

Open orders open on their chart and can be changed in one step; details open where they're clicked; page headings go.

On the Dashboard, an open order's pair or View opens a panel over it: the pair's hourly candles with the order and the nearest levels drawn on, the price now, and how far the price has to move to fill it ("Fills if the price falls 2.4% to 67.20"). Edit changes its price or amount through Binance's cancel-replace, which cancels and places in one call and places nothing if the cancel fails (the order filled meanwhile). The change keeps to the kill switch, Binance's minimum and the per-order limit; a bigger buy counts its extra towards the day. An order that a smart trade, DCA bot or grid placed says so and is changed there, so the bot's record stays true. Widget and order details open in place, over the card or row clicked, kept inside the window. The Dashboard, DCA Bot and Grid Bot titles are hidden (screen readers still read them), and the header's prices show only the coins that fit whole.

## Rationale

The owner's requests.

## Alternatives

- Cancel then place again as two calls, or a panel fixed to the right.
