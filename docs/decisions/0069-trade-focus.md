# 0069. Trade focus

**Status:** Accepted, 16 November 2026

## Decision

Trade keeps only what you can act on.

Before a run: one line on what the agent does and its cost, the Analyse button, the three questions as chips and a link to change the agent. The call: the verdict and how sure on one line (with the previous confidence and Out of date when they apply), the agent's one-line summary of what to do, the order as one line (side, amount, price, A$ total, and the daily close that would prove it wrong) with Use, Edit and Dismiss, the rule check, and the Watch for prices as chips that set an alert in one click. The reasons (for, against, what would change the call) fold under Why; the agent, model and versions move to the call's tooltip; the steps fold into one line ("How Jordan got there · 7 steps · $0.093") once a run is done, while a stopped run stays open since its failure is what to read. Its class is `tr-decision`, since `tr-call` already styles each coin's tag in the list.

## Rationale

The owner's request of 16 Nov 2026, "so much text; actionable, insightful and useful only".

## Alternatives

- Decision 67's ticket with its stamp, meter, paragraph and open lists.
