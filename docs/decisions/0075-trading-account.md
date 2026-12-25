# 0075. Trading account

**Status:** Accepted, 17 November 2026

## Decision

The trading pot becomes the Trading account, with a soft ring-fence.

The owner named it Trading account; ledger refs stay `POT-IN-n`. Binance has one wallet, so a buy from outside the account (the DCA book, a hand order) that would use the account's available USDC is let through, logged, and shown on the Trade and Risk pages, rather than blocked: free USDC was short of the account when it was set up, and blocking would have stopped the weekly buy. The account's opening amount was corrected in POT-IN-1 at the owner's request before any trade, with a backup of the database; risk is 1% a trade, with a dollar cap, in any market.

## Rationale

The owner's requests of 17 Nov 2026.

## Alternatives

- Blocking other buys, or a Binance sub-account (decision 73).
