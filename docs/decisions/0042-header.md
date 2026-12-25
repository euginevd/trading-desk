# 0042. Header

**Status:** Accepted, 14 November 2026

## Decision

The header carries prices, the total and the currency; every Dashboard widget opens a details panel.

The header shows up to ten coins from the watchlist named Portfolio (or the first list), each as a name over its price and 24h change, fading out where the width ends; then the total in the chosen currency with its BTC (or AUD) equivalent; then a small currency toggle (AUD, USD, INR, BTC) that sets the whole Dashboard, moved from the Dashboard's own switch. Clicking a widget opens a panel on the right: Total value (value by day and by account), Accounts (each holding), PnL by coin (worst first), Fear & Greed (a plain-words summary worked out in code, a gauge or 90 days, a day, week, month and year ago, the year's high and low, and the market's size, 24h change, volume and Bitcoin's share from CoinGecko's free global endpoint), Allocation, Deposits (each one), Top movers and AI signals (each coin's verdict and summary). The allocation legend shows each coin's logo, ringed in its bar colour.

## Rationale

The owner's requests.

## Alternatives

- An AI-written summary (it would cost a model call each time), or a page per widget.
