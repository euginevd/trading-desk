# 0067. Trade ladder

**Status:** Superseded by [0069](../0069-trade-focus.md). Decided 16 November 2026

## Decision

Trade leads with the agent's call, folds the steps under it, and reads the levels as a ladder.

Decision 60's workspace stays (coins, the agent, chart and context), but the call (action, confidence, order, reasons, Watch for, the rule check) comes straight under the run's header, and the steps follow under "How Jordan got there", each folded to its title and first line once the run is done, opening on a click; a step that's working or failed stays open, and a skipped step keeps its note. Levels become a ladder, highest first, with today's price as a mint Now row where it falls, Don't chase and Invalidation in amber and the add zone in mint; labels are in sentence case. Prices from 1,000 are whole (BTC at 64,767) in the header, the coin list, the ladder and Watch for, through `big`; the position's value and cash and the guardrails round to K. The agent's own words keep the prices it wrote.

## Rationale

The owner's request of 16 Nov 2026 to fix the Trade page.

## Alternatives

- The call below five open steps and a flat list of levels.
