# Decisions

The decisions in force, newest last, one line each; the full record (date, why, instead of) is in the linked file. A superseded decision keeps its number as a pointer, so citations still work.

Decisions 1 to 32: [decisions/index-01-32.md](decisions/index-01-32.md). Decisions 33 to 57: [decisions/index-33-57.md](decisions/index-33-57.md). Decisions 58 to 80: [decisions/index-58-80.md](decisions/index-58-80.md).

To add one: its line here, and its record in a file of its own in [decisions/](decisions/), such as `0111-topic.md`, from [template.md](decisions/template.md). The format is the same in every repo, and [reef-architecture](https://github.com/euginevd/reef-architecture/blob/main/decisions/README.md#records-in-other-repos) explains it. A replaced one moves to `decisions/archive/`. Decisions 3, 7 and 11 were replaced early and have only their line.

81. trading-agent.md is the one strategy record, each style Built and Not built yet; every version kept; the daily scan is swing, plus position on Mondays. [Record](decisions/0081-strategy-record.md)
82. The odds check: each pick's rule re-run on past candles and simulated from them, a warning not a gate; the record decides once it has 8 decided signals. [Record](decisions/0082-odds-check.md)
83. Freqtrade 2026.10 backtests and paper-trades the styles, calling the desk's own screener rule; it never trades, the desk keeps placing orders. [Record](decisions/0083-freqtrade.md)
84. The AI parts: FreqAI filters setups in backtests; trading-agent judges only in paper trading, through a new single-setup endpoint the paper container may call by service name. [Record](decisions/0084-ai-parts.md)
85. Feature flags: one registry of the desk's pages and features, each switched on or off in Settings, kept in the api's store; off only hides and skips loading; new features arrive off. [Record](decisions/0085-feature-flags.md)
86. An exit Binance refuses with the price already past the stop or target sells the rest at market, once per try; the Trade page audit's other fixes. [Record](decisions/0086-refused-exits.md)
87. The Backtest page: a type, one top-100 USDC coin, up to 3 months, run by an always-on Freqtrade worker via a file queue (no Docker socket or webserver); only the desk's runs listed. [Record](decisions/0087-backtest-page.md)
88. Scan now runs all four styles, a card each (take, closest, or nothing near); the daily scan stays swing and position, so its AI cost holds. [Record](decisions/0088-scan-styles.md)
89. Each style's unbuilt exits backtested with Freqtrade's callbacks beside the plain style; NostalgiaForInfinity X8 as a benchmark, downloaded at a pinned release, never committed; BTC-only runs. [Record](decisions/0089-unbuilt-exits.md)
90. The DCA close-out keeps open limits open unless the owner chooses; every DCA buy counts toward its week, and Buy the rest buys the plan's unplaced share too. [Record](decisions/0090-monday-close-out.md)
91. Exits outside Binance's price band: the stop is watched or placed alone, the rest once in range. [Record](decisions/0091-price-band-exits.md)
92. Keep as a holding moves a trade's coins out unsold; risk 2% a trade, open risk 6%. [Record](decisions/0092-holdings-and-risk.md)
93. No stop wider than Binance holds: capped at 18% under entry, refused outside the pair's band. [Record](decisions/0093-widest-stop.md)
94. Hold with no stop: a trade stays in Positions with no exits until a stop is set. [Record](decisions/0094-no-stop.md)
95. trading-agent judges the near misses too, watch only: Wait or Pass, never Take; "Near" tags gone. [Record](decisions/0095-near-misses.md)
96. *Partly superseded by 110:* The DCA plan is a running total; Monday buys what has no order yet and limits a week old, within free USDC that isn't the Trading account's. [Record](decisions/0096-running-total.md)
97. The owner's own trades warn past the account's soft rules; no cap on the Trading account; ladders with optional stops; the scan reads macro, mood and dominance as context. [Record](decisions/0097-soft-warnings.md)
98. Old smart trades deleted; the Trading account trades. [Record](decisions/0098-old-trades.md)
99. The TAO wallet becomes the Ledger: TAO by Taostats, the other coins by public address (Solana, Ethereum, HyperEVM, Sui, NEAR, Bitcoin by xpub); moved coins keep their Binance cost. [Record](decisions/0099-ledger-wallet.md)
100. Tax gets its own page: FY gains, lots and the 12-month countdown moved from the Portfolio, plus a staking income log. [Record](decisions/0100-tax-page.md)
101. The Portfolio is three tabs (All, Binance, Ledger), each with four widgets, an Allocation donut, and Fiat on Binance only. [Record](decisions/0101-portfolio-tabs.md)
102. The subscription's usage: the plan's windows shown for the whole account as last read on a desk run, this app's own runs in tokens and API-equivalent dollars; the API key's runs and spend against the cap. [Record](decisions/0102-subscription-usage.md)
103. Claude on GitHub: `@claude` answers and may push to PR branches as `claude[bot]`; Claude reviews each PR when it opens. [Record](decisions/0103-claude-on-github.md)
104. Trade has two tabs, Weekly DCA (first) and Trades; Bots keeps Swing and Grid bots; the Dashboard may be switched off, home then being the first page on. [Record](decisions/0104-trade-tabs.md)
105. Market scan moves up beside Trades as Trade's third tab; the second row and My trades go. [Record](decisions/0105-market-scan.md)
106. The desk also opens by a name under `.localhost` (`tradedesk.localhost`, `DESK_NAME`); the api allows that name alongside 127.0.0.1 and localhost. [Record](decisions/0106-desk-name.md)
107. The DCA page: three tiles (value against put in, P&L, Binance's free and locked USDC), a positions table of plain figures with a total, and the Plan as the month against a monthly A$ goal that Buy this week works towards; all in the header's currency. [Record](decisions/0107-dca-figures.md)
108. One book: the Trading account's trades and waiting limits move into the DCA book (`api.pot_merge`, once); Trade shows the DCA book alone, and Trades and Market scan sit behind their own switch, off. [Record](decisions/0108-one-book.md)
109. The containers are `web`, `app` and `backtest`; SQLite stays, so there is no `db`. [Record](decisions/0109-containers.md)
110. Monday's automatic market buy goes: at 5pm the desk still says what's waiting, and buys only when the owner chooses Buy everything now. Partly supersedes 96. [Record](decisions/0110-market-buy.md)
