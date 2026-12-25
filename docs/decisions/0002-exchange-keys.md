# 0002. Exchange keys

**Status:** Accepted, 13 November 2026

## Decision

The agent never reads an exchange key, and the `.env` deny rules stay in `.claude/settings.json`.

The owner puts each key in `.env` (Binance, Anthropic, Taostats); the agent troubleshoots from logs.

## Rationale

A prototype's secrets are meant to be made up, and these guard real money.

## Alternatives

- AGENTS.md rule 13's default, which drops the deny rules, and rule 26's leave to read `.env`.
