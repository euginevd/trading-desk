# 0051. Settings sign-in

**Status:** Accepted, 15 November 2026

## Decision

The Settings page signs in to the owner's Claude subscription and takes the API key, as Claude Code does, and saves both to `.env`.

(Decision 57 adds the Telegram bot token: three names in all.) Sign in runs Claude Code's own `claude setup-token` in a pseudo-terminal in the api container: the desk opens its claude.ai link, the owner pastes back the code, and the token it prints is saved. The key is pasted once. `.env` is mounted into the api, which may write only those two names, each checked for its shape; neither is logged or sent back.

## Rationale

The owner wanted to set both without editing `.env`, and switch between them.

## Alternatives

- Pasting into `.env` by hand, or a sign-in flow of the desk's own, which Anthropic doesn't offer to other apps.
