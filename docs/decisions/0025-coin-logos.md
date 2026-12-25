# 0025. Coin logos

**Status:** Accepted, 14 November 2026

## Decision

Coin logos come from CoinGecko through the api, kept in `local/icons/`.

The api looks a ticker up once, takes the largest coin with exactly that ticker, downloads its logo and serves it from then on; the desk shows the coin's letters when there's none.

## Rationale

The owner wants each coin's own, current logo, and any coin added later gets one without a release.

## Alternatives

- The `cryptocurrency-icons` package (last updated 2022, missing PUMP, HYPE and other newer coins), or loading images from CoinGecko in the browser, which the content security policy blocks and which would tell CoinGecko the owner's IP for every page view.
