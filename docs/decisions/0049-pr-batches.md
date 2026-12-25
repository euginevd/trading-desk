# 0049. PR batches

**Status:** Accepted, 15 November 2026

## Decision

A prototype opens a PR only when the owner says the batch is ready or the session ends, never for one finished request.

Every request in a session is a commit on the session's one branch, and small unpushed commits are squashed.

## Rationale

PR #9 merged a single feature mid-session, after known-mistakes 28 had already recorded the same slip; rule 16 let "a *Build* request is done" count.

## Alternatives

- A PR per finished request.
