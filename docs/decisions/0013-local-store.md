# 0013. Local store

**Status:** Accepted, 14 November 2026

## Decision

Locally, smart trades, limits and the kill switch are kept in a SQLite file in `local/`.

## Rationale

Python has it built in, and it survives a restart.

## Alternatives

- A DynamoDB stand-in before AWS.

## Implications

In Docker, `local/` is mounted into the `api` container, so the file stays on the owner's disk (decision 14).
