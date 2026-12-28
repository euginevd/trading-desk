# 0110. Market buy

**Status:** Accepted, 27 December 2026

## Context

The 6:45pm Monday run cancelled limits from an earlier week and bought them, and the plan's money with no order yet, at market. The owner didn't know it was on and doesn't need it.

## Risks

The desk spends real money at market without the owner choosing to.

## Decision

Monday's automatic market buy goes.

Limits stay open until they fill or the owner changes them. The 5pm message says what's waiting, and Buy everything now (Telegram or the desk) and Skip this week work as before. The running total of [decision 96](0096-running-total.md) stays.

## Rationale

The owner's request of 27 Dec 2026. Nothing is bought at market unless the owner chooses it.

## Alternatives

- Skipping the week each time, which also takes its amount out of the plan.

## Implications

- A dollar no longer has a deadline: a limit that never fills stays unbought until the owner acts.

## Review

The plan falls well behind because limits don't fill.
