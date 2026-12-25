# 0089. Unbuilt exits

**Status:** Accepted, 20 November 2026

## Decision

The exits not built yet, and a public benchmark, in the backtest only.

The owner asked how to find setups that make money on BTC, what the repo already had, and whether famous GitHub projects do it already; then to add Freqtrade's own exits and NostalgiaForInfinity, on BTC only for now. Every style lost R with only a fixed stop and target, and trading-agent.md lists the exits each style was meant to have as Not built yet. `DeskExits` builds them with Freqtrade's callbacks (`adjust_trade_position` for the partial at the target, `custom_stoploss` for break-even and the hard stop, `custom_exit` for the close stop, trails, the 10-week average, time stops and the day close), as new classes beside the plain ones (`run.sh <style>-exits`), so the two can be compared on the same candles; the desk itself doesn't manage trades this way yet. Simplifications: day's trail uses the lowest low of the last 4 fifteen-minute candles for 15-minute swing lows, and swing's two-half entry is one entry; R stays measured to the setup's stop, so a close stop's loss can pass 1R; R now uses the amount bought (`max_stake_amount`), since a partial leaves less at the last exit. NostalgiaForInfinity (GPL-3.0, the best known public Freqtrade strategy, active) runs as a benchmark (`run.sh nfi`): X8, release v18.0.116 (29 Sep 2026), downloaded by `run.sh` into git-ignored `local/backtest/nfi` and checked against its SHA-256, never committed, so its licence never touches the repo; it was read for network, process and exec calls first (none). Its trades carry no setup stop, so it is compared by Freqtrade's profit, drawdown and market change, not R. On BTC alone it made no trades in a year (its entries are built for altcoin dips), so it runs on the 20 coins; there, from 22 Aug to 20 Nov 2026, it made +2.0% with a 2.9% drawdown while the coins fell 14.4%. `btc.json` limits any run to BTC/USDT.

## Rationale

The owner's requests of 20 Nov 2026.

## Alternatives

- Writing a trend follower first, or vectorbt (kept for later).

## Implications

Security: no keys, no new permissions; a downloaded strategy, pinned by hash, runs in the existing Freqtrade container.
