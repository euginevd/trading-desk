# 0020. Key moves

**Status:** Accepted, 14 November 2026

## Decision

At the owner's request, the agent may move keys from a file the owner names into `.env` with a script that never shows them.

The script reports only what it found (how many values and of which kind), never a value; the agent still never reads, prints or copies a key, and the `.env` read rules stay in `.claude/settings.json`.

## Rationale

The owner asked the agent to set up their Binance key.

## Alternatives

- The owner pasting each key by hand (decision 2, which otherwise stands).
