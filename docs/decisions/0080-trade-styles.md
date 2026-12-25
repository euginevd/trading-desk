# 0080. Trade styles

**Status:** Accepted, 17 November 2026

## Decision

New trade by style, with a screener in code before the model.

The owner asked for New trade to start from a style (scalp, day, swing, position) and to scan the top 100 coins on Binance. A model reading 100 coins is slow, costly and poor at scanning numbers, so the desk screens in code first (`api/screener.py`): once a day, the 100 most-traded coins against the desk quote (USDC) on Binance, with CoinGecko top 250 by market cap keeping tokenized stocks and fiat out (owner, 17 Nov 2026: outside the top 100 by market cap only tokenized stocks cleared US$50M); then each style's volume, rank and history floors, then its setups from local/agents/trading-agent.md, scored; only the best five to eight go to trading-agent, with web search for catalysts (one search for scalp, for speed; two for day; three for swing and position). The desk sizes each pick at the pot 1% (at most 10 USDC) in every style and regime, with no new longs in Bear (owner, 17 Nov 2026: no per-style or per-regime risk) and refuses an expired proposal. The owner lifted Profile 5.4.1's no-scalping, no-intraday rule to test scalp and day trades; the timing rules (scalp hours, weekends) show as warnings, not blocks, while on test. Swing and position use one stop on Binance for now; the guide's close stop, trailing exits and time stops are still to build.
