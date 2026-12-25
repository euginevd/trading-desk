# 0093. Widest stop

**Status:** Accepted, 20 November 2026

## Decision

No stop wider than Binance holds.

Asked whether to accept desk-watched stops or refuse trades whose stop is over 20% away, the owner said to adjust risk to match Binance's limits. The screener caps every style's stop at 18% under the entry (`MAX_STOP`; Binance's tighter pairs hold 20%, and the price moves between the proposal and the fill): position, which had no limit and whose weekly stops ran past 30%, tightens the stop to that level, so the position is sized larger for the same risk and the 3 : 1 target sits within 54% of the entry, inside the band's upper edge too; swing skips a setup whose stop is wider, as it already skips one past 3 ATR. The backtests call the same function, so they change with it. On top, the account refuses any trade, typed by hand included, whose stop is under the lowest the pair's own band takes at that entry, naming the level. A tightened weekly stop sits inside the week's normal range more often, so position trades will stop out more; their backtest should be rerun before the style is judged. Decision 91's watched stop stays for trades the price has since left behind.

## Rationale

The owner's answer of 20 Nov 2026.

## Alternatives

- Stops only the desk can act on, or refusing position trades outright.
