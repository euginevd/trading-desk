# 0047. Lost orders

**Status:** Accepted, 15 November 2026 (from the branch review)

## Decision

An order sent without an answer is looked up, never assumed lost; one lock for everything that sends orders.

A Binance call that times out (status 0) may still have placed the order. A bot's or grid's order stays "placing" and the next step finds it by its client id: open if Binance has it, back to wanted or cancelled if it never arrived. A smart trade's buy that times out is looked up the same way before it's called cancelled. A limit sell checks Binance for its client id before it's sent, so a double submit sells once. A deal's stop-loss or Close sale at market is recorded under its own client id before it's sent and never sent twice; the deal ends once the sale has settled. A grid that still has orders out (after a pause or the kill switch) can't be started again until it's stopped, so a second opening can't land on top of the first. The 30-second watcher and the owner's clicks share one lock around every action that sends orders. The AI plan no longer falls back to another model, so "model" and the spend are always Opus 5.5's.

## Rationale

The branch review found each of these could place, lose or double an order.

## Alternatives

- Treating every error as "not placed".
