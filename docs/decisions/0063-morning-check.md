# 0063. Morning check

**Status:** Accepted, 16 November 2026

## Decision

The Dashboard is the morning check: a sentence for the day, a week rail of the plan's buys, then what to watch and the desk to ask.

Made with the frontend-design plugin, in the Profile's language (decision 62): the hero is a sentence ("Up 1.2% today, +A$450.") with the coach's words under it, not a big number; the one bold element is the week, Monday to Sunday, with the weekly buy and the extra buy on their days from profile.md v2 (section 5.2, including "2 days after"), each marked upcoming, due, done (Binance's buys since the buy day reach 95% of the amount) or missed, and the extra buy marked as applying or not from today's Fear & Greed. Moving over a day, or focusing it, reads what it holds. Below, hairline columns: Watch today (the key points, then this month's deposits against the cap and the lesson) and Ask the desk (Morgan by default, the specialists as initials); last week's recap is one line that opens in place. Figures round to K, read again every minute while in view and roll when they move; motion answers change only and stops under reduced motion. The card grid, mood pill, agent cards and arrows on links go.

## Rationale

The owner's request of 16 Nov 2026 to redesign the Dashboard with the plugin, keeping dark mint.

## Alternatives

- Decision 52's card layout.
