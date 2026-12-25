# Decisions 1 to 32

Part of [the index](../decisions.md), one line each.

1. Profile `prototype`; euginevd owns the code and accepts every trade-off in [guides/03-security-trade-offs.md](../../guides/03-security-trade-offs.md). [Record](0001-profile.md)
2. The agent never reads an exchange key, and the `.env` deny rules stay in `.claude/settings.json`. [Record](0002-exchange-keys.md)
3. *Superseded by 14:* deploy to Lambda, HTTP API, DynamoDB, Secrets Manager, Cognito, S3 and CloudFront in `ap-southeast-2`.
4. One web app, `desk`, with a dashboard that links to each product's screens. [Record](0004-one-web-app.md)
5. The repo is public, as every personal or portfolio project is, so nothing secret goes in code, Terraform or its state. [Record](0005-public-repo.md)
6. Personal use for three months, then a decision on commercialising. [Record](0006-personal-use.md)
7. *Superseded by 14:* local first, then AWS.
8. The MVP is a dashboard and spot trade terminal; the Binance key reads and trades spot only. [Record](0008-first-version.md)
9. Portfolio page: spot wallet only, valued in US dollars with an Australian dollar total, profit or loss by average cost. [Record](0009-portfolio-page.md)
10. Locally, the `api` listens on `127.0.0.1` only and needs no sign-in. [Record](0010-local-sign-in.md)
11. *Superseded by 15:* the house tokens, following the system's light or dark.
12. Smart trade, first version: a market or limit buy with one take-profit and one stop-loss, on the live account. [Record](0012-smart-trade.md)
13. Locally, smart trades, limits and the kill switch are kept in a SQLite file in `local/`. [Record](0013-local-store.md)
14. Runs locally in Docker; hosting is decided later. The AWS app (`infra/aws/api`) is removed; the `aws` workflow and the bootstrap stay, idle until a unit comes back. [Record](0014-runs-locally.md)
15. *Partly superseded by 76:* Theme: dark only, after the owner's mockup: near-black panels, a teal accent, green and red for up and down, Inter with tabular figures. [Record](0015-theme.md)
16. AI signal: Claude Opus 5.5 (`claude-opus-5-5`) through the Anthropic API, advisory only. [Record](0016-ai-signal.md)
17. TAO wallet: read-only, by its public coldkey address, through the Taostats API. [Record](0017-tao-wallet.md)
18. *Superseded by 60 and 75:* Trade page, first version: a watchlist of up to 10 coins on the left, the chart and AI signal in the middle, a limit buy or limit sell form on the right. [Record](archive/0018-trade-page.md)
19. *Superseded by 24, 60 and 75:* Two pages, Portfolio and Trade, after the owner's mockup. [Record](archive/0019-two-pages.md)
20. At the owner's request, the agent may move keys from a file the owner names into `.env` with a script that never shows them. [Record](0020-key-moves.md)
21. The Trade page trades in one stablecoin, set by `DESK_QUOTE`: USDC for the owner. [Record](0021-quote-currency.md)
22. The Trade page's chart is TradingView's free Advanced Chart widget. [Record](0022-trade-chart.md)
23. Several named watchlists, up to 20, each of up to 10 coins; the first is "Portfolio". [Record](0023-watchlists.md)
24. *Partly superseded by 68:* A folding side panel replaces the top bar's links; Portfolio is renamed Dashboard; DCA and Grid bots get placeholder pages. [Record](0024-side-panel.md)
25. Coin logos come from CoinGecko through the api, kept in `local/icons/`. [Record](0025-coin-logos.md)
26. The Dashboard filters by source and keeps its table sleek. [Record](0026-dashboard-table.md)
27. The owner can enter an average cost for a holding with no trades here. [Record](0027-average-cost.md)
28. Key levels sit in a quiet ladder over the TradingView chart. [Record](0028-key-levels.md)
29. Australian dollars use a live USDT rate, with the ECB's daily rate as fallback. [Record](0029-exchange-rate.md)
30. The Dashboard shows money in AUD, USD, INR or BTC, picked by a switch. [Record](0030-display-currency.md)
31. USDC deposits into Binance show by month for the financial year, in AUD. [Record](0031-deposits.md)
32. The wallet line shows the TAO total, with unclaimed root rewards in brackets. [Record](0032-wallet-line.md)
