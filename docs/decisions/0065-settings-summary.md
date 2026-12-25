# 0065. Settings summary

**Status:** Accepted, 16 November 2026

## Decision

Settings says what the desk runs on in a sentence, the owner's name comes only from the Profile, and each fact lives on one page.

Settings: "The desk answers with Opus 5.5 on your API key.", then this month's AI spend (said there only) and whether the morning summary goes out; How the desk answers and Morning summary are hairline sections. The You card and its `/settings/profile` routes go: the greeting reads the Name line of profile.md, with no stored fallback. Each fact keeps one home: today's move on the Dashboard (not the Portfolio), this year's deposits on the Portfolio (not the Dashboard), this week's buy on the Dashboard (not the Profile's Stack), AI spend on Settings (not Trade's coin list), a coin's share in Trade's guardrails (not the position strip), autonomy in the agent's profile (not the guardrails), the market's size and Bitcoin's share in the top bar (not the Fear & Greed panel, which keeps the volume). The top bar shows BTC in whole dollars and BTC dominance's 24h move in points, worked out from the market's and Bitcoin's 24h changes, since CoinGecko gives only today's share. Open: the monthly cap is counted as deposits on the Dashboard and as buys on Trade; the order limit and the Profile's per-trade size read as one.

## Rationale

The owner's request of 16 Nov 2026.

## Alternatives

- The You card (decision 52) and the repeats listed.
