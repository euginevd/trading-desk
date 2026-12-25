# 0038. Grid bots

**Status:** Accepted, 14 November 2026

## Decision

Grid bots: a range of limit orders that buys low and sells one line up, switched on by the owner.

A grid splits a lower to upper price on one pair into 2 to 100 grids, geometric (each grid the same %) or arithmetic (the same price step), and divides the investment evenly across them. On switching on, a limit buy goes on each line below the line nearest the price. With buy first (the default, as on Binance), there is also a limit buy at today's price for the coins each sell above it needs; without it, the grid starts with buys only. When a buy fills, a limit sell goes one line up; when a sell fills, a limit buy goes one line down, and the round trip's profit is recorded. An optional stop-below price cancels its orders and keeps the coins. There are no market orders, so no stop-loss sale. Switching it off cancels all its orders. The kill switch cancels its buys and leaves its sells, which only take risk away. Each order stays within the per-order limit, and grid buys count towards the daily limit; a buy that today's limit can't take waits for tomorrow. A Binance error pauses the grid. The wizard starts on the last 14 days' low and high and shows profit per grid after fees, the opening buys, the limit checks, a week's chart with the lines, and a backtest over about 41 days of hourly candles against simply holding the coin.

## Rationale

The owner's request, after Binance's, Pionex's and Bitsgap's spot grids.

## Alternatives

- An initial market buy, trailing up or down, or a stop-loss that sells.
