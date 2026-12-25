# 0064. Portfolio holdings

**Status:** Accepted, 16 November 2026

## Decision

The Portfolio is what you hold: a sentence, one strip of it against your targets, then hairline ledgers; the market widgets leave it, and the shell is refined.

Made with the frontend-design plugin in the language of decisions 62 and 63. The hero says it ("You hold A$N, A$M under what it cost.", then today's move and Binance against the wallet, then the TAO wallet's τ). The one bold element is a strip of the holdings by coin with the Profile's targets under it in the same order and colours; with targets set, a coin without one is drawn neutral, so money outside the plan shows; coins under 1% without a target share one slice. Moving over a slice, focusing or tapping it reads its value, share and gap to target. Below: Against your targets (decision 55's rows on one shared scale, just past the largest target, so the gaps compare: the band shaded, the target a tick, where the coin is a fill, amber outside the band; the gap in points and one action, such as Add A$1K, with the amount to target on hover) beside Money in (decision 31's deposits by month, a month's deposits opening in place), then the holdings table with orders, trades and tax as tabs, each holding's value against its cost as a short bar under its PnL. The source filter still narrows everything. Fear & Greed moves to the top bar, its details opening from there; movers (the 24h column sorts), AI signals (on Trade), the allocation and PnL cards and their detail panels go. The shell: the tickers sit on the left of the top bar, the total links to the Portfolio, the side panel's Bots label is sentence case, Binance and the wallet are quiet rows, and the kill switch shows as a switch, red when off.

## Rationale

The owner's request of 16 Nov 2026 for the next page, and to refine the nav bar and side panel.

## Alternatives

- Eight widget cards and a drift card (decisions 42, 55).
