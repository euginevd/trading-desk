# 0091. Price band exits

**Status:** Accepted, 20 November 2026

## Decision

Exits Binance won't take yet are held by the desk, then placed.

Binance refuses a sell whose limit or stop price is outside a band around the recent average price (PERCENT_PRICE_BY_SIDE; 0.8 to 2 times on NEARUSDC), and refuses a whole OCO with it. A position trade's weekly stop (32% under) and 3 : 1 target (twice the price) were both outside it, so the open NEAR trade had its exits refused every 30 seconds from its fill on 18 Nov, about 1,450 times, each a row in `pot_orders`; decision 86's market sell at the stop was its only protection, and only while the desk ran. The first fix assumed the target alone was refused and placed the stop alone; Binance refused that too, which the audit log showed. Now the desk reads the band from the pair's rules before sending. Stop too far under the price: nothing is sent; the desk watches it, selling at market at the stop or target on a sync as before, says so once, and asks Binance again once the price is inside the band; a refusal there isn't repeated for ten minutes. Stop in range, target too far: the stop goes on alone (a stop-loss sell at market, `-X<n>` its client id), and is replaced by the OCO once the target is within 90% of the band, only if Binance would take the stop back too (the review's blocker: a live stop was cancelled for an OCO it then couldn't place); a refused try waits an hour. Both in range: the OCO, as before. Moving the stop or target, reducing, adding and closing take a lone stop off first, as they do an OCO; moving the stop or target, and adding, are refused when the stop couldn't go back on, and a lone stop found sold stops the action. The owner's levels are never changed to fit. The Positions row reads Desk-watched stop, Stop only, or No stop on Binance in red, in place of a green In trade; the refused rows stay in the book but the page shows only the latest. A watched stop does nothing with the desk off, so a far stop is a real gap: an alert for it is TODO 30.

## Rationale

The owner's request of 20 Nov 2026, "fix that near trade".

## Alternatives

- Moving the stop or target to fit the band, or refusing such trades at proposal time (worth deciding for position trades).
