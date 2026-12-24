<div align="center">

# trading-desk

**An AI-native crypto trading desk for one owner, running on their own machine.**

It reads what's held on Binance and on a Ledger, runs a long-term weekly DCA book and a small trading account, and keeps every order inside rules the owner sets. AI agents propose; the owner approves.

[![Tests](https://img.shields.io/badge/tests-523%20pytest%20%C2%B7%20145%20vitest-2EA44F)](#status)
[![Runs locally](https://img.shields.io/badge/runs-locally%20in%20Docker-0B6B74)](#run-it)
[![Spot only](https://img.shields.io/badge/Binance-spot%20only%2C%20no%20withdrawals-0B6B74)](#security)
[![Licence](https://img.shields.io/badge/licence-MIT-555)](LICENSE)

[See it work](#see-it-work) · [Start here](#start-here) · [Security](#security) · [Status](#status) · [Run it](#run-it)

<img src="docs/images/portfolio.png" width="900" alt="The Portfolio page on demo data: value, profit and loss, the share held on the Ledger, an allocation donut and the holdings table.">

</div>

> A prototype for its owner's own use, built from [sdlc-template](https://github.com/euginevd/sdlc-template). It isn't financial advice and isn't a service. The screenshot is demo data.

## The problem

Holdings sit on an exchange and a hardware wallet, deciding when to buy means reading charts and news separately, and a weekly DCA plan slips when done by hand. An AI agent can do the reading, but mustn't move money on its own. The desk shows everything held on one screen, has agents propose orders with their reasons, and checks every order in code against the owner's limits.

## See it work

`DEMO=1` runs the whole desk on made-up figures, with no keys and nothing real:

```bash
cp .env.example .env   # then set DEMO=1
docker compose up --build
```

Open http://127.0.0.1:5180: every page fills with demo data, and the side panel's kill switch stops every bot and refuses every new order.

## Start here

| You are | Read first |
|---|---|
| The owner, setting it up | [Run it](#run-it), then [`.env.example`](.env.example) and the [spec's limits](docs/spec.md) |
| Working on the code | [AGENTS.md](AGENTS.md), [TODO.md](TODO.md) and the [docs map](docs/README.md) |
| Checking the security | [Security](#security), the [threat model](docs/threat-model.md) and the [accepted trade-offs](guides/03-security-trade-offs.md) |

## What it does

| Page | What it does |
|---|---|
| Dashboard | The morning view and a Telegram summary; can be switched off |
| Portfolio | All, Binance and Ledger tabs: holdings, targets, drift and tax lots |
| Journal | Every trade with tags and notes |
| Trade | Weekly DCA (the DCA book, run by dca-agent, with a Monday close-out), Trades (the trading account, run by trading-agent at 1% risk a trade) and Market scan over the top 100 USDC coins |
| Backtest | A style, one coin and up to 3 months, run by Freqtrade and reported in R |
| Risk | risk-agent's limits, the biggest risks to your holdings, and daily and weekly checks |
| Tax | This financial year's gains, lots and staking income |
| Bots | Swing bots and Grid bots |
| Profile | Your Investment Policy Statement, versioned, with a pre-trade check and My agents |
| Settings | Keys, AI provider and usage, Telegram, limits, Ledger addresses and a switch per page |

## Security

The limits every stage keeps ([spec](docs/spec.md) 10):

1. One exchange key per purpose, never with withdrawal permission, working only from your IP address. Spot only.
2. Keys live in `.env` on your machine, passed to the api container only: never in code, logs or a prompt. The coding agent never reads one.
3. Every order comes from you, or from a bot or agent action you approved, within limits you set. The kill switch refuses every new order.
4. The AI agents see computed figures and your rules, never keys, wallet addresses or account ids, and every order they propose waits for your approval.
5. Only the desk is published, on `127.0.0.1`. The api answers the desk's own page and nothing else.
6. Every exchange call, AI call, order and settings change goes in an add-only audit log.

## Status

| State | What |
|---|---|
| Built and tested locally | Every page above, the agents and scheduler, Telegram approvals and the Freqtrade backtests. Every PR runs 523 pytest and 145 Vitest tests |
| Switched on | App checks, security and image scans, CodeQL, and Claude's review as a required check on every PR |
| Built but switched off | Hosting (decision 14): the AWS bootstrap and Terraform workflow idle until it comes back |
| Next | Backtest results on Scan now, dca-agent chat on Telegram, each style's exits after the fill, and fixes left from the 20 Nov audit ([TODO](TODO.md) 24 to 29) |
| Later | Bybit and leverage, DEX leverage and DeFi, then a decision on commercialising after three months of use (decision 6) |

Every requested item and its state is in [TODO.md](TODO.md), and every feature in [docs/features.md](docs/features.md). Changes by date: [CHANGELOG.md](CHANGELOG.md).

## Run it

You need Docker. Copy `.env.example` to `.env` and fill it in; each setting is explained there.

- The exchange: a Binance key that can read and trade spot only, with withdrawals off, restricted to your IP address.
- The Ledger: TAO by its coldkey and a Taostats key in `.env`; the other coins' public addresses are added in Settings.
- The AI agents: an Anthropic API key and a monthly cap, or your Claude subscription. Set a spend limit in the Anthropic Console too.

Then run `docker compose up --build` and open http://127.0.0.1:5180 or http://tradedesk.localhost:5180 (or your `DESK_PORT` and `DESK_NAME`; port 80 drops the number). Set your limits before it will trade. Updating from before 24 December 2026: run `docker compose down` first, because the containers were renamed.

<details>
<summary><b>Where things are kept, backtests from the terminal, and working on the code</b></summary>

- The audit log is `local/audit.jsonl`; the books, watchlists and settings are in `local/desk.sqlite`; agent profiles are in `local/agents/`; backtest results are in `local/backtest/`.
- The `backtest` container starts with the rest. Backtests use no keys and never place an order. From the terminal: `bash apps/backtest/run.sh swing` (or `scalp`, `day`, `position`, `swing-ai`, `all`). Paper trading is in [apps/backtest](apps/backtest/README.md).
- Working on the code: once per clone, `bash scripts/setup.sh` and `cd apps/desk && npm ci`. Then, in two terminals from the repo root, `uv run python -m api.local` and `cd apps/desk && npm run dev`.
- After adding or removing tests: `uv run python scripts/readme-counts.py --write`. CI fails when the counts drift.

</details>

## Repository map

<details>
<summary><b>What each folder holds</b></summary>

| | |
|---|---|
| [AGENTS.md](AGENTS.md) | The rules every coding agent reads |
| [docs/](docs/README.md) | Spec, features, decisions, threat model, costs, design system, known mistakes and the current plans |
| [TODO.md](TODO.md) | The owner's numbered requests: what's next |
| [apps/api/](apps/api/) | Python: the exchange and Ledger readers, the books, the agents, the scheduler and orders |
| [apps/desk/](apps/desk/) | React pages served by nginx, which passes `/api` to the api |
| [apps/backtest/](apps/backtest/README.md) | Freqtrade backtests and paper trading of the desk's styles |
| [.github/](.github/) | Workflows, CODEOWNERS, issue and PR templates |
| [scripts/](scripts/) | Setup, repo protection, PR findings and the README counts |
| [guides/](guides/) | The template's guides to the workflow, the files and the guardrails |

</details>

## Companion project

[sdlc-template](https://github.com/euginevd/sdlc-template) is the template this repo was started from. It provides the agent rules, the gates and the pipeline that scans every change. Lessons from building the desk go back into it (AGENTS.md rule 20).

---

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md) · [MIT licence](LICENSE)
