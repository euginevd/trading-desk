# 0056. Journal

**Status:** Accepted, 15 November 2026

## Decision

A Journal page of every filled trade the desk can see, one entry per order, with where it came from (ST-, DCA-, TR-, GRID- or the order form or Binance app), its realised result, automatic rule checks and the owner's setup and mistake tags; a 30-day score of rules kept.

The checks: a buy over the per-trade size, a coin over its cap as it stands now, deposits over the monthly cap that month. Coins read are those held, watched or traded by the desk.

## Rationale

Makes the Profile's rules measurable (Edgewonk, TraderSync).

## Alternatives

- The desk's trades only.
