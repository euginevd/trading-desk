# 0073. Trading pot

**Status:** Accepted, 17 November 2026

## Decision

The trading pot is its own book.

Trading-agent's money is a ledger in the desk, not a Binance account: money put in and taken out (`pot_moves`, POT-IN-1), each trade (`pot_trades`, TRD-SOL-26W47-1) and every order it sent (`pot_orders`), all permanent like `dca_orders` (decision 72): columns are added, never dropped or renamed. A trade never spends more than the pot's cash and never touches the DCA book. Each order carries its reference as its Binance client id: -E the limit entry, -X1, -X2... the stop and target as one OCO sell (legs -X1T and -X1S), so they hold with the desk off, and -M1 a close at market. Moving the stop (only ever up, never at or over the price) replaces the OCO. A reply that never came, or a 5xx, leaves an order 'placing' to be looked up by its id, never sent twice; a filled trade without a live exit gets one again on every sync. The agent names a setup's coin, entry, stop and target; the desk prices them to Binance's steps, sizes the trade and checks every rule, and drops what breaks one. Sizing is one setting: the test phase is a fixed 10 USDC a trade with at most 1% of the pot at risk (so the stop is at most 10% away), then 1% risk sized from the stop once more is put in. Results are after fees (BNB valued when read) and in R, the trade's first risk. The old Trade page and its smart trades stay in the code but leave the menu.

## Rationale

The owner's approval of 17 Nov 2026 ("build out our trading agent similar to the dca agent… all of the transactions needs to be tracked with id"), with Binance OCO stops and desk-only approval as recommended.

## Alternatives

- Smart trades with random `td` ids, or a Binance sub-account.
