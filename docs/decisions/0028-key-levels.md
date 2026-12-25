# 0028. Key levels

**Status:** Accepted, 14 November 2026

## Decision

Key levels sit in a quiet ladder over the TradingView chart.

The market reply carries this month's, week's and day's opens and the previous week's and day's highs and lows, from Binance's 1M, 1w and 1d candles (three more read-only calls when a coin is picked; none if Binance refuses, and the chart still shows), plus the existing support and resistance from the last 30 4h candles. The desk lists them highest first with the price in its place and each one's distance from it, above in `down`, below in `up`.

## Rationale

The owner wants week and day opens and support and resistance without a crowded chart.

## Alternatives

- Lines on the chart, which the embedded TradingView chart can't take from the desk, or preloaded TradingView indicators, whose embed IDs aren't documented for the free widget.
