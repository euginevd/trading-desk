# 0044. Market header

**Status:** Accepted, 15 November 2026

## Decision

The header shows the market, not a list of coins; times read am and pm.

Left of the total: Bitcoin's price and 24h change, Bitcoin dominance (its share of the whole market: falling means money is moving into altcoins) and the whole market's size with its 24h change, from CoinGecko's free global endpoint, kept 10 minutes and left out if it can't answer. Fear & Greed stays on its Dashboard card only. Times across the desk read 12-hour with am and pm, without seconds ("12:04 am, 15 Nov 2026").

## Rationale

The owner's requests.

## Alternatives

- Ten watchlist prices (decision 42), which the Trade page's watchlist already shows.
