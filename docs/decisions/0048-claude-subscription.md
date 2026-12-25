# 0048. Claude subscription

**Status:** Accepted, 15 November 2026

## Decision

The AI plan can run on the owner's Claude subscription, for their own testing, by `AI_AUTH_MODE=subscription`.

The Claude Agent SDK (0.2.179, which bundles Claude Code) runs the same prompt and schema with `CLAUDE_CODE_OAUTH_TOKEN`. Its process may only search the web, gets no other secret (the API and exchange keys are blanked), loads no settings and runs in a throwaway home, deleted afterwards. The mode is read at each run; the panel and the audit log name the source; a plan limit is reported with its reset time; `AI_FALLBACK_TO_API_KEY=1` falls back to the key. A subscription run adds nothing to the monthly cap and isn't stopped by it, unless it may fall back to the key. Any variable whose name looks secret is blanked, not only the known ones.

## Rationale

The owner asked to try it (TODO 4). Anthropic's docs ask products built on the Agent SDK to use an API key, so this is for the owner's own testing, and the API key stays the default.

## Alternatives

- Waiting for Anthropic to confirm, or sending the token to the Messages API directly, which isn't a supported use of it.
