# 0017. TAO wallet

**Status:** Accepted, 14 November 2026

## Decision

TAO wallet: read-only, by its public coldkey address, through the Taostats API.

`GET /api/account/latest/v1` gives free, staked and total TAO; it's valued at Binance's TAO/USDT price and shown as a second source on the Portfolio page. The address and the Taostats key go in `.env`.

## Rationale

The owner's brief.

## Alternatives

- Running a Bittensor node, or signing with the wallet, which nothing here needs.
