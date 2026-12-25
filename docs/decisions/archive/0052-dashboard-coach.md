# 0052. Dashboard coach

**Status:** Superseded by [0058](../0058-investment-policy.md) and [0063](../0063-morning-check.md). Decided 15 November 2026

## Decision

The Dashboard is a personal, rules-aware coach, and a Plan page is the source every agent reads.

The Plan holds goals with target allocations, strategy, rules (the monthly deposit cap, the three risk rules, a take-profit rule, behaviour rules) with a history of each change, dated lessons and the owner's quotes. The Dashboard shows a greeting with the owner's name from Settings, a mood from the 24-hour change (bands at ±2% and ±10%) or a 7-day up streak, a deposit coach against the cap with a matching lesson, up to four key points from real data, and seven agent threads with placeholder replies. Code works out every figure; the model only words the messages, from the facts and the Plan, kept per day and mood, with plain wording when it can't; quotes come only from the owner's list. Today's Dashboard moved to a Portfolio page; the rules are edited only on the Plan.

## Rationale

The owner's spec of 15 Nov 2026.

## Alternatives

- The widgets as the first screen.
