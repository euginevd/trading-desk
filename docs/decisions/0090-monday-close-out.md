# 0090. Monday close-out

**Status:** Accepted, 20 November 2026

## Decision

The Monday close-out asks, and sees the whole week.

The owner asked for full flexibility on the DCA after an audit found this week's buys were all placed through Add funds, so the close-out, which looked only at `weekly` orders, would have said "nothing to close out" while most of the week's 600 USDC sat unbought. Now every buy from Weekly DCA, Add funds, a single order or the close-out counts toward its week (`dca_book.WEEK_BUYS`; a buy-back still answers its trim). Monday's 5pm message shows what's bought, each open limit and what's not placed yet, with Keep them open and Buy the rest at market; an open limit is never cancelled unless the owner chooses, since a limit left longer is a fair way to buy lower. Buy the rest cancels this week's open buys and buys what they didn't at market, then each coin's plan share never placed (gaps under the 10 USDC smallest order are rounding, not a gap); the kill switch refuses it up front, and one coin refused by a limit or Binance never stops the others: the reply names it. The 3-year ticks gain "part bought" for a week short of its amount.

## Rationale

The owner's requests of 20 Nov 2026 ("I want full flexibility"; "these are limit orders, shouldn't it be okay to leave them longer?").

## Alternatives

- Decision 72's close-out, which cancelled and market-bought only weekly limits, and "a week is never skipped or carried over" as a hard rule.
