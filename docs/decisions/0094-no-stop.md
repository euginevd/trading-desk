# 0094. No stop

**Status:** Accepted, 20 November 2026

## Decision

Hold with no stop or target.

The owner wanted the NEAR trade kept as a long-term position with no stop or take profit, still shown in Positions; the agent first read that as decision 92's Keep as a holding, moved it out, and put it back the same hour from the backup's values (the POT-OUT row removed, the trade's log saying so). Hold with no stop (the trade panel, with a confirm; `POST /pot/trades/hold`) takes a trade's exits off Binance and marks it held (`exit_kind = 'held'` while it is open, so no new column): the sync places and watches nothing for it, so nothing sells it however far it falls. It counts toward no risk limit, since with no stop there is no measured risk: not open risk, not the two-alt limit; it still holds its coin's one trade, and its result still counts when it closes. Setting a stop arms it again, from the panel or trading-agent's chat, at any level under the price that Binance will hold (not only upward, as there was none); the target kept from before goes on with it and can be moved. Close at market, reduce and Keep as a holding still work.

## Rationale

The owner's requests of 20 Nov 2026.

## Alternatives

- A far stop the desk watches, or moving the coins out.

## Implications

A held trade is the account's one position outside its own risk rules, and the page says so on its row.
