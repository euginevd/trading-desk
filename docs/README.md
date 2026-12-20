# Docs

Every page here is one type, after [Diátaxis](https://diataxis.fr/), so you know what you'll get before you open it. The agent keeps them current as it works ([AGENTS.md](../AGENTS.md) rules 15 and 23).

| Type | For | Where |
|---|---|---|
| How-to | Getting a job done | [Run it](../README.md#run-it), [backtests and paper trading](../apps/backtest/README.md), [using the template](../guides/01-using-the-template.md), [AWS clean-up](../guides/05-aws-cleanup.md), [plan skeleton](skeleton-plan.md) |
| Reference | Looking something up | [Spec](spec.md), [features](features.md), [code standards](code-standards.md), [design system](design-system.md), [costs](costs.md), [go-live checklist](checklist.md), [the files](../guides/02-the-files.md), [TODO](../TODO.md), [changelog](../CHANGELOG.md) |
| Explanation | Understanding why | [Decisions](decisions.md), [threat model](threat-model.md) and its [boundaries](threat-model/boundaries.md), [security trade-offs](../guides/03-security-trade-offs.md), [the guardrails](../guides/04-the-guardrails.md), [known mistakes](known-mistakes.md) |
| Plans | Work in progress | [Backtest](plan-backtest.md), [Risk](plan-risk.md), [Trade](plan-trade.md), each with its [mockup](mockups/) |

## Conventions

- Numbered lists and tables so reviews can cite them (rule 3, features 2, decision 14). A number never moves: a superseded or dropped item keeps it as a pointer.
- Long lists split into folders by range, with the top page linking each: [features/](features/), [decisions/](decisions/), [known-mistakes/](known-mistakes/).
- Each `docs/*.md` page stays under 1,000 words and the root README under 1,200, checked in CI ([code-standards](code-standards.md) 23).
- No front matter. Owners come from [CODEOWNERS](../.github/CODEOWNERS) and history from git.
- Plain Australian English, figures first, and never the owner's real balances, addresses or emails ([known-mistakes](known-mistakes.md) 7).
- A plan and its mockup are deleted once every screen in it is built (rule 20).
- The root README follows the outline shared with [aml-agents](https://github.com/euginevd/aml-agents) and [landing-zones](https://github.com/euginevd/landing-zones): title and pitch, the problem, see it work, start here, what it does, security, status, run it, repository map, companion project. Long reference sits in folded sections. Test counts are written by `scripts/readme-counts.py` and checked by pytest, never typed by hand.
