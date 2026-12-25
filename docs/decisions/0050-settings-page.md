# 0050. Settings page

**Status:** Accepted, 15 November 2026

## Decision

A Settings page holds the desk's choices, starting with the AI provider.

The choice (API key or Claude subscription, and the fallback) is saved in SQLite, read at each run, and overrides `.env`; the page shows whether each credential is set, never the credential, with a line on how to get it.

## Rationale

The owner wanted the switch in the app, and more settings will follow.

## Alternatives

- The switch only in `.env`, or in the Trade page's AI panel.
