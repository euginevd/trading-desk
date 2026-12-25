# 0100. Tax page

**Status:** Accepted, 22 November 2026

## Decision

Tax gets its own page, with staking income.

The Portfolio is the daily look at what's held; tax is for June, quarterly checks and the accountant, and after decision 99 it spans the Ledger and staking rewards too. So the Portfolio's Tax tab moves to a Tax page (`#/tax`, a page switch in Settings › Pages like the others): a sentence with this financial year's net realised gain and staking income, the gains, lots and under-water view folded beneath, and a staking income log. Each claim (day, coin, amount, US$ price) is entered by the owner, valued in AUD at the desk's rate when entered, and totalled for the FY; nothing reads a wallet for it. Under Bittensor's Root Reborn a claim is when TAO rewards are realised, so each claim is a row. Estimates for the owner's records, not tax advice.

## Rationale

The owner's answer of 22 Nov 2026 ("yes do it, no plan required").

## Alternatives

- A Portfolio tab that only knew Binance trades.

## Implications

TODO 15's CSV for the accountant builds on this page.
