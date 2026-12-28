# Changelog

One line per change the owner would notice, newest first, by the date it merged. The full detail is in each pull request, [docs/features.md](docs/features.md) and [docs/decisions.md](docs/decisions.md). Dependency bumps are left out.

## Unreleased

- The desk no longer buys at market on its own on Monday evening; limits stay open unless you choose Buy everything now.
- README reads top down: no Start here, the demo sits with the run steps, and the page list is folded.
- README reshaped to the outline shared with aml-agents and landing-zones: the problem, a demo run, Start here, one status table, generated test counts and folded reference. Adds `docs/README.md`, CODEOWNERS, this changelog and a code of conduct.

## 5 Dec 2026

- Market scan moves up beside Trades as Trade's third tab (#51).
- Trade in two tabs, Weekly DCA and Trades; Bots keeps Swing and Grid bots; the Dashboard can be switched off (#50).

## 28 Nov 2026

- Issue templates for bug reports, feature requests and private security reports (#47).

## 24 Nov 2026

- Claude on GitHub: `@claude` in issues and PRs, and a two-pass review on each PR, now a required check with a merge verdict (#31 to #41).
- AI usage on Settings: the subscription's windows and this app's runs, or spend for the API key (#30).

## 22 Nov 2026

- The Ledger as a source, read by public address and xpub, with a read-only list in Settings (#28, #29).
- A Tax page, and the Portfolio as All, Binance and Ledger tabs (#28).

## 21 Nov 2026

- One Positions design for Trade and the DCA book, with take profit, add funds and the agent (#27).
- Fixes for the 24 findings of the 21 Nov audit (#26).

## 20 Nov 2026

- Trading account exits Binance won't take, holds with no stop, stats, market cards and Scan now's steps (#25).
- The Monday DCA close-out sees the whole week and asks (#24).
- The Backtest page, and a NostalgiaForInfinity benchmark (#22).
- Trading account P&L in dollars and percent, Scan now across all four styles, feature switches in Settings (#20, #21, #23).

## 17 Nov 2026

- New trade by style, trade management, the odds check, and Freqtrade backtests (#15).
- Agents, the scheduler, the Risk page, the Trading account and the DCA book's orders (#12, #13).

## 15 Nov 2026

- The Profile as an Investment Policy Statement, with a pre-trade check and the agent team (#11).
- Settings and sign-in, the coach Dashboard, tax lots, the journal and a Telegram summary (#10).
- The AI runs on an API key or the owner's Claude subscription (#9).
- The AI-native redesign: Dashboard, DCA and grid bots, and a position-aware AI plan (#6).

## 14 Nov 2026

- The first dashboard and trade terminal (#3).
- Started from sdlc-template and kicked off (#1, #2).
