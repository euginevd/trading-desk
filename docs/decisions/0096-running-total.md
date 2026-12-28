# 0096. Running total

**Status:** Accepted, 21 November 2026

Partly superseded by [0110](0110-market-buy.md).

## Decision

The DCA plan as a running total, with a deadline on every dollar.

The owner wants to be sure 600 USDC is bought every week. Each week used to be judged alone: a limit still open at Monday 7pm dropped out of the next week's figures (it showed nowhere but the Orders list), and a week nobody acted on simply ended. Now the plan is a running total: every plan week from the start adds its amount (`week_state`: `planned`, `weeks`), and what's bought and what waits in open limits, from any week, count against it; the rest has "no order yet". A missed deposit or a quiet week shows as more to place, never as nothing. At Monday 5pm dca-agent's message says what 7pm will do, with Buy everything now and Skip this week; at 6:45pm the close-out runs on its own unless the week was skipped: the plan to date's money with no order yet is bought at market, and limits placed in an earlier week (they've had their extra week) are cancelled and what they didn't buy is bought at market; this week's limits wait one more week. So every dollar is bought within two weeks at most, and ladders get up to two weeks to catch a dip. The close-out spends only free USDC that isn't the Trading account's (free on Binance less the account's cash); short, each coin gets its share of what's free and the rest "waits for a deposit", shown on the widget and in the message, and bought by a later close-out. Skip this week takes the week's amount out of the plan to date (`dca_skipped_weeks`), leaving open limits alone; buys made in a skipped week still count. A late or missed 6:45pm run does nothing for that week, and the next one catches up.

## Rationale

The owner's requests of 21 Nov 2026 ("how can we make this clear so I definitely DCA 600 USDC every week"; "if I don't transfer 600 one week it still gets added and shows as pending").

## Alternatives

- Decision 90's "an open limit is never cancelled unless the owner chooses", and counting carried limits toward the new week when they carry over (which would under-allocate if they never fill).
