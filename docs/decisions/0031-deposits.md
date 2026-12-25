# 0031. Deposits

**Status:** Accepted, 14 November 2026

## Decision

USDC deposits into Binance show by month for the financial year, in AUD.

The api reads Binance's USDC deposit history (`/sapi/v1/capital/deposit/hisrec`, read-only, in 90-day windows from 1 July) and values each deposit at what the owner paid where that's recorded (`deposit_paid` in the local SQLite, keyed by the exact USDC amount, which the sending transfer and the Binance deposit share; set through `PUT /deposits/paid`, each change in the audit log), and otherwise at the amount times the ECB's US dollar to AUD rate on the day it landed (USDC as a dollar; a weekend takes Friday's rate). A small Dashboard card beside PnL shows the year's AUD and USDC totals, the average A$ per USDC, and a mini bar a month from July to June; picking a month shows its total and how many deposits were estimated. The owner's past amounts were entered into their local database from their own records and are never in the repo (known-mistakes 7).

## Rationale

The owner funds Binance with USDC bought elsewhere with AUD, and wants each financial year's deposits in AUD.

## Alternatives

- Reading their mailbox at run time, or the day's rate alone where the price paid is known.
