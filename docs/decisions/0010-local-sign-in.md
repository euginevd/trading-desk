# 0010. Local sign-in

**Status:** Accepted, 13 November 2026

## Decision

Locally, the `api` listens on `127.0.0.1` only and needs no sign-in.

Sign-in comes with hosting (spec 9, decision 14).

## Rationale

One owner on their own machine, and nothing else can reach it.

## Alternatives

- A sign-in stand-in from the first feature.
