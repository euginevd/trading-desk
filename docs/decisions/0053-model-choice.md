# 0053. Model choice

**Status:** Accepted, 15 November 2026

## Decision

The owner picks the model on the Settings page: Claude Opus 5.5 (the default), Sonnet 5.5 or Haiku 5.5.

Saved in SQLite over `AI_MODEL` in `.env`, read at each run, for both the API key and the subscription. Each run is priced at its model's list prices ($4/$20, $2/$10, $0.10/$0.50 per million tokens), and Haiku takes the older web search tool. The panel shows which model answered.

## Rationale

The owner asked, and Sonnet or Haiku cost far less for routine runs (TODO 4).

## Alternatives

- Opus only.
