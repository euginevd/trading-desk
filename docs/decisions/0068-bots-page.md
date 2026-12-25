# 0068. Bots page

**Status:** Accepted, 16 November 2026

## Decision

DCA and grid bots share one Bots page.

The side panel's Bots group (DCA Bot, Grid Bot) becomes one Bots link. The page says what the bots are doing in a sentence ("2 bots running, 1 stopped." and what they've realised, in the quote coin, before what they still hold), then, after the exchanges' own bot pages (the owner's Binance screenshots, figures not copied): tabs by state (Running, Stopped, Coins, opening on Running when a bot runs), chips by type with their counts (All, DCA, Grid, and Rebalancing marked Coming soon, which says what it will do from today's drift), and each bot as a block: pair, type and reference, its status (opening its page), when it started and how long it has run, its total profit and percent, nine figures in three columns, and Positions or Orders, Edit, Copy, Start or Stop and Delete. Coins lists what the bots hold. Each type keeps its bot pages, setups and switch-on dialog, and gives the page a handle to open them from a click. Opening a bot or a setup gives it the screen; the trading-off notice shows once. `#/dca` and `#/grid` open the page filtered; `#/bots?dca` and `#/bots?grid` are its filters. The common bot types elsewhere (Binance, Pionex, 3Commas) are DCA, grid, rebalancing, TWAP, infinity grid, signal, martingale, arbitrage and futures versions; rebalancing fits this desk best, since the Profile holds targets and the Portfolio works out the drift, and it's TODO 9. Signal bots would act on a signal, which decision 60 leaves to the owner; martingale, arbitrage and futures are out of a spot DCA plan.

## Rationale

The owner's request of 16 Nov 2026.

## Alternatives

- A page per bot type.
