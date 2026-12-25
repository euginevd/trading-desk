# 0022. Trade chart

**Status:** Accepted, 14 November 2026 (; Signal view, on Lightweight Charts, removed the same day at the owner's request, and the package with it)

## Decision

The Trade page's chart is TradingView's free Advanced Chart widget.

The widget is framed straight from `www.tradingview-widget.com`, the same page TradingView's embed script builds, so no third-party script runs on the desk's origin; the page's policy allows framing that one site. It shows TradingView's own data and tools, and can't draw the AI's buy level; the signal's levels stay in the analysis under the chart.

## Rationale

The owner wants the full TradingView experience.

## Alternatives

- TradingView's embed script on the page (a third-party script beside the order form, against code-standards 27), or Lightweight Charts alone.
