# 0105. Market scan

**Status:** Accepted, 5 December 2026

## Decision

Market scan is Trade's third tab; the second row goes.

After decision 104, Trades still had its own row of two views, My trades and Market scan (21 Nov 2026), so the page showed two rows of tabs. The owner asked to move Market scan next to Trades and drop My trades and the second row. So Trade is one row: Weekly DCA, Trades (what My trades showed, at `#/trades`) and Market scan (the scan, Scan now and the setups, at its own link `#/scan`). The page remembered the last view in local storage; each tab is now its own link instead, so that memory goes. The proposals count that sat on the old Market scan button goes with it; the setups show on the tab itself.

## Rationale

The owner's request of 5 Dec 2026 ("move market scan next trades. get rid of my trades and the second row").

## Alternatives

- Two levels of tabs on one page.
