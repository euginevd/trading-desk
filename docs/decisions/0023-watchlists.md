# 0023. Watchlists

**Status:** Accepted, 14 November 2026

## Decision

Several named watchlists, up to 20, each of up to 10 coins; the first is "Portfolio".

The picker shows each list with its coin count; the single watchlist from before moves into Portfolio on first run. Signals are kept per coin, so a coin on two lists shares one. Hidden from the portfolio: holdings worth under $5 or with no price (dust), always: the owner has no use for them; amounts of holdings under $10 round to 2 places.

## Rationale

The owner's requests.

## Alternatives

- One watchlist of 10.
