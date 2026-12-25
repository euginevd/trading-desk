# 0055. Allocation drift

**Status:** Accepted, 15 November 2026

## Decision

Drift from the Profile's target allocation, outside a band (default ±5 points, on the Profile), is flagged on Portfolio, with a link that prefills a limit order back toward target within the per-trade size.

Nothing is sent; the owner confirms on the Trade page.

## Rationale

Turns "should I buy?" into a rule (Shrimpy, Pionex).

## Alternatives

- Flag only, or automatic rebalancing.
