# 0045. Wallet cache

**Status:** Accepted, 15 November 2026

## Decision

The TAO wallet reading is kept: reused for a minute, and standing in for six hours when Taostats refuses.

The header's total and the Dashboard both read the portfolio, so a page load asked Taostats twice, and a few pages at once hit its rate limit (429); the wallet then showed A$0 and the total fell by its whole value. Now a reading under a minute old is used again without a call, and if Taostats refuses or times out, the last reading under six hours old stands in (the audit log says so); a 429 with nothing kept says "Taostats is busy: the wallet shows again in a minute". Also from the page audit: a coin held in both places tags both rows (Binance and Wallet), a change that rounds to zero shows 0.0% not −0.0%, the Trade page drops its "TradingView" caption and shortens the signal's note, key levels wrap on a phone, and bot and trade status reads as a small label rather than a button.

## Rationale

The owner's audit request.

## Alternatives

- One shared portfolio request between the header and the page, which still fails when Taostats is down.
