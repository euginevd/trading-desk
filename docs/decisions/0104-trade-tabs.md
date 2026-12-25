# 0104. Trade tabs

**Status:** Accepted, 5 December 2026

## Decision

Trade has two tabs, Weekly DCA and Trades; the Dashboard may go.

The owner first asked to merge the Trading account and the Bots into one page; the agent advised keeping them apart (the DCA book buys and holds for years, trades are short-term) and flattening the Bots page's two levels of tabs instead, with Bots above Trade. The owner then said they use only Weekly DCA and trades, from one pool of USDC, and that the two share a lot, so the same components and look can serve both; the agent agreed, the shared money and daily use outweighing the split. So Trade has two tabs: Weekly DCA (the DCA book, first and the default, at `#/trade` and every `#/dca-book` link) and Trades (the Trading account, `#/trades`, where the header's BTC price, the Dashboard and the Portfolio now link). Bots keeps Swing bots and Grid bots in one row of tabs, back after Tax; its switch can hide it. Trade's switch covers both tabs. Making both tabs use the same components (positions table, rungs, order drawer) is the next step, not this one. The Dashboard was always on (decision 85) as the place a switched-off page opened; now only Settings is, as the way back to the switches. Home is the first page switched on, in the rail's order, Settings at worst; a link to a page that's off opens home and says so, except the Dashboard itself, since switching it off is how the owner moves home. While the switches load the page waits, so a Dashboard that's off never loads or fetches. Its Telegram messages and the Monday close-out don't depend on it. No mockup: the owner asked to build it straight away.
