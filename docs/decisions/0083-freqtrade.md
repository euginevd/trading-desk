# 0083. Freqtrade

**Status:** Accepted, 17 November 2026

## Decision

Freqtrade backtests and paper-trades the styles; the desk keeps placing orders.

The owner asked why not use Freqtrade, then to build it. Freqtrade (GPL-3.0, free, maintained) is strong at what the desk lacks: years of backtests with fees, paper trading at live prices, built-in exits. It is built to trade on its own, which the owner's approve-every-order rule refuses, and running two engines on one account would fight over orders, so it is a test bench only: its own container (`freqtradeorg/freqtrade:2026.10`, released 30 Oct 2026, pinned; httpx already in it), compose profiles `backtest` and `paper` so it never starts with the desk, no API keys, Binance's public candles only. The strategies (`apps/backtest/strategies/desk_styles.py`) don't copy the setups: each calls `api.screener.signals`, the desk's own rule, mounted read-only, so the backtest can't drift from New trade; a test proves a signal reads only candles closed by then. The odds check's record uses the same function. Sizing, stops, targets, the 3-trade limit, fees and the Bear gate mirror the desk; the per-trade target uses Freqtrade's `custom_roi`, the stop `custom_stoploss`, the levels carried in the entry tag. History is USDT pairs (USDC pairs are too young) on a fixed list of 20 large coins, so survivorship flatters it a little; the model's take/wait/pass can't be replayed. Pyright excludes the strategies (Freqtrade isn't in the desk's environment); ruff still lints them. `report.py` gives the desk's measure, R by setup, exit and year. Security: no new secrets or permissions; the containers drop all capabilities.
