# 0101. Portfolio tabs

**Status:** Accepted, 22 November 2026

## Decision

The Portfolio is three tabs, each with only its own figures.

All, Binance and Ledger each open with four widgets in the Trade page's tile style, then an Allocation donut of that tab's coins, then the holdings. All: value, profit and loss, the share on the Ledger (a split bar) and today's move. Binance: what's on it, its profit and loss, cash (free against what's in buy orders) and open orders, and Fiat beside the donut (money in by month: fiat reaches the desk through Binance only). Ledger: what's on it against cost, TAO staked with what's to claim, the 2026 coins held there against the 70% rule, and how many addresses read, naming any network that failed or is showing its last reading. The sentence, the TAO line, the strip and the "Against your targets" card go: targets and the one order that moves a coin back sit in the donut's legend (later moved to a Targets box, below). The donut's six hues were checked on the dark surface (lightness, chroma, colour-blind and normal-vision separation, contrast); coins past the sixth share a neutral (each tab's own six take the hues, below). Audit fixes with it: an entered cost stays the part's own in All, the side panel's Ledger dot goes off when any address fails, orders and trades follow the currency picker.

Later the same day (owner: "do all 4"): the holdings table takes Trade's Holding cell (value, P&L, average against now, in the page's currency) in four columns, so it fits a phone; a row opens in place, as on Trade, with where the coin is held, its cost (and the cost editor) and a link to the book that sells or adds it (the DCA book for the 2026 coins, Trade for the rest), never a sale from the Portfolio, so every order keeps its record; loading shows the page's shape; and Binance Alpha's code is removed, since it holds nothing. Later again (owner: "make this half… add a different widget", "no wasted space, same size"): Allocation takes half the width beside a box of the same height, each tab's own: Targets on All (its targets out of the legend, a bar and a tick per coin), Fiat on Binance, Custody on the Ledger (each coin's share held there, least moved first); the donut shows a tab's six largest in their own hues, so no two slices share a colour; and Settings' Ledger list is read only (owner: "keep it sleek, read only"), the agent adding addresses through the api.

## Rationale

The owner's requests of 22 Nov 2026 ("3 tabs, each tab has info related only to that tab, no duplicates"; "allocation probably a pie chart"; "fiat belongs to Binance only"; "Ledger 4 widgets, get rid of the text").

## Alternatives

- Decision 64's sentence and strip over a targets card and Money in.
