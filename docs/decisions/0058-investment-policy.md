# 0058. Investment policy

**Status:** Accepted, 15 November 2026

## Decision

The Profile is the owner's Investment Policy Statement: one typed document in SQLite, saved as numbered versions, which every agent reads as Markdown.

Sections: Identity, Income, Goals, Foundations, Strategy, Rules, Holdings, Lessons, Quotes, Additional info. Every rule is null until set, shown as Not set and enforced nowhere; the old defaults (25% a coin, A$500 a trade, 20% max loss, a ±5 band) go, so decision 55's band applies only once set. Each save, command-bar change and restore is a version with its author and a one-line summary; restore adds a version. Goals, minimum cash and the deposit cap can be locked against agents. `local/profile.md` is written on every save; import reads the same shape. The command bar asks Claude for an answer or a change of whole sections, checked against the fields and locks, with conflicts found in code, and saved only when the owner accepts. Agents queue suggestions the same way. A buy breaking a set cap, per-trade size or max per coin needs a second confirm, logged; the monthly cap counts this month's buys on the desk, the owner's and the bots'. A recurring bot's buy that breaks one waits, its share per coin from the last portfolio reading (none yet: it waits); switching on a smart trade gets the owner's check, and a confirmation past it belongs to that trade alone. A suggestion made on an older version is refused rather than undo a newer edit; the history line is code's own diff. A weekly recap is written on Sunday at 6 pm, worded by Claude with plain words as the fallback. The AI plan, coach, review and recap record the version they read and show Out of date once it moves on. Anthropic now gets the Profile too, with an age in place of the date of birth, never keys, addresses or ids.

## Rationale

The owner's brief of 15 Nov 2026, so the plan written when calm holds when they're not.

## Alternatives

- Five free-text sections and three default rules (decision 52).
