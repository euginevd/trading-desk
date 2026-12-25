# 0078. Ledger mark

**Status:** Accepted, 17 November 2026

## Decision

The Ledger mark, an ambient drift, and the pre-trade check on the Trading account.

The owner picked the Ledger mark from four (coin and line, ledger, candle, monogram): three rounded rows stepping up to a light point, on an ink square; it's the rail's logo and the browser tab's icon (`public/favicon.svg`). The field behind the frame carries two soft glows, teal and blue, that drift over 60 seconds (`body::after`, `transform` only); the frame and panels cover them, so they never sit behind a figure, and under reduced motion they don't move at all. It's the one loop on the desk (design-system 10). The Trading account's trades now take the Profile's pre-trade check like any buy the owner places (`/pot/trades` joins the checked buys): a trade that breaks a set rule is held with the rule named, and goes only by Place anyway (logged). trading-agent's Telegram place button can't confirm past a rule: it answers that the trade breaks one and to place it from the desk. The DCA book's Monday close-out stays exempt: it finishes a week the owner already approved, and holding it would skip that week.

## Rationale

The owner's request of 17 Nov 2026 ("go with the 1st logo and the rest as you recommend").

## Alternatives

- The candle logo, a still field, and pot trades checked only against the account's own rules.
