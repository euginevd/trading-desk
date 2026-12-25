# 0074. Scheduler

**Status:** Accepted, 17 November 2026

## Decision

A scheduler wakes the agents.

It is plain code in the api, on its own thread beside the order sync, not an agent: timing and delivery must be exact, judgement stays with the agents, money with the desk's checks. Jobs are fixed in code (api/schedule.py): trading-agent's scan daily 11:15am, dca-agent's deposit day Friday 7pm and its close-out Monday 5pm, two hours before the DCA week turns over at 7pm (dca_book.week_of), so its button can still act. Each job and slot is one row in `job_runs`, claimed before it runs, so a restart never runs it twice; a slot missed while the desk was off runs within its grace (2 to 6 hours) or is skipped. Proposals go to Telegram with buttons carrying a random token kept with what it does and when it expires; a token is taken once, and a tap counts only from the owner's linked chat (known-mistakes 29c). A button runs the same code as the desk's button (Pot.place, DcaBook.close_out), so every rule is checked again. One switch on My agents pauses every job; the demo never runs it.

## Rationale

The owner's request of 17 Nov 2026, "build scheduler and then the risk agent".

## Alternatives

- An agent deciding when to run, or placing orders without a tap.
