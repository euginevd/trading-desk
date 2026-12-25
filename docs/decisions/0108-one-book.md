# 0108. One book

**Status:** Accepted, 17 December 2026

## Decision

One book: the Trading account merges into the DCA book, and Trade shows the DCA book alone.

`python -m api.pot_merge` runs once: each filled entry, take-profit and still-open entry of a trade that isn't cancelled is copied into the DCA book as a `moved` order with its own Binance client id (TRD-…) and order id, so sync, cancel and Check against Binance still find it; the trade and its orders are marked `moved` and the account's money put in leaves with one `out` move, so it holds back nothing. It refuses while any exit is live. Trades and Market scan get their own switch (`trades`), off; nothing is deleted. The plan buys 9 coins at US$740 a week by weight; TAO is held with no new buys, already 80% of crypto against the 60% target.

## Rationale

The owner's call of 17 Dec 2026, a 1-3 year horizon in one book with one average per coin, and the Trading account's ladders were DCA in all but name.

## Alternatives

- Two books on one wallet, which split the free USDC and counted ladder fills as trades.
